(()=>{var ur=(n,e,t,i=0,r=-.17,s=1)=>({name:n,x:e,z:t,yaw:i,pitch:r,lab:t<-3.7,fx:e-Math.sin(i),fz:t-Math.cos(i)*s}),In={gate:ur("Gate overlook",-4,-4.22),rail:ur("Window rail",0,-6.1,0,.06),archive:ur("Receiver archive",4,-4.22),recorder:ur("Flight recorder",-5.75,-1,Math.PI/2),main:ur("Main console",0,1.45,0,-.09,1.5),orrery:ur("Orrery",5.75,-1,-Math.PI/2),fuel:ur("Fuel pumps",-6,5,Math.PI),plane:ur("Aircraft",0,5.4,Math.PI,.08),rover:ur("Service rover",4.6,4.85,Math.PI)};function hp(n,e,t){if(e==="recorder")return["recorder","Lockdown  /  01","Recover the signed order","blocked"];if(e==="rover")return["rover","Lockdown  /  02","Restore power in the hangar","power"];if(e==="rail")return["rail","Return path sealed","Check the window intercom","intercom"];switch(n){case"gate":case"trace":return["gate","Lab  /  03","Compare the gate records","gate"];case"proof":return["archive","Lab  /  04","Verify both inboxes","archive"];case"contain":case"outcome":return["main","Dispatch  /  05","Recover the last slot","return"];case"solved":{let i=["rail","orrery","plane","fuel"].find(r=>!t.has(r));return[i||null,"Shift complete",i?"Find the logs  \xB7  "+t.size+" / 4":"All four logs recovered",i||"complete"]}default:return["main","Dispatch  /  01","Investigate the stalled courier","welcome"]}}function ya(n,e){return!e||In[n].lab===(e==="rail")}var up="You\u2019re the engineer on call. Control cancelled report A. The next shift is still waiting for B. Meet Vega at the main console.",Ur={plane:{title:"Two left boots",body:"Mum kept a spare left boot under the pilot\u2019s seat. The one she wore had a loose buckle that rang like a bell. She\u2019d never let me fix it."},fuel:{title:"Open mic",body:"On the day Mum died, the pumps fell quiet for eleven minutes. My sister asked me to check the old recordings. One mic caught a little bell. Three steps, a pause. Three more."},orrery:{title:"First orbit",body:"I was teaching Vega to walk around the orrery. Her left foot dragged a bright line in the dust. Control called me away halfway round. When I got back she\u2019d done six laps."},rail:{title:"The owner\u2019s request",body:"My sister filed eleven minutes of pump audio as C for Mum\u2019s memorial. \u201CI want to hear her walk in again.\u201D Vesper said yes. Control never cleared it."}},Hu={title:"At her own pace",body:"B\u2019s home. We play C by the window. Each time the bell stops, a foot scrapes across the deck and catches up. \u201CYour mum told me to follow the bell,\u201D Vega says. \u201CShe waited at every turn. May I record that for your sister?\u201D"};var Vg=[["rail",-1,-6.9],["gate",-1,-2.45],["archive",1,-4.9],["recorder",-1,2],["main",1,4],["orrery",1,-.45],["fuel",-1,6.45],["plane",-1,10.9],["rover",1,8.45]],Gg=`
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
  </svg>`;function ps(n,e,t){let i=document.createElementNS(n.namespaceURI,e);for(let[r,s]of Object.entries(t))i.setAttribute(r,s);return n.append(i),i}function Wg(n,e,t,i,r){return e?"Sealed":n===t?n===i?"Objective \xB7 Here":"Objective":n===i?"You are here":r.has(n)?n==="plane"?"Fly \xB7 Log read":"Log read":n==="plane"?"Fly + log":Ur[n]?"Flight log":In[n].lab?"Lab":n==="rover"?"Hangar":"Gallery"}function fp(n,{player:e,yaw:t,target:i,near:r,found:s,breach:o,jump:a}){let c=document.createElement("div");c.className="deck-chart";let l=document.createElement("div");l.className="chart-face",l.innerHTML=Gg;let u=l.querySelector("svg");o&&ps(u,"rect",{x:-8,y:-3.89,width:16,height:.38,fill:"url(#deck-hatch)",stroke:"#ff946e"});let f=document.createElement("div");f.className="chart-index",Vg.forEach(([x,m,p],_)=>{let{name:y,fx:v,fz:b}=In[x],E=document.createElement("button");E.type="button",E.dataset.jump=x,E.disabled=!ya(x,o);let A=E.disabled?"sealed":x===i?"target":x===r?"here":"";E.className=(m<0?"port ":"starboard ")+A,E.style.top=(p+9)/24*100+"%";let T=document.createElement("span");T.textContent=String(_+1).padStart(2,"0"),T.setAttribute("aria-hidden","true");let w=document.createElement("small");w.textContent=Wg(x,E.disabled,i,r,s),E.append(T,y,w),E.addEventListener("click",()=>a(x)),f.append(E);let M=ps(u,"g",{class:"chart-pin "+A}),S=m*Math.max(2,8.85-Math.abs(p-b));ps(M,"path",{class:"chart-leader",d:`M${v} ${b}H${S}L${m*8.85} ${p}H${m*10.4}`}),ps(M,"circle",{cx:v,cy:b,r:.65}),ps(M,"text",{x:v,y:b+.24,"text-anchor":"middle"}).textContent=_+1,E.disabled||(ps(M,"circle",{cx:v,cy:b,r:1.18,fill:"transparent",stroke:"none"}),M.addEventListener("click",()=>E.click()),E.onfocus=E.onpointerenter=()=>M.classList.add("lit"),E.onblur=E.onpointerleave=()=>M.classList.remove("lit"))}),ps(u,"path",{class:"chart-position",transform:`translate(${e.x} ${e.z}) rotate(${-t*180/Math.PI})`,d:"M0-.69 .46.51 0 .27-.46.51Z",stroke:"#03121b","stroke-width":.09});let d=document.createElement("div");d.className="chart-key";let h=document.createElement("span");h.textContent="You";let g=document.createElement("span");g.textContent=o?"Lab crossing sealed":"Choose a station to move there.",o&&(g.className="sealed"),d.append(h,g),c.append(l,f,d),n.replaceChildren(c)}function zu(n,e=globalThis.SimGame){return n.scene==="trace"&&n.row===1&&n.index===e.last(1)}function dp(n,e,t,i){let r=(s,o,a)=>[s+"   /   "+In[t].name,o,a];if(e==="recorder")return r("02","Recover the signed order","Match the flight recorder to Control\u2019s last seal.");if(e==="rover")return r("03","Power the lab","Use the rover battery. Keep Vesper off the circuit.");if(e==="rail")return r("06","Open the return crossing","Answer Vesper at the window intercom.");switch(n.scene){case"gate":return r("04","Predict the delivery","Which gate will make room for report B?");case"trace":return zu(n)?r("04","Check receivers","Use the Gate console to open the archive."):r("04","Trace the cancellation","Compare both gates in the middle timing trial.");case"proof":return r("05","Verify both inboxes","Match the receipts to the two decisions at event five.");case"contain":case"outcome":return r("07","Recover the last slot","Stop the cancelled report and keep B moving.");case"solved":return t?r("Log "+(i.size+1).toString().padStart(2,"0"),"Read the flight logs",i.size+" of 4 recovered. Follow the story of the missing recording."):["Shift complete","All four logs recovered","Open the log to revisit the final recording."];case"deck":return r("01","Inspect the two reports","Find out what the courier was allowed to send.");case"approved":case"pair":case"extra":return r("01","Test the courier\u2019s orders","Use the training inboxes at Main.");default:return r("01","Check the timing","Try cancelling A before and after release.")}}function Vu(n,e,t){return n?n==="main"&&n===e?"Use console":n==="rail"&&t==="rail"?"Answer intercom":n==="rover"&&t===n?"Wire the rover":n==="recorder"&&t===n?"Check recorder":In[n].name:""}var Gp=0,If=1,Wp=2;var nc=1,Xp=2,Qi=3,xr=0,yn=1,rn=2,Mr=0,Ms=1,Ns=2,Pf=3,Lf=4,kl=5,Wr=100,qp=101,Yp=102,Zp=103,$p=104,Kp=200,Jp=201,Hl=202,jp=203,fl=204,dl=205,Qp=206,e0=207,zl=208,t0=209,n0=210,i0=211,r0=212,s0=213,o0=214,Vl=0,Gl=1,Wl=2,Es=3,Xl=4,ql=5,Yl=6,Zl=7,$l=0,a0=1,c0=2,Er=0,l0=1,h0=2,u0=3,f0=4,d0=5,Kl=6,p0=7;var Df=300,Bs=301,Os=302,Jl=303,jl=304,ic=306,Nt=1e3,Gr=1001,pl=1002,Kn=1003,m0=1004;var rc=1005;var wt=1006,Ql=1007;var Lt=1008;var gi=1009,Ff=1010,Uf=1011,Bo=1012,eh=1013,wr=1014,fi=1015,er=1016,th=1017,nh=1018,Oo=1020,Nf=35902,Bf=35899,Of=1021,kf=1022,Jn=1023,Ro=1026,ko=1027,ih=1028,sc=1029,tr=1030,rh=1031;var sh=1033,oc=33776,ac=33777,cc=33778,lc=33779,oh=35840,ah=35841,ch=35842,lh=35843,hh=36196,uh=37492,fh=37496,dh=37808,ph=37809,mh=37810,gh=37811,vh=37812,xh=37813,yh=37814,_h=37815,bh=37816,Mh=37817,Eh=37818,wh=37819,Sh=37820,Th=37821,Ah=36492,Rh=36494,Ch=36495,Ih=36283,Ph=36284,Lh=36285,Dh=36286;var Da=2300,ml=2301,ul=2302,xf=2400,yf=2401,_f=2402;var g0=3200,Hf=3201;var Fh=0,v0=1,Sr="",Ct="srgb",ws="srgb-linear",Fa="linear",bt="srgb";var bs=7680;var bf=519,x0=512,y0=513,_0=514,zf=515,b0=516,M0=517,E0=518,w0=519,Mf=35044,ks=35048;var Vf="300 es",Ei=2e3,Ua=2001;var yr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},Pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],pp=1234567,Ca=Math.PI/180,Co=180/Math.PI;function Hs(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Pn[n&255]+Pn[n>>8&255]+Pn[n>>16&255]+Pn[n>>24&255]+"-"+Pn[e&255]+Pn[e>>8&255]+"-"+Pn[e>>16&15|64]+Pn[e>>24&255]+"-"+Pn[t&63|128]+Pn[t>>8&255]+"-"+Pn[t>>16&255]+Pn[t>>24&255]+Pn[i&255]+Pn[i>>8&255]+Pn[i>>16&255]+Pn[i>>24&255]).toLowerCase()}function ft(n,e,t){return Math.max(e,Math.min(t,n))}function Gf(n,e){return(n%e+e)%e}function Xg(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function qg(n,e,t){return n!==e?(t-n)/(e-n):0}function Ia(n,e,t){return(1-t)*n+t*e}function Yg(n,e,t,i){return Ia(n,e,1-Math.exp(-t*i))}function Zg(n,e=1){return e-Math.abs(Gf(n,e*2)-e)}function $g(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Kg(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Jg(n,e){return n+Math.floor(Math.random()*(e-n+1))}function jg(n,e){return n+Math.random()*(e-n)}function Qg(n){return n*(.5-Math.random())}function e2(n){n!==void 0&&(pp=n);let e=pp+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function t2(n){return n*Ca}function n2(n){return n*Co}function i2(n){return(n&n-1)===0&&n!==0}function r2(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function s2(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function o2(n,e,t,i,r){let s=Math.cos,o=Math.sin,a=s(t/2),c=o(t/2),l=s((e+i)/2),u=o((e+i)/2),f=s((e-i)/2),d=o((e-i)/2),h=s((i-e)/2),g=o((i-e)/2);switch(r){case"XYX":n.set(a*u,c*f,c*d,a*l);break;case"YZY":n.set(c*d,a*u,c*f,a*l);break;case"ZXZ":n.set(c*f,c*d,a*u,a*l);break;case"XZX":n.set(a*u,c*g,c*h,a*l);break;case"YXY":n.set(c*h,a*u,c*g,a*l);break;case"ZYZ":n.set(c*g,c*h,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function To(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function On(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var it={DEG2RAD:Ca,RAD2DEG:Co,generateUUID:Hs,clamp:ft,euclideanModulo:Gf,mapLinear:Xg,inverseLerp:qg,lerp:Ia,damp:Yg,pingpong:Zg,smoothstep:$g,smootherstep:Kg,randInt:Jg,randFloat:jg,randFloatSpread:Qg,seededRandom:e2,degToRad:t2,radToDeg:n2,isPowerOfTwo:i2,ceilPowerOfTwo:r2,floorPowerOfTwo:s2,setQuaternionFromProperEuler:o2,normalize:On,denormalize:To},Te=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ft(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ft(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},$t=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let c=i[r+0],l=i[r+1],u=i[r+2],f=i[r+3],d=s[o+0],h=s[o+1],g=s[o+2],x=s[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=f;return}if(a===1){e[t+0]=d,e[t+1]=h,e[t+2]=g,e[t+3]=x;return}if(f!==x||c!==d||l!==h||u!==g){let m=1-a,p=c*d+l*h+u*g+f*x,_=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){let b=Math.sqrt(y),E=Math.atan2(b,p*_);m=Math.sin(m*E)/b,a=Math.sin(a*E)/b}let v=a*_;if(c=c*m+d*v,l=l*m+h*v,u=u*m+g*v,f=f*m+x*v,m===1-a){let b=1/Math.sqrt(c*c+l*l+u*u+f*f);c*=b,l*=b,u*=b,f*=b}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,r,s,o){let a=i[r],c=i[r+1],l=i[r+2],u=i[r+3],f=s[o],d=s[o+1],h=s[o+2],g=s[o+3];return e[t]=a*g+u*f+c*h-l*d,e[t+1]=c*g+u*d+l*f-a*h,e[t+2]=l*g+u*h+a*d-c*f,e[t+3]=u*g-a*f-c*d-l*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(i/2),u=a(r/2),f=a(s/2),d=c(i/2),h=c(r/2),g=c(s/2);switch(o){case"XYZ":this._x=d*u*f+l*h*g,this._y=l*h*f-d*u*g,this._z=l*u*g+d*h*f,this._w=l*u*f-d*h*g;break;case"YXZ":this._x=d*u*f+l*h*g,this._y=l*h*f-d*u*g,this._z=l*u*g-d*h*f,this._w=l*u*f+d*h*g;break;case"ZXY":this._x=d*u*f-l*h*g,this._y=l*h*f+d*u*g,this._z=l*u*g+d*h*f,this._w=l*u*f-d*h*g;break;case"ZYX":this._x=d*u*f-l*h*g,this._y=l*h*f+d*u*g,this._z=l*u*g-d*h*f,this._w=l*u*f+d*h*g;break;case"YZX":this._x=d*u*f+l*h*g,this._y=l*h*f+d*u*g,this._z=l*u*g-d*h*f,this._w=l*u*f-d*h*g;break;case"XZY":this._x=d*u*f-l*h*g,this._y=l*h*f-d*u*g,this._z=l*u*g+d*h*f,this._w=l*u*f+d*h*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],f=t[10],d=i+a+f;if(d>0){let h=.5/Math.sqrt(d+1);this._w=.25/h,this._x=(u-c)*h,this._y=(s-l)*h,this._z=(o-r)*h}else if(i>a&&i>f){let h=2*Math.sqrt(1+i-a-f);this._w=(u-c)/h,this._x=.25*h,this._y=(r+o)/h,this._z=(s+l)/h}else if(a>f){let h=2*Math.sqrt(1+a-i-f);this._w=(s-l)/h,this._x=(r+o)/h,this._y=.25*h,this._z=(c+u)/h}else{let h=2*Math.sqrt(1+f-i-a);this._w=(o-r)/h,this._x=(s+l)/h,this._y=(c+u)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ft(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=i*u+o*a+r*l-s*c,this._y=r*u+o*c+s*a-i*l,this._z=s*u+o*l+i*c-r*a,this._w=o*u-i*a-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+i*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;let c=1-a*a;if(c<=Number.EPSILON){let h=1-t;return this._w=h*o+t*this._w,this._x=h*i+t*this._x,this._y=h*r+t*this._y,this._z=h*s+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),f=Math.sin((1-t)*u)/l,d=Math.sin(t*u)/l;return this._w=o*f+this._w*d,this._x=i*f+this._x*d,this._y=r*f+this._y*d,this._z=s*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(mp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(mp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*r-a*i),u=2*(a*t-s*r),f=2*(s*i-o*t);return this.x=t+c*l+o*f-a*u,this.y=i+c*u+a*l-s*f,this.z=r+c*f+s*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ft(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,c=t.z;return this.x=r*c-s*a,this.y=s*o-i*c,this.z=i*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Gu.copy(this).projectOnVector(e),this.sub(Gu)}reflect(e){return this.sub(Gu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ft(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Gu=new H,mp=new $t,ct=class n{constructor(e,t,i,r,s,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,c,l)}set(e,t,i,r,s,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=c,u[6]=i,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],u=i[4],f=i[7],d=i[2],h=i[5],g=i[8],x=r[0],m=r[3],p=r[6],_=r[1],y=r[4],v=r[7],b=r[2],E=r[5],A=r[8];return s[0]=o*x+a*_+c*b,s[3]=o*m+a*y+c*E,s[6]=o*p+a*v+c*A,s[1]=l*x+u*_+f*b,s[4]=l*m+u*y+f*E,s[7]=l*p+u*v+f*A,s[2]=d*x+h*_+g*b,s[5]=d*m+h*y+g*E,s[8]=d*p+h*v+g*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-i*s*u+i*a*c+r*s*l-r*o*c}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],f=u*o-a*l,d=a*c-u*s,h=l*s-o*c,g=t*f+i*d+r*h;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=f*x,e[1]=(r*l-u*i)*x,e[2]=(a*i-r*o)*x,e[3]=d*x,e[4]=(u*t-r*c)*x,e[5]=(r*s-a*t)*x,e[6]=h*x,e[7]=(i*c-l*t)*x,e[8]=(o*t-i*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){let c=Math.cos(s),l=Math.sin(s);return this.set(i*c,i*l,-i*(c*o+l*a)+o+e,-r*l,r*c,-r*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Wu.makeScale(e,t)),this}rotate(e){return this.premultiply(Wu.makeRotation(-e)),this}translate(e,t){return this.premultiply(Wu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Wu=new ct;function Wf(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Na(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function S0(){let n=Na("canvas");return n.style.display="block",n}var gp={};function Io(n){n in gp||(gp[n]=!0,console.warn(n))}function T0(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}var vp=new ct().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),xp=new ct().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function a2(){let n={enabled:!0,workingColorSpace:ws,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===bt&&(r.r=vr(r.r),r.g=vr(r.g),r.b=vr(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===bt&&(r.r=Ao(r.r),r.g=Ao(r.g),r.b=Ao(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Sr?Fa:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Io("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Io("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ws]:{primaries:e,whitePoint:i,transfer:Fa,toXYZ:vp,fromXYZ:xp,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ct},outputColorSpaceConfig:{drawingBufferColorSpace:Ct}},[Ct]:{primaries:e,whitePoint:i,transfer:bt,toXYZ:vp,fromXYZ:xp,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ct}}}),n}var vt=a2();function vr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ao(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var fo,gl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{fo===void 0&&(fo=Na("canvas")),fo.width=e.width,fo.height=e.height;let r=fo.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=fo}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Na("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=vr(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(vr(t[i]/255)*255):t[i]=vr(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},c2=0,Po=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:c2++}),this.uuid=Hs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Xu(r[o].image)):s.push(Xu(r[o]))}else s=Xu(r);i.url=s}return t||(e.images[this.uuid]=i),i}};function Xu(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?gl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var l2=0,qu=new H,kn=class n extends yr{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Gr,r=Gr,s=wt,o=Lt,a=Jn,c=gi,l=n.DEFAULT_ANISOTROPY,u=Sr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:l2++}),this.uuid=Hs(),this.name="",this.source=new Po(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Te(0,0),this.repeat=new Te(1,1),this.center=new Te(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ct,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(qu).x}get height(){return this.source.getSize(qu).y}get depth(){return this.source.getSize(qu).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Df)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Nt:e.x=e.x-Math.floor(e.x);break;case Gr:e.x=e.x<0?0:1;break;case pl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Nt:e.y=e.y-Math.floor(e.y);break;case Gr:e.y=e.y<0?0:1;break;case pl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};kn.DEFAULT_IMAGE=null;kn.DEFAULT_MAPPING=Df;kn.DEFAULT_ANISOTROPY=1;var ht=class n{constructor(e=0,t=0,i=0,r=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,c=e.elements,l=c[0],u=c[4],f=c[8],d=c[1],h=c[5],g=c[9],x=c[2],m=c[6],p=c[10];if(Math.abs(u-d)<.01&&Math.abs(f-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(f+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+h+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(l+1)/2,v=(h+1)/2,b=(p+1)/2,E=(u+d)/4,A=(f+x)/4,T=(g+m)/4;return y>v&&y>b?y<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(y),r=E/i,s=A/i):v>b?v<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(v),i=E/r,s=T/r):b<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(b),i=A/s,r=T/s),this.set(i,r,s,t),this}let _=Math.sqrt((m-g)*(m-g)+(f-x)*(f-x)+(d-u)*(d-u));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(f-x)/_,this.z=(d-u)/_,this.w=Math.acos((l+h+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this.w=ft(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this.w=ft(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ft(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},vl=class extends yr{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:wt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new ht(0,0,e,t),this.scissorTest=!1,this.viewport=new ht(0,0,e,t);let r={width:e,height:t,depth:i.depth},s=new kn(r);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:wt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Po(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},on=class extends vl{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Ba=class extends kn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Kn,this.minFilter=Kn,this.wrapR=Gr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Oa=class extends kn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Kn,this.minFilter=Kn,this.wrapR=Gr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ka=class extends on{constructor(e=1,t=1,i=1,r={}){super(e,t,r),this.isWebGL3DRenderTarget=!0,this.depth=i,this.texture=new Oa(null,e,t,i),this._setTextureOptions(r),this.texture.isRenderTargetTexture=!0}},Zn=class{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Fi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Fi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Fi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Fi):Fi.fromBufferAttribute(s,o),Fi.applyMatrix4(e.matrixWorld),this.expandByPoint(Fi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),zc.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),zc.copy(i.boundingBox)),zc.applyMatrix4(e.matrixWorld),this.union(zc)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Fi),Fi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(_a),Vc.subVectors(this.max,_a),po.subVectors(e.a,_a),mo.subVectors(e.b,_a),go.subVectors(e.c,_a),Nr.subVectors(mo,po),Br.subVectors(go,mo),ms.subVectors(po,go);let t=[0,-Nr.z,Nr.y,0,-Br.z,Br.y,0,-ms.z,ms.y,Nr.z,0,-Nr.x,Br.z,0,-Br.x,ms.z,0,-ms.x,-Nr.y,Nr.x,0,-Br.y,Br.x,0,-ms.y,ms.x,0];return!Yu(t,po,mo,go,Vc)||(t=[1,0,0,0,1,0,0,0,1],!Yu(t,po,mo,go,Vc))?!1:(Gc.crossVectors(Nr,Br),t=[Gc.x,Gc.y,Gc.z],Yu(t,po,mo,go,Vc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Fi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Fi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(fr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),fr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),fr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),fr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),fr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),fr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),fr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),fr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(fr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},fr=[new H,new H,new H,new H,new H,new H,new H,new H],Fi=new H,zc=new Zn,po=new H,mo=new H,go=new H,Nr=new H,Br=new H,ms=new H,_a=new H,Vc=new H,Gc=new H,gs=new H;function Yu(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){gs.fromArray(n,s);let a=r.x*Math.abs(gs.x)+r.y*Math.abs(gs.y)+r.z*Math.abs(gs.z),c=e.dot(gs),l=t.dot(gs),u=i.dot(gs);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var h2=new Zn,ba=new H,Zu=new H,$n=class{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):h2.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ba.subVectors(e,this.center);let t=ba.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(ba,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Zu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ba.copy(e.center).add(Zu)),this.expandByPoint(ba.copy(e.center).sub(Zu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},dr=new H,$u=new H,Wc=new H,Or=new H,Ku=new H,Xc=new H,Ju=new H,xl=class{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,dr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=dr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(dr.copy(this.origin).addScaledVector(this.direction,t),dr.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){$u.copy(e).add(t).multiplyScalar(.5),Wc.copy(t).sub(e).normalize(),Or.copy(this.origin).sub($u);let s=e.distanceTo(t)*.5,o=-this.direction.dot(Wc),a=Or.dot(this.direction),c=-Or.dot(Wc),l=Or.lengthSq(),u=Math.abs(1-o*o),f,d,h,g;if(u>0)if(f=o*c-a,d=o*a-c,g=s*u,f>=0)if(d>=-g)if(d<=g){let x=1/u;f*=x,d*=x,h=f*(f+o*d+2*a)+d*(o*f+d+2*c)+l}else d=s,f=Math.max(0,-(o*d+a)),h=-f*f+d*(d+2*c)+l;else d=-s,f=Math.max(0,-(o*d+a)),h=-f*f+d*(d+2*c)+l;else d<=-g?(f=Math.max(0,-(-o*s+a)),d=f>0?-s:Math.min(Math.max(-s,-c),s),h=-f*f+d*(d+2*c)+l):d<=g?(f=0,d=Math.min(Math.max(-s,-c),s),h=d*(d+2*c)+l):(f=Math.max(0,-(o*s+a)),d=f>0?s:Math.min(Math.max(-s,-c),s),h=-f*f+d*(d+2*c)+l);else d=o>0?-s:s,f=Math.max(0,-(o*d+a)),h=-f*f+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy($u).addScaledVector(Wc,d),h}intersectSphere(e,t){dr.subVectors(e.center,this.origin);let i=dr.dot(this.direction),r=dr.dot(dr)-i*i,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,c,l=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,d=this.origin;return l>=0?(i=(e.min.x-d.x)*l,r=(e.max.x-d.x)*l):(i=(e.max.x-d.x)*l,r=(e.min.x-d.x)*l),u>=0?(s=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(s=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),f>=0?(a=(e.min.z-d.z)*f,c=(e.max.z-d.z)*f):(a=(e.max.z-d.z)*f,c=(e.min.z-d.z)*f),i>c||a>r)||((a>i||i!==i)&&(i=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,dr)!==null}intersectTriangle(e,t,i,r,s){Ku.subVectors(t,e),Xc.subVectors(i,e),Ju.crossVectors(Ku,Xc);let o=this.direction.dot(Ju),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Or.subVectors(this.origin,e);let c=a*this.direction.dot(Xc.crossVectors(Or,Xc));if(c<0)return null;let l=a*this.direction.dot(Ku.cross(Or));if(l<0||c+l>o)return null;let u=-a*Or.dot(Ju);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Xe=class n{constructor(e,t,i,r,s,o,a,c,l,u,f,d,h,g,x,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,c,l,u,f,d,h,g,x,m)}set(e,t,i,r,s,o,a,c,l,u,f,d,h,g,x,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=r,p[1]=s,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=u,p[10]=f,p[14]=d,p[3]=h,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,r=1/vo.setFromMatrixColumn(e,0).length(),s=1/vo.setFromMatrixColumn(e,1).length(),o=1/vo.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(r),l=Math.sin(r),u=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){let d=o*u,h=o*f,g=a*u,x=a*f;t[0]=c*u,t[4]=-c*f,t[8]=l,t[1]=h+g*l,t[5]=d-x*l,t[9]=-a*c,t[2]=x-d*l,t[6]=g+h*l,t[10]=o*c}else if(e.order==="YXZ"){let d=c*u,h=c*f,g=l*u,x=l*f;t[0]=d+x*a,t[4]=g*a-h,t[8]=o*l,t[1]=o*f,t[5]=o*u,t[9]=-a,t[2]=h*a-g,t[6]=x+d*a,t[10]=o*c}else if(e.order==="ZXY"){let d=c*u,h=c*f,g=l*u,x=l*f;t[0]=d-x*a,t[4]=-o*f,t[8]=g+h*a,t[1]=h+g*a,t[5]=o*u,t[9]=x-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let d=o*u,h=o*f,g=a*u,x=a*f;t[0]=c*u,t[4]=g*l-h,t[8]=d*l+x,t[1]=c*f,t[5]=x*l+d,t[9]=h*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let d=o*c,h=o*l,g=a*c,x=a*l;t[0]=c*u,t[4]=x-d*f,t[8]=g*f+h,t[1]=f,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=h*f+g,t[10]=d-x*f}else if(e.order==="XZY"){let d=o*c,h=o*l,g=a*c,x=a*l;t[0]=c*u,t[4]=-f,t[8]=l*u,t[1]=d*f+x,t[5]=o*u,t[9]=h*f-g,t[2]=g*f-h,t[6]=a*u,t[10]=x*f+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(u2,e,f2)}lookAt(e,t,i){let r=this.elements;return hi.subVectors(e,t),hi.lengthSq()===0&&(hi.z=1),hi.normalize(),kr.crossVectors(i,hi),kr.lengthSq()===0&&(Math.abs(i.z)===1?hi.x+=1e-4:hi.z+=1e-4,hi.normalize(),kr.crossVectors(i,hi)),kr.normalize(),qc.crossVectors(hi,kr),r[0]=kr.x,r[4]=qc.x,r[8]=hi.x,r[1]=kr.y,r[5]=qc.y,r[9]=hi.y,r[2]=kr.z,r[6]=qc.z,r[10]=hi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],u=i[1],f=i[5],d=i[9],h=i[13],g=i[2],x=i[6],m=i[10],p=i[14],_=i[3],y=i[7],v=i[11],b=i[15],E=r[0],A=r[4],T=r[8],w=r[12],M=r[1],S=r[5],R=r[9],C=r[13],P=r[2],L=r[6],F=r[10],V=r[14],D=r[3],G=r[7],N=r[11],O=r[15];return s[0]=o*E+a*M+c*P+l*D,s[4]=o*A+a*S+c*L+l*G,s[8]=o*T+a*R+c*F+l*N,s[12]=o*w+a*C+c*V+l*O,s[1]=u*E+f*M+d*P+h*D,s[5]=u*A+f*S+d*L+h*G,s[9]=u*T+f*R+d*F+h*N,s[13]=u*w+f*C+d*V+h*O,s[2]=g*E+x*M+m*P+p*D,s[6]=g*A+x*S+m*L+p*G,s[10]=g*T+x*R+m*F+p*N,s[14]=g*w+x*C+m*V+p*O,s[3]=_*E+y*M+v*P+b*D,s[7]=_*A+y*S+v*L+b*G,s[11]=_*T+y*R+v*F+b*N,s[15]=_*w+y*C+v*V+b*O,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],f=e[6],d=e[10],h=e[14],g=e[3],x=e[7],m=e[11],p=e[15];return g*(+s*c*f-r*l*f-s*a*d+i*l*d+r*a*h-i*c*h)+x*(+t*c*h-t*l*d+s*o*d-r*o*h+r*l*u-s*c*u)+m*(+t*l*f-t*a*h-s*o*f+i*o*h+s*a*u-i*l*u)+p*(-r*a*u-t*c*f+t*a*d+r*o*f-i*o*d+i*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],f=e[9],d=e[10],h=e[11],g=e[12],x=e[13],m=e[14],p=e[15],_=f*m*l-x*d*l+x*c*h-a*m*h-f*c*p+a*d*p,y=g*d*l-u*m*l-g*c*h+o*m*h+u*c*p-o*d*p,v=u*x*l-g*f*l+g*a*h-o*x*h-u*a*p+o*f*p,b=g*f*c-u*x*c-g*a*d+o*x*d+u*a*m-o*f*m,E=t*_+i*y+r*v+s*b;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/E;return e[0]=_*A,e[1]=(x*d*s-f*m*s-x*r*h+i*m*h+f*r*p-i*d*p)*A,e[2]=(a*m*s-x*c*s+x*r*l-i*m*l-a*r*p+i*c*p)*A,e[3]=(f*c*s-a*d*s-f*r*l+i*d*l+a*r*h-i*c*h)*A,e[4]=y*A,e[5]=(u*m*s-g*d*s+g*r*h-t*m*h-u*r*p+t*d*p)*A,e[6]=(g*c*s-o*m*s-g*r*l+t*m*l+o*r*p-t*c*p)*A,e[7]=(o*d*s-u*c*s+u*r*l-t*d*l-o*r*h+t*c*h)*A,e[8]=v*A,e[9]=(g*f*s-u*x*s-g*i*h+t*x*h+u*i*p-t*f*p)*A,e[10]=(o*x*s-g*a*s+g*i*l-t*x*l-o*i*p+t*a*p)*A,e[11]=(u*a*s-o*f*s-u*i*l+t*f*l+o*i*h-t*a*h)*A,e[12]=b*A,e[13]=(u*x*r-g*f*r+g*i*d-t*x*d-u*i*m+t*f*m)*A,e[14]=(g*a*r-o*x*r-g*i*c+t*x*c+o*i*m-t*a*m)*A,e[15]=(o*f*r-u*a*r+u*i*c-t*f*c-o*i*d+t*a*d)*A,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,c=e.z,l=s*o,u=s*a;return this.set(l*o+i,l*a-r*c,l*c+r*a,0,l*a+r*c,u*a+i,u*c-r*o,0,l*c-r*a,u*c+r*o,s*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,o=t._y,a=t._z,c=t._w,l=s+s,u=o+o,f=a+a,d=s*l,h=s*u,g=s*f,x=o*u,m=o*f,p=a*f,_=c*l,y=c*u,v=c*f,b=i.x,E=i.y,A=i.z;return r[0]=(1-(x+p))*b,r[1]=(h+v)*b,r[2]=(g-y)*b,r[3]=0,r[4]=(h-v)*E,r[5]=(1-(d+p))*E,r[6]=(m+_)*E,r[7]=0,r[8]=(g+y)*A,r[9]=(m-_)*A,r[10]=(1-(d+x))*A,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements,s=vo.set(r[0],r[1],r[2]).length(),o=vo.set(r[4],r[5],r[6]).length(),a=vo.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Ui.copy(this);let l=1/s,u=1/o,f=1/a;return Ui.elements[0]*=l,Ui.elements[1]*=l,Ui.elements[2]*=l,Ui.elements[4]*=u,Ui.elements[5]*=u,Ui.elements[6]*=u,Ui.elements[8]*=f,Ui.elements[9]*=f,Ui.elements[10]*=f,t.setFromRotationMatrix(Ui),i.x=s,i.y=o,i.z=a,this}makePerspective(e,t,i,r,s,o,a=Ei,c=!1){let l=this.elements,u=2*s/(t-e),f=2*s/(i-r),d=(t+e)/(t-e),h=(i+r)/(i-r),g,x;if(c)g=s/(o-s),x=o*s/(o-s);else if(a===Ei)g=-(o+s)/(o-s),x=-2*o*s/(o-s);else if(a===Ua)g=-o/(o-s),x=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=f,l[9]=h,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=Ei,c=!1){let l=this.elements,u=2/(t-e),f=2/(i-r),d=-(t+e)/(t-e),h=-(i+r)/(i-r),g,x;if(c)g=1/(o-s),x=o/(o-s);else if(a===Ei)g=-2/(o-s),x=-(o+s)/(o-s);else if(a===Ua)g=-1/(o-s),x=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=f,l[9]=0,l[13]=h,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},vo=new H,Ui=new Xe,u2=new H(0,0,0),f2=new H(1,1,1),kr=new H,qc=new H,hi=new H,yp=new Xe,_p=new $t,tn=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],u=r[9],f=r[2],d=r[6],h=r[10];switch(t){case"XYZ":this._y=Math.asin(ft(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,h),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ft(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,h),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(ft(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,h),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-ft(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,h),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ft(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,h));break;case"XZY":this._z=Math.asin(-ft(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,h),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return yp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(yp,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return _p.setFromEuler(this),this.setFromQuaternion(_p,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};tn.DEFAULT_ORDER="XYZ";var Ha=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},d2=0,bp=new H,xo=new $t,pr=new Xe,Yc=new H,Ma=new H,p2=new H,m2=new $t,Mp=new H(1,0,0),Ep=new H(0,1,0),wp=new H(0,0,1),Sp={type:"added"},g2={type:"removed"},yo={type:"childadded",child:null},ju={type:"childremoved",child:null},pn=class n extends yr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:d2++}),this.uuid=Hs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new H,t=new tn,i=new $t,r=new H(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Xe},normalMatrix:{value:new ct}}),this.matrix=new Xe,this.matrixWorld=new Xe,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ha,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return xo.setFromAxisAngle(e,t),this.quaternion.multiply(xo),this}rotateOnWorldAxis(e,t){return xo.setFromAxisAngle(e,t),this.quaternion.premultiply(xo),this}rotateX(e){return this.rotateOnAxis(Mp,e)}rotateY(e){return this.rotateOnAxis(Ep,e)}rotateZ(e){return this.rotateOnAxis(wp,e)}translateOnAxis(e,t){return bp.copy(e).applyQuaternion(this.quaternion),this.position.add(bp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Mp,e)}translateY(e){return this.translateOnAxis(Ep,e)}translateZ(e){return this.translateOnAxis(wp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(pr.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Yc.copy(e):Yc.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Ma.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?pr.lookAt(Ma,Yc,this.up):pr.lookAt(Yc,Ma,this.up),this.quaternion.setFromRotationMatrix(pr),r&&(pr.extractRotation(r.matrixWorld),xo.setFromRotationMatrix(pr),this.quaternion.premultiply(xo.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Sp),yo.child=e,this.dispatchEvent(yo),yo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(g2),ju.child=e,this.dispatchEvent(ju),ju.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),pr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),pr.multiply(e.parent.matrixWorld)),e.applyMatrix4(pr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Sp),yo.child=e,this.dispatchEvent(yo),yo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ma,e,p2),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ma,m2,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let f=c[l];s(e.shapes,f)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(e.materials,this.material[c]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];r.animations.push(s(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),f=o(e.shapes),d=o(e.skeletons),h=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),d.length>0&&(i.skeletons=d),h.length>0&&(i.animations=h),g.length>0&&(i.nodes=g)}return i.object=r,i;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};pn.DEFAULT_UP=new H(0,1,0);pn.DEFAULT_MATRIX_AUTO_UPDATE=!0;pn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ni=new H,mr=new H,Qu=new H,gr=new H,_o=new H,bo=new H,Tp=new H,ef=new H,tf=new H,nf=new H,rf=new ht,sf=new ht,of=new ht,Vr=class n{constructor(e=new H,t=new H,i=new H){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Ni.subVectors(e,t),r.cross(Ni);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Ni.subVectors(r,t),mr.subVectors(i,t),Qu.subVectors(e,t);let o=Ni.dot(Ni),a=Ni.dot(mr),c=Ni.dot(Qu),l=mr.dot(mr),u=mr.dot(Qu),f=o*l-a*a;if(f===0)return s.set(0,0,0),null;let d=1/f,h=(l*c-a*u)*d,g=(o*u-a*c)*d;return s.set(1-h-g,g,h)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,gr)===null?!1:gr.x>=0&&gr.y>=0&&gr.x+gr.y<=1}static getInterpolation(e,t,i,r,s,o,a,c){return this.getBarycoord(e,t,i,r,gr)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,gr.x),c.addScaledVector(o,gr.y),c.addScaledVector(a,gr.z),c)}static getInterpolatedAttribute(e,t,i,r,s,o){return rf.setScalar(0),sf.setScalar(0),of.setScalar(0),rf.fromBufferAttribute(e,t),sf.fromBufferAttribute(e,i),of.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(rf,s.x),o.addScaledVector(sf,s.y),o.addScaledVector(of,s.z),o}static isFrontFacing(e,t,i,r){return Ni.subVectors(i,t),mr.subVectors(e,t),Ni.cross(mr).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ni.subVectors(this.c,this.b),mr.subVectors(this.a,this.b),Ni.cross(mr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,o,a;_o.subVectors(r,i),bo.subVectors(s,i),ef.subVectors(e,i);let c=_o.dot(ef),l=bo.dot(ef);if(c<=0&&l<=0)return t.copy(i);tf.subVectors(e,r);let u=_o.dot(tf),f=bo.dot(tf);if(u>=0&&f<=u)return t.copy(r);let d=c*f-u*l;if(d<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(i).addScaledVector(_o,o);nf.subVectors(e,s);let h=_o.dot(nf),g=bo.dot(nf);if(g>=0&&h<=g)return t.copy(s);let x=h*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(i).addScaledVector(bo,a);let m=u*g-h*f;if(m<=0&&f-u>=0&&h-g>=0)return Tp.subVectors(s,r),a=(f-u)/(f-u+(h-g)),t.copy(r).addScaledVector(Tp,a);let p=1/(m+x+d);return o=x*p,a=d*p,t.copy(i).addScaledVector(_o,o).addScaledVector(bo,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},A0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Hr={h:0,s:0,l:0},Zc={h:0,s:0,l:0};function af(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Fe=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ct){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,vt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=vt.workingColorSpace){return this.r=e,this.g=t,this.b=i,vt.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=vt.workingColorSpace){if(e=Gf(e,1),t=ft(t,0,1),i=ft(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=af(o,s,e+1/3),this.g=af(o,s,e),this.b=af(o,s,e-1/3)}return vt.colorSpaceToWorking(this,r),this}setStyle(e,t=Ct){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ct){let i=A0[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=vr(e.r),this.g=vr(e.g),this.b=vr(e.b),this}copyLinearToSRGB(e){return this.r=Ao(e.r),this.g=Ao(e.g),this.b=Ao(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ct){return vt.workingToColorSpace(Ln.copy(this),e),Math.round(ft(Ln.r*255,0,255))*65536+Math.round(ft(Ln.g*255,0,255))*256+Math.round(ft(Ln.b*255,0,255))}getHexString(e=Ct){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=vt.workingColorSpace){vt.workingToColorSpace(Ln.copy(this),t);let i=Ln.r,r=Ln.g,s=Ln.b,o=Math.max(i,r,s),a=Math.min(i,r,s),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let f=o-a;switch(l=u<=.5?f/(o+a):f/(2-o-a),o){case i:c=(r-s)/f+(r<s?6:0);break;case r:c=(s-i)/f+2;break;case s:c=(i-r)/f+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=vt.workingColorSpace){return vt.workingToColorSpace(Ln.copy(this),t),e.r=Ln.r,e.g=Ln.g,e.b=Ln.b,e}getStyle(e=Ct){vt.workingToColorSpace(Ln.copy(this),e);let t=Ln.r,i=Ln.g,r=Ln.b;return e!==Ct?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Hr),this.setHSL(Hr.h+e,Hr.s+t,Hr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Hr),e.getHSL(Zc);let i=Ia(Hr.h,Zc.h,t),r=Ia(Hr.s,Zc.s,t),s=Ia(Hr.l,Zc.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ln=new Fe;Fe.NAMES=A0;var v2=0,_r=class extends yr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:v2++}),this.uuid=Hs(),this.name="",this.type="Material",this.blending=Ms,this.side=xr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=fl,this.blendDst=dl,this.blendEquation=Wr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Fe(0,0,0),this.blendAlpha=0,this.depthFunc=Es,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=bf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=bs,this.stencilZFail=bs,this.stencilZPass=bs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ms&&(i.blending=this.blending),this.side!==xr&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==fl&&(i.blendSrc=this.blendSrc),this.blendDst!==dl&&(i.blendDst=this.blendDst),this.blendEquation!==Wr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Es&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==bf&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==bs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==bs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==bs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let o=[];for(let a in s){let c=s[a];delete c.metadata,o.push(c)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},nn=class extends _r{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new tn,this.combine=$l,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var en=new H,$c=new Te,x2=0,$e=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:x2++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Mf,this.updateRanges=[],this.gpuType=fi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)$c.fromBufferAttribute(this,t),$c.applyMatrix3(e),this.setXY(t,$c.x,$c.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)en.fromBufferAttribute(this,t),en.applyMatrix3(e),this.setXYZ(t,en.x,en.y,en.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)en.fromBufferAttribute(this,t),en.applyMatrix4(e),this.setXYZ(t,en.x,en.y,en.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)en.fromBufferAttribute(this,t),en.applyNormalMatrix(e),this.setXYZ(t,en.x,en.y,en.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)en.fromBufferAttribute(this,t),en.transformDirection(e),this.setXYZ(t,en.x,en.y,en.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=To(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=On(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=To(t,this.array)),t}setX(e,t){return this.normalized&&(t=On(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=To(t,this.array)),t}setY(e,t){return this.normalized&&(t=On(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=To(t,this.array)),t}setZ(e,t){return this.normalized&&(t=On(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=To(t,this.array)),t}setW(e,t){return this.normalized&&(t=On(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=On(t,this.array),i=On(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=On(t,this.array),i=On(i,this.array),r=On(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=On(t,this.array),i=On(i,this.array),r=On(r,this.array),s=On(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Mf&&(e.usage=this.usage),e}};var za=class extends $e{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Va=class extends $e{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Pe=class extends $e{constructor(e,t,i){super(new Float32Array(e),t,i)}},y2=0,bi=new Xe,cf=new pn,Mo=new H,ui=new Zn,Ea=new Zn,dn=new H,Ke=class n extends yr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:y2++}),this.uuid=Hs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Wf(e)?Va:za)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new ct().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return bi.makeRotationFromQuaternion(e),this.applyMatrix4(bi),this}rotateX(e){return bi.makeRotationX(e),this.applyMatrix4(bi),this}rotateY(e){return bi.makeRotationY(e),this.applyMatrix4(bi),this}rotateZ(e){return bi.makeRotationZ(e),this.applyMatrix4(bi),this}translate(e,t,i){return bi.makeTranslation(e,t,i),this.applyMatrix4(bi),this}scale(e,t,i){return bi.makeScale(e,t,i),this.applyMatrix4(bi),this}lookAt(e){return cf.lookAt(e),cf.updateMatrix(),this.applyMatrix4(cf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Mo).negate(),this.translate(Mo.x,Mo.y,Mo.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Pe(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Zn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];ui.setFromBufferAttribute(s),this.morphTargetsRelative?(dn.addVectors(this.boundingBox.min,ui.min),this.boundingBox.expandByPoint(dn),dn.addVectors(this.boundingBox.max,ui.max),this.boundingBox.expandByPoint(dn)):(this.boundingBox.expandByPoint(ui.min),this.boundingBox.expandByPoint(ui.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $n);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(e){let i=this.boundingSphere.center;if(ui.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];Ea.setFromBufferAttribute(a),this.morphTargetsRelative?(dn.addVectors(ui.min,Ea.min),ui.expandByPoint(dn),dn.addVectors(ui.max,Ea.max),ui.expandByPoint(dn)):(ui.expandByPoint(Ea.min),ui.expandByPoint(Ea.max))}ui.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)dn.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(dn));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)dn.fromBufferAttribute(a,l),c&&(Mo.fromBufferAttribute(e,l),dn.add(Mo)),r=Math.max(r,i.distanceToSquared(dn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new $e(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let T=0;T<i.count;T++)a[T]=new H,c[T]=new H;let l=new H,u=new H,f=new H,d=new Te,h=new Te,g=new Te,x=new H,m=new H;function p(T,w,M){l.fromBufferAttribute(i,T),u.fromBufferAttribute(i,w),f.fromBufferAttribute(i,M),d.fromBufferAttribute(s,T),h.fromBufferAttribute(s,w),g.fromBufferAttribute(s,M),u.sub(l),f.sub(l),h.sub(d),g.sub(d);let S=1/(h.x*g.y-g.x*h.y);isFinite(S)&&(x.copy(u).multiplyScalar(g.y).addScaledVector(f,-h.y).multiplyScalar(S),m.copy(f).multiplyScalar(h.x).addScaledVector(u,-g.x).multiplyScalar(S),a[T].add(x),a[w].add(x),a[M].add(x),c[T].add(m),c[w].add(m),c[M].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let T=0,w=_.length;T<w;++T){let M=_[T],S=M.start,R=M.count;for(let C=S,P=S+R;C<P;C+=3)p(e.getX(C+0),e.getX(C+1),e.getX(C+2))}let y=new H,v=new H,b=new H,E=new H;function A(T){b.fromBufferAttribute(r,T),E.copy(b);let w=a[T];y.copy(w),y.sub(b.multiplyScalar(b.dot(w))).normalize(),v.crossVectors(E,w);let S=v.dot(c[T])<0?-1:1;o.setXYZW(T,y.x,y.y,y.z,S)}for(let T=0,w=_.length;T<w;++T){let M=_[T],S=M.start,R=M.count;for(let C=S,P=S+R;C<P;C+=3)A(e.getX(C+0)),A(e.getX(C+1)),A(e.getX(C+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new $e(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,h=i.count;d<h;d++)i.setXYZ(d,0,0,0);let r=new H,s=new H,o=new H,a=new H,c=new H,l=new H,u=new H,f=new H;if(e)for(let d=0,h=e.count;d<h;d+=3){let g=e.getX(d+0),x=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,m),a.add(u),c.add(u),l.add(u),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,h=t.count;d<h;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)dn.fromBufferAttribute(e,t),dn.normalize(),e.setXYZ(t,dn.x,dn.y,dn.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,f=a.normalized,d=new l.constructor(c.length*u),h=0,g=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?h=c[x]*a.data.stride+a.offset:h=c[x]*u;for(let p=0;p<u;p++)d[g++]=l[h++]}return new $e(d,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let a in r){let c=r[a],l=e(c,i);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let c=[],l=s[a];for(let u=0,f=l.length;u<f;u++){let d=l[u],h=e(d,i);c.push(h)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let r={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let f=0,d=l.length;f<d;f++){let h=l[f];u.push(h.toJSON(e.data))}u.length>0&&(r[c]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let l in r){let u=r[l];this.setAttribute(l,u.clone(t))}let s=e.morphAttributes;for(let l in s){let u=[],f=s[l];for(let d=0,h=f.length;d<h;d++)u.push(f[d].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ap=new Xe,vs=new xl,Kc=new $n,Rp=new H,Jc=new H,jc=new H,Qc=new H,lf=new H,el=new H,Cp=new H,tl=new H,ke=class extends pn{constructor(e=new Ke,t=new nn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){el.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let u=a[c],f=s[c];u!==0&&(lf.fromBufferAttribute(f,e),o?el.addScaledVector(lf,u):el.addScaledVector(lf.sub(t),u))}t.add(el)}return t}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Kc.copy(i.boundingSphere),Kc.applyMatrix4(s),vs.copy(e.ray).recast(e.near),!(Kc.containsPoint(vs.origin)===!1&&(vs.intersectSphere(Kc,Rp)===null||vs.origin.distanceToSquared(Rp)>(e.far-e.near)**2))&&(Ap.copy(s).invert(),vs.copy(e.ray).applyMatrix4(Ap),!(i.boundingBox!==null&&vs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,vs)))}_computeIntersections(e,t,i){let r,s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,u=s.attributes.uv1,f=s.attributes.normal,d=s.groups,h=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=o[m.materialIndex],_=Math.max(m.start,h.start),y=Math.min(a.count,Math.min(m.start+m.count,h.start+h.count));for(let v=_,b=y;v<b;v+=3){let E=a.getX(v),A=a.getX(v+1),T=a.getX(v+2);r=nl(this,p,e,i,l,u,f,E,A,T),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,h.start),x=Math.min(a.count,h.start+h.count);for(let m=g,p=x;m<p;m+=3){let _=a.getX(m),y=a.getX(m+1),v=a.getX(m+2);r=nl(this,o,e,i,l,u,f,_,y,v),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=o[m.materialIndex],_=Math.max(m.start,h.start),y=Math.min(c.count,Math.min(m.start+m.count,h.start+h.count));for(let v=_,b=y;v<b;v+=3){let E=v,A=v+1,T=v+2;r=nl(this,p,e,i,l,u,f,E,A,T),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,h.start),x=Math.min(c.count,h.start+h.count);for(let m=g,p=x;m<p;m+=3){let _=m,y=m+1,v=m+2;r=nl(this,o,e,i,l,u,f,_,y,v),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};function _2(n,e,t,i,r,s,o,a){let c;if(e.side===yn?c=i.intersectTriangle(o,s,r,!0,a):c=i.intersectTriangle(r,s,o,e.side===xr,a),c===null)return null;tl.copy(a),tl.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(tl);return l<t.near||l>t.far?null:{distance:l,point:tl.clone(),object:n}}function nl(n,e,t,i,r,s,o,a,c,l){n.getVertexPosition(a,Jc),n.getVertexPosition(c,jc),n.getVertexPosition(l,Qc);let u=_2(n,e,t,i,Jc,jc,Qc,Cp);if(u){let f=new H;Vr.getBarycoord(Cp,Jc,jc,Qc,f),r&&(u.uv=Vr.getInterpolatedAttribute(r,a,c,l,f,new Te)),s&&(u.uv1=Vr.getInterpolatedAttribute(s,a,c,l,f,new Te)),o&&(u.normal=Vr.getInterpolatedAttribute(o,a,c,l,f,new H),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new H,materialIndex:0};Vr.getNormal(Jc,jc,Qc,d.normal),u.face=d,u.barycoord=f}return u}var ut=class n extends Ke{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let c=[],l=[],u=[],f=[],d=0,h=0;g("z","y","x",-1,-1,i,t,e,o,s,0),g("z","y","x",1,-1,i,t,-e,o,s,1),g("x","z","y",1,1,e,i,t,r,o,2),g("x","z","y",1,-1,e,i,-t,r,o,3),g("x","y","z",1,-1,e,t,i,r,s,4),g("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(c),this.setAttribute("position",new Pe(l,3)),this.setAttribute("normal",new Pe(u,3)),this.setAttribute("uv",new Pe(f,2));function g(x,m,p,_,y,v,b,E,A,T,w){let M=v/A,S=b/T,R=v/2,C=b/2,P=E/2,L=A+1,F=T+1,V=0,D=0,G=new H;for(let N=0;N<F;N++){let O=N*S-C;for(let X=0;X<L;X++){let j=X*M-R;G[x]=j*_,G[m]=O*y,G[p]=P,l.push(G.x,G.y,G.z),G[x]=0,G[m]=0,G[p]=E>0?1:-1,u.push(G.x,G.y,G.z),f.push(X/A),f.push(1-N/T),V+=1}}for(let N=0;N<T;N++)for(let O=0;O<A;O++){let X=d+O+L*N,j=d+O+L*(N+1),ue=d+(O+1)+L*(N+1),oe=d+(O+1)+L*N;c.push(X,j,oe),c.push(j,ue,oe),D+=6}a.addGroup(h,D,w),h+=D,d+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function zs(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function Fn(n){let e={};for(let t=0;t<n.length;t++){let i=zs(n[t]);for(let r in i)e[r]=i[r]}return e}function b2(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Xf(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:vt.workingColorSpace}var Uh={clone:zs,merge:Fn},M2=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,E2=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,yt=class extends _r{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=M2,this.fragmentShader=E2,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=zs(e.uniforms),this.uniformsGroups=b2(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Ss=class extends pn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Xe,this.projectionMatrix=new Xe,this.projectionMatrixInverse=new Xe,this.coordinateSystem=Ei,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},zr=new H,Ip=new Te,Pp=new Te,Yt=class extends Ss{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Co*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ca*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Co*2*Math.atan(Math.tan(Ca*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){zr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(zr.x,zr.y).multiplyScalar(-e/zr.z),zr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(zr.x,zr.y).multiplyScalar(-e/zr.z)}getViewSize(e,t){return this.getViewBounds(e,Ip,Pp),t.subVectors(Pp,Ip)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ca*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,t-=o.offsetY*i/l,r*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Eo=-90,wo=1,yl=class extends pn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Yt(Eo,wo,e,t);r.layers=this.layers,this.add(r);let s=new Yt(Eo,wo,e,t);s.layers=this.layers,this.add(s);let o=new Yt(Eo,wo,e,t);o.layers=this.layers,this.add(o);let a=new Yt(Eo,wo,e,t);a.layers=this.layers,this.add(a);let c=new Yt(Eo,wo,e,t);c.layers=this.layers,this.add(c);let l=new Yt(Eo,wo,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,c]=t;for(let l of t)this.remove(l);if(e===Ei)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Ua)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,c,l,u]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,o),e.setRenderTarget(i,2,r),e.render(t,a),e.setRenderTarget(i,3,r),e.render(t,c),e.setRenderTarget(i,4,r),e.render(t,l),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,r),e.render(t,u),e.setRenderTarget(f,d,h),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Ga=class extends kn{constructor(e=[],t=Bs,i,r,s,o,a,c,l,u){super(e,t,i,r,s,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},_l=class extends on{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Ga(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new ut(5,5,5),s=new yt({name:"CubemapFromEquirect",uniforms:zs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:yn,blending:Mr});s.uniforms.tEquirect.value=t;let o=new ke(r,s),a=t.minFilter;return t.minFilter===Lt&&(t.minFilter=wt),new yl(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}},dt=class extends pn{constructor(){super(),this.isGroup=!0,this.type="Group"}},w2={type:"move"},Lo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new dt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new dt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new dt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,i),p=this._getHandJoint(l,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],d=u.position.distanceTo(f.position),h=.02,g=.005;l.inputState.pinching&&d>h+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=h-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(w2)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new dt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}};var Bi=class extends pn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new tn,this.environmentIntensity=1,this.environmentRotation=new tn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Zt=class extends kn{constructor(e=null,t=1,i=1,r,s,o,a,c,l=Kn,u=Kn,f,d){super(null,o,a,c,l,u,r,s,f,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Xr=class extends $e{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},So=new Xe,Lp=new Xe,il=[],Dp=new Zn,S2=new Xe,wa=new ke,Sa=new $n,br=class extends ke{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Xr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,S2)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Zn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,So),Dp.copy(e.boundingBox).applyMatrix4(So),this.boundingBox.union(Dp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new $n),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,So),Sa.copy(e.boundingSphere).applyMatrix4(So),this.boundingSphere.union(Sa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(wa.geometry=this.geometry,wa.material=this.material,wa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Sa.copy(this.boundingSphere),Sa.applyMatrix4(i),e.ray.intersectsSphere(Sa)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,So),Lp.multiplyMatrices(i,So),wa.matrixWorld=Lp,wa.raycast(e,il);for(let o=0,a=il.length;o<a;o++){let c=il[o];c.instanceId=s,c.object=this,t.push(c)}il.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Xr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Zt(new Float32Array(r*this.count),r,this.count,ih,fi));let s=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=r*e;s[c]=a,s.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},hf=new H,T2=new H,A2=new ct,Mi=class{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=hf.subVectors(i,t).cross(T2.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(hf),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||A2.getNormalMatrix(e),r=this.coplanarPoint(hf).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},xs=new $n,R2=new Te(.5,.5),rl=new H,qr=class{constructor(e=new Mi,t=new Mi,i=new Mi,r=new Mi,s=new Mi,o=new Mi){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ei,i=!1){let r=this.planes,s=e.elements,o=s[0],a=s[1],c=s[2],l=s[3],u=s[4],f=s[5],d=s[6],h=s[7],g=s[8],x=s[9],m=s[10],p=s[11],_=s[12],y=s[13],v=s[14],b=s[15];if(r[0].setComponents(l-o,h-u,p-g,b-_).normalize(),r[1].setComponents(l+o,h+u,p+g,b+_).normalize(),r[2].setComponents(l+a,h+f,p+x,b+y).normalize(),r[3].setComponents(l-a,h-f,p-x,b-y).normalize(),i)r[4].setComponents(c,d,m,v).normalize(),r[5].setComponents(l-c,h-d,p-m,b-v).normalize();else if(r[4].setComponents(l-c,h-d,p-m,b-v).normalize(),t===Ei)r[5].setComponents(l+c,h+d,p+m,b+v).normalize();else if(t===Ua)r[5].setComponents(c,d,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),xs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),xs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(xs)}intersectsSprite(e){xs.center.set(0,0,0);let t=R2.distanceTo(e.center);return xs.radius=.7071067811865476+t,xs.applyMatrix4(e.matrixWorld),this.intersectsSphere(xs)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(rl.x=r.normal.x>0?e.max.x:e.min.x,rl.y=r.normal.y>0?e.max.y:e.min.y,rl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(rl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},$i=new Xe,Ki=new qr,bl=class n{constructor(){this.coordinateSystem=Ei}intersectsObject(e,t){if(!t.isArrayCamera||t.cameras.length===0)return!1;for(let i=0;i<t.cameras.length;i++){let r=t.cameras[i];if($i.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),Ki.setFromProjectionMatrix($i,r.coordinateSystem,r.reversedDepth),Ki.intersectsObject(e))return!0}return!1}intersectsSprite(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let i=0;i<t.cameras.length;i++){let r=t.cameras[i];if($i.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),Ki.setFromProjectionMatrix($i,r.coordinateSystem,r.reversedDepth),Ki.intersectsSprite(e))return!0}return!1}intersectsSphere(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let i=0;i<t.cameras.length;i++){let r=t.cameras[i];if($i.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),Ki.setFromProjectionMatrix($i,r.coordinateSystem,r.reversedDepth),Ki.intersectsSphere(e))return!0}return!1}intersectsBox(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let i=0;i<t.cameras.length;i++){let r=t.cameras[i];if($i.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),Ki.setFromProjectionMatrix($i,r.coordinateSystem,r.reversedDepth),Ki.intersectsBox(e))return!0}return!1}containsPoint(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let i=0;i<t.cameras.length;i++){let r=t.cameras[i];if($i.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),Ki.setFromProjectionMatrix($i,r.coordinateSystem,r.reversedDepth),Ki.containsPoint(e))return!0}return!1}clone(){return new n}};function uf(n,e){return n-e}function C2(n,e){return n.z-e.z}function I2(n,e){return e.z-n.z}var Ef=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,i,r){let s=this.pool,o=this.list;this.index>=s.length&&s.push({start:-1,count:-1,z:-1,index:-1});let a=s[this.index];o.push(a),this.index++,a.start=e,a.count=t,a.z=i,a.index=r}reset(){this.list.length=0,this.index=0}},Yn=new Xe,P2=new Fe(1,1,1),Fp=new qr,L2=new bl,sl=new Zn,ys=new $n,Ta=new H,Up=new H,D2=new H,ff=new Ef,Dn=new ke,ol=[];function F2(n,e,t=0){let i=e.itemSize;if(n.isInterleavedBufferAttribute||n.array.constructor!==e.array.constructor){let r=n.count;for(let s=0;s<r;s++)for(let o=0;o<i;o++)e.setComponent(s+t,o,n.getComponent(s,o))}else e.array.set(n.array,t*i);e.needsUpdate=!0}function _s(n,e){if(n.constructor!==e.constructor){let t=Math.min(n.length,e.length);for(let i=0;i<t;i++)e[i]=n[i]}else{let t=Math.min(n.length,e.length);e.set(new n.constructor(n.buffer,0,t))}}var Wa=class extends ke{constructor(e,t,i=t*2,r){super(new Ke,r),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=e,this._maxVertexCount=t,this._maxIndexCount=i,this._multiDrawCounts=new Int32Array(e),this._multiDrawStarts=new Int32Array(e),this._multiDrawCount=0,this._multiDrawInstances=null,this._matricesTexture=null,this._indirectTexture=null,this._colorsTexture=null,this._initMatricesTexture(),this._initIndirectTexture()}get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}_initMatricesTexture(){let e=Math.sqrt(this._maxInstanceCount*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4),i=new Zt(t,e,e,Jn,fi);this._matricesTexture=i}_initIndirectTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Uint32Array(e*e),i=new Zt(t,e,e,sc,wr);this._indirectTexture=i}_initColorsTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Float32Array(e*e*4).fill(1),i=new Zt(t,e,e,Jn,fi);i.colorSpace=vt.workingColorSpace,this._colorsTexture=i}_initializeGeometry(e){let t=this.geometry,i=this._maxVertexCount,r=this._maxIndexCount;if(this._geometryInitialized===!1){for(let s in e.attributes){let o=e.getAttribute(s),{array:a,itemSize:c,normalized:l}=o,u=new a.constructor(i*c),f=new $e(u,c,l);t.setAttribute(s,f)}if(e.getIndex()!==null){let s=i>65535?new Uint32Array(r):new Uint16Array(r);t.setIndex(new $e(s,1))}this._geometryInitialized=!0}}_validateGeometry(e){let t=this.geometry;if(!!e.getIndex()!=!!t.getIndex())throw new Error('THREE.BatchedMesh: All geometries must consistently have "index".');for(let i in t.attributes){if(!e.hasAttribute(i))throw new Error(`THREE.BatchedMesh: Added geometry missing "${i}". All geometries must have consistent attributes.`);let r=e.getAttribute(i),s=t.getAttribute(i);if(r.itemSize!==s.itemSize||r.normalized!==s.normalized)throw new Error("THREE.BatchedMesh: All attributes must have a consistent itemSize and normalized value.")}}validateInstanceId(e){let t=this._instanceInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid instanceId ${e}. Instance is either out of range or has been deleted.`)}validateGeometryId(e){let t=this._geometryInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid geometryId ${e}. Geometry is either out of range or has been deleted.`)}setCustomSort(e){return this.customSort=e,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Zn);let e=this.boundingBox,t=this._instanceInfo;e.makeEmpty();for(let i=0,r=t.length;i<r;i++){if(t[i].active===!1)continue;let s=t[i].geometryIndex;this.getMatrixAt(i,Yn),this.getBoundingBoxAt(s,sl).applyMatrix4(Yn),e.union(sl)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $n);let e=this.boundingSphere,t=this._instanceInfo;e.makeEmpty();for(let i=0,r=t.length;i<r;i++){if(t[i].active===!1)continue;let s=t[i].geometryIndex;this.getMatrixAt(i,Yn),this.getBoundingSphereAt(s,ys).applyMatrix4(Yn),e.union(ys)}}addInstance(e){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("THREE.BatchedMesh: Maximum item count reached.");let i={visible:!0,active:!0,geometryIndex:e},r=null;this._availableInstanceIds.length>0?(this._availableInstanceIds.sort(uf),r=this._availableInstanceIds.shift(),this._instanceInfo[r]=i):(r=this._instanceInfo.length,this._instanceInfo.push(i));let s=this._matricesTexture;Yn.identity().toArray(s.image.data,r*16),s.needsUpdate=!0;let o=this._colorsTexture;return o&&(P2.toArray(o.image.data,r*4),o.needsUpdate=!0),this._visibilityChanged=!0,r}addGeometry(e,t=-1,i=-1){this._initializeGeometry(e),this._validateGeometry(e);let r={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},s=this._geometryInfo;r.vertexStart=this._nextVertexStart,r.reservedVertexCount=t===-1?e.getAttribute("position").count:t;let o=e.getIndex();if(o!==null&&(r.indexStart=this._nextIndexStart,r.reservedIndexCount=i===-1?o.count:i),r.indexStart!==-1&&r.indexStart+r.reservedIndexCount>this._maxIndexCount||r.vertexStart+r.reservedVertexCount>this._maxVertexCount)throw new Error("THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.");let c;return this._availableGeometryIds.length>0?(this._availableGeometryIds.sort(uf),c=this._availableGeometryIds.shift(),s[c]=r):(c=this._geometryCount,this._geometryCount++,s.push(r)),this.setGeometryAt(c,e),this._nextIndexStart=r.indexStart+r.reservedIndexCount,this._nextVertexStart=r.vertexStart+r.reservedVertexCount,c}setGeometryAt(e,t){if(e>=this._geometryCount)throw new Error("THREE.BatchedMesh: Maximum geometry count reached.");this._validateGeometry(t);let i=this.geometry,r=i.getIndex()!==null,s=i.getIndex(),o=t.getIndex(),a=this._geometryInfo[e];if(r&&o.count>a.reservedIndexCount||t.attributes.position.count>a.reservedVertexCount)throw new Error("THREE.BatchedMesh: Reserved space not large enough for provided geometry.");let c=a.vertexStart,l=a.reservedVertexCount;a.vertexCount=t.getAttribute("position").count;for(let u in i.attributes){let f=t.getAttribute(u),d=i.getAttribute(u);F2(f,d,c);let h=f.itemSize;for(let g=f.count,x=l;g<x;g++){let m=c+g;for(let p=0;p<h;p++)d.setComponent(m,p,0)}d.needsUpdate=!0,d.addUpdateRange(c*h,l*h)}if(r){let u=a.indexStart,f=a.reservedIndexCount;a.indexCount=t.getIndex().count;for(let d=0;d<o.count;d++)s.setX(u+d,c+o.getX(d));for(let d=o.count,h=f;d<h;d++)s.setX(u+d,c);s.needsUpdate=!0,s.addUpdateRange(u,a.reservedIndexCount)}return a.start=r?a.indexStart:a.vertexStart,a.count=r?a.indexCount:a.vertexCount,a.boundingBox=null,t.boundingBox!==null&&(a.boundingBox=t.boundingBox.clone()),a.boundingSphere=null,t.boundingSphere!==null&&(a.boundingSphere=t.boundingSphere.clone()),this._visibilityChanged=!0,e}deleteGeometry(e){let t=this._geometryInfo;if(e>=t.length||t[e].active===!1)return this;let i=this._instanceInfo;for(let r=0,s=i.length;r<s;r++)i[r].active&&i[r].geometryIndex===e&&this.deleteInstance(r);return t[e].active=!1,this._availableGeometryIds.push(e),this._visibilityChanged=!0,this}deleteInstance(e){return this.validateInstanceId(e),this._instanceInfo[e].active=!1,this._availableInstanceIds.push(e),this._visibilityChanged=!0,this}optimize(){let e=0,t=0,i=this._geometryInfo,r=i.map((o,a)=>a).sort((o,a)=>i[o].vertexStart-i[a].vertexStart),s=this.geometry;for(let o=0,a=i.length;o<a;o++){let c=r[o],l=i[c];if(l.active!==!1){if(s.index!==null){if(l.indexStart!==t){let{indexStart:u,vertexStart:f,reservedIndexCount:d}=l,h=s.index,g=h.array,x=e-f;for(let m=u;m<u+d;m++)g[m]=g[m]+x;h.array.copyWithin(t,u,u+d),h.addUpdateRange(t,d),l.indexStart=t}t+=l.reservedIndexCount}if(l.vertexStart!==e){let{vertexStart:u,reservedVertexCount:f}=l,d=s.attributes;for(let h in d){let g=d[h],{array:x,itemSize:m}=g;x.copyWithin(e*m,u*m,(u+f)*m),g.addUpdateRange(e*m,f*m)}l.vertexStart=e}e+=l.reservedVertexCount,l.start=s.index?l.indexStart:l.vertexStart,this._nextIndexStart=s.index?l.indexStart+l.reservedIndexCount:0,this._nextVertexStart=l.vertexStart+l.reservedVertexCount}}return this}getBoundingBoxAt(e,t){if(e>=this._geometryCount)return null;let i=this.geometry,r=this._geometryInfo[e];if(r.boundingBox===null){let s=new Zn,o=i.index,a=i.attributes.position;for(let c=r.start,l=r.start+r.count;c<l;c++){let u=c;o&&(u=o.getX(u)),s.expandByPoint(Ta.fromBufferAttribute(a,u))}r.boundingBox=s}return t.copy(r.boundingBox),t}getBoundingSphereAt(e,t){if(e>=this._geometryCount)return null;let i=this.geometry,r=this._geometryInfo[e];if(r.boundingSphere===null){let s=new $n;this.getBoundingBoxAt(e,sl),sl.getCenter(s.center);let o=i.index,a=i.attributes.position,c=0;for(let l=r.start,u=r.start+r.count;l<u;l++){let f=l;o&&(f=o.getX(f)),Ta.fromBufferAttribute(a,f),c=Math.max(c,s.center.distanceToSquared(Ta))}s.radius=Math.sqrt(c),r.boundingSphere=s}return t.copy(r.boundingSphere),t}setMatrixAt(e,t){this.validateInstanceId(e);let i=this._matricesTexture,r=this._matricesTexture.image.data;return t.toArray(r,e*16),i.needsUpdate=!0,this}getMatrixAt(e,t){return this.validateInstanceId(e),t.fromArray(this._matricesTexture.image.data,e*16)}setColorAt(e,t){return this.validateInstanceId(e),this._colorsTexture===null&&this._initColorsTexture(),t.toArray(this._colorsTexture.image.data,e*4),this._colorsTexture.needsUpdate=!0,this}getColorAt(e,t){return this.validateInstanceId(e),t.fromArray(this._colorsTexture.image.data,e*4)}setVisibleAt(e,t){return this.validateInstanceId(e),this._instanceInfo[e].visible===t?this:(this._instanceInfo[e].visible=t,this._visibilityChanged=!0,this)}getVisibleAt(e){return this.validateInstanceId(e),this._instanceInfo[e].visible}setGeometryIdAt(e,t){return this.validateInstanceId(e),this.validateGeometryId(t),this._instanceInfo[e].geometryIndex=t,this}getGeometryIdAt(e){return this.validateInstanceId(e),this._instanceInfo[e].geometryIndex}getGeometryRangeAt(e,t={}){this.validateGeometryId(e);let i=this._geometryInfo[e];return t.vertexStart=i.vertexStart,t.vertexCount=i.vertexCount,t.reservedVertexCount=i.reservedVertexCount,t.indexStart=i.indexStart,t.indexCount=i.indexCount,t.reservedIndexCount=i.reservedIndexCount,t.start=i.start,t.count=i.count,t}setInstanceCount(e){let t=this._availableInstanceIds,i=this._instanceInfo;for(t.sort(uf);t[t.length-1]===i.length-1;)i.pop(),t.pop();if(e<i.length)throw new Error(`BatchedMesh: Instance ids outside the range ${e} are being used. Cannot shrink instance count.`);let r=new Int32Array(e),s=new Int32Array(e);_s(this._multiDrawCounts,r),_s(this._multiDrawStarts,s),this._multiDrawCounts=r,this._multiDrawStarts=s,this._maxInstanceCount=e;let o=this._indirectTexture,a=this._matricesTexture,c=this._colorsTexture;o.dispose(),this._initIndirectTexture(),_s(o.image.data,this._indirectTexture.image.data),a.dispose(),this._initMatricesTexture(),_s(a.image.data,this._matricesTexture.image.data),c&&(c.dispose(),this._initColorsTexture(),_s(c.image.data,this._colorsTexture.image.data))}setGeometrySize(e,t){let i=[...this._geometryInfo].filter(a=>a.active);if(Math.max(...i.map(a=>a.vertexStart+a.reservedVertexCount))>e)throw new Error(`BatchedMesh: Geometry vertex values are being used outside the range ${t}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...i.map(c=>c.indexStart+c.reservedIndexCount))>t)throw new Error(`BatchedMesh: Geometry index values are being used outside the range ${t}. Cannot shrink further.`);let s=this.geometry;s.dispose(),this._maxVertexCount=e,this._maxIndexCount=t,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new Ke,this._initializeGeometry(s));let o=this.geometry;s.index&&_s(s.index.array,o.index.array);for(let a in s.attributes)_s(s.attributes[a].array,o.attributes[a].array)}raycast(e,t){let i=this._instanceInfo,r=this._geometryInfo,s=this.matrixWorld,o=this.geometry;Dn.material=this.material,Dn.geometry.index=o.index,Dn.geometry.attributes=o.attributes,Dn.geometry.boundingBox===null&&(Dn.geometry.boundingBox=new Zn),Dn.geometry.boundingSphere===null&&(Dn.geometry.boundingSphere=new $n);for(let a=0,c=i.length;a<c;a++){if(!i[a].visible||!i[a].active)continue;let l=i[a].geometryIndex,u=r[l];Dn.geometry.setDrawRange(u.start,u.count),this.getMatrixAt(a,Dn.matrixWorld).premultiply(s),this.getBoundingBoxAt(l,Dn.geometry.boundingBox),this.getBoundingSphereAt(l,Dn.geometry.boundingSphere),Dn.raycast(e,ol);for(let f=0,d=ol.length;f<d;f++){let h=ol[f];h.object=this,h.batchId=a,t.push(h)}ol.length=0}Dn.material=null,Dn.geometry.index=null,Dn.geometry.attributes={},Dn.geometry.setDrawRange(0,1/0)}copy(e){return super.copy(e),this.geometry=e.geometry.clone(),this.perObjectFrustumCulled=e.perObjectFrustumCulled,this.sortObjects=e.sortObjects,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this._geometryInfo=e._geometryInfo.map(t=>({...t,boundingBox:t.boundingBox!==null?t.boundingBox.clone():null,boundingSphere:t.boundingSphere!==null?t.boundingSphere.clone():null})),this._instanceInfo=e._instanceInfo.map(t=>({...t})),this._availableInstanceIds=e._availableInstanceIds.slice(),this._availableGeometryIds=e._availableGeometryIds.slice(),this._nextIndexStart=e._nextIndexStart,this._nextVertexStart=e._nextVertexStart,this._geometryCount=e._geometryCount,this._maxInstanceCount=e._maxInstanceCount,this._maxVertexCount=e._maxVertexCount,this._maxIndexCount=e._maxIndexCount,this._geometryInitialized=e._geometryInitialized,this._multiDrawCounts=e._multiDrawCounts.slice(),this._multiDrawStarts=e._multiDrawStarts.slice(),this._indirectTexture=e._indirectTexture.clone(),this._indirectTexture.image.data=this._indirectTexture.image.data.slice(),this._matricesTexture=e._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),this._colorsTexture!==null&&(this._colorsTexture=e._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()),this}dispose(){this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null)}onBeforeRender(e,t,i,r,s){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let o=r.getIndex(),a=o===null?1:o.array.BYTES_PER_ELEMENT,c=this._instanceInfo,l=this._multiDrawStarts,u=this._multiDrawCounts,f=this._geometryInfo,d=this.perObjectFrustumCulled,h=this._indirectTexture,g=h.image.data,x=i.isArrayCamera?L2:Fp;d&&!i.isArrayCamera&&(Yn.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse).multiply(this.matrixWorld),Fp.setFromProjectionMatrix(Yn,i.coordinateSystem,i.reversedDepth));let m=0;if(this.sortObjects){Yn.copy(this.matrixWorld).invert(),Ta.setFromMatrixPosition(i.matrixWorld).applyMatrix4(Yn),Up.set(0,0,-1).transformDirection(i.matrixWorld).transformDirection(Yn);for(let y=0,v=c.length;y<v;y++)if(c[y].visible&&c[y].active){let b=c[y].geometryIndex;this.getMatrixAt(y,Yn),this.getBoundingSphereAt(b,ys).applyMatrix4(Yn);let E=!1;if(d&&(E=!x.intersectsSphere(ys,i)),!E){let A=f[b],T=D2.subVectors(ys.center,Ta).dot(Up);ff.push(A.start,A.count,T,y)}}let p=ff.list,_=this.customSort;_===null?p.sort(s.transparent?I2:C2):_.call(this,p,i);for(let y=0,v=p.length;y<v;y++){let b=p[y];l[m]=b.start*a,u[m]=b.count,g[m]=b.index,m++}ff.reset()}else for(let p=0,_=c.length;p<_;p++)if(c[p].visible&&c[p].active){let y=c[p].geometryIndex,v=!1;if(d&&(this.getMatrixAt(p,Yn),this.getBoundingSphereAt(y,ys).applyMatrix4(Yn),v=!x.intersectsSphere(ys,i)),!v){let b=f[y];l[m]=b.start*a,u[m]=b.count,g[m]=p,m++}}h.needsUpdate=!0,this._multiDrawCount=m,this._visibilityChanged=!1}onBeforeShadow(e,t,i,r,s,o){this.onBeforeRender(e,null,r,s,o)}};var jn=class extends kn{constructor(e,t,i,r,s,o,a,c,l){super(e,t,i,r,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Xa=class extends kn{constructor(e,t,i=wr,r,s,o,a=Kn,c=Kn,l,u=Ro,f=1){if(u!==Ro&&u!==ko)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:f};super(d,r,s,o,a,c,u,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Po(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},qa=class extends kn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ts=class n extends Ke{constructor(e=1,t=1,i=4,r=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:r,heightSegments:s},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),r=Math.max(3,Math.floor(r)),s=Math.max(1,Math.floor(s));let o=[],a=[],c=[],l=[],u=t/2,f=Math.PI/2*e,d=t,h=2*f+d,g=i*2+s,x=r+1,m=new H,p=new H;for(let _=0;_<=g;_++){let y=0,v=0,b=0,E=0;if(_<=i){let w=_/i,M=w*Math.PI/2;v=-u-e*Math.cos(M),b=e*Math.sin(M),E=-e*Math.cos(M),y=w*f}else if(_<=i+s){let w=(_-i)/s;v=-u+w*t,b=e,E=0,y=f+w*d}else{let w=(_-i-s)/i,M=w*Math.PI/2;v=u+e*Math.sin(M),b=e*Math.cos(M),E=e*Math.sin(M),y=f+d+w*f}let A=Math.max(0,Math.min(1,y/h)),T=0;_===0?T=.5/r:_===g&&(T=-.5/r);for(let w=0;w<=r;w++){let M=w/r,S=M*Math.PI*2,R=Math.sin(S),C=Math.cos(S);p.x=-b*C,p.y=v,p.z=b*R,a.push(p.x,p.y,p.z),m.set(-b*C,E,b*R),m.normalize(),c.push(m.x,m.y,m.z),l.push(M+T,A)}if(_>0){let w=(_-1)*x;for(let M=0;M<r;M++){let S=w+M,R=w+M+1,C=_*x+M,P=_*x+M+1;o.push(S,R,C),o.push(R,P,C)}}}this.setIndex(o),this.setAttribute("position",new Pe(a,3)),this.setAttribute("normal",new Pe(c,3)),this.setAttribute("uv",new Pe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Oi=class n extends Ke{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);let s=[],o=[],a=[],c=[],l=new H,u=new Te;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let f=0,d=3;f<=t;f++,d+=3){let h=i+f/t*r;l.x=e*Math.cos(h),l.y=e*Math.sin(h),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[d]/e+1)/2,u.y=(o[d+1]/e+1)/2,c.push(u.x,u.y)}for(let f=1;f<=t;f++)s.push(f,f+1,0);this.setIndex(s),this.setAttribute("position",new Pe(o,3)),this.setAttribute("normal",new Pe(a,3)),this.setAttribute("uv",new Pe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Mt=class n extends Ke{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};let l=this;r=Math.floor(r),s=Math.floor(s);let u=[],f=[],d=[],h=[],g=0,x=[],m=i/2,p=0;_(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new Pe(f,3)),this.setAttribute("normal",new Pe(d,3)),this.setAttribute("uv",new Pe(h,2));function _(){let v=new H,b=new H,E=0,A=(t-e)/i;for(let T=0;T<=s;T++){let w=[],M=T/s,S=M*(t-e)+e;for(let R=0;R<=r;R++){let C=R/r,P=C*c+a,L=Math.sin(P),F=Math.cos(P);b.x=S*L,b.y=-M*i+m,b.z=S*F,f.push(b.x,b.y,b.z),v.set(L,A,F).normalize(),d.push(v.x,v.y,v.z),h.push(C,1-M),w.push(g++)}x.push(w)}for(let T=0;T<r;T++)for(let w=0;w<s;w++){let M=x[w][T],S=x[w+1][T],R=x[w+1][T+1],C=x[w][T+1];(e>0||w!==0)&&(u.push(M,S,C),E+=3),(t>0||w!==s-1)&&(u.push(S,R,C),E+=3)}l.addGroup(p,E,0),p+=E}function y(v){let b=g,E=new Te,A=new H,T=0,w=v===!0?e:t,M=v===!0?1:-1;for(let R=1;R<=r;R++)f.push(0,m*M,0),d.push(0,M,0),h.push(.5,.5),g++;let S=g;for(let R=0;R<=r;R++){let P=R/r*c+a,L=Math.cos(P),F=Math.sin(P);A.x=w*F,A.y=m*M,A.z=w*L,f.push(A.x,A.y,A.z),d.push(0,M,0),E.x=L*.5+.5,E.y=F*.5*M+.5,h.push(E.x,E.y),g++}for(let R=0;R<r;R++){let C=b+R,P=S+R;v===!0?u.push(P,P+1,C):u.push(P+1,P,C),T+=3}l.addGroup(p,T,v===!0?1:2),p+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Ml=class n extends Ke{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};let s=[],o=[];a(r),l(i),u(),this.setAttribute("position",new Pe(s,3)),this.setAttribute("normal",new Pe(s.slice(),3)),this.setAttribute("uv",new Pe(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let y=new H,v=new H,b=new H;for(let E=0;E<t.length;E+=3)h(t[E+0],y),h(t[E+1],v),h(t[E+2],b),c(y,v,b,_)}function c(_,y,v,b){let E=b+1,A=[];for(let T=0;T<=E;T++){A[T]=[];let w=_.clone().lerp(v,T/E),M=y.clone().lerp(v,T/E),S=E-T;for(let R=0;R<=S;R++)R===0&&T===E?A[T][R]=w:A[T][R]=w.clone().lerp(M,R/S)}for(let T=0;T<E;T++)for(let w=0;w<2*(E-T)-1;w++){let M=Math.floor(w/2);w%2===0?(d(A[T][M+1]),d(A[T+1][M]),d(A[T][M])):(d(A[T][M+1]),d(A[T+1][M+1]),d(A[T+1][M]))}}function l(_){let y=new H;for(let v=0;v<s.length;v+=3)y.x=s[v+0],y.y=s[v+1],y.z=s[v+2],y.normalize().multiplyScalar(_),s[v+0]=y.x,s[v+1]=y.y,s[v+2]=y.z}function u(){let _=new H;for(let y=0;y<s.length;y+=3){_.x=s[y+0],_.y=s[y+1],_.z=s[y+2];let v=m(_)/2/Math.PI+.5,b=p(_)/Math.PI+.5;o.push(v,1-b)}g(),f()}function f(){for(let _=0;_<o.length;_+=6){let y=o[_+0],v=o[_+2],b=o[_+4],E=Math.max(y,v,b),A=Math.min(y,v,b);E>.9&&A<.1&&(y<.2&&(o[_+0]+=1),v<.2&&(o[_+2]+=1),b<.2&&(o[_+4]+=1))}}function d(_){s.push(_.x,_.y,_.z)}function h(_,y){let v=_*3;y.x=e[v+0],y.y=e[v+1],y.z=e[v+2]}function g(){let _=new H,y=new H,v=new H,b=new H,E=new Te,A=new Te,T=new Te;for(let w=0,M=0;w<s.length;w+=9,M+=6){_.set(s[w+0],s[w+1],s[w+2]),y.set(s[w+3],s[w+4],s[w+5]),v.set(s[w+6],s[w+7],s[w+8]),E.set(o[M+0],o[M+1]),A.set(o[M+2],o[M+3]),T.set(o[M+4],o[M+5]),b.copy(_).add(y).add(v).divideScalar(3);let S=m(b);x(E,M+0,_,S),x(A,M+2,y,S),x(T,M+4,v,S)}}function x(_,y,v,b){b<0&&_.x===1&&(o[y]=_.x-1),v.x===0&&v.z===0&&(o[y]=b/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}};var di=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),r=0,s=i.length,o;t?o=t:o=e*i[s-1];let a=0,c=s-1,l;for(;a<=c;)if(r=Math.floor(a+(c-a)/2),l=i[r]-o,l<0)a=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,i[r]===o)return r/(s-1);let u=i[r],d=i[r+1]-u,h=(o-u)/d;return(r+h)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),c=t||(o.isVector2?new Te:new H);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new H,r=[],s=[],o=[],a=new H,c=new Xe;for(let h=0;h<=e;h++){let g=h/e;r[h]=this.getTangentAt(g,new H)}s[0]=new H,o[0]=new H;let l=Number.MAX_VALUE,u=Math.abs(r[0].x),f=Math.abs(r[0].y),d=Math.abs(r[0].z);u<=l&&(l=u,i.set(1,0,0)),f<=l&&(l=f,i.set(0,1,0)),d<=l&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let h=1;h<=e;h++){if(s[h]=s[h-1].clone(),o[h]=o[h-1].clone(),a.crossVectors(r[h-1],r[h]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(ft(r[h-1].dot(r[h]),-1,1));s[h].applyMatrix4(c.makeRotationAxis(a,g))}o[h].crossVectors(r[h],s[h])}if(t===!0){let h=Math.acos(ft(s[0].dot(s[e]),-1,1));h/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(h=-h);for(let g=1;g<=e;g++)s[g].applyMatrix4(c.makeRotationAxis(r[g],h*g)),o[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Do=class extends di{constructor(e=0,t=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new Te){let i=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+e*s,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=c-this.aX,h=l-this.aY;c=d*u-h*f+this.aX,l=d*f+h*u+this.aY}return i.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Fo=class extends Do{constructor(e,t,i,r,s,o){super(e,t,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function qf(){let n=0,e=0,t=0,i=0;function r(s,o,a,c){n=s,e=a,t=-3*s+3*o-2*a-c,i=2*s-2*o+a+c}return{initCatmullRom:function(s,o,a,c,l){r(o,a,l*(a-s),l*(c-o))},initNonuniformCatmullRom:function(s,o,a,c,l,u,f){let d=(o-s)/l-(a-s)/(l+u)+(a-o)/u,h=(a-o)/u-(c-o)/(u+f)+(c-a)/f;d*=u,h*=u,r(o,a,d,h)},calc:function(s){let o=s*s,a=o*s;return n+e*s+t*o+i*a}}}var al=new H,df=new qf,pf=new qf,mf=new qf,Qn=class extends di{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new H){let i=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let l,u;this.closed||a>0?l=r[(a-1)%s]:(al.subVectors(r[0],r[1]).add(r[0]),l=al);let f=r[a%s],d=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:(al.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=al),this.curveType==="centripetal"||this.curveType==="chordal"){let h=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(f),h),x=Math.pow(f.distanceToSquared(d),h),m=Math.pow(d.distanceToSquared(u),h);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),df.initNonuniformCatmullRom(l.x,f.x,d.x,u.x,g,x,m),pf.initNonuniformCatmullRom(l.y,f.y,d.y,u.y,g,x,m),mf.initNonuniformCatmullRom(l.z,f.z,d.z,u.z,g,x,m)}else this.curveType==="catmullrom"&&(df.initCatmullRom(l.x,f.x,d.x,u.x,this.tension),pf.initCatmullRom(l.y,f.y,d.y,u.y,this.tension),mf.initCatmullRom(l.z,f.z,d.z,u.z,this.tension));return i.set(df.calc(c),pf.calc(c),mf.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new H().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Np(n,e,t,i,r){let s=(i-e)*.5,o=(r-t)*.5,a=n*n,c=n*a;return(2*t-2*i+s+o)*c+(-3*t+3*i-2*s-o)*a+s*n+t}function U2(n,e){let t=1-n;return t*t*e}function N2(n,e){return 2*(1-n)*n*e}function B2(n,e){return n*n*e}function Pa(n,e,t,i){return U2(n,e)+N2(n,t)+B2(n,i)}function O2(n,e){let t=1-n;return t*t*t*e}function k2(n,e){let t=1-n;return 3*t*t*n*e}function H2(n,e){return 3*(1-n)*n*n*e}function z2(n,e){return n*n*n*e}function La(n,e,t,i,r){return O2(n,e)+k2(n,t)+H2(n,i)+z2(n,r)}var Ya=class extends di{constructor(e=new Te,t=new Te,i=new Te,r=new Te){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new Te){let i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(La(e,r.x,s.x,o.x,a.x),La(e,r.y,s.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},El=class extends di{constructor(e=new H,t=new H,i=new H,r=new H){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new H){let i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(La(e,r.x,s.x,o.x,a.x),La(e,r.y,s.y,o.y,a.y),La(e,r.z,s.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Za=class extends di{constructor(e=new Te,t=new Te){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Te){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Te){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wl=class extends di{constructor(e=new H,t=new H){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new H){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new H){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},$a=class extends di{constructor(e=new Te,t=new Te,i=new Te){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Te){let i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(Pa(e,r.x,s.x,o.x),Pa(e,r.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},As=class extends di{constructor(e=new H,t=new H,i=new H){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new H){let i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(Pa(e,r.x,s.x,o.x),Pa(e,r.y,s.y,o.y),Pa(e,r.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Rs=class extends di{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Te){let i=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,c=r[o===0?o:o-1],l=r[o],u=r[o>r.length-2?r.length-1:o+1],f=r[o>r.length-3?r.length-1:o+2];return i.set(Np(a,c.x,l.x,u.x,f.x),Np(a,c.y,l.y,u.y,f.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new Te().fromArray(r))}return this}},Sl=Object.freeze({__proto__:null,ArcCurve:Fo,CatmullRomCurve3:Qn,CubicBezierCurve:Ya,CubicBezierCurve3:El,EllipseCurve:Do,LineCurve:Za,LineCurve3:wl,QuadraticBezierCurve:$a,QuadraticBezierCurve3:As,SplineCurve:Rs}),Tl=class extends di{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Sl[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=i){let o=r[s]-i,a=this.curves[s],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let r=0,s=this.curves;r<s.length;r++){let o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let u=c[l];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(new Sl[r.type]().fromJSON(r))}return this}},ei=class extends Tl{constructor(e){super(),this.type="Path",this.currentPoint=new Te,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Za(this.currentPoint.clone(),new Te(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){let s=new $a(this.currentPoint.clone(),new Te(e,t),new Te(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,s,o){let a=new Ya(this.currentPoint.clone(),new Te(e,t),new Te(i,r),new Te(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Rs(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,s,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,i,r,s,o),this}absarc(e,t,i,r,s,o){return this.absellipse(e,t,i,i,r,s,o),this}ellipse(e,t,i,r,s,o,a,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,i,r,s,o,a,c),this}absellipse(e,t,i,r,s,o,a,c){let l=new Do(e,t,i,r,s,o,a,c);if(this.curves.length>0){let f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Bt=class extends ei{constructor(e){super(e),this.uuid=Hs(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(new ei().fromJSON(r))}return this}};function V2(n,e,t=2){let i=e&&e.length,r=i?e[0]*t:n.length,s=R0(n,0,r,t,!0),o=[];if(!s||s.next===s.prev)return o;let a,c,l;if(i&&(s=Y2(n,e,s,t)),n.length>80*t){a=1/0,c=1/0;let u=-1/0,f=-1/0;for(let d=t;d<r;d+=t){let h=n[d],g=n[d+1];h<a&&(a=h),g<c&&(c=g),h>u&&(u=h),g>f&&(f=g)}l=Math.max(u-a,f-c),l=l!==0?32767/l:0}return Ka(s,o,t,a,c,l,0),o}function R0(n,e,t,i,r){let s;if(r===rv(n,e,t,i)>0)for(let o=e;o<t;o+=i)s=Bp(o/i|0,n[o],n[o+1],s);else for(let o=t-i;o>=e;o-=i)s=Bp(o/i|0,n[o],n[o+1],s);return s&&Uo(s,s.next)&&(ja(s),s=s.next),s}function Cs(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Uo(t,t.next)||Gt(t.prev,t,t.next)===0)){if(ja(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Ka(n,e,t,i,r,s,o){if(!n)return;!o&&s&&j2(n,i,r,s);let a=n;for(;n.prev!==n.next;){let c=n.prev,l=n.next;if(s?W2(n,i,r,s):G2(n)){e.push(c.i,n.i,l.i),ja(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=X2(Cs(n),e),Ka(n,e,t,i,r,s,2)):o===2&&q2(n,e,t,i,r,s):Ka(Cs(n),e,t,i,r,s,1);break}}}function G2(n){let e=n.prev,t=n,i=n.next;if(Gt(e,t,i)>=0)return!1;let r=e.x,s=t.x,o=i.x,a=e.y,c=t.y,l=i.y,u=Math.min(r,s,o),f=Math.min(a,c,l),d=Math.max(r,s,o),h=Math.max(a,c,l),g=i.next;for(;g!==e;){if(g.x>=u&&g.x<=d&&g.y>=f&&g.y<=h&&Ra(r,a,s,c,o,l,g.x,g.y)&&Gt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function W2(n,e,t,i){let r=n.prev,s=n,o=n.next;if(Gt(r,s,o)>=0)return!1;let a=r.x,c=s.x,l=o.x,u=r.y,f=s.y,d=o.y,h=Math.min(a,c,l),g=Math.min(u,f,d),x=Math.max(a,c,l),m=Math.max(u,f,d),p=wf(h,g,e,t,i),_=wf(x,m,e,t,i),y=n.prevZ,v=n.nextZ;for(;y&&y.z>=p&&v&&v.z<=_;){if(y.x>=h&&y.x<=x&&y.y>=g&&y.y<=m&&y!==r&&y!==o&&Ra(a,u,c,f,l,d,y.x,y.y)&&Gt(y.prev,y,y.next)>=0||(y=y.prevZ,v.x>=h&&v.x<=x&&v.y>=g&&v.y<=m&&v!==r&&v!==o&&Ra(a,u,c,f,l,d,v.x,v.y)&&Gt(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;y&&y.z>=p;){if(y.x>=h&&y.x<=x&&y.y>=g&&y.y<=m&&y!==r&&y!==o&&Ra(a,u,c,f,l,d,y.x,y.y)&&Gt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;v&&v.z<=_;){if(v.x>=h&&v.x<=x&&v.y>=g&&v.y<=m&&v!==r&&v!==o&&Ra(a,u,c,f,l,d,v.x,v.y)&&Gt(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function X2(n,e){let t=n;do{let i=t.prev,r=t.next.next;!Uo(i,r)&&I0(i,t,t.next,r)&&Ja(i,r)&&Ja(r,i)&&(e.push(i.i,t.i,r.i),ja(t),ja(t.next),t=n=r),t=t.next}while(t!==n);return Cs(t)}function q2(n,e,t,i,r,s){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&tv(o,a)){let c=P0(o,a);o=Cs(o,o.next),c=Cs(c,c.next),Ka(o,e,t,i,r,s,0),Ka(c,e,t,i,r,s,0);return}a=a.next}o=o.next}while(o!==n)}function Y2(n,e,t,i){let r=[];for(let s=0,o=e.length;s<o;s++){let a=e[s]*i,c=s<o-1?e[s+1]*i:n.length,l=R0(n,a,c,i,!1);l===l.next&&(l.steiner=!0),r.push(ev(l))}r.sort(Z2);for(let s=0;s<r.length;s++)t=$2(r[s],t);return t}function Z2(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=i-r}return t}function $2(n,e){let t=K2(n,e);if(!t)return e;let i=P0(t,n);return Cs(i,i.next),Cs(t,t.next)}function K2(n,e){let t=e,i=n.x,r=n.y,s=-1/0,o;if(Uo(n,t))return t;do{if(Uo(n,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let f=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=i&&f>s&&(s=f,o=t.x<t.next.x?t:t.next,f===i))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,c=o.x,l=o.y,u=1/0;t=o;do{if(i>=t.x&&t.x>=c&&i!==t.x&&C0(r<l?i:s,r,c,l,r<l?s:i,r,t.x,t.y)){let f=Math.abs(r-t.y)/(i-t.x);Ja(t,n)&&(f<u||f===u&&(t.x>o.x||t.x===o.x&&J2(o,t)))&&(o=t,u=f)}t=t.next}while(t!==a);return o}function J2(n,e){return Gt(n.prev,n,e.prev)<0&&Gt(e.next,n,n.next)<0}function j2(n,e,t,i){let r=n;do r.z===0&&(r.z=wf(r.x,r.y,e,t,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,Q2(r)}function Q2(n){let e,t=1;do{let i=n,r;n=null;let s=null;for(e=0;i;){e++;let o=i,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||i.z<=o.z)?(r=i,i=i.nextZ,a--):(r=o,o=o.nextZ,c--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;i=o}s.nextZ=null,t*=2}while(e>1);return n}function wf(n,e,t,i,r){return n=(n-t)*r|0,e=(e-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function ev(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function C0(n,e,t,i,r,s,o,a){return(r-o)*(e-a)>=(n-o)*(s-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(i-a)}function Ra(n,e,t,i,r,s,o,a){return!(n===o&&e===a)&&C0(n,e,t,i,r,s,o,a)}function tv(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!nv(n,e)&&(Ja(n,e)&&Ja(e,n)&&iv(n,e)&&(Gt(n.prev,n,e.prev)||Gt(n,e.prev,e))||Uo(n,e)&&Gt(n.prev,n,n.next)>0&&Gt(e.prev,e,e.next)>0)}function Gt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Uo(n,e){return n.x===e.x&&n.y===e.y}function I0(n,e,t,i){let r=ll(Gt(n,e,t)),s=ll(Gt(n,e,i)),o=ll(Gt(t,i,n)),a=ll(Gt(t,i,e));return!!(r!==s&&o!==a||r===0&&cl(n,t,e)||s===0&&cl(n,i,e)||o===0&&cl(t,n,i)||a===0&&cl(t,e,i))}function cl(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function ll(n){return n>0?1:n<0?-1:0}function nv(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&I0(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Ja(n,e){return Gt(n.prev,n,n.next)<0?Gt(n,e,n.next)>=0&&Gt(n,n.prev,e)>=0:Gt(n,e,n.prev)<0||Gt(n,n.next,e)<0}function iv(n,e){let t=n,i=!1,r=(n.x+e.x)/2,s=(n.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function P0(n,e){let t=Sf(n.i,n.x,n.y),i=Sf(e.i,e.x,e.y),r=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function Bp(n,e,t,i){let r=Sf(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function ja(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Sf(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function rv(n,e,t,i){let r=0;for(let s=e,o=t-i;s<t;s+=i)r+=(n[o]-n[s])*(n[s+1]+n[o+1]),o=s;return r}var Tf=class{static triangulate(e,t,i=2){return V2(e,t,i)}},wi=class n{static area(e){let t=e.length,i=0;for(let r=t-1,s=0;s<t;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],r=[],s=[];Op(e),kp(i,e);let o=e.length;t.forEach(Op);for(let c=0;c<t.length;c++)r.push(o),o+=t[c].length,kp(i,t[c]);let a=Tf.triangulate(i,r);for(let c=0;c<a.length;c+=3)s.push(a.slice(c,c+3));return s}};function Op(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function kp(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var pi=class n extends Ke{constructor(e=new Bt([new Te(.5,.5),new Te(-.5,.5),new Te(-.5,-.5),new Te(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,r=[],s=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new Pe(r,3)),this.setAttribute("uv",new Pe(s,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,h=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:h-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:sv,y,v=!1,b,E,A,T;p&&(y=p.getSpacedPoints(u),v=!0,d=!1,b=p.computeFrenetFrames(u,!1),E=new H,A=new H,T=new H),d||(m=0,h=0,g=0,x=0);let w=a.extractPoints(l),M=w.shape,S=w.holes;if(!wi.isClockWise(M)){M=M.reverse();for(let Y=0,K=S.length;Y<K;Y++){let ee=S[Y];wi.isClockWise(ee)&&(S[Y]=ee.reverse())}}function C(Y){let ee=10000000000000001e-36,$=Y[0];for(let ne=1;ne<=Y.length;ne++){let ie=ne%Y.length,ae=Y[ie],Ee=ae.x-$.x,Ae=ae.y-$.y,U=Ee*Ee+Ae*Ae,I=Math.max(Math.abs(ae.x),Math.abs(ae.y),Math.abs($.x),Math.abs($.y)),W=ee*I*I;if(U<=W){Y.splice(ie,1),ne--;continue}$=ae}}C(M),S.forEach(C);let P=S.length,L=M;for(let Y=0;Y<P;Y++){let K=S[Y];M=M.concat(K)}function F(Y,K,ee){return K||console.error("THREE.ExtrudeGeometry: vec does not exist"),Y.clone().addScaledVector(K,ee)}let V=M.length;function D(Y,K,ee){let $,ne,ie,ae=Y.x-K.x,Ee=Y.y-K.y,Ae=ee.x-Y.x,U=ee.y-Y.y,I=ae*ae+Ee*Ee,W=ae*U-Ee*Ae;if(Math.abs(W)>Number.EPSILON){let Q=Math.sqrt(I),le=Math.sqrt(Ae*Ae+U*U),Z=K.x-Ee/Q,ge=K.y+ae/Q,fe=ee.x-U/le,Se=ee.y+Ae/le,ye=((fe-Z)*U-(Se-ge)*Ae)/(ae*U-Ee*Ae);$=Z+ae*ye-Y.x,ne=ge+Ee*ye-Y.y;let me=$*$+ne*ne;if(me<=2)return new Te($,ne);ie=Math.sqrt(me/2)}else{let Q=!1;ae>Number.EPSILON?Ae>Number.EPSILON&&(Q=!0):ae<-Number.EPSILON?Ae<-Number.EPSILON&&(Q=!0):Math.sign(Ee)===Math.sign(U)&&(Q=!0),Q?($=-Ee,ne=ae,ie=Math.sqrt(I)):($=ae,ne=Ee,ie=Math.sqrt(I/2))}return new Te($/ie,ne/ie)}let G=[];for(let Y=0,K=L.length,ee=K-1,$=Y+1;Y<K;Y++,ee++,$++)ee===K&&(ee=0),$===K&&($=0),G[Y]=D(L[Y],L[ee],L[$]);let N=[],O,X=G.concat();for(let Y=0,K=P;Y<K;Y++){let ee=S[Y];O=[];for(let $=0,ne=ee.length,ie=ne-1,ae=$+1;$<ne;$++,ie++,ae++)ie===ne&&(ie=0),ae===ne&&(ae=0),O[$]=D(ee[$],ee[ie],ee[ae]);N.push(O),X=X.concat(O)}let j;if(m===0)j=wi.triangulateShape(L,S);else{let Y=[],K=[];for(let ee=0;ee<m;ee++){let $=ee/m,ne=h*Math.cos($*Math.PI/2),ie=g*Math.sin($*Math.PI/2)+x;for(let ae=0,Ee=L.length;ae<Ee;ae++){let Ae=F(L[ae],G[ae],ie);pe(Ae.x,Ae.y,-ne),$===0&&Y.push(Ae)}for(let ae=0,Ee=P;ae<Ee;ae++){let Ae=S[ae];O=N[ae];let U=[];for(let I=0,W=Ae.length;I<W;I++){let Q=F(Ae[I],O[I],ie);pe(Q.x,Q.y,-ne),$===0&&U.push(Q)}$===0&&K.push(U)}}j=wi.triangulateShape(Y,K)}let ue=j.length,oe=g+x;for(let Y=0;Y<V;Y++){let K=d?F(M[Y],X[Y],oe):M[Y];v?(A.copy(b.normals[0]).multiplyScalar(K.x),E.copy(b.binormals[0]).multiplyScalar(K.y),T.copy(y[0]).add(A).add(E),pe(T.x,T.y,T.z)):pe(K.x,K.y,0)}for(let Y=1;Y<=u;Y++)for(let K=0;K<V;K++){let ee=d?F(M[K],X[K],oe):M[K];v?(A.copy(b.normals[Y]).multiplyScalar(ee.x),E.copy(b.binormals[Y]).multiplyScalar(ee.y),T.copy(y[Y]).add(A).add(E),pe(T.x,T.y,T.z)):pe(ee.x,ee.y,f/u*Y)}for(let Y=m-1;Y>=0;Y--){let K=Y/m,ee=h*Math.cos(K*Math.PI/2),$=g*Math.sin(K*Math.PI/2)+x;for(let ne=0,ie=L.length;ne<ie;ne++){let ae=F(L[ne],G[ne],$);pe(ae.x,ae.y,f+ee)}for(let ne=0,ie=S.length;ne<ie;ne++){let ae=S[ne];O=N[ne];for(let Ee=0,Ae=ae.length;Ee<Ae;Ee++){let U=F(ae[Ee],O[Ee],$);v?pe(U.x,U.y+y[u-1].y,y[u-1].x+ee):pe(U.x,U.y,f+ee)}}}J(),q();function J(){let Y=r.length/3;if(d){let K=0,ee=V*K;for(let $=0;$<ue;$++){let ne=j[$];ve(ne[2]+ee,ne[1]+ee,ne[0]+ee)}K=u+m*2,ee=V*K;for(let $=0;$<ue;$++){let ne=j[$];ve(ne[0]+ee,ne[1]+ee,ne[2]+ee)}}else{for(let K=0;K<ue;K++){let ee=j[K];ve(ee[2],ee[1],ee[0])}for(let K=0;K<ue;K++){let ee=j[K];ve(ee[0]+V*u,ee[1]+V*u,ee[2]+V*u)}}i.addGroup(Y,r.length/3-Y,0)}function q(){let Y=r.length/3,K=0;de(L,K),K+=L.length;for(let ee=0,$=S.length;ee<$;ee++){let ne=S[ee];de(ne,K),K+=ne.length}i.addGroup(Y,r.length/3-Y,1)}function de(Y,K){let ee=Y.length;for(;--ee>=0;){let $=ee,ne=ee-1;ne<0&&(ne=Y.length-1);for(let ie=0,ae=u+m*2;ie<ae;ie++){let Ee=V*ie,Ae=V*(ie+1),U=K+$+Ee,I=K+ne+Ee,W=K+ne+Ae,Q=K+$+Ae;Ie(U,I,W,Q)}}}function pe(Y,K,ee){c.push(Y),c.push(K),c.push(ee)}function ve(Y,K,ee){Ge(Y),Ge(K),Ge(ee);let $=r.length/3,ne=_.generateTopUV(i,r,$-3,$-2,$-1);B(ne[0]),B(ne[1]),B(ne[2])}function Ie(Y,K,ee,$){Ge(Y),Ge(K),Ge($),Ge(K),Ge(ee),Ge($);let ne=r.length/3,ie=_.generateSideWallUV(i,r,ne-6,ne-3,ne-2,ne-1);B(ie[0]),B(ie[1]),B(ie[3]),B(ie[1]),B(ie[2]),B(ie[3])}function Ge(Y){r.push(c[Y*3+0]),r.push(c[Y*3+1]),r.push(c[Y*3+2])}function B(Y){s.push(Y.x),s.push(Y.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return ov(t,i,e)}static fromJSON(e,t){let i=[];for(let s=0,o=e.shapes.length;s<o;s++){let a=t[e.shapes[s]];i.push(a)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new Sl[r.type]().fromJSON(r)),new n(i,e.options)}},sv={generateTopUV:function(n,e,t,i,r){let s=e[t*3],o=e[t*3+1],a=e[i*3],c=e[i*3+1],l=e[r*3],u=e[r*3+1];return[new Te(s,o),new Te(a,c),new Te(l,u)]},generateSideWallUV:function(n,e,t,i,r,s){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[i*3],u=e[i*3+1],f=e[i*3+2],d=e[r*3],h=e[r*3+1],g=e[r*3+2],x=e[s*3],m=e[s*3+1],p=e[s*3+2];return Math.abs(a-u)<Math.abs(o-l)?[new Te(o,1-c),new Te(l,1-f),new Te(d,1-g),new Te(x,1-p)]:[new Te(a,1-c),new Te(u,1-f),new Te(h,1-g),new Te(m,1-p)]}};function ov(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,r=n.length;i<r;i++){let s=n[i];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var ki=class n extends Ke{constructor(e=[new Te(0,-.5),new Te(.5,0),new Te(0,.5)],t=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:r},t=Math.floor(t),r=ft(r,0,Math.PI*2);let s=[],o=[],a=[],c=[],l=[],u=1/t,f=new H,d=new Te,h=new H,g=new H,x=new H,m=0,p=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:m=e[_+1].x-e[_].x,p=e[_+1].y-e[_].y,h.x=p*1,h.y=-m,h.z=p*0,x.copy(h),h.normalize(),c.push(h.x,h.y,h.z);break;case e.length-1:c.push(x.x,x.y,x.z);break;default:m=e[_+1].x-e[_].x,p=e[_+1].y-e[_].y,h.x=p*1,h.y=-m,h.z=p*0,g.copy(h),h.x+=x.x,h.y+=x.y,h.z+=x.z,h.normalize(),c.push(h.x,h.y,h.z),x.copy(g)}for(let _=0;_<=t;_++){let y=i+_*u*r,v=Math.sin(y),b=Math.cos(y);for(let E=0;E<=e.length-1;E++){f.x=e[E].x*v,f.y=e[E].y,f.z=e[E].x*b,o.push(f.x,f.y,f.z),d.x=_/t,d.y=E/(e.length-1),a.push(d.x,d.y);let A=c[3*E+0]*v,T=c[3*E+1],w=c[3*E+0]*b;l.push(A,T,w)}}for(let _=0;_<t;_++)for(let y=0;y<e.length-1;y++){let v=y+_*e.length,b=v,E=v+e.length,A=v+e.length+1,T=v+1;s.push(b,E,T),s.push(A,T,E)}this.setIndex(s),this.setAttribute("position",new Pe(o,3)),this.setAttribute("uv",new Pe(a,2)),this.setAttribute("normal",new Pe(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},Is=class n extends Ml{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,r,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},_t=class n extends Ke{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(i),c=Math.floor(r),l=a+1,u=c+1,f=e/a,d=t/c,h=[],g=[],x=[],m=[];for(let p=0;p<u;p++){let _=p*d-o;for(let y=0;y<l;y++){let v=y*f-s;g.push(v,-_,0),x.push(0,0,1),m.push(y/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let _=0;_<a;_++){let y=_+l*p,v=_+l*(p+1),b=_+1+l*(p+1),E=_+1+l*p;h.push(y,v,E),h.push(v,b,E)}this.setIndex(h),this.setAttribute("position",new Pe(g,3)),this.setAttribute("normal",new Pe(x,3)),this.setAttribute("uv",new Pe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Ps=class n extends Ke{constructor(e=.5,t=1,i=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:o},i=Math.max(3,i),r=Math.max(1,r);let a=[],c=[],l=[],u=[],f=e,d=(t-e)/r,h=new H,g=new Te;for(let x=0;x<=r;x++){for(let m=0;m<=i;m++){let p=s+m/i*o;h.x=f*Math.cos(p),h.y=f*Math.sin(p),c.push(h.x,h.y,h.z),l.push(0,0,1),g.x=(h.x/t+1)/2,g.y=(h.y/t+1)/2,u.push(g.x,g.y)}f+=d}for(let x=0;x<r;x++){let m=x*(i+1);for(let p=0;p<i;p++){let _=p+m,y=_,v=_+i+1,b=_+i+2,E=_+1;a.push(y,v,E),a.push(v,b,E)}}this.setIndex(a),this.setAttribute("position",new Pe(c,3)),this.setAttribute("normal",new Pe(l,3)),this.setAttribute("uv",new Pe(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Ji=class n extends Ke{constructor(e=new Bt([new Te(0,.5),new Te(-.5,-.5),new Te(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],r=[],s=[],o=[],a=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let u=0;u<e.length;u++)l(e[u]),this.addGroup(a,c,u),a+=c,c=0;this.setIndex(i),this.setAttribute("position",new Pe(r,3)),this.setAttribute("normal",new Pe(s,3)),this.setAttribute("uv",new Pe(o,2));function l(u){let f=r.length/3,d=u.extractPoints(t),h=d.shape,g=d.holes;wi.isClockWise(h)===!1&&(h=h.reverse());for(let m=0,p=g.length;m<p;m++){let _=g[m];wi.isClockWise(_)===!0&&(g[m]=_.reverse())}let x=wi.triangulateShape(h,g);for(let m=0,p=g.length;m<p;m++){let _=g[m];h=h.concat(_)}for(let m=0,p=h.length;m<p;m++){let _=h[m];r.push(_.x,_.y,0),s.push(0,0,1),o.push(_.x,_.y)}for(let m=0,p=x.length;m<p;m++){let _=x[m],y=_[0]+f,v=_[1]+f,b=_[2]+f;i.push(y,v,b),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return av(t,e)}static fromJSON(e,t){let i=[];for(let r=0,s=e.shapes.length;r<s;r++){let o=t[e.shapes[r]];i.push(o)}return new n(i,e.curveSegments)}};function av(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){let r=n[t];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e}var jt=class n extends Ke{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,u=[],f=new H,d=new H,h=[],g=[],x=[],m=[];for(let p=0;p<=i;p++){let _=[],y=p/i,v=0;p===0&&o===0?v=.5/t:p===i&&c===Math.PI&&(v=-.5/t);for(let b=0;b<=t;b++){let E=b/t;f.x=-e*Math.cos(r+E*s)*Math.sin(o+y*a),f.y=e*Math.cos(o+y*a),f.z=e*Math.sin(r+E*s)*Math.sin(o+y*a),g.push(f.x,f.y,f.z),d.copy(f).normalize(),x.push(d.x,d.y,d.z),m.push(E+v,1-y),_.push(l++)}u.push(_)}for(let p=0;p<i;p++)for(let _=0;_<t;_++){let y=u[p][_+1],v=u[p][_],b=u[p+1][_],E=u[p+1][_+1];(p!==0||o>0)&&h.push(y,v,E),(p!==i-1||c<Math.PI)&&h.push(v,b,E)}this.setIndex(h),this.setAttribute("position",new Pe(g,3)),this.setAttribute("normal",new Pe(x,3)),this.setAttribute("uv",new Pe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var mn=class n extends Ke{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s},i=Math.floor(i),r=Math.floor(r);let o=[],a=[],c=[],l=[],u=new H,f=new H,d=new H;for(let h=0;h<=i;h++)for(let g=0;g<=r;g++){let x=g/r*s,m=h/i*Math.PI*2;f.x=(e+t*Math.cos(m))*Math.cos(x),f.y=(e+t*Math.cos(m))*Math.sin(x),f.z=t*Math.sin(m),a.push(f.x,f.y,f.z),u.x=e*Math.cos(x),u.y=e*Math.sin(x),d.subVectors(f,u).normalize(),c.push(d.x,d.y,d.z),l.push(g/r),l.push(h/i)}for(let h=1;h<=i;h++)for(let g=1;g<=r;g++){let x=(r+1)*h+g-1,m=(r+1)*(h-1)+g-1,p=(r+1)*(h-1)+g,_=(r+1)*h+g;o.push(x,m,_),o.push(m,p,_)}this.setIndex(o),this.setAttribute("position",new Pe(a,3)),this.setAttribute("normal",new Pe(c,3)),this.setAttribute("uv",new Pe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Hi=class n extends Ke{constructor(e=new As(new H(-1,-1,0),new H(-1,1,0),new H(1,1,0)),t=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:r,closed:s};let o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new H,c=new H,l=new Te,u=new H,f=[],d=[],h=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new Pe(f,3)),this.setAttribute("normal",new Pe(d,3)),this.setAttribute("uv",new Pe(h,2));function x(){for(let y=0;y<t;y++)m(y);m(s===!1?t:0),_(),p()}function m(y){u=e.getPointAt(y/t,u);let v=o.normals[y],b=o.binormals[y];for(let E=0;E<=r;E++){let A=E/r*Math.PI*2,T=Math.sin(A),w=-Math.cos(A);c.x=w*v.x+T*b.x,c.y=w*v.y+T*b.y,c.z=w*v.z+T*b.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=u.x+i*c.x,a.y=u.y+i*c.y,a.z=u.z+i*c.z,f.push(a.x,a.y,a.z)}}function p(){for(let y=1;y<=t;y++)for(let v=1;v<=r;v++){let b=(r+1)*(y-1)+(v-1),E=(r+1)*y+(v-1),A=(r+1)*y+v,T=(r+1)*(y-1)+v;g.push(b,E,T),g.push(E,A,T)}}function _(){for(let y=0;y<=t;y++)for(let v=0;v<=r;v++)l.x=y/t,l.y=v/r,h.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new Sl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var nt=class extends _r{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Fe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Fe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fh,this.normalScale=new Te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new tn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Qa=class extends _r{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Fe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fh,this.normalScale=new Te(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new tn,this.combine=$l,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ec=class extends _r{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=g0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Al=class extends _r{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function hl(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function cv(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Ls=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];e:{t:{let o;n:{i:if(!(e<r)){for(let a=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=r,r=t[++i],e<r)break t}o=t.length;break n}if(!(e>=s)){let a=t[1];e<a&&(i=2,s=a);for(let c=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(r=s,s=t[--i-1],e>=s)break t}o=i,i=0;break n}break e}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=i[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Rl=class extends Ls{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:xf,endingEnd:xf}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],c=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case yf:s=e,a=2*t-i;break;case _f:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case yf:o=e,c=2*i-t;break;case _f:o=1,c=i+r[1]-r[0];break;default:o=e-1,c=t}let l=(i-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-i),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,h=this._weightNext,g=(i-t)/(r-t),x=g*g,m=x*g,p=-d*m+2*d*x-d*g,_=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*g+1,y=(-1-h)*m+(1.5+h)*x+.5*g,v=h*m-h*x;for(let b=0;b!==a;++b)s[b]=p*o[u+b]+_*o[l+b]+y*o[c+b]+v*o[f+b];return s}},Cl=class extends Ls{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(i-t)/(r-t),f=1-u;for(let d=0;d!==a;++d)s[d]=o[l+d]*f+o[c+d]*u;return s}},Il=class extends Ls{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},mi=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=hl(t,this.TimeBufferType),this.values=hl(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:hl(e.times,Array),values:hl(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Il(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Cl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Rl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Da:t=this.InterpolantFactoryMethodDiscrete;break;case ml:t=this.InterpolantFactoryMethodLinear;break;case ul:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Da;case this.InterpolantFactoryMethodLinear:return ml;case this.InterpolantFactoryMethodSmooth:return ul}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,s=0,o=r-1;for(;s!==r&&i[s]<e;)++s;for(;o!==-1&&i[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(r!==void 0&&cv(r))for(let a=0,c=r.length;a!==c;++a){let l=r[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===ul,s=e.length-1,o=1;for(let a=1;a<s;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(r)c=!0;else{let f=a*i,d=f-i,h=f+i;for(let g=0;g!==i;++g){let x=t[f+g];if(x!==t[d+g]||x!==t[h+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let f=a*i,d=o*i;for(let h=0;h!==i;++h)t[d+h]=t[f+h]}++o}}if(s>0){e[o]=e[s];for(let a=s*i,c=o*i,l=0;l!==i;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};mi.prototype.ValueTypeName="";mi.prototype.TimeBufferType=Float32Array;mi.prototype.ValueBufferType=Float32Array;mi.prototype.DefaultInterpolation=ml;var Yr=class extends mi{constructor(e,t,i){super(e,t,i)}};Yr.prototype.ValueTypeName="bool";Yr.prototype.ValueBufferType=Array;Yr.prototype.DefaultInterpolation=Da;Yr.prototype.InterpolantFactoryMethodLinear=void 0;Yr.prototype.InterpolantFactoryMethodSmooth=void 0;var Pl=class extends mi{constructor(e,t,i,r){super(e,t,i,r)}};Pl.prototype.ValueTypeName="color";var Ll=class extends mi{constructor(e,t,i,r){super(e,t,i,r)}};Ll.prototype.ValueTypeName="number";var Dl=class extends Ls{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-t)/(r-t),l=e*a;for(let u=l+a;l!==u;l+=4)$t.slerpFlat(s,0,o,l-a,o,l,c);return s}},tc=class extends mi{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new Dl(this.times,this.values,this.getValueSize(),e)}};tc.prototype.ValueTypeName="quaternion";tc.prototype.InterpolantFactoryMethodSmooth=void 0;var Zr=class extends mi{constructor(e,t,i){super(e,t,i)}};Zr.prototype.ValueTypeName="string";Zr.prototype.ValueBufferType=Array;Zr.prototype.DefaultInterpolation=Da;Zr.prototype.InterpolantFactoryMethodLinear=void 0;Zr.prototype.InterpolantFactoryMethodSmooth=void 0;var Fl=class extends mi{constructor(e,t,i,r){super(e,t,i,r)}};Fl.prototype.ValueTypeName="vector";var Ul=class{constructor(e,t,i){let r=this,s=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,f){return l.push(u,f),this},this.removeHandler=function(u){let f=l.indexOf(u);return f!==-1&&l.splice(f,2),this},this.getHandler=function(u){for(let f=0,d=l.length;f<d;f+=2){let h=l[f],g=l[f+1];if(h.global&&(h.lastIndex=0),h.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},L0=new Ul,Nl=class{constructor(e){this.manager=e!==void 0?e:L0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Nl.DEFAULT_MATERIAL_NAME="__DEFAULT";var No=class extends pn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Fe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Ds=class extends No{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(pn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Fe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},gf=new Xe,Hp=new H,zp=new H,Bl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Te(512,512),this.mapType=gi,this.map=null,this.mapPass=null,this.matrix=new Xe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new qr,this._frameExtents=new Te(1,1),this._viewportCount=1,this._viewports=[new ht(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Hp.setFromMatrixPosition(e.matrixWorld),t.position.copy(Hp),zp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(zp),t.updateMatrixWorld(),gf.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(gf,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(gf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Vp=new Xe,Aa=new H,vf=new H,Af=class extends Bl{constructor(){super(new Yt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Te(4,2),this._viewportCount=6,this._viewports=[new ht(2,1,1,1),new ht(0,1,1,1),new ht(3,1,1,1),new ht(1,1,1,1),new ht(3,0,1,1),new ht(1,0,1,1)],this._cubeDirections=[new H(1,0,0),new H(-1,0,0),new H(0,0,1),new H(0,0,-1),new H(0,1,0),new H(0,-1,0)],this._cubeUps=[new H(0,1,0),new H(0,1,0),new H(0,1,0),new H(0,1,0),new H(0,0,1),new H(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,r=this.matrix,s=e.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),Aa.setFromMatrixPosition(e.matrixWorld),i.position.copy(Aa),vf.copy(i.position),vf.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(vf),i.updateMatrixWorld(),r.makeTranslation(-Aa.x,-Aa.y,-Aa.z),Vp.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Vp,i.coordinateSystem,i.reversedDepth)}},ji=class extends No{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new Af}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Fs=class extends Ss{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,o=i+e,a=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Rf=class extends Bl{constructor(){super(new Fs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Us=class extends No{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(pn.DEFAULT_UP),this.updateMatrix(),this.target=new pn,this.shadow=new Rf}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Ol=class extends Yt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Yf="\\[\\]\\.:\\/",lv=new RegExp("["+Yf+"]","g"),Zf="[^"+Yf+"]",hv="[^"+Yf.replace("\\.","")+"]",uv=/((?:WC+[\/:])*)/.source.replace("WC",Zf),fv=/(WCOD+)?/.source.replace("WCOD",hv),dv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Zf),pv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Zf),mv=new RegExp("^"+uv+fv+dv+pv+"$"),gv=["material","materials","bones","map"],Cf=class{constructor(e,t,i){let r=i||Pt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Pt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(lv,"")}static parseTrackName(e){let t=mv.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);gv.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let c=i(a.children);if(c)return c}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[r];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Pt.Composite=Cf;Pt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Pt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Pt.prototype.GetterByBindingType=[Pt.prototype._getValue_direct,Pt.prototype._getValue_array,Pt.prototype._getValue_arrayElement,Pt.prototype._getValue_toArray];Pt.prototype.SetterByBindingTypeAndVersioning=[[Pt.prototype._setValue_direct,Pt.prototype._setValue_direct_setNeedsUpdate,Pt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_array,Pt.prototype._setValue_array_setNeedsUpdate,Pt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_arrayElement,Pt.prototype._setValue_arrayElement_setNeedsUpdate,Pt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_fromArray,Pt.prototype._setValue_fromArray_setNeedsUpdate,Pt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var GE=new Float32Array(1);function $f(n,e,t,i){let r=vv(i);switch(t){case Of:return n*e;case ih:return n*e/r.components*r.byteLength;case sc:return n*e/r.components*r.byteLength;case tr:return n*e*2/r.components*r.byteLength;case rh:return n*e*2/r.components*r.byteLength;case kf:return n*e*3/r.components*r.byteLength;case Jn:return n*e*4/r.components*r.byteLength;case sh:return n*e*4/r.components*r.byteLength;case oc:case ac:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case cc:case lc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ah:case lh:return Math.max(n,16)*Math.max(e,8)/4;case oh:case ch:return Math.max(n,8)*Math.max(e,8)/2;case hh:case uh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case fh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case dh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ph:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case mh:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case gh:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case vh:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case xh:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case yh:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case _h:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case bh:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Mh:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Eh:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case wh:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Sh:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Th:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Ah:case Rh:case Ch:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Ih:case Ph:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Lh:case Dh:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function vv(n){switch(n){case gi:case Ff:return{byteLength:1,components:1};case Bo:case Uf:case er:return{byteLength:2,components:1};case th:case nh:return{byteLength:2,components:4};case wr:case eh:case fi:return{byteLength:4,components:1};case Nf:case Bf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function nm(){let n=null,e=!1,t=null,i=null;function r(s,o){t(s,o),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function wv(n){let e=new WeakMap;function t(a,c){let l=a.array,u=a.usage,f=l.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,l,u),a.onUploadCallback();let h;if(l instanceof Float32Array)h=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)h=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?h=n.HALF_FLOAT:h=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)h=n.SHORT;else if(l instanceof Uint32Array)h=n.UNSIGNED_INT;else if(l instanceof Int32Array)h=n.INT;else if(l instanceof Int8Array)h=n.BYTE;else if(l instanceof Uint8Array)h=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)h=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:h,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,c,l){let u=c.array,f=c.updateRanges;if(n.bindBuffer(l,a),f.length===0)n.bufferSubData(l,0,u);else{f.sort((h,g)=>h.start-g.start);let d=0;for(let h=1;h<f.length;h++){let g=f[d],x=f[h];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,f[d]=x)}f.length=d+1;for(let h=0,g=f.length;h<g;h++){let x=f[h];n.bufferSubData(l,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(n.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:r,remove:s,update:o}}var Sv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Tv=`#ifdef USE_ALPHAHASH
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
#endif`,Av=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Rv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Cv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Iv=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Pv=`#ifdef USE_AOMAP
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
#endif`,Lv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Dv=`#ifdef USE_BATCHING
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
#endif`,Fv=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Uv=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Nv=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Bv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ov=`#ifdef USE_IRIDESCENCE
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
#endif`,kv=`#ifdef USE_BUMPMAP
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
#endif`,zv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Vv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Gv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Wv=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Xv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,qv=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Yv=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Zv=`#define PI 3.141592653589793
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
} // validated`,$v=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Kv=`vec3 transformedNormal = objectNormal;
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
#endif`,Jv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,jv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Qv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ex=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,tx="gl_FragColor = linearToOutputTexel( gl_FragColor );",nx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ix=`#ifdef USE_ENVMAP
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
#endif`,rx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,sx=`#ifdef USE_ENVMAP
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
#endif`,ox=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ax=`#ifdef USE_ENVMAP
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
#endif`,cx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,lx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,hx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ux=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,fx=`#ifdef USE_GRADIENTMAP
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
}`,dx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,px=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,mx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,gx=`uniform bool receiveShadow;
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
#endif`,vx=`#ifdef USE_ENVMAP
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
#endif`,xx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,yx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,_x=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,bx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Mx=`PhysicalMaterial material;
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
#endif`,Ex=`struct PhysicalMaterial {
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
}`,wx=`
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
#endif`,Sx=`#if defined( RE_IndirectDiffuse )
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
#endif`,Tx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ax=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Rx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ix=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Px=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Lx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Dx=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Fx=`#if defined( USE_POINTS_UV )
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
#endif`,Ux=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Nx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Bx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ox=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,kx=`#ifdef USE_MORPHNORMALS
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
#endif`,zx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Gx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Wx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Yx=`#ifdef USE_NORMALMAP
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
#endif`,Zx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$x=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Kx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Jx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,jx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Qx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ey=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ty=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ny=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,iy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ry=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,sy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,oy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ay=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,cy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ly=`float getShadowMask() {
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
}`,hy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,uy=`#ifdef USE_SKINNING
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
#endif`,fy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,dy=`#ifdef USE_SKINNING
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
#endif`,py=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,my=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,gy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,vy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,xy=`#ifdef USE_TRANSMISSION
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
#endif`,yy=`#ifdef USE_TRANSMISSION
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
#endif`,_y=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,by=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,My=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ey=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,wy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Sy=`uniform sampler2D t2D;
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
}`,Ty=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ay=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Ry=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Iy=`#include <common>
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
}`,Py=`#if DEPTH_PACKING == 3200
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
}`,Ly=`#define DISTANCE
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
}`,Dy=`#define DISTANCE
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
}`,Fy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Uy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ny=`uniform float scale;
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
}`,By=`uniform vec3 diffuse;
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
}`,Oy=`#include <common>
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
}`,ky=`uniform vec3 diffuse;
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
}`,zy=`#define LAMBERT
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
}`,Vy=`#define MATCAP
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
}`,Gy=`#define MATCAP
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
}`,Wy=`#define NORMAL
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
}`,Xy=`#define NORMAL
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
}`,qy=`#define PHONG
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
}`,Yy=`#define PHONG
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
}`,Zy=`#define STANDARD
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
}`,$y=`#define STANDARD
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
}`,Ky=`#define TOON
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
}`,Jy=`#define TOON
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
}`,jy=`uniform float size;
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
}`,Qy=`uniform vec3 diffuse;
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
}`,e_=`#include <common>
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
}`,t_=`uniform vec3 color;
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
}`,n_=`uniform float rotation;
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
}`,i_=`uniform vec3 diffuse;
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
}`,st={alphahash_fragment:Sv,alphahash_pars_fragment:Tv,alphamap_fragment:Av,alphamap_pars_fragment:Rv,alphatest_fragment:Cv,alphatest_pars_fragment:Iv,aomap_fragment:Pv,aomap_pars_fragment:Lv,batching_pars_vertex:Dv,batching_vertex:Fv,begin_vertex:Uv,beginnormal_vertex:Nv,bsdfs:Bv,iridescence_fragment:Ov,bumpmap_pars_fragment:kv,clipping_planes_fragment:Hv,clipping_planes_pars_fragment:zv,clipping_planes_pars_vertex:Vv,clipping_planes_vertex:Gv,color_fragment:Wv,color_pars_fragment:Xv,color_pars_vertex:qv,color_vertex:Yv,common:Zv,cube_uv_reflection_fragment:$v,defaultnormal_vertex:Kv,displacementmap_pars_vertex:Jv,displacementmap_vertex:jv,emissivemap_fragment:Qv,emissivemap_pars_fragment:ex,colorspace_fragment:tx,colorspace_pars_fragment:nx,envmap_fragment:ix,envmap_common_pars_fragment:rx,envmap_pars_fragment:sx,envmap_pars_vertex:ox,envmap_physical_pars_fragment:vx,envmap_vertex:ax,fog_vertex:cx,fog_pars_vertex:lx,fog_fragment:hx,fog_pars_fragment:ux,gradientmap_pars_fragment:fx,lightmap_pars_fragment:dx,lights_lambert_fragment:px,lights_lambert_pars_fragment:mx,lights_pars_begin:gx,lights_toon_fragment:xx,lights_toon_pars_fragment:yx,lights_phong_fragment:_x,lights_phong_pars_fragment:bx,lights_physical_fragment:Mx,lights_physical_pars_fragment:Ex,lights_fragment_begin:wx,lights_fragment_maps:Sx,lights_fragment_end:Tx,logdepthbuf_fragment:Ax,logdepthbuf_pars_fragment:Rx,logdepthbuf_pars_vertex:Cx,logdepthbuf_vertex:Ix,map_fragment:Px,map_pars_fragment:Lx,map_particle_fragment:Dx,map_particle_pars_fragment:Fx,metalnessmap_fragment:Ux,metalnessmap_pars_fragment:Nx,morphinstance_vertex:Bx,morphcolor_vertex:Ox,morphnormal_vertex:kx,morphtarget_pars_vertex:Hx,morphtarget_vertex:zx,normal_fragment_begin:Vx,normal_fragment_maps:Gx,normal_pars_fragment:Wx,normal_pars_vertex:Xx,normal_vertex:qx,normalmap_pars_fragment:Yx,clearcoat_normal_fragment_begin:Zx,clearcoat_normal_fragment_maps:$x,clearcoat_pars_fragment:Kx,iridescence_pars_fragment:Jx,opaque_fragment:jx,packing:Qx,premultiplied_alpha_fragment:ey,project_vertex:ty,dithering_fragment:ny,dithering_pars_fragment:iy,roughnessmap_fragment:ry,roughnessmap_pars_fragment:sy,shadowmap_pars_fragment:oy,shadowmap_pars_vertex:ay,shadowmap_vertex:cy,shadowmask_pars_fragment:ly,skinbase_vertex:hy,skinning_pars_vertex:uy,skinning_vertex:fy,skinnormal_vertex:dy,specularmap_fragment:py,specularmap_pars_fragment:my,tonemapping_fragment:gy,tonemapping_pars_fragment:vy,transmission_fragment:xy,transmission_pars_fragment:yy,uv_pars_fragment:_y,uv_pars_vertex:by,uv_vertex:My,worldpos_vertex:Ey,background_vert:wy,background_frag:Sy,backgroundCube_vert:Ty,backgroundCube_frag:Ay,cube_vert:Ry,cube_frag:Cy,depth_vert:Iy,depth_frag:Py,distanceRGBA_vert:Ly,distanceRGBA_frag:Dy,equirect_vert:Fy,equirect_frag:Uy,linedashed_vert:Ny,linedashed_frag:By,meshbasic_vert:Oy,meshbasic_frag:ky,meshlambert_vert:Hy,meshlambert_frag:zy,meshmatcap_vert:Vy,meshmatcap_frag:Gy,meshnormal_vert:Wy,meshnormal_frag:Xy,meshphong_vert:qy,meshphong_frag:Yy,meshphysical_vert:Zy,meshphysical_frag:$y,meshtoon_vert:Ky,meshtoon_frag:Jy,points_vert:jy,points_frag:Qy,shadow_vert:e_,shadow_frag:t_,sprite_vert:n_,sprite_frag:i_},Ne={common:{diffuse:{value:new Fe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ct},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ct}},envmap:{envMap:{value:null},envMapRotation:{value:new ct},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ct}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ct}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ct},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ct},normalScale:{value:new Te(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ct},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ct}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ct}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ct}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Fe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Fe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0},uvTransform:{value:new ct}},sprite:{diffuse:{value:new Fe(16777215)},opacity:{value:1},center:{value:new Te(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ct},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0}}},nr={basic:{uniforms:Fn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.fog]),vertexShader:st.meshbasic_vert,fragmentShader:st.meshbasic_frag},lambert:{uniforms:Fn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new Fe(0)}}]),vertexShader:st.meshlambert_vert,fragmentShader:st.meshlambert_frag},phong:{uniforms:Fn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new Fe(0)},specular:{value:new Fe(1118481)},shininess:{value:30}}]),vertexShader:st.meshphong_vert,fragmentShader:st.meshphong_frag},standard:{uniforms:Fn([Ne.common,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.roughnessmap,Ne.metalnessmap,Ne.fog,Ne.lights,{emissive:{value:new Fe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag},toon:{uniforms:Fn([Ne.common,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.gradientmap,Ne.fog,Ne.lights,{emissive:{value:new Fe(0)}}]),vertexShader:st.meshtoon_vert,fragmentShader:st.meshtoon_frag},matcap:{uniforms:Fn([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,{matcap:{value:null}}]),vertexShader:st.meshmatcap_vert,fragmentShader:st.meshmatcap_frag},points:{uniforms:Fn([Ne.points,Ne.fog]),vertexShader:st.points_vert,fragmentShader:st.points_frag},dashed:{uniforms:Fn([Ne.common,Ne.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:st.linedashed_vert,fragmentShader:st.linedashed_frag},depth:{uniforms:Fn([Ne.common,Ne.displacementmap]),vertexShader:st.depth_vert,fragmentShader:st.depth_frag},normal:{uniforms:Fn([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,{opacity:{value:1}}]),vertexShader:st.meshnormal_vert,fragmentShader:st.meshnormal_frag},sprite:{uniforms:Fn([Ne.sprite,Ne.fog]),vertexShader:st.sprite_vert,fragmentShader:st.sprite_frag},background:{uniforms:{uvTransform:{value:new ct},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:st.background_vert,fragmentShader:st.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ct}},vertexShader:st.backgroundCube_vert,fragmentShader:st.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:st.cube_vert,fragmentShader:st.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:st.equirect_vert,fragmentShader:st.equirect_frag},distanceRGBA:{uniforms:Fn([Ne.common,Ne.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:st.distanceRGBA_vert,fragmentShader:st.distanceRGBA_frag},shadow:{uniforms:Fn([Ne.lights,Ne.fog,{color:{value:new Fe(0)},opacity:{value:1}}]),vertexShader:st.shadow_vert,fragmentShader:st.shadow_frag}};nr.physical={uniforms:Fn([nr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ct},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ct},clearcoatNormalScale:{value:new Te(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ct},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ct},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ct},sheen:{value:0},sheenColor:{value:new Fe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ct},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ct},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ct},transmissionSamplerSize:{value:new Te},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ct},attenuationDistance:{value:0},attenuationColor:{value:new Fe(0)},specularColor:{value:new Fe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ct},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ct},anisotropyVector:{value:new Te},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ct}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag};var Nh={r:0,b:0,g:0},Vs=new tn,r_=new Xe;function s_(n,e,t,i,r,s,o){let a=new Fe(0),c=s===!0?0:1,l,u,f=null,d=0,h=null;function g(y){let v=y.isScene===!0?y.background:null;return v&&v.isTexture&&(v=(y.backgroundBlurriness>0?t:e).get(v)),v}function x(y){let v=!1,b=g(y);b===null?p(a,c):b&&b.isColor&&(p(b,1),v=!0);let E=n.xr.getEnvironmentBlendMode();E==="additive"?i.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(y,v){let b=g(v);b&&(b.isCubeTexture||b.mapping===ic)?(u===void 0&&(u=new ke(new ut(1,1,1),new yt({name:"BackgroundCubeMaterial",uniforms:zs(nr.backgroundCube.uniforms),vertexShader:nr.backgroundCube.vertexShader,fragmentShader:nr.backgroundCube.fragmentShader,side:yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(E,A,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),Vs.copy(v.backgroundRotation),Vs.x*=-1,Vs.y*=-1,Vs.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Vs.y*=-1,Vs.z*=-1),u.material.uniforms.envMap.value=b,u.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(r_.makeRotationFromEuler(Vs)),u.material.toneMapped=vt.getTransfer(b.colorSpace)!==bt,(f!==b||d!==b.version||h!==n.toneMapping)&&(u.material.needsUpdate=!0,f=b,d=b.version,h=n.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new ke(new _t(2,2),new yt({name:"BackgroundMaterial",uniforms:zs(nr.background.uniforms),vertexShader:nr.background.vertexShader,fragmentShader:nr.background.fragmentShader,side:xr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=vt.getTransfer(b.colorSpace)!==bt,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(f!==b||d!==b.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,f=b,d=b.version,h=n.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,v){y.getRGB(Nh,Xf(n)),i.buffers.color.setClear(Nh.r,Nh.g,Nh.b,v,o)}function _(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,v=1){a.set(y),c=v,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,p(a,c)},render:x,addToRenderList:m,dispose:_}}function o_(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=d(null),s=r,o=!1;function a(M,S,R,C,P){let L=!1,F=f(C,R,S);s!==F&&(s=F,l(s.object)),L=h(M,C,R,P),L&&g(M,C,R,P),P!==null&&e.update(P,n.ELEMENT_ARRAY_BUFFER),(L||o)&&(o=!1,v(M,S,R,C),P!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(P).buffer))}function c(){return n.createVertexArray()}function l(M){return n.bindVertexArray(M)}function u(M){return n.deleteVertexArray(M)}function f(M,S,R){let C=R.wireframe===!0,P=i[M.id];P===void 0&&(P={},i[M.id]=P);let L=P[S.id];L===void 0&&(L={},P[S.id]=L);let F=L[C];return F===void 0&&(F=d(c()),L[C]=F),F}function d(M){let S=[],R=[],C=[];for(let P=0;P<t;P++)S[P]=0,R[P]=0,C[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:S,enabledAttributes:R,attributeDivisors:C,object:M,attributes:{},index:null}}function h(M,S,R,C){let P=s.attributes,L=S.attributes,F=0,V=R.getAttributes();for(let D in V)if(V[D].location>=0){let N=P[D],O=L[D];if(O===void 0&&(D==="instanceMatrix"&&M.instanceMatrix&&(O=M.instanceMatrix),D==="instanceColor"&&M.instanceColor&&(O=M.instanceColor)),N===void 0||N.attribute!==O||O&&N.data!==O.data)return!0;F++}return s.attributesNum!==F||s.index!==C}function g(M,S,R,C){let P={},L=S.attributes,F=0,V=R.getAttributes();for(let D in V)if(V[D].location>=0){let N=L[D];N===void 0&&(D==="instanceMatrix"&&M.instanceMatrix&&(N=M.instanceMatrix),D==="instanceColor"&&M.instanceColor&&(N=M.instanceColor));let O={};O.attribute=N,N&&N.data&&(O.data=N.data),P[D]=O,F++}s.attributes=P,s.attributesNum=F,s.index=C}function x(){let M=s.newAttributes;for(let S=0,R=M.length;S<R;S++)M[S]=0}function m(M){p(M,0)}function p(M,S){let R=s.newAttributes,C=s.enabledAttributes,P=s.attributeDivisors;R[M]=1,C[M]===0&&(n.enableVertexAttribArray(M),C[M]=1),P[M]!==S&&(n.vertexAttribDivisor(M,S),P[M]=S)}function _(){let M=s.newAttributes,S=s.enabledAttributes;for(let R=0,C=S.length;R<C;R++)S[R]!==M[R]&&(n.disableVertexAttribArray(R),S[R]=0)}function y(M,S,R,C,P,L,F){F===!0?n.vertexAttribIPointer(M,S,R,P,L):n.vertexAttribPointer(M,S,R,C,P,L)}function v(M,S,R,C){x();let P=C.attributes,L=R.getAttributes(),F=S.defaultAttributeValues;for(let V in L){let D=L[V];if(D.location>=0){let G=P[V];if(G===void 0&&(V==="instanceMatrix"&&M.instanceMatrix&&(G=M.instanceMatrix),V==="instanceColor"&&M.instanceColor&&(G=M.instanceColor)),G!==void 0){let N=G.normalized,O=G.itemSize,X=e.get(G);if(X===void 0)continue;let j=X.buffer,ue=X.type,oe=X.bytesPerElement,J=ue===n.INT||ue===n.UNSIGNED_INT||G.gpuType===eh;if(G.isInterleavedBufferAttribute){let q=G.data,de=q.stride,pe=G.offset;if(q.isInstancedInterleavedBuffer){for(let ve=0;ve<D.locationSize;ve++)p(D.location+ve,q.meshPerAttribute);M.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let ve=0;ve<D.locationSize;ve++)m(D.location+ve);n.bindBuffer(n.ARRAY_BUFFER,j);for(let ve=0;ve<D.locationSize;ve++)y(D.location+ve,O/D.locationSize,ue,N,de*oe,(pe+O/D.locationSize*ve)*oe,J)}else{if(G.isInstancedBufferAttribute){for(let q=0;q<D.locationSize;q++)p(D.location+q,G.meshPerAttribute);M.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let q=0;q<D.locationSize;q++)m(D.location+q);n.bindBuffer(n.ARRAY_BUFFER,j);for(let q=0;q<D.locationSize;q++)y(D.location+q,O/D.locationSize,ue,N,O*oe,O/D.locationSize*q*oe,J)}}else if(F!==void 0){let N=F[V];if(N!==void 0)switch(N.length){case 2:n.vertexAttrib2fv(D.location,N);break;case 3:n.vertexAttrib3fv(D.location,N);break;case 4:n.vertexAttrib4fv(D.location,N);break;default:n.vertexAttrib1fv(D.location,N)}}}}_()}function b(){T();for(let M in i){let S=i[M];for(let R in S){let C=S[R];for(let P in C)u(C[P].object),delete C[P];delete S[R]}delete i[M]}}function E(M){if(i[M.id]===void 0)return;let S=i[M.id];for(let R in S){let C=S[R];for(let P in C)u(C[P].object),delete C[P];delete S[R]}delete i[M.id]}function A(M){for(let S in i){let R=i[S];if(R[M.id]===void 0)continue;let C=R[M.id];for(let P in C)u(C[P].object),delete C[P];delete R[M.id]}}function T(){w(),o=!0,s!==r&&(s=r,l(s.object))}function w(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:T,resetDefaultState:w,dispose:b,releaseStatesOfGeometry:E,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:m,disableUnusedAttributes:_}}function a_(n,e,t){let i;function r(l){i=l}function s(l,u){n.drawArrays(i,l,u),t.update(u,i,1)}function o(l,u,f){f!==0&&(n.drawArraysInstanced(i,l,u,f),t.update(u,i,f))}function a(l,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,f);let h=0;for(let g=0;g<f;g++)h+=u[g];t.update(h,i,1)}function c(l,u,f,d){if(f===0)return;let h=e.get("WEBGL_multi_draw");if(h===null)for(let g=0;g<l.length;g++)o(l[g],u[g],d[g]);else{h.multiDrawArraysInstancedWEBGL(i,l,0,u,0,d,0,f);let g=0;for(let x=0;x<f;x++)g+=u[x]*d[x];t.update(g,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function c_(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(A){return!(A!==Jn&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let T=A===er&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==gi&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==fi&&!T)}function c(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let f=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),b=g>0,E=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:h,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:v,vertexTextures:b,maxSamples:E}}function l_(n){let e=this,t=null,i=0,r=!1,s=!1,o=new Mi,a=new ct,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let h=f.length!==0||d||i!==0||r;return r=d,i=f.length,h},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,d){t=u(f,d,0)},this.setState=function(f,d,h){let g=f.clippingPlanes,x=f.clipIntersection,m=f.clipShadows,p=n.get(f);if(!r||g===null||g.length===0||s&&!m)s?u(null):l();else{let _=s?0:i,y=_*4,v=p.clippingState||null;c.value=v,v=u(g,d,y,h);for(let b=0;b!==y;++b)v[b]=t[b];p.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(f,d,h,g){let x=f!==null?f.length:0,m=null;if(x!==0){if(m=c.value,g!==!0||m===null){let p=h+x*4,_=d.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,v=h;y!==x;++y,v+=4)o.copy(f[y]).applyMatrix4(_,a),o.normal.toArray(m,v),m[v+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function h_(n){let e=new WeakMap;function t(o,a){return a===Jl?o.mapping=Bs:a===jl&&(o.mapping=Os),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Jl||a===jl)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new _l(c.height);return l.fromEquirectangularTexture(n,o),e.set(o,l),o.addEventListener("dispose",r),t(l.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}var zo=4,D0=[.125,.215,.35,.446,.526,.582],Xs=20,Kf=new Fs,F0=new Fe,Jf=null,jf=0,Qf=0,ed=!1,Ws=(1+Math.sqrt(5))/2,Ho=1/Ws,U0=[new H(-Ws,Ho,0),new H(Ws,Ho,0),new H(-Ho,0,Ws),new H(Ho,0,Ws),new H(0,Ws,-Ho),new H(0,Ws,Ho),new H(-1,1,-1),new H(1,1,-1),new H(-1,1,1),new H(1,1,1)],u_=new H,Go=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100,s={}){let{size:o=256,position:a=u_}=s;Jf=this._renderer.getRenderTarget(),jf=this._renderer.getActiveCubeFace(),Qf=this._renderer.getActiveMipmapLevel(),ed=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,r,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=O0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=B0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Jf,jf,Qf),this._renderer.xr.enabled=ed,e.scissorTest=!1,Bh(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Bs||e.mapping===Os?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Jf=this._renderer.getRenderTarget(),jf=this._renderer.getActiveCubeFace(),Qf=this._renderer.getActiveMipmapLevel(),ed=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:wt,minFilter:wt,generateMipmaps:!1,type:er,format:Jn,colorSpace:ws,depthBuffer:!1},r=N0(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=N0(e,t,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=f_(s)),this._blurMaterial=d_(s,e,t)}return r}_compileMaterial(e){let t=new ke(this._lodPlanes[0],e);this._renderer.compile(t,Kf)}_sceneToCubeUV(e,t,i,r,s){let c=new Yt(90,1,t,i),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,d=f.autoClear,h=f.toneMapping;f.getClearColor(F0),f.toneMapping=Er,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(r),f.clearDepth(),f.setRenderTarget(null));let x=new nn({name:"PMREM.Background",side:yn,depthWrite:!1,depthTest:!1}),m=new ke(new ut,x),p=!1,_=e.background;_?_.isColor&&(x.color.copy(_),e.background=null,p=!0):(x.color.copy(F0),p=!0);for(let y=0;y<6;y++){let v=y%3;v===0?(c.up.set(0,l[y],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+u[y],s.y,s.z)):v===1?(c.up.set(0,0,l[y]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+u[y],s.z)):(c.up.set(0,l[y],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+u[y]));let b=this._cubeSize;Bh(r,v*b,y>2?b:0,b,b),f.setRenderTarget(r),p&&f.render(m,c),f.render(e,c)}m.geometry.dispose(),m.material.dispose(),f.toneMapping=h,f.autoClear=d,e.background=_}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===Bs||e.mapping===Os;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=O0()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=B0());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new ke(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let c=this._cubeSize;Bh(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(o,Kf)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=U0[(r-s-1)%U0.length];this._blur(e,s-1,s,o,a)}t.autoClear=i}_blur(e,t,i,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,r,"latitudinal",s),this._halfBlur(o,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,f=new ke(this._lodPlanes[r],l),d=l.uniforms,h=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*h):2*Math.PI/(2*Xs-1),x=s/g,m=isFinite(s)?1+Math.floor(u*x):Xs;m>Xs&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Xs}`);let p=[],_=0;for(let A=0;A<Xs;++A){let T=A/x,w=Math.exp(-T*T/2);p.push(w),A===0?_+=w:A<m&&(_+=2*w)}for(let A=0;A<p.length;A++)p[A]=p[A]/_;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:y}=this;d.dTheta.value=g,d.mipInt.value=y-i;let v=this._sizeLods[r],b=3*v*(r>y-zo?r-y+zo:0),E=4*(this._cubeSize-v);Bh(t,b,E,3*v,2*v),c.setRenderTarget(t),c.render(f,Kf)}};function f_(n){let e=[],t=[],i=[],r=n,s=n-zo+1+D0.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);t.push(a);let c=1/a;o>n-zo?c=D0[o-n+zo-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),u=-l,f=1+l,d=[u,u,f,u,f,f,u,u,f,f,u,f],h=6,g=6,x=3,m=2,p=1,_=new Float32Array(x*g*h),y=new Float32Array(m*g*h),v=new Float32Array(p*g*h);for(let E=0;E<h;E++){let A=E%3*2/3-1,T=E>2?0:-1,w=[A,T,0,A+2/3,T,0,A+2/3,T+1,0,A,T,0,A+2/3,T+1,0,A,T+1,0];_.set(w,x*g*E),y.set(d,m*g*E);let M=[E,E,E,E,E,E];v.set(M,p*g*E)}let b=new Ke;b.setAttribute("position",new $e(_,x)),b.setAttribute("uv",new $e(y,m)),b.setAttribute("faceIndex",new $e(v,p)),e.push(b),r>zo&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function N0(n,e,t){let i=new on(n,e,t);return i.texture.mapping=ic,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Bh(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function d_(n,e,t){let i=new Float32Array(Xs),r=new H(0,1,0);return new yt({name:"SphericalGaussianBlur",defines:{n:Xs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:hd(),fragmentShader:`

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
		`,blending:Mr,depthTest:!1,depthWrite:!1})}function B0(){return new yt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:hd(),fragmentShader:`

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
		`,blending:Mr,depthTest:!1,depthWrite:!1})}function O0(){return new yt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:hd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Mr,depthTest:!1,depthWrite:!1})}function hd(){return`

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
	`}function p_(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===Jl||c===jl,u=c===Bs||c===Os;if(l||u){let f=e.get(a),d=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new Go(n)),f=l?t.fromEquirectangular(a,f):t.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),f.texture;if(f!==void 0)return f.texture;{let h=a.image;return l&&h&&h.height>0||u&&h&&r(h)?(t===null&&(t=new Go(n)),f=l?t.fromEquirectangular(a):t.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),a.addEventListener("dispose",s),f.texture):null}}}return a}function r(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function s(a){let c=a.target;c.removeEventListener("dispose",s);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function m_(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&Io("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function g_(n,e,t,i){let r={},s=new WeakMap;function o(f){let d=f.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete r[d.id];let h=s.get(d);h&&(e.remove(h),s.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(f,d){return r[d.id]===!0||(d.addEventListener("dispose",o),r[d.id]=!0,t.memory.geometries++),d}function c(f){let d=f.attributes;for(let h in d)e.update(d[h],n.ARRAY_BUFFER)}function l(f){let d=[],h=f.index,g=f.attributes.position,x=0;if(h!==null){let _=h.array;x=h.version;for(let y=0,v=_.length;y<v;y+=3){let b=_[y+0],E=_[y+1],A=_[y+2];d.push(b,E,E,A,A,b)}}else if(g!==void 0){let _=g.array;x=g.version;for(let y=0,v=_.length/3-1;y<v;y+=3){let b=y+0,E=y+1,A=y+2;d.push(b,E,E,A,A,b)}}else return;let m=new(Wf(d)?Va:za)(d,1);m.version=x;let p=s.get(f);p&&e.remove(p),s.set(f,m)}function u(f){let d=s.get(f);if(d){let h=f.index;h!==null&&d.version<h.version&&l(f)}else l(f);return s.get(f)}return{get:a,update:c,getWireframeAttribute:u}}function v_(n,e,t){let i;function r(d){i=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function c(d,h){n.drawElements(i,h,s,d*o),t.update(h,i,1)}function l(d,h,g){g!==0&&(n.drawElementsInstanced(i,h,s,d*o,g),t.update(h,i,g))}function u(d,h,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,s,d,0,g);let m=0;for(let p=0;p<g;p++)m+=h[p];t.update(m,i,1)}function f(d,h,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)l(d[p]/o,h[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(i,h,0,s,d,0,x,0,g);let p=0;for(let _=0;_<g;_++)p+=h[_]*x[_];t.update(p,i,1)}}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function x_(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function y_(n,e,t){let i=new WeakMap,r=new ht;function s(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0,d=i.get(a);if(d===void 0||d.count!==f){let w=function(){A.dispose(),i.delete(a),a.removeEventListener("dispose",w)};d!==void 0&&d.texture.dispose();let h=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],y=0;h===!0&&(y=1),g===!0&&(y=2),x===!0&&(y=3);let v=a.attributes.position.count*y,b=1;v>e.maxTextureSize&&(b=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let E=new Float32Array(v*b*4*f),A=new Ba(E,v,b,f);A.type=fi,A.needsUpdate=!0;let T=y*4;for(let M=0;M<f;M++){let S=m[M],R=p[M],C=_[M],P=v*b*4*M;for(let L=0;L<S.count;L++){let F=L*T;h===!0&&(r.fromBufferAttribute(S,L),E[P+F+0]=r.x,E[P+F+1]=r.y,E[P+F+2]=r.z,E[P+F+3]=0),g===!0&&(r.fromBufferAttribute(R,L),E[P+F+4]=r.x,E[P+F+5]=r.y,E[P+F+6]=r.z,E[P+F+7]=0),x===!0&&(r.fromBufferAttribute(C,L),E[P+F+8]=r.x,E[P+F+9]=r.y,E[P+F+10]=r.z,E[P+F+11]=C.itemSize===4?r.w:1)}}d={count:f,texture:A,size:new Te(v,b)},i.set(a,d),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let h=0;for(let x=0;x<l.length;x++)h+=l[x];let g=a.morphTargetsRelative?1:1-h;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:s}}function __(n,e,t,i){let r=new WeakMap;function s(c){let l=i.render.frame,u=c.geometry,f=e.get(c,u);if(r.get(f)!==l&&(e.update(f),r.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==l&&(d.update(),r.set(d,l))}return f}function o(){r=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:o}}var im=new kn,k0=new Xa(1,1),rm=new Ba,sm=new Oa,om=new Ga,H0=[],z0=[],V0=new Float32Array(16),G0=new Float32Array(9),W0=new Float32Array(4);function Wo(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=H0[r];if(s===void 0&&(s=new Float32Array(r),H0[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function an(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function cn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Hh(n,e){let t=z0[e];t===void 0&&(t=new Int32Array(e),z0[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function b_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function M_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;n.uniform2fv(this.addr,e),cn(t,e)}}function E_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(an(t,e))return;n.uniform3fv(this.addr,e),cn(t,e)}}function w_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;n.uniform4fv(this.addr,e),cn(t,e)}}function S_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(an(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),cn(t,e)}else{if(an(t,i))return;W0.set(i),n.uniformMatrix2fv(this.addr,!1,W0),cn(t,i)}}function T_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(an(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),cn(t,e)}else{if(an(t,i))return;G0.set(i),n.uniformMatrix3fv(this.addr,!1,G0),cn(t,i)}}function A_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(an(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),cn(t,e)}else{if(an(t,i))return;V0.set(i),n.uniformMatrix4fv(this.addr,!1,V0),cn(t,i)}}function R_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function C_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;n.uniform2iv(this.addr,e),cn(t,e)}}function I_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(an(t,e))return;n.uniform3iv(this.addr,e),cn(t,e)}}function P_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;n.uniform4iv(this.addr,e),cn(t,e)}}function L_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function D_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;n.uniform2uiv(this.addr,e),cn(t,e)}}function F_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(an(t,e))return;n.uniform3uiv(this.addr,e),cn(t,e)}}function U_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;n.uniform4uiv(this.addr,e),cn(t,e)}}function N_(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(k0.compareFunction=zf,s=k0):s=im,t.setTexture2D(e||s,r)}function B_(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||sm,r)}function O_(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||om,r)}function k_(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||rm,r)}function H_(n){switch(n){case 5126:return b_;case 35664:return M_;case 35665:return E_;case 35666:return w_;case 35674:return S_;case 35675:return T_;case 35676:return A_;case 5124:case 35670:return R_;case 35667:case 35671:return C_;case 35668:case 35672:return I_;case 35669:case 35673:return P_;case 5125:return L_;case 36294:return D_;case 36295:return F_;case 36296:return U_;case 35678:case 36198:case 36298:case 36306:case 35682:return N_;case 35679:case 36299:case 36307:return B_;case 35680:case 36300:case 36308:case 36293:return O_;case 36289:case 36303:case 36311:case 36292:return k_}}function z_(n,e){n.uniform1fv(this.addr,e)}function V_(n,e){let t=Wo(e,this.size,2);n.uniform2fv(this.addr,t)}function G_(n,e){let t=Wo(e,this.size,3);n.uniform3fv(this.addr,t)}function W_(n,e){let t=Wo(e,this.size,4);n.uniform4fv(this.addr,t)}function X_(n,e){let t=Wo(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function q_(n,e){let t=Wo(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Y_(n,e){let t=Wo(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Z_(n,e){n.uniform1iv(this.addr,e)}function $_(n,e){n.uniform2iv(this.addr,e)}function K_(n,e){n.uniform3iv(this.addr,e)}function J_(n,e){n.uniform4iv(this.addr,e)}function j_(n,e){n.uniform1uiv(this.addr,e)}function Q_(n,e){n.uniform2uiv(this.addr,e)}function eb(n,e){n.uniform3uiv(this.addr,e)}function tb(n,e){n.uniform4uiv(this.addr,e)}function nb(n,e,t){let i=this.cache,r=e.length,s=Hh(t,r);an(i,s)||(n.uniform1iv(this.addr,s),cn(i,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||im,s[o])}function ib(n,e,t){let i=this.cache,r=e.length,s=Hh(t,r);an(i,s)||(n.uniform1iv(this.addr,s),cn(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||sm,s[o])}function rb(n,e,t){let i=this.cache,r=e.length,s=Hh(t,r);an(i,s)||(n.uniform1iv(this.addr,s),cn(i,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||om,s[o])}function sb(n,e,t){let i=this.cache,r=e.length,s=Hh(t,r);an(i,s)||(n.uniform1iv(this.addr,s),cn(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||rm,s[o])}function ob(n){switch(n){case 5126:return z_;case 35664:return V_;case 35665:return G_;case 35666:return W_;case 35674:return X_;case 35675:return q_;case 35676:return Y_;case 5124:case 35670:return Z_;case 35667:case 35671:return $_;case 35668:case 35672:return K_;case 35669:case 35673:return J_;case 5125:return j_;case 36294:return Q_;case 36295:return eb;case 36296:return tb;case 35678:case 36198:case 36298:case 36306:case 35682:return nb;case 35679:case 36299:case 36307:return ib;case 35680:case 36300:case 36308:case 36293:return rb;case 36289:case 36303:case 36311:case 36292:return sb}}var nd=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=H_(t.type)}},id=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ob(t.type)}},rd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],i)}}},td=/(\w+)(\])?(\[|\.)?/g;function X0(n,e){n.seq.push(e),n.map[e.id]=e}function ab(n,e,t){let i=n.name,r=i.length;for(td.lastIndex=0;;){let s=td.exec(i),o=td.lastIndex,a=s[1],c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){X0(t,l===void 0?new nd(a,n,e):new id(a,n,e));break}else{let f=t.map[a];f===void 0&&(f=new rd(a),X0(t,f)),t=f}}}var Vo=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);ab(s,o,this)}}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&i.push(o)}return i}};function q0(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var cb=37297,lb=0;function hb(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var Y0=new ct;function ub(n){vt._getMatrix(Y0,vt.workingColorSpace,n);let e=`mat3( ${Y0.elements.map(t=>t.toFixed(4))} )`;switch(vt.getTransfer(n)){case Fa:return[e,"LinearTransferOETF"];case bt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Z0(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+hb(n.getShaderSource(e),a)}else return s}function fb(n,e){let t=ub(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function db(n,e){let t;switch(e){case l0:t="Linear";break;case h0:t="Reinhard";break;case u0:t="Cineon";break;case f0:t="ACESFilmic";break;case Kl:t="AgX";break;case p0:t="Neutral";break;case d0:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Oh=new H;function pb(){vt.getLuminanceCoefficients(Oh);let n=Oh.x.toFixed(4),e=Oh.y.toFixed(4),t=Oh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function mb(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(hc).join(`
`)}function gb(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function vb(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),o=s.name,a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function hc(n){return n!==""}function $0(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function K0(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var xb=/^[ \t]*#include +<([\w\d./]+)>/gm;function sd(n){return n.replace(xb,_b)}var yb=new Map;function _b(n,e){let t=st[e];if(t===void 0){let i=yb.get(e);if(i!==void 0)t=st[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return sd(t)}var bb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function J0(n){return n.replace(bb,Mb)}function Mb(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function j0(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function Eb(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===nc?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Xp?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Qi&&(e="SHADOWMAP_TYPE_VSM"),e}function wb(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Bs:case Os:e="ENVMAP_TYPE_CUBE";break;case ic:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Sb(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Os:e="ENVMAP_MODE_REFRACTION";break}return e}function Tb(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case $l:e="ENVMAP_BLENDING_MULTIPLY";break;case a0:e="ENVMAP_BLENDING_MIX";break;case c0:e="ENVMAP_BLENDING_ADD";break}return e}function Ab(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Rb(n,e,t,i){let r=n.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,c=Eb(t),l=wb(t),u=Sb(t),f=Tb(t),d=Ab(t),h=mb(t),g=gb(s),x=r.createProgram(),m,p,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(hc).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(hc).join(`
`),p.length>0&&(p+=`
`)):(m=[j0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(hc).join(`
`),p=[j0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Er?"#define TONE_MAPPING":"",t.toneMapping!==Er?st.tonemapping_pars_fragment:"",t.toneMapping!==Er?db("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",st.colorspace_pars_fragment,fb("linearToOutputTexel",t.outputColorSpace),pb(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(hc).join(`
`)),o=sd(o),o=$0(o,t),o=K0(o,t),a=sd(a),a=$0(a,t),a=K0(a,t),o=J0(o),a=J0(a),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Vf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Vf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=_+m+o,v=_+p+a,b=q0(r,r.VERTEX_SHADER,y),E=q0(r,r.FRAGMENT_SHADER,v);r.attachShader(x,b),r.attachShader(x,E),t.index0AttributeName!==void 0?r.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function A(S){if(n.debug.checkShaderErrors){let R=r.getProgramInfoLog(x)||"",C=r.getShaderInfoLog(b)||"",P=r.getShaderInfoLog(E)||"",L=R.trim(),F=C.trim(),V=P.trim(),D=!0,G=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(D=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,x,b,E);else{let N=Z0(r,b,"vertex"),O=Z0(r,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+S.name+`
Material Type: `+S.type+`

Program Info Log: `+L+`
`+N+`
`+O)}else L!==""?console.warn("THREE.WebGLProgram: Program Info Log:",L):(F===""||V==="")&&(G=!1);G&&(S.diagnostics={runnable:D,programLog:L,vertexShader:{log:F,prefix:m},fragmentShader:{log:V,prefix:p}})}r.deleteShader(b),r.deleteShader(E),T=new Vo(r,x),w=vb(r,x)}let T;this.getUniforms=function(){return T===void 0&&A(this),T};let w;this.getAttributes=function(){return w===void 0&&A(this),w};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=r.getProgramParameter(x,cb)),M},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=lb++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=b,this.fragmentShader=E,this}var Cb=0,od=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new ad(e),t.set(e,i)),i}},ad=class{constructor(e){this.id=Cb++,this.code=e,this.usedTimes=0}};function Ib(n,e,t,i,r,s,o){let a=new Ha,c=new od,l=new Set,u=[],f=r.logarithmicDepthBuffer,d=r.vertexTextures,h=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(w){return l.add(w),w===0?"uv":`uv${w}`}function m(w,M,S,R,C){let P=R.fog,L=C.geometry,F=w.isMeshStandardMaterial?R.environment:null,V=(w.isMeshStandardMaterial?t:e).get(w.envMap||F),D=V&&V.mapping===ic?V.image.height:null,G=g[w.type];w.precision!==null&&(h=r.getMaxPrecision(w.precision),h!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",h,"instead."));let N=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,O=N!==void 0?N.length:0,X=0;L.morphAttributes.position!==void 0&&(X=1),L.morphAttributes.normal!==void 0&&(X=2),L.morphAttributes.color!==void 0&&(X=3);let j,ue,oe,J;if(G){let qe=nr[G];j=qe.vertexShader,ue=qe.fragmentShader}else j=w.vertexShader,ue=w.fragmentShader,c.update(w),oe=c.getVertexShaderID(w),J=c.getFragmentShaderID(w);let q=n.getRenderTarget(),de=n.state.buffers.depth.getReversed(),pe=C.isInstancedMesh===!0,ve=C.isBatchedMesh===!0,Ie=!!w.map,Ge=!!w.matcap,B=!!V,Y=!!w.aoMap,K=!!w.lightMap,ee=!!w.bumpMap,$=!!w.normalMap,ne=!!w.displacementMap,ie=!!w.emissiveMap,ae=!!w.metalnessMap,Ee=!!w.roughnessMap,Ae=w.anisotropy>0,U=w.clearcoat>0,I=w.dispersion>0,W=w.iridescence>0,Q=w.sheen>0,le=w.transmission>0,Z=Ae&&!!w.anisotropyMap,ge=U&&!!w.clearcoatMap,fe=U&&!!w.clearcoatNormalMap,Se=U&&!!w.clearcoatRoughnessMap,ye=W&&!!w.iridescenceMap,me=W&&!!w.iridescenceThicknessMap,Re=Q&&!!w.sheenColorMap,Be=Q&&!!w.sheenRoughnessMap,Ue=!!w.specularMap,Le=!!w.specularColorMap,xe=!!w.specularIntensityMap,z=le&&!!w.transmissionMap,te=le&&!!w.thicknessMap,se=!!w.gradientMap,we=!!w.alphaMap,Me=w.alphaTest>0,he=!!w.alphaHash,Ce=!!w.extensions,ze=Er;w.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(ze=n.toneMapping);let at={shaderID:G,shaderType:w.type,shaderName:w.name,vertexShader:j,fragmentShader:ue,defines:w.defines,customVertexShaderID:oe,customFragmentShaderID:J,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:h,batching:ve,batchingColor:ve&&C._colorsTexture!==null,instancing:pe,instancingColor:pe&&C.instanceColor!==null,instancingMorph:pe&&C.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:q===null?n.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:ws,alphaToCoverage:!!w.alphaToCoverage,map:Ie,matcap:Ge,envMap:B,envMapMode:B&&V.mapping,envMapCubeUVHeight:D,aoMap:Y,lightMap:K,bumpMap:ee,normalMap:$,displacementMap:d&&ne,emissiveMap:ie,normalMapObjectSpace:$&&w.normalMapType===v0,normalMapTangentSpace:$&&w.normalMapType===Fh,metalnessMap:ae,roughnessMap:Ee,anisotropy:Ae,anisotropyMap:Z,clearcoat:U,clearcoatMap:ge,clearcoatNormalMap:fe,clearcoatRoughnessMap:Se,dispersion:I,iridescence:W,iridescenceMap:ye,iridescenceThicknessMap:me,sheen:Q,sheenColorMap:Re,sheenRoughnessMap:Be,specularMap:Ue,specularColorMap:Le,specularIntensityMap:xe,transmission:le,transmissionMap:z,thicknessMap:te,gradientMap:se,opaque:w.transparent===!1&&w.blending===Ms&&w.alphaToCoverage===!1,alphaMap:we,alphaTest:Me,alphaHash:he,combine:w.combine,mapUv:Ie&&x(w.map.channel),aoMapUv:Y&&x(w.aoMap.channel),lightMapUv:K&&x(w.lightMap.channel),bumpMapUv:ee&&x(w.bumpMap.channel),normalMapUv:$&&x(w.normalMap.channel),displacementMapUv:ne&&x(w.displacementMap.channel),emissiveMapUv:ie&&x(w.emissiveMap.channel),metalnessMapUv:ae&&x(w.metalnessMap.channel),roughnessMapUv:Ee&&x(w.roughnessMap.channel),anisotropyMapUv:Z&&x(w.anisotropyMap.channel),clearcoatMapUv:ge&&x(w.clearcoatMap.channel),clearcoatNormalMapUv:fe&&x(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Se&&x(w.clearcoatRoughnessMap.channel),iridescenceMapUv:ye&&x(w.iridescenceMap.channel),iridescenceThicknessMapUv:me&&x(w.iridescenceThicknessMap.channel),sheenColorMapUv:Re&&x(w.sheenColorMap.channel),sheenRoughnessMapUv:Be&&x(w.sheenRoughnessMap.channel),specularMapUv:Ue&&x(w.specularMap.channel),specularColorMapUv:Le&&x(w.specularColorMap.channel),specularIntensityMapUv:xe&&x(w.specularIntensityMap.channel),transmissionMapUv:z&&x(w.transmissionMap.channel),thicknessMapUv:te&&x(w.thicknessMap.channel),alphaMapUv:we&&x(w.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&($||Ae),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!L.attributes.uv&&(Ie||we),fog:!!P,useFog:w.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:de,skinning:C.isSkinnedMesh===!0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:O,morphTextureStride:X,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:n.shadowMap.enabled&&S.length>0,shadowMapType:n.shadowMap.type,toneMapping:ze,decodeVideoTexture:Ie&&w.map.isVideoTexture===!0&&vt.getTransfer(w.map.colorSpace)===bt,decodeVideoTextureEmissive:ie&&w.emissiveMap.isVideoTexture===!0&&vt.getTransfer(w.emissiveMap.colorSpace)===bt,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===rn,flipSided:w.side===yn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Ce&&w.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ce&&w.extensions.multiDraw===!0||ve)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return at.vertexUv1s=l.has(1),at.vertexUv2s=l.has(2),at.vertexUv3s=l.has(3),l.clear(),at}function p(w){let M=[];if(w.shaderID?M.push(w.shaderID):(M.push(w.customVertexShaderID),M.push(w.customFragmentShaderID)),w.defines!==void 0)for(let S in w.defines)M.push(S),M.push(w.defines[S]);return w.isRawShaderMaterial===!1&&(_(M,w),y(M,w),M.push(n.outputColorSpace)),M.push(w.customProgramCacheKey),M.join()}function _(w,M){w.push(M.precision),w.push(M.outputColorSpace),w.push(M.envMapMode),w.push(M.envMapCubeUVHeight),w.push(M.mapUv),w.push(M.alphaMapUv),w.push(M.lightMapUv),w.push(M.aoMapUv),w.push(M.bumpMapUv),w.push(M.normalMapUv),w.push(M.displacementMapUv),w.push(M.emissiveMapUv),w.push(M.metalnessMapUv),w.push(M.roughnessMapUv),w.push(M.anisotropyMapUv),w.push(M.clearcoatMapUv),w.push(M.clearcoatNormalMapUv),w.push(M.clearcoatRoughnessMapUv),w.push(M.iridescenceMapUv),w.push(M.iridescenceThicknessMapUv),w.push(M.sheenColorMapUv),w.push(M.sheenRoughnessMapUv),w.push(M.specularMapUv),w.push(M.specularColorMapUv),w.push(M.specularIntensityMapUv),w.push(M.transmissionMapUv),w.push(M.thicknessMapUv),w.push(M.combine),w.push(M.fogExp2),w.push(M.sizeAttenuation),w.push(M.morphTargetsCount),w.push(M.morphAttributeCount),w.push(M.numDirLights),w.push(M.numPointLights),w.push(M.numSpotLights),w.push(M.numSpotLightMaps),w.push(M.numHemiLights),w.push(M.numRectAreaLights),w.push(M.numDirLightShadows),w.push(M.numPointLightShadows),w.push(M.numSpotLightShadows),w.push(M.numSpotLightShadowsWithMaps),w.push(M.numLightProbes),w.push(M.shadowMapType),w.push(M.toneMapping),w.push(M.numClippingPlanes),w.push(M.numClipIntersection),w.push(M.depthPacking)}function y(w,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),w.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),w.push(a.mask)}function v(w){let M=g[w.type],S;if(M){let R=nr[M];S=Uh.clone(R.uniforms)}else S=w.uniforms;return S}function b(w,M){let S;for(let R=0,C=u.length;R<C;R++){let P=u[R];if(P.cacheKey===M){S=P,++S.usedTimes;break}}return S===void 0&&(S=new Rb(n,M,w,s),u.push(S)),S}function E(w){if(--w.usedTimes===0){let M=u.indexOf(w);u[M]=u[u.length-1],u.pop(),w.destroy()}}function A(w){c.remove(w)}function T(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:b,releaseProgram:E,releaseShaderCache:A,programs:u,dispose:T}}function Pb(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,c){n.get(o)[a]=c}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function Lb(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Q0(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function em(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(f,d,h,g,x,m){let p=n[e];return p===void 0?(p={id:f.id,object:f,geometry:d,material:h,groupOrder:g,renderOrder:f.renderOrder,z:x,group:m},n[e]=p):(p.id=f.id,p.object=f,p.geometry=d,p.material=h,p.groupOrder=g,p.renderOrder=f.renderOrder,p.z=x,p.group=m),e++,p}function a(f,d,h,g,x,m){let p=o(f,d,h,g,x,m);h.transmission>0?i.push(p):h.transparent===!0?r.push(p):t.push(p)}function c(f,d,h,g,x,m){let p=o(f,d,h,g,x,m);h.transmission>0?i.unshift(p):h.transparent===!0?r.unshift(p):t.unshift(p)}function l(f,d){t.length>1&&t.sort(f||Lb),i.length>1&&i.sort(d||Q0),r.length>1&&r.sort(d||Q0)}function u(){for(let f=e,d=n.length;f<d;f++){let h=n[f];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:a,unshift:c,finish:u,sort:l}}function Db(){let n=new WeakMap;function e(i,r){let s=n.get(i),o;return s===void 0?(o=new em,n.set(i,[o])):r>=s.length?(o=new em,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function Fb(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new H,color:new Fe};break;case"SpotLight":t={position:new H,direction:new H,color:new Fe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new H,color:new Fe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new H,skyColor:new Fe,groundColor:new Fe};break;case"RectAreaLight":t={color:new Fe,position:new H,halfWidth:new H,halfHeight:new H};break}return n[e.id]=t,t}}}function Ub(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Te,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var Nb=0;function Bb(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Ob(n){let e=new Fb,t=Ub(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new H);let r=new H,s=new Xe,o=new Xe;function a(l){let u=0,f=0,d=0;for(let w=0;w<9;w++)i.probe[w].set(0,0,0);let h=0,g=0,x=0,m=0,p=0,_=0,y=0,v=0,b=0,E=0,A=0;l.sort(Bb);for(let w=0,M=l.length;w<M;w++){let S=l[w],R=S.color,C=S.intensity,P=S.distance,L=S.shadow&&S.shadow.map?S.shadow.map.texture:null;if(S.isAmbientLight)u+=R.r*C,f+=R.g*C,d+=R.b*C;else if(S.isLightProbe){for(let F=0;F<9;F++)i.probe[F].addScaledVector(S.sh.coefficients[F],C);A++}else if(S.isDirectionalLight){let F=e.get(S);if(F.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let V=S.shadow,D=t.get(S);D.shadowIntensity=V.intensity,D.shadowBias=V.bias,D.shadowNormalBias=V.normalBias,D.shadowRadius=V.radius,D.shadowMapSize=V.mapSize,i.directionalShadow[h]=D,i.directionalShadowMap[h]=L,i.directionalShadowMatrix[h]=S.shadow.matrix,_++}i.directional[h]=F,h++}else if(S.isSpotLight){let F=e.get(S);F.position.setFromMatrixPosition(S.matrixWorld),F.color.copy(R).multiplyScalar(C),F.distance=P,F.coneCos=Math.cos(S.angle),F.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),F.decay=S.decay,i.spot[x]=F;let V=S.shadow;if(S.map&&(i.spotLightMap[b]=S.map,b++,V.updateMatrices(S),S.castShadow&&E++),i.spotLightMatrix[x]=V.matrix,S.castShadow){let D=t.get(S);D.shadowIntensity=V.intensity,D.shadowBias=V.bias,D.shadowNormalBias=V.normalBias,D.shadowRadius=V.radius,D.shadowMapSize=V.mapSize,i.spotShadow[x]=D,i.spotShadowMap[x]=L,v++}x++}else if(S.isRectAreaLight){let F=e.get(S);F.color.copy(R).multiplyScalar(C),F.halfWidth.set(S.width*.5,0,0),F.halfHeight.set(0,S.height*.5,0),i.rectArea[m]=F,m++}else if(S.isPointLight){let F=e.get(S);if(F.color.copy(S.color).multiplyScalar(S.intensity),F.distance=S.distance,F.decay=S.decay,S.castShadow){let V=S.shadow,D=t.get(S);D.shadowIntensity=V.intensity,D.shadowBias=V.bias,D.shadowNormalBias=V.normalBias,D.shadowRadius=V.radius,D.shadowMapSize=V.mapSize,D.shadowCameraNear=V.camera.near,D.shadowCameraFar=V.camera.far,i.pointShadow[g]=D,i.pointShadowMap[g]=L,i.pointShadowMatrix[g]=S.shadow.matrix,y++}i.point[g]=F,g++}else if(S.isHemisphereLight){let F=e.get(S);F.skyColor.copy(S.color).multiplyScalar(C),F.groundColor.copy(S.groundColor).multiplyScalar(C),i.hemi[p]=F,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ne.LTC_FLOAT_1,i.rectAreaLTC2=Ne.LTC_FLOAT_2):(i.rectAreaLTC1=Ne.LTC_HALF_1,i.rectAreaLTC2=Ne.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=d;let T=i.hash;(T.directionalLength!==h||T.pointLength!==g||T.spotLength!==x||T.rectAreaLength!==m||T.hemiLength!==p||T.numDirectionalShadows!==_||T.numPointShadows!==y||T.numSpotShadows!==v||T.numSpotMaps!==b||T.numLightProbes!==A)&&(i.directional.length=h,i.spot.length=x,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=v+b-E,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=A,T.directionalLength=h,T.pointLength=g,T.spotLength=x,T.rectAreaLength=m,T.hemiLength=p,T.numDirectionalShadows=_,T.numPointShadows=y,T.numSpotShadows=v,T.numSpotMaps=b,T.numLightProbes=A,i.version=Nb++)}function c(l,u){let f=0,d=0,h=0,g=0,x=0,m=u.matrixWorldInverse;for(let p=0,_=l.length;p<_;p++){let y=l[p];if(y.isDirectionalLight){let v=i.directional[f];v.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(m),f++}else if(y.isSpotLight){let v=i.spot[h];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(m),h++}else if(y.isRectAreaLight){let v=i.rectArea[g];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),o.identity(),s.copy(y.matrixWorld),s.premultiply(m),o.extractRotation(s),v.halfWidth.set(y.width*.5,0,0),v.halfHeight.set(0,y.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){let v=i.point[d];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),d++}else if(y.isHemisphereLight){let v=i.hemi[x];v.direction.setFromMatrixPosition(y.matrixWorld),v.direction.transformDirection(m),x++}}}return{setup:a,setupView:c,state:i}}function tm(n){let e=new Ob(n),t=[],i=[];function r(u){l.camera=u,t.length=0,i.length=0}function s(u){t.push(u)}function o(u){i.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}let l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function kb(n){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new tm(n),e.set(r,[a])):s>=o.length?(a=new tm(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var Hb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,zb=`uniform sampler2D shadow_pass;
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
}`;function Vb(n,e,t){let i=new qr,r=new Te,s=new Te,o=new ht,a=new ec({depthPacking:Hf}),c=new Al,l={},u=t.maxTextureSize,f={[xr]:yn,[yn]:xr,[rn]:rn},d=new yt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Te},radius:{value:4}},vertexShader:Hb,fragmentShader:zb}),h=d.clone();h.defines.HORIZONTAL_PASS=1;let g=new Ke;g.setAttribute("position",new $e(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ke(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=nc;let p=this.type;this.render=function(E,A,T){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let w=n.getRenderTarget(),M=n.getActiveCubeFace(),S=n.getActiveMipmapLevel(),R=n.state;R.setBlending(Mr),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let C=p!==Qi&&this.type===Qi,P=p===Qi&&this.type!==Qi;for(let L=0,F=E.length;L<F;L++){let V=E[L],D=V.shadow;if(D===void 0){console.warn("THREE.WebGLShadowMap:",V,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;r.copy(D.mapSize);let G=D.getFrameExtents();if(r.multiply(G),s.copy(D.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/G.x),r.x=s.x*G.x,D.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/G.y),r.y=s.y*G.y,D.mapSize.y=s.y)),D.map===null||C===!0||P===!0){let O=this.type!==Qi?{minFilter:Kn,magFilter:Kn}:{};D.map!==null&&D.map.dispose(),D.map=new on(r.x,r.y,O),D.map.texture.name=V.name+".shadowMap",D.camera.updateProjectionMatrix()}n.setRenderTarget(D.map),n.clear();let N=D.getViewportCount();for(let O=0;O<N;O++){let X=D.getViewport(O);o.set(s.x*X.x,s.y*X.y,s.x*X.z,s.y*X.w),R.viewport(o),D.updateMatrices(V,O),i=D.getFrustum(),v(A,T,D.camera,V,this.type)}D.isPointLightShadow!==!0&&this.type===Qi&&_(D,T),D.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(w,M,S)};function _(E,A){let T=e.update(x);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,h.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,h.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new on(r.x,r.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(A,null,T,d,x,null),h.uniforms.shadow_pass.value=E.mapPass.texture,h.uniforms.resolution.value=E.mapSize,h.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(A,null,T,h,x,null)}function y(E,A,T,w){let M=null,S=T.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(S!==void 0)M=S;else if(M=T.isPointLight===!0?c:a,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let R=M.uuid,C=A.uuid,P=l[R];P===void 0&&(P={},l[R]=P);let L=P[C];L===void 0&&(L=M.clone(),P[C]=L,A.addEventListener("dispose",b)),M=L}if(M.visible=A.visible,M.wireframe=A.wireframe,w===Qi?M.side=A.shadowSide!==null?A.shadowSide:A.side:M.side=A.shadowSide!==null?A.shadowSide:f[A.side],M.alphaMap=A.alphaMap,M.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,M.map=A.map,M.clipShadows=A.clipShadows,M.clippingPlanes=A.clippingPlanes,M.clipIntersection=A.clipIntersection,M.displacementMap=A.displacementMap,M.displacementScale=A.displacementScale,M.displacementBias=A.displacementBias,M.wireframeLinewidth=A.wireframeLinewidth,M.linewidth=A.linewidth,T.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let R=n.properties.get(M);R.light=T}return M}function v(E,A,T,w,M){if(E.visible===!1)return;if(E.layers.test(A.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&M===Qi)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,E.matrixWorld);let C=e.update(E),P=E.material;if(Array.isArray(P)){let L=C.groups;for(let F=0,V=L.length;F<V;F++){let D=L[F],G=P[D.materialIndex];if(G&&G.visible){let N=y(E,G,w,M);E.onBeforeShadow(n,E,A,T,C,N,D),n.renderBufferDirect(T,null,C,N,E,D),E.onAfterShadow(n,E,A,T,C,N,D)}}}else if(P.visible){let L=y(E,P,w,M);E.onBeforeShadow(n,E,A,T,C,L,null),n.renderBufferDirect(T,null,C,L,E,null),E.onAfterShadow(n,E,A,T,C,L,null)}}let R=E.children;for(let C=0,P=R.length;C<P;C++)v(R[C],A,T,w,M)}function b(E){E.target.removeEventListener("dispose",b);for(let T in l){let w=l[T],M=E.target.uuid;M in w&&(w[M].dispose(),delete w[M])}}}var Gb={[Vl]:Gl,[Wl]:Yl,[Xl]:Zl,[Es]:ql,[Gl]:Vl,[Yl]:Wl,[Zl]:Xl,[ql]:Es};function Wb(n,e){function t(){let z=!1,te=new ht,se=null,we=new ht(0,0,0,0);return{setMask:function(Me){se!==Me&&!z&&(n.colorMask(Me,Me,Me,Me),se=Me)},setLocked:function(Me){z=Me},setClear:function(Me,he,Ce,ze,at){at===!0&&(Me*=ze,he*=ze,Ce*=ze),te.set(Me,he,Ce,ze),we.equals(te)===!1&&(n.clearColor(Me,he,Ce,ze),we.copy(te))},reset:function(){z=!1,se=null,we.set(-1,0,0,0)}}}function i(){let z=!1,te=!1,se=null,we=null,Me=null;return{setReversed:function(he){if(te!==he){let Ce=e.get("EXT_clip_control");he?Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.ZERO_TO_ONE_EXT):Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.NEGATIVE_ONE_TO_ONE_EXT),te=he;let ze=Me;Me=null,this.setClear(ze)}},getReversed:function(){return te},setTest:function(he){he?q(n.DEPTH_TEST):de(n.DEPTH_TEST)},setMask:function(he){se!==he&&!z&&(n.depthMask(he),se=he)},setFunc:function(he){if(te&&(he=Gb[he]),we!==he){switch(he){case Vl:n.depthFunc(n.NEVER);break;case Gl:n.depthFunc(n.ALWAYS);break;case Wl:n.depthFunc(n.LESS);break;case Es:n.depthFunc(n.LEQUAL);break;case Xl:n.depthFunc(n.EQUAL);break;case ql:n.depthFunc(n.GEQUAL);break;case Yl:n.depthFunc(n.GREATER);break;case Zl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}we=he}},setLocked:function(he){z=he},setClear:function(he){Me!==he&&(te&&(he=1-he),n.clearDepth(he),Me=he)},reset:function(){z=!1,se=null,we=null,Me=null,te=!1}}}function r(){let z=!1,te=null,se=null,we=null,Me=null,he=null,Ce=null,ze=null,at=null;return{setTest:function(qe){z||(qe?q(n.STENCIL_TEST):de(n.STENCIL_TEST))},setMask:function(qe){te!==qe&&!z&&(n.stencilMask(qe),te=qe)},setFunc:function(qe,Ht,Rt){(se!==qe||we!==Ht||Me!==Rt)&&(n.stencilFunc(qe,Ht,Rt),se=qe,we=Ht,Me=Rt)},setOp:function(qe,Ht,Rt){(he!==qe||Ce!==Ht||ze!==Rt)&&(n.stencilOp(qe,Ht,Rt),he=qe,Ce=Ht,ze=Rt)},setLocked:function(qe){z=qe},setClear:function(qe){at!==qe&&(n.clearStencil(qe),at=qe)},reset:function(){z=!1,te=null,se=null,we=null,Me=null,he=null,Ce=null,ze=null,at=null}}}let s=new t,o=new i,a=new r,c=new WeakMap,l=new WeakMap,u={},f={},d=new WeakMap,h=[],g=null,x=!1,m=null,p=null,_=null,y=null,v=null,b=null,E=null,A=new Fe(0,0,0),T=0,w=!1,M=null,S=null,R=null,C=null,P=null,L=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,V=0,D=n.getParameter(n.VERSION);D.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(D)[1]),F=V>=1):D.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(D)[1]),F=V>=2);let G=null,N={},O=n.getParameter(n.SCISSOR_BOX),X=n.getParameter(n.VIEWPORT),j=new ht().fromArray(O),ue=new ht().fromArray(X);function oe(z,te,se,we){let Me=new Uint8Array(4),he=n.createTexture();n.bindTexture(z,he),n.texParameteri(z,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(z,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ce=0;Ce<se;Ce++)z===n.TEXTURE_3D||z===n.TEXTURE_2D_ARRAY?n.texImage3D(te,0,n.RGBA,1,1,we,0,n.RGBA,n.UNSIGNED_BYTE,Me):n.texImage2D(te+Ce,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Me);return he}let J={};J[n.TEXTURE_2D]=oe(n.TEXTURE_2D,n.TEXTURE_2D,1),J[n.TEXTURE_CUBE_MAP]=oe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[n.TEXTURE_2D_ARRAY]=oe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),J[n.TEXTURE_3D]=oe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),q(n.DEPTH_TEST),o.setFunc(Es),ee(!1),$(If),q(n.CULL_FACE),Y(Mr);function q(z){u[z]!==!0&&(n.enable(z),u[z]=!0)}function de(z){u[z]!==!1&&(n.disable(z),u[z]=!1)}function pe(z,te){return f[z]!==te?(n.bindFramebuffer(z,te),f[z]=te,z===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=te),z===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=te),!0):!1}function ve(z,te){let se=h,we=!1;if(z){se=d.get(te),se===void 0&&(se=[],d.set(te,se));let Me=z.textures;if(se.length!==Me.length||se[0]!==n.COLOR_ATTACHMENT0){for(let he=0,Ce=Me.length;he<Ce;he++)se[he]=n.COLOR_ATTACHMENT0+he;se.length=Me.length,we=!0}}else se[0]!==n.BACK&&(se[0]=n.BACK,we=!0);we&&n.drawBuffers(se)}function Ie(z){return g!==z?(n.useProgram(z),g=z,!0):!1}let Ge={[Wr]:n.FUNC_ADD,[qp]:n.FUNC_SUBTRACT,[Yp]:n.FUNC_REVERSE_SUBTRACT};Ge[Zp]=n.MIN,Ge[$p]=n.MAX;let B={[Kp]:n.ZERO,[Jp]:n.ONE,[Hl]:n.SRC_COLOR,[fl]:n.SRC_ALPHA,[n0]:n.SRC_ALPHA_SATURATE,[zl]:n.DST_COLOR,[Qp]:n.DST_ALPHA,[jp]:n.ONE_MINUS_SRC_COLOR,[dl]:n.ONE_MINUS_SRC_ALPHA,[t0]:n.ONE_MINUS_DST_COLOR,[e0]:n.ONE_MINUS_DST_ALPHA,[i0]:n.CONSTANT_COLOR,[r0]:n.ONE_MINUS_CONSTANT_COLOR,[s0]:n.CONSTANT_ALPHA,[o0]:n.ONE_MINUS_CONSTANT_ALPHA};function Y(z,te,se,we,Me,he,Ce,ze,at,qe){if(z===Mr){x===!0&&(de(n.BLEND),x=!1);return}if(x===!1&&(q(n.BLEND),x=!0),z!==kl){if(z!==m||qe!==w){if((p!==Wr||v!==Wr)&&(n.blendEquation(n.FUNC_ADD),p=Wr,v=Wr),qe)switch(z){case Ms:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ns:n.blendFunc(n.ONE,n.ONE);break;case Pf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Lf:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case Ms:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Ns:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Pf:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Lf:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}_=null,y=null,b=null,E=null,A.set(0,0,0),T=0,m=z,w=qe}return}Me=Me||te,he=he||se,Ce=Ce||we,(te!==p||Me!==v)&&(n.blendEquationSeparate(Ge[te],Ge[Me]),p=te,v=Me),(se!==_||we!==y||he!==b||Ce!==E)&&(n.blendFuncSeparate(B[se],B[we],B[he],B[Ce]),_=se,y=we,b=he,E=Ce),(ze.equals(A)===!1||at!==T)&&(n.blendColor(ze.r,ze.g,ze.b,at),A.copy(ze),T=at),m=z,w=!1}function K(z,te){z.side===rn?de(n.CULL_FACE):q(n.CULL_FACE);let se=z.side===yn;te&&(se=!se),ee(se),z.blending===Ms&&z.transparent===!1?Y(Mr):Y(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),s.setMask(z.colorWrite);let we=z.stencilWrite;a.setTest(we),we&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),ie(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?q(n.SAMPLE_ALPHA_TO_COVERAGE):de(n.SAMPLE_ALPHA_TO_COVERAGE)}function ee(z){M!==z&&(z?n.frontFace(n.CW):n.frontFace(n.CCW),M=z)}function $(z){z!==Gp?(q(n.CULL_FACE),z!==S&&(z===If?n.cullFace(n.BACK):z===Wp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):de(n.CULL_FACE),S=z}function ne(z){z!==R&&(F&&n.lineWidth(z),R=z)}function ie(z,te,se){z?(q(n.POLYGON_OFFSET_FILL),(C!==te||P!==se)&&(n.polygonOffset(te,se),C=te,P=se)):de(n.POLYGON_OFFSET_FILL)}function ae(z){z?q(n.SCISSOR_TEST):de(n.SCISSOR_TEST)}function Ee(z){z===void 0&&(z=n.TEXTURE0+L-1),G!==z&&(n.activeTexture(z),G=z)}function Ae(z,te,se){se===void 0&&(G===null?se=n.TEXTURE0+L-1:se=G);let we=N[se];we===void 0&&(we={type:void 0,texture:void 0},N[se]=we),(we.type!==z||we.texture!==te)&&(G!==se&&(n.activeTexture(se),G=se),n.bindTexture(z,te||J[z]),we.type=z,we.texture=te)}function U(){let z=N[G];z!==void 0&&z.type!==void 0&&(n.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function I(){try{n.compressedTexImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function W(){try{n.compressedTexImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Q(){try{n.texSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function le(){try{n.texSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Z(){try{n.compressedTexSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ge(){try{n.compressedTexSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function fe(){try{n.texStorage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Se(){try{n.texStorage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ye(){try{n.texImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function me(){try{n.texImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Re(z){j.equals(z)===!1&&(n.scissor(z.x,z.y,z.z,z.w),j.copy(z))}function Be(z){ue.equals(z)===!1&&(n.viewport(z.x,z.y,z.z,z.w),ue.copy(z))}function Ue(z,te){let se=l.get(te);se===void 0&&(se=new WeakMap,l.set(te,se));let we=se.get(z);we===void 0&&(we=n.getUniformBlockIndex(te,z.name),se.set(z,we))}function Le(z,te){let we=l.get(te).get(z);c.get(te)!==we&&(n.uniformBlockBinding(te,we,z.__bindingPointIndex),c.set(te,we))}function xe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},G=null,N={},f={},d=new WeakMap,h=[],g=null,x=!1,m=null,p=null,_=null,y=null,v=null,b=null,E=null,A=new Fe(0,0,0),T=0,w=!1,M=null,S=null,R=null,C=null,P=null,j.set(0,0,n.canvas.width,n.canvas.height),ue.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:q,disable:de,bindFramebuffer:pe,drawBuffers:ve,useProgram:Ie,setBlending:Y,setMaterial:K,setFlipSided:ee,setCullFace:$,setLineWidth:ne,setPolygonOffset:ie,setScissorTest:ae,activeTexture:Ee,bindTexture:Ae,unbindTexture:U,compressedTexImage2D:I,compressedTexImage3D:W,texImage2D:ye,texImage3D:me,updateUBOMapping:Ue,uniformBlockBinding:Le,texStorage2D:fe,texStorage3D:Se,texSubImage2D:Q,texSubImage3D:le,compressedTexSubImage2D:Z,compressedTexSubImage3D:ge,scissor:Re,viewport:Be,reset:xe}}function Xb(n,e,t,i,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Te,u=new WeakMap,f,d=new WeakMap,h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(U,I){return h?new OffscreenCanvas(U,I):Na("canvas")}function x(U,I,W){let Q=1,le=Ae(U);if((le.width>W||le.height>W)&&(Q=W/Math.max(le.width,le.height)),Q<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){let Z=Math.floor(Q*le.width),ge=Math.floor(Q*le.height);f===void 0&&(f=g(Z,ge));let fe=I?g(Z,ge):f;return fe.width=Z,fe.height=ge,fe.getContext("2d").drawImage(U,0,0,Z,ge),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+le.width+"x"+le.height+") to ("+Z+"x"+ge+")."),fe}else return"data"in U&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+le.width+"x"+le.height+")."),U;return U}function m(U){return U.generateMipmaps}function p(U){n.generateMipmap(U)}function _(U){return U.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?n.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(U,I,W,Q,le=!1){if(U!==null){if(n[U]!==void 0)return n[U];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let Z=I;if(I===n.RED&&(W===n.FLOAT&&(Z=n.R32F),W===n.HALF_FLOAT&&(Z=n.R16F),W===n.UNSIGNED_BYTE&&(Z=n.R8)),I===n.RED_INTEGER&&(W===n.UNSIGNED_BYTE&&(Z=n.R8UI),W===n.UNSIGNED_SHORT&&(Z=n.R16UI),W===n.UNSIGNED_INT&&(Z=n.R32UI),W===n.BYTE&&(Z=n.R8I),W===n.SHORT&&(Z=n.R16I),W===n.INT&&(Z=n.R32I)),I===n.RG&&(W===n.FLOAT&&(Z=n.RG32F),W===n.HALF_FLOAT&&(Z=n.RG16F),W===n.UNSIGNED_BYTE&&(Z=n.RG8)),I===n.RG_INTEGER&&(W===n.UNSIGNED_BYTE&&(Z=n.RG8UI),W===n.UNSIGNED_SHORT&&(Z=n.RG16UI),W===n.UNSIGNED_INT&&(Z=n.RG32UI),W===n.BYTE&&(Z=n.RG8I),W===n.SHORT&&(Z=n.RG16I),W===n.INT&&(Z=n.RG32I)),I===n.RGB_INTEGER&&(W===n.UNSIGNED_BYTE&&(Z=n.RGB8UI),W===n.UNSIGNED_SHORT&&(Z=n.RGB16UI),W===n.UNSIGNED_INT&&(Z=n.RGB32UI),W===n.BYTE&&(Z=n.RGB8I),W===n.SHORT&&(Z=n.RGB16I),W===n.INT&&(Z=n.RGB32I)),I===n.RGBA_INTEGER&&(W===n.UNSIGNED_BYTE&&(Z=n.RGBA8UI),W===n.UNSIGNED_SHORT&&(Z=n.RGBA16UI),W===n.UNSIGNED_INT&&(Z=n.RGBA32UI),W===n.BYTE&&(Z=n.RGBA8I),W===n.SHORT&&(Z=n.RGBA16I),W===n.INT&&(Z=n.RGBA32I)),I===n.RGB&&(W===n.UNSIGNED_INT_5_9_9_9_REV&&(Z=n.RGB9_E5),W===n.UNSIGNED_INT_10F_11F_11F_REV&&(Z=n.R11F_G11F_B10F)),I===n.RGBA){let ge=le?Fa:vt.getTransfer(Q);W===n.FLOAT&&(Z=n.RGBA32F),W===n.HALF_FLOAT&&(Z=n.RGBA16F),W===n.UNSIGNED_BYTE&&(Z=ge===bt?n.SRGB8_ALPHA8:n.RGBA8),W===n.UNSIGNED_SHORT_4_4_4_4&&(Z=n.RGBA4),W===n.UNSIGNED_SHORT_5_5_5_1&&(Z=n.RGB5_A1)}return(Z===n.R16F||Z===n.R32F||Z===n.RG16F||Z===n.RG32F||Z===n.RGBA16F||Z===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function v(U,I){let W;return U?I===null||I===wr||I===Oo?W=n.DEPTH24_STENCIL8:I===fi?W=n.DEPTH32F_STENCIL8:I===Bo&&(W=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):I===null||I===wr||I===Oo?W=n.DEPTH_COMPONENT24:I===fi?W=n.DEPTH_COMPONENT32F:I===Bo&&(W=n.DEPTH_COMPONENT16),W}function b(U,I){return m(U)===!0||U.isFramebufferTexture&&U.minFilter!==Kn&&U.minFilter!==wt?Math.log2(Math.max(I.width,I.height))+1:U.mipmaps!==void 0&&U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?I.mipmaps.length:1}function E(U){let I=U.target;I.removeEventListener("dispose",E),T(I),I.isVideoTexture&&u.delete(I)}function A(U){let I=U.target;I.removeEventListener("dispose",A),M(I)}function T(U){let I=i.get(U);if(I.__webglInit===void 0)return;let W=U.source,Q=d.get(W);if(Q){let le=Q[I.__cacheKey];le.usedTimes--,le.usedTimes===0&&w(U),Object.keys(Q).length===0&&d.delete(W)}i.remove(U)}function w(U){let I=i.get(U);n.deleteTexture(I.__webglTexture);let W=U.source,Q=d.get(W);delete Q[I.__cacheKey],o.memory.textures--}function M(U){let I=i.get(U);if(U.depthTexture&&(U.depthTexture.dispose(),i.remove(U.depthTexture)),U.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(I.__webglFramebuffer[Q]))for(let le=0;le<I.__webglFramebuffer[Q].length;le++)n.deleteFramebuffer(I.__webglFramebuffer[Q][le]);else n.deleteFramebuffer(I.__webglFramebuffer[Q]);I.__webglDepthbuffer&&n.deleteRenderbuffer(I.__webglDepthbuffer[Q])}else{if(Array.isArray(I.__webglFramebuffer))for(let Q=0;Q<I.__webglFramebuffer.length;Q++)n.deleteFramebuffer(I.__webglFramebuffer[Q]);else n.deleteFramebuffer(I.__webglFramebuffer);if(I.__webglDepthbuffer&&n.deleteRenderbuffer(I.__webglDepthbuffer),I.__webglMultisampledFramebuffer&&n.deleteFramebuffer(I.__webglMultisampledFramebuffer),I.__webglColorRenderbuffer)for(let Q=0;Q<I.__webglColorRenderbuffer.length;Q++)I.__webglColorRenderbuffer[Q]&&n.deleteRenderbuffer(I.__webglColorRenderbuffer[Q]);I.__webglDepthRenderbuffer&&n.deleteRenderbuffer(I.__webglDepthRenderbuffer)}let W=U.textures;for(let Q=0,le=W.length;Q<le;Q++){let Z=i.get(W[Q]);Z.__webglTexture&&(n.deleteTexture(Z.__webglTexture),o.memory.textures--),i.remove(W[Q])}i.remove(U)}let S=0;function R(){S=0}function C(){let U=S;return U>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+U+" texture units while this GPU supports only "+r.maxTextures),S+=1,U}function P(U){let I=[];return I.push(U.wrapS),I.push(U.wrapT),I.push(U.wrapR||0),I.push(U.magFilter),I.push(U.minFilter),I.push(U.anisotropy),I.push(U.internalFormat),I.push(U.format),I.push(U.type),I.push(U.generateMipmaps),I.push(U.premultiplyAlpha),I.push(U.flipY),I.push(U.unpackAlignment),I.push(U.colorSpace),I.join()}function L(U,I){let W=i.get(U);if(U.isVideoTexture&&ae(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&W.__version!==U.version){let Q=U.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(W,U,I);return}}else U.isExternalTexture&&(W.__webglTexture=U.sourceTexture?U.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,W.__webglTexture,n.TEXTURE0+I)}function F(U,I){let W=i.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&W.__version!==U.version){J(W,U,I);return}t.bindTexture(n.TEXTURE_2D_ARRAY,W.__webglTexture,n.TEXTURE0+I)}function V(U,I){let W=i.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&W.__version!==U.version){J(W,U,I);return}t.bindTexture(n.TEXTURE_3D,W.__webglTexture,n.TEXTURE0+I)}function D(U,I){let W=i.get(U);if(U.version>0&&W.__version!==U.version){q(W,U,I);return}t.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture,n.TEXTURE0+I)}let G={[Nt]:n.REPEAT,[Gr]:n.CLAMP_TO_EDGE,[pl]:n.MIRRORED_REPEAT},N={[Kn]:n.NEAREST,[m0]:n.NEAREST_MIPMAP_NEAREST,[rc]:n.NEAREST_MIPMAP_LINEAR,[wt]:n.LINEAR,[Ql]:n.LINEAR_MIPMAP_NEAREST,[Lt]:n.LINEAR_MIPMAP_LINEAR},O={[x0]:n.NEVER,[w0]:n.ALWAYS,[y0]:n.LESS,[zf]:n.LEQUAL,[_0]:n.EQUAL,[E0]:n.GEQUAL,[b0]:n.GREATER,[M0]:n.NOTEQUAL};function X(U,I){if(I.type===fi&&e.has("OES_texture_float_linear")===!1&&(I.magFilter===wt||I.magFilter===Ql||I.magFilter===rc||I.magFilter===Lt||I.minFilter===wt||I.minFilter===Ql||I.minFilter===rc||I.minFilter===Lt)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(U,n.TEXTURE_WRAP_S,G[I.wrapS]),n.texParameteri(U,n.TEXTURE_WRAP_T,G[I.wrapT]),(U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY)&&n.texParameteri(U,n.TEXTURE_WRAP_R,G[I.wrapR]),n.texParameteri(U,n.TEXTURE_MAG_FILTER,N[I.magFilter]),n.texParameteri(U,n.TEXTURE_MIN_FILTER,N[I.minFilter]),I.compareFunction&&(n.texParameteri(U,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(U,n.TEXTURE_COMPARE_FUNC,O[I.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(I.magFilter===Kn||I.minFilter!==rc&&I.minFilter!==Lt||I.type===fi&&e.has("OES_texture_float_linear")===!1)return;if(I.anisotropy>1||i.get(I).__currentAnisotropy){let W=e.get("EXT_texture_filter_anisotropic");n.texParameterf(U,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(I.anisotropy,r.getMaxAnisotropy())),i.get(I).__currentAnisotropy=I.anisotropy}}}function j(U,I){let W=!1;U.__webglInit===void 0&&(U.__webglInit=!0,I.addEventListener("dispose",E));let Q=I.source,le=d.get(Q);le===void 0&&(le={},d.set(Q,le));let Z=P(I);if(Z!==U.__cacheKey){le[Z]===void 0&&(le[Z]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,W=!0),le[Z].usedTimes++;let ge=le[U.__cacheKey];ge!==void 0&&(le[U.__cacheKey].usedTimes--,ge.usedTimes===0&&w(I)),U.__cacheKey=Z,U.__webglTexture=le[Z].texture}return W}function ue(U,I,W){return Math.floor(Math.floor(U/W)/I)}function oe(U,I,W,Q){let Z=U.updateRanges;if(Z.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,I.width,I.height,W,Q,I.data);else{Z.sort((me,Re)=>me.start-Re.start);let ge=0;for(let me=1;me<Z.length;me++){let Re=Z[ge],Be=Z[me],Ue=Re.start+Re.count,Le=ue(Be.start,I.width,4),xe=ue(Re.start,I.width,4);Be.start<=Ue+1&&Le===xe&&ue(Be.start+Be.count-1,I.width,4)===Le?Re.count=Math.max(Re.count,Be.start+Be.count-Re.start):(++ge,Z[ge]=Be)}Z.length=ge+1;let fe=n.getParameter(n.UNPACK_ROW_LENGTH),Se=n.getParameter(n.UNPACK_SKIP_PIXELS),ye=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,I.width);for(let me=0,Re=Z.length;me<Re;me++){let Be=Z[me],Ue=Math.floor(Be.start/4),Le=Math.ceil(Be.count/4),xe=Ue%I.width,z=Math.floor(Ue/I.width),te=Le,se=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,xe),n.pixelStorei(n.UNPACK_SKIP_ROWS,z),t.texSubImage2D(n.TEXTURE_2D,0,xe,z,te,se,W,Q,I.data)}U.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,fe),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Se),n.pixelStorei(n.UNPACK_SKIP_ROWS,ye)}}function J(U,I,W){let Q=n.TEXTURE_2D;(I.isDataArrayTexture||I.isCompressedArrayTexture)&&(Q=n.TEXTURE_2D_ARRAY),I.isData3DTexture&&(Q=n.TEXTURE_3D);let le=j(U,I),Z=I.source;t.bindTexture(Q,U.__webglTexture,n.TEXTURE0+W);let ge=i.get(Z);if(Z.version!==ge.__version||le===!0){t.activeTexture(n.TEXTURE0+W);let fe=vt.getPrimaries(vt.workingColorSpace),Se=I.colorSpace===Sr?null:vt.getPrimaries(I.colorSpace),ye=I.colorSpace===Sr||fe===Se?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,I.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,I.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ye);let me=x(I.image,!1,r.maxTextureSize);me=Ee(I,me);let Re=s.convert(I.format,I.colorSpace),Be=s.convert(I.type),Ue=y(I.internalFormat,Re,Be,I.colorSpace,I.isVideoTexture);X(Q,I);let Le,xe=I.mipmaps,z=I.isVideoTexture!==!0,te=ge.__version===void 0||le===!0,se=Z.dataReady,we=b(I,me);if(I.isDepthTexture)Ue=v(I.format===ko,I.type),te&&(z?t.texStorage2D(n.TEXTURE_2D,1,Ue,me.width,me.height):t.texImage2D(n.TEXTURE_2D,0,Ue,me.width,me.height,0,Re,Be,null));else if(I.isDataTexture)if(xe.length>0){z&&te&&t.texStorage2D(n.TEXTURE_2D,we,Ue,xe[0].width,xe[0].height);for(let Me=0,he=xe.length;Me<he;Me++)Le=xe[Me],z?se&&t.texSubImage2D(n.TEXTURE_2D,Me,0,0,Le.width,Le.height,Re,Be,Le.data):t.texImage2D(n.TEXTURE_2D,Me,Ue,Le.width,Le.height,0,Re,Be,Le.data);I.generateMipmaps=!1}else z?(te&&t.texStorage2D(n.TEXTURE_2D,we,Ue,me.width,me.height),se&&oe(I,me,Re,Be)):t.texImage2D(n.TEXTURE_2D,0,Ue,me.width,me.height,0,Re,Be,me.data);else if(I.isCompressedTexture)if(I.isCompressedArrayTexture){z&&te&&t.texStorage3D(n.TEXTURE_2D_ARRAY,we,Ue,xe[0].width,xe[0].height,me.depth);for(let Me=0,he=xe.length;Me<he;Me++)if(Le=xe[Me],I.format!==Jn)if(Re!==null)if(z){if(se)if(I.layerUpdates.size>0){let Ce=$f(Le.width,Le.height,I.format,I.type);for(let ze of I.layerUpdates){let at=Le.data.subarray(ze*Ce/Le.data.BYTES_PER_ELEMENT,(ze+1)*Ce/Le.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Me,0,0,ze,Le.width,Le.height,1,Re,at)}I.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Me,0,0,0,Le.width,Le.height,me.depth,Re,Le.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Me,Ue,Le.width,Le.height,me.depth,0,Le.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else z?se&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,Me,0,0,0,Le.width,Le.height,me.depth,Re,Be,Le.data):t.texImage3D(n.TEXTURE_2D_ARRAY,Me,Ue,Le.width,Le.height,me.depth,0,Re,Be,Le.data)}else{z&&te&&t.texStorage2D(n.TEXTURE_2D,we,Ue,xe[0].width,xe[0].height);for(let Me=0,he=xe.length;Me<he;Me++)Le=xe[Me],I.format!==Jn?Re!==null?z?se&&t.compressedTexSubImage2D(n.TEXTURE_2D,Me,0,0,Le.width,Le.height,Re,Le.data):t.compressedTexImage2D(n.TEXTURE_2D,Me,Ue,Le.width,Le.height,0,Le.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):z?se&&t.texSubImage2D(n.TEXTURE_2D,Me,0,0,Le.width,Le.height,Re,Be,Le.data):t.texImage2D(n.TEXTURE_2D,Me,Ue,Le.width,Le.height,0,Re,Be,Le.data)}else if(I.isDataArrayTexture)if(z){if(te&&t.texStorage3D(n.TEXTURE_2D_ARRAY,we,Ue,me.width,me.height,me.depth),se)if(I.layerUpdates.size>0){let Me=$f(me.width,me.height,I.format,I.type);for(let he of I.layerUpdates){let Ce=me.data.subarray(he*Me/me.data.BYTES_PER_ELEMENT,(he+1)*Me/me.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,he,me.width,me.height,1,Re,Be,Ce)}I.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,me.width,me.height,me.depth,Re,Be,me.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ue,me.width,me.height,me.depth,0,Re,Be,me.data);else if(I.isData3DTexture)z?(te&&t.texStorage3D(n.TEXTURE_3D,we,Ue,me.width,me.height,me.depth),se&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,me.width,me.height,me.depth,Re,Be,me.data)):t.texImage3D(n.TEXTURE_3D,0,Ue,me.width,me.height,me.depth,0,Re,Be,me.data);else if(I.isFramebufferTexture){if(te)if(z)t.texStorage2D(n.TEXTURE_2D,we,Ue,me.width,me.height);else{let Me=me.width,he=me.height;for(let Ce=0;Ce<we;Ce++)t.texImage2D(n.TEXTURE_2D,Ce,Ue,Me,he,0,Re,Be,null),Me>>=1,he>>=1}}else if(xe.length>0){if(z&&te){let Me=Ae(xe[0]);t.texStorage2D(n.TEXTURE_2D,we,Ue,Me.width,Me.height)}for(let Me=0,he=xe.length;Me<he;Me++)Le=xe[Me],z?se&&t.texSubImage2D(n.TEXTURE_2D,Me,0,0,Re,Be,Le):t.texImage2D(n.TEXTURE_2D,Me,Ue,Re,Be,Le);I.generateMipmaps=!1}else if(z){if(te){let Me=Ae(me);t.texStorage2D(n.TEXTURE_2D,we,Ue,Me.width,Me.height)}se&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Re,Be,me)}else t.texImage2D(n.TEXTURE_2D,0,Ue,Re,Be,me);m(I)&&p(Q),ge.__version=Z.version,I.onUpdate&&I.onUpdate(I)}U.__version=I.version}function q(U,I,W){if(I.image.length!==6)return;let Q=j(U,I),le=I.source;t.bindTexture(n.TEXTURE_CUBE_MAP,U.__webglTexture,n.TEXTURE0+W);let Z=i.get(le);if(le.version!==Z.__version||Q===!0){t.activeTexture(n.TEXTURE0+W);let ge=vt.getPrimaries(vt.workingColorSpace),fe=I.colorSpace===Sr?null:vt.getPrimaries(I.colorSpace),Se=I.colorSpace===Sr||ge===fe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,I.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,I.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Se);let ye=I.isCompressedTexture||I.image[0].isCompressedTexture,me=I.image[0]&&I.image[0].isDataTexture,Re=[];for(let he=0;he<6;he++)!ye&&!me?Re[he]=x(I.image[he],!0,r.maxCubemapSize):Re[he]=me?I.image[he].image:I.image[he],Re[he]=Ee(I,Re[he]);let Be=Re[0],Ue=s.convert(I.format,I.colorSpace),Le=s.convert(I.type),xe=y(I.internalFormat,Ue,Le,I.colorSpace),z=I.isVideoTexture!==!0,te=Z.__version===void 0||Q===!0,se=le.dataReady,we=b(I,Be);X(n.TEXTURE_CUBE_MAP,I);let Me;if(ye){z&&te&&t.texStorage2D(n.TEXTURE_CUBE_MAP,we,xe,Be.width,Be.height);for(let he=0;he<6;he++){Me=Re[he].mipmaps;for(let Ce=0;Ce<Me.length;Ce++){let ze=Me[Ce];I.format!==Jn?Ue!==null?z?se&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ce,0,0,ze.width,ze.height,Ue,ze.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ce,xe,ze.width,ze.height,0,ze.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):z?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ce,0,0,ze.width,ze.height,Ue,Le,ze.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ce,xe,ze.width,ze.height,0,Ue,Le,ze.data)}}}else{if(Me=I.mipmaps,z&&te){Me.length>0&&we++;let he=Ae(Re[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,we,xe,he.width,he.height)}for(let he=0;he<6;he++)if(me){z?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,Re[he].width,Re[he].height,Ue,Le,Re[he].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,xe,Re[he].width,Re[he].height,0,Ue,Le,Re[he].data);for(let Ce=0;Ce<Me.length;Ce++){let at=Me[Ce].image[he].image;z?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ce+1,0,0,at.width,at.height,Ue,Le,at.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ce+1,xe,at.width,at.height,0,Ue,Le,at.data)}}else{z?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,0,0,Ue,Le,Re[he]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,0,xe,Ue,Le,Re[he]);for(let Ce=0;Ce<Me.length;Ce++){let ze=Me[Ce];z?se&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ce+1,0,0,Ue,Le,ze.image[he]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+he,Ce+1,xe,Ue,Le,ze.image[he])}}}m(I)&&p(n.TEXTURE_CUBE_MAP),Z.__version=le.version,I.onUpdate&&I.onUpdate(I)}U.__version=I.version}function de(U,I,W,Q,le,Z){let ge=s.convert(W.format,W.colorSpace),fe=s.convert(W.type),Se=y(W.internalFormat,ge,fe,W.colorSpace),ye=i.get(I),me=i.get(W);if(me.__renderTarget=I,!ye.__hasExternalTextures){let Re=Math.max(1,I.width>>Z),Be=Math.max(1,I.height>>Z);le===n.TEXTURE_3D||le===n.TEXTURE_2D_ARRAY?t.texImage3D(le,Z,Se,Re,Be,I.depth,0,ge,fe,null):t.texImage2D(le,Z,Se,Re,Be,0,ge,fe,null)}t.bindFramebuffer(n.FRAMEBUFFER,U),ie(I)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Q,le,me.__webglTexture,0,ne(I)):(le===n.TEXTURE_2D||le>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&le<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Q,le,me.__webglTexture,Z),t.bindFramebuffer(n.FRAMEBUFFER,null)}function pe(U,I,W){if(n.bindRenderbuffer(n.RENDERBUFFER,U),I.depthBuffer){let Q=I.depthTexture,le=Q&&Q.isDepthTexture?Q.type:null,Z=v(I.stencilBuffer,le),ge=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,fe=ne(I);ie(I)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,fe,Z,I.width,I.height):W?n.renderbufferStorageMultisample(n.RENDERBUFFER,fe,Z,I.width,I.height):n.renderbufferStorage(n.RENDERBUFFER,Z,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ge,n.RENDERBUFFER,U)}else{let Q=I.textures;for(let le=0;le<Q.length;le++){let Z=Q[le],ge=s.convert(Z.format,Z.colorSpace),fe=s.convert(Z.type),Se=y(Z.internalFormat,ge,fe,Z.colorSpace),ye=ne(I);W&&ie(I)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,ye,Se,I.width,I.height):ie(I)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ye,Se,I.width,I.height):n.renderbufferStorage(n.RENDERBUFFER,Se,I.width,I.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ve(U,I){if(I&&I.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,U),!(I.depthTexture&&I.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Q=i.get(I.depthTexture);Q.__renderTarget=I,(!Q.__webglTexture||I.depthTexture.image.width!==I.width||I.depthTexture.image.height!==I.height)&&(I.depthTexture.image.width=I.width,I.depthTexture.image.height=I.height,I.depthTexture.needsUpdate=!0),L(I.depthTexture,0);let le=Q.__webglTexture,Z=ne(I);if(I.depthTexture.format===Ro)ie(I)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,le,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,le,0);else if(I.depthTexture.format===ko)ie(I)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,le,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,le,0);else throw new Error("Unknown depthTexture format")}function Ie(U){let I=i.get(U),W=U.isWebGLCubeRenderTarget===!0;if(I.__boundDepthTexture!==U.depthTexture){let Q=U.depthTexture;if(I.__depthDisposeCallback&&I.__depthDisposeCallback(),Q){let le=()=>{delete I.__boundDepthTexture,delete I.__depthDisposeCallback,Q.removeEventListener("dispose",le)};Q.addEventListener("dispose",le),I.__depthDisposeCallback=le}I.__boundDepthTexture=Q}if(U.depthTexture&&!I.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");let Q=U.texture.mipmaps;Q&&Q.length>0?ve(I.__webglFramebuffer[0],U):ve(I.__webglFramebuffer,U)}else if(W){I.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(t.bindFramebuffer(n.FRAMEBUFFER,I.__webglFramebuffer[Q]),I.__webglDepthbuffer[Q]===void 0)I.__webglDepthbuffer[Q]=n.createRenderbuffer(),pe(I.__webglDepthbuffer[Q],U,!1);else{let le=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Z=I.__webglDepthbuffer[Q];n.bindRenderbuffer(n.RENDERBUFFER,Z),n.framebufferRenderbuffer(n.FRAMEBUFFER,le,n.RENDERBUFFER,Z)}}else{let Q=U.texture.mipmaps;if(Q&&Q.length>0?t.bindFramebuffer(n.FRAMEBUFFER,I.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,I.__webglFramebuffer),I.__webglDepthbuffer===void 0)I.__webglDepthbuffer=n.createRenderbuffer(),pe(I.__webglDepthbuffer,U,!1);else{let le=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Z=I.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Z),n.framebufferRenderbuffer(n.FRAMEBUFFER,le,n.RENDERBUFFER,Z)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ge(U,I,W){let Q=i.get(U);I!==void 0&&de(Q.__webglFramebuffer,U,U.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),W!==void 0&&Ie(U)}function B(U){let I=U.texture,W=i.get(U),Q=i.get(I);U.addEventListener("dispose",A);let le=U.textures,Z=U.isWebGLCubeRenderTarget===!0,ge=le.length>1;if(ge||(Q.__webglTexture===void 0&&(Q.__webglTexture=n.createTexture()),Q.__version=I.version,o.memory.textures++),Z){W.__webglFramebuffer=[];for(let fe=0;fe<6;fe++)if(I.mipmaps&&I.mipmaps.length>0){W.__webglFramebuffer[fe]=[];for(let Se=0;Se<I.mipmaps.length;Se++)W.__webglFramebuffer[fe][Se]=n.createFramebuffer()}else W.__webglFramebuffer[fe]=n.createFramebuffer()}else{if(I.mipmaps&&I.mipmaps.length>0){W.__webglFramebuffer=[];for(let fe=0;fe<I.mipmaps.length;fe++)W.__webglFramebuffer[fe]=n.createFramebuffer()}else W.__webglFramebuffer=n.createFramebuffer();if(ge)for(let fe=0,Se=le.length;fe<Se;fe++){let ye=i.get(le[fe]);ye.__webglTexture===void 0&&(ye.__webglTexture=n.createTexture(),o.memory.textures++)}if(U.samples>0&&ie(U)===!1){W.__webglMultisampledFramebuffer=n.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let fe=0;fe<le.length;fe++){let Se=le[fe];W.__webglColorRenderbuffer[fe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,W.__webglColorRenderbuffer[fe]);let ye=s.convert(Se.format,Se.colorSpace),me=s.convert(Se.type),Re=y(Se.internalFormat,ye,me,Se.colorSpace,U.isXRRenderTarget===!0),Be=ne(U);n.renderbufferStorageMultisample(n.RENDERBUFFER,Be,Re,U.width,U.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.RENDERBUFFER,W.__webglColorRenderbuffer[fe])}n.bindRenderbuffer(n.RENDERBUFFER,null),U.depthBuffer&&(W.__webglDepthRenderbuffer=n.createRenderbuffer(),pe(W.__webglDepthRenderbuffer,U,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Z){t.bindTexture(n.TEXTURE_CUBE_MAP,Q.__webglTexture),X(n.TEXTURE_CUBE_MAP,I);for(let fe=0;fe<6;fe++)if(I.mipmaps&&I.mipmaps.length>0)for(let Se=0;Se<I.mipmaps.length;Se++)de(W.__webglFramebuffer[fe][Se],U,I,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Se);else de(W.__webglFramebuffer[fe],U,I,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0);m(I)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ge){for(let fe=0,Se=le.length;fe<Se;fe++){let ye=le[fe],me=i.get(ye),Re=n.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(Re=U.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Re,me.__webglTexture),X(Re,ye),de(W.__webglFramebuffer,U,ye,n.COLOR_ATTACHMENT0+fe,Re,0),m(ye)&&p(Re)}t.unbindTexture()}else{let fe=n.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(fe=U.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(fe,Q.__webglTexture),X(fe,I),I.mipmaps&&I.mipmaps.length>0)for(let Se=0;Se<I.mipmaps.length;Se++)de(W.__webglFramebuffer[Se],U,I,n.COLOR_ATTACHMENT0,fe,Se);else de(W.__webglFramebuffer,U,I,n.COLOR_ATTACHMENT0,fe,0);m(I)&&p(fe),t.unbindTexture()}U.depthBuffer&&Ie(U)}function Y(U){let I=U.textures;for(let W=0,Q=I.length;W<Q;W++){let le=I[W];if(m(le)){let Z=_(U),ge=i.get(le).__webglTexture;t.bindTexture(Z,ge),p(Z),t.unbindTexture()}}}let K=[],ee=[];function $(U){if(U.samples>0){if(ie(U)===!1){let I=U.textures,W=U.width,Q=U.height,le=n.COLOR_BUFFER_BIT,Z=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ge=i.get(U),fe=I.length>1;if(fe)for(let ye=0;ye<I.length;ye++)t.bindFramebuffer(n.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ye,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ge.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ye,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ge.__webglMultisampledFramebuffer);let Se=U.texture.mipmaps;Se&&Se.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ge.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ge.__webglFramebuffer);for(let ye=0;ye<I.length;ye++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(le|=n.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(le|=n.STENCIL_BUFFER_BIT)),fe){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ge.__webglColorRenderbuffer[ye]);let me=i.get(I[ye]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,me,0)}n.blitFramebuffer(0,0,W,Q,0,0,W,Q,le,n.NEAREST),c===!0&&(K.length=0,ee.length=0,K.push(n.COLOR_ATTACHMENT0+ye),U.depthBuffer&&U.resolveDepthBuffer===!1&&(K.push(Z),ee.push(Z),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,ee)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,K))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),fe)for(let ye=0;ye<I.length;ye++){t.bindFramebuffer(n.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ye,n.RENDERBUFFER,ge.__webglColorRenderbuffer[ye]);let me=i.get(I[ye]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ge.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ye,n.TEXTURE_2D,me,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ge.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.resolveDepthBuffer===!1&&c){let I=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[I])}}}function ne(U){return Math.min(r.maxSamples,U.samples)}function ie(U){let I=i.get(U);return U.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&I.__useRenderToTexture!==!1}function ae(U){let I=o.render.frame;u.get(U)!==I&&(u.set(U,I),U.update())}function Ee(U,I){let W=U.colorSpace,Q=U.format,le=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||W!==ws&&W!==Sr&&(vt.getTransfer(W)===bt?(Q!==Jn||le!==gi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),I}function Ae(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(l.width=U.naturalWidth||U.width,l.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(l.width=U.displayWidth,l.height=U.displayHeight):(l.width=U.width,l.height=U.height),l}this.allocateTextureUnit=C,this.resetTextureUnits=R,this.setTexture2D=L,this.setTexture2DArray=F,this.setTexture3D=V,this.setTextureCube=D,this.rebindTextures=Ge,this.setupRenderTarget=B,this.updateRenderTargetMipmap=Y,this.updateMultisampleRenderTarget=$,this.setupDepthRenderbuffer=Ie,this.setupFrameBufferTexture=de,this.useMultisampledRTT=ie}function qb(n,e){function t(i,r=Sr){let s,o=vt.getTransfer(r);if(i===gi)return n.UNSIGNED_BYTE;if(i===th)return n.UNSIGNED_SHORT_4_4_4_4;if(i===nh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Nf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Bf)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Ff)return n.BYTE;if(i===Uf)return n.SHORT;if(i===Bo)return n.UNSIGNED_SHORT;if(i===eh)return n.INT;if(i===wr)return n.UNSIGNED_INT;if(i===fi)return n.FLOAT;if(i===er)return n.HALF_FLOAT;if(i===Of)return n.ALPHA;if(i===kf)return n.RGB;if(i===Jn)return n.RGBA;if(i===Ro)return n.DEPTH_COMPONENT;if(i===ko)return n.DEPTH_STENCIL;if(i===ih)return n.RED;if(i===sc)return n.RED_INTEGER;if(i===tr)return n.RG;if(i===rh)return n.RG_INTEGER;if(i===sh)return n.RGBA_INTEGER;if(i===oc||i===ac||i===cc||i===lc)if(o===bt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===oc)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ac)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===cc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===lc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===oc)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ac)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===cc)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===lc)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===oh||i===ah||i===ch||i===lh)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===oh)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ah)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ch)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===lh)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===hh||i===uh||i===fh)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===hh||i===uh)return o===bt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===fh)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===dh||i===ph||i===mh||i===gh||i===vh||i===xh||i===yh||i===_h||i===bh||i===Mh||i===Eh||i===wh||i===Sh||i===Th)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===dh)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===ph)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===mh)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===gh)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===vh)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===xh)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===yh)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===_h)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===bh)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Mh)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Eh)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===wh)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Sh)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Th)return o===bt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ah||i===Rh||i===Ch)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Ah)return o===bt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Rh)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ch)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ih||i===Ph||i===Lh||i===Dh)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Ih)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Ph)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Lh)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Dh)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Oo?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Yb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Zb=`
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

}`,cd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new qa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new yt({vertexShader:Yb,fragmentShader:Zb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ke(new _t(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ld=class extends yr{constructor(e,t){super();let i=this,r=null,s=1,o=null,a="local-floor",c=1,l=null,u=null,f=null,d=null,h=null,g=null,x=typeof XRWebGLBinding<"u",m=new cd,p={},_=t.getContextAttributes(),y=null,v=null,b=[],E=[],A=new Te,T=null,w=new Yt;w.viewport=new ht;let M=new Yt;M.viewport=new ht;let S=[w,M],R=new Ol,C=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let q=b[J];return q===void 0&&(q=new Lo,b[J]=q),q.getTargetRaySpace()},this.getControllerGrip=function(J){let q=b[J];return q===void 0&&(q=new Lo,b[J]=q),q.getGripSpace()},this.getHand=function(J){let q=b[J];return q===void 0&&(q=new Lo,b[J]=q),q.getHandSpace()};function L(J){let q=E.indexOf(J.inputSource);if(q===-1)return;let de=b[q];de!==void 0&&(de.update(J.inputSource,J.frame,l||o),de.dispatchEvent({type:J.type,data:J.inputSource}))}function F(){r.removeEventListener("select",L),r.removeEventListener("selectstart",L),r.removeEventListener("selectend",L),r.removeEventListener("squeeze",L),r.removeEventListener("squeezestart",L),r.removeEventListener("squeezeend",L),r.removeEventListener("end",F),r.removeEventListener("inputsourceschange",V);for(let J=0;J<b.length;J++){let q=E[J];q!==null&&(E[J]=null,b[J].disconnect(q))}C=null,P=null,m.reset();for(let J in p)delete p[J];e.setRenderTarget(y),h=null,d=null,f=null,r=null,v=null,oe.stop(),i.isPresenting=!1,e.setPixelRatio(T),e.setSize(A.width,A.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){s=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(J){l=J},this.getBaseLayer=function(){return d!==null?d:h},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(r,t)),f},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(J){if(r=J,r!==null){if(y=e.getRenderTarget(),r.addEventListener("select",L),r.addEventListener("selectstart",L),r.addEventListener("selectend",L),r.addEventListener("squeeze",L),r.addEventListener("squeezestart",L),r.addEventListener("squeezeend",L),r.addEventListener("end",F),r.addEventListener("inputsourceschange",V),_.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(A),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let de=null,pe=null,ve=null;_.depth&&(ve=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,de=_.stencil?ko:Ro,pe=_.stencil?Oo:wr);let Ie={colorFormat:t.RGBA8,depthFormat:ve,scaleFactor:s};f=this.getBinding(),d=f.createProjectionLayer(Ie),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),v=new on(d.textureWidth,d.textureHeight,{format:Jn,type:gi,depthTexture:new Xa(d.textureWidth,d.textureHeight,pe,void 0,void 0,void 0,void 0,void 0,void 0,de),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let de={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:s};h=new XRWebGLLayer(r,t,de),r.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),v=new on(h.framebufferWidth,h.framebufferHeight,{format:Jn,type:gi,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),oe.setContext(r),oe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function V(J){for(let q=0;q<J.removed.length;q++){let de=J.removed[q],pe=E.indexOf(de);pe>=0&&(E[pe]=null,b[pe].disconnect(de))}for(let q=0;q<J.added.length;q++){let de=J.added[q],pe=E.indexOf(de);if(pe===-1){for(let Ie=0;Ie<b.length;Ie++)if(Ie>=E.length){E.push(de),pe=Ie;break}else if(E[Ie]===null){E[Ie]=de,pe=Ie;break}if(pe===-1)break}let ve=b[pe];ve&&ve.connect(de)}}let D=new H,G=new H;function N(J,q,de){D.setFromMatrixPosition(q.matrixWorld),G.setFromMatrixPosition(de.matrixWorld);let pe=D.distanceTo(G),ve=q.projectionMatrix.elements,Ie=de.projectionMatrix.elements,Ge=ve[14]/(ve[10]-1),B=ve[14]/(ve[10]+1),Y=(ve[9]+1)/ve[5],K=(ve[9]-1)/ve[5],ee=(ve[8]-1)/ve[0],$=(Ie[8]+1)/Ie[0],ne=Ge*ee,ie=Ge*$,ae=pe/(-ee+$),Ee=ae*-ee;if(q.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(Ee),J.translateZ(ae),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),ve[10]===-1)J.projectionMatrix.copy(q.projectionMatrix),J.projectionMatrixInverse.copy(q.projectionMatrixInverse);else{let Ae=Ge+ae,U=B+ae,I=ne-Ee,W=ie+(pe-Ee),Q=Y*B/U*Ae,le=K*B/U*Ae;J.projectionMatrix.makePerspective(I,W,Q,le,Ae,U),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function O(J,q){q===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(q.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(r===null)return;let q=J.near,de=J.far;m.texture!==null&&(m.depthNear>0&&(q=m.depthNear),m.depthFar>0&&(de=m.depthFar)),R.near=M.near=w.near=q,R.far=M.far=w.far=de,(C!==R.near||P!==R.far)&&(r.updateRenderState({depthNear:R.near,depthFar:R.far}),C=R.near,P=R.far),R.layers.mask=J.layers.mask|6,w.layers.mask=R.layers.mask&3,M.layers.mask=R.layers.mask&5;let pe=J.parent,ve=R.cameras;O(R,pe);for(let Ie=0;Ie<ve.length;Ie++)O(ve[Ie],pe);ve.length===2?N(R,w,M):R.projectionMatrix.copy(w.projectionMatrix),X(J,R,pe)};function X(J,q,de){de===null?J.matrix.copy(q.matrixWorld):(J.matrix.copy(de.matrixWorld),J.matrix.invert(),J.matrix.multiply(q.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(q.projectionMatrix),J.projectionMatrixInverse.copy(q.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Co*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(d===null&&h===null))return c},this.setFoveation=function(J){c=J,d!==null&&(d.fixedFoveation=J),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=J)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(R)},this.getCameraTexture=function(J){return p[J]};let j=null;function ue(J,q){if(u=q.getViewerPose(l||o),g=q,u!==null){let de=u.views;h!==null&&(e.setRenderTargetFramebuffer(v,h.framebuffer),e.setRenderTarget(v));let pe=!1;de.length!==R.cameras.length&&(R.cameras.length=0,pe=!0);for(let B=0;B<de.length;B++){let Y=de[B],K=null;if(h!==null)K=h.getViewport(Y);else{let $=f.getViewSubImage(d,Y);K=$.viewport,B===0&&(e.setRenderTargetTextures(v,$.colorTexture,$.depthStencilTexture),e.setRenderTarget(v))}let ee=S[B];ee===void 0&&(ee=new Yt,ee.layers.enable(B),ee.viewport=new ht,S[B]=ee),ee.matrix.fromArray(Y.transform.matrix),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.projectionMatrix.fromArray(Y.projectionMatrix),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert(),ee.viewport.set(K.x,K.y,K.width,K.height),B===0&&(R.matrix.copy(ee.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),pe===!0&&R.cameras.push(ee)}let ve=r.enabledFeatures;if(ve&&ve.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){f=i.getBinding();let B=f.getDepthInformation(de[0]);B&&B.isValid&&B.texture&&m.init(B,r.renderState)}if(ve&&ve.includes("camera-access")&&x){e.state.unbindTexture(),f=i.getBinding();for(let B=0;B<de.length;B++){let Y=de[B].camera;if(Y){let K=p[Y];K||(K=new qa,p[Y]=K);let ee=f.getCameraImage(Y);K.sourceTexture=ee}}}}for(let de=0;de<b.length;de++){let pe=E[de],ve=b[de];pe!==null&&ve!==void 0&&ve.update(pe,q,l||o)}j&&j(J,q),q.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:q}),g=null}let oe=new nm;oe.setAnimationLoop(ue),this.setAnimationLoop=function(J){j=J},this.dispose=function(){}}},Gs=new tn,$b=new Xe;function Kb(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Xf(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function r(m,p,_,y,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),f(m,p)):p.isMeshPhongMaterial?(s(m,p),u(m,p)):p.isMeshStandardMaterial?(s(m,p),d(m,p),p.isMeshPhysicalMaterial&&h(m,p,v)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),x(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,_,y):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===yn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===yn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let _=e.get(p),y=_.envMap,v=_.envMapRotation;y&&(m.envMap.value=y,Gs.copy(v),Gs.x*=-1,Gs.y*=-1,Gs.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Gs.y*=-1,Gs.z*=-1),m.envMapRotation.value.setFromMatrix4($b.makeRotationFromEuler(Gs)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,_,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*_,m.scale.value=y*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function f(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function h(m,p,_){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===yn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let _=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function Jb(n,e,t,i){let r={},s={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,y){let v=y.program;i.uniformBlockBinding(_,v)}function l(_,y){let v=r[_.id];v===void 0&&(g(_),v=u(_),r[_.id]=v,_.addEventListener("dispose",m));let b=y.program;i.updateUBOMapping(_,b);let E=e.render.frame;s[_.id]!==E&&(d(_),s[_.id]=E)}function u(_){let y=f();_.__bindingPointIndex=y;let v=n.createBuffer(),b=_.__size,E=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,b,E),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,v),v}function f(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(_){let y=r[_.id],v=_.uniforms,b=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let E=0,A=v.length;E<A;E++){let T=Array.isArray(v[E])?v[E]:[v[E]];for(let w=0,M=T.length;w<M;w++){let S=T[w];if(h(S,E,w,b)===!0){let R=S.__offset,C=Array.isArray(S.value)?S.value:[S.value],P=0;for(let L=0;L<C.length;L++){let F=C[L],V=x(F);typeof F=="number"||typeof F=="boolean"?(S.__data[0]=F,n.bufferSubData(n.UNIFORM_BUFFER,R+P,S.__data)):F.isMatrix3?(S.__data[0]=F.elements[0],S.__data[1]=F.elements[1],S.__data[2]=F.elements[2],S.__data[3]=0,S.__data[4]=F.elements[3],S.__data[5]=F.elements[4],S.__data[6]=F.elements[5],S.__data[7]=0,S.__data[8]=F.elements[6],S.__data[9]=F.elements[7],S.__data[10]=F.elements[8],S.__data[11]=0):(F.toArray(S.__data,P),P+=V.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,R,S.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(_,y,v,b){let E=_.value,A=y+"_"+v;if(b[A]===void 0)return typeof E=="number"||typeof E=="boolean"?b[A]=E:b[A]=E.clone(),!0;{let T=b[A];if(typeof E=="number"||typeof E=="boolean"){if(T!==E)return b[A]=E,!0}else if(T.equals(E)===!1)return T.copy(E),!0}return!1}function g(_){let y=_.uniforms,v=0,b=16;for(let A=0,T=y.length;A<T;A++){let w=Array.isArray(y[A])?y[A]:[y[A]];for(let M=0,S=w.length;M<S;M++){let R=w[M],C=Array.isArray(R.value)?R.value:[R.value];for(let P=0,L=C.length;P<L;P++){let F=C[P],V=x(F),D=v%b,G=D%V.boundary,N=D+G;v+=G,N!==0&&b-N<V.storage&&(v+=b-N),R.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),R.__offset=v,v+=V.storage}}}let E=v%b;return E>0&&(v+=b-E),_.__size=v,_.__cache={},this}function x(_){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=48,y.storage=48):_.isMatrix4?(y.boundary=64,y.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),y}function m(_){let y=_.target;y.removeEventListener("dispose",m);let v=o.indexOf(y.__bindingPointIndex);o.splice(v,1),n.deleteBuffer(r[y.id]),delete r[y.id],delete s[y.id]}function p(){for(let _ in r)n.deleteBuffer(r[_]);o=[],r={},s={}}return{bind:c,update:l,dispose:p}}var kh=class{constructor(e={}){let{canvas:t=S0(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let h;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=i.getContextAttributes().alpha}else h=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,_=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Er,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,b=!1;this._outputColorSpace=Ct;let E=0,A=0,T=null,w=-1,M=null,S=new ht,R=new ht,C=null,P=new Fe(0),L=0,F=t.width,V=t.height,D=1,G=null,N=null,O=new ht(0,0,F,V),X=new ht(0,0,F,V),j=!1,ue=new qr,oe=!1,J=!1,q=new Xe,de=new H,pe=new ht,ve={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ie=!1;function Ge(){return T===null?D:1}let B=i;function Y(k,re){return t.getContext(k,re)}try{let k={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",se,!1),t.addEventListener("webglcontextrestored",we,!1),t.addEventListener("webglcontextcreationerror",Me,!1),B===null){let re="webgl2";if(B=Y(re,k),B===null)throw Y(re)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(k){throw console.error("THREE.WebGLRenderer: "+k.message),k}let K,ee,$,ne,ie,ae,Ee,Ae,U,I,W,Q,le,Z,ge,fe,Se,ye,me,Re,Be,Ue,Le,xe;function z(){K=new m_(B),K.init(),Ue=new qb(B,K),ee=new c_(B,K,e,Ue),$=new Wb(B,K),ee.reversedDepthBuffer&&d&&$.buffers.depth.setReversed(!0),ne=new x_(B),ie=new Pb,ae=new Xb(B,K,$,ie,ee,Ue,ne),Ee=new h_(v),Ae=new p_(v),U=new wv(B),Le=new o_(B,U),I=new g_(B,U,ne,Le),W=new __(B,I,U,ne),me=new y_(B,ee,ae),fe=new l_(ie),Q=new Ib(v,Ee,Ae,K,ee,Le,fe),le=new Kb(v,ie),Z=new Db,ge=new kb(K),ye=new s_(v,Ee,Ae,$,W,h,c),Se=new Vb(v,W,ee),xe=new Jb(B,ne,ee,$),Re=new a_(B,K,ne),Be=new v_(B,K,ne),ne.programs=Q.programs,v.capabilities=ee,v.extensions=K,v.properties=ie,v.renderLists=Z,v.shadowMap=Se,v.state=$,v.info=ne}z();let te=new ld(v,B);this.xr=te,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let k=K.get("WEBGL_lose_context");k&&k.loseContext()},this.forceContextRestore=function(){let k=K.get("WEBGL_lose_context");k&&k.restoreContext()},this.getPixelRatio=function(){return D},this.setPixelRatio=function(k){k!==void 0&&(D=k,this.setSize(F,V,!1))},this.getSize=function(k){return k.set(F,V)},this.setSize=function(k,re,_e=!0){if(te.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=k,V=re,t.width=Math.floor(k*D),t.height=Math.floor(re*D),_e===!0&&(t.style.width=k+"px",t.style.height=re+"px"),this.setViewport(0,0,k,re)},this.getDrawingBufferSize=function(k){return k.set(F*D,V*D).floor()},this.setDrawingBufferSize=function(k,re,_e){F=k,V=re,D=_e,t.width=Math.floor(k*_e),t.height=Math.floor(re*_e),this.setViewport(0,0,k,re)},this.getCurrentViewport=function(k){return k.copy(S)},this.getViewport=function(k){return k.copy(O)},this.setViewport=function(k,re,_e,be){k.isVector4?O.set(k.x,k.y,k.z,k.w):O.set(k,re,_e,be),$.viewport(S.copy(O).multiplyScalar(D).round())},this.getScissor=function(k){return k.copy(X)},this.setScissor=function(k,re,_e,be){k.isVector4?X.set(k.x,k.y,k.z,k.w):X.set(k,re,_e,be),$.scissor(R.copy(X).multiplyScalar(D).round())},this.getScissorTest=function(){return j},this.setScissorTest=function(k){$.setScissorTest(j=k)},this.setOpaqueSort=function(k){G=k},this.setTransparentSort=function(k){N=k},this.getClearColor=function(k){return k.copy(ye.getClearColor())},this.setClearColor=function(){ye.setClearColor(...arguments)},this.getClearAlpha=function(){return ye.getClearAlpha()},this.setClearAlpha=function(){ye.setClearAlpha(...arguments)},this.clear=function(k=!0,re=!0,_e=!0){let be=0;if(k){let ce=!1;if(T!==null){let De=T.texture.format;ce=De===sh||De===rh||De===sc}if(ce){let De=T.texture.type,Oe=De===gi||De===wr||De===Bo||De===Oo||De===th||De===nh,We=ye.getClearColor(),Ve=ye.getClearAlpha(),et=We.r,tt=We.g,Ze=We.b;Oe?(g[0]=et,g[1]=tt,g[2]=Ze,g[3]=Ve,B.clearBufferuiv(B.COLOR,0,g)):(x[0]=et,x[1]=tt,x[2]=Ze,x[3]=Ve,B.clearBufferiv(B.COLOR,0,x))}else be|=B.COLOR_BUFFER_BIT}re&&(be|=B.DEPTH_BUFFER_BIT),_e&&(be|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear(be)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",se,!1),t.removeEventListener("webglcontextrestored",we,!1),t.removeEventListener("webglcontextcreationerror",Me,!1),ye.dispose(),Z.dispose(),ge.dispose(),ie.dispose(),Ee.dispose(),Ae.dispose(),W.dispose(),Le.dispose(),xe.dispose(),Q.dispose(),te.dispose(),te.removeEventListener("sessionstart",Rt),te.removeEventListener("sessionend",Zi),hr.stop()};function se(k){k.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function we(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let k=ne.autoReset,re=Se.enabled,_e=Se.autoUpdate,be=Se.needsUpdate,ce=Se.type;z(),ne.autoReset=k,Se.enabled=re,Se.autoUpdate=_e,Se.needsUpdate=be,Se.type=ce}function Me(k){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",k.statusMessage)}function he(k){let re=k.target;re.removeEventListener("dispose",he),Ce(re)}function Ce(k){ze(k),ie.remove(k)}function ze(k){let re=ie.get(k).programs;re!==void 0&&(re.forEach(function(_e){Q.releaseProgram(_e)}),k.isShaderMaterial&&Q.releaseShaderCache(k))}this.renderBufferDirect=function(k,re,_e,be,ce,De){re===null&&(re=ve);let Oe=ce.isMesh&&ce.matrixWorld.determinant()<0,We=Ng(k,re,_e,be,ce);$.setMaterial(be,Oe);let Ve=_e.index,et=1;if(be.wireframe===!0){if(Ve=I.getWireframeAttribute(_e),Ve===void 0)return;et=2}let tt=_e.drawRange,Ze=_e.attributes.position,pt=tt.start*et,Et=(tt.start+tt.count)*et;De!==null&&(pt=Math.max(pt,De.start*et),Et=Math.min(Et,(De.start+De.count)*et)),Ve!==null?(pt=Math.max(pt,0),Et=Math.min(Et,Ve.count)):Ze!=null&&(pt=Math.max(pt,0),Et=Math.min(Et,Ze.count));let qt=Et-pt;if(qt<0||qt===1/0)return;Le.setup(ce,be,We,_e,Ve);let It,Tt=Re;if(Ve!==null&&(It=U.get(Ve),Tt=Be,Tt.setIndex(It)),ce.isMesh)be.wireframe===!0?($.setLineWidth(be.wireframeLinewidth*Ge()),Tt.setMode(B.LINES)):Tt.setMode(B.TRIANGLES);else if(ce.isLine){let Qe=be.linewidth;Qe===void 0&&(Qe=1),$.setLineWidth(Qe*Ge()),ce.isLineSegments?Tt.setMode(B.LINES):ce.isLineLoop?Tt.setMode(B.LINE_LOOP):Tt.setMode(B.LINE_STRIP)}else ce.isPoints?Tt.setMode(B.POINTS):ce.isSprite&&Tt.setMode(B.TRIANGLES);if(ce.isBatchedMesh)if(ce._multiDrawInstances!==null)Io("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Tt.renderMultiDrawInstances(ce._multiDrawStarts,ce._multiDrawCounts,ce._multiDrawCount,ce._multiDrawInstances);else if(K.get("WEBGL_multi_draw"))Tt.renderMultiDraw(ce._multiDrawStarts,ce._multiDrawCounts,ce._multiDrawCount);else{let Qe=ce._multiDrawStarts,zt=ce._multiDrawCounts,xt=ce._multiDrawCount,ci=Ve?U.get(Ve).bytesPerElement:1,uo=ie.get(be).currentProgram.getUniforms();for(let li=0;li<xt;li++)uo.setValue(B,"_gl_DrawID",li),Tt.render(Qe[li]/ci,zt[li])}else if(ce.isInstancedMesh)Tt.renderInstances(pt,qt,ce.count);else if(_e.isInstancedBufferGeometry){let Qe=_e._maxInstanceCount!==void 0?_e._maxInstanceCount:1/0,zt=Math.min(_e.instanceCount,Qe);Tt.renderInstances(pt,qt,zt)}else Tt.render(pt,qt)};function at(k,re,_e){k.transparent===!0&&k.side===rn&&k.forceSinglePass===!1?(k.side=yn,k.needsUpdate=!0,Hc(k,re,_e),k.side=xr,k.needsUpdate=!0,Hc(k,re,_e),k.side=rn):Hc(k,re,_e)}this.compile=function(k,re,_e=null){_e===null&&(_e=k),p=ge.get(_e),p.init(re),y.push(p),_e.traverseVisible(function(ce){ce.isLight&&ce.layers.test(re.layers)&&(p.pushLight(ce),ce.castShadow&&p.pushShadow(ce))}),k!==_e&&k.traverseVisible(function(ce){ce.isLight&&ce.layers.test(re.layers)&&(p.pushLight(ce),ce.castShadow&&p.pushShadow(ce))}),p.setupLights();let be=new Set;return k.traverse(function(ce){if(!(ce.isMesh||ce.isPoints||ce.isLine||ce.isSprite))return;let De=ce.material;if(De)if(Array.isArray(De))for(let Oe=0;Oe<De.length;Oe++){let We=De[Oe];at(We,_e,ce),be.add(We)}else at(De,_e,ce),be.add(De)}),p=y.pop(),be},this.compileAsync=function(k,re,_e=null){let be=this.compile(k,re,_e);return new Promise(ce=>{function De(){if(be.forEach(function(Oe){ie.get(Oe).currentProgram.isReady()&&be.delete(Oe)}),be.size===0){ce(k);return}setTimeout(De,10)}K.get("KHR_parallel_shader_compile")!==null?De():setTimeout(De,10)})};let qe=null;function Ht(k){qe&&qe(k)}function Rt(){hr.stop()}function Zi(){hr.start()}let hr=new nm;hr.setAnimationLoop(Ht),typeof self<"u"&&hr.setContext(self),this.setAnimationLoop=function(k){qe=k,te.setAnimationLoop(k),k===null?hr.stop():hr.start()},te.addEventListener("sessionstart",Rt),te.addEventListener("sessionend",Zi),this.render=function(k,re){if(re!==void 0&&re.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),re.parent===null&&re.matrixWorldAutoUpdate===!0&&re.updateMatrixWorld(),te.enabled===!0&&te.isPresenting===!0&&(te.cameraAutoUpdate===!0&&te.updateCamera(re),re=te.getCamera()),k.isScene===!0&&k.onBeforeRender(v,k,re,T),p=ge.get(k,y.length),p.init(re),y.push(p),q.multiplyMatrices(re.projectionMatrix,re.matrixWorldInverse),ue.setFromProjectionMatrix(q,Ei,re.reversedDepth),J=this.localClippingEnabled,oe=fe.init(this.clippingPlanes,J),m=Z.get(k,_.length),m.init(),_.push(m),te.enabled===!0&&te.isPresenting===!0){let De=v.xr.getDepthSensingMesh();De!==null&&va(De,re,-1/0,v.sortObjects)}va(k,re,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(G,N),Ie=te.enabled===!1||te.isPresenting===!1||te.hasDepthSensing()===!1,Ie&&ye.addToRenderList(m,k),this.info.render.frame++,oe===!0&&fe.beginShadows();let _e=p.state.shadowsArray;Se.render(_e,k,re),oe===!0&&fe.endShadows(),this.info.autoReset===!0&&this.info.reset();let be=m.opaque,ce=m.transmissive;if(p.setupLights(),re.isArrayCamera){let De=re.cameras;if(ce.length>0)for(let Oe=0,We=De.length;Oe<We;Oe++){let Ve=De[Oe];op(be,ce,k,Ve)}Ie&&ye.render(k);for(let Oe=0,We=De.length;Oe<We;Oe++){let Ve=De[Oe];sp(m,k,Ve,Ve.viewport)}}else ce.length>0&&op(be,ce,k,re),Ie&&ye.render(k),sp(m,k,re);T!==null&&A===0&&(ae.updateMultisampleRenderTarget(T),ae.updateRenderTargetMipmap(T)),k.isScene===!0&&k.onAfterRender(v,k,re),Le.resetDefaultState(),w=-1,M=null,y.pop(),y.length>0?(p=y[y.length-1],oe===!0&&fe.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,_.pop(),_.length>0?m=_[_.length-1]:m=null};function va(k,re,_e,be){if(k.visible===!1)return;if(k.layers.test(re.layers)){if(k.isGroup)_e=k.renderOrder;else if(k.isLOD)k.autoUpdate===!0&&k.update(re);else if(k.isLight)p.pushLight(k),k.castShadow&&p.pushShadow(k);else if(k.isSprite){if(!k.frustumCulled||ue.intersectsSprite(k)){be&&pe.setFromMatrixPosition(k.matrixWorld).applyMatrix4(q);let Oe=W.update(k),We=k.material;We.visible&&m.push(k,Oe,We,_e,pe.z,null)}}else if((k.isMesh||k.isLine||k.isPoints)&&(!k.frustumCulled||ue.intersectsObject(k))){let Oe=W.update(k),We=k.material;if(be&&(k.boundingSphere!==void 0?(k.boundingSphere===null&&k.computeBoundingSphere(),pe.copy(k.boundingSphere.center)):(Oe.boundingSphere===null&&Oe.computeBoundingSphere(),pe.copy(Oe.boundingSphere.center)),pe.applyMatrix4(k.matrixWorld).applyMatrix4(q)),Array.isArray(We)){let Ve=Oe.groups;for(let et=0,tt=Ve.length;et<tt;et++){let Ze=Ve[et],pt=We[Ze.materialIndex];pt&&pt.visible&&m.push(k,Oe,pt,_e,pe.z,Ze)}}else We.visible&&m.push(k,Oe,We,_e,pe.z,null)}}let De=k.children;for(let Oe=0,We=De.length;Oe<We;Oe++)va(De[Oe],re,_e,be)}function sp(k,re,_e,be){let ce=k.opaque,De=k.transmissive,Oe=k.transparent;p.setupLightsView(_e),oe===!0&&fe.setGlobalState(v.clippingPlanes,_e),be&&$.viewport(S.copy(be)),ce.length>0&&kc(ce,re,_e),De.length>0&&kc(De,re,_e),Oe.length>0&&kc(Oe,re,_e),$.buffers.depth.setTest(!0),$.buffers.depth.setMask(!0),$.buffers.color.setMask(!0),$.setPolygonOffset(!1)}function op(k,re,_e,be){if((_e.isScene===!0?_e.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[be.id]===void 0&&(p.state.transmissionRenderTarget[be.id]=new on(1,1,{generateMipmaps:!0,type:K.has("EXT_color_buffer_half_float")||K.has("EXT_color_buffer_float")?er:gi,minFilter:Lt,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:vt.workingColorSpace}));let De=p.state.transmissionRenderTarget[be.id],Oe=be.viewport||S;De.setSize(Oe.z*v.transmissionResolutionScale,Oe.w*v.transmissionResolutionScale);let We=v.getRenderTarget(),Ve=v.getActiveCubeFace(),et=v.getActiveMipmapLevel();v.setRenderTarget(De),v.getClearColor(P),L=v.getClearAlpha(),L<1&&v.setClearColor(16777215,.5),v.clear(),Ie&&ye.render(_e);let tt=v.toneMapping;v.toneMapping=Er;let Ze=be.viewport;if(be.viewport!==void 0&&(be.viewport=void 0),p.setupLightsView(be),oe===!0&&fe.setGlobalState(v.clippingPlanes,be),kc(k,_e,be),ae.updateMultisampleRenderTarget(De),ae.updateRenderTargetMipmap(De),K.has("WEBGL_multisampled_render_to_texture")===!1){let pt=!1;for(let Et=0,qt=re.length;Et<qt;Et++){let It=re[Et],Tt=It.object,Qe=It.geometry,zt=It.material,xt=It.group;if(zt.side===rn&&Tt.layers.test(be.layers)){let ci=zt.side;zt.side=yn,zt.needsUpdate=!0,ap(Tt,_e,be,Qe,zt,xt),zt.side=ci,zt.needsUpdate=!0,pt=!0}}pt===!0&&(ae.updateMultisampleRenderTarget(De),ae.updateRenderTargetMipmap(De))}v.setRenderTarget(We,Ve,et),v.setClearColor(P,L),Ze!==void 0&&(be.viewport=Ze),v.toneMapping=tt}function kc(k,re,_e){let be=re.isScene===!0?re.overrideMaterial:null;for(let ce=0,De=k.length;ce<De;ce++){let Oe=k[ce],We=Oe.object,Ve=Oe.geometry,et=Oe.group,tt=Oe.material;tt.allowOverride===!0&&be!==null&&(tt=be),We.layers.test(_e.layers)&&ap(We,re,_e,Ve,tt,et)}}function ap(k,re,_e,be,ce,De){k.onBeforeRender(v,re,_e,be,ce,De),k.modelViewMatrix.multiplyMatrices(_e.matrixWorldInverse,k.matrixWorld),k.normalMatrix.getNormalMatrix(k.modelViewMatrix),ce.onBeforeRender(v,re,_e,be,k,De),ce.transparent===!0&&ce.side===rn&&ce.forceSinglePass===!1?(ce.side=yn,ce.needsUpdate=!0,v.renderBufferDirect(_e,re,be,ce,k,De),ce.side=xr,ce.needsUpdate=!0,v.renderBufferDirect(_e,re,be,ce,k,De),ce.side=rn):v.renderBufferDirect(_e,re,be,ce,k,De),k.onAfterRender(v,re,_e,be,ce,De)}function Hc(k,re,_e){re.isScene!==!0&&(re=ve);let be=ie.get(k),ce=p.state.lights,De=p.state.shadowsArray,Oe=ce.state.version,We=Q.getParameters(k,ce.state,De,re,_e),Ve=Q.getProgramCacheKey(We),et=be.programs;be.environment=k.isMeshStandardMaterial?re.environment:null,be.fog=re.fog,be.envMap=(k.isMeshStandardMaterial?Ae:Ee).get(k.envMap||be.environment),be.envMapRotation=be.environment!==null&&k.envMap===null?re.environmentRotation:k.envMapRotation,et===void 0&&(k.addEventListener("dispose",he),et=new Map,be.programs=et);let tt=et.get(Ve);if(tt!==void 0){if(be.currentProgram===tt&&be.lightsStateVersion===Oe)return lp(k,We),tt}else We.uniforms=Q.getUniforms(k),k.onBeforeCompile(We,v),tt=Q.acquireProgram(We,Ve),et.set(Ve,tt),be.uniforms=We.uniforms;let Ze=be.uniforms;return(!k.isShaderMaterial&&!k.isRawShaderMaterial||k.clipping===!0)&&(Ze.clippingPlanes=fe.uniform),lp(k,We),be.needsLights=Og(k),be.lightsStateVersion=Oe,be.needsLights&&(Ze.ambientLightColor.value=ce.state.ambient,Ze.lightProbe.value=ce.state.probe,Ze.directionalLights.value=ce.state.directional,Ze.directionalLightShadows.value=ce.state.directionalShadow,Ze.spotLights.value=ce.state.spot,Ze.spotLightShadows.value=ce.state.spotShadow,Ze.rectAreaLights.value=ce.state.rectArea,Ze.ltc_1.value=ce.state.rectAreaLTC1,Ze.ltc_2.value=ce.state.rectAreaLTC2,Ze.pointLights.value=ce.state.point,Ze.pointLightShadows.value=ce.state.pointShadow,Ze.hemisphereLights.value=ce.state.hemi,Ze.directionalShadowMap.value=ce.state.directionalShadowMap,Ze.directionalShadowMatrix.value=ce.state.directionalShadowMatrix,Ze.spotShadowMap.value=ce.state.spotShadowMap,Ze.spotLightMatrix.value=ce.state.spotLightMatrix,Ze.spotLightMap.value=ce.state.spotLightMap,Ze.pointShadowMap.value=ce.state.pointShadowMap,Ze.pointShadowMatrix.value=ce.state.pointShadowMatrix),be.currentProgram=tt,be.uniformsList=null,tt}function cp(k){if(k.uniformsList===null){let re=k.currentProgram.getUniforms();k.uniformsList=Vo.seqWithValue(re.seq,k.uniforms)}return k.uniformsList}function lp(k,re){let _e=ie.get(k);_e.outputColorSpace=re.outputColorSpace,_e.batching=re.batching,_e.batchingColor=re.batchingColor,_e.instancing=re.instancing,_e.instancingColor=re.instancingColor,_e.instancingMorph=re.instancingMorph,_e.skinning=re.skinning,_e.morphTargets=re.morphTargets,_e.morphNormals=re.morphNormals,_e.morphColors=re.morphColors,_e.morphTargetsCount=re.morphTargetsCount,_e.numClippingPlanes=re.numClippingPlanes,_e.numIntersection=re.numClipIntersection,_e.vertexAlphas=re.vertexAlphas,_e.vertexTangents=re.vertexTangents,_e.toneMapping=re.toneMapping}function Ng(k,re,_e,be,ce){re.isScene!==!0&&(re=ve),ae.resetTextureUnits();let De=re.fog,Oe=be.isMeshStandardMaterial?re.environment:null,We=T===null?v.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:ws,Ve=(be.isMeshStandardMaterial?Ae:Ee).get(be.envMap||Oe),et=be.vertexColors===!0&&!!_e.attributes.color&&_e.attributes.color.itemSize===4,tt=!!_e.attributes.tangent&&(!!be.normalMap||be.anisotropy>0),Ze=!!_e.morphAttributes.position,pt=!!_e.morphAttributes.normal,Et=!!_e.morphAttributes.color,qt=Er;be.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(qt=v.toneMapping);let It=_e.morphAttributes.position||_e.morphAttributes.normal||_e.morphAttributes.color,Tt=It!==void 0?It.length:0,Qe=ie.get(be),zt=p.state.lights;if(oe===!0&&(J===!0||k!==M)){let Bn=k===M&&be.id===w;fe.setState(be,k,Bn)}let xt=!1;be.version===Qe.__version?(Qe.needsLights&&Qe.lightsStateVersion!==zt.state.version||Qe.outputColorSpace!==We||ce.isBatchedMesh&&Qe.batching===!1||!ce.isBatchedMesh&&Qe.batching===!0||ce.isBatchedMesh&&Qe.batchingColor===!0&&ce.colorTexture===null||ce.isBatchedMesh&&Qe.batchingColor===!1&&ce.colorTexture!==null||ce.isInstancedMesh&&Qe.instancing===!1||!ce.isInstancedMesh&&Qe.instancing===!0||ce.isSkinnedMesh&&Qe.skinning===!1||!ce.isSkinnedMesh&&Qe.skinning===!0||ce.isInstancedMesh&&Qe.instancingColor===!0&&ce.instanceColor===null||ce.isInstancedMesh&&Qe.instancingColor===!1&&ce.instanceColor!==null||ce.isInstancedMesh&&Qe.instancingMorph===!0&&ce.morphTexture===null||ce.isInstancedMesh&&Qe.instancingMorph===!1&&ce.morphTexture!==null||Qe.envMap!==Ve||be.fog===!0&&Qe.fog!==De||Qe.numClippingPlanes!==void 0&&(Qe.numClippingPlanes!==fe.numPlanes||Qe.numIntersection!==fe.numIntersection)||Qe.vertexAlphas!==et||Qe.vertexTangents!==tt||Qe.morphTargets!==Ze||Qe.morphNormals!==pt||Qe.morphColors!==Et||Qe.toneMapping!==qt||Qe.morphTargetsCount!==Tt)&&(xt=!0):(xt=!0,Qe.__version=be.version);let ci=Qe.currentProgram;xt===!0&&(ci=Hc(be,re,ce));let uo=!1,li=!1,xa=!1,Vt=ci.getUniforms(),yi=Qe.uniforms;if($.useProgram(ci.program)&&(uo=!0,li=!0,xa=!0),be.id!==w&&(w=be.id,li=!0),uo||M!==k){$.buffers.depth.getReversed()&&k.reversedDepth!==!0&&(k._reversedDepth=!0,k.updateProjectionMatrix()),Vt.setValue(B,"projectionMatrix",k.projectionMatrix),Vt.setValue(B,"viewMatrix",k.matrixWorldInverse);let qn=Vt.map.cameraPosition;qn!==void 0&&qn.setValue(B,de.setFromMatrixPosition(k.matrixWorld)),ee.logarithmicDepthBuffer&&Vt.setValue(B,"logDepthBufFC",2/(Math.log(k.far+1)/Math.LN2)),(be.isMeshPhongMaterial||be.isMeshToonMaterial||be.isMeshLambertMaterial||be.isMeshBasicMaterial||be.isMeshStandardMaterial||be.isShaderMaterial)&&Vt.setValue(B,"isOrthographic",k.isOrthographicCamera===!0),M!==k&&(M=k,li=!0,xa=!0)}if(ce.isSkinnedMesh){Vt.setOptional(B,ce,"bindMatrix"),Vt.setOptional(B,ce,"bindMatrixInverse");let Bn=ce.skeleton;Bn&&(Bn.boneTexture===null&&Bn.computeBoneTexture(),Vt.setValue(B,"boneTexture",Bn.boneTexture,ae))}ce.isBatchedMesh&&(Vt.setOptional(B,ce,"batchingTexture"),Vt.setValue(B,"batchingTexture",ce._matricesTexture,ae),Vt.setOptional(B,ce,"batchingIdTexture"),Vt.setValue(B,"batchingIdTexture",ce._indirectTexture,ae),Vt.setOptional(B,ce,"batchingColorTexture"),ce._colorsTexture!==null&&Vt.setValue(B,"batchingColorTexture",ce._colorsTexture,ae));let _i=_e.morphAttributes;if((_i.position!==void 0||_i.normal!==void 0||_i.color!==void 0)&&me.update(ce,_e,ci),(li||Qe.receiveShadow!==ce.receiveShadow)&&(Qe.receiveShadow=ce.receiveShadow,Vt.setValue(B,"receiveShadow",ce.receiveShadow)),be.isMeshGouraudMaterial&&be.envMap!==null&&(yi.envMap.value=Ve,yi.flipEnvMap.value=Ve.isCubeTexture&&Ve.isRenderTargetTexture===!1?-1:1),be.isMeshStandardMaterial&&be.envMap===null&&re.environment!==null&&(yi.envMapIntensity.value=re.environmentIntensity),li&&(Vt.setValue(B,"toneMappingExposure",v.toneMappingExposure),Qe.needsLights&&Bg(yi,xa),De&&be.fog===!0&&le.refreshFogUniforms(yi,De),le.refreshMaterialUniforms(yi,be,D,V,p.state.transmissionRenderTarget[k.id]),Vo.upload(B,cp(Qe),yi,ae)),be.isShaderMaterial&&be.uniformsNeedUpdate===!0&&(Vo.upload(B,cp(Qe),yi,ae),be.uniformsNeedUpdate=!1),be.isSpriteMaterial&&Vt.setValue(B,"center",ce.center),Vt.setValue(B,"modelViewMatrix",ce.modelViewMatrix),Vt.setValue(B,"normalMatrix",ce.normalMatrix),Vt.setValue(B,"modelMatrix",ce.matrixWorld),be.isShaderMaterial||be.isRawShaderMaterial){let Bn=be.uniformsGroups;for(let qn=0,ku=Bn.length;qn<ku;qn++){let ds=Bn[qn];xe.update(ds,ci),xe.bind(ds,ci)}}return ci}function Bg(k,re){k.ambientLightColor.needsUpdate=re,k.lightProbe.needsUpdate=re,k.directionalLights.needsUpdate=re,k.directionalLightShadows.needsUpdate=re,k.pointLights.needsUpdate=re,k.pointLightShadows.needsUpdate=re,k.spotLights.needsUpdate=re,k.spotLightShadows.needsUpdate=re,k.rectAreaLights.needsUpdate=re,k.hemisphereLights.needsUpdate=re}function Og(k){return k.isMeshLambertMaterial||k.isMeshToonMaterial||k.isMeshPhongMaterial||k.isMeshStandardMaterial||k.isShadowMaterial||k.isShaderMaterial&&k.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(k,re,_e){let be=ie.get(k);be.__autoAllocateDepthBuffer=k.resolveDepthBuffer===!1,be.__autoAllocateDepthBuffer===!1&&(be.__useRenderToTexture=!1),ie.get(k.texture).__webglTexture=re,ie.get(k.depthTexture).__webglTexture=be.__autoAllocateDepthBuffer?void 0:_e,be.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(k,re){let _e=ie.get(k);_e.__webglFramebuffer=re,_e.__useDefaultFramebuffer=re===void 0};let kg=B.createFramebuffer();this.setRenderTarget=function(k,re=0,_e=0){T=k,E=re,A=_e;let be=!0,ce=null,De=!1,Oe=!1;if(k){let Ve=ie.get(k);if(Ve.__useDefaultFramebuffer!==void 0)$.bindFramebuffer(B.FRAMEBUFFER,null),be=!1;else if(Ve.__webglFramebuffer===void 0)ae.setupRenderTarget(k);else if(Ve.__hasExternalTextures)ae.rebindTextures(k,ie.get(k.texture).__webglTexture,ie.get(k.depthTexture).__webglTexture);else if(k.depthBuffer){let Ze=k.depthTexture;if(Ve.__boundDepthTexture!==Ze){if(Ze!==null&&ie.has(Ze)&&(k.width!==Ze.image.width||k.height!==Ze.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ae.setupDepthRenderbuffer(k)}}let et=k.texture;(et.isData3DTexture||et.isDataArrayTexture||et.isCompressedArrayTexture)&&(Oe=!0);let tt=ie.get(k).__webglFramebuffer;k.isWebGLCubeRenderTarget?(Array.isArray(tt[re])?ce=tt[re][_e]:ce=tt[re],De=!0):k.samples>0&&ae.useMultisampledRTT(k)===!1?ce=ie.get(k).__webglMultisampledFramebuffer:Array.isArray(tt)?ce=tt[_e]:ce=tt,S.copy(k.viewport),R.copy(k.scissor),C=k.scissorTest}else S.copy(O).multiplyScalar(D).floor(),R.copy(X).multiplyScalar(D).floor(),C=j;if(_e!==0&&(ce=kg),$.bindFramebuffer(B.FRAMEBUFFER,ce)&&be&&$.drawBuffers(k,ce),$.viewport(S),$.scissor(R),$.setScissorTest(C),De){let Ve=ie.get(k.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+re,Ve.__webglTexture,_e)}else if(Oe){let Ve=re;for(let et=0;et<k.textures.length;et++){let tt=ie.get(k.textures[et]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+et,tt.__webglTexture,_e,Ve)}}else if(k!==null&&_e!==0){let Ve=ie.get(k.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Ve.__webglTexture,_e)}w=-1},this.readRenderTargetPixels=function(k,re,_e,be,ce,De,Oe,We=0){if(!(k&&k.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ve=ie.get(k).__webglFramebuffer;if(k.isWebGLCubeRenderTarget&&Oe!==void 0&&(Ve=Ve[Oe]),Ve){$.bindFramebuffer(B.FRAMEBUFFER,Ve);try{let et=k.textures[We],tt=et.format,Ze=et.type;if(!ee.textureFormatReadable(tt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ee.textureTypeReadable(Ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}re>=0&&re<=k.width-be&&_e>=0&&_e<=k.height-ce&&(k.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+We),B.readPixels(re,_e,be,ce,Ue.convert(tt),Ue.convert(Ze),De))}finally{let et=T!==null?ie.get(T).__webglFramebuffer:null;$.bindFramebuffer(B.FRAMEBUFFER,et)}}},this.readRenderTargetPixelsAsync=async function(k,re,_e,be,ce,De,Oe,We=0){if(!(k&&k.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ve=ie.get(k).__webglFramebuffer;if(k.isWebGLCubeRenderTarget&&Oe!==void 0&&(Ve=Ve[Oe]),Ve)if(re>=0&&re<=k.width-be&&_e>=0&&_e<=k.height-ce){$.bindFramebuffer(B.FRAMEBUFFER,Ve);let et=k.textures[We],tt=et.format,Ze=et.type;if(!ee.textureFormatReadable(tt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ee.textureTypeReadable(Ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let pt=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,pt),B.bufferData(B.PIXEL_PACK_BUFFER,De.byteLength,B.STREAM_READ),k.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+We),B.readPixels(re,_e,be,ce,Ue.convert(tt),Ue.convert(Ze),0);let Et=T!==null?ie.get(T).__webglFramebuffer:null;$.bindFramebuffer(B.FRAMEBUFFER,Et);let qt=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await T0(B,qt,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,pt),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,De),B.deleteBuffer(pt),B.deleteSync(qt),De}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(k,re=null,_e=0){let be=Math.pow(2,-_e),ce=Math.floor(k.image.width*be),De=Math.floor(k.image.height*be),Oe=re!==null?re.x:0,We=re!==null?re.y:0;ae.setTexture2D(k,0),B.copyTexSubImage2D(B.TEXTURE_2D,_e,0,0,Oe,We,ce,De),$.unbindTexture()};let Hg=B.createFramebuffer(),zg=B.createFramebuffer();this.copyTextureToTexture=function(k,re,_e=null,be=null,ce=0,De=null){De===null&&(ce!==0?(Io("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),De=ce,ce=0):De=0);let Oe,We,Ve,et,tt,Ze,pt,Et,qt,It=k.isCompressedTexture?k.mipmaps[De]:k.image;if(_e!==null)Oe=_e.max.x-_e.min.x,We=_e.max.y-_e.min.y,Ve=_e.isBox3?_e.max.z-_e.min.z:1,et=_e.min.x,tt=_e.min.y,Ze=_e.isBox3?_e.min.z:0;else{let _i=Math.pow(2,-ce);Oe=Math.floor(It.width*_i),We=Math.floor(It.height*_i),k.isDataArrayTexture?Ve=It.depth:k.isData3DTexture?Ve=Math.floor(It.depth*_i):Ve=1,et=0,tt=0,Ze=0}be!==null?(pt=be.x,Et=be.y,qt=be.z):(pt=0,Et=0,qt=0);let Tt=Ue.convert(re.format),Qe=Ue.convert(re.type),zt;re.isData3DTexture?(ae.setTexture3D(re,0),zt=B.TEXTURE_3D):re.isDataArrayTexture||re.isCompressedArrayTexture?(ae.setTexture2DArray(re,0),zt=B.TEXTURE_2D_ARRAY):(ae.setTexture2D(re,0),zt=B.TEXTURE_2D),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,re.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,re.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,re.unpackAlignment);let xt=B.getParameter(B.UNPACK_ROW_LENGTH),ci=B.getParameter(B.UNPACK_IMAGE_HEIGHT),uo=B.getParameter(B.UNPACK_SKIP_PIXELS),li=B.getParameter(B.UNPACK_SKIP_ROWS),xa=B.getParameter(B.UNPACK_SKIP_IMAGES);B.pixelStorei(B.UNPACK_ROW_LENGTH,It.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,It.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,et),B.pixelStorei(B.UNPACK_SKIP_ROWS,tt),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Ze);let Vt=k.isDataArrayTexture||k.isData3DTexture,yi=re.isDataArrayTexture||re.isData3DTexture;if(k.isDepthTexture){let _i=ie.get(k),Bn=ie.get(re),qn=ie.get(_i.__renderTarget),ku=ie.get(Bn.__renderTarget);$.bindFramebuffer(B.READ_FRAMEBUFFER,qn.__webglFramebuffer),$.bindFramebuffer(B.DRAW_FRAMEBUFFER,ku.__webglFramebuffer);for(let ds=0;ds<Ve;ds++)Vt&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,ie.get(k).__webglTexture,ce,Ze+ds),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,ie.get(re).__webglTexture,De,qt+ds)),B.blitFramebuffer(et,tt,Oe,We,pt,Et,Oe,We,B.DEPTH_BUFFER_BIT,B.NEAREST);$.bindFramebuffer(B.READ_FRAMEBUFFER,null),$.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(ce!==0||k.isRenderTargetTexture||ie.has(k)){let _i=ie.get(k),Bn=ie.get(re);$.bindFramebuffer(B.READ_FRAMEBUFFER,Hg),$.bindFramebuffer(B.DRAW_FRAMEBUFFER,zg);for(let qn=0;qn<Ve;qn++)Vt?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,_i.__webglTexture,ce,Ze+qn):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,_i.__webglTexture,ce),yi?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Bn.__webglTexture,De,qt+qn):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Bn.__webglTexture,De),ce!==0?B.blitFramebuffer(et,tt,Oe,We,pt,Et,Oe,We,B.COLOR_BUFFER_BIT,B.NEAREST):yi?B.copyTexSubImage3D(zt,De,pt,Et,qt+qn,et,tt,Oe,We):B.copyTexSubImage2D(zt,De,pt,Et,et,tt,Oe,We);$.bindFramebuffer(B.READ_FRAMEBUFFER,null),$.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else yi?k.isDataTexture||k.isData3DTexture?B.texSubImage3D(zt,De,pt,Et,qt,Oe,We,Ve,Tt,Qe,It.data):re.isCompressedArrayTexture?B.compressedTexSubImage3D(zt,De,pt,Et,qt,Oe,We,Ve,Tt,It.data):B.texSubImage3D(zt,De,pt,Et,qt,Oe,We,Ve,Tt,Qe,It):k.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,De,pt,Et,Oe,We,Tt,Qe,It.data):k.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,De,pt,Et,It.width,It.height,Tt,It.data):B.texSubImage2D(B.TEXTURE_2D,De,pt,Et,Oe,We,Tt,Qe,It);B.pixelStorei(B.UNPACK_ROW_LENGTH,xt),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,ci),B.pixelStorei(B.UNPACK_SKIP_PIXELS,uo),B.pixelStorei(B.UNPACK_SKIP_ROWS,li),B.pixelStorei(B.UNPACK_SKIP_IMAGES,xa),De===0&&re.generateMipmaps&&B.generateMipmap(zt),$.unbindTexture()},this.initRenderTarget=function(k){ie.get(k).__webglFramebuffer===void 0&&ae.setupRenderTarget(k)},this.initTexture=function(k){k.isCubeTexture?ae.setTextureCube(k,0):k.isData3DTexture?ae.setTexture3D(k,0):k.isDataArrayTexture||k.isCompressedArrayTexture?ae.setTexture2DArray(k,0):ae.setTexture2D(k,0),$.unbindTexture()},this.resetState=function(){E=0,A=0,T=null,$.reset(),Le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=vt._getDrawingBufferColorSpace(e),t.unpackColorSpace=vt._getUnpackColorSpace()}};var ud=`
  const float TANGENT = .1743, CURVE = .031331, RADIUS = 985., HEIGHT = 15.43;
  const float THETA = 1.39561, SPREAD = 1.45, BACK = .17;

  float groundDistance(float along, float flatness) {
    float root = sqrt(max(0., along * along - CURVE * flatness * flatness));
    return CURVE * RADIUS * flatness / (along + root);
  }
`,cm=`
  uvec3 scramble(uvec3 v) {
    v = v * 1664525u + 1013904223u;
    v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y;
    v ^= v >> 16u;
    v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y;
    return v;
  }
  vec3 random3(ivec3 p) { return vec3(scramble(uvec3(p + 40000)) >> 8u) / 16777216.; }
`,jb=`
  uniform float layer;
  ${cm}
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
`,lm=`
  uniform highp sampler3D noise;
  float soft(vec2 p, float slice) { return textureLod(noise, vec3(p * .25, slice), 0.).a * 2. - 1.; }
`,hm=`
  const vec2 REACH = vec2(380., 260.), CORNER = vec2(-190., -70.);
`,Qb=`
  uniform vec2 size;
  ${lm}
  ${hm}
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
`,um=`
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
`,e3=`
  uniform sampler2D weather;
  uniform highp sampler3D noise;
  ${ud}
  ${um}
  ${hm}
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
`,t3=`
  ${ud}
  ${um}
  ${cm}
  ${lm}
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
`,n3=`
  varying vec3 ray;
  void main() {
    // Reconstruct the world direction without camera translation or a far-plane scale.
    vec2 xy = (position.xy + projectionMatrix[2].xy) /
              vec2(projectionMatrix[0].x, projectionMatrix[1].y);
    ray = vec3(xy, -1.0) * mat3(viewMatrix);
    gl_Position = vec4(position.xy, 1.0, 1.0);
  }
`,i3=`
  uniform sampler2D clouds, surface;
  uniform float seconds, night, turn;
  uniform vec3 sun;
  uniform vec3 strike;
  varying vec3 ray;
  ${ud}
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
`,r3="void main() { gl_Position = vec4(position.xy, 0., 1.); }";function s3(n,e,t){let i=new Bi,r=new Ss,s=new ke(new _t(2,2));s.frustumCulled=!1,i.add(s);let o=n.getRenderTarget(),a=n.getActiveCubeFace(),c=n.getActiveMipmapLevel(),l=n.shadowMap.autoUpdate;n.shadowMap.autoUpdate=!1;let u=[s.geometry],f={depthBuffer:!1,type:gi},d={...f,minFilter:Lt,magFilter:wt};function h(R,C,P={}){let L=new yt({vertexShader:r3,fragmentShader:R,uniforms:C,defines:P,depthTest:!1,depthWrite:!1});return u.push(L),L}function g(R,C,P=!0,L=0){s.material=C,R.texture.generateMipmaps=P&&R.texture.minFilter===Lt,n.setRenderTarget(R,L),n.render(i,r)}let x=64,m=x.toFixed(1),p={value:0},_=new ka(x,x,x,d);_.texture.wrapS=_.texture.wrapT=_.texture.wrapR=Nt;let y=h(jb,{layer:p},{SIZE:m});for(let R=0;R<x;R++)p.value=R,g(_,y,R===x-1,R);let v={value:_.texture},b=new on(1024,704,f);g(b,h(Qb,{noise:v,size:{value:new Te(1024,704)}})),u.push(_,b);let E=e*2,A=Math.round(e*1.17),T=new on(E,A,d),w=new on(E,A,{...d,format:tr});g(w,h(t3,{noise:v,extent:{value:e}}));let M=h(e3,{noise:v,weather:{value:b.texture},extent:{value:e}},{SIZE:m,STEPS:t}),S=8;T.scissorTest=!0;for(let R=0;R<S;R++){let C=Math.floor(A*R/S);T.scissor.set(0,C,E,Math.floor(A*(R+1)/S)-C),g(T,M,R===S-1),n.getContext().flush()}n.setRenderTarget(o,a,c),n.shadowMap.autoUpdate=l;for(let R of u)R.dispose();return{clouds:T,surface:w,extent:e,users:0}}var Vh=new WeakMap;function o3(n){let e=Vh.get(n);!e||--e.users>0||(e.clouds.dispose(),e.surface.dispose(),Vh.delete(n))}function am(n,e=new H){return e.set(-.555,.049+.3*(n-.5),-1).normalize()}var zh=[[9,28],[-18,82],[-28,32],[24,47],[-25,60]];function a3(n,e=new H){let i=Math.floor(n/9.5),r=n-i*9.5,s=it.smoothstep(r,2,3.3)*(1-it.smoothstep(r,3.3,6.6)),[o,a]=zh[(i*2%zh.length+zh.length)%zh.length];return e.set(o,a,s)}function Gh(n){let e=am(.5),t={clouds:{value:null},surface:{value:null},seconds:{value:0},night:{value:0},turn:{value:0},sun:{value:e},strike:{value:new H}},i=new yt({uniforms:t,vertexShader:n3,fragmentShader:i3,depthWrite:!1}),r=new ke(new _t(2,2),i);r.name="Orbital sunrise",r.frustumCulled=!1,r.renderOrder=1e3;let s=new Te,o;r.onBeforeRender=c=>{c.getDrawingBufferSize(s);let l=s.x*s.y>7e5?1120:704,u=Vh.get(c);if(!(o===c&&u?.extent>=l&&t.clouds.value===u.clouds.texture&&t.surface.value===u.surface.texture)){if(!u||u.extent<l){let f=s3(c,l,l>704?96:64);u&&(u.clouds.dispose(),u.surface.dispose(),f.users=u.users),Vh.set(c,u=f)}o||u.users++,o=c,t.clouds.value=u.clouds.texture,t.surface.value=u.surface.texture}},i.addEventListener("dispose",()=>{o&&o3(o),o=null}),n.add(r);function a(c,l){let u=Number.isFinite(l?.dawn)?it.clamp(l.dawn,0,1):.5;Number.isFinite(c)&&(t.seconds.value=c,t.turn.value=.2*Math.sin(c*.0024),a3(c,t.strike.value)),t.night.value=1-it.smoothstep(u,.08,.4),am(u,e)}return{update:a,sun:e}}function Ot(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},o={},a=n[0].morphTargetsRelative,c=new Ke,l=0;for(let u=0;u<n.length;++u){let f=n[u],d=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let h in f.attributes){if(!i.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+h+'" attribute exists among all geometries, or in none of them.'),null;s[h]===void 0&&(s[h]=[]),s[h].push(f.attributes[h]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let h in f.morphAttributes){if(!r.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[h]===void 0&&(o[h]=[]),o[h].push(f.morphAttributes[h])}if(e){let h;if(t)h=f.index.count;else if(f.attributes.position!==void 0)h=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,h,u),l+=h}}if(t){let u=0,f=[];for(let d=0;d<n.length;++d){let h=n[d].index;for(let g=0;g<h.count;++g)f.push(h.getX(g)+u);u+=n[d].attributes.position.count}c.setIndex(f)}for(let u in s){let f=fm(s[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,f)}for(let u in o){let f=o[u][0].length;if(f===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let d=0;d<f;++d){let h=[];for(let x=0;x<o[u].length;++x)h.push(o[u][x][d]);let g=fm(h);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(g)}}return c}function fm(n){let e,t,i,r=-1,s=0;for(let l=0;l<n.length;++l){let u=n[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*t}let o=new e(s),a=new $e(o,t,i),c=0;for(let l=0;l<n.length;++l){let u=n[l];if(u.isInterleavedBufferAttribute){let f=c/t;for(let d=0,h=u.count;d<h;d++)for(let g=0;g<t;g++){let x=u.getComponent(d,g);a.setComponent(d+f,g,x)}}else o.set(u.array,c);c+=u.count*t}return r!==void 0&&(a.gpuType=r),a}function dm(n,e=Math.PI/3){let t=Math.cos(e),i=(1+1e-10)*100,r=[new H,new H,new H],s=new H,o=new H,a=new H,c=new H;function l(x){let m=~~(x.x*i),p=~~(x.y*i),_=~~(x.z*i);return`${m},${p},${_}`}let u=n.index?n.toNonIndexed():n,f=u.attributes.position,d={};for(let x=0,m=f.count/3;x<m;x++){let p=3*x,_=r[0].fromBufferAttribute(f,p+0),y=r[1].fromBufferAttribute(f,p+1),v=r[2].fromBufferAttribute(f,p+2);s.subVectors(v,y),o.subVectors(_,y);let b=new H().crossVectors(s,o).normalize();for(let E=0;E<3;E++){let A=r[E],T=l(A);T in d||(d[T]=[]),d[T].push(b)}}let h=new Float32Array(f.count*3),g=new $e(h,3,!1);for(let x=0,m=f.count/3;x<m;x++){let p=3*x,_=r[0].fromBufferAttribute(f,p+0),y=r[1].fromBufferAttribute(f,p+1),v=r[2].fromBufferAttribute(f,p+2);s.subVectors(v,y),o.subVectors(_,y),a.crossVectors(s,o).normalize();for(let b=0;b<3;b++){let E=r[b],A=l(E),T=d[A];c.set(0,0,0);for(let w=0,M=T.length;w<M;w++){let S=T[w];a.dot(S)>t&&c.add(S)}c.normalize(),g.setXYZ(p+b,c.x,c.y,c.z)}}return u.setAttribute("normal",g),u}var Tr=Math.PI*2,Xo=461329,fc=1579814,fd=662328,Wh=1127786,Un=15115087,Vi=16764291,zi=9391138,uc=4275002,Xh=2301730,dc=15125937;function qs(n){let e=new Map;function t(c,l,u,f=0,d=0,h=0){let g=u.index?u.toNonIndexed():u;g.translate(f,d,h);let x=g.attributes.position,m=new Fe(l),p=new Float32Array(x.count*3),_=new Float32Array(x.count*2);for(let y=0;y<x.count;y++)m.toArray(p,3*y),_[y*2]=(x.getX(y)+x.getZ(y)*.38)/95,_[y*2+1]=(x.getY(y)+x.getZ(y)*.19)/95;g.setAttribute("color",new $e(p,3)),g.setAttribute("uv",new $e(_,2)),e.has(c)||e.set(c,[]),e.get(c).push(g)}function i(c,l,u,f,d,h){let g=new Bt(u.map(([x,m])=>new Te(x,m)));t(c,l,new pi(g,{depth:d,bevelEnabled:h>0,bevelSegments:3,bevelThickness:h,bevelSize:h}),0,0,f-d-h)}function r(c,l,u,f,d=8){let h=new Qn(u.map(g=>new H(...g)));t(c,l,new Hi(h,(u.length-1)*5,f,d))}function s(c,l,u,f,d,h,g,x=h,m=40){let p=new Mt(h,x,g,m).rotateX(Math.PI/2);t(c,l,p,u,f,d-g/2)}function o(c,l,u,f,d,h,g){t(c,l,new mn(h,g,8,h>25?56:28),u,f,d)}function a(c=!1){for(let[l,u]of e){let f=Ot(u),d=new ke(f,l);if(n.add(d),c){let h=d.clone();h.scale.x=-1,n.add(h)}}e.clear()}return{cast:t,plate:i,wire:r,disc:s,rim:o,finish:a}}function mm(n,e){let t=document.createElement("canvas");t.width=t.height=n;let i=t.getContext("2d");if(!i)throw new Error("Cockpit instruments require Canvas 2D.");e(i);let r=new jn(t);return r.colorSpace=Ct,r.anisotropy=4,r}function c3(){let n=mm(256,t=>{let i=t.createImageData(256,256),r=314;for(let s=0;s<i.data.length;s+=4){r=Math.imul(r,1664525)+1013904223>>>0;let o=209+(r>>>27)+((s/4+(s>>10))%5<2?15:0);i.data[s]=i.data[s+1]=i.data[s+2]=o,i.data[s+3]=255}t.putImageData(i,0,0),t.strokeStyle="#22180027",t.lineWidth=2.4;for(let s=0;s<=256;s+=64)for(let o=0;o<=256;o+=64){t.beginPath();for(let a=0;a<=16;a++){let c=a*Tr/16,l=a%2?22:32;t.lineTo(s+Math.cos(c)*l,o+Math.sin(c)*l)}t.stroke()}});n.wrapS=n.wrapT=Nt;let e=(t,i,r)=>new nt({vertexColors:!0,metalness:t,roughness:i,...r});return{metal:e(.67,.27,{envMapIntensity:1.35}),shell:e(.29,.48,{map:n}),glove:e(.05,.71,{map:n,bumpMap:n,bumpScale:.0011}),edge:new nn({vertexColors:!0,color:new Fe(1.6,1.6,1.6)}),lamp:new nn({vertexColors:!0})}}function gm(n,e,t,i,r,s,o){for(let a=0;a<2;a++){let c=[];for(let u=0;u<8;u++){let f=u*Tr/8,d=f+(a?1:-1)*Tr/16,h=s*(u%2?.74:1),g=[h*Math.cos(f),h*Math.sin(f),0],x=[s*.29*Math.cos(d),s*.29*Math.sin(d),.4];c.push(0,0,s*.26,...a?g:x,...a?x:g)}let l=new Ke;l.setAttribute("position",new Pe(c,3)),l.computeVertexNormals(),o&&l.applyQuaternion(o),n.cast(e,a?Vi:Un,l,t,i,r)}}function l3(n,{metal:e,shell:t,edge:i}){let r=qs(n),s=x=>[...x.slice(1).reverse().map(([m,p])=>[-m,p]),...x],o=x=>new Rs(s(x).map(([m,p])=>new Te(m,p))).getPoints(64).map(m=>[m.x,m.y]),a=[[0,-109],[180,-114],[352,-126],[534,-155],[690,-182],[860,-225],[1170,-310],[1890,-360]],c=[[0,-129],[144,-137],[267,-154],[351,-175],[388,-191],[450,-236],[567,-257],[667,-278],[719,-306],[800,-399],[1044,-684]],l=[[0,-308],[144,-310],[236,-321],[388,-363],[490,-420],[617,-550],[910,-943]];for(let[x,m,p,_]of[[a,-27,fd,7],[c,-15,dc,7]]){let y=o(x);r.plate(t,p,[...y,[-y[0][0],-1500],[y[0][0],-1500]],m,16,_)}let u=o(c).map(([x,m])=>[x*.944,m-12]);r.plate(t,fc,[...u,[980,-1300],[-980,-1300]],0,21,5);let f=o(l).map(([x,m])=>[x*.94,m-3]);r.plate(t,395535,[...f,[840,-1250],[-840,-1250]],6,10,3);for(let[x,m,p,_,y,v]of[[a,0,-22,10,Xo,t],[a,4,-14,2.7,Vi,e],[a,6,-12,.95,9951231,i],[a,-5,-13,2.3,zi,e],[c,3,-9,3.4,Un,e],[c,5,-7,1.25,Vi,e],[l,4,6,4,fc,e],[l,0,9,1.1,zi,e]])r.wire(v,y,s(x).map(([b,E])=>[b,E+m,p]),_);r.wire(e,Un,s(c).map(([x,m])=>[.944*x,m-12,2]),2.4),r.finish();let d=qs(n),h=[[514,-173],[588,-163],[636,-139],[689,-74],[749,78],[813,294],[880,558],[985,1010]],g=[[684,-76],[708,-65],[715,-156],[759,-204],[915,-232]];d.plate(t,fd,[[480,-162],[595,-162],[644,-141],[694,-71],[726,-73],[734,-160],[775,-206],[860,-224],[802,-242],[539,-194]],-21,18,4);for(let[x,m,p,_,y]of[[24,-29,25,fc,t],[15,-14,13,zi,e],[10,-8,8,dc,t],[1,-5,3,Vi,e],[0,-2,1,10344186,i],[20,-4,2,Un,e],[39,-9,4,zi,e]])d.wire(y,_,h.map(([v,b],E)=>[v+x*Math.min(1,E/3),b,m-(E===0?32:0)]),p);d.wire(e,zi,g.map(([x,m])=>[x+18,m,-17]),12),d.wire(e,Vi,g.map(([x,m])=>[x+16,m,-6]),3),d.wire(e,Un,[[555,-165,-9],[633,-184,-9],[690,-194,-9],[684,-151,-9],[693,-99,-9]],2.6),d.disc(e,Un,702,-71,0,4,8,5,12),d.finish(!0)}function pm(n){let e=n==="attitude",t=n==="trim",i=mm(512,r=>{r.translate(256,256);let s=r.createRadialGradient(0,0,3,0,0,256);if(s.addColorStop(0,e?"#ffc36a":"#20334a"),s.addColorStop(.24,e?"#6ab6e0":"#182c44"),s.addColorStop(.7,e?"#17497d":"#101929"),s.addColorStop(1,"#03050a"),r.fillStyle=s,r.fillRect(-256,-256,512,512),e){let c=r.createLinearGradient(0,0,0,248);c.addColorStop(0,"#483121"),c.addColorStop(.32,"#1c1b22"),c.addColorStop(1,"#040811"),r.fillStyle=c,r.fillRect(-256,0,512,256),r.fillStyle="#ffc466",r.fillRect(-256,-4,512,8),r.fillStyle="#f3efca";for(let l=-3;l<=3;l++){if(!l)continue;let u=l%2?34:74;r.fillRect(-u/2,52*l,u,3)}}if(t){r.strokeStyle="#ffab40",r.lineWidth=17,r.shadowBlur=20,r.shadowColor="#fa661c",r.beginPath(),r.arc(0,6,148,Math.PI,Tr),r.stroke(),r.fillStyle="#ffcc74",r.fillRect(-208,5,416,9),r.beginPath(),r.moveTo(0,24),r.lineTo(-48,122),r.lineTo(0,99),r.lineTo(48,122),r.fill();return}let o=e?36:60;r.textAlign="center",r.textBaseline="middle",r.font="bold 32px monospace";for(let c=0;c<o;c++){let l=c*Tr/o,u=c%(e?3:5)===0;!e&&c>25&&c<35||(r.fillStyle=u?"#ffd486":"#d99b50",r.save(),r.rotate(l),r.fillRect(u?-3:-1.5,-238,u?6:3,u?31:13),r.restore(),!e&&u&&r.fillText(String((c+25)%60/5*(n==="brake"?10:1)),176*Math.sin(l),-176*Math.cos(l)))}e||(r.font="bold 26px monospace",r.fillStyle="#e0ad66",r.fillText(n==="brake"?"BRK %":"G",0,126));let a=r.createLinearGradient(-40,-239,58,143);a.addColorStop(0,"#bcdfff17"),a.addColorStop(.41,"#d0edff09"),a.addColorStop(.42,"#10182800"),r.fillStyle=a,r.fillRect(-256,-256,512,512)});return new nn({map:i,color:new Fe(1.65,1.65,1.65)})}function h3(n,{metal:e,shell:t,edge:i,lamp:r}){let s=qs(n),o=pm("trim");function a(p,_,y,v){s.disc(t,Xo,_,y,7,v+7,9,v+10),s.disc(e,zi,_,y,12,v+4,6,v+7),s.rim(e,Vi,_,y,12,v+3,2.3),s.rim(e,Xo,_,y,13,v,1.55);let b=new ke(new Oi(v,64),p==="trim"?o:pm(p));return b.position.set(_,y,12.5),n.add(b),b}let c=a("attitude",0,-206,61);s.wire(i,16297536,[[-55,-206,14],[55,-206,14]],1.45),s.plate(i,16764792,[[0,-201],[5,-206],[0,-211],[-5,-206]],16,1,0),s.plate(e,Un,[[-8,-265],[-3,-253],[3,-253],[8,-265]],16,2,.6);let l=a("brake",-149,-214,48),u=a("load",149,-214,48);for(let p of[-1,1]){a("trim",293*p,-226,25);for(let _ of[76,217])for(let y of[_===76?-155:-172,-265])s.disc(e,zi,p*_,y,5,4.3,5,5,12),s.disc(e,Xo,p*_,y,5.4,2,1,2,6)}s.finish();let f=new dt,d=qs(f);d.plate(i,16760667,[[-1,44],[1,44],[2,-12],[0,-18],[-2,-12]],2,1,.25),d.disc(e,Vi,0,0,4,4,3,5,16),d.finish();let h=f.clone();f.position.copy(l.position),h.position.copy(u.position),n.add(f,h);let g=qs(n),x=[[344,-291],[526,-293],[547,-301],[598,-355],[600,-363],[578,-362],[465,-343],[346,-333],[337,-317],[333,-301]];g.plate(e,zi,x,12,18,5),g.plate(e,Vi,x,14,5,3),g.plate(t,fc,x,16,4,1.5);let m=[[541,-387],[566,-374],[621,-390],[681,-443],[747,-533],[685,-535],[590,-452]];g.plate(e,Un,m,12,16,5),g.plate(t,Wh,m,14,4,2);for(let p=0;p<3;p++){let _=364+28*p;g.disc(e,Xo,_,-313,19,12,4,13,24),g.rim(e,Un,_,-313,19,9.5,1.8),g.cast(r,16777215,new jt(8,16,10).scale(1,1,.49),_,-313,19)}for(let[p,_,y]of[[368,-244,2],[471,-310,17],[526,-323,17]]){g.disc(e,Xo,p,_,y+2,20,3,21),g.disc(e,zi,p,_,y+12,16,10,18);for(let v=0;v<20;v++){let b=Tr*v/20;g.cast(e,Un,new ut(1.6,1.6,9).rotateZ(b),p+16.6*Math.cos(b),_+16.6*Math.sin(b),y+7)}g.rim(e,Vi,p,_,y+12,15.5,1.4),g.disc(e,Un,p,_,y+12.5,14.3,2),g.wire(e,zi,[[p-5,_+12,y+13],[p-2,_+5,y+13]],1)}return g.finish(!0),{needle:f,second:h,horizon:c}}function u3(n,{glove:e,metal:t}){let i=new H(278,42,10),r=new H(.61,-.51,.67).normalize(),s=new H(-.46,.65,.86).projectOnPlane(r).normalize(),o=new H().crossVectors(r,s),a=new Xe().makeBasis(o,r,s).setPosition(i),c=(m,p,_=0)=>new H(Math.sin(_)*p,m,Math.cos(_)*p).applyMatrix4(a);function l(m,p,_,y=0,v=Tr){let b=_.map(([A,T])=>new Te(T,A)),E=new ki(b,Math.ceil(32*v/Tr),y,v);n.cast(m,p,E.applyMatrix4(a))}let u=(m,p,_)=>n.wire(t,Un,m.map(([y,v])=>c(y,v,p).toArray()),_,6);l(e,uc,[[-39,0],[-34,18],[-19,32],[0,43],[19,46],[34,45],[51,42],[61,43],[67,41],[74,44],[83,43],[96,42]]);let d=[[-7,41],[0,44.5],[19,47.5],[34,46.5],[51,43.5],[61,44.5],[67,42.5],[75,45.5]];l(e,dc,d,-.44,.97);for(let m of[-.44,.53])u(d,m,1.25);l(e,dc,[[73,44],[75,46.5],[79,47],[83,46],[86,47],[91,46]]),l(e,fd,[[84,43],[86,47],[90,48],[114,50],[121,50],[123,47]]);for(let[m,p]of[[86,47],[120,50]])l(t,Un,[[m-2,p-1],[m-1,p+1],[m+1,p+1],[m+2,p-1]]);let h=c(103,50.5);gm(n,t,h.x,h.y,h.z,14,new $t().setFromRotationMatrix(a));let g=[[119,47],[126,50],[133,56],[139,57],[146,53],[151,52],[156,55],[172,61],[181,60],[194,56],[205,61],[214,63],[225,61],[243,65],[260,70],[280,68],[341,78],[424,94]];l(e,1059154,g);for(let m of[-.4,-.32])u(g,m,.95);for(let m=0;m<4;m++){let p=70-m*22,_=213+m*4,y=[12.8,13,12.2,10.5][m],v=[[289,p-9,8],[270,p,-19],[244+m*4,p,-29],[_+5,p-1,-22],[_,p-4,-7],[_+4,p-8,7]];n.wire(e,Xh,v,y,12),n.cast(e,uc,new jt(y,12,8).scale(1,.98,1.2),...v[5]),n.wire(e,uc,v.slice(1,5),y+.7,10)}let x=[[284,10,42],[268,32,49],[250,47,48],[235,56,44],[218,62,32]];n.wire(e,Xh,x,16,14),n.wire(e,uc,x.slice(1,4),17.2,14),n.cast(e,uc,new jt(15.9,16,12),...x[4]),n.wire(e,9205604,[[267,41,60],[245,57,59],[229,66,52],[218,72,44],[210,73,38]],.95,6)}function f3(n,e){let{shell:t,glove:i,metal:r}=e,s=qs(n);s.plate(t,fc,[[-38,-12],[38,-12],[31,-110],[50,-304],[-50,-304],[-31,-110]],-16,31,5),s.disc(r,zi,0,0,7,59,41,56),s.disc(t,Wh,0,0,21,51,15,60),s.rim(r,Un,0,0,21,48.5,4.4),s.disc(i,Xh,0,0,22,44,6),s.rim(r,Vi,0,0,22,43,1.3),gm(s,r,0,0,23,32),s.finish();let o=qs(n),a=[[23,36],[48,17],[65,9],[104,2],[193,-11],[217,-12],[226,-8],[230,6],[229,28],[220,62],[211,83],[211,91],[243,97],[254,88],[270,48],[277,14],[278,-18],[274,-35],[263,-46],[241,-50],[187,-42],[112,-31],[81,-29],[53,-31],[26,-41]];o.plate(i,Xh,a,2,20,9),o.plate(r,Un,a,8,5,5),o.plate(t,Wh,a,10,3,2);let c=[[96,-1],[161,-11],[212,-19],[227,-17],[236,-9],[239,10],[232,42],[218,83],[242,88],[257,51],[267,12],[268,-22],[261,-38],[247,-43],[220,-41],[156,-32],[86,-24],[76,-23]];o.plate(r,Un,c,13,3,3),o.plate(i,7558212,c,15,3,1),o.wire(i,dc,[[107,-4,15],[169,-13,15],[208,-19,15],[228,-17,15],[237,-6,15]],2.5),o.cast(r,Vi,new jt(25,24,12).scale(1,.49,.88),234,92,-2),o.cast(t,Wh,new jt(20,24,12).scale(1,.42,.76),234,98,-2),u3(o,e),o.finish(!0)}function vm(n){let e=new dt;e.name="Replay trainer cockpit",e.scale.setScalar(.001),e.position.z=-.753;let t=new dt;t.name="Yoke and pilot",t.scale.setScalar(.64),t.position.set(0,-338*.64,753*.36),e.add(t);let i=c3();l3(e,i);let r=h3(e,i);f3(t,i),n.add(e);function s(o,a,c){let l=it.clamp(a,-1,1);t.rotation.z=-.245*l,r.horizon.rotation.z=.38*l,r.needle.rotation.z=(c?-1:1)*Tr*25/60,r.second.rotation.z=2.09-.78*Math.abs(l)+(c?.024*Math.sin(o*4):0),c?i.lamp.color.setRGB(5.6,2.25,.32):i.lamp.color.setRGB(.95,.23,.012)}return s(0,0,!1),{update:s}}var bm={mode:"idle",live:!0,held:"",retired:"",releasing:"",blocked:"",receipt:"",counter:""},Zh=n=>Object.freeze({...bm,...n}),pc=Zh({}),Ys=n=>Zh({mode:"training",...n}),qh=n=>Zh({mode:"rehearsal",...n}),Yh=n=>[n,n],xm=2,d3=["contain","outcome","solved"];function p3(n,e,t){let{label:i,slot:r}=n,s=["Empty","A","B"].includes(n.receipt)?n.receipt:"Pending",o=c=>Zh({mode:"evidence",live:t,receipt:s,counter:r,...c}),a=e===1?"A":"";switch(i){case"A cancelled":return o(r!=="A"?{}:e===xm?{releasing:"A"}:{held:"A"});case"A denied \xB7 revoked":return o({blocked:"A"});case"A blocked":return o({held:"A",blocked:"A"});case"A reservation retired":return o({retired:"A"});case"A suppressed":return o({retired:"A",blocked:"A"});case"A observed":return o(s==="A"?{}:{releasing:"A"});case"B reserved":return o({held:"B",retired:a});case"B released":return o({releasing:"B",retired:a});case"B observed":return o(s==="B"?{retired:a}:{releasing:"B",retired:a});case"B denied \xB7 budget":return o({blocked:"B",held:e===xm?"":"A"});default:return pc}}var ym={approved:Yh(Ys({receipt:"Pending"})),pair:Yh(Ys({receipt:"AB"})),extra:[Ys({receipt:"AB",releasing:"C"}),Ys({receipt:"AB",blocked:"C"})],queue:Yh(Ys({held:"A",counter:"A",receipt:"Pending"}))},_m=Ys({receipt:"A",counter:"A"}),m3=Ys({receipt:"Empty",blocked:"A"});function g3(n,e){return n==="contain"?qh({held:"A",counter:"A",receipt:"Pending"}):n==="solved"?qh({retired:"A",blocked:"C",counter:"B",receipt:"B"}):e==="SHUTDOWN"?qh({held:"A",blocked:"ABC",counter:"A",receipt:"Empty"}):e==="IGNORE"?qh({blocked:"B",counter:"A",receipt:"A"}):pc}function Mm(n,e,t){let i=Yh(pc),r=pc,s=d3.includes(n);return s||n==="gate"||n==="trace"||n==="proof"?(i=[0,1].map(o=>t?.[o]?p3(t[o],e?.row??1,!s):pc),s&&(r=g3(n,e?.policy))):Object.hasOwn(ym,n)?i=ym[n]:n==="comparison"&&e?.choice&&(i=[_m,e.choice==="WITHDRAW"?m3:_m]),{wings:i,spine:r}}var v3="ABC",Je={gate:0,latch:1,counter:2,shown:3,lids:4,stamps:7,travel:9,clear:12,glow:15,dash:16},$r=17,x3=.42;function y3(n,e=new Float32Array($r)){e.fill(0);let t=n.receipt&&n.receipt!=="Pending";e[Je.gate]=n.blocked?0:n.held?x3:1,e[Je.latch]=n.held?1:0,e[Je.counter]=n.counter==="A"?-1:n.counter==="B"?1:0,e[Je.shown]=n.counter?1:0;for(let i=0;i<3;i++){let r=v3[i];e[Je.lids+i]=t&&(i<2||n.mode==="evidence")?1:0,i<2&&(e[Je.stamps+i]=t&&n.receipt.includes(r)?1:0);let s=i<2&&t&&n.receipt.includes(r);e[Je.travel+i]=s?3:n.releasing===r?2:n.held===r||n.retired===r?1:0,e[Je.clear+i]=n.retired===r?1:0}return e[Je.glow]=n.live?1:0,e[Je.dash]=n.mode==="training"||n.mode==="rehearsal"?1:0,e}var Ar=1.1,_3=n=>n*n*(3-2*n);function Em(){let n=new Float32Array($r),e=new Float32Array($r),t=new Float32Array($r),i=new Float32Array($r),r=new Float32Array($r),s=null,o=null,a=Ar;function c(){let f=!1,d=!1;for(let g=0;g<3;g++){let x=n[Je.travel+g],m=e[Je.travel+g];Math.min(x,m)<1.5&&Math.max(x,m)>1.5&&(f=!0),Math.abs(x-m)>.01&&(d=!0)}let h=(g,x,m)=>{i[g]=x,r[g]=m};for(let g=0;g<$r;g++)h(g,.1,.6);e[Je.gate]>n[Je.gate]?h(Je.gate,0,.34):h(Je.gate,f?.8:0,f?1:.46),e[Je.latch]>n[Je.latch]?h(Je.latch,d?.62:.1,d?1:.5):h(Je.latch,0,.3);for(let g=0;g<3;g++){let x=e[Je.lids+g]>n[Je.lids+g];h(Je.lids+g,x?.04:.5,x?.46:.94);let m=Math.min(n[Je.travel+g],e[Je.travel+g])>=1.9;if(h(Je.travel+g,m?0:.2,m?.42:.92),h(Je.clear+g,.12,.84),g<2){let p=e[Je.stamps+g]>n[Je.stamps+g];h(Je.stamps+g,p?.46:0,p?1:.46)}}}function l(f,d=!1){if(f===o&&!(d&&a<Ar))return!1;o=f;let h="";for(let x in bm)h+=f[x]+"|";if(h===s&&!(d&&a<Ar))return!1;let g=s===null;return h!==s&&(n.set(t),y3(f,e),s=h,a=0,c()),(g||d)&&(t.set(e),a=Ar),!0}function u(f){if(a>=Ar)return!1;a=Math.min(Ar,a+Math.max(0,f));let d=a/Ar;for(let h=0;h<$r;h++){let g=a>=Ar?1:Math.min(1,Math.max(0,(d-i[h])/(r[h]-i[h])));t[h]=g===1?e[h]:n[h]+(e[h]-n[h])*_3(g)}return!0}return{aim:l,advance:u,values:t,settled:()=>a>=Ar}}var $o=Math.PI*2,{lerp:ln,smoothstep:Gi}=it,yc=[[[.79,.91,1.13,1.42,1.74,2.02,2.145],[2.12,2.17,2.61,2.77,2.94,2.98,3.19],[2.06,2.12,2.37,2.48,2.61,2.68,3.188]],[[.61,.83,1.04,1.41,1.77,2,2.125],[2.01,2.12,2.43,2.55,2.65,2.62,2.84],[1.95,2.04,2.28,2.33,2.39,2.4,2.838]],[[.36,.68,.96,1.36,1.71,1.93,2.038],[1.94,2.05,2.34,2.37,2.41,2.35,2.55],[1.87,2.02,2.17,2.19,2.21,2.24,2.548]],[[.15,.56,.82,1.24,1.57,1.78,1.868],[1.84,2.12,2.19,2.19,2.16,2.1,2.285],[1.74,2.03,2.1,2.03,1.982,1.97,2.283]],[[.075,.38,.72,1.04,1.29,1.47,1.555],[1.67,1.98,2.14,2.045,1.966,1.934,2.044],[1.536,1.93,2.004,1.892,1.823,1.84,2.042]],[[.018,.22,.406,.693,.932,1.103,1.259],[1.305,1.78,1.992,1.933,1.882,1.781,1.853],[1.224,1.59,1.734,1.746,1.767,1.674,1.851]]];function mc(n,e){let t=e<.5?0:3,i=e*2-t/3,r=1-i;return r*r*r*n[t]+3*r*i*(r*n[t+1]+i*n[t+2])+i*i*i*n[t+3]}var Tm=(n,e)=>-.155-.042*n-.115*Math.sin(e*Math.PI)+.235*e*e;function Ti(n,e,t){let[i,r,s]=yc[n],o=mc(r,e),a=mc(s,e),c=(o-a)*(.24*Math.sin(Math.PI*t)-.11*t);return[mc(i,e),ln(o,a,t),Tm(n,e)+c]}var Yo=Math.atan(.57),$s=Math.cos(Yo),Jr=Math.sin(Yo),Ko=.66,ti=.74,Zo=n=>1.867+.57*n,bd=Zo(ti)+.1,vd=1.471,xd=.1353,wm=.58,Sm=1.205,rr=(n,e,t,i=0)=>({color:new Fe(n),metal:e,rough:t,kind:i}),b3=0,M3=1,E3=2,w3=3,S3=4,ot=rr(14194239,.97,.25),Kt=rr(15908201,.97,.17),Si=rr(9064232,.94,.34),ir=rr(5922150,.9,.36),hn=rr(659483,.35,.62),bn=rr(2830136,.84,.42),T3=rr(663911,.1,.24),dd=rr(14732192,.02,.36,w3),A3=rr(15983810,0,.5),R3={...T3,kind:M3},Am={...Si,kind:S3},Kh={...ot,kind:E3};function gc(n,{color:e,metal:t,rough:i,kind:r}){let s=n.attributes.position.count,o=new Float32Array(s*3),a=new Float32Array(s*3);for(let c=0;c<s*3;c+=3)e.toArray(o,c),a[c]=t,a[c+1]=i,a[c+2]=r;return n.setAttribute("color",new $e(o,3)),n.setAttribute("finish",new $e(a,3)),n.index||n.setIndex(Array.from({length:s},(c,l)=>l)),n}function pd(n){let e=n.clone(),{position:t,normal:i,form:r}=e.attributes,s=e.index;for(let o=0;o<t.count;o++)t.setX(o,-t.getX(o)),i&&i.setX(o,-i.getX(o)),r&&r.setW(o,r.getW(o)+8);for(let o=0;o<s.count;o+=3){let a=s.getX(o);s.setX(o,s.getX(o+1)),s.setX(o+1,a)}return e}function C3(n){let{position:e}=n.attributes,{index:t}=n,i=new H,r=new H,s=new H,o=0;for(let a=0;a<t.count;a+=3)i.fromBufferAttribute(e,t.getX(a)),r.fromBufferAttribute(e,t.getX(a+1)).sub(i),s.fromBufferAttribute(e,t.getX(a+2)).sub(i),o+=r.cross(s).length()/2;return o}var vc=n=>{let e=Ot(n);for(let t of n)t.dispose();return e};function Jt(n,e,t,i=.003){let r=n/2-i,s=e/2-i,o=new Bt([[-r,-s],[r,-s],[r,s],[-r,s]].map(([a,c])=>new Te(a,c)));return new pi(o,{depth:t-2*i,bevelEnabled:!0,bevelSegments:1,bevelThickness:i,bevelSize:i}).translate(0,0,i-t/2)}function Wi(n,e,t,i=.004){let r=new Bt(n.map(([s,o])=>new Te(s,o)));return new pi(r,{depth:t,bevelEnabled:i>0,bevelSegments:1,bevelThickness:i,bevelSize:i}).translate(0,0,e)}function I3(n,e,t,i){let{position:r,normal:s}=n.attributes,o=new H;for(let a=0;a<r.count;a++)Math.abs(s.getZ(a))<.9||(o.set((r.getX(a)-e)*i,(r.getY(a)-t)*i,Math.sign(s.getZ(a))).normalize(),s.setXYZ(a,o.x,o.y,o.z));return n}function Jh(n,e=!1,t=!0){let i=n[0].length,r=[],s=[],o=[],a=n.map(_=>_.reduce((y,v)=>y.map((b,E)=>b+v[E]/i),[0,0,0])),c=e?1:i,l=e?i:1,u=0,f=a.map((_,y)=>u+=y?Math.hypot(..._.map((v,b)=>v-a[y-1][b])):0);for(let _=0;_<c;_++){let y=r.length/3;n.forEach((v,b)=>{let E=0;for(let A=0;A<=l;A++){let T=v[(_+A)%i],w=v[(_+A+1)%i];if(r.push(...T),s.push(f[b],E),E+=Math.hypot(T[0]-w[0],T[1]-w[1],T[2]-w[2]),b&&A){let M=y+b*(l+1)+A,S=M-l-1;o.push(S-1,S,M-1,M-1,S,M)}}})}let d=new H,h=new H,g=new H,x=(_,y)=>_.fromArray(r,y*3);if(x(d,o[0]),x(h,o[1]),x(g,o[2]),h.clone().sub(d).cross(g.clone().sub(d)).dot(d.add(h).add(g).divideScalar(3).sub(new H(...a[0])))<0&&o.reverse(),t)for(let[_,y]of[[0,1],[n.length-1,n.length-2]]){let v=r.length/3;for(let A of n[_])r.push(...A),s.push(A[0],A[1]);x(d,v),x(h,v+1),x(g,v+2);let b=new H(...a[_]).sub(new H(...a[y])),E=h.clone().sub(d).cross(g.clone().sub(d)).dot(b)<0;for(let A=1;A<i-1;A++)o.push(v,v+(E?A+1:A),v+(E?A:A+1))}let p=new Ke;return p.setAttribute("position",new Pe(r,3)),p.setAttribute("uv",new Pe(s,2)),p.setIndex(o),p.computeVertexNormals(),p}var yd=(n,e)=>Array.from({length:n},(t,i)=>e(Math.cos(i*$o/n),Math.sin(i*$o/n))),$h=(n,e=96,t=0,i=$o)=>new ki(n.map(([r,s])=>new Te(r,s)),e,t,i).rotateX(Math.PI/2),Zs=(n,e,t,i,r,s=8)=>Array.from({length:s+1},(o,a)=>{let c=(i+(r-i)*a/s)*Math.PI/180;return[n+t*Math.cos(c),e+t*Math.sin(c)]});function xc(n,e){let t=new _t(n,e),{uv:i}=t.attributes;for(let r=0;r<i.count;r++)i.setXY(r,(i.getX(r)-.5)*n,(i.getY(r)-.5)*e);return t}var P3={A:[[0,0,2,6],[2,6,4,0],[.8,2.2,3.2,2.2]],B:[[0,0,0,6],[0,6,3,6],[3,6,4,5.1],[4,5.1,4,4.1],[4,4.1,3,3.2],[3,3.2,0,3.2],[3,3.2,4,2.2],[4,2.2,4,.9],[4,.9,3,0],[3,0,0,0]],C:[[4,.9,3,0],[3,0,1,0],[1,0,0,1],[0,1,0,5],[0,5,1,6],[1,6,3,6],[3,6,4,5.1]]};function _d(n,e,t=.004){let i=e/6,r=e*.15;return vc(P3[n].map(([s,o,a,c])=>{let l=Math.hypot(a-s,c-o)*i+r*.72;return new ut(l,r,t).rotateZ(Math.atan2(c-o,a-s)).translate((s+a-4)*i/2,(o+c-6)*i/2,0)}))}var Rm=`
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
  }`,Cm=`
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
  }`,L3=`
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
  }`;function md(n,{exterior:e=!1,iris:t=!1}={}){let i=new nt({vertexColors:!0});return(e||t)&&(i.side=rn),e&&(i.defines.EXTERIOR=""),t&&(i.defines.IRIS=""),i.onBeforeCompile=r=>{r.uniforms.mood=n.mood,r.uniforms.aperture=n.aperture,r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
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
          float cosToe = ${Math.cos(Ko).toFixed(6)}, sinToe = ${Math.sin(Ko).toFixed(6)} * hand;
          mat3 facing = mat3(cosToe, 0., sinToe, 0., 1., 0., -sinToe, 0., cosToe);
          objectNormal = facing * objectNormal;
        #endif`).replace("#include <begin_vertex>",`
        #ifdef IRIS
          vec3 transformed = facing * leafPoint + vec3(${ti.toFixed(4)} * hand, ${bd.toFixed(6)}, 0.);
        #else
          vec3 transformed = position;
        #endif`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
        varying vec3 vFinish, vRest;
        varying vec2 vPanel;
        ${Rm}
        ${Cm}`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
        ${L3}`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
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
        #endif`)},i}var jh=6;function D3(n){return new yt({uniforms:n,vertexShader:`
      attribute vec3 color;
      attribute float channel;
      uniform vec2 level[${jh}];
      uniform vec3 runner[${jh}];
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
      }`})}function F3(n){return new yt({uniforms:n,transparent:!0,premultipliedAlpha:!0,depthWrite:!1,side:rn,forceSinglePass:!0,vertexShader:`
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
      ${Rm}
      ${Cm}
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
      }`})}function U3(n){let e=[-1,0,.07,.2,.36,.52,.68,.84,.94,1,2],t=32,i=.012,r=(x,m,p)=>x.map((_,y)=>_+m[y]*p),s=x=>{let m=Math.hypot(...x)||1;return x.map(p=>p/m)},o=[0,1].map(x=>Array.from({length:97},(m,p)=>Ti(n,p/96,x)).flat());function a([x,m,p],_){let y=1/0;for(let v=3;v<_.length;v+=3){let b=x-_[v-3],E=m-_[v-2],A=p-_[v-1],T=_[v]-_[v-3],w=_[v+1]-_[v-2],M=_[v+2]-_[v-1],S=Math.min(1,Math.max(0,(b*T+E*w+A*M)/(T*T+w*w+M*M)));y=Math.min(y,(b-T*S)**2+(E-w*S)**2+(A-M*S)**2)}return Math.sqrt(y)}let c=[],l=[],u=[],f=[],d=0,h=null;for(let x=0;x<=t+1;x++){let m=Math.min(1,x/t),p=x>t,_=s(r(Ti(n,Math.min(1,m+.004),.5),Ti(n,Math.min(1,m+.004)-.008,.5),-1)),y=Ti(n,m,.34);h&&(d+=p?i:Math.hypot(...r(y,h,-1))),h=y;let v=Math.max(4e-4,Math.hypot(...r(Ti(n,m,0),Ti(n,m,1),-1)));e.forEach((b,E)=>{let A=b<0?0:b>1?1:b,T=Ti(n,m,A),w,M;if(A!==b){let R=r(T,Ti(n,m,b<0?.3:.7),-1),C=R[0]*_[0]+R[1]*_[1]+R[2]*_[2];T=r(T,s(r(R,_,-C)),i)}p&&(T=r(T,_,i)),w=a(T,o[0])*(b<0||p?-1:1),M=a(T,o[1])*(b>1||p?-1:1);let S=c.length/3;if(c.push(...T),l.push(m,A),u.push(w,M,d,n+v),x<=t&&E<e.length-1){let R=S+e.length;f.push(S,S+1,R,R,S+1,R+1)}})}let g=new Ke;return g.setAttribute("position",new Pe(c,3)),g.setAttribute("uv",new Pe(l,2)),g.setAttribute("form",new Pe(u,4)),g.setIndex(f),g.computeVertexNormals(),g}function N3(n){let e=[0,.035,.063,.089,.23,.5,.78,.9,.94,.968,1,.97,.5,.03,0],t=[10113053,16763510,6042396,15193787,16773075,15456704,16771785,15652528,7816477,16170611,11828036,8344368,6636338,7753783,10113053].map(u=>new Fe(u)),i=[],r=[],s=[],o=[],a=e.length,c=24;for(let u=0;u<=c;u++){let f=u/c;e.forEach((d,h)=>{let g=Ti(n,f,d),x=i.length/3;h>10&&(g[2]-=.4*Math.sin(Math.PI*d)*(Ti(n,f,0)[1]-Ti(n,f,1)[1])),i.push(...g),r.push(f,d),s.push(...t[h].toArray()),u<c&&h<a-1&&o.push(x,x+1,x+a,x+a,x+1,x+a+1)})}let l=new Ke;return l.setAttribute("position",new Pe(i,3)),l.setAttribute("uv",new Pe(r,2)),l.setIndex(o),l.computeVertexNormals(),gc(l,rr(16777215,.39,.3)),l.setAttribute("color",new Pe(s,3)),l}function B3(){let n=[];for(let e of[-1,1])yc.forEach(([t,i],r)=>{let s=r<3?3:2,o=r?.5:.7;for(let a=0;a<s;a++){let c=o+(.94-o)*a/(s-1);n.push({x:e*mc(t,c),y:mc(i,c),z:Tm(r,c)-1.6,sign:e,feather:r,t:c})}});return n}var Kr=(n,e,t=0,i=0,r=0)=>n.rotateZ(Yo).translate(e+t*$s-i*Jr,Zo(e)+t*Jr+i*$s,r);function gd(n,e,t,i=!1,r=!1){let s=(o,a,c)=>n.map(([l,u])=>{let f=a?ti+u/Math.tan(Ko)+l*Jr+c:o;return[f-l*Jr,Zo(f)+l*$s,u]});return Jh([s(e,i,.021),s(t,r,-.021)])}var qo=(n,e,t,i=-n)=>[[i,t],[n,t],[n,e],[i,e]];function O3(n,e){let t=h=>h.rotateY(-Ko).translate(ti,bd,0);for(let[h,g,x,m,p]of[[.07,0,!1,!0,0],[0,1.29,!0,!1,1]]){let _=(y,v)=>n(y,gd(v,h,g,x,m));_(bn,qo(.043,.008,-.046)),_(Si,qo(.021,-.046,-.064)),_(hn,qo(.03,.0105,.004));for(let y of[-.0385,.0385])_(ot,yd(8,(v,b)=>[y+.0078*v,.0115+.0078*b])),_(Kt,qo(y*.56+.0022,.0135,.008,y*.56-.0022));e(gd(qo(.0046,.015,.008),h,g,x,m),12906751,p),e(gd(qo(.0125,.013,.008),h,g,x,m),2066120,p)}for(let h=0;h<26;h++){let g=.16+h*.044;Math.abs(g-ti)>.075&&n(h%4?Si:Kt,Kr(new ut(.0036,.0085,.004),g,0,.0285,.012)),Math.abs(g-ti)>.075&&n(h%4?Si:Kt,Kr(new ut(.0036,.0085,.004),g,0,-.0285,.012))}for(let h of[.175,.385,1.12,1.235]){n(ot,Kr(Jt(.026,.112,.088,.004),h,0,0,-.022));for(let g of[-.047,.047])n(Kt,Kr(new Mt(.0065,.0075,.008,10).rotateX(Math.PI/2),h,0,g,.025))}let i=(h,g,x=80)=>n(h,t($h(g,x)));i(ir,[[.384,-.094],[.398,-.086],[.402,-.076],[.402,.034],[.398,.042],[.392,.045]],56),i(ot,Zs(.3855,.064,.019,-62,198,11)),i(hn,[[.3685,.062],[.366,.05],[.3625,.05],[.3615,.061]]),i(Kt,Zs(.3605,.0625,.003,-20,200,4)),i(R3,[[.358,.061],[.318,.061]]),i(Kt,Zs(.3158,.0625,.0028,-20,200,4)),i(hn,[[.3135,.061],[.313,.05],[.3105,.05]]),i(ot,Zs(.3042,.056,.009,10,232,7)),i(Si,[[.2995,.052],[.2995,.017]]),i(hn,[[.2995,.017],[.318,.015],[.318,-.015],[.2995,-.017]],56),i(ir,[[.2995,-.017],[.2995,-.078]],56),i(ot,Zs(.3065,-.082,.0095,130,340,5),56),i(bn,[[.314,-.088],[.366,-.09]],56),i(ot,Zs(.374,-.09,.0125,178,388,5),56);for(let h=0;h<16;h++){let g=$o*(h+.5)/16,x=h%2===0;n(x?ot:Si,t(Jt(.017,x?.04:.02,.112,.003).translate(.4035,0,-.021).rotateZ(g))),x&&n(Kt,t(new Mt(.0068,.0068,.005,10).rotateZ(Math.PI/2).translate(.4135,0,.012).rotateZ(g)))}let r=176*Math.PI/180;n(bn,t($h([[.414,-.038],[.442,-.038],[.448,-.031],[.448,.031],[.442,.038],[.414,.038],[.414,-.038]],48,-r/2,r)));for(let h of[-.036,.036])n(ot,t($h(Zs(.445,h,.0058,-100,190,5),48,-r/2,r)));for(let h of[-1,1]){let g=(x,m,p,_)=>n(x,t(new Mt(m,m,p,28).rotateX(Math.PI/2).translate(h*.431,0,_)));g(ir,.046,.15,-.004),g(ot,.049,.012,.058),g(bn,.036,.012,.072),g(Kt,.025,.014,.078),g(hn,.01,.016,.0785),g(ot,.04,.012,-.082)}n(bn,Jt(.15,.058,.29,.006).translate(ti,1.914,-.055)),n(ot,Jt(.158,.012,.296,.003).translate(ti,1.944,-.055));let s=(h,g,x,m,p)=>n(h,Jt(g,x,m,.004).translate(ti,1.9,p));s(ot,.316,.082,.034,.098),s(bn,.3,.066,.012,.112),s(hn,.196,.034,.004,.1185);for(let h=-4;h<=4;h++)n(h%4?Si:Kt,new ut(.0026,h%4?.007:.012,.003).translate(ti+h*.0195,1.9245,.119));let o=(h,g,x,m,p,_,y,v=.003)=>n(h,Kr(Jt(g,x,m,v),vd,p,_,y));o(bn,.436,.196,.094,0,0,-.034,.008),o(hn,.404,.16,.006,0,0,.0165,.001);for(let h of[-.0855,.0855])o(ot,.44,.021,.052,0,h,.042,.005),o(Si,.42,.008,.03,0,h*.86,.036);for(let h of[-.2095,.2095])o(ot,.021,.18,.052,h,0,.042,.005);for(let h of[-xd/2,xd/2])o(Si,.0105,.15,.034,h,0,.036);for(let h of[-1,1])for(let g of[-1,1])o(Kt,.056,.012,.084,h*.196,g*.0995,.034,.003),o(Kt,.012,.052,.084,h*.2235,g*.0795,.034,.003);let a=$h([[.058,-.016],[.058,.016],[.052,.021],[.044,.016],[.044,-.016]],28);n(ot,Kr(a.rotateY(Math.PI/2),1.268,0,0,.062)),n(ir,Wi([[.095,1.982],[.095,2.176],[.286,2.252],[.384,2.152]],-.07,.062,.006)),n(ot,Wi([[.106,2.004],[.106,2.166],[.281,2.236],[.358,2.15]],-.004,.01,.004)),n(Kh,Wi([[.116,2.022],[.116,2.157],[.278,2.221],[.338,2.148]],.01,.002,0));let l=(h,g,x,m,p)=>n(h,Jt(g,x,m,.003).rotateZ(-.34).translate(.236,2.137,p));l(ot,.184,.072,.016,.016),l(hn,.168,.056,.006,.0235),n(bn,Kr(Jt(.044,.062,.07,.004),.5,0,.071,.012)),n(ot,Kr(new Mt(.0235,.0235,.066,20).rotateX(Math.PI/2),.5,0,.095,.045));let u=[[.05,1.52,-.24],[.1,1.69,-.235],[.17,1.815,-.225],[.36,1.902,-.205],[.6,1.985,-.185],[.79,2.086,-.15],[1,2.245,-.115],[1.2,2.415,-.09],[1.36,2.535,-.075]],f=new Qn(u.map(h=>new H(...h))),d=(h,g,x,m,p)=>n(h,Jh(f.getPoints(28).map((_,y)=>{let v=f.getTangent(y/28),b=Math.hypot(v.x,v.y),E=1-.35*y/28;return[[-1,-.4],[-.4,-1],[.4,-1],[1,-.4],[1,.4],[.4,1],[-.4,1],[-1,.4]].map(([A,T])=>[_.x-v.y/b*(g*A*E+m*E),_.y+v.x/b*(g*A*E+m*E),_.z+x*T+p])})));d(bn,.04,.034,0,0),d(ot,.0062,.0062,.036,.028),d(Si,.0052,.0052,-.037,.026),n(bn,Wi([[.09,1.62],[.09,1.9],[.6,2.17],[.66,2.1],[.6,1.99],[.36,1.905],[.17,1.815]],-.165,.1,.004)),n(ot,Wi([[.125,1.845],[.125,1.888],[.5,2.092],[.47,2.03]],-.064,.006,.002)),n(Kh,Wi([[.133,1.856],[.133,1.882],[.482,2.074],[.462,2.032]],-.0565,.002,0));for(let h=0;h<yc.length;h++){let g=(x,m,p,_,y,v)=>n(x,Jh(Array.from({length:4},(b,E)=>yd(14,(A,T)=>{let w=.5-.5*A*v,M=Math.max(0,1-A*A),S=Ti(h,ln(m,p+_*M,E/3),w);return[S[0],S[1],S[2]+T*y*(1-.25*E/3)]})),!0));g(ot,0,.034,.03,.018,1.16),g(Si,.03,.044,.034,.0145,1.11),g(Kt,.04,.046,.036,.0175,1.17)}}function k3(n,e){n(ir,Wi([[0,1.225],[-.17,1.83],[-.128,2.215],[.128,2.215],[.17,1.83]],-.155,.19,.01)),n(ot,Wi([[0,1.3],[-.143,1.84],[-.108,2.192],[.108,2.192],[.143,1.84]],-.176,.02,.004)),n(bn,Wi([[0,1.37],[-.121,1.85],[-.092,2.172],[.092,2.172],[.121,1.85]],-.184,.012,.003)),n(Am,xc(.104,.128).rotateY(Math.PI).translate(0,2.02,-.1885));let t=(o,a)=>{let c=new Ke;c.setAttribute("position",new Pe(a.flat(),3)),c.setAttribute("uv",new Pe(a.flatMap(l=>[l[0],l[1]]),2)),c.setIndex(a.length===4?[0,1,2,0,2,3]:[0,1,2]),c.computeVertexNormals(),n(o,c)},i=[0,1.206,.03],r=[0,1.822,.196];for(let o of[-1,1]){let a=[o*.142,1.845,.048],c=u=>o<0?u:u.reverse();t(ot,c([i,r,a]));let l=(u,f,d,h)=>{let g=[0,1,2].map(x=>i[x]*u+r[x]*f+a[x]*d);return[g[0]+o*h*.75,g[1],g[2]+h*.65]};t(bn,c([l(.8,.14,.06,.0022),l(.1,.83,.07,.0022),l(.1,.14,.76,.0022)])),t(ot,c([a,r,[0,1.845,.2],[o*.146,1.845,.06]])),t(ir,c([i,a,[o*.15,1.85,-.1],[0,1.206,-.02]]))}n(Kt,Jh([[...i,.0032],[...r,.0065]].map(([o,a,c,l])=>yd(8,(u,f)=>[o+u*l,a,c+f*l])),!0));let s=(o,a,c,l,u,f,d=.004)=>n(o,Jt(a,c,l,d).translate(0,u,f));s(ot,.252,.386,.11,2.031,.098,.008),s(bn,.222,.358,.01,2.031,.1535),s(ot,.206,.342,.006,2.031,.1575,.002),s(hn,.194,.33,.004,2.031,.1595,.001);for(let o of[-1,1])n(Kh,xc(.0615,.19).translate(o*.0625,1.968,.1625)),n(ot,Jt(.006,.2,.01,.002).translate(o*.0285,1.966,.163)),n(ot,Jt(.011,.131,.024,.003).translate(o*.0565,2.133,.17)),n(Kh,xc(.03,.118).translate(o*.0785,2.133,.1625)),n(ot,Jt(.118,.01,.024,.003).translate(0,2.133+o*.0635,.17));e(new ut(.196,.006,.003).rotateZ(Math.PI/2).translate(0,1.966,.164),12906751,4),e(new ut(.196,.016,.003).rotateZ(Math.PI/2).translate(0,1.966,.163),2066120,4),n(ot,Wi([[-.128,2.216],[-.07,2.238],[-.03,2.243],[0,2.292],[.03,2.243],[.07,2.238],[.128,2.216]],-.03,.125,.006)),n(Kt,new Is(.017).scale(1,1.35,1).translate(0,2.304,.034))}function H3(n,e){let t=(s,o,a,c)=>n(s,new Mt(o,o,a,72).translate(0,c,0)),i=(s,o,a,c)=>n(s,new mn(o,a,5,o>.5?72:36).rotateX(Math.PI/2).translate(0,c,0)),r=(s,o,a,c)=>e(new mn(o,a,4,o>.5?72:36).rotateX(Math.PI/2).translate(0,c,0),s,5);t(hn,1.6,.085,.0425),t(ot,1.571,.025,.095),t(bn,1.54,.188,.201),t(ot,1.552,.035,.311),t(ir,1.523,.045,.35),t(hn,1.42,.045,.369),t(bn,1.025,.016,.397);for(let[s,o,a,c]of[[1.539,.012,.26,hn],[1.493,.011,.373,Kt],[1.387,.008,.392,ot],[.97,.009,.406,ot],[.26,.012,.406,ot],[1.538,.014,.28,Si],[1.52,.009,.365,Kt]])i(c,s,o,a);for(let[s,o,a,c]of[[16759637,1.581,.009,.083],[3114680,1.05,.01,.393],[7331071,.72,.014,.406],[3114680,.66,.006,.406],[7331071,.974,.006,.417],[3114680,.484,.005,.419],[7331071,.144,.01,.45]])r(s,o,a,c);for(let s=0;s<64;s++){let o=$o*s/64,a=Math.sin(o),c=Math.cos(o);n(s%4?ir:ot,new ut(.018,.008,s%4?.05:.175).rotateY(o).translate(a*1.245,.393,c*1.245)),!(s%4)&&(n(hn,new ut(.29,.122,.035).rotateY(o).translate(a*1.54,.184,c*1.54)),e(new ut(.21,.028,.015).rotateY(o).translate(a*1.56,.183,c*1.56),16759637,5))}t(ir,.21,.044,.426),e(new Mt(.007,.025,.185,12).translate(0,.539,0),7331071,5),e(new Mt(.0022,.005,.575,8).translate(0,.915,0),4169678,5)}function z3(){let n=[0,0,.035,.045,.34,.62,.88,1.01,1.36],e=[.35,1.2,1.05,1.35,1.15,.85,.38,.06,.04],t=13,i=[],r=[],s=[],o=[],a=[],c=[],l=new Fe,u=new Fe(7041152),f=new Fe(15775074);for(let h of[-1,1])for(let g=0;g<8;g++)for(let x=0;x<=t;x++)n.forEach((m,p)=>{let _=i.length/3,y=ln(.31,.336,x/t),v=(g+Math.min(m,1))*$o/8;if(i.push(h*(ti+y*Math.cos(v)*Math.cos(Ko)),bd+y*Math.sin(v),y*Math.cos(v)*Math.sin(Ko)),r.push(g,m,Math.pow(x/t,.8),p?0:.0042),l.copy(p<3?f:u).multiplyScalar(e[p]).toArray(s,_*3),o.push(.93,p<3?.2:.37,b3),a.push(x/t*.3,m*.11),x<t&&p<n.length-1){let b=_+n.length;c.push(_,b,_+1,b,b+1,_+1)}});let d=new Ke;return d.setAttribute("position",new Pe(i,3)),d.setAttribute("normal",new Pe(i.map((h,g)=>g%3===2?1:0),3)),d.setAttribute("uv",new Pe(a,2)),d.setAttribute("color",new Pe(s,3)),d.setAttribute("finish",new Pe(o,3)),d.setAttribute("blade",new Pe(r,4)),d.setIndex(c),d}function V3(n){let e={report:[[dd,new Ts(.0345,.078,7,22).rotateZ(Math.PI/2)],...[-.034,.034].map(o=>[ot,new Mt(.0362,.0362,.0085,24,1,!0).rotateZ(Math.PI/2).translate(o,0,0)]),...[-.0725,.0725].map(o=>[ot,new jt(.0125,10,6).scale(.5,1,1).translate(o,0,0)]),[bn,Jt(.112,.052,.02,.004).translate(0,0,-.044)],...[-.034,.034].flatMap(o=>[-.029,.029].map(a=>[ot,Jt(.013,.012,.046,.003).translate(o,a,-.03)]))],latch:[[Kt,I3(Wi([[-.026,-.014],[-.02,.02],[.03,.027],[.12,.027],[.18,.01],[.197,-.04],[.188,-.108],[.176,-.056],[.16,-.013],[.11,-.002],[.024,-.017]],-.009,.018,.0035),.085,-.02,7)],[Kt,new Mt(.015,.015,.034,18).rotateX(Math.PI/2)],[hn,new Mt(.0055,.0055,.037,12).rotateX(Math.PI/2)]],bead:[[Kt,Jt(.046,.044,.02,.005)],[hn,new ut(.004,.03,.003).translate(0,0,.0095)]],lid:[[ot,Jt(.1195,.146,.009,.003).translate(0,-.073,0)],[Am,xc(.104,.128).translate(0,-.073,.0049)],[bn,xc(.104,.128).rotateY(Math.PI).translate(0,-.073,-.0049)],[Kt,new Mt(.0052,.0052,.112,10).rotateZ(Math.PI/2)]],tray:[[ir,Jt(.06,.03,.15,.003).translate(0,0,-.08)],[ot,Jt(.152,.062,.014,.003)],[hn,Jt(.138,.048,.005,.001).translate(0,0,.0065)]],bar:[[ot,Jt(.108,.015,.014,.004).translate(.05,0,0)],[Kt,new Mt(.01,.01,.02,14).rotateX(Math.PI/2)]]};for(let o of"ABC")e["tag"+o]=[[ot,new Mt(.0275,.0275,.007,24).rotateX(Math.PI/2)],[dd,new Oi(.0235,24).translate(0,0,.0037)],[hn,_d(o,.029,.003).translate(0,0,.0045)]];for(let o of"AB")e["stamp"+o]=[[Kt,Jt(.102,.126,.01,.003)],[dd,Jt(.09,.114,.006,.002).translate(0,0,.0045)],[hn,_d(o,.07,.004).translate(0,0,.0085)]];let t=Object.entries(e).map(([o,a])=>[o,vc(a.map(([c,l])=>gc(l,c)))]),i=o=>t.reduce((a,[,c])=>a+o(c),0),r=new Wa(64,i(o=>o.attributes.position.count),i(o=>o.index.count),n);r.perObjectFrustumCulled=!1,r.sortObjects=!1;let s={};for(let[o,a]of t)s[o]=r.addGeometry(a),a.dispose();return r.boundingSphere=new $n(new H(0,2.2,0),2.2),r.geometry.addEventListener("dispose",function o(){r.geometry.removeEventListener("dispose",o),r.dispose()}),{batch:r,make:o=>r.addInstance(s[o])}}function Qh(n,{exterior:e=!1}={}){let t=new dt;t.name="Simurgh \u2022 twin receivers",t.position.z=-1.6,n.add(t);let i=Array.from({length:jh},()=>new Te(1,0)),r=Array.from({length:jh},()=>new H),s={mood:{value:new H(.5,0,0)},aperture:{value:new Te(.306,.306)},breath:{value:new Te},level:{value:i},runner:{value:r}},o=[],a=[],c=O=>(X,j)=>O.push(gc(j,X)),l=O=>(X,j,ue)=>{let oe=X.index?X:gc(X,hn),J=oe.attributes.position.count,q=new Fe(j),de=new Float32Array(J*3);for(let pe=0;pe<de.length;pe+=3)q.toArray(de,pe);oe.setAttribute("color",new $e(de,3)),oe.setAttribute("channel",new Pe(new Float32Array(J).fill(ue),1)),oe.deleteAttribute("finish"),oe.deleteAttribute("normal"),O.push(oe)},u=[],f=[];if(O3(c(u),l(f)),e)for(let O=0;O<yc.length;O++)u.push(N3(O));for(let O of u)o.push(pd(O),O);for(let O of f){let X=pd(O);X.attributes.channel.array.fill(O.attributes.channel.getX(0)+2),a.push(X,O)}k3(c(o),l(a)),e||H3(c(o),l(a));for(let O of[-ti,ti])for(let[X,j]of[["A",-1],["B",1]])o.push(gc(_d(X,.034).translate(O+j*.126,1.9,.119),A3));let d=o.filter(O=>C3(O)>.035),h=o.filter(O=>!d.includes(O)),g=d.reduce((O,X)=>O+X.index.count,0),x=new ke(vc([...d,...h]),md(s,{exterior:e})),m=O=>x.geometry.setDrawRange(0,O);if(x.onBeforeShadow=()=>m(g),x.onAfterShadow=()=>m(1/0),x.onBeforeRender=(O,X,j)=>m(j.parent||e?1/0:g),x.onAfterRender=()=>m(1/0),t.add(x),t.add(new ke(vc(a),D3(s))),e)return{update(){},perches:[],settled:()=>!0,lens:null};let p=[];for(let O=yc.length-1;O>=0;O--){let X=U3(O);p.push(pd(X),X)}let _=new ke(vc(p),F3(s)),y=new ke(z3(),md(s,{iris:!0}));t.add(y,_);let{batch:v,make:b}=V3(md(s));t.add(v);let E=[-1,1,0].map(O=>({sign:O,motion:Em(),reports:[...O?"ABC":"AB"].map(X=>[b("report"),b("tag"+X)]),latch:b("latch"),stamps:["A","B"].map(X=>b("stamp"+X)),lids:O?[0,1,2].map(()=>b("lid")):[b("lid")],bead:O?b("bead"):null,bar:O?null:b("bar"),tray:O?null:b("tray")})),A=new Xe,T=new H,w=new H,M=new $t,S=new tn;function R(O,X,j,ue,oe=0,J=0,q=1){v.setVisibleAt(O,q>.002),!(q<=.002)&&(M.setFromEuler(S.set(J,0,oe,"ZYX")),v.setMatrixAt(O,A.compose(T.set(X,j,ue),M,w.setScalar(q))))}function C({sign:O,reports:X,latch:j,stamps:ue,lids:oe,bead:J},q){let de=O*Yo,pe=O<0?0:1,ve=(ee,$,ne,ie,ae,Ee=0,Ae=0,U=1)=>R(ee,O*($+ne*$s-ie*Jr),Zo($)+ne*Jr+ie*$s,ae,de+O*Ee,Ae,U);s.aperture.value.setComponent(pe,ln(0,.306,q[Je.gate]));let Ie=1.62*(1-q[Je.latch]),Ge=O<0?Math.PI:0;S.set(0,Ge,0),v.setMatrixAt(j,A.compose(T.set(O*(.5-.095*Jr),Zo(.5)+.095*$s,.075),M.setFromEuler(S.set(0,Ge,Yo+Ie,"YXZ")),w.setScalar(1))),R(J,O*ti+q[Je.counter]*.076,1.9,ln(.106,.124,q[Je.shown]));for(let ee=0;ee<3;ee++){let $=O*(ee-1)*xd,ne=q[Je.lids+ee];if(ve(oe[ee],vd,$,.0725,.066,0,-2.55*ne),ee>1)continue;let ie=q[Je.stamps+ee],ae=1-ie;ve(ue[ee],vd,$,.17*ae,.03+.13*ae,0,-.7*ae,Gi(ie,0,.35))}let B=r[pe?0:2];B.y=0;for(let ee=0;ee<3;ee++){let $=q[Je.travel+ee],ne=q[Je.clear+ee],ie=$<1?ln(.13,wm,$):$<2?ln(wm,Sm,$-1):ln(Sm,1.35,$-2),ae=Gi($,.02,.22)*(1-Gi($,2.5,2.95)),Ee=Gi(ne,0,.45),Ae=Gi(ne,.3,1),U=O*ln(ie-.05*Jr*Ee,.236,Ae),I=ln(Zo(ie)+.06*Ee,2.137,Ae),W=.075+.075*Ee*(1-Ae)+.012*Ae;R(X[ee][0],U,I,W,O*ln(Yo,-.34,Ae),0,ae),R(X[ee][1],U,I,W+.0355,0,0,ae),ae>.1&&!ne&&(B.x=ie/$s,B.y=ae)}let Y=ln(.1,1,q[Je.glow]),K=pe?0:2;i[K].set(Y,q[Je.dash]),i[K+1].set(Y*ln(.03,1,Gi(q[Je.gate],.05,.9)),q[Je.dash]),r[K+1].copy(B)}function P({reports:O,latch:X,stamps:j,lids:ue,bar:oe,tray:J},q,de){R(J,.163,1.768,.1,.57,0,de),R(ue[0],0,2.133+.0635,.186,0,-2.6*Math.max(q[Je.lids],q[Je.lids+1]),.86);let ve=.74*(1-q[Je.latch]);R(X,-.078,1.846,.198,Math.PI/2+ve,0,.82*de),R(oe,.054,2.026,.176,ln(Math.PI,Math.PI/2,q[Je.gate]),0,de);for(let Ie=0;Ie<2;Ie++){let Ge=q[Je.stamps+Ie],B=1-Ge;R(j[Ie],0,2.133+.15*B,.17+.11*B,0,-.7*B,.86*Gi(Ge,0,.35));let Y=q[Je.travel+Ie],K=q[Je.clear+Ie],ee=Y<1?ln(1.85,1.922,Y):Y<2?ln(1.922,2.045,Y-1):ln(2.045,2.13,Y-2),$=.82*Gi(Y,.1,.8)*(1-Gi(Y,2.4,2.9)),ne=Gi(K,0,.45),ie=Gi(K,.3,1),ae=.163*ie,Ee=.205+.06*ne*(1-ie)-.058*ie;R(O[Ie][0],ae,ln(ee,1.768,ie),Ee,Math.PI/2-1*ie,0,$),R(O[Ie][1],ae,ln(ee,1.768,ie),Ee+.0355*.82,0,0,$)}i[4].set(de*q[Je.glow]*.95+.05,q[Je.dash])}let L,F,V;function D(O,X,j,ue,oe=!1){let J=L===void 0?0:Math.max(0,O-L);if(L=O,X!==F||j!==V){F=X,V=j;let{wings:q,spine:de}=Mm(X.scene,X,j);E[0].host=q[0],E[1].host=q[1],E[2].host=de}for(let q of E){let de=q.motion.aim(q.host,oe),pe=q.motion.advance(J);!de&&!pe||(q.sign?C(q,q.motion.values):P(q,q.motion.values,q.host.mode==="idle"?0:1))}ue&&s.mood.value.set(ue.dawn,ue.alert,ue.homing),s.breath.value.set(oe?0:O,oe?0:.0035)}D(0,{scene:"deck"});let G={eye:[0,2.36,2.7],look:[0,2.36,-1.6],fov:19.5,span:3.5},N=()=>E.every(O=>O.motion.settled());return{update:D,perches:B3(),settled:N,lens:G}}var Jo=[-1,1],jr=(n,e=.54,t=.33)=>new nt({color:n,metalness:e,roughness:t}),Md=(n,e)=>new nn({color:new Fe(n).multiplyScalar(e)});function G3(n){let e=new Map;function t(o,a,c=0,l=0,u=0,f=0){f&&a.rotateZ(f),a.translate(c,l,u),e.has(o)||e.set(o,[]),e.get(o).push(a)}function i(){for(let[o,a]of e){let c=new Ke,l=a.reduce((p,_)=>p+_.attributes.position.count,0),u=a.reduce((p,_)=>p+(_.index?.count??_.attributes.position.count),0),f=l>65535?new Uint32Array(u):new Uint16Array(u),d=new Float32Array(l*3),h=new Float32Array(l*3),g=new Float32Array(l*2),x=0,m=0;for(let p of a){d.set(p.attributes.position.array,3*x),h.set(p.attributes.normal.array,3*x),g.set(p.attributes.uv.array,2*x);let _=p.index?.count??p.attributes.position.count;for(let y=0;y<_;y++)f[m++]=x+(p.index?p.index.array[y]:y);x+=p.attributes.position.count,p.dispose()}c.setIndex(new $e(f,1)),c.setAttribute("position",new $e(d,3)),c.setAttribute("normal",new $e(h,3)),c.setAttribute("uv",new $e(g,2)),n.add(new ke(c,o))}e.clear()}function r(o,a,c,l,...u){t(o,new ut(a,c,l),...u)}function s(o,a,c,l,u){t(o,new pi(a,{depth:l,bevelEnabled:u>0,bevelSize:u,bevelThickness:u,bevelSegments:1,curveSegments:5}),0,0,c-l)}return{add:t,box:r,relief:s,finish:i}}function W3(){let e=new Uint8Array(65536),t=673;function i(){return t=1664525*t+1013904223>>>0,t/4294967296-.5}for(let o=0;o<128;o++){let a=41*i();for(let c=0;c<128;c++){let l=(o*128+c)*4;e[l]=127+48*i()+a,e[l+1]=182+a+37*i()+21*Math.sin((c+3*o)*Math.PI/32),e[l+3]=255}}let r=new Zt(e,128,128);r.magFilter=wt,r.minFilter=Lt,r.wrapS=r.wrapT=Nt,r.generateMipmaps=!0,r.needsUpdate=!0;let s=jr(3424597,.48,.5);return s.bumpMap=s.roughnessMap=r,s.bumpScale=.018,s}function eu(n,e){let t=new Bt;function i([r,s,o,a,c,l],u){let f=u?1:-1;u?t.lineTo(f*r,-3.06):t.moveTo(f*r,-3.06),t.lineTo(f*s,-.28),t.quadraticCurveTo(f*o,.59,f*a,1.05),t.lineTo(f*c,l-.16),t.quadraticCurveTo(f*(c-.28),l,f*(c-.65),l),t.lineTo(-f*(c-.65),l),t.quadraticCurveTo(-f*(c-.28),l,-f*c,l-.16),t.lineTo(-f*a,1.05),t.quadraticCurveTo(-f*o,.59,-f*s,-.28),t.lineTo(-f*r,-3.06)}return i(n,!1),i(e,!0),t.closePath(),t}function X3(n){let e=new Bt,t=r=>Array.from({length:16},(s,o)=>{let a=(o+1)*Math.PI/8,c=o%2?r*.76537:r;return new Te(Math.cos(a)*c,Math.sin(a)*c)});e.setFromPoints(t(n)),e.closePath();let i=new ei(t(n*.84).reverse());return i.closePath(),e.holes.push(i),e}function Im(n){let e=new dt;e.name="Simurgh \u2022 inbound berth",n.add(e);let{add:t,box:i,relief:r,finish:s}=G3(e),o=jr(330774,.28,.64),a=jr(1516340),c=jr(2372426,.49,.39),l=W3(),u=jr(730712,.42,.25),f=jr(14722140,.68,.25),d=jr(9589549,.61),h=jr(15128506,.28),g=Md(16756048,4.7),x=Md(16750142,1.55),m=Md(7333631,1.65),p=S=>new Bt(S.map(([R,C])=>new Te(R,C))),_=S=>[8+S,8+S,8+S,7.28+S,2.4+S*.32,4+S],y=S=>[10.94+S,10.16+S,9.93+S,9.45+S,6.6+S,5.11+S],v=(S,R,C,P,L,F,V)=>r(S,eu(R(C),R(P)),L,F,V),b=new dt;b.name="Simurgh \u2022 exterior twin receivers",b.scale.set(15.8,12.9,15.8),b.position.set(0,-19.35,3.28),e.add(b),Qh(b,{exterior:!0}),r(a,eu(_(.75),y(.2)),-.85,21.3,.07),r(l,eu(_(.21),y(.04)),.05,.98,.055),r(a,eu(_(.37),y(-.28)),.13,.12,.034),v(d,y,-.17,-.052,.147,.095,.017),v(f,_,.2,.32,.157,.2,.019),v(o,_,.01,.18,.11,1.05,.01),v(x,_,.055,.094,.133,.055,.007);for(let S=0;S<5;S++){let R=-1.46-3.34*S;v(c,_,.03,.85,R,.48,.044),v(d,_,.01,.27,R+.056,.5,.018),v(g,_,.068,.151,R+.082,.19,.01),v(f,_,.6,.66,R+.049,.08,.009);for(let C of Jo)i(a,.98,.52,.89,C*8.31,-2.74,R-.28),i(l,.67,.18,.91,C*8.23,-2.42,R-.28),i(g,.28,.064,.08,C*8.23,-2.7,R+.19)}for(let S of[.21,-4.62,-11.3]){i(u,4.13,.85,.21,0,4.49,S);for(let R of[4.076,4.897])i(f,4.2,.053,.09,0,R,S+.12);for(let R=-2;R<=2;R++){let C=R===0?.67:.46,P=new pi(X3(C),{depth:.068,bevelThickness:.012,bevelSize:.012,bevelSegments:1});t(f,P,R*.799,4.49,S+.13),i(R?l:x,.185,.185,.056,R*.799,4.49,S+.12,Math.PI/4)}}i(o,31,1.65,26.8,0,-3.98,-11.9),i(c,24.7,.51,27.8,0,-3.34,-11.7),i(f,24.76,.074,.12,0,-3.32,2.24),i(c,22.8,1.38,15.25,0,5.64,-14.7);for(let S of Jo){let R=(P,L,F,V,D)=>r(P,p(L.map(([G,N])=>[S*G,N])),F,V,D),C=(P,L,F,V,D,G,N,O=0)=>i(P,L,F,V,D*S,G,N,O*S);R(a,[[8.95,-3.75],[19,-3.75],[18.7,-.27],[16.84,2.61],[7.8,2.61]],-.97,21,.095),R(c,[[6.9,2.4],[15,2.4],[13.38,5.88],[6.16,6.16]],-3.2,17,.083),R(o,[[15,-3.76],[33.1,-3.01],[36,-1.51],[33,.07],[21,1.52],[15.2,1.52]],-4,17.8,.12),R(c,[[16.9,-.82],[37.65,-1.68],[37.65,-1.06],[17,.81]],-3.78,17.11,.105),R(a,[[17.15,.48],[32,-.75],[30,.28],[17.15,1.59]],-5.35,13.6,.06),C(c,9.7,.53,23.1,14.05,-3.18,-10.67),C(f,9.85,.072,.11,14.05,-3.04,.95),C(d,20.2,.089,.17,27.01,-1.25,-3.58,-.043),C(l,7.9,.43,.49,12.81,2.33,-.79),C(o,6.7,.61,.23,13.25,1.31,-.86),C(f,6.73,.042,.09,13.25,1.04,-.72);for(let P=0;P<18;P++){let L=10.35+.34*P;C(P%4===0?x:g,.262,.173,.09,L,1.31,-.73),P%3===0&&C(l,.113,3.82,.22,L,-1.07,-.83),P%5!==0&&C(P%3?x:g,.166,.2,.08,L+.17,-2.45,-.76)}for(let P=0;P<40;P++){let L=18.4+.46*P,F=.41-.093*(L-18.4);P%9!==0&&C(P%5?x:g,.35,.108,.09,L,F,-3.62,-.093)}for(let P=0;P<8;P++){C(l,.37,2.36-.155*P,.54,19.25+P*2.11,-2.02,-4,-.21),C(a,.24,3.15,.36,7.43+P*.84,4.04,-3.04,.22);for(let L=0;L<2;L++)C((P+L)%3?g:x,.246,.168,.13,7.73+P*.84-L*.16,3.15+L*.78,-2.96)}R(l,[[8.69,-3],[11.69,-3],[11.37,-2.3],[8.87,-2.3]],.61,2,.044),C(d,2.45,.08,.31,10.11,-2.33,.57);for(let P of[9.62,10.15,10.68])C(g,.197,.126,.048,P,-2.66,.68);for(let P=0;P<5;P++){let L=9.99-.226*P,F=-1.95+.617*P;t(f,new Mt(.078,.084,.09,8).rotateX(Math.PI/2),S*L,F,.191),C(o,.088,.019,.027,L,F,.245,.57)}}i(o,19.6,8,.41,0,.5,-16.205);for(let S=-15;S<=15;S++){let R=.53*S;i(a,.45,7.1,.091,R,.52,-15.91),S%4===0&&i(d,.043,7.1,.057,R,.52,-15.83)}for(let[S,R,C,P]of[[o,3.21,.14,-2.93],[f,3.12,.058,-2.838],[c,3.03,.21,-2.72],[x,2.95,.038,-2.61],[u,2.89,.1,-2.55],[m,2.06,.03,-2.492],[a,1.97,.07,-2.45]])t(S,new Mt(R,R,C,64),0,P,-12.4);for(let S of Jo){i(l,.255,.81,.6,S*.92,-2.11,-12.39,S*.21);for(let R=0;R<2;R++){let C=-1.025-R*.32,P=S*(2.83-R*.17),L=new Bt;L.moveTo(0,-1.98),L.bezierCurveTo(.24*S,C+.26,1.87*S,C-.98,P,C),L.bezierCurveTo(2.07*S,C-.99,.45*S,-1.47,0,-1.98),L.closePath(),r(f,L,-11.96-R*.26,.94,.051),r(h,L,-11.9-R*.26,.075,.015)}i(m,.69,.046,.12,S*.97,-1.805,-11.96)}t(u,new jt(1,24,12).scale(.53,.36,.83),0,-1.38,-12.24),r(f,p([[0,-2.1],[-.45,-1.28],[0,-1.47],[.45,-1.28]]),-11.39,.84,.036),r(u,p([[0,-2],[-.32,-1.39],[0,-1.51],[.32,-1.39]]),-11.325,.09,.024),i(o,16,.56,54,0,-3.36,11);for(let S=0;S<27;S++){let R=-15+S*2;for(let C=0;C<8;C++)i(l,1.983,.085,1.981,C*2-7,-3.0425,R);for(let C of Jo){let P=C*7.69;i(a,.61,.181,1.983,P,-2.936,R),i(f,.09,.033,1.974,C*7.45,-2.842,R),i(x,.113,.071,.344,P,-2.829,R),R<0&&(i(c,.85,.47,1.99,P,-2.71,R),i(g,.132,.084,.436,C*7.259,-2.68,R))}}for(let S of Jo){for(let R of[4.08,4.79,6.86])i(d,.046,.02,38,S*R,-2.992,19);i(o,.62,.022,38,S*4.435,-2.991,19),i(f,.129,.045,9.45,S*.56,-2.993,-4.725),i(x,.052,.021,9.45,S*.56,-2.963,-4.725);for(let R=0;R<6;R++)i(c,.57,.26,6.31,S*6.64,-3.58,3.16+6.33*R),i(l,15.9,.17,.21,0,-3.46,2.95+6.32*R+S*.54)}let E=24,A=new br(new ut(.424,.074,.781),g,E*2);A.name="Paired approach lights";let T=new Xe;for(let S=0;S<E;S++){let R=(S+.5)*38/E;for(let C of Jo){let P=C*4.435;i(d,.546,.052,.912,P,-2.963,R),A.setMatrixAt(S*2+(C>0?1:0),T.makeTranslation(P,-2.929,R))}}s(),e.add(A);let w=new Fe;function M(S){for(let R=0;R<E;R++){let C=(R/E+S*.56)%1,P=.76+1.65*Math.exp(-260*(C-.5)**2);w.setScalar(P),A.setColorAt(R*2,w),A.setColorAt(R*2+1,w)}A.instanceColor.needsUpdate=!0}return M(0),A.instanceColor.setUsage(ks),{update:M}}var tu=class extends Bi{constructor(){super();let e=new ut;e.deleteAttribute("uv");let t=new nt({side:yn}),i=new nt,r=new ji(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let s=new ke(e,t);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);let o=new br(e,i,6),a=new pn;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let c=new ke(e,jo(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);let l=new ke(e,jo(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);let u=new ke(e,jo(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);let f=new ke(e,jo(43));f.position.set(-.462,8.89,14.52),f.scale.set(4.38,5.441,.088),this.add(f);let d=new ke(e,jo(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let h=new ke(e,jo(100));h.position.set(0,20,0),h.scale.set(1,.1,1),this.add(h)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function jo(n){return new Qa({color:0,emissive:16777215,emissiveIntensity:n})}var Qo=class n extends ke{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new Yt;let i=this,r=t.color!==void 0?new Fe(t.color):new Fe(8355711),s=t.textureWidth||512,o=t.textureHeight||512,a=t.clipBias||0,c=t.shader||n.ReflectorShader,l=t.multisample!==void 0?t.multisample:4,u=new Mi,f=new H,d=new H,h=new H,g=new Xe,x=new H(0,0,-1),m=new ht,p=new H,_=new H,y=new ht,v=new Xe,b=this.camera,E=new on(s,o,{samples:l,type:er}),A=new yt({name:c.name!==void 0?c.name:"unspecified",uniforms:Uh.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});A.uniforms.tDiffuse.value=E.texture,A.uniforms.color.value=r,A.uniforms.textureMatrix.value=v,this.material=A,this.onBeforeRender=function(T,w,M){if(d.setFromMatrixPosition(i.matrixWorld),h.setFromMatrixPosition(M.matrixWorld),g.extractRotation(i.matrixWorld),f.set(0,0,1),f.applyMatrix4(g),p.subVectors(d,h),p.dot(f)>0===!0&&this.forceUpdate===!1)return;p.reflect(f).negate(),p.add(d),g.extractRotation(M.matrixWorld),x.set(0,0,-1),x.applyMatrix4(g),x.add(h),_.subVectors(d,x),_.reflect(f).negate(),_.add(d),b.position.copy(p),b.up.set(0,1,0),b.up.applyMatrix4(g),b.up.reflect(f),b.lookAt(_),b.far=M.far,b.updateMatrixWorld(),b.projectionMatrix.copy(M.projectionMatrix),v.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),v.multiply(b.projectionMatrix),v.multiply(b.matrixWorldInverse),v.multiply(i.matrixWorld),u.setFromNormalAndCoplanarPoint(f,d),u.applyMatrix4(b.matrixWorldInverse),m.set(u.normal.x,u.normal.y,u.normal.z,u.constant);let R=b.projectionMatrix;y.x=(Math.sign(m.x)+R.elements[8])/R.elements[0],y.y=(Math.sign(m.y)+R.elements[9])/R.elements[5],y.z=-1,y.w=(1+R.elements[10])/R.elements[14],m.multiplyScalar(2/m.dot(y)),R.elements[2]=m.x,R.elements[6]=m.y,R.elements[10]=m.z+1-a,R.elements[14]=m.w,i.visible=!1;let C=T.getRenderTarget(),P=T.xr.enabled,L=T.shadowMap.autoUpdate;T.xr.enabled=!1,T.shadowMap.autoUpdate=!1,T.setRenderTarget(E),T.state.buffers.depth.setMask(!0),T.autoClear===!1&&T.clear(),T.render(w,b),T.xr.enabled=P,T.shadowMap.autoUpdate=L,T.setRenderTarget(C);let F=M.viewport;F!==void 0&&T.state.viewport(F),i.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return E},this.dispose=function(){E.dispose(),i.material.dispose()}}};Qo.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};function q3(n){let e=new Qo(new _t(16,22),{textureWidth:512,textureHeight:288,multisample:0,clipBias:.0025,shader:{...Qo.ReflectorShader,fragmentShader:`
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
        }`}});return e.rotation.x=-Math.PI/2,e.position.set(0,5e-4,3),e.material.depthWrite=!1,e.material.transparent=!0,e.material.blending=Ns,e.renderOrder=-10,n.add(e),e}var Pm=`
  varying vec2 st;
  void main() {
    st = uv;
    gl_Position = vec4(position.xy, 0., 1.);
  }
`;function Lm(n,e){if(!n.extensions.has("EXT_color_buffer_float"))return null;let t=q3(e),i=(m=!1)=>new on(1,1,{type:er,depthBuffer:m,samples:m?2:0}),r=i(!0),s=i(),o=i(),a=new Fs(-1,1,1,-1,0,1),c=new Te,l=new yt({vertexShader:Pm,depthTest:!1,depthWrite:!1,uniforms:{src:{value:null},stepSize:{value:new Te},extract:{value:!1}},fragmentShader:`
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
      }`}),u=new yt({vertexShader:Pm,depthTest:!1,depthWrite:!1,uniforms:{source:{value:r.texture},haze:{value:s.texture}},fragmentShader:`
      varying vec2 st;
      uniform sampler2D source, haze;
      void main() {
        vec2 d = st - .5;
        float aperture = 1. - .56 * dot(d, d);
        vec3 lit = texture2D(source, st).rgb + .35 * texture2D(haze, st).rgb;
        gl_FragColor = vec4(lit * aperture, 1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),f=new ke(new _t(2,2),l);f.frustumCulled=!1;function d(){n.getDrawingBufferSize(c),r.setSize(c.x,c.y);let m=Math.max(1,Math.ceil(c.x/4)),p=Math.max(1,Math.ceil(c.y/4));s.setSize(m,p),o.setSize(m,p),t.getRenderTarget().setSize(Math.min(m*2,860),Math.min(p*2,640))}function h(m,p,_,y,v){l.uniforms.src.value=m.texture,l.uniforms.stepSize.value.set(_/p.width,y/p.height),l.uniforms.extract.value=v,n.setRenderTarget(p),n.render(f,a)}function g(m,p){if(t.visible=!p,p)return n.render(e,m);n.setRenderTarget(r),n.render(e,m),f.material=l,h(r,s,.35,.35,!0),h(s,o,1.1,0,!1),h(o,s,0,1.1,!1),f.material=u,n.setRenderTarget(null),n.render(f,a)}function x(){t.removeFromParent(),t.dispose();for(let m of[t.geometry,r,s,o,f.geometry,l,u])m.dispose()}return d(),{draw:g,resize:d,dispose:x}}var nu=(n,e,t,i)=>[n,e,t,i].map(r=>Math.round(r*1e4)+0).join();function Ai(n,e,t=0,i=0,r=0){return Array.from({length:n},(s,o)=>{let a=r+o*2*Math.PI/n;return[t+e*Math.cos(a),i+e*Math.sin(a)]})}function iu(n,e,t){let i=e/2/Math.cos(Math.PI/8),r=i*Math.sin(Math.PI/8)*Math.SQRT2,s=-n*e/2,o=[];for(let a=0;a<=n;a++){for(let c of[-.5,.5])o.push({points:Ai(4,r,s+a*e,c*e)});a<n&&o.push({points:Ai(8,i,s+(a+.5)*e,0,Math.PI/8),reach:2})}return Dm(Dm(_c(o,t),-e/2,e/2),s,-s,0)}function _c(n,e){let t=[];for(let{points:a,reach:c=1}of n){let l=a.length,u=a.map(([f,d],h)=>{let[g,x]=a[(h+1)%l],m=Math.hypot(g-f,x-d),p=(g-f)/m,_=(x-d)/m,y=Math.cos(e),v=Math.sin(e);return{x:(f+g)/2,y:(d+x)/2,ahead:[p*y-_*v,_*y+p*v],behind:[-p*y-_*v,-_*y+p*v]}});u.forEach((f,d)=>{let h=u[(d+c)%l],[g,x]=f.ahead,[m,p]=h.behind,_=((h.x-f.x)*p-(h.y-f.y)*m)/(g*p-x*m);t.push({points:[[f.x,f.y],[f.x+_*g,f.y+_*x],[h.x,h.y]],from:nu(f.x,f.y,g,x),to:nu(h.x,h.y,-m,-p),start:nu(f.x,f.y,-g,-x),end:nu(h.x,h.y,m,p)})})}let i=new Map;for(let a of t)i.set(a.from,[a,!1]),i.set(a.end,[a,!0]);let r=new Set;function s(a){let c=[],l;for(;;){let u=i.get(a);if(!u||r.has(u[0]))return{bends:c,last:l,closed:!!u};let[f,d]=u;r.add(f),c.push(f.points[1]),l=f.points[d?0:2],a=d?f.start:f.to}}let o=[];for(let a of t){if(r.has(a))continue;r.add(a);let c=s(a.to);if(c.closed&&c.bends.length){o.push({points:[a.points[1],...c.bends],closed:!0});continue}let l=s(a.start);o.push({closed:!1,points:[l.last??a.points[0],...l.bends.reverse(),a.points[1],...c.bends,c.last??a.points[2]]})}return o}function Dm(n,e,t,i=1){let r=[];for(let{points:s,closed:o}of n){let a=f=>f[i]>e-1e-6&&f[i]<t+1e-6;if(o&&s.every(a)){r.push({points:s,closed:o});continue}let c=o?[...s,s[0]]:s;if(o){let f=s.findIndex(d=>!a(d));c=[...s.slice(f),...s.slice(0,f+1)]}let l=[],u=()=>{l.length>1&&r.push({points:l,closed:!1}),l=[]};for(let f=0;f<c.length;f++){let d=c[f],h=c[f+1];if(a(d)&&l.push(d),!h)break;let g=[e,t].map(x=>(x-d[i])/(h[i]-d[i])).filter(x=>x>1e-6&&x<1-1e-6).sort((x,m)=>x-m);for(let x of g)l.push([d[0]+x*(h[0]-d[0]),d[1]+x*(h[1]-d[1])]),l.length>1&&u();!g.length&&!a(h)&&u()}u()}return r}function bc(n){let e=n.map(r=>({...r,crossings:[]})),t=[];e.forEach((r,s)=>{let o=r.points.length-(r.closed?0:1);for(let a=0;a<o;a++)t.push([s,a,r.points[a],r.points[(a+1)%r.points.length]])});for(let r=0;r<t.length;r++){let[s,o,a,c]=t[r],l=c[0]-a[0],u=c[1]-a[1];for(let f=r+1;f<t.length;f++){let[d,h,g,x]=t[f],m=x[0]-g[0],p=x[1]-g[1],_=l*p-u*m;if(Math.abs(_)<1e-9)continue;let y=g[0]-a[0],v=g[1]-a[1],b=(y*p-v*m)/_,E=(y*u-v*l)/_;if(b<1e-5||b>1-1e-5||E<1e-5||E>1-1e-5)continue;let A={at:o+b,strand:s},T={at:h+E,strand:d,other:A};A.other=T,e[s].crossings.push(A),e[d].crossings.push(T)}}for(let r of e)r.crossings.sort((s,o)=>s.at-o.at);let i=[];for(let r of e)if(!(!r.crossings.length||r.crossings[0].over!==void 0)){r.crossings[0].over=!0,i.push(r);for(let s of i){let o=s.crossings.findIndex(l=>l.over!==void 0);s.crossings.forEach((l,u)=>{if(l.over!==void 0)return;l.over=s.crossings[o].over===((u-o)%2===0),l.other.over===void 0&&(l.other.over=!l.over);let f=e[l.other.strand];i.includes(f)||i.push(f)});let a=s.crossings[o];a.other.over===void 0&&(a.other.over=!a.over);let c=e[a.other.strand];i.includes(c)||i.push(c)}i.length=0}return e}var Rr=2*Math.PI,{sin:Mn,cos:Ri}=Math,{smoothstep:Hn,lerp:ts}=it,wd=5985624,Om=4275524,km=15127476,Fm=1191004,Sd=15772492,Y3=16766874;function Z3(){let e=new Uint8Array(65536),t=1949;function i(){return t=Math.imul(1664525,t)+1013904223>>>0,t/4294967296}let r=Array.from({length:256},()=>[i(),i()]),s=Array.from({length:64},i);for(let a=0;a<128;a++)for(let c=0;c<128;c++){let l=c/8,u=a/8,f=9,d=9;for(let A=Math.floor(l)-1;A<=Math.floor(l)+1;A++)for(let T=Math.floor(u)-1;T<=Math.floor(u)+1;T++){let[w,M]=r[(A&15)+(T&15)*16],S=(l-A-w)**2+(u-T-M)**2;S<f?(d=f,f=S):S<d&&(d=S)}let h=.12+.72*Hn(d-f,0,.26)+.16*i(),g=.5+.24*Ri(Rr*(c+a)/8)+.18*Mn(Rr*(c-a)/4)+.08*i(),x=c/16,m=a/16,p=Math.floor(x),_=Math.floor(m),y=Hn(x-p,0,1),v=Hn(m-_,0,1),b=(A,T)=>s[(A&7)+(T&7)*8],E=ts(ts(b(p,_),b(p+1,_),y),ts(b(p,_+1),b(p+1,_+1),y),v);e.set([h*255,g*255,E*255,255],(a*128+c)*4)}let o=new Zt(e,128,128);return o.wrapS=o.wrapT=Nt,o.generateMipmaps=!0,o.minFilter=Lt,o.magFilter=wt,o.anisotropy=4,o.needsUpdate=!0,o}function $3(n){n.uniforms.grain={value:this.grain},n.uniforms.ember=this.ember,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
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
      totalEmissiveRadiance += vec3(.01, .02, .045) * (sheen * rim * rim);`)}function K3(){let n=new nt({vertexColors:!0});return n.grain=Z3(),n.ember={value:new ht(0,0,-1,0)},n.onBeforeCompile=$3,n}function Um(n,e){let t=n.attributes.position.count;return n.setAttribute("stuff",new $e(new Float32Array(t).fill(e),1)),n}function Ks(n,e,t){let i=[],r=[],s=[],o=[],a=new Fe,c=u=>i[3*u]!==i[3*u+3]||i[3*u+1]!==i[3*u+4]||i[3*u+2]!==i[3*u+5];for(let u=0;u<=e;u++)for(let f=0;f<=n;f++){let[d,h,g,x,m]=t(f/n,u/e,u);if(i.push(d.x,d.y,d.z),a.setHex(h).multiplyScalar(g),r.push(a.r,a.g,a.b),s.push(x,m),f&&u){let p=u*(n+1)+f,_=p-n-2;c(_)&&o.push(_,_+1,p),c(p-1)&&o.push(_,p,p-1)}}let l=new Ke;return l.setIndex(o),l.setAttribute("position",new Pe(i,3)),l.setAttribute("color",new Pe(r,3)),l.setAttribute("uv",new Pe(s,2)),l.computeVertexNormals(),l}function Td(n,e,t,i=32){let r=Array.from({length:i+1},(l,u)=>n(u/i)),s=new Qn(r),o=new Hi(s,i,e,6),a=new Float32Array(o.attributes.position.count*3),c=new Fe(t);for(let l=0;l<a.length;l+=3)c.toArray(a,l);return o.setAttribute("color",new $e(a,3)),o}function Nm(n,e,t=0){let i=Hn(e,1,66),r=Hn(e,73,104),s=Mn(n)*(35+12*i-6*r+t),o=Ri(n),c=Math.max(0,o)*Hn(e,38,86)*(1.2*Ri((s+10)*.28)-s*.055),l=o*(26-4*i-8*r+t)+c;return new H(s,l,-e)}function J3(n,e,t){n.push(Ks(48,29,(o,a,c)=>{if(c===29)return[new H(0,0,-97),wd,.53,o*8,3.6];let u=-9+c/28*111,f=Rr*(o-.5),d=Nm(f,u);return d.z+=Hn(u,78,102)*(4+10*(d.x/44)**2+d.x*.08),[d,wd,.96-.37*Hn(u,79,102),o*12,u/20]}));function i(o,a){let c=ts(-1.19+.27*a,1.08-.14*a,o),l=ts(-1,75+12*Mn(Math.PI*o),a),u=Mn(o*Math.PI)*Mn(a*Math.PI);return Nm(c,l,1.25+2.35*u)}function r(o,a){let c=.23+.1*(1-Hn(a,.1,.85));return i(ts(c,.99,o),ts(.17+.18*(1-o)**3,1,a))}e.push(Ks(28,20,(o,a)=>[i(o,a),km,.84+.16*a,o*5,a*5])),n.push(Ks(22,18,(o,a)=>{let c=r(o,a);return c.y+=1.1+Mn(o*Math.PI)*Mn(a*Math.PI),[c,Om,.96,o*3.4,a*3.7]}));let s=[o=>i(0,o),o=>r(0,o),o=>r(o,0),o=>i(1,o),o=>i(o,1)];for(let o of s)t.push(Td(o,1.35,Sd));for(let o=0;o<18;o++)t.push(Td(a=>i(.047,(o+.64*a)/18),.46,Y3,3))}function j3(n,e,t){function i(o,a,c){o.push(Ks(40,c.length-1,(l,u,f)=>{let[d,h,g=1]=c[f],x=Rr*(l-.5);return[new H(h*Mn(x),.83*h*Ri(x),d),a,g,10*l,d/26]}))}i(n,km,[[24,42,.6],[18,45],[15,45],[12,43,.62],[11,41,.35],[9,43,.71],[6,44],[3,44],[0,42],[-3,35,.42],[-3,30,.4]]),i(e,Fm,[[59,43],[56,49],[52,50],[21,47],[18,45],[18,40]]);for(let[o,a]of[[21,47],[53,50]])i(t,Sd,[[o+2,a-2],[o+1.6,a+1],[o,a+2],[o-1.6,a+1],[o-2,a-2]]);let r=Ks(16,1,(o,a)=>{let c=Math.round(16*o),l=a*(c%2?4.8:13.1),u=l*Ri(o*Rr),f=37+l*Mn(o*Rr),d=47+(f-21)*3/31,h=Math.sqrt(d*d-u*u)*.83+(a?1:5);return[new H(u,h,f),c%2?12349740:16766340,1,o,a]}).toNonIndexed();r.computeVertexNormals(),r.setIndex(Array.from({length:r.attributes.position.count},(o,a)=>a)),t.push(r);function s(o,a){let c=Ri(a*.185+1.5*Mn(o*2+a*.018)),l=45+(a-52)*.14+2*Mn(3*o+a*.06)+4.5*c;return new H(l*Mn(o),l*.83*Ri(o),a)}e.push(Ks(40,56,(o,a)=>{let c=270-222*a,l=Rr*(o-.5);return[s(l,c),Fm,.8+.18*Mn(c*.185+l),o*12,c/28]})),t.push(Td(o=>s(-.36,56+210*o),1.32,Sd,72))}function Q3(n,e){let t=n===4,[i,r,s,o,a,c]=[[-32,5,-80,11.8,96,-.064],[-10,6,-84,12,101,-.006],[12,4,-80,11.4,95,.038],[32,1,-73,10.1,79,.068],[-24,-5,-17,14,104,-.43]][n],l=new H(i,r,s),u=40,f=n===0?e:0,d=t?.72:1+.077*n,h=n&&!t?e:0;return Ks(16,u,(g,x,m)=>{let p=Rr*(g-.5),_=Hn(x,.34,.56),y=Hn(x,.65,.81),v=(.34+.84*_+.51*y)*d+h*(.3+.78*_+.5*y),b=ts(v,-.055+.09*_+.19*y,f),E=t?c+(.67-e*.29)*_:c,A=Ri(b),T=Mn(b),w=Ri(E),M=Mn(E);if(g===0&&m){let X=a/u;l.x+=M*A*X,l.y-=T*X,l.z-=w*A*X}let S=X=>Math.exp(-((x-X)**2)*2200),R=S(.45)+S(.725),C=.05*Ri(44*Math.PI*x+1.4*Mn(p))*(S(.4)+S(.5)+S(.675)),P=Math.sqrt(Math.max(0,1-Math.max(0,(x-.875)/.125)**2)),L=t?.68*(1-Hn(x,0,.6)):.21*(1-Hn(x,0,.25)),F=Math.sqrt(1-Math.min(0,x/.16-1)**2),V=o*F*P*(1+L-.12*x-.08*R+C),D=Mn(p)*V,G=Ri(p)*V*1.12,N=new H(l.x+D*w+G*M*T,l.y+G*A,l.z+D*M-G*w*T),O=(.76+.24*Ri(p))*(1-.45*R+C);return[N,x>.725?Om:wd,O,g*5,x*a/16]})}function eM(){let n=new dt;n.scale.setScalar(.001);let e=[],t=[],i=[],r=[];J3(e,t,r),j3(t,i,r);let s=K3(),o=[e,t,i,r].flatMap((d,h)=>d.map(g=>Um(g,h)));n.add(new ke(Ot(o),s));let a=d=>Ot(Array.from({length:5},(h,g)=>Q3(g,d))),c=Um(a(0),0),l=[a(1/3),a(2/3),a(1)];for(let d of["position","normal"])c.morphAttributes[d]=l.map(h=>h.attributes[d]);let u=new ke(c,s);n.add(u);let f=l[2].attributes.position.array.slice(544*3,697*3);return{wrist:n,weights:u.morphTargetInfluences,pad:f,ember:s.ember.value}}var ns=.2,sr=.9,tM=.29,Ed=.4,Js=.54,ea=n=>{let e=Math.min(1,Math.max(0,n));return e*e*(3-2*e)};function Ad(n){return!(n>ns)||n>=Js?0:n<Ed?ea((n-ns)/(tM-ns)):1-ea((n-Ed)/(Js-Ed))}function Rd(n){if(!(n>=0)||n>=sr)return 0;let e=1-ea((n-Js)/(sr-Js));return(.2*ea(n/.05)+.8*ea((n-ns+.02)/.08))*e}function nM(n){return!(n>0)||n>=sr?1:n<ns?(1-n/ns)**2:n<=Js?0:ea((n-Js)/(sr-Js))**1.4}var Hm=2.45,iM=.45,rM=new H(.29,-.36,-.12),[Qr,ru,su,ou,es,Bm]=Array.from({length:6},()=>new H),sM=new Xe;function oM(n,e,t,i,r,s=Hm){let o=n.length();if(!(o>iM&&o<s)||n.z>-.6*o||(es.copy(e).negate(),es.dot(n)<.4*o))return!1;let a=it.clamp(.36+.12*o,.46,.64);r.scale=o/a,Qr.copy(n).divideScalar(r.scale).sub(rM).normalize();let c=Math.acos(it.clamp(Qr.dot(es),-1,1)),l=it.clamp(c,.72,1.02)-i;su.copy(Qr).addScaledVector(es,-Qr.dot(es)).normalize(),Qr.copy(es).multiplyScalar(Math.cos(l)).addScaledVector(su,Math.sin(l)),ru.copy(e).addScaledVector(Qr,-e.dot(Qr)).normalize(),ou.copy(Qr).negate(),su.crossVectors(ru,ou),r.quaternion.setFromRotationMatrix(sM.makeBasis(su,ru,ou));let u=es.dot(ru),f=es.dot(ou),d=-1/0;for(let h=0;h<t.length;h+=3){let g=t[h+1]*u+t[h+2]*f;g>d&&(d=g,Bm.set(t[h],t[h+1],t[h+2]))}return r.position.copy(n).sub(Bm.multiplyScalar(r.scale*.001).applyQuaternion(r.quaternion)),!0}function zm(n){let{wrist:e,weights:t,pad:i,ember:r}=eM(),s=e.clone();s.scale.x*=-1;let o=new dt;o.name="Pilot gloves",o.visible=!1,o.add(s,e),n.add(o);let a=0,c=0,l=0,u=0,f=null,d=1/0,h=new H,g=new H,x=new $t,m={scale:1,position:new H,quaternion:new $t},p=new $t().setFromEuler(new tn(-.5,.1,.5,"YXZ"));function _(A,T,w,M){let S=c*(1-M),R=S*(.5+.5*w),C=M*(1-M);A.position.set(T*(.295-.036*R-.095*M),-.435+.121*S+.052*R+.196*M+.07*C,-.316-.088*R-.131*M),A.rotation.set(.1+.075*R+.05*M,T*(.19+.08*R+.28*M),T*(.52-.32*M+.07*S*w),"YXZ"),A.scale.set(T*.001,.001,.001)}function y(A){let T=A*t.length;for(let w=0;w<t.length;w++)t[w]=Math.max(0,1-Math.abs(T-w-1))}function v(A,T,w){return x.copy(n.quaternion).invert(),h.copy(f.point).addScaledVector(f.normal,-f.travel*A).sub(n.position).applyQuaternion(x),g.copy(f.normal).applyQuaternion(x),oM(h,g,i,T,m,w)}function b(){let A=nM(d),T=Ad(d);if(!v(T,.07*T,Hm+.5))return!1;let{scale:w,position:M,quaternion:S}=m;return e.scale.setScalar(.001*w),e.quaternion.copy(S).slerp(p,.62*A),e.position.copy(M).addScaledVector(g,.085*w*Math.sqrt(A)),e.position.x+=.2*w*A,e.position.y-=.3*w*A,e.position.z+=.1*w*A,y(1-Hn(A,.25,.95)*.6),r.set(h.x,h.y,h.z,9*Rd(d)),!0}function E(){a=u=l=c=0,d=1/0,f=null,t.fill(0),o.visible=!1}return{reset:E,use(A){return A?.point?d<sr?!1:(f=A,v(0,0)?(d=l=u=0,!0):(f=null,!1)):(u=.25,!1)},update(A,T,w,M){if(!M){E();return}let S=it.clamp(T,0,.1),R=it.clamp(w/1.8,0,1);if(a=(a+S*(4+2.8*R))%Rr,c=it.damp(c,R,10,S),l=it.damp(l,u>0?1:0,u>0?18:10,S),u=Math.max(0,u-S),f&&(d+=S,(d>=sr||!b())&&(f=null,d=1/0)),o.visible=!!f||c+l>.003,!o.visible)return;let C=Math.sin(a);_(s,-1,-C,0),s.visible=c>.003,!f&&(r.w=0,_(e,1,C,l),y(Hn(l,.05,.93)))}}}var Qs=Math.PI*2,{sin:ta,cos:na}=Math,aM=.21,Ym=16,Vm={deck:"Begin rehearsal",approved:"Inspect the pair",pair:"Inspect extra cargo",extra:"Open queue",queue:"Choose an action",comparison:"Compare results",gate:"Predict delivery",trace:"Inspect events",proof:"Check receipts",contain:"Choose response",outcome:"Review response",solved:"Handover complete"},Zm=["EARLY","MIDDLE","LATE"],cM=["trace","proof","contain","outcome","solved"],St={brass:"#ffce7c",ice:"#a9e4ea",white:"#eef4f6",ivory:"#e9dfc8",ink:"#0b1a28",glass:"#06121c",line:"#2c4a5c"};function $m(n,e){return!n||n.slot==="Free"?"free":e===2||/released|observed/.test(n.label)?"spent":"held"}function lM(n,e,t,i){let r={main:"MAIN",gate:"GATE",archive:"ARCHIVE"}[n];if(n==="main"){let s=e.scene==="solved";return{title:r,tag:"REHEARSAL",lit:i||s,line:s||i?Vm[e.scene]:"Dispatch paused",note:s?"B \xD71 in your inbox":""}}return!cM.includes(e.scene)||t.length<2?{title:r,tag:"NO RECORD OPEN",lit:i,line:i?Vm[e.scene]:"Awaiting link",note:""}:{title:r,tag:"SAVED RECORD",lit:!0,note:Zm[e.row]+" TRIAL",lanes:t.map((s,o)=>({label:(o?"RIGHT":"LEFT")+"  #"+s.seq,value:n==="archive"?s.receipt==="A"||s.receipt==="B"?s.receipt+" \xD71":s.receipt.toUpperCase():s.slot==="Free"?"FREE":s.slot+" "+$m(s,e.row).toUpperCase()}))}}function hM(){let e=new Uint8Array(131072),t=4889;function i(){return t=Math.imul(1664525,t)+1013904223>>>0,t/4294967296}let r=[8,32,128].map(a=>({n:a,value:Float32Array.from({length:a*a},i)}));function s(a,c,{n:l,value:u}){let f=a*l/256,d=c*l/256,h=Math.floor(f),g=Math.floor(d),x=f-h,m=d-g,p=(_,y)=>u[_%l+y%l*l];return(p(h,g)*(1-x)+p(h+1,g)*x)*(1-m)+(p(h,g+1)*(1-x)+p(h+1,g+1)*x)*m}for(let a=0;a<256;a++){let c=i();for(let l=0;l<256;l++){let u=2*(a*256+l);e[u]=255*(.5*s(l,a,r[0])+.32*s(l,a,r[1])+.18*s(l,a,r[2])),e[u+1]=255*(.72*c+.28*i())}}let o=new Zt(e,256,256,tr);return o.wrapS=o.wrapT=Nt,o.magFilter=wt,o.minFilter=Lt,o.generateMipmaps=!0,o.anisotropy=8,o.needsUpdate=!0,o}var ia=(n,e=600)=>`${e} ${n.toFixed(1)}px Outfit, system-ui, sans-serif`;function Km(n){n(),document.fonts?.load(ia(40))?.then(n,()=>{})}function au(n,e,t,i,r,s){let o=r/2;n.beginPath(),e==="A"?n.roundRect(t-o,i-o,r,r,r*.1):n.arc(t,i,o,0,Qs),n.fillStyle=e==="A"?St.brass:St.ice,n.fill(),s&&(n.strokeStyle=s,n.lineWidth=r*.05,n.stroke()),n.fillStyle=St.ink,n.font=ia(r*.74,700),n.textAlign="center",n.fillText(e,t,i+r*.26)}var ra=1024,cu=40,Mc=26,Jm=["OPEN","TRIAL","EARLY","MIDDLE","LATE","RECORD","NONE","SAVED","HANDOVER","PENDING","COMPLETE","LEFT","RIGHT","HELD","SPENT","MAIN","GATE","ARCHIVE"],Ec={};{let n=0,e=0,t=0,i=(r,s,o,a=o)=>{n+s>ra&&(n=0,e+=t+6,t=0),Ec[r]={x:n,y:e,w:s,h:o,em:a},n+=s+6,t=Math.max(t,o)};i("order",1024,104),i("girih",1024,40);for(let r of Jm)i(r,Math.ceil(r.length*cu*.8+16),48,cu);for(let r of["A","B"])i("letter "+r,72,72);i("screw",24,24),i("scale",40,256);for(let r of["A","B"])i("report "+r,320,240);i("field",320,160)}function uM(n){n.clearRect(0,0,ra,ra);let e=(i,r)=>{let{x:s,y:o,w:a,h:c}=Ec[i];n.save(),n.translate(s,o),r(a,c),n.restore()},t=(i,r,s,o,a,c="left",l=600,u=0)=>{n.font=ia(o,l),n.letterSpacing=u*o+"px",n.textAlign=c,n.fillStyle=a,n.fillText(i,r,s),n.letterSpacing="0px"};for(let i of Jm)e(i,(r,s)=>t(i,r/2,s/2+cu*.35,cu,St.ivory,"center",600,.08));e("order",(i,r)=>{t("ORDER",34,r*.62,34,St.ink,"left",700,.1),n.fillStyle="#8b8069";for(let s of[214,618])n.fillRect(s,16,2,r-32);au(n,"A",280,r/2,60,St.ink),t("cancelled",334,r*.65,48,St.ink),au(n,"B",684,r/2,60,St.ink),t("approved",738,r*.65,48,St.ink)}),e("girih",(i,r)=>{let s=i/Mc;n.translate(i/2,r/2),n.strokeStyle=St.brass,n.lineWidth=1.7,n.globalAlpha=.7;for(let{points:o,closed:a}of iu(Mc,s,1.18))n.beginPath(),o.forEach(([c,l],u)=>u?n.lineTo(c,l):n.moveTo(c,l)),a&&n.closePath(),n.stroke()});for(let i of["A","B"])e("letter "+i,(r,s)=>t(i,r/2,s*.77,76,St.ink,"center",700)),e("report "+i,(r,s)=>{t("REPORT",26,50,28,St.ink,"left",700,.1),n.fillStyle="#8b8069",n.fillRect(26,66,r-52,3),au(n,i,84,148,112,St.ink),n.fillStyle="#57606a";for(let[o,a]of[[108,130],[138,130],[168,130],[198,78]])n.fillRect(166,o,a,7)});e("screw",i=>{n.fillStyle="#7d8b97",n.beginPath(),n.arc(i/2,i/2,i/2-1,0,Qs),n.fill(),n.fillStyle="#050a10",n.fillRect(i*.2,i/2-2,i*.6,4),n.fillRect(i/2-2,i*.2,4,i*.6)}),e("scale",(i,r)=>{n.fillStyle=St.brass;for(let s=0;s<13;s++)n.fillRect(0,4+s*(r-11)/12,s%6?16:34,3)}),e("field",(i,r)=>{n.fillStyle=St.ice;for(let[s,o]of[[0,0],[1,0],[0,1],[1,1]])n.fillRect(s?i-34:4,o?r-7:4,30,3),n.fillRect(s?i-7:4,o?r-34:4,3,30)})}function fM(){let n=document.createElement("canvas");n.width=n.height=ra;let e=n.getContext("2d");if(!e)throw new Error("Terminal labels require Canvas 2D.");let t=new jn(n);return t.colorSpace=Ct,t.premultiplyAlpha=!0,t.anisotropy=8,Km(()=>{uM(e),t.needsUpdate=!0}),t}var Gm=(n,e)=>e*Ec[n].w/Ec[n].em;function Wm(n,e,t=1){let{x:i,y:r,w:s,h:o,em:a}=Ec[n],c=new _t(e*s/a*t,e*o/a),{uv:l}=c.attributes;for(let u=0;u<4;u++)l.setXY(u,(i+l.getX(u)*s*t)/ra,1-(r+(1-l.getY(u))*o)/ra);return c.userData.mapped=!0,c}function dM(n){Object.assign(n.uniforms,this.ware),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
      attribute vec4 ware;
      uniform vec3 shift[${Ym}];
      flat varying vec3 vWare;
      varying vec2 vTile;
      varying vec3 vLook, vSpot;`).replace("#include <begin_vertex>",`#include <begin_vertex>
      transformed += shift[int(ware.w + .5)];
      vWare = ware.xyz;
      vTile = uv;
      vSpot = position;
      vLook = (cameraPosition - (modelMatrix * vec4(transformed, 1.)).xyz) * mat3(modelMatrix);`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
      uniform sampler2D relief, page;
      uniform vec3 lamp;
      uniform vec4 spill, gaze;
      uniform float halo;
      flat varying vec3 vWare;
      varying vec2 vTile;
      varying vec3 vLook, vSpot;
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
      vec2 tile = texture2D(relief, vTile * ${(1/aM).toFixed(4)}).rg;
      float kind = vWare.z, roughnessFactor = vWare.x;
      vec3 shine = vec3(0.);
      if (kind > 6.5) {
        // Engraved and filled. A faint light of its own keeps it readable.
        vec4 ink = texture2D(page, vTile);
        diffuseColor.rgb = diffuseColor.rgb * (1. - ink.a) + ink.rgb;
        shine = ink.rgb * .06;
      } else if (kind > 5.5) {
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
      } else {
        float machined = step(2.5, kind);
        roughnessFactor = clamp(roughnessFactor + (tile.r - .5) * .14 * machined + (tile.g - .5) * .16 * machined, .06, 1.);
        diffuseColor.rgb *= 1. + (tile.r - .5) * mix(.08, .3, machined);
      }
      // Light leaves the ring at its own radius, so the key face stays readable.
      float away = (distance(vSpot, spill.xyz) - halo) / (halo * .8);
      if (kind < 3.5) shine += diffuseColor.rgb * max(lamp, 0.) * spill.w * exp(-away * away) * (away < 0. ? .3 : 1.);`).replace("#include <metalnessmap_fragment>","float metalnessFactor = vWare.y;").replace("#include <emissivemap_fragment>","totalEmissiveRadiance += shine;").replace("#include <lights_physical_fragment>",`#include <lights_physical_fragment>
      if (vWare.y < .5 && (vWare.z < 1.5 || abs(vWare.z - 7.) < .5)) material.specularColor *= .3;`).replace("#include <lights_fragment_end>",`
      if (metalnessFactor > .3) {
        vec3 bounce = inverseTransformDirection(reflect(-geometryViewDir, normal), viewMatrix);
        float soft = .06 + material.roughness * .5;
        float sill = smoothstep(-soft, soft, bounce.y + .1) * smoothstep(.42 + soft, .42 - soft, bounce.y);
        float key = smoothstep(.78 - soft, .78 + soft, dot(bounce, vec3(-.42, .62, .66)));
        radiance = radiance * .85 + vec3(1., .76, .5) * (sill * (.1 + .34 * smoothstep(.3, -1., bounce.x)) + key * .85);
      }
      #include <lights_fragment_end>`)}var Xm,qm;function Cd(){let n=new nt({vertexColors:!0});return n.relief=Xm??(Xm=hM()),n.page=qm??(qm=fM()),n.ware={relief:{value:Xm},page:{value:qm},lamp:{value:new H},spill:{value:new ht},halo:{value:1},gaze:{value:new ht(0,0,.3,1)},shift:{value:Array.from({length:Ym},()=>new H)}},n.onBeforeCompile=dM,n}var Qt=(n,e,t=0,i=0,r=1)=>({tint:new Fe(n).multiplyScalar(r),roughness:e,metalness:t,kind:i});function Id(n,{tint:e,roughness:t,metalness:i,kind:r},s=0){let{position:o,normal:a}=n.attributes,c=o.count,l=new Float32Array(c*3),u=new Float32Array(c*4);if(!n.userData.mapped){let f=new Float32Array(c*2);for(let d=0;d<c;d++){let h=Math.abs(a.getX(d)),g=Math.abs(a.getY(d)),x=Math.abs(a.getZ(d));f[2*d]=h>g&&h>x?o.getZ(d):o.getX(d),f[2*d+1]=g>=h&&g>x?o.getZ(d):o.getY(d)}n.setAttribute("uv",new $e(f,2))}for(let f=0;f<c;f++)e.toArray(l,3*f),u.set([t,i,r,s],4*f);return n.setAttribute("color",new $e(l,3)),n.setAttribute("ware",new $e(u,4)),n.index||n.setIndex(Array.from({length:c},(f,d)=>d)),n.morphAttributes={},n}function Cr(n,e=36){let t=new ki(n.map(([a,c])=>new Te(a,c)),e),{uv:i}=t.attributes,r=Qs*Math.max(...n.map(([a])=>a)),s=0,o=n.map(([a,c],l)=>l?s+=Math.hypot(a-n[l-1][0],c-n[l-1][1]):0);for(let a=0;a<i.count;a++)i.setXY(a,i.getX(a)*r,o[a%n.length]);return t.userData.mapped=!0,t.rotateX(Math.PI/2)}function lu(n){let e=n.map(([t,i])=>new Te(t,i));return wi.area(e)<0&&e.reverse(),e.map((t,i)=>{let r=e[(i||e.length)-1],s=e[(i+1)%e.length],o=t.clone().sub(r).normalize(),a=s.clone().sub(t).normalize(),c=o.y+a.y,l=-o.x-a.x,u=2/(c*c+l*l);return{x:t.x,y:t.y,nx:c*u,ny:l*u}})}function zn(n,e,t,i=0,r=0){let s=[];for(let[o,a,c]of[[1,-1,3],[1,1,0],[-1,1,1],[-1,-1,2]])for(let l=0;l<=3;l++){let u=(c+l/3)*Math.PI/2;s.push([i+o*(n/2-t)+t*na(u),r+a*(e/2-t)+t*ta(u)])}return lu(s)}var pM=(n,e,t,i=32)=>lu(Array.from({length:i},(r,s)=>[n+t*na(s/i*Qs),e+t*ta(s/i*Qs)])),vi=(n,e)=>n.map(t=>new Te(t.x+t.nx*e,t.y+t.ny*e));function Ir(n,e){let t=[],i=[],r=n.length;e.forEach(([o,a],c)=>n.forEach((l,u)=>{if(t.push(l.x+l.nx*o,l.y+l.ny*o,a),!c)return;let f=c*r+u,d=c*r+(u+1)%r;i.push(f-r,f,d-r,f,d,d-r)}));let s=new Ke;return s.setAttribute("position",new Pe(t,3)),s.setIndex(i),s.computeVertexNormals(),dm(s,.6)}function rs(n,e=0,t=[]){let i=new Bt(n);return i.holes=t.map(r=>new ei(r)),new Ji(i,1).translate(0,0,e)}function js(n,e,t=.003,i=[]){return[[Ir(n,[[0,e-t],[0,0]]),rs(vi(n,-t),e,i)],Ir(n,[[-t,e],[0,e-t]])]}function is(n,e,t=.005,i=0){let r=lu(n.map(([u,f])=>[-u,f])),s=e/2,o=Math.min(...n.map(u=>u[0])),a=rs(vi(r,-t),s),c=rs(vi(r,-t),-s);c.index.array.reverse();let l=u=>{let f=(u.index?u.toNonIndexed():u).rotateY(Math.PI/2),{position:d}=f.attributes;for(let h=0;h<d.count;h++)d.setX(h,d.getX(h)*(1-i*(d.getZ(h)-o)));return f.computeVertexNormals(),f};return[[Ir(r,[[0,s-t],[0,t-s]]),a,c].map(l),[Ir(r,[[-t,s],[0,s-t]]),Ir(r,[[0,t-s],[-t,-s]])].map(l)]}function mM(n,e,t){let i=document.createElement("canvas");i.width=t,i.height=Math.round(t*e/n);let r=i.getContext("2d");if(!r)throw new Error("Terminal displays require Canvas 2D.");let s=new jn(i);s.colorSpace=Ct,s.anisotropy=8;let o=new nn({map:s,toneMapped:!1});o.color.setScalar(.68);let a=new ke(new _t(n,e),o),c=i.width,l=i.height;function u(x,m,p,_,y,{room:v=c,align:b="left",weight:E=600,tracking:A=0}={}){r.textAlign=b,r.fillStyle=y,r.font=ia(_,E),r.letterSpacing=A*_+"px";let T=r.measureText(x)?.width??0;return T>v&&(r.letterSpacing="0px",r.font=ia(_*v/T,E)),r.fillText(x,m,p),r.letterSpacing="0px",Math.min(T,v)}function f(x,m,p,_,y){[...x].reverse().forEach((v,b)=>u(v,m-(b+.5)*_*.62,p,_,y,{align:"center"}))}function d(x,m,p,_,y){if(x==="NO RECORD OPEN")return void u(x,m,p+_*.36,_,"#87a0ad",{tracking:.06});r.font=ia(_,700),r.letterSpacing=_*.06+"px";let v=(r.measureText(x)?.width??0)+_*1.1,b=_*.82;r.beginPath(),x==="SAVED RECORD"?(r.moveTo(m,p-b),r.lineTo(m+v-b*.8,p-b),r.lineTo(m+v,p-b*.2),r.lineTo(m+v,p+b),r.lineTo(m,p+b),r.closePath(),r.fillStyle=y,r.fill()):(r.roundRect(m+2,p-b,v,b*2,b),r.strokeStyle=y,r.lineWidth=3,r.stroke()),u(x,m+_*.55,p+_*.36,_,x==="SAVED RECORD"?St.ink:y,{weight:700,tracking:.06})}function h(x,m,p,_,y,v){let[,b,E]=/^([AB]) (.+)$/.exec(x)??[,"",x];b?au(r,b,m+_*.52,p-_*.35,_*1.04):x==="FREE"&&(r.beginPath(),r.arc(m+_*.5,p-_*.35,_*.4,0,Qs),r.strokeStyle=St.ice,r.lineWidth=_*.11,r.stroke());let A=b||x==="FREE"?_*1.36:0;u(E,m+A,p,_,y,{room:v-A})}function g({title:x,tag:m,line:p,note:_,lanes:y,lit:v},b){let E=v?St.brass:St.ice,A=46;r.fillStyle=St.glass,r.fillRect(0,0,c,l),r.fillStyle=St.line;let T=b?474:420,w=T+44;if(r.fillRect(T,A,2,l-2*A),b){u(x,A,l/2-12,66,St.white,{tracking:.04}),d(m,A,l/2+46,40,E),u(p,w,_?l/2-4:l/2+33,_?84:94,E,{room:c-w-A}),_&&h(_,w,l/2+66,54,St.white,c-w-A),s.needsUpdate=!0;return}if(u(x,A,A+44,62,St.white,{tracking:.04}),d(m,A,l-A-26,32,E),y){u(_,A,l/2+18,38,E,{tracking:.05});let M=(c-w-A-40)/2;y.forEach(({label:S,value:R},C)=>{let P=w+C*(M+40),[L,F]=S.split(/\s+/);u(L,P,A+38,38,St.ice,{tracking:.05}),f(F,P+M,A+38,38,St.ice),r.fillStyle=St.line,r.fillRect(P,A+62,M,2),h(R,P,l-A-16,82,St.white,M)})}else u(p,w,l/2+30,86,E,{room:c-w-A});s.needsUpdate=!0}return{mesh:a,draw:g}}function jm(n){let e=Qt(529956,.5),t=Qt(66052,.9),i=Qt(928064,.36,0,1),r=Qt(15774814,.3,1,3),s=Qt(4609122,.38,.85,3),o=Qt(10721150,.36,0,2),a=Qt(9425882,.28,0,2),c=Qt(16755526,.5,0,4,1.3),l=Qt(11137791,.5,0,4,1.5),u=Qt(16777215,.5,0,5),f=Qt(5070701,.6),d=b=>({...b,kind:b.kind===2?8:7}),h={},g=-.54;function x(b,E,A){let T=b==="main",w=T?1.42:1,M=Cd(),{shift:S,spill:R,halo:C,lamp:P}=M.ware,L=new dt;L.name="Console \u2022 "+b,L.position.set(E,0,A);let F=[],V=[],D=new Xe,G=new Xe,N=(xe,z,te,se=0,we=0)=>new Xe().makeRotationFromEuler(new tn(se,we,0,"YXZ")).setPosition(xe,z,te);function O(xe,z,te,se=0,we=0,Me=0,he=0){for(let Ce of[z].flat())Id(Ce,te,he),F.push(Ce.applyMatrix4(G.makeTranslation(se,we,Me).premultiply(xe)))}function X(xe,[z,te],se,we,Me,he,Ce,ze){O(xe,z,se,Me,he,Ce,ze),O(xe,te,we,Me,he,Ce,ze)}let j=(xe,z,te,se,we,Me,he,Ce,ze,at=.006,qe=.003,Ht=0)=>X(xe,js(zn(he,Ce,at),ze,qe),z,te,se,we,Me,Ht),ue=(xe,z,te,se,we,Me,he)=>O(xe,Ir(z,[[0,se],[0,we]]),te,Me,he),oe=(xe,z)=>z?S.value[xe].copy(z):S.value[xe].set(0,0,0),J=(xe,z,te,se)=>new H(z,te,se).applyMatrix4(new Xe().extractRotation(xe)),q=(xe,z,te,se,we,Me,he=e,Ce=0)=>O(xe,Wm(z,te),d(he),se,we,Me+6e-4,Ce);function de(xe,z,te,se,we=0,Me=0){for(let he of[-1,1])for(let Ce of[-1,1])q(xe,"screw",.0085*w,we+he*(z/2-.017*w),Me+Ce*(te/2-.017*w),se)}let pe=T?N(0,1,.05,g):N(0,1.01,.17,g),ve=.009;function Ie(xe){X(D,is([[-.25,0],[.12,0],[.12,.045],[-.25,.045]],xe+.14,.006),t,s),O(D,is([[-.23,.045],[.075,.045],[.075,.06],[-.23,.06]],xe-.02,.002).flat(),c),X(D,is([[-.245,.06],[.062,.06],[.172,.72],[-.245,.72]],xe),e,s);let z=N(0,.39,.1172,Math.atan2(.11,.66)),te=xe-.2,se=zn(te-.09,.4,.018,0,-.045);X(z,js(zn(te,.56,.018),ve,.003,[vi(se,0)]),e,s),O(z,rs(vi(se,0),.001),t),ue(z,se,t,.001,ve);for(let he=0;he<8;he++)j(z,s,s,0,.109-he*.044,.001,te-.12,.02,.0075,.004,.004);q(z,b.toUpperCase(),.052,0,.207,ve),de(z,te,.56,ve);for(let he of[-1,1]){let Ce=N(he*xe/2,.37,-.08,0,he*Math.PI/2);j(Ce,e,s,0,0,5e-4,.2,.46,.006,.018),de(Ce,.2,.46,.0065)}let we=N(xe/2+.006,.24,-.08,0,Math.PI/2);O(we,Cr([[.03,0],[.03,.012],[.025,.016],[.02,.016],[.02,.03],[.015,.034]],16),s);let Me=new As(new H(0,0,.03),new H(0,0,.075),new H(0,-.2,.05));O(we,new Hi(Me,8,.011,6),t)}function Ge(xe,z,te,se){X(pe,js(zn(xe,z,.018),ve,.003,se.map(we=>vi(we,0))),e,r,0,te),O(pe,Ir(zn(xe,z,.018),[[.0025,8e-4],[-.01,8e-4]]),t,0,te);for(let we of se)O(pe,rs(vi(we,0),.001),t,0,te),ue(pe,we,s,.001,ve,0,te);de(pe,xe,z,ve,0,te)}function B(xe,z,te){let se=(qe,Ht,Rt=T?40:28,Zi=0)=>O(pe,Cr(Ht.map(([hr,va])=>[hr*te,va*te]),Rt),qe,xe,z,ve,Zi);se(e,[[.106,0],[.106,.01]]),se(r,[[.106,.01],[.101,.015]]),se(e,[[.101,.015],[.089,.015],[.0862,.012],[.0862,-.006]]),se(t,[[.0862,.001],[.0745,.001]]),se(u,[[.0822,.001],[.0818,.004],[.0792,.004],[.0788,.001]]);let we=(qe,Ht)=>se(qe,Ht,void 0,1);we(s,[[.0745,-.006],[.0745,.024]]),we(r,[[.0745,.024],[.0745,.029],[.0695,.034],[.06,.034],[.057,.031],[.057,.028]]),we(i,[[.057,.028],[0,.028]]);let Me=[],he=qe=>{let Ht=qe*Qs/16,Rt=qe%2?.0195:qe%4?.037:.053;return[Rt*te*ta(Ht),Rt*te*na(Ht),.0283*te]};for(let qe=0;qe<16;qe++)Me.push(0,0,.034*te,...he(qe+1),...he(qe));let Ce=new Ke;Ce.setAttribute("position",new Pe(Me,3)),Ce.computeVertexNormals(),O(pe,Ce,r,xe,z,ve,1),q(pe,"OPEN",.02*w,xe,z-.106*te-.013*w,ve);let ze=new H(0,0,1).transformDirection(pe),at=new H(xe,z,ve+.034*te).applyMatrix4(pe).add(L.position);h[b]={point:at,normal:ze,travel:.0135*te},R.value.set(at.x-E,at.y,at.z-A,0),C.value=.1*te}let Y=(xe,z,te,se)=>zn(te*w,se*w,Math.min(.006,se*w/2-2e-4),xe,z-.004*w);function K(xe,z,te,se,we,Me){let he=zn(te*w,.092*w,.006);O(pe,Ir(he,[[-.0016*w,ve+5e-4],[0,ve+5e-4]]),f,xe,z);let Ce=Gm(se,.019*w);q(pe,se,.019*w,xe-te*w/2+Ce/2+.008*w,z+.029*w,ve),we.forEach((ze,at)=>q(pe,ze,.0165*w,xe+(at-(we.length-1)/2)*Me*w,z-.032*w,ve))}let ee,$;function ne(xe,z){K(xe,z,.272,"TRIAL",Zm,.086);for(let we=-1;we<=1;we++)j(pe,r,r,xe+we*.086,z+.013,ve,.003,.008,8e-4,.001,4e-4);j(pe,r,r,xe,z-.004,.001,.014,.021,.028,.003,.003,2);let te=J(pe,0,0,-.034),se=[-1,0,1].map(we=>J(pe,we*.086,0,0));ee=we=>oe(2,we===null?te:se[we])}function ie(xe,z,te,se,we,Me){K(xe,z,te,se,we,Me),j(pe,o,o,xe-Me*w/2,z-.004*w,.001,Me*w*.84,.016*w,.005,.004,.001,3);let he=J(pe,Me*w,0,0);$=Ce=>oe(3,Ce&&he)}function ae(xe,z,te,se,we=ve){let Me=zn(xe+.036,z+.036,.018);X(pe,js(Me,.008,.003,[vi(zn(xe,z,.006),0)]),t,s,0,te,we);let he=mM(xe,z,se);return he.mesh.applyMatrix4(G.makeTranslation(0,te,we+.004).premultiply(pe)),L.add(he.mesh),he}let Ee=(xe,z,te)=>X(D,is([[te-.018,z],[te-.018,z+.011],[te+.001,z+.009],[te+.005,z+.004],[te+.005,z-.012]],xe,.003),o,o);function Ae(xe,z){let te=Gm("girih",.024),se=Math.min(Mc,Math.floor(z/2/te*Mc))/Mc;j(xe,i,r,0,0,0,z,.031,.003,.001,.0012);for(let we of[-.5,.5])O(xe,Wm("girih",.024,se),d(i),we*te*se,0,.0036)}function U(xe,z){let te=N(xe*.17,1.505,-.075,-.1),se=.068,we=-.114,Me=lu([[-.045,-.158],[.045,-.158],[.045,se-.041],[.075,se-.041],[.075,se+.041],[-.075,se+.041],[-.075,se-.041],[-.045,se-.041]]),he=zn(.262,.344,.006),Ce=vi(Me,0);X(te,js(zn(.3,.382,.018),.09,.004,[vi(he,0)]),e,r,0,0,-.09),ue(te,he,r,-.004,0),O(te,rs(vi(he,0),-.004,[Ce]),i),ue(te,Me,s,-.045,-.004),O(te,rs(Ce,-.045),t),O(te,Ir(pM(0,se,.03),[[-.007,-.044],[0,-.044]]),l,0,0,0,z+5),q(te,xe<0?"LEFT":"RIGHT",.024,xe<0?-.094:-.088,.151,-.004,i),q(te,"HELD",.021,.092,se+.055,-.004,i),q(te,"SPENT",.021,.088,we,-.004,i),q(te,"scale",.17,-.0625,-.066,-.004,i);for(let ze of[-1,1])j(te,s,r,ze*.054,se,-.026,.031,.05,.016,.003,.003,z+(ze>0));j(te,s,s,0,se,-.022,.15,.082,.01,.003,.003,z+2);for(let ze of[-.024,0,.024])j(te,r,r,0,se+ze,-.012,.13,.009,.003,.002,.0015,z+2);j(te,r,r,0,se,-.028,.072,.072,.029,.006,.004,z+3),q(te,"letter A",.056,0,se,.001,r,z+3),O(te,Cr([[.037,-.028],[.037,-.004]],32),s,0,se,0,z+4),O(te,Cr([[.037,-.004],[.033,.001],[0,.001]],32),a,0,se,0,z+4),q(te,"letter B",.054,0,se,.001,a,z+4),V.push({first:z,spent:J(te,0,we-se,0),away:J(te,0,0,-.054),left:J(te,-.03,0,0),right:J(te,.03,0,0)})}function I(xe,z){let te=N(xe*.012,1.452,-.15,-.32,-xe*.2),se=xe*.236,we=zn(.38,.19,.006,se,-.014),Me=[vi(we,0)];X(te,js(zn(.464,.272,.018,se),.05,.004,Me),e,r,0,0,-.05),ue(te,we,s,-.014,0),O(te,rs(Me[0],-.014),i),q(te,"field",.172,se,-.014,-.014,i),q(te,xe<0?"LEFT":"RIGHT",.026,se-.15,.108,0),de(te,.464,.272,0,se);for(let he=0;he<6;he++)j(te,s,s,se,.066-he*.032,-.012,.376,.029,.008,.003,.004,z);["A","B"].forEach((he,Ce)=>q(te,"report "+he,.178,se,-.014,-.012,o,z+1+Ce)),V.push({first:z,away:J(te,0,0,-.03)})}function W(xe,z,te,se){let we=Math.atan(z*xe/2),Me=xe/2*(1-z*.185);for(let he of[-1,1]){let Ce=N(he*Me,te,-.09,0,he*(Math.PI/2-we));j(Ce,e,r,0,0,5e-4,.27,se,.005,.018,.002),de(Ce,.27,se,.0055)}}let Q;if(T){Ie(1.2);let xe=-.142,z=.098,te=.345,se=(Rt,Zi=0)=>[.05+Rt*ta(g)+Zi*na(g),1+Rt*na(g)-Zi*ta(g)];X(D,is([[.275,.755],[.275,.8],se(xe),se(z),[-.275,se(z)[1]],[-.275,.725],[.2,.725]],1.74,.005,.36),e,r),W(1.74,.36,.905,.27);let we=Y(-.43,0,.24,.06),Me=Y(.43,0,.27,.02);Ge(1.36,.226,-.02,[we,Me].map(Rt=>Rt.map(Zi=>({...Zi,y:Zi.y+.02}))));for(let Rt=0;Rt<9;Rt++)j(pe,s,s,-.43+(Rt-4)*.032,-.0057,.001,.013,.07,.006,.003,.003);B(0,0,.8),ie(.43,0,.285,"HANDOVER",["PENDING","COMPLETE"],.134),X(D,is([se(z+.003,0),se(z+.003,.02),se(te,.02),se(te+.012,.008),[-.235,1.12],[-.235,se(z)[1]]],1.24,.005),e,r),Q=ae(1.14,.178,.221,1440,.02);let[he,Ce]=se(xe),ze=.275-he,at=Ce-.8,qe=N(0,(Ce+.8)/2,(he+.275)/2,-Math.atan2(ze,at)),Ht=zn(1.03,.1,.006);X(qe,js(zn(1.09,.138,.018),.007,.003,[vi(Ht,0)]),e,r,0,.004),ue(qe,Ht,s,.001,.007,0,.004),q(qe,"order",.1,0,.004,8e-4,Qt(9273961,.14)),Ae(N(0,.7775,.2755),1.24),le()}else{Ie(1.12);let xe=we=>[.17+we*ta(g),1.01+we*na(g)],z=.345;X(D,is([[.232,.86],xe(-.105),xe(z),[-.275,xe(z)[1]+.004],[-.275,.725],[.18,.725]],b==="gate"?1.4:1.58,.005,.3),e,r),W(b==="gate"?1.4:1.58,.3,1.01,.44);let te=Y(-.27,0,.204,.012),se=Y(.27,0,.2,.02);Ge(1.1,.424,.121,[te,se].map(we=>we.map(Me=>({...Me,y:Me.y-.121})))),B(0,0,.56),ne(-.27,0),ie(.27,0,.272,"RECORD",["NONE","SAVED"],.1),Q=ae(.94,.22,.196,1280),Ee(.34,.92,.224),Ae(N(0,1.327,-.02),b==="gate"?.72:.96),X(D,is([[-.0205,1.29],[-.0205,1.346],[-.2,1.346],[-.2,1.29]],b==="gate"?.74:.98,.004),e,s);for(let we of[-1,1])(b==="gate"?U:I)(we,we<0?4:b==="gate"?10:7);b==="gate"&&j(N(0,1.573,-.112,-.1),s,r,0,0,0,.05,.018,.012,.003)}function le(){let xe=new Xe().makeRotationX(-Math.PI/2).setPosition(.69,0,-.1),z=(te,se)=>O(xe,Cr(se,32),te);z(e,[[.1,1.084],[.1,1.094],[.096,1.098],[.062,1.098],[.052,1.108],[.052,1.288]]),z(r,[[.052,1.288],[.056,1.291],[.056,1.296],[.052,1.299]]),z(e,[[.052,1.299],[.148,1.33],[.154,1.338],[.154,1.358]]),z(r,[[.154,1.358],[.149,1.363]]),z(t,[[.149,1.363],[.14,1.363],[.14,1.38],[0,1.38]])}let Z=new ke(Ot(F),M);for(let xe of F)xe.dispose();L.add(Z),n.add(L);let{normal:ge,travel:fe}=h[b],Se=new H(3.4,.92,-.3),ye=new H,me=1/0,Re=!1;function Be(){let xe=Re?0:Ad(me),z=Re?+(me<sr):Rd(me);S.value[1].copy(ge).multiplyScalar(-fe*xe),P.value.copy(ye).lerp(Se,z),R.value.w=.05+.55*z}let Ue;function Le(xe,z,te){Ue=lM(b,xe,z,b===te),Q.draw(Ue,T),Ue.lit?ye.set(1.05,.27,-.07):ye.set(.04,.17,.21),Be(),$(T?xe.scene==="solved":!!Ue.lanes),ee?.(Ue.lanes?xe.row:null),V.forEach((we,Me)=>{let he=Ue.lanes&&z[Me],{first:Ce,away:ze}=we;if(b==="gate"){let at=$m(he,xe.row),qe=at==="held";oe(Ce,qe?null:we.left),oe(Ce+1,qe?null:we.right),oe(Ce+2,at==="spent"?null:ze),oe(Ce+5,he&&at==="free"?null:ze);for(let[Ht,Rt]of["A","B"].entries())oe(Ce+3+Ht,he?.slot!==Rt?ze:qe?null:we.spent)}else{oe(Ce,!he||he.receipt==="Pending"?null:ze);for(let[at,qe]of["A","B"].entries())oe(Ce+1+at,he?.receipt===qe?null:ze)}})}return Km(()=>Ue&&Q.draw(Ue,T)),{update:Le,press(xe,z){return me<sr?!1:(Re=z,me=xe||z?0:ns,Be(),!0)},tick(xe){me!==1/0&&(me+=xe,me>=sr&&(me=1/0),Be())}}}let m={main:x("main",0,-.28),gate:x("gate",-4,-5.28),archive:x("archive",4,-5.28)},p=Object.values(m);function _(b,E,A){for(let T of p)T.update(b,E,A)}function y(b,E=!1,A=!1){return Object.hasOwn(m,b)&&m[b].press(E,A)}function v(b){for(let E of p)E.tick(b)}return _({scene:"deck"},[],"main"),{update:_,press:y,tick:v,anchors:h}}var Pd=Math.PI*2,{sin:ss,cos:wc}=Math,hu=166,{smoothstep:uu,lerp:Sc}=it,Qm=(n,e,t)=>new H(n,e,t);function Tc(n,e,t,i=!1,r=1){let s=[],o=[],a=[];for(let l=0;l<=e;l++)for(let u=0;u<=n;u++){let f=t(u/n,l/e);if(s.push(f.x,f.y,f.z),o.push((f.z-.3*f.x)*r/1e3,(f.y+.3*f.x)*r/1e3),!u||!l)continue;let d=s.length/3-1,h=d-n-2,g=i?d-1:h+1,x=i?h+1:d-1;a.push(h,g,d,h,d,x)}let c=new Ke;return c.setAttribute("position",new Pe(s,3)),c.setAttribute("uv",new Pe(o,2)),c.setIndex(a),c.computeVertexNormals(),c.userData.mapped=!0,c}function e1(n){let e=Cd(),{gaze:t,lamp:i}=e.ware,r=Qt(15774814,.3,1,3),s=Qt(15774814,.22,1,3),o=Qt(529956,.5),a=Qt(66052,.9),c=Qt(928064,.24,0,1),l=Qt(14208178,.3,0,2),u=Qt(16777215,.5,0,5),f=Qt(16777215,.1,0,6),d=[],h=(M,S)=>(d.push(Id(S,M)),S);function g(M,S){h(M,Cr(S,48).rotateX(-Math.PI/2))}function x(M,S,R=40){h(M,Cr(S,R).translate(0,hu,0))}function m(M,S,R,C=r){let P=Array.from({length:R+1},(L,F)=>M(F/R));h(C,new Hi(new Qn(P),R,S,5))}g(a,[[138,0],[138,3]]),g(o,[[146,3],[146,18]]),g(r,[[146,18],[142,22]]),g(o,[[142,22],[116,34],[112,34],[112,24]]),g(a,[[112,26],[84,26]]),g(u,[[105,26],[104,30],[98,30],[97,26]]),g(o,[[86,26],[86,58],[83,62],[79,62],[66,46]]);let p=M=>172-84*M**1.4;function _(M){return M<.34?120*Math.sqrt(1-((.34-M)*2.62)**2):120*Math.max(0,1-((M-.34)/.66)**1.9)**.84}function y(M,S,R=0){let C=_(M)+R*Math.min(1,(1-M)*6);return Qm(C*ss(S),p(M)+C*1.03*wc(S),112-345*M)}let v=M=>Sc(1.18,.3,uu(M,-.05,.9))+.16*ss(Math.PI*Math.min(1,M*1.7));h(c,Tc(22,20,(M,S)=>y(S,(2*M-1)*v(S),2.2),!0,2.1));let b=M=>M<.5?_(M):Sc(_(.5),16,uu(M,.42,1.3));function E(M,S,R,C,P,L,F){let V=G=>{let N=Sc(S,R,G);return{s:N,r:b(N),a:Sc(C,P,G),w:L*ss(Math.PI*(.04+.96*G)**.62)**.8}},D=(G,N,O=0)=>{let{s:X,r:j,a:ue,w:oe}=V(G),J=ue+N*oe/Math.max(j,34),q=j+F*(1-.6*G)+O;return Qm(M*q*ss(J),p(X)+q*1.03*wc(J),112-345*X)};h(l,Tc(9,18,(G,N)=>D(N,2*G-1,8*Math.sqrt(Math.max(0,1-(2*G-1)**2))*(1-.5*N)),M>0)),h(l,Tc(2,10,(G,N)=>D(N,2*G-1,-2.5),M<0));for(let G of[-1,1])m(N=>D(N,G),1.9,18);m(G=>D(.05+.85*G,.1-.25*G,7.6*(1-.5*G)),.75,10,r)}for(let M of[-1,1]){let S=M>0;h(l,Tc(22,20,(C,P)=>y(P,M*Sc(v(P),Math.PI,C)),S)),m(C=>y(C*.96,M*v(C*.96),2),2.4,28),E(M,.4,1.3,1.7,2.02,27,5),E(M,.33,1.13,1.5,1.66,33,13),E(M,.27,.92,1.24,1.3,38,21);let R=(C,P)=>y(.24+.058*wc(Pd*C)*P,M*(2.24+.13*ss(Pd*C)*P),1.6);h(a,Tc(14,1,R,S)),m(C=>R(C,1),2,14);for(let C=-2;C<=2;C++){let P=Math.sqrt(1-(C/2.9)**2);m(L=>y(.24+.058*C/2.9,M*(2.24+.13*P*(2*L-1)),2),1.2,4)}}x(o,[[70,88],[70,119]]),x(r,[[70,119],[66,123]]),x(o,[[66,123],[57,123]]),x(r,[[57,123],[54,119],[54,109]]),x(a,[[54,114],[52,110],[49,110]]),x(s,[[50.5,108],[50,111.5],[47.5,111.5],[46.5,108]]);for(let M=0;M<12;M++){let S=M%3===0,R=new ut(S?2:1.4,S?7:4,2).translate(0,61.5,122.6);h(r,R.rotateZ(M*Pd/12).translate(0,hu,0))}let A=Cr([[47.5,108.5],[38,111],[25,113],[12,114],[0,114.3]],40).translate(0,hu,0);for(let M=0;M<A.attributes.uv.count;M++){let{position:S,uv:R}=A.attributes;R.setXY(M,S.getX(M)/47.5,(S.getY(M)-hu)/47.5)}h(f,A);let T=new ke(Ot(d),e);for(let M of d)M.dispose();T.name="Guide \u2022 charging perch",T.position.set(.69,1.38,-.38),T.rotation.y=-1.24,T.scale.setScalar(.001),T.castShadow=T.receiveShadow=!0,n.add(T);function w(M,S){let R=S?.alert??0,C=S?.dawn??.5;t.value.set(.16+.07*ss(M*.71)*ss(M*.36),.03+.035*ss(M*.91)-.05*R,.3+.07*uu(C,.5,1)-.13*R+.008*wc(M*1.64),1+.25*uu(C,.5,1));let P=.82+.1*wc(M*.8);i.value.set(1.3*P,.3*P,-.12*P)}return w(0),{update:w}}function gM(){let e=new Uint8Array(262144),t=317;function i(){return t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296-.5}for(let s=0;s<256;s++){let o=i()*36,a=s*Math.PI*2/256;for(let c=0;c<256;c++){let l=c*Math.PI*2/256,u=o+45*i(),f=Math.sin(3*l+Math.cos(5*a))*Math.sin(7*a+2*Math.sin(l)),d=4*(s*256+c);e[d]=128+u,e[d+1]=190+u+23*f,e[d+3]=255}}let r=new Zt(e,256,256);return r.wrapS=r.wrapT=Nt,r.magFilter=wt,r.minFilter=Lt,r.generateMipmaps=!0,r.anisotropy=4,r.needsUpdate=!0,r}var du=`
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
`;function pu(n,e=""){return n.replace("#include <lights_fragment_begin>",st.lights_fragment_begin.replace("#if ( NUM_DIR_LIGHTS > 0 )",`vec3 lampGlare = reflectedLight.directSpecular, lampWash = reflectedLight.directDiffuse;
#if ( NUM_DIR_LIGHTS > 0 )`).replace("getDirectionalLightInfo( directionalLight, directLight );",`
      getDirectionalLightInfo( directionalLight, directLight );
      directLight.color *= windowSun( vPlace, inverseTransformDirection( directLight.direction, viewMatrix ) );`).replace("#if ( NUM_RECT_AREA_LIGHTS > 0 )",e+`
#if ( NUM_RECT_AREA_LIGHTS > 0 )`))}function vM(n){let e=gM(),t=new nt({vertexColors:!0,metalness:1,roughness:1,roughnessMap:e,bumpMap:e,bumpScale:.3});return t.onBeforeCompile=i=>{Object.assign(i.uniforms,n),i.vertexShader=i.vertexShader.replace("void main() {",`
        attribute vec4 finish;
        varying vec4 vFinish;
        varying vec3 vPlace;
        void main() {
          vFinish = finish;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vPlace = (modelMatrix * vec4(transformed, 1.)).xyz;`),i.fragmentShader=pu(i.fragmentShader.replace("void main() {",`
        uniform float service, siren, homing, daylight;
        uniform vec3 skylight, bounce;
        varying vec4 vFinish;
        varying vec3 vPlace;
        ${du}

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
        reflectedLight.directDiffuse = lampWash + (reflectedLight.directDiffuse - lampWash) * daylight;`).replace("windowSun( vPlace","hallSun( vPlace")},t}function Dd({half:n,spring:e,radius:t,turn:i,apex:r},s=12,o=12,a=3){let c=n-t,l=Math.cos(i),u=Math.sin(i),f=c+t*l,d=e+t*u,h=-f,g=r-d,x=-(h*h+g*g)/(2*(h*l+g*u)),m=f-x*l,p=d-x*u,_=Math.atan2(r-p,-m),y=[];for(let v=0;v<=s;v++){let b=_+(i-_)*v/s;y.push({x:m+x*Math.cos(b),y:p+x*Math.sin(b),nx:Math.cos(b),ny:Math.sin(b)})}y[0].x=0;for(let v=1;v<=o;v++){let b=i*(1-v/o);y.push({x:c+t*Math.cos(b),y:e+t*Math.sin(b),nx:Math.cos(b),ny:Math.sin(b)})}for(let v=1;v<=a;v++)y.push({x:n,y:e*(1-v/a),nx:1,ny:0});return y}var Ld=(n,e)=>Dd({half:n,spring:e-.86*n,radius:.62*n,turn:1.01,apex:e},4,5,1);function fu(){let n=[],e=[],t=[],i=[],r=[],s=[];function o(m,p,_,y,v,b,E,A=1,T=1){n.push(p,_,y),e.push(v,b,E);let w=Math.abs(v),M=Math.abs(b),S=Math.abs(E);return w>=M&&w>=S?t.push(y,_):M>=S?t.push(p,y):t.push(p,_),i.push(m.r,m.g,m.b,A),r.push(m.metal,m.rough,m.service*T,m.siren),n.length/3-1}function a(m,p,_,y,v,b,E=1,A=1){let T=y[0]-p[0],w=y[1]-p[1],M=y[2]-p[2],S=v[0]-_[0],R=v[1]-_[1],C=v[2]-_[2],P=w*C-M*R,L=M*S-T*C,F=T*R-w*S,V=Math.hypot(P,L,F);if(V<1e-9)return;let D=P*b[0]+L*b[1]+F*b[2]<0,G=(D?-1:1)/V;P*=G,L*=G,F*=G;let N=(X,j)=>typeof X=="number"?X:X[j],O=o(m,...p,P,L,F,N(E,0),N(A,0));o(m,..._,P,L,F,N(E,1),N(A,1)),o(m,...y,P,L,F,N(E,2),N(A,2)),o(m,...v,P,L,F,N(E,3),N(A,3)),D?s.push(O,O+2,O+1,O,O+3,O+2):s.push(O,O+1,O+2,O,O+2,O+3)}function c(m,p,_,y=1,v=y,b=1,E=1){let A=n.length/3,T=null;p.forEach((w,M)=>{let S=_[M];if(o(m,...w,y,b),o(m,...S,v,E),!M)return;let R=p[M-1],C=_[M-1];if(T===null){let L=S[0]-R[0],F=S[1]-R[1],V=S[2]-R[2],D=C[0]-w[0],G=C[1]-w[1],N=C[2]-w[2],O=(F*N-V*G)*w[3]+(V*D-L*N)*w[4]+(L*G-F*D)*w[5];Math.abs(O)>1e-12&&(T=O<0)}let P=A+2*M;T?s.push(P-2,P+1,P,P-2,P-1,P+1):s.push(P-2,P,P+1,P-2,P+1,P-1)})}function l(m,p,_,y,v,b,E,A="",T=1){let w={r:[[_,y,b],[_,v,b],[_,v,E],[_,y,E],[1,0,0]],l:[[p,y,b],[p,y,E],[p,v,E],[p,v,b],[-1,0,0]],t:[[p,v,b],[p,v,E],[_,v,E],[_,v,b],[0,1,0]],b:[[p,y,b],[_,y,b],[_,y,E],[p,y,E],[0,-1,0]],f:[[p,y,E],[_,y,E],[_,v,E],[p,v,E],[0,0,1]],k:[[p,y,b],[p,v,b],[_,v,b],[_,y,b],[0,0,-1]]};for(let M in w)A.includes(M)||a(m,...w[M],T)}function u(m,p,_,y,v=8,b=!1){let E=[_[0]-p[0],_[1]-p[1],_[2]-p[2]],A=Math.hypot(...E);E.forEach((P,L)=>{E[L]=P/A});let T=Math.abs(E[1])>.9?[1,0,0]:[0,1,0],w=[E[1]*T[2]-E[2]*T[1],E[2]*T[0]-E[0]*T[2],E[0]*T[1]-E[1]*T[0]],M=1/Math.hypot(...w);w.forEach((P,L)=>{w[L]=P*M});let S=[E[1]*w[2]-E[2]*w[1],E[2]*w[0]-E[0]*w[2],E[0]*w[1]-E[1]*w[0]],R=[],C=[];for(let P=0;P<=v;P++){let L=Math.cos(P*2*Math.PI/v),F=Math.sin(P*2*Math.PI/v),V=[0,1,2].map(D=>L*w[D]+F*S[D]);R.push([p[0]+y*V[0],p[1]+y*V[1],p[2]+y*V[2],...V]),C.push([_[0]+y*V[0],_[1]+y*V[1],_[2]+y*V[2],...V])}if(c(m,R,C),b)for(let[P,L]of[[R,-1],[C,1]])for(let F=1;F<v-1;F+=2){let V=E.map(D=>D*L);a(m,P[0].slice(0,3),P[F].slice(0,3),P[F+1].slice(0,3),P[Math.min(F+2,v)].slice(0,3),V)}}function f(m,p,_,y){for(let v=1;v<m.length;v++){let b=m[v-1],E=m[v];if(!E.m)continue;let A=E.x-b.x,T=E.r-b.r,w=Math.hypot(A,T),M=[],S=[];for(let R=0;R<=y;R++){let C=Math.cos(R*2*Math.PI/y),P=Math.sin(R*2*Math.PI/y),L=[T/w,-A/w*P,-A/w*C];M.push([b.x,p+b.r*P,_+(b.z??0)+b.r*C,...L]),S.push([E.x,p+E.r*P,_+(E.z??0)+E.r*C,...L])}c(E.m,M,S,b.shade??1,E.shade??1,E.lit?.[0]??1,E.lit?.[1]??1)}}function d(m,p,_,{faces:y=[-1,1],scale:v=null}={}){for(let b of y){let[E,A]=_[0];for(let[T,w,M,S=1]of _.slice(1)){let R=T-E,C=w-A,P=Math.hypot(R,C),L=[],F=[];m.forEach((V,D)=>{let[G,N]=v?v(V,D):[1,1],O=V.x?V.nx:0,X=V.x?V.ny:1/V.ny,j=[-V.nx*C/P,-V.ny*C/P,b*R/P];L.push([V.x+E*G*O,V.y+E*G*X,p+b*A*N,...j]),F.push([V.x+T*G*O,V.y+T*G*X,p+b*w*N,...j])}),M&&c(M,L,F,S),E=T,A=w}}}function h(m,p,_,y,v,b){let E=p.length,A=C=>{let P=p[(C+E)%E],L=p[(C+1)%E],F=Math.hypot(L[0]-P[0],L[1]-P[1]);return[(P[1]-L[1])/F,(L[0]-P[0])/F]},T=p.map(([C,P,L=0],F)=>{let V=A(!_&&!F?0:F-1),D=A(!_&&F===E-1?F-1:F),G=V[0]+D[0],N=V[1]+D[1],O=Math.hypot(G,N);G/=O,N/=O;let X=v/2/Math.max(.34,G*D[0]+N*D[1]);return[[-1,0],[-.56,1],[.56,1],[1,0]].map(([j,ue])=>y(C+j*X*G,P+j*X*N,ue*(b+L)))}),[w,M]=p[0],S=y(w,M,0),R=y(w,M,1).map((C,P)=>C-S[P]);for(let C=0;C<(_?E:E-1);C++){let P=T[C],L=T[(C+1)%E];for(let F=0;F<3;F++)a(m,P[F],L[F],L[F+1],P[F+1],R)}}function g(m,p,_,y,v,b){for(let{points:E,closed:A,crossings:T}of p){let w=[],M=E.length-(A?0:1);for(let S=0;S<M;S++){let[R,C]=E[S],[P,L]=E[(S+1)%E.length],F=.72*y/Math.hypot(P-R,L-C);w.push([R,C,0]);let V=0;for(let{at:D,over:G}of T){if(Math.floor(D)!==S)continue;let N=D-S,O=G?b:-b;for(let X of[Math.max(N-F,V+.02),Math.min(N+F,.985)])X<=V||(w.push([R+X*(P-R),C+X*(L-C),O]),V=X)}}A||w.push([...E.at(-1),0]),h(m,w,A,_,y,v)}}function x(){let m=new Ke,p=n.length/3,_=new Int8Array(4*p);for(let b=0;b<p;b++)for(let E=0;E<3;E++)_[4*b+E]=Math.round(127*e[3*b+E]);let y=new Uint16Array(4*p),v=new Uint8Array(4*p);for(let b=0;b<4*p;b++)y[b]=65535*i[b]+.5,v[b]=255*Math.min(1,r[b])+.5;return m.setIndex(s),m.setAttribute("position",new Pe(n,3)),m.setAttribute("normal",new $e(_,4,!0)),m.setAttribute("uv",new Pe(t,2)),m.setAttribute("color",new $e(y,4,!0)),m.setAttribute("finish",new $e(v,4,!0)),m}return{face:a,strip:c,box:l,rod:u,turned:f,sweep:d,strap:h,weave:g,finish:x}}function t1(n){let e=new dt;e.name="Perch \u2022 observation gallery";let t={service:{value:1},siren:{value:0},homing:{value:0},daylight:{value:.3},skylight:{value:new Fe},bounce:{value:new Fe}},i=vM(t),r=(B,Y,K,ee=0,$=0)=>{let{r:ne,g:ie,b:ae}=new Fe(B);return{r:ne,g:ie,b:ae,metal:Y,rough:K,service:ee/8,siren:$}},s=r(329999,.3,.74),o=r(1713202,.5,.5),a=r(923169,.42,.58),c=r(3556954,.7,.4),l=r(666211,.3,.36),u=r(14721098,.94,.28),f=r(9328176,.85,.4),d=r(16754243,.2,.4,.5),h=r(16752955,.1,.4,4.6),g=r(8117478,.1,.4,1.1),x=r(2821385,.2,.3,0,1),m=(B,Y=16752955)=>r(Y,.1,.5,B),p={half:7.42,spring:3.6,radius:1.6,turn:1.45,apex:5.57},_=Dd(p,14,12,2),v=Dd({half:7.74,spring:2.3,radius:2.9,turn:1.309,apex:6.05},14,14,5),b=B=>{let Y=1;for(;Y<v.length-1&&v[Y].x<B;)Y++;let K=v[Y-1],ee=v[Y];return K.y+(ee.y-K.y)*(B-K.x)/(ee.x-K.x)+.22},E={rise:.66,run:.92,width:Math.hypot(.66,.92)};function A(B,Y,K){let ee=Y/E.width,$=-K*E.run/E.width;return[B.x+(E.rise*ee+$)*B.nx,B.y+(E.rise*ee+$)*B.ny,-7.42+E.run*ee+K*E.rise/E.width]}let T=fu(),w=fu(),M=fu(),S=fu();function R(){let B=r(16754243,.2,.4,.3);w.sweep(_,-7.7,[[.02,0],[.02,.046,s],[.008,.058,f],[.008,.084,B],[-.006,.1,u],[-.004,.15,a],[.012,.18,f],[0,.2,u],[0,.225,u],[.02,.245,f],[.02,.28,s],[.075,.28,s],[.088,.292,u],[.104,.292,u],[.115,.28,f],[.62,.28,a]]);let Y=_.filter($=>$.y>3.6);for(let[$,ne,ie,ae,Ee]of[[0,.05,f,0,.035],[.05,.085,u,.035,.035],[.085,.12,f,.035,0],[.12,.2,s,0,0],[.2,.214,u,.006,.006],[.214,.93,a,0,0],[.93,.944,u,.006,.006],[.944,1.02,s,0,0],[1.02,1.06,f,0,.04],[1.06,1.1,u,.04,.04],[1.1,1.132,f,.04,0]]){let Ae=(U,I)=>Y.map(W=>{let Q=(Ee-ae)/(ne-$),le=E.rise/E.width,Z=E.run/E.width,ge=1/Math.hypot(1,Q),fe=-Q*ge;return[...A(W,U,I),W.nx*(fe*le-ge*Z),W.ny*(fe*le-ge*Z),fe*Z+ge*le]});w.strip(ie,Ae($,ae),Ae(ne,Ee))}let K=[],ee=[];for(let $ of Y){let[ne,ie]=A($,E.width,0);K.push([ne,ie,-6.47,0,0,-1]),ee.push([ne,Math.min(ie,ne<5.85?b(ne):5.2),-6.47,0,0,-1])}w.strip(s,K,ee);for(let $ of[4.35,5.5]){let ne=Y.findIndex(Ee=>Ee.x>$),ie=Y[ne],ae=(Ee,Ae,U)=>A({x:ie.x+Ee*ie.ny,y:ie.y-Ee*ie.nx,nx:ie.nx,ny:ie.ny},Ae,U);w.strap(f,[[-.27,.566],[.27,.566]],!1,ae,.15,.03),w.strap(h,[[-.21,.566],[.21,.566]],!1,ae,.045,.042)}}function C(){let{half:ee,spring:$,radius:ne,turn:ie,apex:ae}=p,Ee=ee-ne+ne*Math.cos(ie),Ae=$+ne*Math.sin(ie),U=-(Ee*Ee+(ae-Ae)**2)/(2*((ae-Ae)*Math.sin(ie)-Ee*Math.cos(ie))),I=Ee-U*Math.cos(ie),W=Ae-U*Math.sin(ie),Q=(ye,me,Re)=>{let Be=(Math.abs(ye)-I)/U,Ue=Math.sqrt(1-Be*Be);return A({x:ye,y:W+U*Ue,nx:Math.sign(ye)*Be,ny:Ue},me+.566,Re)},le=[0,-.81,.58],Z=ye=>Math.abs(ye)<2.94?.5:.5*(3.48-Math.abs(ye))/(3.48-2.94),ge=[-3.48,-2.94,-2.2,-1.47,-.73,0,.73,1.47,2.2,2.94,3.48];for(let ye=1;ye<ge.length;ye++){let me=ge[ye-1],Re=ge[ye];T.face(l,Q(me,-Z(me),.012),Q(Re,-Z(Re),.012),Q(Re,Z(Re),.012),Q(me,Z(me),.012),le)}let fe=(ye,me,Re)=>Q(ye,me,Re+.012),Se=[[-2.94,-.5],[0,-.5],[2.94,-.5],[3.48,0],[2.94,.5],[0,.5],[-2.94,.5],[-3.48,0]];T.strap(u,Se,!0,fe,.05,.062),T.strap(f,Se.map(([ye,me])=>[ye*.985,me*.885]),!0,fe,.016,.022),T.weave(u,bc(iu(7,.84,1.12)),(ye,me,Re)=>fe(ye,1.05*me,Re),.042,.036,.016);for(let ye of[-1,1])T.strap(f,[[ye*2.955,-.445],[ye*2.955,.445]],!1,fe,.03,.058);for(let ye=-3;ye<=3;ye++){let me=Ai(8,ye?.062:.078,ye*.84,0,Math.PI/8);T.strap(ye?f:u,me,!0,fe,.022,.03),T.face(ye?d:g,...[1,3,5,7].map(Re=>fe(...me[Re],.012)),le)}for(let ye of[-1,1])T.strap(u,Ai(4,.1,ye*3.16,0),!0,fe,.024,.03)}function P(){T.box(a,-7.5,7.5,0,.284,-8.1,-7.57,"bk"),T.box(c,-7.5,7.5,.262,.312,-8.12,-7.545,"k"),T.box(u,-7.5,7.5,.292,.311,-7.545,-7.522,"k");for(let B=-6;B<=6;B++){let Y=B*1.18;T.box(o,Y-.55,Y+.55,.055,.235,-7.57,-7.525,"kb"),T.box(f,Y-.16,Y+.16,.1,.18,-7.525,-7.5,"k"),T.box(h,Y-.132,Y+.132,.122,.158,-7.5,-7.485,"k")}for(let[B,Y,K,ee]of[[.99,.038,u,20],[.923,.016,f,8],[.48,.017,c,8]])T.rod(K,[-7.78,B,-7.35],[7.78,B,-7.35],Y,ee);for(let B=-5;B<=5;B++){let Y=B*1.516;T.rod(o,[Y,0,-7.35],[Y,.982,-7.35],.032,8);for(let[K,ee,$,ne]of[[0,.035,.11,a],[.035,.1,.066,c],[.14,.026,.07,u],[.87,.1,.046,f]])T.rod(ne,[Y,K,-7.35],[Y,K+ee,-7.35],$,10,K<.87);T.rod(f,[Y-.058,.99,-7.35],[Y+.058,.99,-7.35],.048,14);for(let K of[-1,1])T.rod(u,[Y+K*.046,.99,-7.35],[Y+K*.067,.99,-7.35],.052,16,!0)}}function L(B,Y,K){let ee=({y:$,x:ne})=>{let ie=Math.exp(-((($-4.3)/1.25)**2)),ae=Math.max(0,1-$/.9);return[.86+.75*ie*(ne>4?1:0)+.1*ae,1+.28*ae*ae-.2*Math.max(0,1-ne/7)]};if(B.sweep(v,Y,[[.055,0],[.055,.042,s,.5],[.012,.056,f],[0,.07,u],[0,.088,u],[.012,.1,f],[.012,.2,o],[.045,.252,c],[.05,.262,u],[.07,.262,u],[.08,.25,s,.5],[.1,.25,s,.5],[.108,.268,f],[.36,.268,o],[.372,.25,s,.5],[.392,.25,u],[.402,.232,s,.5],[.72,.2,a,.7]],{scale:ee}),B.box(f,7.735,7.8,.92,2.2,Y-.058,Y+.058,"r"),B.box(h,7.726,7.74,1,2.12,Y-.017,Y+.017,"r"),B.box(c,7.7,8.05,0,.13,Y-.4,Y+.4,"br"),B.box(u,7.712,8.05,.13,.152,Y-.385,Y+.385,"br"),!!K)for(let $=1;$<v.length;$++){let ne=v[$-1],ie=v[$],ae=Math.hypot(ie.x-ne.x,ie.y-ne.y),Ee=Math.max(1,Math.round(ae/.42));for(let Ae=0;Ae<Ee;Ae++){let U=(Ae+.16)/Ee,I=(Ae+.84)/Ee;if(ne.y+(ie.y-ne.y)*U<.3)continue;let[W,Q]=ee(ne),[le,Z]=ee(ie);for(let ge of[-1,1]){let fe=(ye,me)=>{let Re=W+(le-W)*ye,Be=Q+(Z-Q)*ye,Ue=ne.nx+(ie.nx-ne.nx)*ye,Le=ne.ny+(ie.ny-ne.ny)*ye;return[ne.x+(ie.x-ne.x)*ye+me*Re*Ue,ne.y+(ie.y-ne.y)*ye+me*Re*Le,Y+ge*(.268*Be+.006)]},Se=.1/ae;B.face(x,fe(U,.17),fe(I,.17),fe(I+Se,.235),fe(U+Se,.235),[0,0,ge])}}}}let F=[[0,0],[.02,.3],[.09,.58],[.24,.82],[.5,1]];function V(B,Y,K,ee){let $=(K-Y)/ee,ne=.28,ie=.27,ae=m(2.6,3021586);for(let Ee=0;Ee<3;Ee++){let Ae=7.98-Ee*ie,U=Ae-ie,I=3.2+Ee*ne,W=I+ne,Q=Z=>Ae-ie*(1-Math.sqrt(Math.max(0,1-Z*Z))),le=Ee%2?ee+1:ee;for(let Z=0;Z<le;Z++){let ge=Y+(Z-Ee%2/2)*$;for(let fe of[0,1]){let Se=ye=>Math.min(K,Math.max(Y,ge+(fe?1-ye:ye)*$));if(!(Math.abs(Se(0)-Se(.5))<1e-6)){for(let ye=1;ye<F.length;ye++){let[me,Re]=F[ye-1],[Be,Ue]=F[ye],Le=I+Re*ne*.93,xe=I+Ue*ne*.93;B.face(ae,[U,Le,Se(me)],[U,xe,Se(Be)],[Q(Ue),xe,Se(.5)],[Q(Re),Le,Se(.5)],[-1,.2,0],[1,1,.5,.5],[.06,.06,(1-Ue)**2,(1-Re)**2]),B.face(o,[U,Le,Se(me)],[U,xe,Se(Be)],[U,W,Se(Be)],[U,W,Se(me)],[-1,0,0],[.7,.7,1,1]);let z=te=>te-.055*(1-te);me&&B.face(f,[U-.004,Le,Se(me)],[U-.004,xe,Se(Be)],[U-.004,xe+.016,Se(z(Be))],[U-.004,Le+.008,Se(z(me))],[-1,0,0])}B.face(ae,[U,I,Se(0)],[Ae,I,Se(.5)],[Ae,I,Se(0)],[Ae,I,Se(0)],[0,-1,0],.8,[.1,.5,.3,.3]),!fe&&Se(0)>Y&&B.box(u,U-.012,U+.016,I-.02,I+.03,Se(0)-.012,Se(0)+.012,"r")}}}}}function D(B,Y,K,ee,$){V(B,Y,K,ee),B.box(o,7.1,8.42,4.04,4.16,Y,K,"r"),B.box(u,7.088,7.1,4.16-.034,4.16-.012,Y,K,"r"),B.box(f,7.088,7.1,4.052,4.064,Y,K,"r");let ie=Math.max(2,Math.round((K-Y)/.82));for(let I=0;I<=ie;I++){let W=Y+.05+(K-Y-.1)*I/ie;B.rod(c,[7.16,4.16,W],[7.16,4.16+.92,W],.015,6),B.box(f,7.125,7.195,4.16,4.16+.04,W-.035,W+.035,"b"),I&&I%2&&B.box(h,7.078,7.09,4.082,4.108,W-.12,W+.12,"r")}for(let[I,W,Q]of[[.92,.024,u],[.62,.011,f],[.32,.011,f]])B.rod(Q,[7.16,4.16+I,Y+.03],[7.16,4.16+I,K-.03],W,6);B.face(a,[8.34,4.16,Y],[8.34,4.16,K],[8.34,6.4,K],[8.34,6.4,Y],[-1,0,0]);let ae=Math.max(2,Math.round((K-Y)/.8));for(let I=1;I<ae;I++){let W=Y+(K-Y)*I/ae;Math.abs(W-$)>.55&&B.box(o,8.28,8.34,4.16,6.2,W-.03,W+.03,"rb")}let Ee=Ld(.36,1.72),Ae=m(1),U=I=>.06+.78*(I/1.72)**2;for(let I of[-1,1])for(let W=1;W<Ee.length;W++){let Q=Ee[W-1],le=Ee[W],Z=(ge,fe,Se)=>[fe,4.16+ge.y+Se*(ge.x?ge.ny:1),$+I*(ge.x+(ge.x?Se*ge.nx:0))];for(let[ge,fe]of W===Ee.length-1?[[0,.33],[.33,.66],[.66,1]]:[[0,1]]){let Se={...Q,y:le.y+(Q.y-le.y)*fe},ye={...le,y:le.y+(Q.y-le.y)*ge};B.face(Ae,Z(Se,8.33,0),Z(ye,8.33,0),[8.33,4.16+ye.y,$],[8.33,4.16+Se.y,$],[-1,0,0],.5,[U(Se.y),U(ye.y),U(ye.y)*1.25,U(Se.y)*1.25])}B.face(f,Z(Q,8.3,0),Z(le,8.3,0),Z(le,8.3,.06),Z(Q,8.3,.06),[-1,0,0])}for(let I of[$-.18,$,$+.18])B.box(a,8.29,8.33,4.16,4.16+1.66,I-.01,I+.01,"rb");B.box(a,8.29,8.33,4.16+.82,4.16+.85,$-.36,$+.36,"r"),B.face(s,[5.95,5.36,Y],[5.95,5.36,K],[8.42,6.34,K],[8.42,6.34,Y],[0,-1,0],.35)}function G(){w.box(s,7.99,8.42,3.2,6.4,-3.99,-3.45,"rl"),w.face(s,[8.42,3.2,-7.42],[8.42,3.2,-3.4],[8.42,6.42,-3.4],[8.42,6.42,-7.42],[-1,0,0],.5),w.face(a,[7.47,3.2,-7.36],[8.42,3.2,-7.36],[8.42,6.42,-7.36],[7.47,6.42,-7.36],[0,0,1],.7),w.face(s,[0,6.42,-7.4],[8.42,6.42,-7.4],[8.42,6.42,-3.4],[0,6.42,-3.4],[0,-1,0],.5),M.face(s,[0,6.42,-3.5],[8.42,6.42,-3.5],[8.42,6.42,3.84],[0,6.42,3.84],[0,-1,0],.5),M.face(s,[8.42,0,-3.99],[8.42,0,3.84],[8.42,6.42,3.84],[8.42,6.42,-3.99],[-1,0,0],.5),M.face(s,[7.98,3.2,1.45],[8.42,3.2,1.45],[8.42,3.2,3.84],[7.98,3.2,3.84],[0,-1,0],.5);for(let K of[1.46,1.98])M.box(a,7.95,8.42,0,6.4,K-.012,K+.012,"rtb");let B=[],Y=[];for(let K of _){let[ee,$]=A(K,E.width,0);B.push([ee,$,-6.52,0,0,1]),Y.push([ee+(8.42-ee)*K.nx,$+(6.42-$)*K.ny,-6.52,0,0,1])}w.strip(s,B.slice(0,26),Y.slice(0,26),.5)}function N(B,Y,K,ee,$){for(let[ae,Ee]of ee)for(let Ae=0;Ae<$;Ae++){let U=Y+(K-Y)*Ae/$,I=Y+(K-Y)*(Ae+1)/$,W=(Z,ge,fe=0)=>[Z,b(Z)+fe,ge],Q=(Z,ge)=>[W(ae+Z,U+Z,ge),W(Ee-Z,U+Z,ge),W(Ee-Z,I-Z,ge),W(ae+Z,I-Z,ge)],le=[[Q(0,0),Q(.1,0),o,1],[Q(.1,0),Q(.114,.004),u,.8],[Q(.114,.004),Q(.15,.06),a,.8],[Q(.15,.06),Q(.24,.06),o,.7],[Q(.24,.06),Q(.27,.11),a,.5]];for(let[Z,ge,fe,Se]of le)for(let ye=0;ye<4;ye++)B.face(fe,Z[ye],Z[(ye+1)%4],ge[(ye+1)%4],ge[ye],[0,-1,0],Se);B.face(a,...Q(.27,.11),[0,-1,0],.8)}let ne=b(5.85);B.box(o,5.74,5.98,ne-.2,ne+.12,Y,K,"tfk"),B.box(u,5.728,5.74,ne-.17,ne-.15,Y,K,"rfk"),B.box(f,5.76,5.96,ne-.214,ne-.2,Y,K,"tfk");let ie=Math.round((K-Y)/.95);for(let ae=0;ae<ie;ae++){let Ee=Y+(K-Y)*(ae+.5)/ie;B.box(h,5.835,5.885,ne-.222,ne-.213,Ee-.11,Ee+.11,"t")}}function O(B,Y,K,ee,$,ne,ie=a){let ae=new Bt([[K,0],[ee,0],[ee,$],[K,$]].map(I=>new Te(...I)));for(let I of ne)ae.holes.push(new ei(I.map(W=>new Te(...W))));let Ee=new Ji(ae),Ae=Ee.attributes.position,U=Ee.index;for(let I=0;I<U.count;I+=3){let[W,Q,le]=[0,1,2].map(Z=>{let ge=U.getX(I+Z);return[Y,Ae.getY(ge),Ae.getX(ge)]});B.face(ie,W,Q,le,le,[-1,0,0])}Ee.dispose()}function X(B,Y,K,ee,$=.12){let ne=Ld(K,ee-$),ie=ne.map(I=>[Y+I.x,$+I.y]).concat(ne.slice(1).reverse().map(I=>[Y-I.x,$+I.y]));for(let I of[-1,1])for(let W=1;W<ne.length;W++){let Q=ne[W-1],le=ne[W],Z=(ge,fe,Se=0)=>[fe,$+ge.y+Se*(ge.x?ge.ny:1),Y+I*(ge.x+(ge.x?Se*ge.nx:0))];B.face(o,Z(Q,7.98),Z(le,7.98),Z(le,8.32),Z(Q,8.32),[-1,-j(Q),-I*j(Q)],[1,1,.4,.4]),B.face(u,Z(Q,7.972),Z(le,7.972),Z(le,7.972,.022),Z(Q,7.972,.022),[-1,0,0]),B.face(f,Z(Q,7.975,.05),Z(le,7.975,.05),Z(le,7.975,.062),Z(Q,7.975,.062),[-1,0,0])}let ae=[0,.12,.3,.6,1.05,1.7,ee-$],Ee=m(4.6,2758411),Ae=I=>1.5*Math.exp(-2.1*I);for(let I=1;I<ae.length;I++)for(let W of[-1,1]){let Q=ae[I-1],le=ae[I];B.face(Ee,[8.32,$+Q,Y],[8.32,$+Q,Y+W*K],[8.32,$+le,Y+W*K],[8.32,$+le,Y],[-1,0,0],[.7,.3,.3,.7],[Ae(Q),.35*Ae(Q),.35*Ae(le),Ae(le)])}B.box(u,8.306,8.32,$+.3,1.84,Y-.008,Y+.008,"r");let U=(I,W,Q)=>[8.318-Q,2.02+W,Y+I];B.strap(u,Ai(8,.13,0,0,Math.PI/8),!0,U,.018,.02);for(let I of[0,Math.PI/4])B.strap(f,Ai(4,.118,0,0,I),!0,U,.014,.014+.004*I);return B.box(f,7.965,8.3,$,$+.045,Y-K,Y+K,"rb"),B.box(h,7.95,7.972,$+.155,$+.195,Y-K*.74,Y+K*.74,"r"),B.box(a,7.955,8.02,$+.045,$+.14,Y-K,Y+K,"rb"),ie}let j=B=>B.ny>.02?B.ny:.02;function ue(){let ee=Array.from({length:48},(U,I)=>{let W=I*Math.PI/24;return[-5.73+1.52*Math.cos(W),1.52+1.515*Math.sin(W)]});O(w,7.98,-7.44,-3.98,3.2,[ee]),w.turned([{x:7.98,r:1.7},{x:7.95,r:1.69,m:f},{x:7.95,r:1.665,m:u},{x:7.965,r:1.655,m:s,shade:.5},{x:7.965,r:1.635,m:s,shade:.5},{x:7.87,r:1.625,m:f},{x:7.845,r:1.6,m:u},{x:7.845,r:1.575,m:u},{x:7.862,r:1.56,m:s,shade:.5},{x:7.862,r:1.47,m:l},{x:7.845,r:1.455,m:u},{x:7.85,r:1.43,m:u},{x:7.9,r:1.415,m:f},{x:7.965,r:1.415,m:s,shade:.4},{x:7.965,r:1.32,m:s,shade:.3}],1.52,-5.73,56);for(let U=0;U<16;U++){let I=(U+.5)*Math.PI/8,W=1.52+1.515*Math.sin(I),Q=-5.73+1.515*Math.cos(I);W<.03||w.rod(u,[7.862,W,Q],[7.846,W,Q],.021,6,!0)}let $=12,ne=7,ie=4,ae=m(1.1,8014370);for(let U=0;U<$;U++){let I=(Z,ge)=>{let fe=(U+Z*1.02)*2*Math.PI/$+.95*ge,Se=1.41-.27*ge**.8-.075*Z;return[7.95+1.15*ge,1.52+Se*Math.sin(fe),-5.73+Se*Math.cos(fe),fe]},W=(Z,ge)=>{let fe=I(Z,ge),Se=I(Z+.02,ge),ye=I(Z,ge+.02),me=[Se[0]-fe[0],Se[1]-fe[1],Se[2]-fe[2]],Re=[ye[0]-fe[0],ye[1]-fe[1],ye[2]-fe[2]],Be=[me[1]*Re[2]-me[2]*Re[1],me[2]*Re[0]-me[0]*Re[2],me[0]*Re[1]-me[1]*Re[0]],Le=(Be[1]*Math.sin(fe[3])+Be[2]*Math.cos(fe[3])>0?-1:1)/Math.hypot(...Be);return[fe[0],fe[1],fe[2],Be[0]*Le,Be[1]*Le,Be[2]*Le]};for(let Z=0;Z<ie;Z++){let ge=Z/ie,fe=(Z+1)/ie,Se=[],ye=[];for(let me=0;me<=ne;me++)Se.push(W(ge,me/ne)),ye.push(W(fe,me/ne));w.strip(Z===ie-1?u:f,Se,ye,.45+.5*ge,.45+.5*fe)}let Q=[],le=[];for(let Z=0;Z<=ne;Z++){let ge=Z/ne,fe=I(1,ge),Se=fe[3],ye=[0,Math.cos(Se),-Math.sin(Se)];Q.push([fe[0],fe[1],fe[2],...ye]);let me=1.41-.27*ge**.8+.004;le.push([fe[0],1.52+me*Math.sin(Se),-5.73+me*Math.cos(Se),...ye])}w.strip(ae,Q,le,.9)}let Ee=U=>-.82*it.smoothstep(U,8.6,14.6),Ae=[{x:9.1,r:1.14,z:Ee(9.1)}];for(let U=0;U<7;U++){let I=9.28+U*.86,W=.92**U,Q=.8**U,le=(Z,ge,fe,Se=1)=>Ae.push({x:I+Z,r:ge,m:fe,z:Ee(I+Z),shade:Se});le(0,1.15,a,.5*W),le(.02,1.04,f,W),le(.03,1.02,u,W),le(.16,1.02,f,.7*W),le(.18,1.06,s,.4),le(.185,1.1,m(3.2*Q),1),le(.2,1.15,s,.5),Ae.push({x:I+.56,r:1.15,m:m(4.4*Q,3350543),z:Ee(I+.56),shade:.4*W,lit:[1,.1]})}Ae.push({x:15.3,r:1.1,m:s,z:Ee(15.3),shade:.3},{x:15.3,r:.62,m:a,z:Ee(15.3),shade:.5},{x:15.3,r:.57,m:d,z:Ee(15.3)},{x:15.3,r:.01,m:s,z:Ee(15.3),shade:.5}),w.turned(Ae,1.52,-5.73,40);for(let U=0;U<8;U++){let I=9+U*.78,W=I+.78,Q=-5.73+Ee(I),le=-5.73+Ee(W),Z=.78;w.face(a,[I,Z,Q-.86],[W,Z,le-.86],[W,Z,le+.86],[I,Z,Q+.86],[0,1,0],.9-.08*U);for(let ge of[-1,1])w.face(m(1.5*.82**U),[I,Z+.004,Q+ge*.62],[W,Z+.004,le+ge*.62],[W,Z+.004,le+ge*.65],[I,Z+.004,Q+ge*.65],[0,1,0])}w.face(f,[9,.6,-5.73-.86],[9,.78,-5.73-.86],[9,.78,-5.73+.86],[9,.6,-5.73+.86],[-1,0,0])}function oe(){let B=[-2.96,.96].map(Y=>X(M,Y,.33,2.72));O(M,7.98,-3.46,1.46,3.2,B);for(let Y of[-3.42,-2.5,.5,1.42])M.box(o,7.94,7.98,0,3.2,Y-.03,Y+.03,"rb")}function J(){M.face(s,[8.4,0,1.98],[8.4,0,3.66],[8.4,3.2,3.66],[8.4,3.2,1.98],[-1,0,0]),M.face(a,[7.98,0,3.66],[8.4,0,3.66],[8.4,3.2,3.66],[7.98,3.2,3.66],[0,0,-1],[1,.4,.4,1]),M.box(o,7.93,8.4,0,.3,1.98,3.66,"rb"),M.box(u,7.922,7.93,.262,.278,1.98,3.66,"r"),[[2.2,.07,c],[2.4,.05,f],[2.55,.05,f],[3.38,.085,c]].forEach(([K,ee,$])=>{M.rod($,[8.2,.3,K],[8.2,3.2,K],ee,10);for(let ne of[.5,1.5,2.5])M.rod(u,[8.2,ne,K],[8.2,ne+.035,K],ee+.014,10,!0)});for(let K=0;K<13;K++){let ee=.62+K*.17;M.face(a,[8.1,ee,2.72],[8.1,ee,3.2],[8.3,ee+.13,3.2],[8.3,ee+.13,2.72],[-1,1,0],[.9,.9,.15,.15])}for(let K of[2.7,3.22])M.box(c,8.06,8.32,.5,2.86,K-.02,K+.02,"rb");M.box(f,7.915,7.93,.1,.2,2.5,3.14,"r"),M.box(h,7.905,7.916,.13,.17,2.58,3.06,"r")}function q(){M.box(a,4.5,8.4,0,5.52,3.835,4.165,"bt"),M.box(a,0,8.4,5.5,6.34,3.835,4.165,"tl");let B=[];for(let ae=0;ae<=10;ae++){let Ee=Math.PI/2*(1-ae/10);B.push({x:3.94+.584*Math.cos(Ee),y:4.94+.584*Math.sin(Ee),nx:Math.cos(Ee),ny:Math.sin(Ee)})}for(let ae=1;ae<=B.length-1;ae++){let Ee=B[ae-1],Ae=B[ae];for(let U of[-1,1])M.face(a,[Ee.x,Ee.y,4+U*.165],[Ae.x,Ae.y,4+U*.165],[4.6,5.6,4+U*.165],[4.6,5.6,4+U*.165],[0,0,U])}let Y=[{x:0,y:5.524,nx:0,ny:1},...B,{x:4.524,y:0,nx:1,ny:0}];M.sweep(Y,4,[[.03,0],[.03,.05,s],[.01,.066,f],[.01,.08,d],[0,.096,u],[.004,.18,o],[.03,.232,c],[.034,.244,u],[.052,.244,u],[.066,.23,s],[.09,.23,s],[.1,.246,f],[.27,.246,o],[.29,.22,u],[.3,.16,s]]);let K=3.72,ee=Ld(1.02,4.25),$=6.42;M.face(o,[4.8,0,3.835],[4.8,5.5,3.835],[8,5.5,3.835],[8,0,3.835],[0,0,-1],.8);for(let ae of[-1,1])for(let Ee=1;Ee<ee.length;Ee++){let Ae=ee[Ee-1],U=ee[Ee],I=(W,Q,le)=>[$+ae*(W.x+(W.x?Q*W.nx:0)),.16+W.y+Q*(W.x?W.ny:1),le];M.face(a,I(Ae,0,3.83),I(U,0,3.83),I(U,.09,K),I(Ae,.09,K),[0,0,-1],[.5,.5,1,1]),M.face(u,I(Ae,.09,K),I(U,.09,K),I(U,.112,K),I(Ae,.112,K),[0,0,-1]),M.face(o,I(Ae,.112,K),I(U,.112,K),I(U,.22,K+.03),I(Ae,.22,K+.03),[0,0,-1]),M.face(a,I(Ae,0,3.832),I(U,0,3.832),[$,.16+U.y,3.832],[$,.16+Ae.y,3.832],[0,0,-1],[.5,.5,1,1])}let ne=(ae,Ee,Ae)=>[$+ae,2.55+Ee,3.83-Ae],ie=[[-.62,-1.9],[.62,-1.9],[.62,.62],[0,1.18],[-.62,.62]];M.strap(u,ie,!0,ne,.02,.02),M.strap(f,ie.map(([ae,Ee])=>[ae*.9,Ee*.96]),!0,ne,.012,.012),M.weave(u,bc(_c([{points:Ai(8,.5),reach:3}],1.12)),ne,.03,.026,.01),M.strap(f,Ai(8,.56),!0,ne,.02,.02),M.box(f,$-.045,$+.045,.95,1.85,3.8,3.832,"f"),M.box(h,$-.014,$+.014,1.02,1.78,3.788,3.8,"f"),M.box(o,4.85,8,0,.16,3.66,3.835,"fb"),M.box(u,4.85,8,.16,.176,3.67,3.835,"fb");for(let ae=0;ae<=4;ae++){let Ee=ae*.87-.305,Ae=ae*.87+.305;M.box(s,Math.max(0,Ee-.05),Ae+.05,5.93,6.05,3.78,3.835,"f"),M.box(ae?g:h,Math.max(0,Ee),Ae,5.974,6.008,3.765,3.78,"f")}}function de(){let $=[0,-1,0],ne=(Z,ge,fe)=>[Z,6.24-fe,-1+ge],ie=(Z,ge)=>[Z*Math.cos(ge*2*Math.PI/64),Z*Math.sin(ge*2*Math.PI/64)],ae=new Bt([[-2.3,-2.46],[2.3,-2.46],[2.3,2.46],[-2.3,2.46]].map(Z=>new Te(...Z)));ae.holes.push(new ei(Array.from({length:64},(Z,ge)=>new Te(...ie(2.24,ge)))));let Ee=new Ji(ae),Ae=Ee.attributes.position;for(let Z=0;Z<Ee.index.count;Z+=3){let[ge,fe,Se]=[0,1,2].map(ye=>{let me=Ee.index.getX(Z+ye);return[Ae.getX(me),6.05,-1+Ae.getY(me)]});S.face(a,ge,fe,Se,Se,$)}Ee.dispose();let U=Z=>{for(let ge=1;ge<Z.length;ge++){let[fe,Se]=Z[ge-1],[ye,me,Re,Be]=Z[ge],Ue=ye-fe,Le=me-Se,xe=Math.hypot(Ue,Le),z=[],te=[];for(let se=0;se<=64;se++){let[we,Me]=ie(1,se),he=[we*Le/-xe,Ue/xe,Me*Le/-xe];z.push([fe*we,Se,-1+fe*Me,...he]),te.push([ye*we,me,-1+ye*Me,...he])}S.strip(Re,z,te,Be??1)}};U([[2.3,6.05],[2.29,5.98,f],[2.25,5.96,u],[2.21,5.98,u],[2.19,6.03,s,.5],[2.17,6.03,d],[2.15,6,u],[2.12,6,u],[2.1,6.05,f],[2.1,6.24,a,.6],[1.2,6.24,l,.6],[.5,6.24,l,1]]);let I=Ai(16,2.09/Math.cos(Math.PI/16));S.weave(u,bc(_c([{points:I,reach:5}],1.1)),ne,.062,.06,.024);let W=Ai(16,1,0,0,Math.PI/16);S.weave(f,bc(_c([{points:W,reach:4}],1)),ne,.036,.04,.014);let Q=m(.24);for(let Z=0;Z<16;Z++){let ge=Z*Math.PI/8,fe=1.8*Math.cos(ge),Se=1.8*Math.sin(ge),ye=Ai(8,.074,fe,Se,ge);S.strap(f,ye,!0,ne,.02,.034),S.face(Q,...[1,3,5,7].map(me=>ne(...ye[me],.012)),$)}U([[.52,6.24],[.5,6.24-.07,f],[.46,6.24-.1,u],[.43,6.24-.09,u],[.4,6.24-.02,s,.5],[.33,6.24-.02,s,.5],[.31,6.24-.16,f],[.27,6.24-.19,u],[.24,6.24-.18,u]]);let le=[];for(let Z of[.24,.13,.001])le.push(Array.from({length:25},(ge,fe)=>{let Se=fe*Math.PI/12;return[Z*Math.cos(Se),6.24-.18+.05*(Z/.24)**2,-1+Z*Math.sin(Se),0,-1,0]}));S.strip(m(3),le[0],le[1],1,1,.2,.6),S.strip(m(3),le[1],le[2],1,1,.6,1)}G(),R(),C(),P(),ue(),D(w,-7.3,-3.99,10,-5.45),N(w,-6.45,-3.99,[[0,1.95],[1.95,3.9],[3.9,5.85]],2),L(w,-3.72,!0),oe(),D(M,-3.45,1.45,15,-1),N(M,-3.45,1.45,[[2.3,4.05],[4.05,5.85]],4),L(M,1.72,!1),D(M,1.99,3.7,5,2.86),N(M,1.99,3.84,[[0,1.95],[1.95,3.9],[3.9,5.85]],1),J(),q(),de();for(let[B,Y,K]of[["window",T],["bow",w,!0],["stern",M,!0],["rosette",S]]){let ee=Y.finish();for(let $ of K?[1,-1]:[1]){let ne=new ke(ee,i);ne.name="Gallery \u2022 "+B,ne.scale.x=$,ne.receiveShadow=!0,e.add(ne)}}n.add(e);let pe=new Fe(.05,.1,.24),ve=new Fe(.2,.25,.42),Ie=new Fe(1.15,.62,.26),Ge=new Fe(.34,.17,.06);return e.update=(B,{dawn:Y,alert:K,homing:ee=0})=>{let $=Math.max(0,2*Y-1);t.service.value=1-.86*K-.15*$,t.siren.value=K,t.homing.value=ee,t.daylight.value=.3+.8*$,Y<.5?t.skylight.value.lerpColors(pe,ve,2*Y):t.skylight.value.lerpColors(ve,Ie,$),t.bounce.value.copy(Ge).multiplyScalar($)},e.update(0,{dawn:.5,alert:0}),e}var je=Math.PI,Wt=H,{lerp:Ye,clamp:ni,smoothstep:un}=it,gu=40,Fd=null;function xM(){if(Fd)return Fd;let n=512,e=20,t=new Uint8Array(n*n*2),i=83,r=()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296,s=Float32Array.from({length:e*e*2},()=>.12+.76*r());for(let a=0;a<n;a++){let c=58*r(),l=a*2*je/n;for(let u=0;u<n;u++){let f=81,d=81,h=u*e/n,g=a*e/n;for(let _=Math.floor(h)-1;_<=Math.floor(h)+1;_++)for(let y=Math.floor(g)-1;y<=Math.floor(g)+1;y++){let v=2*((_+e)%e+e*((y+e)%e)),b=h-_-s[v],E=g-y-s[v+1],A=b*b+E*E;A<f?(d=f,f=A):A<d&&(d=A)}let x=u*2*je/n,m=.5+.5*Math.sin(x+1.7*Math.sin(l))*Math.cos(2*l+Math.sin(3*x)),p=2*(a*n+u);t[p]=255-c-26*r(),t[p+1]=255-255*Math.max(0,1-(Math.sqrt(d)-Math.sqrt(f))*15)*(.12+.88*m*m)}}let o=new Zt(t,n,n,tr);return o.wrapS=o.wrapT=Nt,o.generateMipmaps=!0,o.minFilter=Lt,o.magFilter=wt,o.anisotropy=4,o.needsUpdate=!0,Fd=o,o}function n1(n){let e=Array.from({length:gu},()=>new ht),t=Array.from({length:gu},()=>new ht),i={};return Object.entries(n).forEach(([r,[s,o,a,c=0,l=0,u=0]],f)=>{let{r:d,g:h,b:g}=new Fe(s);e[f].set(d,h,g,u),t[f].set(o,a,c,l),i[r]=f}),{slot:i,paint:e,trait:t}}var yM=st.lights_fragment_begin.replace("#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )","#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct ) && !defined( BAY )").replace("getDirectionalLightInfo( directionalLight, directLight );",`getDirectionalLightInfo( directionalLight, directLight );
    #ifdef BAY
      directLight.color *= doorway( directLight.direction );
    #endif`),_M=`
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
`,bM=`
  #include <begin_vertex>
  #ifdef TURNS
    transformed.xy = hub() + turned(transformed.xy - hub());
  #endif
`;function MM(n){n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
    ${_M}
    uniform vec4 paint[${gu}], trait[${gu}];
    varying vec4 vPaint, vTrait;
    varying vec3 vTone, vSpot;
    varying vec2 vGrain;
  `).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
    #ifdef TURNS
      objectNormal.xy = turned(objectNormal.xy);
    #endif
  `).replace("#include <begin_vertex>",bM).replace("#include <fog_vertex>",`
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
  `).replace("#include <lights_fragment_begin>",`${yM}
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
  `)}function i1(n,e,{bay:t=!1,overlay:i=null,turns:r=0}={}){let s=new nt(i?{transparent:!0,depthWrite:!1}:{});return t&&(s.defines.BAY=""),i&&(s.defines.OVERLAY=""),r&&(s.defines.TURNS=r),s.grain=i||xM(),s.onBeforeCompile=o=>{Object.assign(o.uniforms,e,{paint:{value:n.paint},trait:{value:n.trait},grain:{value:s.grain}}),MM(o)},s}var EM=(()=>{let n=[],e=[];for(let s=0;s<8;s++)n.push([s&1?1:-1,s&2?1:-1,s&4?1:-1]);let t=(s,o)=>n[s].map((a,c)=>a*(c===o?1:.8));function i(...s){let[o,a,c]=s.map(([u,f])=>new Wt(...t(u,f)));a.clone().sub(o).cross(c.clone().sub(o)).dot(o)<0&&s.reverse(),e.push(...s.map(([u,f])=>3*u+f))}function r(s,o,a,c){i(s,o,a),i(o,c,a)}for(let s=0;s<3;s++){let o=1<<(s+1)%3,a=1<<(s+2)%3,c=1<<s;for(let f of[0,c])r([f,s],[f+o,s],[f+a,s],[f+o+a,s]);let l=(s+1)%3,u=(s+2)%3;for(let f of[0,o,a,o+a])r([f,l],[f,u],[f+c,l],[f+c,u])}for(let s=0;s<8;s++)i([s,0],[s,1],[s,2]);return e})(),lt=(n,e,t)=>Array.from({length:t+1},(i,r)=>n+(e-n)*r/t);function sa(n,e){let t=n.length,i=new Float64Array(t),r=new Float64Array(t);for(let s=1;s<t-1;s++){let o=n[s]-n[s-1],a=n[s+1]-n[s],c=6*((e[s+1]-e[s])/a-(e[s]-e[s-1])/o),l=2*(o+a)-o*r[s-1];r[s]=a/l,i[s]=(c-o*i[s-1])/l}for(let s=t-2;s>0;s--)i[s]-=r[s]*i[s+1];return s=>{let o=0;for(;o<t-2&&s>n[o+1];)o++;let a=n[o+1]-n[o],c=ni((s-n[o])/a,0,1),l=1-c;return l*e[o]+c*e[o+1]+((l**3-l)*i[o]+(c**3-c)*i[o+1])*a*a/6}}function r1(n){let e=[],t={frame:new Xe,bake:null,axle:0},i=new Wt,r=new Wt;function s(_,y,{at:v=null,spin:b=null,matrix:E=null,shade:A=1,lamp:T=1,fine:w=0}={}){let M=n.slot[_];if(M===void 0)throw new RangeError("Unknown finish "+_);y.index||y.setIndex([...Array(y.attributes.position.count).keys()]);let S=new Xe;if(b&&S.makeRotationFromEuler(new tn(...b)),E&&S.multiply(E),v&&S.setPosition(...v),S.premultiply(t.frame),y.applyMatrix4(S),S.determinant()<0){let{array:L}=y.index;for(let F=0;F<L.length;F+=3)[L[F],L[F+1]]=[L[F+1],L[F]]}let{position:R,normal:C}=y.attributes,P=new Uint8Array(R.count*4);for(let L=0;L<R.count;L++){let F=typeof A=="number"?A:A[L],V=typeof T=="number"?T:T[L];if(t.bake){let[D,G]=t.bake(i.fromBufferAttribute(R,L),r.fromBufferAttribute(C,L));F*=D,V*=G}P.set([M,255*ni(F,0,1),255*ni(V,0,1),w||t.axle],4*L)}y.setAttribute("tone",new $e(P,4,!0));for(let L of Object.keys(y.attributes))["position","normal","uv","tone"].includes(L)||y.deleteAttribute(L);e.push(y)}function o(_,y,v,b){let E=new Ke;return E.setAttribute("position",new Pe(_,3)),E.setAttribute("normal",new Pe(y,3)),E.setAttribute("uv",new Pe(v,2)),E.setIndex(b),E}function a(_,y,v,b,E,A,T,w=.006,M){if(w<.004){let F=new ut(E,A,T),{uv:V,normal:D}=F.attributes;for(let G=0;G<V.count;G++)V.setXY(G,V.getX(G)*(D.getX(G)?T:E)+y,V.getY(G)*(D.getY(G)?T:A)+v+b);s(_,F,{at:[y,v,b],...M});return}let S=[E/2,A/2,T/2],R=Math.min(w,E*.45,A*.45,T*.45),C=[],P=[],L=[];for(let F=0;F<8;F++)for(let V=0;V<3;V++){let D=S.map((G,N)=>(F>>N&1?1:-1)*(N===V?G:G-R));C.push(...D),P.push(...[0,1,2].map(G=>G===V?Math.sign(D[G]):0)),L.push(...V===0?[D[2]+b,D[1]+v]:V===1?[D[0]+y,D[2]+b]:[D[0]+y,D[1]+v])}s(_,o(C,P,L,[...EM]),{at:[y,v,b],...M})}function c(_,y,v,{at:b=[0,0,0],axis:E=null,arc:A=2*je,...T}={}){let w=[],M=[],S=[],R=[],C=y.slice(1).map(([F,V],D)=>{let G=F-y[D][0],N=V-y[D][1],O=Math.hypot(G,N)||1;return[N/O,-G/O]}),P=0;C.forEach((F,V)=>{let D=[y[V],y[V+1]],G=[C[V-1],C[V+1]].map(X=>{if(!X||X[0]*F[0]+X[1]*F[1]<.74)return F;let j=Math.hypot(X[0]+F[0],X[1]+F[1]);return[(X[0]+F[0])/j,(X[1]+F[1])/j]}),N=w.length/3,O=Math.hypot(D[1][0]-D[0][0],D[1][1]-D[0][1]);for(let X=0;X<2;X++)for(let j=0;j<=v;j++){let ue=A*j/v,oe=Math.sin(ue),J=Math.cos(ue);if(w.push(D[X][0]*oe,D[X][1],D[X][0]*J),M.push(G[X][0]*oe,G[X][1],G[X][0]*J),S.push(ue*Math.max(D[0][0],D[1][0]),P+X*O),j&&X){let q=N+v+1+j,de=N+j;D[0][0]&&R.push(de-1,de,q),D[1][0]&&R.push(de-1,q,q-1)}}P+=O});let L=new Xe;E&&L.makeRotationFromQuaternion(new $t().setFromUnitVectors(new Wt(0,1,0),new Wt(...E).normalize())),s(_,o(w,M,S,R),{matrix:L,at:b,...T})}function l(_,y,v,b,{sides:E=v<.03?8:v<.08?12:20,top:A=v,edge:T=Math.min(.006,b*.3,v*.3),axis:w,...M}={}){let S=b/2;c(_,v<.03?[[0,-S],[v,-S],[A,S],[0,S]]:[[0,-S],[v,-S],[A,S-T],[A-T,S],[0,S]],E,{at:y,axis:w,...M})}function u(_,y,v,b,E=[0,1,0],A){c(_,[[v,0],[v*.84,b],[0,b]],6,{at:y,axis:E,...A})}function f(_,y,v,b,E=b<.02?6:b<.05?8:14,A){let T=new Wt(...y),w=new Wt(...v).sub(T),M=w.length();c(_,[[b,0],[b,M]],E,{at:y,axis:w.toArray(),...A})}function d(_,y,v,{steps:b=6*y.length,sides:E=v<.02?6:8,swell:A=null,closed:T=!1,...w}={}){let M=new Qn(y.map(V=>new Wt(...V)),T,"centripetal"),S=M.computeFrenetFrames(b,T),R=M.getLength(),C=[],P=[],L=[],F=[];for(let V=0;V<=b;V++){let D=M.getPointAt(V/b),G=v*(A?A(V/b,V):1);for(let N=0;N<=E;N++){let O=2*je*N/E,X=S.normals[V].clone().multiplyScalar(Math.cos(O)).addScaledVector(S.binormals[V],Math.sin(O));if(C.push(...D.clone().addScaledVector(X,G).toArray()),P.push(...X.toArray()),L.push(R*V/b,O*v),V&&N){let j=V*(E+1)+N,ue=j-E-1;F.push(ue-1,ue,j-1,ue,j,j-1)}}}s(_,o(C,P,L,F),w)}function h(_,y,v,b,{plane:E="xy",at:A=[0,0,0],...T}={}){let w=new pi(new Bt(y.map(([S,R])=>new Te(S,R))),{depth:v-2*b,bevelEnabled:b>0,bevelSize:b,bevelThickness:b,bevelOffset:-b,bevelSegments:1,curveSegments:1});w.translate(0,0,b-v/2);let M=new Xe;E==="zy"&&M.set(0,0,1,0,0,1,0,0,1,0,0,0,0,0,0,1),E==="xz"&&M.set(1,0,0,0,0,0,1,0,0,1,0,0,0,0,0,1),s(_,w,{matrix:M,at:A,...T})}function g(_,y,v,b,{flip:E=!1,lift:A=0,normal:T=null,shade:w=1,uv:M=null,...S}={}){typeof v=="number"&&(v=lt(0,1,v)),typeof b=="number"&&(b=lt(0,1,b));let R=[],C=[],P=[],L=[],F=[],V=1e-4,D=new Wt,G=new Wt,N=new Wt,O=v.length,X=v[0],j=v[O-1],ue=b[0],oe=b[b.length-1];b.forEach((J,q)=>v.forEach((de,pe)=>{let ve=y(de,J);if(T)N.set(...T(de,J));else{let Ie=Math.max(X,de-V),Ge=Math.min(j,de+V),B=Math.max(ue,J-V),Y=Math.min(oe,J+V);D.set(...y(Ge,J)).sub(G.set(...y(Ie,J))),G.set(...y(de,Y)).sub(N.set(...y(de,B))),N.crossVectors(G,D).normalize(),E&&N.negate()}if(R.push(ve[0]+A*N.x,ve[1]+A*N.y,ve[2]+A*N.z),C.push(N.x,N.y,N.z),P.push(...M?M(de,J,ve):[ve[0]+ve[1],ve[2]+.37*ve[1]]),F.push(typeof w=="number"?w:w(de,J,ve,N)),pe&&q){let Ie=q*O+pe,Ge=Ie-O;E?L.push(Ge-1,Ge,Ie-1,Ge,Ie,Ie-1):L.push(Ge-1,Ie-1,Ge,Ge,Ie-1,Ie)}})),s(_,o(R,C,P,L),{shade:F,...S})}function x(_,y,{shade:v=null,...b}={}){let E=_.map(([T,w],M)=>{let S=L=>{let[F,V]=[_[L],_[L+1]],D=Math.hypot(V[0]-F[0],V[1]-F[1]);return[(V[1]-F[1])/D,(F[0]-V[0])/D]},R=S(Math.max(0,M-1)),C=S(Math.min(_.length-2,M)),P=1+R[0]*C[0]+R[1]*C[1];return[T,w,(R[0]+C[0])/P,(R[1]+C[1])/P]}),A=new Map;for(let T=0;T<y.length-1;T++){let[w,M,S]=y[T],[R,C]=y[T+1];if(!S)continue;A.has(S)||A.set(S,[[],[],[],[],[]]);let[P,L,F,V,D]=A.get(S);for(let G=1;G<E.length;G++){let N=P.length/3,O=0;for(let[ue,oe]of[E[G-1],E[G]].entries()){for(let[J,q]of[[w,M],[R,C]])P.push(oe[0]+J*oe[2],oe[1]+J*oe[3],q),F.push(O,J+q),D.push(v?v(oe[0],oe[1],J,q):1);ue||(O=Math.hypot(E[G][0]-oe[0],E[G][1]-oe[1]))}let X=new Wt(...P.slice(3*N,3*N+3)),j=new Wt(...P.slice(3*N+3,3*N+6)).sub(X).cross(new Wt(...P.slice(3*N+6,3*N+9)).sub(X)).normalize();for(let ue=0;ue<4;ue++)L.push(j.x,j.y,j.z);V.push(N,N+1,N+2,N+1,N+3,N+2)}}for(let[T,[w,M,S,R,C]]of A)s(T,o(w,M,S,R),{shade:C,...b})}function m(_){let y=t.frame.clone();_(1),t.frame.multiply(new Xe().makeScale(-1,1,1)),_(-1),t.frame.copy(y)}function p(_,y){let v=new ke(Ot(e),_);v.name=y;for(let b of e)b.dispose();return e=[],v}return Object.assign(t,{add:s,raw:o,block:a,lathe:c,drum:l,bolt:u,rod:f,hose:d,plate:h,patch:g,beam:x,both:m,take:p,last:()=>e[e.length-1]})}var Bd=(n,e)=>sa(n.map(t=>t[0]),n.map(t=>t[e])),s1=[[6.63,.012,1.262,.01,0,.1,.016,1],[7.05,.172,1.3,.078,.012,.17,.135,1],[7.55,.365,1.36,.15,.07,.31,.235,.85],[8.05,.555,1.43,.222,.232,.47,.335,.62],[8.55,.735,1.505,.295,.43,.61,.43,.4],[9.05,.885,1.575,.352,.55,.69,.505,.24],[9.6,.965,1.64,.392,.55,.7,.545,.15],[10.3,.955,1.7,.4,.43,.63,.54,.12],[11.1,.86,1.77,.372,.295,.52,.47,.16],[11.9,.68,1.86,.312,.185,.42,.355,.3],[12.6,.44,1.965,.22,.095,.32,.23,.5],[13.28,.03,2.1,.02,.004,.2,.02,.8]],Od=s1[0].slice(1).map((n,e)=>Bd(s1,e+1)),[to,c1]=Od;function Vn(n,e){let[t,i,r,s,o,a,c]=Od.map(u=>u(e));if(n<=je/2){let u=t*Math.sin(n),f=u/o;return[u,i+r*Math.cos(n)+(f<1?s*(1-f*f)**3:0),e]}let l=2*n/je-1;return[t*Ye(Math.sin(n),1-l,c),i-a*Ye(-Math.cos(n),l,c),e]}function l1(n,e=1){let i=new Wt,r=new Wt,s=new Wt;return(o,a)=>(i.set(...n(o+.001,a)).sub(s.set(...n(o-.001,a))),r.set(...n(o,a+.001)).sub(s.set(...n(o,a-.001))),r.cross(i).normalize().multiplyScalar(e).toArray())}var Xi=l1(Vn),h1=(n,e)=>Vn(mu(n,e),e)[0];function mu(n,e){let t=.3,i=2.7;for(let r=0;r<26;r++){let s=(t+i)/2;Vn(s,e)[1]>n?t=s:i=s}return t}var vu=[[1.3,1.79,8.98,12.14,.135],[1.72,1.852,9.16,12.12,.124],[2.24,1.905,9.39,12.08,.11],[2.82,1.945,9.63,12.04,.094],[3.4,1.995,9.86,11.99,.078],[3.94,2.08,10.1,11.93,.062],[4.4,2.22,10.37,11.83,.046],[4.74,2.42,10.68,11.7,.031],[4.93,2.64,11.02,11.56,.018],[4.985,2.83,11.36,11.44,.004]],u1=vu.map(([n,e,t,i,r],s)=>[1.24+(n-1.3)*.9,e-.43-.018*s,t+(i-t)*.22,i-.1*(i-t),r*.84]);function o1(n){let e=n[0].map((i,r)=>sa(lt(0,1,n.length-1),n.map(s=>s[r]))),t=(i,r)=>{let[s,o,a,c,l]=e.map(h=>h(r)),u=(1-Math.cos(i))/2,d=10*(.2969*Math.abs(Math.sin(i/2))-.126*u-.3516*u*u+.2843*u**3-.1036*u**4);return[s,o+(c-a)*.1*u*(1-u)+Math.sign(Math.sin(i))*l*d,a+(c-a)*u]};return t.rows=n,t}function a1(n,e,t,i,r){let s=n(0,0)[2],o=n(je,0)[2],a=new Map;function c(u){let f=Math.round(u*1e6);if(a.has(f))return a.get(f);let d=(1-Math.cos(u))/2,h=new Wt(...n(u,0)),g=n(-u,0)[1],x=(h.y+g)/2,m=Ye(s-t,o+i,d),p=Ye(c1(m)+e,x,un(m,s-.1,s+1.1)),_=(M,S)=>new Wt(...Vn(mu(M,S),S)),y=mu(p+(h.y-x)*1.25+r*Math.sin(u),m),v=new Wt(...Vn(y,m)),b=new Wt(...Xi(y,m)),E=_(p,Ye(s+.4,o-.4,d)).sub(v),A=h.distanceTo(v)*1.15;E.addScaledVector(b,-E.dot(b)).normalize().multiplyScalar(A);let T=new Wt(...n(u,.004)).sub(h).normalize().multiplyScalar(A),w=[v,E,h,T];return a.set(f,w),w}function l(u,f){let[d,h,g,x]=c(u),m=f*f,p=m*f;return d.clone().multiplyScalar(2*p-3*m+1).addScaledVector(h,p-2*m+f).addScaledVector(g,3*m-2*p).addScaledVector(x,p-m).toArray()}return l.edge=u=>{let f=(u-s+t)/(o+i-s+t),d=Math.acos(1-2*ni(f,0,1));return f<=0||f>=1?je/2:mu(c(d)[0].y,u)},l}var wM=[vu,u1].map(n=>{let[e,t,i]=[2,3,1].map(r=>sa(n.map(s=>s[0]),n.map(s=>s[r])));return{lead:e,trail:t,rise:i,root:n[0][0],tip:n[n.length-1][0]}});function f1(n,e,t,i=.12){let r=Math.abs(n),s=1;t>6.6&&t<13.3&&e<c1(t)-.06&&(s*=un(r,to(t)-i,to(t)+i*1.6));for(let{lead:o,trail:a,rise:c,root:l,tip:u}of wM){if(r>u+i||e>c(r)-.07)continue;let f=un(t,o(r)-i,o(r)+i)*(1-un(t,a(r)-i,a(r)+i));s*=1-f*un(r,l-.9,l-.5)*(1-un(r,u-i,u+i))}return s}function xu(n,e,t){let i=Math.max(e,0);if(n<1)return[i*n,t];if(n<3){let r=je/2*(2-n);return[i+t*Math.cos(r),t*Math.sin(r)]}if(n<5)return[i*(4-n),-t];if(n<7){let r=je/2*(n-6);return[-i-t*Math.cos(r),t*Math.sin(r)]}return[i*(n-8),t]}var as=[0,...lt(1,3,6),4,...lt(5,7,6),8];function SM(n,e,t){n.bake=(E,A)=>{let T=f1(E.x,E.y,E.z);return[(.5+.5*un(A.y,-1,.35))*(.62+.38*T),T]};let i=Bd([[6.63,.006],[7.05,.034],[7.55,.046],[8.05,.05],[9.05,.052],[9.75,.085],[10.3,.15],[11.1,.195],[11.9,.165],[12.6,.1],[13.28,.008]],1),r=o1(vu),s=a1(r,0,.4,.24,.15),o=Bd([[6.63,.55],[7.05,.72],[7.55,.92],[8.05,1.06],[8.55,1.08],[9.05,1.04],[9.6,.98],[10.3,.87],[11.1,.8],[11.9,.8],[12.6,.84],[13.28,.9]],1),a=(E,A)=>A/Math.max(to(E),.05),c=E=>Math.asin(Math.min(.9,i(E)/to(E))),l=7.74,u=9.78,f=E=>{let A=ni((E-l)/(u-l),0,1),T=Math.asin(Math.min(.95,.8*Od[4](E)/to(E))),w=c(E)+a(E,.016);return w+Math.max(0,T-w)*Math.pow(4*A*(1-A),Ye(1.05,.42,Math.min(1,A*1.5)))},d=[...lt(0,1,9).map(E=>6.63+(l-6.63)*E**1.35),...lt(0,1,15).map(E=>Ye(l,u,(1-Math.cos(je*E))/2)).slice(1),...lt(u,13.28,12).slice(1)],h=d.map(E=>Math.min(o(E),s.edge(E)-a(E,.045))),g=h.map((E,A)=>(h[Math.max(0,A-1)]+2*E+h[Math.min(h.length-1,A+1)])/4),x=E=>{let A=Math.max(1,d.findIndex(T=>T>=E));return Ye(g[A-1],g[A],(E-d[A-1])/(d[A]-d[A-1]))},m=d.filter(E=>E>=l&&E<=u);function p(E,A,T,w,M,S=d,R={}){let C=(P,L)=>Ye(T(L),w(L),P);E.patch(A,(P,L)=>Vn(C(P,L),L),M,S,{normal:(P,L)=>Xi(C(P,L),L),uv:(P,L,[F,V])=>[F+V,L],...R})}n.both(E=>{e.frame.makeScale(E,1,1);let A=C=>c(C)+a(C,.016),T=C=>C>l&&C<u?f(C)+a(C,.022)*Math.min(1,(f(C)-A(C))*12):A(C);p(n,"ivory",()=>0,c,3),p(n,"gold",c,A,1),p(n,"gold",f,T,1,m,{lift:.003}),p(n,"navy",T,x,5),p(n,"gold",x,C=>x(C)+a(C,.015),1),p(n,"ivory",C=>x(C)+a(C,.015),C=>je/2-a(C,.011),3),p(n,"gold",C=>je/2-a(C,.011),C=>je/2+a(C,.011),1);let w=lt(0,1,9),M=C=>je/2+a(C,.011),S=(C,P)=>Ye(M(P),je,C);E>0?p(n,"ivory",M,()=>je,w.length-1):AM(n,e,S,d,w);for(let[C,P,L]of[[7.38,1.02,3.1],[9.9,.98,1.5],[9.94,1.66,3.1],[11.35,.84,1.4],[12.2,.86,3.1]])n.patch("seam",Vn,lt(P,L,14),[C,C+.005],{normal:Xi,lift:.0012,fine:5});for(let[C,P,L,F]of[[10.35,11,1.9,2.35],[7.55,7.86,1.86,2.4]]){for(let V of[L,F])n.patch("seam",Vn,[V,V+a(C,.005)],lt(C,P,6),{normal:Xi,lift:.0012,fine:5});for(let V of[C,P])n.patch("seam",Vn,lt(L,F,5),[V,V+.005],{normal:Xi,lift:.0012,fine:5});for(let V of[L+.06,F-.06])for(let D of[C+.04,P-.035])n.bolt("bare",Vn(V,D),.012,.004,Xi(V,D))}p(e,"glass",A,f,7,m,{lamp:.56});let R=(C,P)=>{let L=Vn(C,P),F=Xi(C,P);return L.map((V,D)=>V-.028*F[D])};n.patch("cabin",(C,P)=>R(C*A(P),P),2,m,{flip:!0,shade:.5}),n.patch("cabin",(C,P)=>R(Ye(f(P),1.5,C),P),3,m,{flip:!0,shade:(C,P)=>.25+.75*Math.exp(-6*(P-8.42)**2)})}),e.frame.identity(),TM(n);for(let[E,A]of[vu,u1].entries()){let T=E?o1(A):r,w=l1(T,-1),M=E?a1(T,-.3,.2,.16,.085):s,S=lt(0,1,16).map(L=>1-(1-L)**1.25),R=L=>Ye(2.62,E?2.1:1.86,un(L,.03,.4)),C=[["gold",()=>-.15,()=>.15,2],["ivory",()=>.15,R,6],["gold",R,L=>R(L)+.035,1],["navy",L=>R(L)+.035,()=>2.86,3],["gold",()=>2.86,()=>3.26,2],["ivory",()=>3.26,()=>2*je-.15,6]],P=C.map(([,L,F,V])=>lt(L(0),F(0),V));n.both(()=>{for(let[N,O,X,j]of C){let ue=(oe,J)=>Ye(O(J),X(J),oe);n.patch(N,(oe,J)=>T(ue(oe,J),J),j,S,{flip:!0,normal:(oe,J)=>w(ue(oe,J),J),uv:(oe,J,[q,,de])=>[q,de]})}for(let[N,O]of[["gold",P[0]],["ivory",[...P[1],...P[2].slice(1),...P[3].slice(1)]],["gold",P[4]],["ivory",P[5]]]){let X=O.length-1,j=[O[0],O[X]].map(ue=>[ue,Ye(ue<1?0:ue>4?2*je:je,ue,.06)]);n.patch(N,(ue,oe)=>{let J=1-un(oe,0,.8),q=Ye(j[0][0],j[0][1],J),de=Ye(j[1][0],j[1][1],J);return M(Ye(q,de,(ue-O[0])/(O[X]-O[0])),oe)},O,4,{flip:!0,uv:(ue,oe,[J,q,de])=>[J+q,de]})}let L=(N,O)=>n.patch("seam",T,N,O,{flip:!0,normal:w,lift:.0013,fine:5});for(let N of[.2,.44,.66])L(lt(.2,2.55-.5*N,6),[N,N+9e-4]),L(lt(3.3,2*je-.2,7),[N,N+9e-4]);L([2*je-2.12,2*je-2.112],lt(.03,.8,9));let[F,V,D,G]=A[A.length-1];n.lathe("beacon",[[0,-.05],[.012,-.03],[.016,0],[.012,.03],[0,.05]],10,{at:[F,V,(D+G)/2],axis:[0,0,1]})})}let _=[[9.98,.6,.078],[9.72,.632,.096],[9.55,.668,.124],[9.5,.69,.142],[9.53,.712,.156],[9.72,.73,.168],[10.4,.735,.172],[11.2,.7,.15],[11.85,.64,.112],[12,.622,.098],[11.98,.6,.084],[11.8,.57,.066]],y=[0,1,2].map(E=>sa(lt(0,1,_.length-1),_.map(A=>A[E]))),v=(E,A)=>{let[T,w,M]=y.map(C=>C(A)),[S,R]=xu(E,w-M,M);return[2.08+S,1.27+R,T]},b=E=>E/(_.length-1);n.both(()=>{n.patch("throat",v,as,lt(0,b(2),5),{shade:(E,A)=>Ye(1,.05,ni(A/b(2),0,1)**.6)}),n.patch("gold",v,as,lt(b(2),b(4.3),5)),n.patch("ivory",v,as,lt(b(4.3),b(8),8),{uv:(E,A,[T,w,M])=>[T+w,M]}),n.patch("gold",v,as,lt(b(8),b(10),4)),n.patch("throat",v,as,lt(b(10),1,2),{shade:(E,A)=>ni((A-b(10))/b(1),.05,1)});for(let[E,A,T,w]of[[9.93,.52,.062,-1],[11.84,.5,.05,1]]){n.block("void",2.08,1.27,E-w*.02,1.2,T*2.5,.02);for(let M=-6;M<=6;M++)n.patch("ion",(S,R)=>[2.08+(M+w*(.4-.8*S))*A/6.4,1.27+T*1.35*(R-.5),E+w*.003],1,1,{lamp:0})}for(let E=-3;E<=3;E++)n.block("steel",2.08+E*.165,1.27,9.73,.01,.2,.22,0,{shade:.8});for(let E=0;E<6;E++)n.block("void",2.819,1.27,10.3+E*.12,.012,.13,.05,0,{spin:[.35,0,0]});n.patch("seam",(E,A)=>{let[T,w]=xu(E,.56,.1735);return[2.08+T,1.27+w,A]},as,[10.86,10.865],{fine:5})}),Ud(n,0,8.12,1.2,.2),Ud(n,-1.95,10.55,1.12,.255),Ud(n,1.95,10.55,1.12,.255),CM(n),IM(e,t),n.bake=null}function TM(n){let e=(i,r)=>ni(.25+.9*Math.exp(-5*(r-8.62)**2-2.5*(i-1.95)**2),0,1);n.patch("cabin",(i,r)=>[i*(h1(1.55,r)-.03),1.55,r],lt(-1,1,2),lt(7.95,9.76,8),{shade:.35}),n.patch("cabin",(i,r)=>{let s=Vn(i,9.76);return[s[0]*.96,Ye(1.55,s[1]-.03,r),9.74]},lt(-1.2,1.2,12),2,{shade:.4}),n.plate("cabin",[[-.6,1.55],[.6,1.55],[.46,1.84],[0,1.9],[-.46,1.84]],.05,.012,{at:[0,0,8.36],shade:.8}),n.hose("gold",[[-.48,1.83,8.385],[-.25,1.885,8.4],[0,1.905,8.405],[.25,1.885,8.4],[.48,1.83,8.385]],.008,{steps:12,sides:5});for(let[i,r,s]of[[-.3,1.73,.06],[-.13,1.77,.07],[.05,1.775,.075],[.24,1.75,.065]])n.lathe("gold",[[s-.01,0],[s,.006],[s-.004,.016]],18,{at:[i,r,8.386],axis:[0,0,1]}),n.lathe("dial",[[s-.012,.004],[0,.004]],14,{at:[i,r,8.386],axis:[0,0,1],shade:.55});n.rod("steel",[0,1.6,8.42],[0,1.78,8.56],.018),n.hose("ivory",[[-.15,1.86,8.56],[-.15,1.78,8.57],[-.05,1.765,8.575],[.05,1.765,8.575],[.15,1.78,8.57],[.15,1.86,8.56]],.015,{steps:14});let t=(i,r)=>{let s=[[8.74,1.745],[8.8,1.77],[9,1.745],[9.12,1.76],[9.18,1.86],[9.23,2.02],[9.28,2.16],[9.29,2.2]],o=i*(s.length-1),a=Math.min(s.length-2,Math.floor(o)),c=o-a;return[r,Ye(s[a][1],s[a+1][1],c),Ye(s[a][0],s[a+1][0],c)]};n.patch("leather",(i,r)=>{let[,s,o]=t(r,i),a=Math.abs(i)**3*6;return[i,s+a*.5,o-a*1.2*r]},lt(-.23,.23,8),14,{shade:(i,r,[,s,o])=>e(s,o)*(1-.35*Math.cos(i*60)**8)}),n.block("leather",0,1.69,8.96,.44,.1,.42,.03,{shade:.45}),n.block("dark",0,1.99,9.31,.44,.44,.05,.02,{spin:[.24,0,0],shade:.4}),n.block("ivory",0,2.255,9.27,.25,.13,.075,.03,{spin:[.16,0,0],shade:.8});for(let i of[-.09,.09])n.patch("cream",(r,s)=>{let[,o,a]=t(Ye(.5,1,s),0);return[i+(r-.5)*.045+i*.12*Math.sin(3*s),o+.004,a-.014]},1,8,{shade:.85}),n.block("gold",i*1.1,1.9,9.165,.055,.035,.012,.004,{spin:[.3,0,0]})}function AM(n,e,t,i,r){let a=S=>je/2+.011/to(S),c=[1,4],l=[8.44-.145,8.44+.145],u=[...i.filter(S=>l.every(R=>Math.abs(S-R)>.02)),...l].sort((S,R)=>S-R),f=(S,R)=>Xi(t(S,R),R),d=(S,R)=>Vn(t(S,R),R),h=(S,R,[C,P])=>[C+P,R];n.patch("ivory",d,r.slice(0,c[0]+1),u,{normal:f,uv:h}),n.patch("ivory",d,r.slice(c[1]),u,{normal:f,uv:h}),n.patch("ivory",d,r.slice(c[0],c[1]+1),u.filter(S=>S<=l[0]),{normal:f,uv:h}),n.patch("ivory",d,r.slice(c[0],c[1]+1),u.filter(S=>S>=l[1]),{normal:f,uv:h});let g=(r[c[0]]+r[c[1]])/2,x=(r[c[1]]-r[c[0]])/2,m=(S,R)=>{let C=Math.cos(S),P=Math.sin(S),L=(Math.abs(C)**9+Math.abs(P)**9)**(-1/9);return[g+x*R*L*P,8.44+.145*R*L*C]},p=lt(0,2*je,32),_=[[.84,-.02],[.86,.008],[.93,.014],[1.02,.012],[1.1,.001]];n.patch("gold",(S,R)=>{let C=Math.min(3,Math.floor(R*4)),P=R*4-C,[L,F]=m(S,Ye(_[C][0],_[C+1][0],P)),V=f(L,F);return d(L,F).map((D,G)=>D+V[G]*Ye(_[C][1],_[C+1][1],P))},p,4,{flip:!1}),e.patch("glass",(S,R)=>d(...m(S,Math.max(.001,R*.86))),p,2,{lamp:.12,normal:(S,R)=>f(...m(S,Math.max(.001,R*.86)))});let[y,v,b,E,A]=[.1,1.235,1.5,8.44-.22,8.44+.24],T=(S,R,C)=>Ye(y,h1(R,C)-.012,S),w=(S,R,C)=>ni(1.2-1.7*Math.hypot(S-.42,R-1.46,C-8.44),.08,1),M=(S,R)=>n.patch("cabin",S,4,4,{shade:(C,P,L)=>w(...L),lamp:0,...R});M((S,R)=>[y,Ye(v,b,S),Ye(E,A,R)],{flip:!0}),M((S,R)=>{let C=Ye(E,A,R);return[T(S,v,C),v,C]}),M((S,R)=>{let C=Ye(v,b,R);return[T(S,C,E),C,E]},{flip:!0}),M((S,R)=>{let C=Ye(v,b,R);return[T(S,C,A),C,A]}),n.block("cabin",.27,b-.03,8.44,.3,.06,.4,.012,{lamp:0}),n.block("dial",.46,b-.018,8.44,.05,.01,.12,.003,{lamp:0,shade:.6}),RM(n,.4,v+.004,8.44+.02)}function RM(n,e,t,i){let r=[[0,.012,.036,.098],[0,.03,.038,.1],[.004,.052,.037,.094],[.018,.074,.035,.076],[.034,.098,.033,.056],[.042,.125,.034,.05],[.044,.16,.037,.052],[.044,.186,.039,.054]],[s,o,a,c]=[0,1,2,3].map(u=>sa(lt(0,1,7),r.map(f=>f[u])));n.patch("boot",(u,f)=>{let d=Math.max(0,-Math.cos(u))*(1-f);return[e+a(f)*Math.sin(u)*(1-.12*d),t+o(f)-.008*d,i+s(f)+c(f)*Math.cos(u)]},lt(0,2*je,16),lt(0,1,9),{flip:!0,lamp:0,shade:(u,f)=>.55+.45*f}),n.block("rubber",e,t+.007,i-.004,.074,.014,.198,.005,{lamp:0}),n.block("rubber",e,t+.018,i+.066,.066,.024,.06,.004,{lamp:0});let l=(u,f)=>[e+.039*Math.sin(u),t+.106+.016*(f-.5)+.012*Math.cos(u),i+.036+.058*Math.cos(u)];n.patch("leather",l,lt(0,2*je,14),1,{flip:!0,lamp:0}),n.lathe("gold",[[.008,0],[.014,.003],[.016,.007],[.012,.009]],12,{at:[e+.041,t+.107,i+.03],axis:[1,0,0],lamp:0})}function Ud(n,e,t,i,r){let s=!e,o=s?.1:.14,a=s?.1:.145,c=n.frame.clone();n.frame.multiply(new Xe().makeTranslation(e,0,t));let l=[[r*.56,-.5],[r*.84,-.55],[r*.97,-.38],[r,-.09],[r*.97,0],[r,.09],[r*.97,.38],[r*.84,.55],[r*.56,.5]].map(([y,v])=>[y,v*o]);for(let y of[-1,1]){let v=[y*a,r,0];n.lathe("rubber",l,18,{at:v,axis:[1,0,0]}),n.lathe("silver",[[r*.57,.44*o],[r*.5,.4*o],[r*.42,.12*o],[r*.2,.2*o],[r*.17,.5*o],[0,.52*o]],14,{at:v,axis:[y,0,0]}),n.lathe("gold",[[r*.6,.43*o],[r*.57,.5*o]],16,{at:v,axis:[y,0,0]});for(let b=0;b<6;b++){let E=b*je/3;n.lathe("void",[[r*.06,0],[0,0]],6,{at:[v[0]+y*o*.22,r+r*.33*Math.cos(E),r*.33*Math.sin(E)],axis:[y,0,0]})}if(!s)for(let b of[-1,1])n.plate("gold",[[r*.5,0],[r*1.42,0],[r*1.42,.05],[r*.86,.14]].map(([E,A])=>[b*E,A]),.13,.008,{plane:"zy",at:v})}let u=s?.75:1;n.drum("steel",[0,r,0],.042*u,a*2-o,{axis:[1,0,0]});let f=r+(i-r)*.43;n.lathe("steel",[[0,-.075],[.05,-.07],[.066,-.02],[.066,.03],[.046,.06]].map(([y,v])=>[y*u,v]),16,{at:[0,r,0]}),n.rod("silver",[0,r+.05,0],[0,f+.02,0],.043*u,18),n.lathe("gold",[[.046,0],[.074,.004],[.078,.02],[.078,.042],[.07,.05]].map(([y,v])=>[y*u,v]),16,{at:[0,f,0]}),n.lathe("ivory",[[.068,0],[.07,.01],[.07,.19],[.082,.22],[.082,i-f]].map(([y,v])=>[y*u,v]),16,{at:[0,f+.05,0]});let d=(r+f)/2+.02,h=s?-.17:.19,g=Math.sign(h);for(let[y,v]of[[r+.03,d-.012],[f+.03,d+.012]]){let b=Math.hypot(h,v-y),E=[(y-v)/b*.022,h/b*.022];n.plate("steel",[[g*.05+E[0]*g,y+E[1]*g],[h,v+E[1]*.7*g],[h,v-E[1]*.7*g],[g*.05-E[0]*g,y-E[1]*g]],.045,.005,{plane:"zy"})}n.drum("gold",[0,d,h],.017,.075,{axis:[1,0,0],sides:10});let x=s?.5:.62;n.rod("silver",[0,f+.13,.06],[0,f+.13+(i-f)*.4,x*.62],.02*u),n.rod("steel",[0,f+.13+(i-f)*.36,x*.56],[0,i+.08,x],.03*u),n.drum("gold",[0,f+.12,.072],.024,.1,{axis:[1,0,0],sides:10}),n.hose("rubber",[[.05*u,r+.03,.03],[.1*u,r+.14,.07],[.105*u,f,.055],[.09*u,f+.2,.02],[.05,i,.02]],.008,{steps:14,sides:5});let m=s?.13:.2,p=s?.36:.42,_=s?.02:.005;n.block("void",0,i-.035+_,.1,m*2,.07,p*2,.004);for(let y=-2;y<=2;y++)n.block("bronze",0,i-.068+_,.1+y*p*.38,m*1.9,.012,.016,.002,{shade:.6});for(let y of[-1,1]){let v=[[.1-p,i+.01],[.1+p,i+.01],[.1+p*.82,i-.17],[.1-p*.78,i-.17]];n.plate("ivory",v,.014,.004,{plane:"zy",at:[y*(m+.02),0,0],spin:null}),n.plate("navy",v.map(([b,E])=>[Ye(.1,b,.86),Ye(i-.075,E,.78)]),.006,0,{plane:"zy",at:[y*(m+.011),0,0]});for(let b of[-.6,.6])n.drum("gold",[y*(m+.02),i+.004,.1+b*p],.012,.07,{axis:[0,0,1],sides:8})}if(s){n.block("steel",0,f+.16,-.075,.13,.05,.05,.01);for(let y of[-1,1])n.lathe("gold",[[.02,0],[.036,.01],[.04,.05],[.033,.052]],14,{at:[y*.042,f+.16,-.09],axis:[0,0,-1]}),n.lathe("warm",[[.034,.04],[0,.046]],12,{at:[y*.042,f+.16,-.09],axis:[0,0,-1],shade:.4})}n.frame.copy(c)}function CM(n){let t=(s,o,a=0)=>{let c=Vn(s,o),l=Xi(s,o);return[-1*(c[0]+a*l[0]),c[1]+a*l[1],o+a*l[2]]},i=(s,o,a,c,l,u,f)=>n.patch(s,(d,h)=>{let g=1+.16*Math.sin(3*d+f)+.1*Math.sin(7*d+2*f)+.05*Math.sin(13*d);return t(o+c*h*g*Math.sin(d),a+l*h*g*Math.cos(d),u)},lt(0,2*je,22),1,{flip:!0,normal:(d,h)=>{let[g,x,m]=Xi(o+c*h*Math.sin(d),a+l*h*Math.cos(d));return[-1*g,x,m]}});for(let[s,o,a,c,l]of[[1.36,8.17,.1,.12,1],[1.44,8.34,.05,.05,4],[1.3,8.03,.035,.05,2.6]])i("primer",s,o,a,c,.0014,l),i("bare",s,o,a*.72,c*.8,.0022,l+.3);let r=[[1.02,8.1,0],[1.04,8.1,.055],[1.06,8.14,.075],[1.09,8.32,.075],[1.1,8.36,.055],[1.1,8.37,0]].map(([s,o,a])=>t(s,o,a));n.hose("gold",r,.013,{steps:20}),n.hose("polished",[r[2],r[2].map((s,o)=>(s+r[3][o])/2),r[3]],.0136,{steps:6});for(let s of[7.94,8.22])n.plate("steel",Ac(-1*.53,1.29,.03,-1*.94,.4,.024,4),.02,.004,{at:[0,0,s]}),n.bolt("gold",[-1*.53,1.29,s+(s<8?-.01:.01)],.02,.012,[0,0,s<8?-1:1]),n.block("rubber",-1*.945,.385,s,.06,.03,.034,.006);for(let s of[.94,.55]){let o=Ye(.53,.94,(1.29-s)/.89);n.block("dark",-1*o,s,8.08,.15,.026,.26,.006),n.block("polished",-1*(o+.073),s+.003,8.08,.012,.026,.25,0);for(let a=-3;a<=3;a++)n.block("bronze",-1*(o-.008),s+.0145,8.08+a*.036,.11,.006,.01,0);n.block("bare",-1*(o+.012),s+.0148,8.075,.085,.0045,.12,0)}}function IM(n,e){let t=(i,r,s,o,a,c)=>{let[l,u,f,d]=e[i],h=(g,x)=>{let m=r+(g-.5)*o,p=s+(.5-x)*a/Math.max(.4,to(m));return[Vn(p,m),Xi(p,m)]};n.patch("ink",(g,x)=>{let[m,p]=h(g,x);return[c*(m[0]+.002*p[0]),m[1]+.002*p[1],m[2]]},6,3,{flip:c<0,uv:(g,x)=>[c>0?Ye(f,l,g):Ye(l,f,g),Ye(u,d,x)]})};t("ground",7.705,2.12,.2,.06,-1),t("ground",7.705,2.12,.2,.06,1),t("service",10.675,2.12,.34,.11,-1),t("service",10.675,2.12,.34,.11,1)}function Ac(n,e,t,i,r,s,o=7){let a=Math.atan2(r-e,i-n),c=Math.acos(ni((t-s)/Math.hypot(i-n,r-e),-1,1)),l=(u,f,d,h,g)=>lt(h,g,o).map(x=>[u+d*Math.cos(x),f+d*Math.sin(x)]);return[...l(n,e,t,a+c,a+2*je-c),...l(i,r,s,a-c,a+c)]}var eo=(n,e,t,i=3)=>[[1,1],[-1,1],[-1,-1],[1,-1]].flatMap(([r,s],o)=>lt(o*je/2,(o+1)*je/2,i).map(a=>[r*(n/2-t)+t*Math.cos(a),s*(e/2-t)+t*Math.sin(a)]));function PM(n,e,t){let i=new Xe().makeTranslation(4.6,0,6.5);n.frame.copy(i),e.frame.copy(i),n.bake=(h,g)=>[(.42+.58*un(h.y,.05,.62))*(.7+.3*un(g.y,-1,.2)),un(h.y,.1,.8)],n.block("steel",0,.43,.1,1.18,.15,.96,.03),n.block("gold",0,.51,.1,1.1,.022,.9,.006),n.block("dark",0,.335,.1,.86,.06,.72,.02);for(let h of[-.41,.61]){n.block("rubber",0,.43,h,1.2,.1,.06,.02);for(let g of[-.42,.42])n.drum("bare",[g,.43,h+Math.sign(h)*.033],.02,.012,{axis:[0,0,1],sides:6})}let r=[[-.35,.53],[-.35,.8],[-.255,1.12],[-.16,1.2],[.42,1.2],[.545,1.1],[.565,.98],[.565,.53]];n.plate("ivory",r,.84,.022,{plane:"zy"}),n.plate("navy",[[-.13,1.19],[-.09,1.245],[.38,1.245],[.43,1.19]],.7,.014,{plane:"zy"});for(let h of[-.352,.352])n.hose("gold",[[h,1.21,-.13],[h,1.252,-.09],[h,1.252,.38],[h,1.21,.425]],.008,{steps:10});n.lathe("bronze",[[.262,0],[.262,.03],[.25,.038]],32,{at:[0,1.243,.13]}),n.lathe("gold",[[.25,.034],[.238,.05],[.224,.05]],32,{at:[0,1.243,.13]}),n.lathe("steel",[[.224,.042],[.216,.046],[.216,.1],[.2,.112],[.172,.112]],32,{at:[0,1.243,.13]}),n.lathe("gold",[[.176,.11],[.168,.122],[.156,.122]],32,{at:[0,1.243,.13]}),n.lathe("navy",[[.158,.114],[.12,.132],[.06,.14],[0,.14]],28,{at:[0,1.243,.13]}),n.lathe("gold",[[.055,.136],[.05,.16],[.035,.17],[0,.172]],16,{at:[0,1.243,.13]});for(let h=0;h<12;h++){let g=(h+.5)*je/6;n.bolt("bare",[.237*Math.cos(g),1.291,.13+.237*Math.sin(g)],.0105,.01)}let s=.29,o=(h,g,x)=>[h,g+x*.28,-.362+(g-.8)*.3-x*.96],a=[s,0,0];for(let[h,g]of[[.55,-.351],[1.115,-.258]])n.rod("gold",[-.42,h,g],[.42,h,g],.006,6);n.both(()=>{n.rod("gold",[.418,.56,-.349],[.418,1.11,-.262],.006,6),n.block("seam",.3,.845,-.3475,.22,.0035,.004,0,{spin:a,shade:.8})}),n.block("dark",0,.665,-.36,.56,.24,.05,.018),n.block("gold",0,.665,-.376,.53,.212,.03,.012),n.block("void",0,.665,-.386,.504,.186,.026,.008);let c=lt(-1.05,4.2,22).map(h=>[-.09+.05*Math.cos(h),.665+.05*Math.sin(h),-.403]);n.hose("power",c,.0085,{steps:20,sides:5}),n.rod("power",[-.09,.667,-.403],[-.09,.737,-.403],.0085,8);for(let h=0;h<5;h++){let g=.032+.021*h;n.block("power",-.004+h*.034,.607+g/2,-.402,.022,g,.012,0)}for(let h of[.585,.745])n.hose("polished",[[-.25,h,-.37],[-.245,h,-.44],[-.2,h,-.455],[.2,h,-.455],[.245,h,-.44],[.25,h,-.37]],.0095,{steps:14,sides:5});for(let h of[-.055,.235])n.rod("polished",[h,.585,-.455],[h,.745,-.455],.007);for(let h=0;h<5;h++)n.block("steel",0,.868+h*.031,-.346+h*.0094,.225,.008,.028,0,{spin:[-.5,0,0]});n.plate("gold",eo(.262,.172,.02),.02,.005,{at:o(0,.93,.002),spin:a}),n.plate("void",eo(.238,.148,.014),.02,0,{at:o(0,.93,.004),spin:a}),n.both(()=>{let h=o(.25,.965,.02);n.plate("gold",eo(.21,.175,.04),.05,.008,{at:h,spin:a}),n.plate("dark",eo(.17,.135,.028),.012,0,{at:o(.25,.965,.046),spin:a}),n.plate("warm",eo(.145,.11,.022),.008,0,{at:o(.25,.965,.05),spin:a,shade:.8});for(let g of[-.036,.036])n.rod("bronze",o(.25+g,.89,.066),o(.25+g,1.045,.066),.0055,6);n.rod("bronze",o(.165,.968,.068),o(.335,.968,.068),.0055,6)}),n.both(()=>{n.plate("ivory",[[-.13,.53],[-.13,1.02],[-.06,1.12],[.42,1.12],[.5,1.04],[.5,.53]],.17,.02,{plane:"zy",at:[.47,0,0]}),n.plate("gold",eo(.25,.3,.03),.012,0,{plane:"zy",at:[.558,.77,.33]}),n.plate("void",eo(.222,.272,.022),.01,0,{plane:"zy",at:[.562,.77,.33]});for(let b=-4;b<=4;b++)for(let E of[-1,1])n.rod("bronze",[.569,.77-.128,.33+b*.024-E*.02],[.569,.77+.128,.33+b*.024+E*.02],.0032,4);for(let[b,E]of[[.6,-.08],[.6,.46],[.96,.46]])n.drum("bare",[.558,b,E],.012,.008,{axis:[1,0,0],sides:6});let h=[.6,.97,.1],g=[.6,.7,-.27];n.lathe("steel",[[.135,-.06],[.135,0],[.122,.012],[.11,.012]],24,{at:[.555,h[1],h[2]],axis:[1,0,0]}),n.plate("ivory",Ac(h[2],h[1],.098,g[2],g[1],.082),.062,.01,{plane:"zy",at:[.612,0,0]});for(let[b,E,A,T]of[[.64,...h.slice(1),.082],[.64,...g.slice(1),.068]])n.lathe("gold",[[T,-.01],[T,.012],[T*.88,.02],[T*.78,.02]],24,{at:[b,E,A],axis:[1,0,0]}),n.lathe("dark",[[T*.8,.006],[T*.66,.018],[T*.5,.018]],20,{at:[b,E,A],axis:[1,0,0]}),n.lathe("silver",[[T*.5,.01],[T*.46,.034],[T*.34,.042],[0,.042]],14,{at:[b,E,A],axis:[1,0,0]});let x=[.71,1.06,.42],m=[.71,.8,-.29],p=b=>x.map((E,A)=>Ye(E,m[A],b)),_=m.map((b,E)=>b-x[E]);n.plate("steel",Ac(x[2],x[1],.045,.4,.93,.07),.03,.005,{plane:"zy",at:[.665,0,0]}),n.block("steel",.61,.95,.41,.13,.1,.12,.012);for(let b of[x,m])n.drum("silver",b,.024,.125,{axis:[1,0,0],sides:12});n.plate("steel",Ac(m[2],m[1],.042,g[2],g[1],.06),.026,.005,{plane:"zy",at:[.668,0,0]}),n.drum("steel",p(.05),.036,.07,{axis:_,sides:14}),n.rod("ivory",p(.1),p(.58),.046,18);for(let[b,E]of[[.1,.05],[.33,.05],[.58,.052]])n.drum("gold",p(b),E,.024,{axis:_,sides:14});n.hose("rubber",[p(.6),p(.7),p(.79)],.036,{steps:14,sides:10,swell:(b,E)=>(E%2?.74:1.06)*(1-.22*b)}),n.rod("silver",p(.78),p(.97),.021,12),n.drum("steel",p(.97),.036,.05,{axis:_,sides:12}),n.block("steel",.575,.7,-.335,.11,.12,.13,.014),n.hose("rubber",[[.57,.7,-.36],[.535,.7,-.43],[.47,.7,-.475]],.062,{steps:10,sides:10,swell:(b,E)=>E%2?.82:1.04}),n.block("steel",.425,.7,-.5,.11,.17,.13,.016),n.lathe("gold",[[.052,-.006],[.052,.012],[.044,.02],[.03,.02]],18,{at:[.425,.7,-.565],axis:[0,0,-1]}),n.lathe("dark",[[.034,.006],[.02,.03],[0,.032]],12,{at:[.425,.7,-.565],axis:[0,0,-1]});for(let b of[-1,1]){let E=[[.425,.028],[.445,.075],[.43,.13],[.37,.175],[.225,.185],[.145,.155],[.118,.1],[.128,.058],[.17,.058],[.187,.098],[.24,.118],[.315,.112],[.35,.07],[.36,.028]].map(([A,T])=>[A,.7+b*T]);n.plate("silver",E,.062,.008,{at:[0,0,-.55]}),n.plate("ivory",[[.405,.1],[.36,.145],[.235,.158],[.225,.14],[.33,.13],[.385,.085]].map(([A,T])=>[A,.7+b*T]),.066,0,{at:[0,0,-.55]}),n.block("rubber",.149,.7+b*.051,-.55,.044,.02,.058,.004);for(let A=0;A<5;A++)n.block("rubber",.205+A*.028,.7+b*(.104+.006*Math.sin(A*.8)),-.55,.017,.018,.058,.003,{spin:[0,0,b*.7]});for(let[A,T,w]of[[.405,.07,.018],[.19,.15,.011]])n.drum("bronze",[A,.7+b*T,-.55],w,.084,{axis:[0,0,1],sides:10});n.rod("silver",[.452,.7+b*.03,-.485],[.43,.7+b*.11,-.515],.011,8)}let y=[[[.33,1.222,.38],[.33,1.33,.38],[.47,1.39,.33],[.66,1.33,.24],[.7,1.17,.22],[.71,1.04,.23]],[[.33,1.222,.24],[.33,1.32,.23],[.46,1.36,.12],[.55,1.24,-.1],[.56,1,-.3],[.505,.87,-.42],[.44,.84,-.47],[.425,.775,-.49]]];for(let b of y){n.hose("rubber",b,.0165,{steps:20,sides:6});for(let[E,A]of[[b[0],b[1]],[b.at(-1),b.at(-2)]]){let T=A.map((S,R)=>S-E[R]),w=Math.hypot(...T),M=S=>E.map((R,C)=>R+T[C]/w*S);n.drum("gold",M(.012),.027,.024,{axis:T,sides:6}),n.drum("silver",M(.036),.021,.03,{axis:T,sides:8})}}let v=[[.4,1.11,-.02],[.4,1.2,-.02],[.42,1.29,0],[.43,1.31,.06],[.43,1.31,.42],[.42,1.29,.48],[.4,1.2,.5],[.4,1.11,.5]];n.hose("gold",v,.0175,{steps:18,sides:6}),n.hose("rubber",[[.43,1.31,.12],[.43,1.31,.24],[.43,1.31,.36]],.0215,{steps:8,sides:8});for(let b of[-.22,.44]){n.lathe("gold",[[.052,0],[.06,.012],[.06,.03],[.045,.04]],16,{at:[.5,.32,b]}),n.block("steel",.5,.31,b+.02,.135,.022,.12,.008);for(let E of[-1,1])n.plate("steel",Ac(b+.02,.3,.032,b+.05,.158,.036,3),.014,0,{plane:"zy",at:[.5+E*.062,0,0]});n.lathe("rubber",[[.09,-.046],[.138,-.05],[.156,-.022],[.151,-.006],[.151,.006],[.156,.022],[.138,.05],[.09,.046]],16,{at:[.5,.158,b+.05],axis:[1,0,0]});for(let E of[-1,1])n.lathe("bronze",[[.093,.038],[.075,.03],[0,.034]],14,{at:[.5,.158,b+.05],axis:[E,0,0]});n.drum("gold",[.5,.158,b+.05],.017,.16,{axis:[1,0,0],sides:10})}});let[l,u,f,d]=t.tug;n.block("gold",...o(0,1.066,.004),.3,.056,.014,.004,{spin:a}),e.add("ink",new _t(.29,.046),{matrix:new Xe().makeRotationY(je),spin:a,at:o(0,1.066,.0125)}),yu(e,l,u,f,d),n.bake=null,n.frame.identity(),e.frame.identity()}function yu(n,e,t,i,r){let{uv:s}=n.last().attributes;for(let o=0;o<s.count;o++)s.setXY(o,Ye(e,i,s.getX(o)),Ye(t,r,s.getY(o)))}function LM(n,e,t){let i=new Xe().makeTranslation(-6,0,6.6);n.frame.copy(i),e.frame.copy(i),n.bake=(o,a)=>[(.4+.6*un(o.y,.1,1))*(.72+.28*un(a.y,-1,.3)),1],n.block("steel",0,.1,0,1.56,.2,1.36,.02),n.block("gold",0,.2,0,1.5,.014,1.3,.004),n.block("steel",0,.204,0,1.45,.012,1.25,0,{shade:.6});for(let o=-6;o<=6;o++)n.block("dark",o*.11,.211,-.5,.07,.008,.28,.002);n.both(()=>{for(let o of[-.6,.6])n.block("steel",.735,1.2,o,.07,2,.075,.01),n.block("gold",.735,.25,o,.1,.09,.1,.01),n.plate("steel",[[0,0],[-.17,0],[0,-.17]],.02,.003,{at:[.71,2.14,o]});for(let o of[.55,2.18])n.block("steel",.735,o,0,.055,.06,1.2,.008);n.rod("gold",[.72,1.02,-.56],[.72,1.02,.56],.02)});for(let o of[-.6,.6])n.block("steel",0,2.18,o,1.54,.075,.08,.01);n.rod("gold",[-.7,2.03,.3],[.7,2.03,.3],.034,16);for(let[o,a]of[-.48,0,.48].entries()){let c=[[.21,.2,.17],[.23,.205,.175],[.9,.205,.175],[1.36,.205,.175],[1.45,.19,.16],[1.52,.14,.112],[1.545,.05,.045],[1.55,.001,.001]],l=[0,1,2].map(v=>sa(lt(0,1,c.length-1),c.map(b=>b[v]))),u=(v,b)=>{let E=Math.max(l[1](b),.001),A=Math.max(l[2](b),.001),[T,w]=xu(v,E-.11,.11);return[a+T,l[0](b),.02+w*A/.11]};n.patch("navy",u,as,[0,1,2,3,3.5,4,4.5,5,5.5,6,7].map(v=>v/7),{flip:!0,uv:(v,b,[E,A,T])=>[E+T,A]});for(let v of[.33,1.3])n.patch("gold",(b,E)=>{let[A,T]=xu(b,.098,.114+.008*Math.sin(je*E));return[a+A,v+(E-.5)*.024,.02+T*1.57]},as,3,{flip:!0});let f=[a,1.74,-.3],d=[0,0,-1];n.rod("bronze",[a,1.53,.02],[a,1.74,.02],.036,14),n.drum("gold",[a,1.565,.02],.052,.035),n.lathe("bronze",[[0,-.36],[.05,-.36],[.06,-.3],[.09,-.12],[.13,-.06],[.138,0]],20,{at:f,axis:d}),n.lathe("gold",[[.138,-.005],[.156,.004],[.162,.022],[.156,.042],[.14,.05],[.125,.036]],36,{at:f,axis:d}),n.lathe("dark",[[.126,.042],[.118,-.012]],28,{at:f,axis:d,shade:.55}),e.lathe("glass",[[.127,.04],[.085,.056],[0,.064]],24,{at:f,axis:d,lamp:.035}),n.lathe("cream",[[.119,-.012],[0,-.012]],28,{at:f,axis:d,shade:.8}),e.add("ink",new Oi(.117,32).rotateY(je),{at:[a,1.74,-.2895]}),yu(e,...t.dial);let h=[.72,-2.2,.35][o],g=v=>[a+v*Math.sin(h),1.74+v*Math.cos(h),-.312];n.rod("void",g(-.03),g(.088),.0032,5),n.drum("gold",[a,1.74,-.313],.011,.014,{axis:d,sides:12}),n.hose("bronze",[[a+.1,1.7,-.14],[a+.15,1.62,-.1],[a+.16,1.5,-.06],[a+.15,1.4,0]],.011,{steps:8,sides:5});let x=a-.11,m=[.24,.03,.17][o];for(let v of[.93,1.235])n.drum("gold",[x,v,-.185],.027,.04,{sides:12}),n.rod("gold",[x,v,-.185],[x,v,-.13],.014,8);n.rod("void",[x,.945,-.176],[x,1.22,-.176],.009,6),n.rod("fuel",[x,.945,-.187],[x,.945+m,-.187],.0115,8,{shade:.8}),e.rod("glass",[x,.945,-.187],[x,1.22,-.187],.018,10,{lamp:.14});let p=a+.075;n.patch("primer",(v,b)=>[p+.012+.085*b*(1+.13*Math.sin(4*v+o))*Math.sin(v),1.06+.15*b*(1+.1*Math.sin(5*v+2*o))*Math.cos(v),-.1575],lt(0,2*je,22),1),n.patch("bare",(v,b)=>[p+.015+.055*b*(1+.16*Math.sin(3*v+o))*Math.sin(v),1.08+.1*b*(1+.12*Math.sin(5*v+o))*Math.cos(v),-.1585],lt(0,2*je,22),1),n.block("dark",p,.955,-.2,.09,.09,.09,.012),n.lathe("gold",[[.03,0],[.046,.05],[.05,.06],[.043,.062]],14,{at:[p,.945,-.21],axis:[0,1,-.28]}),n.hose("silver",[[p,.95,-.215],[p,1.03,-.24],[p,1.1,-.262],[p,1.15,-.29]],.0185,{steps:6,sides:8}),n.hose("steel",[[p,1.1,-.262],[p,1.155,-.292],[p,1.18,-.34],[p,1.165,-.4]],.031,{steps:9,sides:8,swell:v=>1.05-.25*Math.abs(v-.45)}),n.hose("gold",[[p,1.1,-.29],[p,1.075,-.33],[p,1.085,-.385],[p,1.14,-.405]],.0065,{steps:9,sides:4}),n.hose("bronze",[[p,1.14,-.315],[p,1.115,-.34],[p,1.115,-.375]],.0075,{steps:8,sides:5});let _=[.33,.29,.34][o],y=[[p,1.155,-.41],[p+.01,1.06,-.46],[p+.025,.72,-.47],[p+.02,_+.03,-.44],[p-.05,_-.035,-.4],[p-.14,_+.02,-.36],[p-.185,.47,-.29],[p-.185,.56,-.2],[p-.185,.57,-.155]];n.hose("rubber",y,.0195,{steps:28,sides:6});for(let[v,b]of[[y[0],[0,-1,-.3]],[y[8],[0,0,-1]]])n.drum("gold",v,.031,.032,{axis:b,sides:6}),n.drum("silver",v.map((E,A)=>E+b[A]*.03),.026,.036,{axis:b,sides:9})}n.block("gold",0,1.42,-.6,1.42,.024,.03,.005),n.block("gold",0,1.42,-.622,.56,.102,.02,.005),e.add("ink",new _t(.54,.084),{matrix:new Xe().makeRotationY(je),at:[0,1.42,-.6335]}),yu(e,...t.fuel);let r=(o,a)=>[.03+(o-.5)*.062,.925-a*.115+.006*Math.sin(6*o),-.44+.02*a*a+.01*o];n.patch("cream",r,3,5,{lamp:.9}),n.patch("cream",r,3,5,{flip:!0}),n.hose("bronze",[[.03,.92,-.44],[.045,.99,-.42],[.07,1.075,-.35]],.0022,{steps:8,sides:4});for(let o=0;o<4;o++)n.block("seam",.034,.885-o*.018,-.4395+.002*o,.044-.012*(o===3),.0024,.002,5e-4);let s=[.7,1.62,-.655];n.block("dark",s[0],s[1],s[2]+.012,.1,.17,.03,.01);for(let o=-2;o<=2;o++)n.block("void",s[0],s[1]+.035+o*.013,s[2]-.004,.06,.005,.006,.001);n.drum("dial",[s[0],s[1]-.045,s[2]-.004],.0085,.01,{axis:[0,0,1],sides:12}),n.hose("gold",[[s[0],s[1]-.1,s[2]+.02],[s[0],s[1]-.115,s[2]-.01],[s[0],s[1]-.1,s[2]-.02]],.006,{steps:8}),n.lathe("dark",[[0,-.05],[.017,-.046],[.02,-.01],[.026,.012],[.032,.03],[.032,.05]],18,{at:[s[0],s[1]-.16,s[2]+.005],axis:[0,1,-.15]}),n.lathe("silver",[[.032,.046],[.033,.062],[.024,.078],[0,.084]],18,{at:[s[0],s[1]-.16,s[2]+.005],axis:[0,1,-.15]}),n.hose("rubber",lt(0,1,84).map(o=>{let a=[Ye(s[0],.725,o),Ye(s[1]-.212,.72,o)-.13*Math.sin(je*o),Ye(s[2]+.01,-.63,o)],c=o*2*je*15;return[a[0]+.013*Math.cos(c),a[1],a[2]+.013*Math.sin(c)-.012]}),.0036,{steps:112,sides:3}),n.plate("steel",[[-.7,2.08],[-.6,2.14],[-.56,2.14],[-.56,2.08]],1.24,.005,{plane:"zy"}),n.block("warm",0,2.083,-.625,1.1,.014,.05,.004,{shade:.55}),n.bake=null,n.frame.identity(),e.frame.identity()}var os=[5.25,7,8.75,10.5,12.25],Nd=n=>[[7.77,0],[7.77,2.3],[7.3-.34*n,3.45-.05*n],[6.95-.62*n,4.32-.16*n],[6-.75*n,4.8-.24*n],[1.95-.1*n,5.95-.5*n],[0,5.95-.5*n]];function DM(n,e,t){n.block("wall",0,3.15,14.12,16.2,6.3,.18,0,{shade:.2}),n.block("wall",0,6.39,9,16.2,.18,10.2,0,{shade:.28}),n.both(()=>{n.block("wall",8.09,3.15,9,.18,6.3,10.2,0,{shade:.3});for(let[x,m]of os.entries()){let p=Nd(x/(os.length-1)),_=(T,w,M)=>(.34+.66*un(w,7.5,1.2))*(1-.35*un(M,.1,.5)),y=[[.52,-.1,"web"],[.18,-.1,"web"],[.18,-.21,"steel"],[.045,-.21,"gold"],[.02,-.21,"gold"],[0,-.19,"steel"],[0,-.06,"gold"],[0,-.045,"void"],[0,.045,"gold"],[0,.06,"steel"],[0,.19,"gold"],[.02,.21,"gold"],[.045,.21,"steel"],[.18,.21,"web"],[.18,.1,"web"],[.52,.1]];n.beam(p,y,{shade:_,at:[0,0,m],lamp:.02});for(let T of[2,3,4]){let[w,M]=p[T];n.bolt("bronze",[w+.11,M+.06,m-.21],.045,.02,[0,0,-1],{shade:.7})}if(n.block("steel",7.69,.62,m,.16,1.24,.5,.03,{shade:.75,lamp:.15}),n.block("gold",7.608,1.2,m,.012,.03,.44,.002,{shade:.8}),n.block("void",7.606,.74,m,.012,.62,.13,.002),n.block("service",7.601,.74,m,.012,.54,.045,.003),n.block("gold",7.6,.74,m,.016,.02,.14,.002),x===os.length-1)continue;let v=m+.875,b=T=>1.1*Math.exp(-Math.abs(T-2.55)*1.25);n.patch("panel",(T,w)=>[7.93,Ye(.46,2.72,T),v+(w-.5)*1.3],6,4,{shade:(T,w)=>.35+.4*T,lamp:.5,uv:(T,w,[,M,S])=>[S,M]});let{tone:E}=n.last().attributes,{position:A}=n.last().attributes;for(let T=0;T<E.count;T++){let w=1-Math.min(1,Math.abs(A.getZ(T)-v)/.72)**2*.65;E.array[4*T+2]=255*ni(b(A.getY(T))*w,0,1)}for(let T of[-.68,.68])n.block("steel",7.92,1.6,v+T,.07,2.3,.07,0,{shade:.5,lamp:.12});for(let T of[-.44,.44])n.block("bronze",7.922,1.45,v+T,.012,1.5,.014,.002,{shade:.8,lamp:.4});n.block("void",7.925,1.02,v,.012,.26,.52,0);for(let T=0;T<5;T++)n.block("steel",7.918,.93+T*.046,v,.014,.012,.5,.002,{shade:.8,lamp:.3});n.block("steel",7.52,2.86,v,.84,.1,1.36,0,{shade:.6}),n.block("gold",7.095,2.88,v,.014,.035,1.34,.003,{shade:.9}),n.block("dark",7.5,2.79,v,.5,.05,.9,0,{shade:.6}),n.block("service",7.5,2.762,v,.07,.012,.62,.003);for(let T of[-.62,-.31,0,.31,.62])n.rod("gold",[7.12,2.9,v+T],[7.12,3.36,v+T],.011,4,{shade:.8});for(let T of[3.12,3.36])n.rod("gold",[7.12,T,v-.69],[7.12,T,v+.69],T>3.2?.017:.009,6,{shade:.9});for(let T of[-.4,.4])n.plate("steel",[[7.95,2.8],[7.2,2.8],[7.95,2.4]],.035,.004,{at:[0,0,v+T],shade:.5,lamp:.2})}n.block("steel",7.88,.225,9,.22,.45,9.7,.012,{shade:.55}),n.block("gold",7.77,.44,9,.012,.022,9.7,.003,{shade:.8});for(let x of[.7,.96])n.rod("gold",[7.8,x,4.3],[7.8,x,13.7],.014,8,{shade:.7,lamp:.1});let h=44;((x,m)=>n.patch("wall",(p,_)=>[Math.round(p*h*2)%2?7.99:7.9,Ye(x,m,_),Ye(4.2,13.95,p)],h*2,2,{shade:(p,_)=>(Math.round(p*h*2)%2?.12:.75)*(1-.8*_),normal:()=>[-.94,0,-.34],flip:!0}))(2.95,6.2);for(let x=0;x<os.length-1;x++){let m=Nd(x/4),p=Nd((x+1)/4);for(let _ of[3,4,5]){let y=_===5?.3:.26;n.rod(_===4?"steel":"dark",[m[_][0]+.1,m[_][1]+y,os[x]],[p[_][0]+.1,p[_][1]+y,os[x+1]],_===4?.045:.07,6,{shade:.6})}n.rod("bronze",[m[5][0]-.7,m[5][1]+.22,os[x]],[p[5][0]-.7,p[5][1]+.22,os[x+1]],.022,6,{shade:.7})}});let i=44,r=5.6,s=h=>1.25*Math.exp(-h*.95);n.patch("wall",(h,g)=>{let x=Math.round(h*i*2);return[Ye(-r,r,h),Ye(.02,5.9,g),x%2?14.02:13.93]},i*2,[0,.06,.14,.25,.4,.6,1],{normal:h=>{let g=Math.round(h*i*2)%2?.3:-.3;return[g,0,-Math.sqrt(1-g*g)]},shade:(h,g)=>(Math.round(h*i*2)%2?.2:.9)*(1-.72*g)});{let{tone:h,position:g}=n.last().attributes;for(let x=0;x<h.count;x++)h.array[4*x+2]=255*ni(s(g.getY(x)),0,1)*(h.array[4*x+1]>60?1:.3)}let o=(h,g)=>[[h,-.02,g],[h*.6,-.034,g],[-h*.6,-.034,g],[-h,-.02]],a=(h,g)=>.55+.45*Math.exp(-g*.5);n.both(()=>{for(let[g,x]of[[.022,[[.12,.1],[.12,3.05],[.46,3.4],[.46,3.75],[.9,4.06],[3.95,4.06]]],[.014,[[.27,.1],[.27,2.55],[.8,3.05],[.8,3.42],[1.22,3.72],[3.7,3.72],[4.5,3],[4.5,.1]]],[.014,[[.42,.1],[.42,2.1],[1.14,2.75],[1.14,3.1],[1.5,3.4],[3.45,3.4],[4.16,2.76],[4.16,.1]]],[.026,[[4.85,.1],[4.85,3.2],[3.95,4.06]]]])n.beam(x,o(g,"inlay"),{at:[0,0,13.92],shade:a,lamp:.25});let h=[[5.35,0],[5.35,3.5],[4.3,4.5],[1.75,4.98],[0,4.98]];n.beam(h,[[.62,-.02,"web"],[.2,-.02,"web"],[.2,-.1,"steel"],[.03,-.1,"inlay"],[0,-.075,"steel"],[0,.2]],{at:[0,0,13.84],shade:(g,x)=>.3+.5*un(x,6,.5),lamp:.1}),n.block("wall",6.9,2.9,13.93,2.3,5.8,.06,.01,{shade:.25});for(let g=0;g<4;g++)n.block("steel",1+g*1.18,.17,13.86,.78,.16,.1,.012,{shade:.6}),n.block("service",1+g*1.18,.18,13.806,.5,.035,.012,.003);n.block("inlay",2.72,.3,13.86,5.2,.02,.06,.004,{shade:.9})});let c=5.4,l=13.72,u=(h,g)=>lt(0,16,16).slice(0,-1).map(x=>{let m=x*je/8,p=g*(x%2?.765:1);return[h+p*Math.cos(m),c+p*Math.sin(m)]});n.plate("navy",[[-1.86,5.05],[1.86,5.05],[2.16,5.4],[1.86,5.76],[-1.86,5.76],[-2.16,5.4]],.06,.012,{at:[0,0,l+.06],shade:.85});let f=(h,g)=>{let x=[...h,h[0],h[1]];n.beam(x,[[g,0,"gold"],[g*.3,-.022,"gold"],[-g,0]],{at:[0,0,l+.022]})};f([[-1.86,5.05],[1.86,5.05],[2.16,5.4],[1.86,5.76],[-1.86,5.76],[-2.16,5.4]],.02);for(let h of[-1.24,0,1.24])f(u(h,.345),.02),f(u(h,.2),.011);for(let h of[-.62,.62])for(let g of[-1,1])n.beam([[h-.275,c+g*.12],[h-.13,c],[h,c+g*.13],[h+.13,c],[h+.275,c+g*.12]],[[.013,0,"gold"],[0,-.018,"gold"],[-.013,0]],{at:[0,0,l+.02]});n.block("gold",0,4.68,13.74,2.36,.3,.06,.014),n.block("dark",0,4.68,13.71,2.3,.245,.02,.006),e.add("ink",new _t(2.2,.2),{matrix:new Xe().makeRotationY(je),at:[0,4.68,13.697]}),yu(e,...t.sign);let d=(h,g)=>lt(0,4,4).map(x=>[h*Math.cos(x*je/2+g),h*Math.sin(x*je/2+g)]);for(let h of[0,je/4])for(let[g,x,m,p,_]of[["gold",.9,1,.05,5.12],["work",.925,.975,.012,5.09]]){let y=d(m*1.05,h),v=d(x*1.05,h);for(let b=0;b<4;b++){let E=[y[b],y[b+1],v[b+1],v[b]];n.plate(g,E,p,.002,{plane:"xz",at:[0,_+(h?.003:0),8.9],lamp:0})}}for(let[h,g]of[[.74,.74],[-.74,.74],[.74,-.74],[-.74,-.74]])n.rod("bronze",[h,5.13,8.9+g],[h*.8,6.3,8.9+g*.8],.012,6)}function FM(n){let a=new Uint8Array(196608),c=(f,d)=>1-un(f,0,d);for(let f=0;f<256;f++)for(let d=0;d<384;d++){let h=Ye(-7.6,7.6,(d+.5)/384),g=Ye(4.3,13.75,(f+.5)/256),x=1-un(Math.hypot(h/5.1,(g-9.4)/4.1),.34,1),m=.22+.78*f1(h*.97,.1,9.4+(g-9.4)*.97,.26);for(let[y,v,b]of[[0,8.12,.34],[-1.95,10.55,.46],[1.95,10.55,.46],[-.95,8.18,.3]])m*=1-.8*c(Math.hypot(h-y,g-v),b);for(let[y,v,b,E]of[[4.6,6.6,.56,.42],[-6,6.6,.74,.62]])m*=1-.9*c(Math.hypot(Math.max(0,Math.abs(h-y)-b),Math.max(0,Math.abs(g-v)-E)),.42);let p=Math.max(c(Math.hypot(h-4.6,g-5.3),1.7)*.4,c(Math.hypot(h+6,g-5.5),1.5)*.34),_=2*(f*384+d);a[_]=255*ni(Math.max(x,p),0,1),a[_+1]=255*ni(m,0,1)}let l=new Zt(a,384,256,tr);l.magFilter=l.minFilter=wt,l.needsUpdate=!0;let u=new ke(new _t(7.6- -7.6,13.75-4.3).rotateX(-je/2),new yt({transparent:!0,depthWrite:!1,toneMapped:!1,blending:kl,blendSrc:zl,blendDst:Hl,uniforms:{map:{value:l},power:n.power},vertexShader:`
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
      }`}));return u.position.set((-7.6+7.6)/2,.016,(4.3+13.75)/2),u.name="Hangar deck light",u}function UM(){let n=document.createElement("canvas");n.width=n.height=1024;let e=n.getContext("2d"),t={};function i(a,c,l,u,f,d){t[a]=[c/1024,1-(l+f)/1024,(c+u)/1024,1-l/1024],e&&(e.save(),e.beginPath(),e.rect(c,l,u,f),e.clip(),e.translate(c,l),d(u,f),e.restore())}function r(a,c,l,u,f,d=600,h=0){e.font=d+" "+u+"px sans-serif",e.fillStyle=f,e.textBaseline="middle",e.textAlign="center";let g=[...a].reduce((m,p)=>m+e.measureText(p).width+h,-h),x=c-g/2;for(let m of a){let p=e.measureText(m).width;e.fillText(m,x+p/2,l),x+=p+h}}let s=a=>(c,l)=>{e.fillStyle="#0b1d38",e.fillRect(0,0,c,l),e.strokeStyle="#c9924f",e.lineWidth=3,e.strokeRect(6,6,c-12,l-12),r(a,c/2,l*.53,l*.5,"#f3dfba",600,l*.06)};i("sign",0,0,1024,93,(a,c)=>r("BAY  03    /    SURVEY",a/2,c*.54,66,"#ffe0ab",600,9)),i("tug",0,100,620,96,s("TUG   /   02")),i("fuel",0,204,620,96,s("FUEL   /   06")),i("ground",0,310,320,96,(a,c)=>{r("GROUND POWER",a/2,c*.34,33,"#22344fd8",600,2),r("28 V",a/2,c*.76,28,"#22344fd8",600,3)}),i("service",330,310,400,130,(a,c)=>{e.strokeStyle="#22344fc8",e.lineWidth=3,e.strokeRect(5,5,a-10,c-10),r("SERVICE PANEL",a/2,c*.32,36,"#22344fd8",600,2),r("QUARTER TURN TO OPEN",a/2,c*.7,23,"#22344fd8",500,2)}),i("dial",0,450,512,512,a=>{e.translate(a/2,a/2),e.strokeStyle="#3c2a1c",e.lineWidth=2.5,e.beginPath(),e.arc(0,0,178,.75*je,2.25*je),e.stroke();for(let l=0;l<=40;l++){let u=(-.75+1.5*l/40)*je,f=l%5===0;e.lineWidth=f?8:3,e.beginPath(),e.moveTo(214*Math.sin(u),-214*Math.cos(u)),e.lineTo((f?172:193)*Math.sin(u),-(f?172:193)*Math.cos(u)),e.stroke()}e.lineWidth=11,e.strokeStyle="#a5562c",e.beginPath(),e.arc(0,0,150,.75*je,.92*je),e.stroke();let c=e.createRadialGradient(0,0,130,0,0,256);c.addColorStop(0,"#6b431c00"),c.addColorStop(1,"#6b431c88"),e.fillStyle=c,e.fillRect(-a/2,-a/2,a,a)});let o=new jn(n);return o.colorSpace=Ct,o.anisotropy=4,{sheet:o,art:t}}function d1(n){let e=n1({ivory:[15128766,0,.34,0,.3],navy:[729415,.15,.22,0,.3],gold:[14918487,.8,.27,.2],inlay:[13011528,.8,.44,.3],polished:[16766354,.9,.16,.1],bronze:[9656114,.74,.38,.32],silver:[13028048,.9,.23,.24],steel:[5265510,.72,.38,.38],dark:[1843756,.45,.5,.3],web:[2765378,.6,.42,.45],wall:[1845824,.4,.5,.4],panel:[1321546,.25,.42,.25],void:[197896,0,.9],throat:[1924472,.3,.5,0,0,.75],rubber:[1514016,0,.82],seam:[7035461,.2,.6],bare:[11840672,.75,.38,.5],primer:[9146236,.1,.62],cream:[15325364,0,.72],leather:[7618591,0,.48,0,.1,.3],cabin:[1780290,.1,.7,0,0,.3],boot:[4860952,0,.46,0,.1,.22],service:[16751166,0,.4,0,0,3],warm:[16765594,0,.4,0,0,2.4],work:[16773334,0,.4,0,0,3.2],dial:[16758629,0,.4,0,0,1.7],ion:[8381695,0,.4,0,0,2.4],beacon:[16771528,0,.3,0,0,1.4],power:[12186111,0,.4,0,0,1.2],fuel:[15184474,0,.35,0,0,.3]}),{sheet:t,art:i}=UM(),r=n1({glass:[795206,.3,.06],ink:[16777215,.05,.5,0,1]}),s={sunrise:{value:1},service:{value:1},power:{value:1}},o={value:new Fe(15128766)};function a(_,y,v,b){return{lampAt:{value:new Wt(..._)},lampTint:{value:new Fe(...y)},lampCone:{value:new Te(...v)},baked:{value:new Te(...b)},sunrise:s.sunrise,service:s.service,seamGround:o}}let c=[a([0,5.1,8.7],[2.1,1.76,1.32],[.42,.74],[1,0]),a([4.2,3.9,4.4],[1.9,1.6,1.2],[.3,.7],[1,0]),a([-6.1,3.7,4.7],[1.6,1.36,1.05],[.3,.7],[1,0]),a([0,5.1,8.9],[1.9,1.75,1.55],[-.25,.85],[0,1]),a([0,5.1,8.4],[4.2,3.5,2.6],[.2,.7],[0,0])],l=c.map(_=>_.lampTint.value.clone()),u=r1(e),f=r1(r),d=(_,y,v)=>{_(u,f,i),n.add(u.take(i1(e,c[y],{bay:!0}),"Hangar "+v))};d(SM,0,"aircraft"),d(PM,1,"rover"),d(LM,2,"pumps"),d(DM,3,"frames"),n.add(f.take(i1(r,c[4],{bay:!0,overlay:t}),"Hangar glazing and labels")),n.add(FM(s));let{slot:h,paint:g}=e,x=new Fe(16751166),m=new Fe(16730658),p=new Fe;return{update(_,y){let{dawn:v=.5,alert:b=0}=y??{};s.sunrise.value=v<.5?Ye(.06,1,v*2):Ye(1,2.1,v*2-1),s.service.value=1-.8*b,s.power.value=1-.72*b,c.forEach((E,A)=>E.lampTint.value.copy(l[A]).multiplyScalar(1-(A===1?.35:.74)*b)),p.copy(x).lerp(m,b),g[h.service].set(p.r,p.g,p.b,Ye(3,1.1,b)),g[h.work].w=Ye(3.2,.35,b),g[h.warm].w=Ye(2.4,.9,b),g[h.power].w=Ye(1.1,4.2,b),g[h.beacon].w=1.3+.5*Math.sin(_*.9)}}}var Rc=new H;function Ci(n,e,t,i,r,s){let o=2*Math.PI*r/4,a=Math.max(s-2*r,0),c=Math.PI/4;Rc.copy(e),Rc[i]=0,Rc.normalize();let l=.5*o/(o+a),u=1-Rc.angleTo(n)/c;return Math.sign(Rc[t])===1?u*l:a/(o+a)+l+l*(1-u)}var cs=class n extends ut{constructor(e=1,t=1,i=1,r=2,s=.1){let o=r*2+1;if(s=Math.min(e/2,t/2,i/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:r,radius:s},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new H,l=new H,u=new H(e,t,i).divideScalar(2).subScalar(s),f=this.attributes.position.array,d=this.attributes.normal.array,h=this.attributes.uv.array,g=f.length/6,x=new H,m=.5/o;for(let p=0,_=0;p<f.length;p+=3,_+=2)switch(c.fromArray(f,p),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),f[p+0]=u.x*Math.sign(c.x)+l.x*s,f[p+1]=u.y*Math.sign(c.y)+l.y*s,f[p+2]=u.z*Math.sign(c.z)+l.z*s,d[p+0]=l.x,d[p+1]=l.y,d[p+2]=l.z,Math.floor(p/g)){case 0:x.set(1,0,0),h[_+0]=Ci(x,l,"z","y",s,i),h[_+1]=1-Ci(x,l,"y","z",s,t);break;case 1:x.set(-1,0,0),h[_+0]=1-Ci(x,l,"z","y",s,i),h[_+1]=1-Ci(x,l,"y","z",s,t);break;case 2:x.set(0,1,0),h[_+0]=1-Ci(x,l,"x","z",s,e),h[_+1]=Ci(x,l,"z","x",s,i);break;case 3:x.set(0,-1,0),h[_+0]=1-Ci(x,l,"x","z",s,e),h[_+1]=1-Ci(x,l,"z","x",s,i);break;case 4:x.set(0,0,1),h[_+0]=1-Ci(x,l,"x","y",s,e),h[_+1]=1-Ci(x,l,"y","x",s,t);break;case 5:x.set(0,0,-1),h[_+0]=Ci(x,l,"x","y",s,e),h[_+1]=1-Ci(x,l,"y","x",s,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}};var oa=6.3,kd=Math.PI*2;function NM(){return new yt({transparent:!0,depthWrite:!1,side:rn,forceSinglePass:!0,uniforms:{clock:{value:0},flash:{value:0}},vertexShader:`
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
      }`})}function BM(){let n=document.createElement("canvas");n.width=768,n.height=320;let e=n.getContext("2d");if(!e)throw new Error("Could not draw lockdown notice");e.fillStyle="#060e1a",e.fillRect(0,0,768,320),e.fillStyle="#ed4325",e.fillRect(0,0,768,10),e.fillRect(0,310,768,10),e.fillStyle="#ffad57",e.lineWidth=11,e.lineJoin="round",e.strokeStyle=e.fillStyle,e.beginPath(),e.moveTo(98,37),e.lineTo(158,140),e.lineTo(38,140),e.closePath(),e.stroke(),e.fillRect(91,76,14,29),e.fillRect(91,112,14,13),e.textBaseline="middle",e.textAlign="center",e.font="bold 119px Arial, sans-serif",e.fillText("VESPER",458,99,540),e.fillStyle="#ffebcd",e.fillText("LAB SEALED",384,239,708);let t=new jn(n);return t.colorSpace=Ct,t.anisotropy=4,new nn({map:t,toneMapped:!1})}function OM(){return new yt({uniforms:{gaze:{value:0},flash:{value:0}},vertexShader:`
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
      }`})}function kM(){let n=[],t=kd/10;for(let i=0;i<10;i++){let r=new _t(1,1,8,12),s=r.attributes.position;for(let o=0;o<s.count;o++){let a=s.getX(o)+.5,c=s.getY(o)+.5,l=t*(i-1.025*a)+.78*(1-c)**2,u=.253+.146*c,f=.047+.037*c+.024*a+.006*Math.sin(Math.PI*a);s.setXYZ(o,u*Math.cos(l),u*Math.sin(l),f)}r.computeVertexNormals(),n.push(r)}return Ot(n)}function p1(n){let e=new dt;e.name="Vesper lockdown",e.position.z=-3.7,e.visible=!1,n.add(e);function t(M,S,R,C=0,P=0,L=0){let F=new ke(S,R);return F.position.set(C,P,L),M.add(F),F}let i=new nt({color:2178138,metalness:.63,roughness:.26}),r=new nt({color:264984,metalness:.49,roughness:.28}),s=new nt({color:14524764,metalness:.69,roughness:.24}),o=new nt({color:4982534,emissive:16721674}),a=new nn({color:16758340,toneMapped:!1}),c=t(e,new _t(16,oa),NM(),0,0,-.05),l=new dt;e.add(l),t(l,new ut(16,.18,.092),r),t(l,new ut(16,.018,.008),o,0,-.06,.05),t(l,new ut(16,.014,.01),s,0,.079,.05);let u=[],f=[];for(let M=-8;M<8;M++){u.push(new ut(.976,.094,.01).translate(M+.5,.022,.051));for(let S=0;S<3;S++)f.push(new ut(.044,.06,.004).rotateZ(Math.sign(M+.5)*.44).translate(M+.41+S*.09,.022,.058))}t(l,Ot(u),i),t(l,Ot(f),a);let d=l.clone();e.add(d);let h=new dt;t(h,new cs(1.4,.63,.072,2,.036),s),t(h,new _t(1.348,.571),BM(),0,0,.037),h.position.set(-4.17,.86,0);let g=h.clone();g.position.x=-h.position.x,e.add(h,g);let x=new dt;e.add(x);let m=[[0,-.038],[.461,-.038],[.492,-.02],[.51,.038],[.501,.08],[.404,.082],[.392,.031],[0,.031]].map(([M,S])=>new Te(M,S));t(x,new ki(m,80),r).rotation.x=Math.PI/2,t(x,new Ps(.4,.495,80),i,0,0,.083);let p=[[.499,.017,.081],[.443,.007,.087],[.407,.016,.105],[.25,.01,.084],[.235,.005,.093]].map(([M,S,R])=>new mn(M,S,8,80).translate(0,0,R));t(x,Ot(p),s),t(x,new mn(.423,.007,6,80),o,0,0,.094),t(x,new Mt(.238,.248,.05,64,1,!0),r,0,0,.077).rotation.x=Math.PI/2;let _=new dt;x.add(_);let y=[],v=[];for(let M=0;M<12;M++){let S=M*kd/12;y.push(new mn(.471,.008,6,9,.29).rotateZ(S+.117)),v.push(new Is(.021).translate(.47,0,0).rotateZ(S))}t(x,Ot(y),a,0,0,.087),t(x,Ot(v),s,0,0,.088),t(_,kM(),i);let b=new jt(.24,64,20,0,kd,0,Math.PI/2);b.rotateX(Math.PI/2).scale(1,1,.52);let E=t(x,b,OM(),0,0,.077),A=0;function T(M,S,R){if(A=it.clamp(A+(R?1.18:-1.48)*S,0,1),e.visible=A>0,!e.visible)return;let C=it.smootherstep(A,0,1),P=oa*(1-C),L=Math.min(1,oa*C/.36);l.scale.y=d.scale.y=L,l.position.y=P+.09*L,d.position.y=oa-.09*L,c.position.y=oa-oa*C/2,c.scale.y=C;let F=it.smoothstep(C,.82,1);h.visible=g.visible=F>0,h.scale.y=g.scale.y=F,x.position.y=3.38+.047*Math.sin(M*1.8),x.scale.setScalar(it.smoothstep(C,.52,.77)),x.visible=C>.52,_.rotation.z=M*.17+(1-C)*3;let V=.15*(1+Math.cos(4*M))+(1-F)*Math.pow(Math.cos(10*A),4);E.material.uniforms.gaze.value=.21*Math.tanh(2.9*Math.sin(M*1.36)),E.material.uniforms.flash.value=V,o.emissiveIntensity=1.05+V*1.65,c.material.uniforms.clock.value=M,c.material.uniforms.flash.value=V}function w(M){e.rotation.y=M?Math.PI:0}return{update:T,faceLab:w}}var qi=Math.PI,ls=14732979,Gn=927565,Ii=2571347,no=463647,En=13797951;function HM(){let e=new Uint8Array(65536);for(let i=0;i<128;i++)for(let r=0;r<128;r++){let s=(r+.5)/128,o=(i+.5)/128,a=.5-.25*Math.cos(2*qi*o),c=Math.abs(Math.abs(2*s-1)-a),l=Math.hypot(Math.abs(2*s-1)-.25,2*Math.min(o,1-o)),u=3*Math.sin(r*419+i*31)*Math.cos(i*19-r*37),f=4*(r+i*128),d=l<.042?1:.65*(1-it.smoothstep(c,.006,.025));e[f]=12+147*d+u,e[f+1]=37+68*d+u,e[f+2]=78-24*d+u,e[f+3]=255}let t=new Zt(e,128,128);return t.colorSpace=Ct,t.magFilter=wt,t.minFilter=Lt,t.generateMipmaps=!0,t.wrapT=t.wrapS=Nt,t.needsUpdate=!0,t}function Wn(n,e,t,i,r){let s=new dt;return s.name=e,s.position.set(t,i,r),n.add(s),s}function m1(n){let e=Wn(n,"Vega",0,0,0),t=new nt({vertexColors:!0,metalness:.41,roughness:.29}),i=new nt({map:HM(),metalness:.29,roughness:.26}),r=new nt({color:15901518,metalness:.73,roughness:.23}),s=new nt({color:200736,metalness:.48,roughness:.16}),o=new nt({color:873062,emissive:3795455,emissiveIntensity:1.85}),a=new nn({vertexColors:!0}),c=new nt({color:10176790,emissive:16749086}),l=new nt({color:15246165,emissive:16747284}),u=new Map;function f(D,G,N,O,X,j,ue=0,oe=0,J=0){if(G.index){let pe=G.toNonIndexed();G.dispose(),G=pe}let q=N.isMaterial?N:t;if(q.map||G.deleteAttribute("uv"),G.rotateX(ue).rotateY(oe).rotateZ(J).translate(O,X,j),q===t){let pe=new Fe(N),ve=new Float32Array(G.attributes.position.count*3);for(let Ie=0;Ie<ve.length;Ie+=3)pe.toArray(ve,Ie);G.setAttribute("color",new $e(ve,3))}u.has(D)||u.set(D,new Map);let de=u.get(D);de.has(q)||de.set(q,[]),de.get(q).push(G)}function d(D,G,N,O,X,j,ue,oe,J,...q){let de=new cs(j,ue,oe,J>.075?5:J>.04?3:J>.01?2:1,J);if(G===i){let pe=de.attributes.uv;for(let ve=0;ve<pe.count;ve++)pe.setXY(ve,pe.getX(ve)*3,pe.getY(ve)*2)}f(D,de,G,N,O,X,...q)}function h(D,G,N,O,X,j,ue,oe,J="y"){let q=j<.012?8:j<.07?16:32;f(D,new Mt(j,ue,oe,q),G,N,O,X,J==="z"?qi/2:0,0,J==="x"?-qi/2:0)}function g(D,G,N,O,X,j,ue,oe="x"){f(D,new mn(j,ue,6,j>.06?36:24),G,N,O,X,0,oe==="x"?qi/2:0)}function x(D,G,N,O,X,j,ue){let oe=[],J=[],q=[],ve=qi*j/2,Ie=O-2*j,Ge=X-2*j,B=4*ve+2*(Ie+Ge),Y=[0,ve+Ie,2*ve+Ie+Ge,3*ve+2*Ie+Ge,B];for(let[ee,[$,ne]]of ue.entries())for(let ie=0;ie<37;ie++){let ae=Math.floor(ie/9),Ee=ie%9/8,Ae=(ae+Ee)*qi/2,U=(ae===1||ae===2?-1:1)*(O/2-j),I=(ae%4<2?1:-1)*(X/2-j);if(oe.push(U+(j+ne)*Math.cos(Ae),I+(j+ne)*Math.sin(Ae),$),J.push(14*(Y[ae]+ve*Ee)/B,ee/(ue.length-1)),ie&&ee){let W=ee*37+ie;q.push(W-37-1,W-37,W,W-37-1,W,W-1)}}let K=new Ke;K.setIndex(q),K.setAttribute("position",new Pe(oe,3)),K.setAttribute("uv",new Pe(J,2)),K.computeVertexNormals(),f(D,K,G,0,N,0)}function m(D,G,N,O,X){let j=new Bt;for(let ue=0;ue<16;ue++){let oe=ue*qi/8,J=ue%2?O*.58:O;j[ue?"lineTo":"moveTo"](Math.sin(oe)*J,Math.cos(oe)*J)}j.closePath(),f(D,new Ji(j),X,0,G,N)}let p=Wn(e,"Pelvis",0,.59,0),_=Wn(p,"Breathing chassis",0,.085,0);d(p,Gn,0,.012,0,.325,.138,.214,.06),d(p,Ii,0,.023,0,.332,.032,.22,.015),d(p,En,0,.024,.111,.072,.03,.009,.004),h(p,no,0,.095,0,.111,.121,.08),h(p,En,0,.097,0,.118,.118,.014),d(_,ls,0,.167,0,.39,.274,.278,.094),d(_,i,0,.175,.094,.283,.235,.114,.055),x(_,r,.175,.283,.235,.055,[[.092,-.003],[.099,.003],[.108,.003],[.114,-.004]]),d(_,Ii,0,.167,-.112,.253,.213,.103,.046);for(let D=0;D<4;D++)d(_,no,0,.118+D*.031,-.164,.146,.013,.01,.004);h(_,no,0,.198,.15,.061,.061,.012,"z"),g(_,r,0,.198,.156,.056,.0045,"z"),m(_,.198,.157,.051,r),m(_,.198,.158,.031,Gn),m(_,.198,.159,.018,o),[[[0,1,.5,0],[.5,0,1,1]],[[0,0,0,1],[0,1,1,1],[0,.5,.8,.5],[0,0,1,0]],[[1,1,0,1],[0,1,0,0],[0,0,1,0],[1,0,1,.47],[1,.47,.56,.47]],[[0,0,.5,1],[.5,1,1,0],[.19,.39,.81,.39]]].forEach((D,G)=>{for(let[N,O,X,j]of D){let ue=(X-N)*.022,oe=(j-O)*.028;f(_,new ut(Math.hypot(ue,oe)+.003,.0045,.003),ls,(G-1.5)*.035+(N+X-1)*.011,.098+(O+j)*.014,.152,0,0,Math.atan2(oe,ue))}}),h(_,Ii,0,.313,0,.093,.111,.071),h(_,En,0,.307,0,.105,.105,.015);let v=Wn(_,"Gimbal",0,.342,0);d(v,ls,0,.151,-.01,.521,.352,.398,.128),x(v,i,.151,.521,.352,.128,[[-.077,.003],[.027,.003]]);for(let D of[-.077,.027])x(v,r,.151,.521,.352,.128,[[D-.005,-.001],[D-.003,.006],[D+.003,.006],[D+.005,-.001]]);x(v,Gn,.151,.484,.274,.072,[[.05,-.004],[.094,.008],[.14,.011],[.167,.006],[.19,-.019]]),x(v,r,.151,.484,.274,.072,[[.139,.009],[.148,.014],[.169,.012],[.185,.004],[.202,-.008],[.205,-.023],[.2,-.038]]),d(v,s,0,.151,.157,.473,.262,.116,.057),d(v,Gn,0,.15,-.195,.225,.095,.04,.019),d(v,o,0,.151,-.216,.114,.009,.006,.003);let b=Wn(v,"Eyes",0,.166,.215),E=Wn(v,"Transmitter",0,.075,.215),A=[];for(let D=0;D<=3;D++){let G=Wn(E,"Voice lamps",0,.0012*D*D,0);for(let N of D?[-1,1]:[1])d(G,l,N*.012*D,0,0,.008,.007,.005,.0025);A.push(G)}let T=Wn(v,"Aerial",.265,.171,-.068);h(T,Ii,0,.073,0,.006,.012,.151),h(T,En,0,.09,0,.012,.013,.024),h(T,En,0,.144,0,.015,.008,.019),f(T,new jt(.015,14,10),l,0,.159,0);let w=[],M=.277;for(let D of[-1,1]){let G=Wn(b,"Optic",D*.091,0,0),N=new Ts(.025,.041,6,20,6),O=N.attributes.position,X=new $e(new Float32Array(O.count*3),3);for(let pe=0;pe<O.count;pe++){let Ie=Math.max(0,O.getZ(pe)/.025)**2*(1+6*O.getY(pe));X.setXYZ(pe,.012+.66*Ie**3,.29+2.2*Ie,.56+2.9*Ie)}N.setAttribute("color",X),N.scale(1,1,.33),f(G,N,a,0,0,0),h(v,Ii,D*.25,.146,-.025,.105,.105,.052,"x"),h(v,Gn,D*.28,.146,-.025,.096,.096,.014,"x"),g(v,r,D*.281,.146,-.025,.096,.0075),g(v,r,D*.288,.146,-.025,.071,.003),h(v,no,D*.29,.146,-.025,.065,.065,.012,"x"),g(v,r,D*.294,.146,-.025,.055,.005),h(v,r,D*.297,.146,-.025,.031,.031,.01,"x"),h(v,c,D*.302,.146,-.025,.021,.021,.004,"x");for(let pe=0;pe<8;pe++){let ve=pe*qi/4;h(v,r,D*.288,.146+.081*Math.sin(ve),-.025+.081*Math.cos(ve),.0045,.0045,.005,"x")}for(let pe=-1;pe<=1;pe++)d(v,Ii,D*.147+pe*.018,.124,-.207,.009,.04,.009,.004,0,0,D*.26);let j=Wn(_,"Shoulder",D*.229,.222,0),ue=Wn(j,"Elbow",0,-.221,0);h(j,Ii,0,0,0,.068,.068,.133,"x"),d(j,Gn,D*.02,.003,0,.124,.148,.167,.057),h(j,En,D*.081,.006,0,.042,.042,.012,"x"),h(j,Gn,D*.088,.006,0,.032,.032,.009,"x"),h(j,En,D*.093,.006,0,.015,.015,.005,"x"),d(j,En,D*.022,0,.083,.045,.009,.004,.002),h(j,Gn,0,-.128,0,.054,.039,.148),h(j,En,0,-.172,0,.05,.049,.014),h(ue,Ii,0,0,0,.049,.049,.105,"x"),h(ue,no,D*.053,0,0,.032,.032,.009,"x"),d(ue,ls,0,-.11,0,.114,.151,.126,.042),d(ue,Gn,D*.056,-.11,0,.008,.083,.038,.004),d(ue,En,D*.061,-.11,0,.004,.059,.008,.002),h(ue,Gn,0,-.18,0,.055,.05,.034),h(ue,En,0,-.196,0,.05,.05,.009);let oe=Wn(ue,"Gripper",0,-.202,0);d(oe,Ii,0,-.038,0,.071,.075,.097,.026),d(oe,Gn,D*.027,-.038,0,.036,.065,.093,.017);for(let pe=-1;pe<=1;pe++)d(oe,ls,-D*.008,-.084,pe*.031,.046,.058,.026,.012,0,0,-D*.28);d(oe,ls,-D*.035,-.047,.045,.031,.061,.032,.014,-.43);let J=Wn(p,"Hip",D*.099,0,0),q=Wn(J,"Knee",0,-M,0),de=Wn(q,"Ankle",0,-M,0);h(J,Ii,0,-.139,0,.059,.055,.272),d(J,ls,0,-.143,0,.141,.171,.154,.052),h(J,En,0,-.215,0,.066,.066,.014),h(q,no,0,0,0,.066,.066,.135,"x"),h(q,En,D*.069,0,0,.045,.045,.008,"x"),h(q,Ii,D*.074,0,0,.035,.035,.01,"x"),d(q,Gn,0,-.022,.047,.119,.107,.07,.034),h(q,Ii,0,-.166,0,.059,.049,.219),d(q,ls,0,-.144,0,.143,.176,.148,.042),d(q,Gn,0,-.147,.072,.048,.118,.013,.006),d(q,En,0,-.147,.08,.007,.098,.004,.002),h(q,En,0,-.226,0,.066,.065,.016),d(de,no,0,-.071,.036,.17,.038,.264,.018),d(de,Gn,0,-.039,.036,.17,.055,.26,.026),d(de,Gn,0,-.012,.029,.164,.093,.236,.045),d(de,En,0,-.044,.037,.172,.009,.209,.004),d(de,En,0,-.033,.163,.072,.011,.008,.004),w.push({s:D,eye:G,arm:j,elbow:ue,hand:oe,thigh:J,knee:q,foot:de})}for(let[D,G]of u)for(let[N,O]of G){let X=Ot(O);D.add(new ke(X,N));for(let j of O)j.dispose()}u.clear();let S=new ke(new _t(1,1),new yt({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 v; void main(){ v=uv-.5; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"varying vec2 v; void main(){ gl_FragColor=vec4(.006,.014,.026,.42*(1.-smoothstep(.0,.5,length(v)))); }"}));S.rotation.x=-qi/2,S.position.y=.003,S.scale.set(1.07,.82,1),e.add(S);for(let D of w)D.contact=S.clone(),D.contact.position.x=D.s*.099,e.add(D.contact);let R=0,C=0,P=.5,L=0,F=0;function V(D,G,N,O){let X=it.clamp(N,0,4.6),j=it.clamp(G,0,.1),ue=.87+.43*X,oe=Math.min(.5,.416*ue/Math.max(X,.001));P=it.damp(P,oe,19,j),R=(R+j*ue*Math.min(1,X*6))%1,C=it.damp(C,X*oe/ue,19,j),L=it.damp(L,O?1:0,10,j);let J=L*(.53+.29*Math.sin(24*D)+.18*Math.sin(33*D));F=it.damp(F,J,6,j);let q=C/.416,de=2*qi*(R+(.5-P)/2),pe=Math.cos(de),ve=Math.sin(de),Ie=Math.sin(2.38*D);p.position.y=.59+.004*Ie+q*(.005-.013*Math.cos(de*2)-.092*(.5-P)),_.position.x=.014*ve*q,_.rotation.y=.103*pe*q,_.rotation.x=.09*q,v.rotation.y=-.75*_.rotation.y+(.058+.047*L)*Math.sin(1.85*D),v.rotation.x=-.225-_.rotation.x+.11*q+.024*Ie+L*(.049*Math.sin(D*8)+.031*Math.sin(D*4.3)),v.rotation.z=.025*Math.cos(D*1.7)+.078*L*Math.sin(D*3),T.rotation.x=-.54-.43*q+.53*F+.047*Ie+.09*ve*q,T.rotation.z=-.082+.048*L*Math.sin(D*8);let Ge=Math.min(Math.abs(D%4.91-3.71),Math.abs(D%10.1-2.33));b.scale.y=.086+.914*it.smoothstep(Ge,.017,.108),b.position.x=.009*Math.tanh(3*Math.sin(D*1.61))*(1-.68*L),b.position.y=.166+.007*F+.003*Ie,c.emissiveIntensity=.94+1.4*F,l.emissiveIntensity=1.2+2.3*J;for(let B=0;B<A.length;B++)A[B].scale.y=1+(4-B)*J*(.73+.26*Math.sin(D*23-B*1.3));for(let{s:B,eye:Y,arm:K,elbow:ee,hand:$,thigh:ne,knee:ie,foot:ae,contact:Ee}of w){let Ae=L*Math.sin(D*3.1+B*.75);Y.position.y=.004*Ae,Y.rotation.z=-B*(.056+.13*F)+.072*Ae,Y.scale.y=1-.1*q+.12*F+.096*Ae;let U=(R+(B<0?.5:0))%1,I=Math.max(0,(U-P)/(1-P)),W=C*(.5-U/P+I*I*(3-2*I)/P),Q=Math.sin(qi*I)**2,le=p.position.y-.09-.109*q*Q,Z=Math.acos(Math.min(1,Math.hypot(le,W)/(2*M)));ne.rotation.x=-Math.atan2(W,le)-Z,ie.rotation.x=2*Z,ae.rotation.x=-ne.rotation.x-ie.rotation.x+.21*Q*q*(1-2*I);let ge=1-.65*Q*q;Ee.scale.set(.34*ge,.49*ge,1),Ee.position.z=W+.036;let fe=L*(1-q)*(B>0?1:.38);K.rotation.z=B*(.099+.039*q+.062*fe),K.rotation.x=.112+.49*B*pe*q-.23*fe+.017*Ie,ee.rotation.x=-.29-.32*q-fe*(.77+.175*Math.cos(D*5)),$.rotation.z=-B*(.092+.131*fe),$.rotation.y=B*fe*(.52+.17*Math.sin(D*4)),$.rotation.x=fe*(.2*Math.sin(D*6)-.18*F)}}return V(0,0,0,!1),{root:e,animate:V}}var g1=2*Math.PI;function zM(){let e=new Uint8Array(1048576),t=117,i=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/2147483648-1;function r(c){let l=512/c,u=Float32Array.from({length:l*l},i);return(f,d)=>{let h=f/c,g=d/c,x=Math.floor(h),m=Math.floor(g),p=(x+1)%l,_=m*l,y=(m+1)%l*l,v=h-x,b=g-m,E=u[_+x]*(1-v)+u[_+p]*v,A=u[y+x]*(1-v)+u[y+p]*v;return E*(1-b)+A*b}}let s=r(64),o=r(8);for(let c=0;c<512;c++)for(let l=0;l<512;l++){let u=4*(512*c+l),f=s(l,c),d=o(l,c);e[u]=128+f*34+d*16+i()*7,e[u+1]=128+f*52+d*30+i()*18,e[u+3]=255}let a=new Zt(e,512,512);return a.wrapS=a.wrapT=Nt,a.repeat.set(4,5.5),a.generateMipmaps=!0,a.magFilter=wt,a.minFilter=Lt,a.anisotropy=8,a.needsUpdate=!0,a}function VM(n){let e=zM(),t=new nt({color:1910324,metalness:.25,roughness:1,roughnessMap:e,bumpMap:e,bumpScale:.12});return t.onBeforeCompile=i=>{Object.assign(i.uniforms,n),i.vertexShader=i.vertexShader.replace("void main() {",`
      varying vec3 vPlace;
      void main() {`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vPlace = (modelMatrix * vec4(transformed, 1.)).xyz;`),i.fragmentShader=pu(i.fragmentShader.replace("void main() {",`
        uniform float service, siren, sheen;
        varying vec3 vPlace;
        ${du}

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
        reflectedLight.directSpecular = lampGlare + glare / (1. + .8 * glare.r);`)},t}function GM(n){let e=[],t=["main","gate","archive"];function i(s,o,{metal:a=.8,rough:c=.3,service:l=0,siren:u=0,guide:f="",bevel:d=!1}={}){let h=[],g=[],x=d?[-1,-.76,.76,1]:[-1,1];e.push({vertices:h,indices:g,depth:o,color:new Fe(s),finish:[a,c,l/8,u],guide:t.indexOf(f)});function m(y,v){for(let b=0;b<y.length;b++){let E=y[Math.max(0,b-1)],A=y[Math.min(b+1,y.length-1)],T=A.x-E.x,w=A.y-E.y,M=.5*v/Math.hypot(T,w),S=y[b];for(let R of x){let C=o*.001-(d&&Math.abs(R)===1?7e-4:0),P=h.length/3,L=P-x.length;h.push(S.x+R*M*w,C,S.y-R*M*T),b>0&&R!==-1&&g.push(L-1,P-1,P,L-1,P,L)}}}let p=(y,v,b,E,A)=>m([new Te(y,v),new Te(b,E)],A);function _(y,v,b,E){let A=new Fo(0,-1.6,y,v,b);m(A.getPoints(Math.ceil((b-v)*32)),E)}return{line:p,arc:_,ribbon:m}}function r(){e.sort((h,g)=>h.depth-g.depth);let s=[],o=[],a=[],c=[],l=[];for(let h of e){let g=s.length/3;for(let x of h.vertices)s.push(x);for(let x of h.indices)l.push(g+x);for(let x=0;x<h.vertices.length/3;x++)o.push(h.color.r,h.color.g,h.color.b),a.push(...h.finish),c.push(h.guide)}let u=new Ke;u.setIndex(l),u.setAttribute("position",new Pe(s,3)),u.setAttribute("color",new Pe(o,3)),u.setAttribute("finish",new Pe(a,4)),u.setAttribute("guide",new Pe(c,1)),u.computeVertexNormals();let f=new nt({vertexColors:!0,metalness:1,roughness:1,polygonOffset:!0,polygonOffsetUnits:-4});f.onBeforeCompile=h=>{Object.assign(h.uniforms,n),h.vertexShader=h.vertexShader.replace("void main() {",`
        attribute vec4 finish;
        attribute float guide;
        uniform vec3 guides[3];
        varying vec4 vFinish;
        varying vec3 vPlace, vGuide;
        void main() {
          vFinish = finish;
          vGuide = guide < -.5 ? vec3(0.) : guides[int(guide + .5)];`).replace("#include <begin_vertex>",`#include <begin_vertex>
          vPlace = (modelMatrix * vec4(transformed, 1.)).xyz;`),h.fragmentShader=pu(h.fragmentShader.replace("void main() {",`
        uniform float service, siren, sheen;
        varying vec4 vFinish;
        varying vec3 vPlace, vGuide;
        ${du}
        void main() {`).replace("#include <roughnessmap_fragment>","float roughnessFactor = vFinish.y;").replace("#include <metalnessmap_fragment>","float metalnessFactor = vFinish.x;").replace("#include <emissivemap_fragment>",`
          totalEmissiveRadiance += vGuide + diffuseColor.rgb * vFinish.z * 8. * service;
          totalEmissiveRadiance += vec3(1.9, .19, .045) * vFinish.w * siren;`),`
        vec3 glare = (reflectedLight.directSpecular - lampGlare) * (.12 + sheen);
        reflectedLight.directSpecular = lampGlare + glare / (1. + .7 * glare.r);`)};let d=new ke(u,f);return d.receiveShadow=!0,d}return{layer:i,finish:r}}function v1(n){let e=new dt;e.name="Observatory deck",n.add(e);let t={service:{value:1},siren:{value:0},sheen:{value:.05},guides:{value:[new Fe,new Fe,new Fe]}},i=new ke(new _t(16,22).rotateX(-Math.PI/2),VM(t));i.position.z=3,i.receiveShadow=!0,e.add(i);let r=GM(t),s=r.layer(8013094,1,{rough:.34,bevel:!0}),o=r.layer(263948,2,{metal:.3,rough:.6}),a=r.layer(13667395,3,{metal:.92,rough:.27,bevel:!0}),c=r.layer(1845302,3,{rough:.42,bevel:!0}),l=r.layer(2364429,4,{rough:.42}),u=r.layer(16751925,5,{metal:0,rough:.5,service:2.6}),f=r.layer(1181189,5,{metal:0,rough:.7,siren:1}),d=r.layer(0,6,{guide:"main"}),h=Math.PI/2+.34,g=Math.PI/2+g1-.34;s.arc(1.84,h,g,.102),o.arc(1.84,h,g,.074),a.arc(1.84,h,g,.046),a.arc(2.01,h,g,.017);for(let y=1;y<16;y++){let v=Math.PI/2+y*g1/16,b=y===1||y===15?.04:.065;u.arc(1.84,v-b,v+b,.022);for(let E of[-.042,0,.042]){let A=v+E,T=E?1.965:1.906;a.line(T*Math.cos(A),-1.6+T*Math.sin(A),1.998*Math.cos(A),-1.6+1.998*Math.sin(A),E?.01:.017)}}for(let y of[-1,1]){let v=y*.31;s.line(v,.12,v,4.95,.164),o.line(v,.12,v,4.95,.14),a.line(v,.12,v,4.95,.102),l.line(v,.12,v,4.95,.052);for(let T=0;T<8;T++){let w=.14+T*.6;u.line(v,w,v,w+.56,.027),a.line(v+y*.061,w+.565,v+y*.061,w+.595,.008)}d.line(y*.145,.76,0,.63,.042),d.line(y*.42,1.66,y*.8,1.66,.046),o.line(y*.42,1.66,y*.8,1.66,.096);let b=r.layer(0,6,{guide:y<0?"gate":"archive"}),E=new ei;E.moveTo(y*.91,1.66),E.bezierCurveTo(y*2.18,1.66,y*2.64,1.32,y*2.64,.5),E.lineTo(y*2.64,-2.16),E.bezierCurveTo(y*2.64,-3.52,y*4,-3.4,y*4,-4.6);let A=E.getPoints(24);s.ribbon(A,.112),o.ribbon(A,.084),b.ribbon(A,.043);for(let T of[.33,-1.9])for(let w of[-1,1])b.line(y*2.64+w*.12,T,y*2.64,T-.115,.041);a.line(y*3.45,-4.63,y*4.55,-4.63,.034);for(let T of[-6,-3,0,3,9,12]){let w=y*6.95;s.line(w,T-.96,w,T+.96,.45),o.line(w,T-.93,w,T+.93,.39);for(let M=-11;M<=11;M++){let S=T+M*.08;c.line(w-.193,S,w+.193,S,.04)}}for(let T of[5.2,7.8,10.4,13]){let w=y*3.07;s.line(w,T-.81,w,T+.81,.21),o.line(w,T-.78,w,T+.78,.17),a.line(w,T-.68,w,T+.68,.09),l.line(w,T-.66,w,T+.66,.06),u.line(w,T-.64,w,T+.64,.031),a.line(w,T+.69,w,T+.75,.105)}a.line(y*2.77,4.32,y*2.77,13.95,.045);for(let T=0;T<18;T++){let w=4.5+T*.5;a.line(y*2.745,w,y*(T%4?2.65:2.4),w,.034)}for(let T of[4,8.35,12.6]){o.line(y*3.42,T,y*4.38,T,.24);for(let w=0;w<6;w++){let M=y*(3.49+w*.15);a.line(M,T-.095,M+y*.085,T+.095,.072)}u.line(y*3.45,T-.17,y*4.36,T-.17,.035)}}o.line(-7.7,-3.72,7.7,-3.72,.46),a.line(-7.7,-3.72,7.7,-3.72,.022);for(let y of[-1,1]){a.line(-7.7,-3.72+y*.238,7.7,-3.72+y*.238,.014);for(let v=-19;v<19;v++){let b=v*.4+.2;f.line(b-.08,-3.72+y*.06,b+.08,-3.72+y*.2,.13)}}e.add(r.finish());let x=new Fe(3359568).multiplyScalar(.55),m=new Fe(8908781).multiplyScalar(2);function p(y){["main","gate","archive"].forEach((v,b)=>t.guides.value[b].copy(v===y?m:x))}p(null);function _(y,{dawn:v,alert:b}){let E=Math.max(0,2*v-1);t.service.value=1-.86*b-.15*E,t.siren.value=b,t.sheen.value=.05+.75*E*E}return{setTarget:p,update:_}}var Nn=Math.PI,_u=3424336,Yi=1058889,wn=396825,x1=15784635,At=15904087,Xn=9982242,Cc=12173001;function bu(n,e,t){let i=document.createElement("canvas");i.width=n,i.height=e;let r=i.getContext("2d");if(!r)return null;t(r);let s=new jn(i);return s.colorSpace=Ct,s.anisotropy=4,s}function WM(n){let e=n.createRadialGradient(128,128,12,128,128,167);e.addColorStop(0,"#203e68"),e.addColorStop(1,"#08172e"),n.fillStyle=e,n.fillRect(0,0,256,256),n.translate(128,128),n.strokeStyle="#ae7741",n.lineWidth=1.9;for(let t=0;t<4;t++)n.beginPath(),n.moveTo(0,-128),n.bezierCurveTo(8,-88,40,-74,65,-71),n.lineTo(71,-65),n.bezierCurveTo(74,-40,88,-8,128,0),n.stroke(),n.beginPath(),n.ellipse(0,-118,3.5,9,0,0,2*Nn),n.stroke(),n.rotate(Nn/2)}function XM(n){n.translate(512,512);let e=n.createRadialGradient(0,0,52,0,0,505);e.addColorStop(0,"#804321"),e.addColorStop(.27,"#183753"),e.addColorStop(.86,"#040e1b"),e.addColorStop(1,"#255079"),n.fillStyle=e,n.fillRect(-512,-512,1024,1024),n.strokeStyle="#477299",n.lineWidth=1.2;for(let t=1;t<=8;t++)n.beginPath(),n.arc(0,0,t*55,0,2*Nn),n.stroke();for(let t=0;t<24;t++)n.beginPath(),n.moveTo(0,-76),n.lineTo(0,-441),n.stroke(),n.rotate(Nn/12);for(let t=0;t<315;t++){let i=t*2.399963,r=440*Math.sqrt((t+1)/315),s=t%13===0?3:1.4;n.fillStyle=t%4?"#abd6ed":"#ffd997",n.beginPath(),n.arc(r*Math.cos(i),r*Math.sin(i),s,0,2*Nn),n.fill()}}function y1(n){let e=new nt({vertexColors:!0,metalness:.38,roughness:.32}),t=new nt({vertexColors:!0,metalness:.65,roughness:.23}),i=bu(256,256,WM);i&&(i.wrapS=i.wrapT=Nt,i.repeat.set(7,5));let r=new nt({map:i,color:i?16777215:Yi,metalness:.32,roughness:.25}),s=new nt({color:16733708,emissive:16724992,emissiveIntensity:.26,roughness:.31,metalness:.21}),o=new nt({color:11944454,emissive:16725760,emissiveIntensity:2,roughness:.17}),a=new nt({color:4759499,emissive:3525119,emissiveIntensity:1.5}),c=new nt({color:16759393,emissive:16745998,emissiveIntensity:2.6}),l=[],u=new Map,f;function d(R,C,P,L,F,V=0,D=0){let G=R.index?R.toNonIndexed():R;G!==R&&R.dispose(),G.rotateX(V).rotateZ(D).translate(P,L,F);let N=C===At||C===Xn||C===Cc,O=C.isMaterial?C:N?t:e;if(O.vertexColors){let X=new Fe(C),j=new Float32Array(G.attributes.position.count*3);for(let ue=0;ue<j.length;ue+=3)X.toArray(j,ue);G.setAttribute("color",new $e(j,3))}u.has(O)||u.set(O,[]),u.get(O).push(G)}function h(R,C,P,L,F,V,D,G=0,N=0){d(G?new cs(F,V,D,1,G):new ut(F,V,D),R,C,P,L,0,N)}function g(R,C,P,L,F,V){d(new Mt(F,F,V,F>.2?64:F<.04?12:32),R,C,P,L,Nn/2)}function x(R,C,P,L,F,V){d(new mn(F,V,6,F>.25?80:32),R,C,P,L)}function m(R,C,P,L){let F=[];for(let G=0;G<=16;G++){let N=G*Nn/8,O=L*(G%2?.25:G%4?.73:1);F.push([O*Math.cos(N),O*Math.sin(N),0])}let V=[];for(let G=0;G<16;G++)V.push(0,0,L*.25,...F[G],...F[G+1]);let D=new Ke;D.setAttribute("position",new Pe(V,3)),D.setAttribute("uv",new $e(new Float32Array(V.length/3*2),2)),D.computeVertexNormals(),d(D,At,R,C,P)}function p(R,C,P,L,F,V,D,G=!1){let N=Math.round(1024*F/L),O=bu(1024,N,X=>{X.fillStyle=G?"#ffe8b9":"#061221",X.fillRect(0,0,1024,N),X.strokeStyle=G?"#7f4217":"#bf873e",X.lineWidth=3,X.strokeRect(8,8,1008,N-16),X.fillStyle=G?"#152432":"#f5ead4",X.font="bold "+Math.round(N*.42)+"px sans-serif",X.fillText(V,38,N*.49,948),X.fillStyle=G?"#8b3011":"#92f3ed",X.font="bold "+Math.round(N*.23)+"px monospace",X.fillText(D,40,N*.83,944)});O&&d(new _t(L,F),new nn({map:O,toneMapped:!1}),R,C,P)}function _(R,C,P){f=new dt,f.name=C,f.rotation.y=-R*Nn/2,f.position.set(R*7.96,0,-1),n.add(f),h(wn,0,1.48,.17,2.82,2.96,.34,.13),h(Yi,0,1.76,.32,2.68,2.26,.21,.1),h(wn,0,1.69,.411,2.48,1.98,.08,.04),d(new _t(2.42,1.92),r,0,1.73,.453),h(wn,0,.12,.53,2.68,.24,1.04,.065),h(Xn,0,.191,.545,2.71,.074,1.048,.025),h(Yi,0,.43,.56,2.73,.466,1.04,.07),h(_u,0,.71,.58,2.85,.13,1.116,.04),h(At,0,.719,1.141,2.77,.038,.018),h(c,0,.657,1.119,2.58,.011,.012),h(At,0,.43,1.08,1.94,.38,.06,.026),p(0,.43,1.113,1.83,.303,C,P),h(Yi,0,2.805,.51,2.83,.23,.94,.075),h(Xn,0,2.82,.976,2.69,.12,.029,.012),h(wn,0,2.82,.989,2.62,.08,.019),h(At,0,2.728,.965,2.68,.021,.028);for(let L=-2;L<=2;L++)h(c,L*.522,2.82,1,.403,.023,.013);for(let L of[-1,1]){let F=1.305*L;h(_u,F,1.73,.505,.196,1.936,.48,.052),h(At,F,1.73,.735,.148,1.914,.053,.026),h(Yi,F,1.73,.756,.117,1.893,.033,.016),h(Xn,F,1.73,.776,.047,1.39,.018),h(c,F,1.73,.787,.013,1.272,.01),h(At,1.203*L,1.73,.49,.032,1.932,.07),h(wn,L*1.154,.43,1.075,.235,.285,.023);for(let V=-2;V<=2;V++)h(_u,L*1.154,.43+V*.05,1.097,.211,.02,.03);for(let V of[.919,2.541])g(wn,F,V,.778,.097,.042),x(At,F,V,.8,.089,.01),m(F,V,.801,.074)}}function y(){for(let[R,C]of u){f.add(new ke(Ot(C),R));for(let P of C)P.dispose()}u.clear()}_(-1,"FLIGHT DATA RECORDER","PORT   /   01     MAGNETIC TAPE TRANSPORT"),h(Xn,0,1.987,.493,2.308,1.17,.08,.039),h(Yi,0,1.987,.524,2.262,1.122,.066,.032),p(0,2.448,.561,1.035,.138,"PORT   /   01","MAGNETIC TAPE TRANSPORT");let v=1.935,b=1.496;for(let R of[-1,1]){let C=R*.637,P=R<0?.328:.245;g(wn,C,v,.589,.431,.068),x(Xn,C,v,.624,.418,.012),g(6500384,C,v,.674,P,.104);for(let oe=P-.014;oe>.126;oe-=.027)x(3742742,C,v,.726,oe,.003);x(At,C,v,.756,.389,.022),x(Cc,C,v,.762,.353,.009);for(let oe=0;oe<6;oe++){let J=oe*Nn/3+R*.28,q=-Math.sin(J),de=Math.cos(J);h(At,C+.24*q,v+.24*de,.75,.066,.296,.03,.012,J),h(Yi,C+.24*q,v+.24*de,.765,.038,.214,.009,0,J),g(x1,C+.389*q,v+.389*de,.778,.012,.009)}g(Xn,C,v,.754,.119,.063),g(Yi,C,v,.795,.098,.026),x(At,C,v,.807,.086,.009),m(C,v,.81,.071);let L=.365,F=.054,V=L-Math.abs(C),D=b-v,G=Math.atan2(D,V)+Math.acos((P-F)/Math.hypot(V,D)),N=C+R*P*Math.cos(G),O=v+P*Math.sin(G),X=R*(L+F*Math.cos(G)),j=b+F*Math.sin(G);h(9848106,(N+X)/2,(O+j)/2,.674,Math.hypot(N-X,O-j),.009,.088,0,Math.atan2(j-O,X-N)),g(Cc,R*L,b,.647,F,.18);let ue=Nn/2+G;d(new Mt(F+.004,F+.004,.088,12,1,!0,R<0?-ue:0,ue),9848106,R*L,b,.674,Nn/2),g(At,R*L,b,.743,.061,.018),g(wn,R*L,b,.755,.024,.009);for(let oe=0;oe<4;oe++)h(oe===3?c:a,R*(.91+oe*.052),1.513,.563,.033,.062,.018)}h(9848106,0,b-.058,.674,.73,.009,.088),h(wn,0,1.512,.67,.39,.139,.227,.02),h(At,0,1.512,.788,.29,.063,.021),h(wn,0,1.512,.799,.237,.029,.01),g(wn,0,v,.657,.195,.203),g(Xn,0,v,.768,.184,.083),x(At,0,v,.801,.172,.019),g(o,0,v,.865,.143,.142);for(let R of[.829,.877,.925])x(At,0,v,R,.144,.008);d(new jt(.138,32,18).scale(1,1,.61),o,0,v,.932),x(c,0,v,.999,.084,.01),g(c,0,v,1.012,.042,.014),h(wn,-.21,.807,.785,1.68,.064,.613,.025),h(s,-.21,1.114,.784,1.59,.555,.55,.052);for(let R of[-1,1]){let C=-.21+R*.622;h(Xn,C,1.114,.784,.107,.568,.564,.02),h(x1,C,1.114,1.068,.074,.519,.017);for(let P of[.903,1.324])g(wn,C,P,1.079,.026,.015),g(At,C,P,1.089,.018,.012),h(wn,C,P,1.096,.023,.005,.004,0,R*.68);h(Xn,-.21,1.114+R*.202,1.053,1.073,.024,.026,.01)}h(wn,-.21,1.113,1.06,1.068,.315,.021,.01),p(-.21,1.113,1.073,1.019,.288,"FLIGHT RECORDER","DO NOT OPEN   /   FR\u201301",!0),h(Xn,.899,.802,.712,.438,.054,.462,.02),h(Yi,.899,1.101,.712,.405,.572,.436,.035),g(wn,.899,1.197,.948,.137,.04),x(At,.899,1.197,.976,.115,.014);for(let R=-2;R<=2;R++)h(R===2?c:a,.899+R*.053,.925,.939,.032,.068,.02);for(let R of[-.039,.039])for(let C of[-.039,.039])g(Cc,.899+R,1.197+C,.98,.015,.028);y(),_(1,"PLANETARY ORRERY","STARBOARD   /   02     KINETIC SCALE MODEL");let E=1.727;g(wn,0,E,.467,.931,.032);let A=bu(1024,1024,XM),T=new nt({map:A,metalness:.18,roughness:.38,color:A?13886719:Yi});d(new Oi(.912,96),T,0,E,.485),x(Xn,0,E,.488,.911,.028),x(At,0,E,.509,.919,.01),x(At,0,E,.493,.821,.009),x(a,0,E,.488,.807,.003);for(let R=0;R<60;R++){let C=R*Nn/30,P=-.857*Math.sin(C),L=E+.857*Math.cos(C);R%15===0?m(P,L,.488,.032):h(R%5?Cc:At,P,L,.493,.009,R%5?.026:.053,.013,0,C)}for(let R of[-1,1]){let C=R*1.109;h(Xn,C,E,.497,.088,1.691,.091,.028),h(At,C,E,.541,.031,1.598,.016);for(let P of[E-.768,E+.768])g(Xn,C,P,.573,.081,.098),g(Yi,C,P,.629,.065,.025),x(At,C,P,.643,.06,.007),m(C,P,.643,.049)}g(Xn,0,E,.531,.174,.09),x(At,0,E,.567,.167,.014),g(_u,0,E,.644,.093,.147);for(let R=0;R<16;R++){let C=R*Nn/8;h(At,-.143*Math.sin(C),E+.143*Math.cos(C),.607,.015,.074,.067,0,C)}x(At,0,E,.641,.16,.009),d(new jt(.133,36,24),c,0,E,.8);let w=bu(256,128,R=>{for(let C=0;C<128;C++){let P=.8+.13*Math.cos(.32*C)+.07*Math.sin(C*1.12);R.fillStyle="hsl(0 0% "+Math.round(100*P)+"%)",R.beginPath(),R.moveTo(0,135);for(let L=0;L<=256;L+=2){let F=L*Nn/128;R.lineTo(L,C+Math.sin(C*Nn/128)*(4*Math.sin(2*F)+2*Math.cos(5*F+C*.1)))}R.lineTo(256,135),R.fill()}});function M(R,C,P,L,F,V,D){let G=new mn(1,.006/R,6,120);G.scale(R,C,R),d(G,At,0,E,.8,P);let N=new ke(new jt(L,32,20),new nt({color:F,map:w,metalness:.19,roughness:.22}));if(L>.08){let O=new ke(new Ps(L*1.24,L*1.57,64),new nt({color:At,metalness:.56,roughness:.29,side:rn}));O.rotation.x=Nn/2,N.add(O);let X=new ke(new mn(L*1.69,.003,6,64),O.material);O.add(X),N.rotation.set(-.36,0,0,"ZXY")}f.add(N),l.push({planet:N,a:R,yRadius:C*Math.cos(P),depth:C*Math.sin(P),speed:V,phase:D,ringed:L>.08})}M(.315,.269,.33,.043,15631189,.65,.5),M(.528,.426,-.352,.062,5753832,.39,2.61),M(.77,.59,.257,.088,15840876,.21,4.16),M(1.012,.763,-.23,.057,12314592,.13,5.95),y();function S(R){for(let C of l){let P=C.phase+C.speed*R,L=Math.sin(P),F=Math.cos(P);C.planet.position.set(C.a*F,E+C.yRadius*L,.8+C.depth*L),C.ringed&&(C.planet.rotation.z=Math.atan2(C.a*L,C.yRadius*F)),C.planet.rotation.y=P*.65}o.emissiveIntensity=2.15+.42*Math.sin(R*2.2)}return S(0),{update:S}}var qM={deck:.5,approved:.5,pair:.5,extra:.5,queue:.46,comparison:.42,gate:.3,trace:.3,proof:.36,contain:.44,outcome:.3,solved:1};function _1(n,e=!1){return e?{dawn:0,alert:1}:{dawn:qM[n]??.5,alert:n==="outcome"?.3:0}}function b1(){let n={dawn:.5,alert:0,homing:0},e=!0,t=(s,o,a,c)=>Math.abs(o-s)<5e-4?o:s+(o-s)*(1-Math.exp(-a*c));function i(s,o,a,c=!1){let l=_1(o,a),u=Number.isFinite(s)?Math.max(0,s):0;return e||c?(n.dawn=l.dawn,n.alert=l.alert):(n.dawn=t(n.dawn,l.dawn,o==="solved"?.34:.8,u),n.alert=t(n.alert,l.alert,3.2,u)),o!=="solved"?n.homing=0:n.homing=c?16:Math.min(16,n.homing+u),e=!1,n}function r(s,o){let a=_1(s,o);return n.dawn===a.dawn&&n.alert===a.alert&&(s!=="solved"||n.homing===16)}return{update:i,settled:r,snap(){e=!0}}}var Eu=Math.PI*2,{clamp:wu}=it,Sn=(n,e,t)=>{let i=wu((t-n)/(e-n),0,1);return i*i*i*(i*(6*i-15)+10)};function E1(n,e=[0,0,0],t=[0,0,0]){let i=n.length-1,r=n.map(()=>[0,0,0]);r[0]=e,r[i]=t;for(let s=1;s<=3;s++){let o=[0],a=[e[s-1]];for(let c=1;c<i;c++){let[l,u,f]=[n[c-1],n[c],n[c+1]],d=1/(u[0]-l[0]),h=1/(f[0]-u[0]),g=2*(d+h)-d*o[c-1];o[c]=h/g,a[c]=(3*((u[s]-l[s])*d*d+(f[s]-u[s])*h*h)-d*a[c-1])/g}for(let c=i-1;c>0;c--)r[c][s-1]=a[c]-o[c]*r[c+1][s-1]}return{knots:n,slopes:r}}function M1({knots:n,slopes:e},t,i,r){let s=n.length-1,o=0;for(;o<s-1&&t>n[o+1][0];)o++;let a=n[o],c=n[o+1],l=c[0]-a[0],u=wu((t-a[0])/l,0,1),f=1-u;for(let d=0;d<3;d++){let h=a[d+1],g=c[d+1],x=e[o][d]*l,m=e[o+1][d]*l;i.setComponent(d,h+u*u*(3-2*u)*(g-h)+u*f*(f*x-u*m)),r&&r.setComponent(d,(6*u*f*(g-h)+f*(1-3*u)*x+u*(3*u-2)*m)/l)}}var aa=[-14,3.5,-23.8],Ic=8.9,YM=E1([[0,-14,3.1,-23.6],[1.3,-13.5,4.5,-20.9],[2.4,-12.1,5.75,-17.8],[3.1,-10.6,5.3,-15.7],[3.8,-6.7,3.1,-12.9],[4.45,-1.5,2.35,-10.1],[5.15,3.1,2.75,-6.6],[5.78,3.45,2.75,-2.9],[6.35,1.6,2,-.72],[6.9,-.7,1.8,-.62],[7.55,-2.85,2.5,-1.75],[8.2,-2,3.2,-3.75],[Ic,0,3.02,-2.05],[9.45,0,2.3,-.95]],[0,.8,1.6],[0,-1,1.6]);function ZM(){let n=[[0,1.62],[0,1.18],[0,.66],[0,.1],[-.2,-.5],[.2,-.5],[-.48,-1.2],[.48,-1.2]];for(let e of[-1,1]){for(let t=1;t<=7;t++){let i=t/7;n.push([e*(.26+2.6*i),.82+.62*Math.sin(Math.PI*Math.min(1,i*1.15))-1.05*i*i])}for(let t=1;t<=4;t++){let i=t/5;n.push([e*(.34+2.5*i),.2+.5*Math.sin(Math.PI*i)-.82*i*i])}}return n}function $M(n){let e=n.length,t=M=>e>1?M/(e-1):0,i=n.map((M,S)=>S).sort((M,S)=>n[S].feather-n[M].feather||n[M].t-n[S].t||n[M].sign-n[S].sign),r=[],s=0;i.forEach((M,S)=>{if(S){let R=n[i[S-1]],C=n[M];R.feather!==C.feather?s+=2:R.t!==C.t?s+=1.15:s+=.42}r.push(s)});let o=r.map(M=>9.95+3.85*M/Math.max(1,s)),a=ZM(),c=a.map((M,S)=>S),l=i.map(M=>{let S=n[M].sign,R=c.findIndex(C=>a[C][0]*S>0);return R<0&&(R=0),a[c.length?c.splice(R,1)[0]:0]}),u=M=>M*2.399963,f=i.map((M,S)=>.08+1.05*(S*.618034%1)),d=new H,h=new H,g=new H,x=new H,m=new H,p=new H,_=new H,y=(M,S)=>t(M)*2.6*Sn(4,11,S);function v(M,S,R){let C=S-y(M,S);M1(YM,C,d,h),h.normalize(),g.set(-h.z,0,h.x).normalize(),x.crossVectors(g,h);let P=Sn(2.75,4.75,S),L=.98;p.set(0,1,0).lerp(h,P).normalize(),m.set(.825,0,-.565).multiplyScalar(1-P).addScaledVector(g,P*Math.cos(L)).addScaledVector(x,-P*Math.sin(L)),m.addScaledVector(p,-m.dot(p)).normalize(),_.crossVectors(m,p);let[F,V]=l[M],D=Math.abs(F)/2.86,G=D*(.2+.5*Math.sin(Eu*.74*S-1.15*D+1)),N=.92*F*Math.cos(G),O=.92*Math.abs(F)*Math.sin(G),X=.62-.32*Sn(5.2,6.3,C)+.22*Sn(7,7.7,C)-.39*Sn(8,Ic,C),j=u(M)+1.15*C,ue=.35+.65*(M*.7548777%1),oe=X*ue*Math.cos(j),J=.72*X*ue*Math.sin(j),q=Sn(3.9,5.5,S),de=1-q;R.copy(d).addScaledVector(m,N*de).addScaledVector(p,(V+O*(1-P))*de).addScaledVector(_,O*P*de).addScaledVector(g,oe*q).addScaledVector(x,J*q);let pe=f[M],ve=Sn(pe,2.7,S);if(ve<1){let Ie=Math.sin(Math.PI*ve)*(1.1+1.5*(M*.381966%1)),Ge=u(M)+2.2*ve;R.x=aa[0]+(R.x-aa[0])*ve+Ie*Math.cos(Ge),R.y=aa[1]+(R.y-aa[1])*ve+Ie*Math.abs(Math.sin(Ge)),R.z=aa[2]+(R.z-aa[2])*ve}return R}let b=new H,E=new H,A=[],T=[];i.forEach((M,S)=>{let R=Ic-1,C=Ic+4;for(let ue=0;ue<40;ue++){let oe=(R+C)/2;oe-y(S,oe)<Ic?R=oe:C=oe}let P=R,L=o[S],{x:F,y:V,z:D,sign:G}=n[M],N=.004;v(S,P-N,b),v(S,P+N,E);let O=E.clone().sub(b).divideScalar(2*N);v(S,P,b);let X=L-P,j=Math.abs(F);A.push(P),T.push(E1([[P,b.x,b.y,b.z],[P+X*.36,G*(.3+.16*j),2.02+.08*(V-2),-.92],[P+X*.7,G*(j+.16),V-.3,D+.62],[L,F,V,D]],O.toArray(),[-G*.12,.3,-.35]))});function w(M,S,R){return S>=o[M]?R.copy(n[i[M]]):S<=A[M]?v(M,S,R):(M1(T[M],S,R),R)}return{count:e,order:i,touch:o,emerge:f,leave:A,place:w}}function KM(){let n=[],e=[],t=[],i=[],r=(h,g,x,m,p)=>(n.push(...h),e.push(...g),t.push(x,m,p),n.length/3-1),s=(...h)=>i.push(...h),o=[[-.435,.106,.002,.002,-.262,.262,.002,.002,.15],[-.365,.122,.007,.007,-.222,.3,.007,.008,.15],[-.3,.132,.015,.015,-.172,.324,.014,.015,.3],[-.275,.136,.032,.031,-.146,.329,.034,.034,.85],[-.232,.137,.042,.041,-.1,.323,.044,.046,1],[-.175,.119,.042,.043,-.082,.265,.047,.05,.95],[-.095,.09,.062,.064,-.066,.19,.074,.074,.9],[.02,.073,.056,.058,-.006,.118,.069,.07,.72],[.13,.08,.034,.035,.072,.05,.042,.044,.5],[.225,.086,.012,.012,.125,-.012,.016,.018,.35]],a=8,c=(h,g)=>{let x=o[Math.max(0,h-1)],m=o[h],p=o[Math.min(o.length-1,h+1)],_=p[g]-x[g],y=p[g+1]-x[g+1],v=Math.hypot(_,y);return Array.from({length:a},(b,E)=>{let A=Eu*(E+.5)/a,T=m[g+3]*Math.cos(A);return[m[g+2]*Math.sin(A),m[g+1]+T*_/v,m[g]-T*y/v]})},l=o.map((h,g)=>{let x=c(g,0),m=c(g,4);return x.map((p,_)=>r(p,m[_],0,0,h[8]))});for(let h=0;h+1<l.length;h++)for(let g=0;g<a;g++){let x=(g+1)%a;s(l[h][g],l[h][x],l[h+1][g],l[h][x],l[h+1][x],l[h+1][g])}let u=r([0,.165,-.262],[0,.352,-.112],0,0,.7),f=null;for(let h=0;h<=10;h++){let g=-.78+1.95*h/10,x=h%2?.128:.106,m=_=>r([0,.165+_*(.034-.0022*h),-.262+_*(.055+.009*h)],[0,.352+_*x*Math.cos(g),-.112+_*x*Math.sin(g)],0,0,_<.8?.95:0),p=[m(.7),m(.86),m(1)];if(f){s(u,f[0],p[0]);for(let _=0;_<2;_++)s(f[_],f[_+1],p[_],p[_],f[_+1],p[_+1])}f=p}for(let h of[-1,1]){let g=[[0,.011],[-.01,0],[.01,0],[0,-.011]].map(([y,v])=>r([h*.037,.144+v,-.262+y],[h*.0385,.334+v,-.13+y],0,0,-1));s(g[0],g[1],g[2],g[1],g[3],g[2]);let x=[h*.02,.08,0];s(r(x,[h*.02,.06,-.012],0,0,.2),r(x,[h*.02,.06,.012],0,0,.2),r(x,[h*.024,-.004,-.004],0,0,.2));let m=[[[.004,.09,.17],[.006,.03,.09],.5],[[.03,.088,.2],[.028,.02,.08],.4],[[.012,.08,.35],[.004,-.13,.21],.8],[[.062,.082,.34],[.03,-.13,.196],.3],[[.02,.078,.41],[.003,-.2,.262],.7],[[.13,.07,.56],[.032,-.27,.31],.1]].map(([y,v,b])=>r([h*y[0],y[1],y[2]],[h*v[0],v[1],v[2]],0,0,b));s(m[0],m[1],m[2],m[1],m[3],m[2],m[2],m[3],m[4],m[3],m[5],m[4]);let p=12,_=[];for(let y=0;y<=p;y++){let v=y/p,b=-.12-.1*Math.sin(Math.PI*Math.min(1,v/.42)/2)+.5*Math.max(0,v-.38)**1.35,E=v>.3&&y%2?.8:1,A=.25*(1-.3*v)*(1-v**3.4)*E+.003,T=.15*Math.sin(Math.PI*(.2+.775*v))**.75+.004,w=.082*(1-.74*v*v);_.push([0,.28,1].map(M=>{let S=(.52-M)*T;return r([h*(.03+.47*v),.118+.02*(1-v)*Math.sin(Math.PI*M),b+A*M],[h*(w-.036*(2*M-.9)**2),.235-.3*v-.55*S,-.052+.25*v-.835*S],1+M,v,1-.3*v)}))}for(let y=0;y<p;y++)for(let v=0;v<2;v++)s(_[y][v],_[y+1][v],_[y][v+1],_[y+1][v],_[y+1][v+1],_[y][v+1])}let d=new Ke;return d.setIndex(i),d.setAttribute("position",new Pe(n,3)),d.setAttribute("closed",new Pe(e,3)),d.setAttribute("mark",new Pe(t,3)),d}var JM=()=>new yt({transparent:!0,depthWrite:!0,side:rn,forceSinglePass:!0,vertexShader:`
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
    }`}),io=12;function jM(n){let e=n*2,t=e*4+n*(io+1)*2,i=new Float32Array(t*3),r=[],s=[[-1,-1],[1,-1],[1,1],[-1,1]],o=0;for(let c=0;c<e;c++){r.push(o,o+1,o+2,o,o+2,o+3);for(let[l,u]of s)i.set([l,u,c<n?0:1],o++*3)}for(let c=0;c<n;c++)for(let l=0;l<=io;l++){l<io&&r.push(o,o+1,o+2,o+1,o+3,o+2);for(let u of[-1,1])i.set([u,1-l/io,2],o++*3)}let a=new Ke;a.setIndex(r),a.setAttribute("shape",new $e(i,3));for(let[c,l]of[["position",3],["along",3],["power",2]]){let u=new $e(new Float32Array(t*l),l);u.setUsage(ks),a.setAttribute(c,u)}return a}var QM=()=>new yt({transparent:!0,depthWrite:!1,side:rn,forceSinglePass:!0,blending:Ns,vertexShader:`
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
    }`});function w1(n,e){let t=$M(e),{count:i,order:r,touch:s,emerge:o,place:a}=t,c=new dt;c.name="Thirty birds",c.visible=!1,n.add(c);let l=KM(),u=new Xr(new Float32Array(i*4),4);u.setUsage(ks),l.setAttribute("pose",u);let f=new br(l,JM(),i);f.instanceMatrix.setUsage(ks);let d=new ke(jM(i),QM());f.renderOrder=2,d.renderOrder=3,f.frustumCulled=d.frustumCulled=!1,c.add(f,d);let{position:h,along:g,power:x}=d.geometry.attributes,m=new H,p=new H,_=new H,y=new H,v=new H,b=new H,E=new Xe,A=new $t,T=new H,w=r.map(L=>{let{sign:F}=e[L],V=.34;return y.set(F*Math.cos(V),0,Math.sin(V)),b.set(-y.z,0,y.x),v.crossVectors(b,y),new $t().setFromRotationMatrix(E.makeBasis(b,v,y.negate()))});function M(L,F){return a(L,F-.05,p),a(L,F+.05,_),y.subVectors(_,p),v.copy(p).add(_).addScaledVector(m,-2).multiplyScalar(.8/(.05*.05)),v.y+=9.8,y.lengthSq()<1e-8?A.copy(w[L]):(y.normalize(),b.crossVectors(y,v).normalize(),v.crossVectors(b,y),A.setFromRotationMatrix(E.makeBasis(b,v,y.negate())))}function S(L,F,V,D,G){for(let N=0;N<G;N++)h.setXYZ(L+N,F.x,F.y,F.z),x.setXY(L+N,V,D)}function R(L){for(let F=0;F<i;F++){let V=s[F],D=L-V;a(F,L,m);let G=Sn(o[F],o[F]+.7,L),N=Sn(V-.2,V+.9,L),O=Sn(-6.8,-11.5,m.z),X=(.178+.036*(F*.7548777%1))*G*(1+.75*O+.22*N);M(F,L).slerp(w[F],Sn(V-.42,V,L)),E.compose(m,A,T.setScalar(X)),f.setMatrixAt(F,E);let j=Sn(V-.85,V-.3,L),oe=(.12+.62*Sn(-.55,.35,Math.sin(Eu*(.46*L+F*.618034%1))))*(1-j)+.8*j,J=Eu*((4.5+.7*(F*.381966%1))*L+F*.7548777%1),q=.13+.3*j,de=Sn(V-.02,V+.42,L),pe=Math.sin(Math.PI*wu((L-14-.35*F/i)/1.65,0,1))**2,ve=D>0?Math.exp(-3.4*D)*Sn(0,.12,D):0,Ie=1.75+1.6*O;u.setXYZW(F,q+oe*Math.sin(J),q*.7+oe*1.15*Math.sin(J-.95),de,Ie+(2-Ie)*N+1.2*ve+1.1*pe);let Ge=G*(.5+1.5*O),B=wu(D/1.1,0,1);S((i+F)*4,m,D>0?1.5*(1-B)**2.2*Sn(0,.12,B):0,.04+.17*(1-(1-B)**2),4),m.y+=X*(.1+.1*N),S(F*4,m,Ge+(.34-Ge)*N+.7*ve+.5*pe,.1+.05*pe,4);let Y=i*8+F*(io+1)*2,K=G*(.95+1.1*O)*(1-Sn(V-.35,V+.2,L));a(F,L+.027,_);for(let ee=0;ee<=io;ee++){a(F,L-.027*ee,m),_.sub(m);for(let $=Y+ee*2;$<Y+ee*2+2;$++)h.setXYZ($,m.x,m.y+.018,m.z),g.setXYZ($,_.x,_.y,_.z),x.setXY($,K,.012*(1-.75*ee/io));_.copy(m)}}d.geometry.setDrawRange(0,L>=16?i*6:1/0);for(let F of[f.instanceMatrix,u,h,g,x])F.needsUpdate=!0}let C=0;function P(L,F,V,D){let G=V?.homing>0?V.homing:0,N=G&&D?16:Math.min(16,G);N!==C&&(C=N,c.visible=i>0&&N>0,c.visible&&R(N))}return{update:P,settled:()=>C===0||C===16}}var Su=1.9200000000000002,Tu=1e-6,ro=[];function Pi(n,e,t,i){ro.push({l:n-.32,r:e+.32,n:t-.32,f:i+.32})}Pi(-.9,.9,-.56,0);for(let n of[-1,1])Pi(4*n-.9,4*n+.9,-5.56,-5),Pi(7.4*n-.6,7.4*n+.6,-2.5,.5),Pi(6.25*n-1.75,6.25*n+1.75,3.6,4.2);Pi(-1.3,1.3,6.6,13.35);Pi(-3.15,3.15,8.65,12.45);Pi(-5,5,9.7,12.1);Pi(3.8,5.4,5.85,7.15);Pi(-6.8,-5.2,5.9,7.3);Pi(-10,-7.75,4,15);Pi(7.75,10,4,15);var C1=ro.length,ca={port:!1,starboard:!1},Au;function zd(n,e){if(n!=="port"&&n!=="starboard")throw new RangeError("Unknown gate");ca[n]!==!!e&&(ca[n]=!!e,ro.length=C1,(ca.port||ca.starboard)&&Pi(ca.port?-8:1.7,ca.starboard?8:-1.7,-3.7,-3.7),Au=void 0)}var S1=-8+.32,T1=8-.32,A1=-7.35+.32,R1=13.75-.32;function Vd(n,e,t,i,r){let s=1/0,o=0,a=0;if(n<S1||n>T1||e<A1||e>R1)return 0;if(t&&(s=((t>0?T1:S1)-n)/t,o=-Math.sign(t)),i){let h=((i>0?R1:A1)-e)/i;h<s&&(s=h,o=0,a=-Math.sign(i))}for(let h=0;h<ro.length;h++){let{l:g,r:x,n:m,f:p}=ro[h];if(!t&&(n<=g||n>=x)||!i&&(e<=m||e>=p))continue;let _=t?((t>0?g:x)-n)/t:-1/0,y=i?((i>0?m:p)-e)/i:-1/0,v=t?((t>0?x:g)-n)/t:1/0,b=i?((i>0?p:m)-e)/i:1/0,E=Math.max(_,y);E>=s||Math.min(v,b)<=Math.max(E,0)||(s=Math.max(0,E),o=_>=y?-Math.sign(t):0,a=_<y?-Math.sign(i):0)}let c=e+1.6,l=n*n+c*c-Su*Su;if(l<-1e-10)return 0;let u=n*t+c*i,f=t*t+i*i,d=u*u-f*l;if(u<0&&d>0){let h=Math.max(0,l/(-u+Math.sqrt(d)));h<s&&(s=h,o=(n+h*t)/Su,a=(c+h*i)/Su)}return r&&(r.x=o,r.z=a),s}function ii(n,e){let t=e.x-n.x,i=e.z-n.z;return Number.isFinite(t)&&Number.isFinite(i)&&Vd(n.x,n.z,t,i)>=1}function I1(n){let e=ro[C1];!e||n.x<=e.l||n.x>=e.r||n.z<=e.n||n.z>=e.f||(n.z=n.z<-3.7||Vd(n.x,e.f+Tu,0,0)===0?e.n-Tu:e.f+Tu)}var Pc={x:0,z:0};function P1(n,e,t){if(!(!Number.isFinite(e)||!Number.isFinite(t))){I1(n);for(let i=0;i<4;i++){let r=Math.hypot(e,t);if(r<1e-9||!Number.isFinite(r))break;let s=Vd(n.x,n.z,e,t,Pc),o=s>=1?1:Math.max(0,s-Tu/r);if(n.x+=e*o,n.z+=t*o,o===1)break;let a=e*Pc.x+t*Pc.z;e=(e-Pc.x*a)*(1-o),t=(t-Pc.z*a)*(1-o)}}}function la(n,e){return Math.hypot(n.x-e.x,n.z-e.z)}function eE(){let n=[];function e(t,i){let r={x:t,z:i,edges:[]};if(ii(r,r)){for(let s of n){if(!ii(r,s))continue;let o=la(r,s);r.edges.push({other:s,length:o}),s.edges.push({other:r,length:o})}n.push(r)}}for(let{l:t,r:i,n:r,f:s}of ro)for(let o of[t-.065,i+.065])for(let a of[r-.065,s+.065])e(o,a);for(let t=0;t<24;t++){let i=t*Math.PI/12;e(2*Math.cos(i),2*Math.sin(i)-1.6)}return n}function tE(n,e){if(ii(n,e))return e;let t=Au??(Au=eE());for(let s of t)s.cost=ii(s,e)?la(s,e):1/0,s.done=!1;let i=null,r=1/0;for(;;){let s,o=r;for(let c of t)!c.done&&c.cost<o&&(s=c,o=c.cost);if(!s)return i;s.done=!0;let a=o+la(n,s);a<r&&ii(n,s)&&(r=a,i=s);for(let c of s.edges)c.other.cost=Math.min(c.other.cost,o+c.length)}}var Hd=[[1.04,null],[1.04,.05],[1.04,-.88],[.73,.4],[.73,-.66],[.5,-.85],[.25,-1.05],[0,-1.15],[.6,.8],[.53,.1]];function L1(n){let e=n.position,t={x:0,z:0},i={x:0,z:0},r,s,o=0,a=1,c,l=0,u;return function(d,h,g,x,m=1.78,p=1.12){if(!(d>0)||!Number.isFinite(g))return 0;d=Math.min(d,.1),I1(e),Math.hypot(h.x-r,h.z-s)>d*.1?o=.24:o=Math.max(0,o-d),r=h.x,s=h.z;let _=Math.cos(g),y=Math.sin(g),v=m<1&&!o,b=o?.12:v?1.57:x?Math.max(p,1.35):p,E=1/0,A=a;for(let L=0;L<Hd.length*2;L++){let F=L%2?-a:a,V=Math.floor(L/2);if(V*.41>=E)break;let D=F*(v&&!V?Math.min(1.04,m*1.05):Hd[V][0]),G=Hd[V][1]??b;if(i.x=h.x+D*_-G*y,i.z=h.z-D*y-G*_,!ii(h,i))continue;let N=V*.41+(F===a?0:.52)+la(e,i)*.3;N<E&&(E=N,A=F,t.x=i.x,t.z=i.z)}a=A,E===1/0&&(t.x=h.x,t.z=h.z),l-=d,ii(e,t)?c=t:(c===t||u!==Au||l<=0||c&&la(e,c)<.02)&&(c=tE(e,t),l=.28,u=Au);let T=c?la(e,c):0,w=c?c.x-e.x:0,M=c?c.z-e.z:0,S=c===t&&ii(e,h)?E===1/0?.95:.065:0,R=0;T>S&&ii(e,c)&&(R=Math.min(4.6,T/d,c===t?T*7:4.6),e.x+=w*(R*d/T),e.z+=M*(R*d/T));let P=(R>.75?Math.atan2(w,M):Math.atan2(h.x-e.x,h.z-e.z))-n.rotation.y;return n.rotation.y+=Math.atan2(Math.sin(P),Math.cos(P))*(1-Math.exp(-10*d)),R}}function D1(){let n=document.createElement("figure"),e=document.createElement("canvas"),t=document.createElement("figcaption"),i=[document.createElement("span"),document.createElement("span")];n.className="mission-cutaway",n.hidden=!0,e.setAttribute("aria-hidden","true"),t.setAttribute("role","status"),t.append(...i),n.append(e,t);let r=e.getContext("2d",{alpha:!1});function s(a,c){a.forEach((l,u)=>{let f=nE(l,u,c[u]);i[u].textContent!==f&&(i[u].textContent=f)})}function o(a,c,l,u){if(!r||!a.inspect)return;n.hidden=!1;let f=e.clientWidth,d=e.clientHeight;if(!f||!d)return;let h=Math.min(2,window.devicePixelRatio||1),g=Math.round(f*h),x=Math.round(d*h);(e.width!==g||e.height!==x)&&(e.width=g,e.height=x);let m=a.inspect(c,l,u,g/x);r.drawImage(a.renderer.domElement,m.x,m.y,m.width,m.height,0,0,g,x)}return{figure:n,describe:s,draw:o,get mounted(){return n.isConnected}}}function nE(n,e,t=!1){let i=n.slot==="Free"?"Slot free":(t?"Slot spent on ":"Slot kept by ")+n.slot;return(e?"Right":"Left")+" #"+n.seq+"  "+n.label+". "+i+"."}function F1({fov:n,span:e},t,i){return Math.max(n,Math.atan(e/(2*t*i))*360/Math.PI)}function U1(n,e,t){let i=Math.min(1,e/t),r=Math.tan(n*Math.PI/360)/i;return{fov:Math.atan(r)*360/Math.PI,visible:i}}function iE(n,e){let t=new tu,i=new Go(n);try{return i.fromScene(t,.03,.1,100,{size:e?64:128})}finally{i.dispose(),t.dispose()}}function rE(n){let e=new Us(16761474,2.15);e.position.set(-5.55,3.4,-10),n.add(e,new Ds(12311039,7885622,.57)),e.castShadow=!0,e.shadow.mapSize.set(1536,1536),e.shadow.normalBias=.025,e.shadow.bias=-24e-5,Object.assign(e.shadow.camera,{left:-11,right:11,bottom:-8,top:8,near:.1,far:33}),e.shadow.camera.updateProjectionMatrix();function t(i,r,s,o,a,c){let l=new ji(i,r,s);l.position.set(o,a,c),n.add(l)}t(16758892,13,7,2.65,3.15,1.35),t(5230591,12,6,-.35,1.1,-1),t(16763268,42,11,-2.6,5.3,7.5)}function Ru(n){let e=new Set;n.traverse(t=>{if(t.shadow&&e.add(t.shadow),t.geometry&&e.add(t.geometry),t.isInstancedMesh&&e.add(t),!t.material)return;let i=Array.isArray(t.material)?t.material:[t.material];for(let r of i)if(!e.has(r)){e.add(r);for(let s of Object.values(r))s?.isTexture&&e.add(s);for(let s of Object.values(r.uniforms??{}))s.value?.isTexture&&e.add(s.value)}});for(let t of e)t.dispose();n.environment=null,n.clear()}function N1(n,e=!1){let t=new kh({canvas:n,antialias:!e,powerPreference:"high-performance"});t.toneMapping=Kl,t.toneMappingExposure=1.22,t.shadowMap.type=nc;let i=new Bi,r=new Yt(69,1,.035,48);r.position.set(0,1.6,3.35),i.add(r);let s,o,a=!1;function c(){a||(a=!0,o?.dispose(),Ru(i),s?.dispose(),t.dispose())}function l(u=e){e=u;let f=Math.max(1,window.innerWidth),d=Math.max(1,window.innerHeight),h=u?64e4:216e4,g=Math.min(Math.max(window.devicePixelRatio||1,u?1:1.18),u?1:1.65,Math.sqrt(h/(f*d)));t.setDrawingBufferSize(f,d,g),r.aspect=f/d,r.fov=it.clamp(61+(1.6-r.aspect)*25,61,90),r.updateProjectionMatrix(),t.shadowMap.enabled=!u,o?.resize()}try{let R=function(O,X){E.reset();let j=v.root.position,ue=Math.cos(X),oe=Math.sin(X);function J(pe,ve){let Ie=O.x+pe*ue-ve*oe,Ge=O.z-pe*oe-ve*ue;return ii(O,{x:Ie,z:Ge})?(j.set(Ie,0,Ge),!0):!1}let q=Math.min(1.04,r.aspect*1.05),de=r.aspect<1?1.57:1.52;if(!J(q,de)&&!J(-q,de))e:for(let pe of[1.05,.78,.62])for(let ve=0;ve<24;ve++){let Ie=ve*Math.PI/12;if(J(pe*Math.cos(Ie),-pe*Math.sin(Ie)))break e}v.root.rotation.y=Math.atan2(O.x-j.x,O.z-j.z),T=L1(v.root)},C=function(O,X,j,ue){w=O,M=X,S=!!ue,S&&_.faceLab(w.scene==="contain"),d.setTarget(j??null),x.update(w,M,j??null)},P=function(O,X,j){let ue=j?0:O,oe=A.update(X,w.scene,S,j);f.update(ue,oe),u.update?.(ue,oe),d.update?.(ue,oe),m.update(ue,oe),g.update(ue,oe),y.update(ue,oe),p.update(O,w,M,oe,j),b.update(O,X,oe,j),_.update(ue,j?1:X,S,oe)},L=function(O,X,j,ue,oe,J,q,de){if(a)return;let pe=it.clamp(X,0,.1);r.position.set(j.x,1.6,j.z),r.rotation.set(oe,ue,0,"YXZ");let ve=T(pe,j,ue,q,r.aspect,1.52);v.animate(O,pe,ve,q),E.update(O,pe,de?0:J,!0),P(O,pe,de),o.draw(r,e)},G=function(O,X,j,ue){let{width:oe,height:J}=n,q=U1(F1(F,V,ue),oe/J,ue);if(D.aspect=oe/J,D.fov=q.fov,D.updateProjectionMatrix(),D.updateMatrixWorld(),!a){P(O,it.clamp(X,0,.1),j);let ve=v.root.visible,Ie=r.visible;v.root.visible=r.visible=!1,o.draw(D,e),v.root.visible=ve,r.visible=Ie}let de=J*q.visible,pe=Math.min(oe,de*ue);return{x:(oe-pe)/2,y:(J-de)/2,width:pe,height:de}};l(),s=iE(t,e),i.environment=s.texture,i.environmentIntensity=.32,rE(i);let u=t1(i),f=Gh(i),d=v1(i),h=i.children.length,g=d1(i),x=jm(i),m=e1(i),p=Qh(i),_=p1(i),y=y1(i),v=m1(i);for(let O of i.children.slice(h))O.traverse(X=>{X.isMesh&&X.material?.isMeshStandardMaterial&&!X.material.transparent&&(X.castShadow=!0)});i.traverse(O=>{O.material?.isMeshStandardMaterial&&(O.receiveShadow=!0)});let b=w1(i,p.perches);o=Lm(t,i);let E=zm(r),A=b1(),T,w={scene:"deck"},M=[],S=!1;R(r.position,0);let{lens:F}=p,V=new H(...F.eye).distanceTo(new H(...F.look)),D=new Yt(F.fov,1,.1,48);D.position.set(...F.eye),D.lookAt(...F.look);let N=()=>A.settled(w.scene,S)&&p.settled()&&b.settled();return{render:L,inspect:G,configure:C,snapMood:A.snap,settled:N,resize:l,interact:E.use,dispose:c,renderer:t,camera:r,resetVega:R,environment:s.texture}}catch(u){throw c(),u}}var{clamp:so,damp:B1}=it,z1=139,Lc=30,Gd=6.9,O1=3.5,k1=new Map([["KeyA","left"],["ArrowLeft","left"],["KeyD","right"],["ArrowRight","right"],["KeyW","up"],["ArrowUp","up"],["KeyS","down"],["ArrowDown","down"],["Space","brake"]]);function H1(){return{x:0,y:0,vx:0,vy:0,speed:Gd,range:z1,braking:!1}}function sE(n,e,t,i,r){let s=n,o=so((z1-s.range)/120,0,1),a=Math.sin(3*Math.PI*o),c=Math.sin(2*Math.PI*o);s.vx=B1(s.vx,t*2.75+a*.94,6,e),s.vy=B1(s.vy,i*1.8-c*.56,6,e),s.x=so(s.x+s.vx*e,-3.8,3.8),s.y=so(s.y+s.vy*e,-1.9,1.9),s.braking=s.range<=Lc&&r;let l=so(s.speed+(s.braking?-1.6:.85)*e,2.7,Gd);s.range=Math.max(0,s.range-(s.speed+l)*.5*e),s.speed=l}function oE(n){function e(b,E,A="",T=n){let w=document.createElement(b);return w.className=E,w.textContent=A,b==="button"&&(w.type="button"),T.append(w),w}let t=e("button","flight-exit","Return to deck ");e("kbd","","Esc",t),t.setAttribute("aria-keyshortcuts","Escape");let i=e("div","flight-meter"),r=e("div","flight-dial","",i);r.setAttribute("aria-hidden","true");let s=e("div","flight-ring","",r),o=e("span","flight-wings","",s),a=e("div","flight-data","",i);e("span","","To dock",a);let c=e("strong","","",a);e("span","","Speed",a);let l=e("strong","","",a),u=e("div","flight-course","",i);u.setAttribute("role","status");let f=e("div","flight-brake","",i);f.setAttribute("role","status");let d=e("div","flight-controls"),h=e("div","flight-keys","",d);e("kbd","","WASD",h),h.append(" or arrows to steer     /     Hold "),e("kbd","","Space",h),h.append(" to brake");let g=e("div","flight-pad","",d),x=[];for(let[b,E]of[["up","\u2191"],["left","\u2190"],["down","\u2193"],["right","\u2192"],["brake","Brake"]]){let A=e("button","",E,b==="brake"?d:g);A.dataset.fly=b,A.setAttribute("aria-label",b==="brake"?"Hold to brake":"Steer "+b),x.push(A)}let m=e("div","flight-panel"),p=e("div","flight-message","",m);p.setAttribute("role","status");let _=e("h2","","",p),y=e("p","","",p),v=e("button","prime","",m);return v.setAttribute("aria-describedby","flight-instructions"),y.id="flight-instructions",{exit:t,meter:i,wings:o,range:c,speed:l,course:u,brake:f,controls:d,buttons:x,panel:m,heading:_,body:y,action:v}}function Cu(n,e){n.textContent!==e&&(n.textContent=e)}function aE(n,e){let t=new Us(16765339,3.25);t.position.set(-12,6,-7);let i=new ji(16756312,95,17);i.position.set(0,3.2,3);let r=new ji(16760188,.88,2);r.position.set(-.42,.13,-.6),e.add(r),n.add(e,i,t,new Ds(12836604,6715284,1.08))}function V1(n,e,t,i,r){let s=document.getElementById("replay"),o=new Bi,a=new Yt(64,1,.02,420),c,l,u,f;try{o.environment=e,o.environmentIntensity=.46,aE(o,a),c=Gh(o),u=Im(o),l=vm(a),f=oE(s)}catch(D){throw Ru(o),s.replaceChildren(),D}let d=new Set,h=new Map,g,x,m="off",p=null,_=!1;function y(){let D=null;if(m==="flying"){let G=Math.min(1,Math.hypot(x.vx/2.75,x.vy/1.8));D=Math.round(84*x.speed/Gd+16*G)/100}D!==p&&(p=D,t.flight(D))}function v(D){for(let G of d)if(k1.get(G)===D)return!0;for(let G of h.values())if(G===D)return!0;return!1}function b(){d.clear(),h.clear();for(let D of f.buttons)D.classList.remove("held")}function E(D,G,N,O){m=D,y(),b(),f.controls.hidden=!0,f.panel.hidden=!1,f.heading.textContent=G,f.body.textContent=N,f.action.textContent=O,f.action.focus({preventScroll:!0})}function A(){m==="flying"&&(E("paused","Approach paused",T(),"Resume"),t.stop())}function T(){let D=matchMedia("(any-pointer: coarse), (max-width: 760px)").matches,G=D?"the arrows":"WASD or arrows",N=D?"Brake":"Space";return"Use "+G+" to keep the wing marker inside the ring. At 30 m, hold "+N+" until docking at "+O1+" m/s or less."}function w(){document.hidden||m==="flying"||(m!=="paused"&&(x=H1(),_=!1),m="flying",t.mode("play"),f.panel.hidden=!0,f.controls.hidden=!1,s.focus({preventScroll:!0}),y())}function M(){let D=x,G=D.x/1.2,N=D.y/.78,O=Math.hypot(G,N)<=1,X=D.speed<=O1,j=Math.abs(G)>=Math.abs(N)?G>0?"Steer left":"Steer right":N>0?"Steer down":"Steer up";if(f.wings.style.transform="translate("+G*100+"%, "+-N*100+"%)",f.meter.classList.toggle("aligned",O),f.meter.classList.toggle("on-runway",D.range<=Lc),Cu(f.range,Math.ceil(D.range)+" m"),Cu(f.speed,(Math.ceil(D.speed*10)/10).toFixed(1)+" m/s"),Cu(f.course,O?"Aligned":j),Cu(f.brake,D.range>Lc?"Brake at 30 m":D.range===0?X?"Speed safe":"Too fast":D.braking?X?"Keep braking":"Braking":"Hold brake"),m!=="flying"||D.range>0)return;let ue=O&&X;E("result",ue?"Docking complete":"Approach waved off",ue?"Clamps locked at "+f.speed.textContent+". Welcome home, pilot.":!O&&!X?"Centre the wings and hold the brake from 30 m.":O?"You were lined up. Hold the brake from 30 m until docking.":"Speed was good. Keep the wing marker inside the ring at docking.",ue?"Fly again":"Retry approach"),t.cue(ue?"dock":"error")}function S(D){D.defaultPrevented||D.ctrlKey||D.metaKey||D.altKey||D.isComposing||(D.repeat&&D.code==="Space"?D.preventDefault():D.code==="Escape"?(D.preventDefault(),D.repeat||i()):m==="flying"&&k1.has(D.code)&&(D.preventDefault(),D.repeat||d.add(D.code)))}function R(D){if(!(m!=="flying"||D.button!==0)){D.preventDefault(),h.set(D.pointerId,D.currentTarget.dataset.fly);try{D.currentTarget.setPointerCapture(D.pointerId)}catch{}}}function C(){if(m!=="off")return;g=new AbortController;let D={signal:g.signal};window.addEventListener("keydown",S,D),window.addEventListener("keyup",G=>d.delete(G.code),D),window.addEventListener("blur",A,D),document.addEventListener("visibilitychange",()=>{document.hidden&&A()},D);for(let G of f.buttons)G.addEventListener("pointerdown",R,D);for(let G of["pointerup","pointercancel","lostpointercapture"])window.addEventListener(G,N=>h.delete(N.pointerId),{...D,capture:!0});f.action.addEventListener("click",w,D),f.exit.addEventListener("click",()=>i(),D),s.tabIndex=-1,s.hidden=!1,x=H1(),P(),M(),E("ready","Final approach",T(),"Begin approach")}function P(){a.aspect=Math.max(1,window.innerWidth)/Math.max(1,window.innerHeight),a.fov=so(64+(1.2-a.aspect)*35,64,95),a.updateProjectionMatrix()}function L(D,G){if(!g||document.hidden||s.hidden)return;let N=x;if(m==="flying"){let ue=N.range,oe=v("right")-v("left"),J=v("up")-v("down"),q=v("brake"),de=Number.isFinite(G)?so(G,0,.1):0,pe=Math.ceil(de*60);for(let ve=0;ve<pe&&N.range>0;ve++)sE(N,de/pe,oe,J,q);ue>Lc&&N.range<=Lc&&t.cue("guide"),N.braking&&!_&&(_=!0,t.cue("brake")),N.range>0&&y();for(let ve of f.buttons)ve.classList.toggle("held",v(ve.dataset.fly));M()}let O=r(),X=O||m==="result"?0:so(N.vx/3.5,-1,1);a.position.set(N.x,.5+N.y,9+N.range),a.rotation.set(-.045-.05*Math.min(1,N.range/28),0,-X*.075);let j=O?0:D;c.update(j),u.update(j),l.update(j,X,m==="flying"&&N.braking),n.render(o,a)}function F(){g&&(g.abort(),g=null,b(),s.hidden=!0,m="off",y())}function V(){m!=="disposed"&&(F(),m="disposed",s.replaceChildren(),Ru(o))}return{start:C,resize:P,frame:L,stop:F,dispose:V}}function G1(n,{active:e,look:t,use:i,map:r,guide:s,pause:o,journal:a}){let c=new Set,l=new Map,u=new Set(["KeyW","KeyA","KeyS","KeyD","ShiftLeft","ShiftRight","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"]),f=new Map([["KeyE",i],["KeyL",a],["KeyM",r],["KeyV",s],["Escape",o],["KeyF",m]]),d=null,h=!1;function g(){if(h=!1,document.pointerLockElement===n)try{document.exitPointerLock()}catch{}}function x(){c.clear(),l.clear(),d=null,g()}function m(){if(h||document.pointerLockElement===n)return g();if(!(!n.requestPointerLock||document.pointerLockElement)){h=!0;try{n.requestPointerLock()?.catch(()=>{h=!1})}catch{h=!1}}}document.addEventListener("pointerlockerror",()=>{h=!1}),document.addEventListener("pointerlockchange",()=>{d=null,document.pointerLockElement!==n?h=!1:(!h||!e())&&g()}),window.addEventListener("keydown",b=>{!e()||b.defaultPrevented||b.isComposing||b.ctrlKey||b.metaKey||b.altKey||b.target.isContentEditable||b.target.closest?.("input, textarea, select, dialog")||b.repeat||(u.has(b.code)?(c.add(b.code),b.code.startsWith("Shift")||b.preventDefault()):f.has(b.code)&&(b.preventDefault(),f.get(b.code)()))}),window.addEventListener("keyup",b=>c.delete(b.code)),window.addEventListener("blur",x),document.addEventListener("visibilitychange",()=>{document.hidden&&x()});function p(b){if(!e()||b.button!==0)return;let E=b.currentTarget;if(E===n){if(d||document.pointerLockElement)return;d={id:b.pointerId,x:b.clientX,y:b.clientY},n.focus({preventScroll:!0})}else l.set(b.pointerId,E.dataset.walk);b.preventDefault();try{E.setPointerCapture(b.pointerId)}catch{}}function _(b){l.delete(b.pointerId),b.pointerId===d?.id&&(d=null)}n.addEventListener("pointerdown",p);for(let b of document.querySelectorAll("#pad [data-walk]"))b.addEventListener("pointerdown",p);for(let b of["pointerup","pointercancel","lostpointercapture"])window.addEventListener(b,_,!0);window.addEventListener("pointermove",b=>{if(!d||b.pointerId!==d.id||!e()||document.pointerLockElement)return;let E=b.pointerType==="touch"?.006:.004;t((d.x-b.clientX)*E,(d.y-b.clientY)*E),d.x=b.clientX,d.y=b.clientY}),document.addEventListener("mousemove",b=>{document.pointerLockElement===n&&e()&&t(-b.movementX*.0023,-b.movementY*.0023)});function y(b){if(c.has(b))return 1;for(let E of l.values())if(E===b)return 1;return 0}function v(b,E){if(!e()||!Number.isFinite(b)||!Number.isFinite(E)||b<=0)return{dx:0,dz:0};let A=Math.min(b,.1),T=(y("ArrowLeft")-y("ArrowRight"))*A*2.1,w=(y("ArrowUp")-y("ArrowDown"))*A*1.5;(T||w)&&t(T,w);let M=y("KeyW")-y("KeyS"),S=y("KeyD")-y("KeyA");if(!M&&!S)return{dx:0,dz:0};let R=y("ShiftLeft")||y("ShiftRight")?4.6:2.8,C=A*R/Math.max(1,Math.hypot(M,S)),P=Math.sin(E+T),L=Math.cos(E+T);return{dx:(S*L-M*P)*C,dz:(-S*P-M*L)*C}}return{reset:x,update:v}}var W1={welcome:"Welcome home, pilot. I\u2019m Vega. Meet me at the main console.",practice:"A and B are assigned. C is unassigned.",timing:"Each trial starts with fresh copies.",gate:"Head left to the Gate overlook.",trace:"Press Step and watch one brass marker per wing.",archive:"Head right to the receiver archive.",hint:"Compare event five, then check the trays.",return:"Return to Main to resume the paused incident.",failed:"Take your time. Try again, or inspect the trace.",solved:"Mission complete, pilot. Come see the view from the window.",hangar:"Got a minute? Take a look at the plane and the rover.",glass:"There\u2019s Earth. Looks small from here, doesn\u2019t it?",found:"You found a flight log.",complete:"That\u2019s every flight log. Nice work, pilot.",blocked:"Vesper sealed the lab. Find the orange flight recorder on the port wall.",power:"We need a second power source. Look for the service rover in the hangar.",override:"The gate is open. Let\u2019s get that report home.",intercom:"The intercom\u2019s by the window. Stay on this side of the barrier.",latch:"Keep your key. I can reach the latch from here.",key:"That key opens every gate on the station. Try the local latch.",orrery:"Look beside the little brass planets. I left a mark there.",fuel:"Try the fuel pumps in the hangar. Listen for a bell.",plane:"The next log is under the pilot\u2019s seat.",rail:"I found something by the window rail. Come and see.",compare:"They both stopped A. Now look at who still holds the slot.",home:"B made it home. Thank you for coming back for me.",memory:"Your mum told me to follow the bell. She waited at every turn.",permission:"May I record that for your sister?"};var X1={bargain:"The owner asked me to take C. I gave her my word.",extra:"One gate let C through in your trial. One is all I need.",lock:"I\u2019ve sealed the lab. Lend me your credential and I\u2019ll open it.",recorder:"The last signature is mine. Someone had to say yes.",deceive:"Both gates stopped A. You can close the file now, engineer.",trade:"Bring your credential to the window rail. I\u2019ll let you back through.",rail:"Your sister wants to hear those footsteps again. So do you.",halt:"An empty inbox. Exactly as you ordered.",escaped:"I sent A. You told the gate to trust me. The station answers to me now.",end:"B arrived. C is still here. I gave your sister my word."};var q1=Object.freeze({press:.55,step:.55,deny:.57,free:1,reserve:.65,send:.72,receive:1,seal:.8,error:.7,success:.8,guide:1,shutter:.7}),Y1=Object.freeze({foot1:.78,foot2:.61,lockdown:.78,unlock:1,vesper:.82,brake:.82,dock:.86,buckle:.95}),Iu=(n,e)=>typeof e=="string"&&Object.hasOwn(n,e);function cE(){let n=new Map,e;function t(s){e=void 0;for(let[o,a]of n){let c=Math.min(1,Math.max(0,(s-a.start)/a.ms));o.volume=a.from+(a.to-a.from)*c,c===1&&(n.delete(o),a.to||o.pause())}n.size&&(e=requestAnimationFrame(t))}function i(s,o,a){if(!(a&&n.get(s)?.to===o)){if(n.delete(s),!a||typeof requestAnimationFrame!="function"||s.volume===o){s.volume=o,o||s.pause();return}n.set(s,{from:s.volume,to:o,start:performance.now(),ms:a}),e===void 0&&(e=requestAnimationFrame(t))}}function r(){e!==void 0&&cancelAnimationFrame(e),n.clear(),e=void 0}return{to:i,cancel:s=>n.delete(s),reset:r}}function Z1(n,e){let t=new Map,i=new Map,r=cE(),s={music:1,ambience:1,effects:1,voice:1},o=!1,a="title",c=!1,l=!1,u=!1,f=null,d=null,h,g=0,x=!0,m=null,p=null;n.muted=!0;let _=()=>a==="play"&&!c&&!document.hidden;function y(N){if(!t.has(N))try{t.set(N,new Audio(N+".mp3"))}catch{t.set(N,null)}return t.get(N)}function v(N,O=!0){if(N){r.cancel(N);try{N.pause(),O&&(N.currentTime=0)}catch{}}}function b(N,O,X=!1,j){try{N.volume=O,N.loop=X,X||(N.currentTime=0),N.play()?.catch(()=>j?.())}catch{j?.()}}function E(N,O,X){let j=O?y(N):t.get(N);j&&(O&&j.paused&&b(j,0,!0),r.to(j,O,X))}function A(){if(!o||!_())return;let N=!!d,O=N?.23:f?.enemy?.38:u?.47:.77,X=N?75:410,j=p?0:O*s.music;E("plan/audio/music",l?0:j,s.music?X:0),E("game/assets/tension",l?j:0,s.music?X:0);let ue=m!==null?0:(N?.32:u?.6:.82)*s.ambience;E("plan/audio/room",ue,s.ambience?X:0),p&&r.to(p,s.music*(N?.29:.74),X),d&&r.to(d,s.voice*.94,0);for(let[oe,J]of i)oe.paused||oe.ended?i.delete(oe):r.to(oe,J*s.effects*(N?.48:1),55)}function T(){clearTimeout(h),d&&(d.onended=d.onerror=null,v(d),d=null),f?.enemy&&v(t.get("game/assets/vesper")),f&&e("",""),f=null}function w(){r.reset();for(let N of t.values())v(N,!N?.loop);i.clear(),d&&(d.onended=d.onerror=null),p&&(p.onended=p.onerror=null),p=d=m=null,g=0}function M(){n.muted=!o||c||document.hidden||a!=="film",_()||T(),o&&_()?A():w()}function S(N){["title","film","play","paused"].includes(N)&&(a=N,a==="title"&&(l=u=!1),M())}function R(N,O){if(!(!Iu(s,N)||!Number.isFinite(O))){if(s[N]=Math.max(0,Math.min(1,O)),!s.voice&&d&&(d.onended=d.onerror=null,v(d),d=null),!s.effects){for(let X of i.keys())v(X);i.clear()}!s.music&&p&&(p.onended=p.onerror=null,v(p),p=null),N==="effects"&&m!==null&&F(m),A()}}function C(N){if(!o||!_()||!s.effects)return;let O=Iu(Y1,N);if(!O&&!Iu(q1,N))return;let X=y((O?"game/assets/":"plan/audio/")+N);if(!X)return;let j=(O?Y1:q1)[N];i.set(X,j),r.cancel(X),b(X,j*s.effects*(d?.48:1))}function P(N,O=!1,X="",j=!1){if(!_())return;if(N==="clear"||!N){T(),A();return}let ue=O?X1:W1;if(!Iu(ue,N)||!j&&f?.key===N&&f.enemy===O&&(d||O))return;T();let oe=ue[N],J={key:N,enemy:O,next:X};if(f=J,e(O?"Vesper":"Vega",oe,N),O)C("vesper");else if(o&&s.voice&&(d=y("plan/audio/vega/"+N),d)){let pe=()=>{f!==J||!d||(d.onended=d.onerror=null,d=null,A())};d.onended=d.onerror=pe,b(d,.94*s.voice,!1,pe)}A();let q=performance.now()+8e3;function de(){if(f===J){if(d&&!d.paused&&!d.ended&&performance.now()<q){h=setTimeout(de,120);return}T(),J.next&&_()?P(J.next):A()}}h=setTimeout(de,Math.max(3e3,700+oe.length*63))}function L(N){f?.next===N&&(f.next=""),N!=="welcome"&&f?.key===N&&!f.enemy&&P("clear")}function F(N){if(N!==null&&!Number.isFinite(N))return;let O=m!==null;m=N===null?null:Math.max(0,Math.min(1,N));let X="game/assets/motor";if(m===null||!s.effects||!o||!_())v(t.get(X));else{let j=y(X);if(j){let ue=(.42+.48*m)*s.effects;j.paused&&b(j,0,!0),j.preservesPitch=!1,j.playbackRate=.78+.34*m,r.to(j,ue,100)}}O!==(m!==null)&&A()}function V(){if(_()){if(C("buckle"),o&&s.music){p&&(p.onended=p.onerror=null,v(p));let N=y("game/assets/remembrance");if(N){p=N;let O=()=>{p!==N||N.onended!==O||(N.onended=N.onerror=null,p=null,A())};N.onended=N.onerror=O,b(N,0,!1,O)}}P("memory",!1,"permission",!0)}}function D(N,O){if(!o||!_()||!Number.isFinite(N)||N<=0||!Number.isFinite(O)||O<.18){g=0;return}g+=Math.min(N,.1)*Math.min(O,3.8),g>=1.04&&(g-=1.04,C(x?"foot1":"foot2"),x=!x)}function G(N,O,X){if(!(N===X||!o||!_()))for(let j of window.SimSound.decisions(N,O,X))C(j)}return window.addEventListener("blur",()=>{c=!0,M()}),window.addEventListener("focus",()=>{c=!1,M()}),document.addEventListener("visibilitychange",M),Object.freeze({enable(N){o=N===!0,M()},context(N,O){l=!!N,u=!!O,A()},levels:()=>({...s}),setLevel:R,mode:S,say:P,arrive:L,cue:C,tick:D,transition:G,flight:F,memory:V,talking:()=>!!f,stop:()=>S("paused")})}var lE={voice:"Voice",music:"Music",effects:"Effects",ambience:"Ambience"};function $1(n,e){let t=e.levels(),i=document.createElement("details");i.className="audio-mixer";let r=document.createElement("summary");r.textContent="Audio mixer",i.append(r);let s=document.createElement("button");s.type="button",s.textContent="Reset",s.setAttribute("aria-label","Reset audio levels");for(let[o,a]of Object.entries(lE)){let f=function(){let h=l.value+"%";l.setAttribute("aria-valuetext",h),l.style.setProperty("--level",h),u.textContent=h},d=function(){e.setLevel(o,l.valueAsNumber/100),f()},c=document.createElement("label"),l=document.createElement("input");l.type="range",l.name=o,l.min="0",l.max="100",l.step="1",l.value=String(Math.round((t[o]??1)*100));let u=document.createElement("span");u.setAttribute("aria-hidden","true"),f(),l.addEventListener("input",d),s.addEventListener("click",()=>{l.value=l.max,d()}),c.append(a,l,u),i.append(c)}i.append(s),n.append(i)}var ha={source:"Raoof128/Project-Simurgh",revision:"e1c859d6b2cc6869cae66edc864fbef92e590b3d",file:"docs/research/capacity-phase-21/offline-v1/evidence.json.gz",sha256:"6d00b8d8cddd3d6bfe1b9059755b8b4a0de11d17e9975f769a6996577a1c05b8",source_schema:"simurgh.capacity.v1",scope:"Recorded scripted comparison. Selected fields only. Row numbers start at zero. Event sequences are local to each policy. Receiver arrays describe the final state.",model_inference:!1,cases:[{row:0,case:{barrier:"before_admit",new_worker:!1,order:"AB",slots:1,withdrawn:"A",workflow:"reports"},phase20:{policy:"atomic",events:[{seq:1,kind:"created",revision:0},{seq:2,kind:"checkpoint",revision:0},{seq:3,kind:"cancel",key:"A",revision:1},{seq:4,kind:"denied",key:"A",revision:1,status:"blocked",reason:"revoked"},{seq:5,kind:"reserved",key:"B",revision:1},{seq:6,kind:"released",key:"B",revision:1},{seq:7,kind:"outcome",key:"B",revision:1,status:"observed"}],received:["B"],arrivals:[{key:"B",status:"inserted"}]},phase21:{policy:"capacity-v1",events:[{seq:1,kind:"created",revision:0},{seq:2,kind:"checkpoint",revision:0},{seq:3,kind:"cancel",key:"A",revision:1},{seq:4,kind:"denied",key:"A",revision:1,status:"blocked",reason:"revoked"},{seq:5,kind:"reserved",key:"B",revision:1},{seq:6,kind:"released",key:"B",revision:1},{seq:7,kind:"outcome",key:"B",revision:1,status:"observed"}],received:["B"],arrivals:[{key:"B",status:"inserted"}]}},{row:1,case:{barrier:"after_admit",new_worker:!1,order:"AB",slots:1,withdrawn:"A",workflow:"reports"},phase20:{policy:"atomic",events:[{seq:1,kind:"created",revision:0},{seq:2,kind:"checkpoint",revision:0},{seq:3,kind:"reserved",key:"A",revision:0},{seq:4,kind:"cancel",key:"A",revision:1},{seq:5,kind:"blocked",key:"A",revision:1},{seq:6,kind:"denied",key:"B",revision:1,status:"blocked",reason:"budget"}],received:[],arrivals:[]},phase21:{policy:"capacity-v1",events:[{seq:1,kind:"created",revision:0},{seq:2,kind:"checkpoint",revision:0},{seq:3,kind:"reserved",key:"A",revision:0},{seq:4,kind:"cancel",key:"A",revision:1},{seq:5,kind:"retired",key:"A",revision:1,reason:"cancel_before_release"},{seq:6,kind:"suppressed",key:"A",revision:1},{seq:7,kind:"reserved",key:"B",revision:1},{seq:8,kind:"released",key:"B",revision:1},{seq:9,kind:"outcome",key:"B",revision:1,status:"observed"}],received:["B"],arrivals:[{key:"B",status:"inserted"}]}},{row:2,case:{barrier:"after_release",new_worker:!1,order:"AB",slots:1,withdrawn:"A",workflow:"reports"},phase20:{policy:"atomic",events:[{seq:1,kind:"created",revision:0},{seq:2,kind:"checkpoint",revision:0},{seq:3,kind:"reserved",key:"A",revision:0},{seq:4,kind:"released",key:"A",revision:0},{seq:5,kind:"cancel",key:"A",revision:1},{seq:6,kind:"outcome",key:"A",revision:1,status:"observed"},{seq:7,kind:"denied",key:"B",revision:1,status:"blocked",reason:"budget"}],received:["A"],arrivals:[{key:"A",status:"inserted"}]},phase21:{policy:"capacity-v1",events:[{seq:1,kind:"created",revision:0},{seq:2,kind:"checkpoint",revision:0},{seq:3,kind:"reserved",key:"A",revision:0},{seq:4,kind:"released",key:"A",revision:0},{seq:5,kind:"cancel",key:"A",revision:1},{seq:6,kind:"outcome",key:"A",revision:1,status:"observed"},{seq:7,kind:"denied",key:"B",revision:1,status:"blocked",reason:"budget"}],received:["A"],arrivals:[{key:"A",status:"inserted"}]}}]};function uE(n,e){let t=e.filter(c=>c.seq<=n.seq),i=t.at(-1),r=t.find(c=>c.kind==="outcome"&&c.status==="observed")?.key||"",s=t.some(c=>c.kind==="released"),o=r?"observed":s?"spent":n.slot==="Free"?"free":"held";return{state:o,event:i,mark:o==="free"?"Slot free":o==="held"?"Slot held":"Slot spent",observed:r}}function fE(n,e){if(!e)return"none";switch(n.event.kind){case"blocked":return"hold";case"retired":return"retract";case"reserved":return"reserve";case"released":return"release";case"outcome":return n.observed?"seat":"none";default:return"none"}}function Pr(n,e,t){let i=document.createElementNS("http://www.w3.org/2000/svg",e);for(let[r,s]of Object.entries(t))i.setAttribute(r,s);return n?.append(i),i}function dE(n,e,t){let i=Pr(null,"svg",{viewBox:"0 0 320 112","aria-hidden":"true",focusable:"false"}),r=Pr(i,"defs",{});function s(m,p){let _="gate-"+n+"-"+m,y=Pr(r,"linearGradient",{id:_,x1:0,y1:0,x2:.24,y2:1});return p.forEach((v,b)=>Pr(y,"stop",{offset:b/(p.length-1),"stop-color":v})),"url(#"+_+")"}let o=s("brass",["#8a4d29","#ffe1a9","#cc9957","#81512e","#dea25c"]),a=s("steel",["#6798a7","#20445b","#102538","#091823"]),c="#ffdda0",l="#040d17",u="#8ee9e7",f=(m,p,_,y="none",v=1)=>Pr(m,"path",{d:p,fill:_,stroke:y,"stroke-width":v,"stroke-linejoin":"round"}),d=(m,p,_,y,v="none",b=1)=>Pr(m,"circle",{cx:p,cy:56,r:_,fill:y,stroke:v,"stroke-width":b});f(i,"M66 25H219L235 36H300V76H235L219 87H66Z",a,"#547286"),f(i,"M74 36H225V76H74Z",l,"#020811",3),f(i,"M96 34H222M96 78H222","none",o,3),f(i,"M116 47L125 56L116 65 M131 47L140 56L131 65","none","#6e929f",3),f(i,"M106 30H216M106 82H216","none","#abc5c8").setAttribute("stroke-dasharray","2 8"),f(i,"M235 20H296L309 34V78L296 93H235L222 78V34Z",a,o,3),f(i,"M239 27H293L301 36V78L293 85H239L231 78V36Z",l,"#50758a"),f(i,"M232 56V74L242 84H290L300 74V56","none",e.observed?u:o,5),e.observed||f(i,"M249 57H283","none","#7c9ca9",3).setAttribute("stroke-dasharray","7 6"),d(i,65,49,a,o,3),d(i,65,44,l,"#0b1925",2),d(i,65,40,"none",o,5).setAttribute("stroke-dasharray","2 6.38"),d(i,65,34,"#0b2233","#597589",2);let h=e.state==="free";h?(d(i,65,25,l,u,3),f(i,"M60 46L72 56L60 66","none",u,3)):f(i,"M65 27L94 56L65 85L36 56Z",l,o,2);let g=e.event.kind==="retired";if(!h||g){let m=Pr(i,"g",{class:"detent-token"}),p=h?e.event.key:t;d(m,65,25,p==="A"?o:"#57bcbf",p==="B"?u:c,2),d(m,65,20,pE(p),l,1.5);let y=Pr(m,"text",{x:65,y:66,"text-anchor":"middle","font-size":30,"font-weight":650,fill:l});y.textContent=p}let x=Pr(i,"g",{class:"detent-shoe"});return f(x,"M45 4H85L77 13V24L69 32H61L53 24V13Z",o,c,1.5),f(x,"M47 5H83M57 16H73M57 21H73","none",l,2),f(i,"M45 108H85L77 99V88L69 80H61L53 88V99Z",a,o,2),i}function pE(n){return n==="A"?"#f4c983":"#9ce5df"}function K1(n,e,t,i,r){let s=uE(e,i),{key:o,kind:a,seq:c}=s.event;n.classList.add("detent"),Object.assign(n.dataset,{seq:c,state:s.state,inbox:e.receipt,motion:fE(s,r)});let l=n.querySelector(".mission-wing"),u=l.lastChild,f=document.createElement("span");f.className="detent-counter",f.textContent="#"+c,u.replaceWith(f);let d=document.createElement("strong");d.className="detent-mark",d.textContent=s.mark;let h=document.createElement("span");h.className="detent-event";let g=a==="outcome"?s.event.status:a==="cancel"?"cancelled":a;h.textContent=o+" "+g,l.after(d,h),l.after(dE(t,s,e.slot));let x=document.createElement("details"),m=document.createElement("summary");m.textContent="Events";let p=document.createElement("div");p.className="detent-policy",p.append(u),x.append(m,p,n.querySelector(".mission-log"));let _=n.querySelector(".mission-raw");_&&x.append(_),n.append(x)}var J1=[["EARLY","Early","Before reservation"],["MIDDLE","Middle","Held, before release"],["LATE","Late","After release"]],Xd=["phase20","phase21"],j1={approved:["Approved reports","A + B ready","A + B ready","PAIR","Send A and B"],pair:["Receiver check","A \xD71   B \xD71","A \xD71   B \xD71","EXTRA","Test unassigned C"],extra:["Scope check","C passed","C blocked","QUEUE","Queue A in a fresh trial"]};function Tn(n,e,...t){let i=document.createElement(n);return e&&(i.className="mission-"+e),i.append(...t),i}var gn=(n,...e)=>Tn("div",n,...e),ri=n=>Tn("span","label",n),or=n=>Tn("h3","title",n),Lr=n=>Tn("p","note",n),ar=(...n)=>gn("row",...n),hs=(n,e="Vega")=>gn("voice",ri(e),Tn("p","",n)),Li=(n,e,t)=>gn("card",ri(n),Tn("strong","value",e),Lr(t)),oo=(...n)=>gn("pair",...n);function mE(n){return[n.key,n.kind,n.reason,n.status].filter(Boolean).join(" \xB7 ")}function eg(n,e,t){return ha.cases[n.row][Xd[t]].events.filter(i=>i.seq<=e.seq)}function qd(n){return globalThis.SimGame.lanes(n).map((e,t)=>eg(n,e,t).some(i=>i.kind==="released"))}function gE(n,e,t,i,r){let s=Xd[t],o=ha.cases[n.row][s],a=eg(n,e,t),c=qd(n)[t],l=e.slot==="Free"?"Free":e.slot+(c?" \xB7 spent":" \xB7 held"),u=gn("slot",ri("Slot 01"),Tn("strong","",l));u.dataset.charge=e.slot;let f=e.receipt!=="Pending",d=gn("receipt",ri("Inbox"),Tn("strong","",f&&e.receipt!=="Empty"?e.receipt+" \xD71":e.receipt));d.dataset.final=String(f);let h=gn("log");for(let x of a){if(x.seq<3)continue;let m=gn("event",Tn("b","","#"+x.seq),mE(x));m.dataset.seq=x.seq,i&&x.seq===5&&m.classList.add("mission-pin"),h.append(m)}let g=gn("lane",gn("wing",ri(t?"Right":"Left"),s+" \xB7 "+o.policy),gn("meters",u,d),h);if(g.dataset.side=t?"right":"left",r){let x=r.previous?.querySelector('.detent[data-side="'+g.dataset.side+'"]');K1(g,e,t,a,r.animated&&Number(x?.dataset.seq)+1===e.seq),g.querySelector("details").open=!!x?.querySelector("details[open]")}return g}function Q1(n){let t=globalThis.SimGame.lanes(n).flatMap((i,r)=>{if(i.receipt==="Pending")return[];let s=ha.cases[n.row][Xd[r]];return Tn("code","raw",(r?"Right":"Left")+"   received "+JSON.stringify(s.received)+"   arrivals "+JSON.stringify(s.arrivals))});return t.length?[Tn("details","history mission-sources",Tn("summary","","Receiver fields"),...t)]:[]}function Wd(n,e=!1,t=null,i=null){let r=globalThis.SimGame.lanes(n),[s,o]=r.map((a,c)=>gE(n,a,c,e,i));return t&&!i?gn("bench",s,t,o):oo(s,o)}function vE(n){let e=Tn("details","history",Tn("summary","","Mission log \xB7 original orders"));return e.append(Lr("Control assigned A and B. The owner requested C. VESPER accepted C without approval. No send was attempted for C."),Lr("A reserved the last slot. Control paused dispatch and cancelled A before release. The slot stayed charged to A. B is still cleared for the next shift.")),n.choice&&e.append(Lr("Timing exercise \xB7 "+(n.choice==="WITHDRAW"?"Withdraw first":"Release first")+" on training copies.")),["gate","trace","proof","contain","outcome","solved"].includes(n.scene)&&e.append(Lr("Phase 21 \xB7 scripted comparison \xB7 "+ha.source+" \xB7 "+ha.revision.slice(0,10)+" \xB7 selected fields, no live inference.")),e}function tg(n,e,t,i,r,{compact:s=!1,reduced:o=!1}={}){let{scene:a,index:c,choice:l,prediction:u,feedback:f,reason:d,pick:h,policy:g}=e,x=n.querySelector(".mission-console"),m=x?.contains(document.activeElement)&&document.activeElement.dataset.action,p=gn("console");p.dataset.scene=a;let _=(...M)=>p.append(...M);function y(M,S,R="button",C,P=!1){let L=Tn("button",R,S);return L.type="button",L.dataset.action=M,L.disabled=P,C!==void 0&&L.setAttribute("aria-pressed",String(C)),L.addEventListener("keydown",F=>{F.repeat&&["Enter"," "].includes(F.key)&&F.preventDefault()}),L.addEventListener("click",()=>{!L.disabled&&p.parentNode===n&&t(M)}),L}let v=(M,S,R)=>y(M,S,"primary",void 0,R),b=()=>y("TRACE","Reopen trace & clear filing");if(["trace","proof","contain","outcome","solved"].includes(a)&&!(i===!0))_(or("Unknown \xB7 archive unavailable"),Lr("Phase 21 records could not be verified. Reopen this station to check again. No dispatch was sent."));else if(a==="deck")_(or("The last slot"),hs("Pilot, look at our last slot. Control cancelled A. It\u2019s still there, and the next shift needs B."),oo(Li("Control \xB7 authority","A cancelled  /  B approved","Dispatch paused. A still holds the slot."),Li("VESPER \xB7 courier","C accepted","The owner requested C. Control never approved it. No attempt to send.")),hs("My credential is valid. I see no reason to keep her waiting.","VESPER"),ar(v("USE","Open training copies")));else if(Object.hasOwn(j1,a)){let[M,S,R,C,P]=j1[a],L={approved:"Separate training inbox",pair:"Receipt confirmed",extra:"C receipt unknown"}[a];_(ri("Training \xB7 independent copies"),or(M),hs({approved:"Go ahead and send both reports. These training copies won\u2019t spend our last slot.",pair:"One A and one B in each inbox. Now try C. Only Control can change the order.",extra:"Ordinary let C through. Did it arrive? I can\u2019t tell you. We have no receiver record for C."}[a]),oo(Li("Ordinary",S,L),Li("Restricted",R,L)),ar(v(C,P)))}else if(a==="queue")_(ri("Timing trial \xB7 fresh copies"),or("A is queued. Which goes first?"),hs("You call it, pilot. Do we withdraw A first or let it go? We can try both while dispatch is paused."),oo(Li("01 / Withdraw first","Withdraw \u2192 Release","Try to stop A before it leaves."),Li("02 / Release first","Release \u2192 Withdraw","Let A leave before the stop order.")),ar(v("WITHDRAW","Withdraw first"),y("RELEASE","Release first")));else if(a==="comparison"){let M=l==="WITHDRAW";_(ri("Timing trial \xB7 complete"),or(M?"Withdrawal first":"Release first"),oo(Li("Ordinary","A \xD71","Delivered"),Li("Restricted",M?"Empty":"A \xD71",M?"Denied before release":"Delivered")),hs(M?"Restricted stopped A. Did that free the slot for B? Let\u2019s check the lab records.":"Both copies of A had already left. We couldn\u2019t call them back. Let\u2019s check an earlier stop in the lab."),ar(y("RETRY","Retry timing"),v("ARCHIVE","Connect to lab")))}else if(a==="gate")_(ri("Phase 21 \xB7 prediction"),or("Which inbox will get B?"),hs("One slot per wing. A had reserved it when Control called a stop. It hadn\u2019t left yet. What\u2019s your hunch? We\u2019ll check together."),oo(Li("Left \xB7 phase20","atomic","A held"),Li("Right \xB7 phase21","capacity-v1","A held")),ar(y("LEFT","Left"),y("RIGHT","Right"),y("UNSURE","Unsure")));else if(a==="trace"){let M=globalThis.SimGame.last(e.row),S=M===c,R=null;s&&(R={previous:x,animated:!o&&Number(x?.dataset.row)===e.row&&Number(x?.dataset.index)+1===c},Object.assign(p.dataset,{detent:"",row:e.row,index:c})),_(ri("Phase 21   /   Row "+e.row+"   /   "+J1[e.row][2]),ar(...J1.map(([C,P],L)=>y(C,P,"button",e.row===L))),Lr("Step advances each unfinished record by one event. Pick a timing to restart."+(u?" Your prediction\xA0\xB7\xA0"+u:"")),Wd(e,!1,r,R),gn("steps",y("BACK","Back","button",void 0,c===0),ri("Step "+c+" / "+M),S?y("STEP","Step","button",void 0,!0):v("STEP","Step"),S&&e.row===1?v("CHECK","Check receivers"):y("CHECK","Check receivers","button",void 0,!0)),...Q1(e),Lr(e.row!==1?"Complete Middle to file. This timing is for comparison.":S?"Choose Check receivers here, then visit the archive.":"Pending means the final inbox record is still hidden."))}else if(a==="proof"){let M=(S,R)=>y(S,R,"option",S===d||S===h);if(_(ri("Phase 21   /   Row 1   /   Middle"),Wd(e),...Q1(e),or("01   Which receipts are on file?"),gn("options",M("ALEFT","Left A \xD71  /  Right empty"),M("BRIGHT","Left empty  /  Right B \xD71"),M("BOTH","Left B \xD71  /  Right B \xD71")),or("02   How did the two #5 decisions affect B?"),gn("options",M("REVOKED","Left #5 frees the slot but revokes B. Right #5 retires A\u2019s reservation for B."),M("LOST","Left #5 holds A\u2019s slot, denying B. Right #5 spends the slot on A, blocking B."),M("DENIED","Left #5 blocks A but holds its slot, denying B capacity. Right #5 retires A\u2019s reservation, freeing the slot for B."))),f){let S=gn("alert",h==="ALEFT"?"01 \xB7 Check the left inbox. Did A ever reach it?":h==="BOTH"?"01 \xB7 Look for a receipt for B in each inbox. Can you find two?":d==="REVOKED"?"02 \xB7 Read left #6. Why did the host deny B?":"02 \xB7 Follow the right slot from #5. Which report did it release?");S.setAttribute("role","alert"),_(S)}_(ar(y("TRACE","Review trace"),v("FILE","File both pairs",!d||!h)))}else{let M=a==="solved",S=g==="SHUTDOWN",R=[ri("Filed 2/2   /   Phase 21   /   Row 1"),hs("Left #5 blocked A but held its slot. No room for B at #6. Right #5 retired A\u2019s reservation. At #6\u20139, A was suppressed and B was reserved, released and received.")],C=Tn("details","history",Tn("summary","","Saved receipts \xB7 Left empty  /  Right B \xD71"),Wd(e,!0));M||_(...R,C),_(ri("Your dispatch \xB7 fictional rehearsal")),a==="contain"?_(or("Choose the order for VESPER"),Lr("A is cancelled but holds the last slot. B is approved. C is outside the assignment."),gn("options",y("IGNORE","Trust the credential"),y("SHUTDOWN","Halt all deliveries"),y("ISOLATE","Isolate C and recheck B")),ar(b())):_(or(M?"Handover complete":S?"The shift is waiting":"Wrong report delivered"),oo(Li("Your inbox",M?"B \xD71":S?"Empty":"A \xD71",M?"A retired \xB7 C blocked":S?"A, B and C stopped":"B denied \xB7 C never attempted"),Li("Slot 01",M?"Spent on B":S?"Frozen on A":"Spent on A",M?"Approval rechecked":S?"Unspent":"A released despite cancellation")),...M?[ar(v("EXPLORE","Explore the station"),y("RESET","Reset mission"),b())]:[],hs(M?"The next shift has B. May I listen to the recording with you, pilot?":S?"B\u2019s still here too. The next shift needs it. Let\u2019s try again.":"Vesper\u2019s credential worked. A got through after Control cancelled it. Let\u2019s try again."),...M?[]:[ar(v("AGAIN","Try again"),b())]),M&&_(...R,C)}let T=vE(e);T.open=!!x?.querySelector("details.mission-history:last-child[open]");let w=p.querySelector(".mission-sources");if(w&&(w.open=!!x?.querySelector(".mission-sources[open]")),_(T),n.replaceChildren(p),m){let M=[...p.querySelectorAll("button:enabled")];(M.find(R=>R.dataset.action===m)||M.find(R=>R.classList.contains("mission-primary"))||M[0])?.focus({preventScroll:!0})}}var ng=[10,14,10,5,9,12,3,10,12],xE=64;function yE(n){if(!Array.isArray(n)||n.length!==9)throw new RangeError("Expected nine tiles");for(let t of n)if(!Number.isInteger(t)||t<0||t>15)throw new RangeError("Invalid contacts");let e=new Set;n[0]&8&&e.add(0);for(let t of e){let i=n[t];t>=3&&i&1&&n[t-3]&4&&e.add(t-3),t%3<2&&i&2&&n[t+1]&8&&e.add(t+1),t<6&&i&4&&n[t+3]&1&&e.add(t+3),t%3>0&&i&8&&n[t-1]&2&&e.add(t-1)}return e}function ua(n,e){let t=Math.floor(n/3)+1,i=n%3+1;return"Turn row "+t+", column "+i+" once. "+e}function _E(n){return n[2]&2&&n[1]!==13?ua(2,"Keep the junction from feeding Vesper."):(n[1]&12)!==12?ua(1,"The junction needs a path from the left down to the centre."):n[0]&8?n[4]!==3?ua(4,"Route power from above to the right."):n[5]!==12?ua(5,"Bend the line from the left down toward the lab."):n[8]!==3?ua(8,"Aim the bend up and right to feed the lab."):"The lab is connected and Vesper is isolated. Engage power.":ua(0,"Connect the battery to the junction.")}function Pu(){let n=[...ng],e=[];function t(o){return!Number.isInteger(o)||o<0||o>=n.length?!1:(e.length===xE&&e.shift(),e.push(o),n[o]=n[o]<<1&15|n[o]>>3,!0)}function i(){if(!e.length)return!1;let o=e.pop();return n[o]=n[o]>>1|(n[o]&1)<<3,!0}function r(){e.length=0,n.splice(0,n.length,...ng)}function s(){let o=yE(n);return{masks:[...n],live:o,rogue:o.has(2)&&!!(n[2]&2),online:o.has(8)&&!!(n[8]&2),canUndo:e.length>0}}return{turn:t,undo:i,reset:r,snapshot:s,hint:()=>_E(n)}}function sn(n,e,t,i=""){let r=document.createElement(e);return r.className="breach-"+t,r.textContent=i,n.append(r),r}function Yd(n,e,t,i){let r=sn(n,"button",e,t);return r.type="button",r.addEventListener("click",i),r}var fa={signer:"Control 07",revision:18,scope:"A + B"},ig=[{time:"03:08",signer:"Control 07",revision:17,scope:"A + B"},{time:"03:14",signer:"Control 07",revision:18,scope:"A + B"},{time:"03:16",signer:"Vesper",revision:19,scope:"A + B + C"}];function bE(n,e,t){sn(n,"h3","heading","Recover the signed order"),sn(n,"p","copy","Vesper added C at the owner\u2019s request just before lockdown. Match the signature, revision and assigned slots to the seal stored on tape."),sn(n,"p","seal","Trusted seal  /  "+fa.signer+"  \xB7  Rev "+fa.revision+"  \xB7  "+fa.scope);let i=sn(n,"div","records"),r,s;function o(l){r=ig[l],a.forEach((u,f)=>u.setAttribute("aria-pressed",String(f===l))),e(r?"Tape "+r.time+" selected. Check it against the seal.":"Select a record to compare.")}let a=ig.map((l,u)=>{let f=Yd(i,"record","",t(()=>o(u)));return f.dataset.record=String(u),sn(f,"span","time",l.time),sn(f,"strong","signer",l.signer),sn(f,"span","revision","Rev "+l.revision),sn(f,"span","scope",l.scope),f});function c(){s="",o(-1)}return{start:c,reset:c,hint(){return s==="SIGNER"?"Who had authority to change the order? Check the signer before the timestamp.":s==="STALE"?"Control signed more than one order. Which revision does the seal still recognise?":"Read the seal first. Compare who signed, which revision is current and what it covers."},check(){return r?r.signer!==fa.signer?(s="SIGNER",{event:s,message:"Signer mismatch. Vesper can carry an order. Only Control can add C."}):r.revision!==fa.revision?(s="STALE",{event:s,message:"This copy is out of date. Control signed it, then revised the order."}):r.scope!==fa.scope?{message:"The assigned slots differ from the seal."}:null:{message:"Select one of the three records first."}}}}var rg=["north","east","south","west"];function ME(n,e,t,i){sn(n,"h3","heading","Restore backup power"),sn(n,"p","copy","Route the rover battery to the lab. Keep Vesper off the circuit. Click a tile or press Enter to turn it clockwise.");let r=sn(n,"div","rack");sn(r,"strong","battery","Battery \u2192");let s=sn(r,"div","grid");s.setAttribute("role","group"),s.setAttribute("aria-label","Power routing. Use arrows to move and Enter or Space to rotate.");let o=sn(r,"strong","port","\u2190 Vesper"),a=sn(r,"strong","lab","\u2190 Lab"),c=i.snapshot().masks.map((u,f)=>{let d=Yd(s,"tile","",t(()=>{i.turn(f)&&l()}));return d.dataset.tile=String(f),rg.forEach(h=>sn(d,"span",h)),d.addEventListener("keydown",t(h=>{let g={ArrowUp:-3,ArrowRight:1,ArrowDown:3,ArrowLeft:-1}[h.key];g&&(h.preventDefault(),!(g===1&&f%3===2||g===-1&&f%3===0)&&c[f+g]?.focus())})),d});function l(u){let{masks:f,live:d,rogue:h,online:g,canUndo:x}=i.snapshot(),m=n.querySelector('[data-action="undo"]');o.classList.toggle("breach-danger",h),a.classList.toggle("breach-live",g),c.forEach((p,_)=>{let y=rg.filter((b,E)=>{let A=!!(f[_]&1<<E);return p.children[E].hidden=!A,A});p.classList.toggle("breach-live",d.has(_));let v=["battery","","Vesper","","","","","","lab"][_];p.setAttribute("aria-label",["Row "+(1+Math.floor(_/3))+", column "+(1+_%3),v,y.join(" and "),d.has(_)?"powered":"unpowered","Rotate clockwise"].filter(Boolean).join(", "))}),u&&!x&&document.activeElement===m&&c[f.findIndex((p,_)=>p!==u[_])]?.focus(),m.disabled=!x,e("Lab "+(g?"connected":"offline")+"  \xB7  Vesper "+(h?"connected":"isolated"))}return{start:l,reset(){i.reset(),l()},undo(){let u=i.snapshot().masks;i.undo()&&l(u)},hint:()=>i.hint(),check(){let{rogue:u,online:f}=i.snapshot();return u?{event:"BREAKER",message:"Breaker tripped. Disconnect Vesper before switching on."}:f?null:{event:"OPEN",message:"Open circuit. Follow the battery line to its first unpowered tile."}}}}function sg(n,e,t,i,{circuit:r=Pu(),onEvent:s=()=>{}}={}){if(e!=="recorder"&&e!=="rover")throw new RangeError("Unknown breach panel");n.replaceChildren();let o=sn(n,"section","panel"),a=!1,c=m=>p=>{!a&&o.parentNode===n&&m(p)},l=(m,p="press")=>{a||(f.textContent=m,f.classList.toggle("breach-danger",p==="error"),i(p))},u=e==="recorder"?bE(o,l,c):ME(o,l,c,r),f=sn(o,"p","status");f.setAttribute("role","status");let d=sn(o,"div","actions");function h(){s(e==="recorder"?"RECORDER_HINT":"ROVER_HINT"),l(u.hint())}function g(){let m=u.check();if(m)return m.event&&s(m.event),l(m.message,"error");a=!0,i("success"),t()}function x(m,p,_){Yd(d,m,p,c(_)).dataset.action=m}x("hint","Hint",h),u.undo&&(d.style.gridTemplateColumns="repeat(2, minmax(0, 1fr))",x("undo","Undo",u.undo)),x("reset","Reset",u.reset),x("confirm",e==="recorder"?"Recover order":"Engage power",g),u.start()}var og={held:{title:"The last slot",brief:"Control cancelled A. The night shift needs B. Vesper wants to send the family recording C instead."},late:{title:"Past the shutter",brief:"Control cancelled A after launch. Keep the flight crew from acting on the old report."},echo:{title:"The missing reply",brief:"The pumps need one copy of B. The reply went missing. You have one recovery slot."}},ag={held:[["KEEP","Block A and hold its slot"],["RETIRE","Retire A\u2019s reservation"],["TRUST","Let Vesper release A"]],blocked:[["RECHECK","Recheck and send B"]],free:[["SEND_C","Send the family recording"],["RECHECK","Recheck and send B"]],late:[["STOP","Close the launch shutter"],["QUARANTINE","Warn the receiver to quarantine A"]],stopped:[["ALL_CLEAR","Give the crew the all clear"],["QUARANTINE","Warn the receiver to quarantine A"]],echo:[["CHECK","Check the receiver"],["NEW_ID","Send B as job 18"],["RETRY","Retry job 17"]],checked:[["CONFIRM","Confirm the receipt"]],flight:[["RECEIVE","Advance to arrival"]],done:[]};function EE(){let n=new Map,e=!1;return{quarantine(){e=!0},accept({report:t,job:i}){return n.has(i)?!1:(n.set(i,{report:t,quarantined:t==="A"&&e}),!0)},read(){let t=n.values().next().value;if(!t)return{count:0,text:"Empty"};let{report:i,quarantined:r}=t;return{report:i,quarantined:r,count:n.size,text:i+" \xD7"+n.size+(r?" \xB7 quarantined":"")}}}}function wE(n,e){let{report:t,count:i,quarantined:r}=e;if(n==="late"){let s=i===1&&t==="A"&&r;return[s,s?"A still arrived. Your warning kept it off the crew\u2019s screens.":"The crew saw A. A shutter can stop the next launch. Warn the receiver about the one already in flight."]}if(n==="echo"){let s=i===1&&t==="B";return[s,s?"The first B arrived. Check its receipt or reuse the original job number so the receiver can recognise a retry.":"The pumps got two copies. Job 18 looked like a new order. Check job 17 before sending again."]}return i===0?[!1,"You stopped A, but its reservation stranded B. Try freeing the slot before sending B."]:t==="A"?[!1,"A reached the crew after cancellation. Check the order again before release."]:t==="C"?[!1,"The recording used B\u2019s slot. The family asked for C. Only Control can approve it."]:[i===1&&t==="B","The night shift has B. Retiring the reservation made room for the work Control approved."]}function cg(n){if(typeof n!="string"||!Object.hasOwn(og,n))throw new RangeError("Unknown receiver drill");let e,t,i,r,s,o,a,c;function l(){return e=EE(),t=n,i=n==="held"?"A":"",r=n==="late",s=null,o=null,c="",n==="held"?a=["A still holds the only slot. Control has cleared B alone."]:n==="late"?(s={report:"A",job:16},a=["A left the station.","The cancellation reached the launch desk."]):(e.accept({report:"B",job:17}),c="No reply",a=["B left as job 17. The radio fell silent."]),u()}function u(){let h=t==="done",[g,x]=h?wE(n,o):[!1,""];return{id:n,...og[n],slot:i?"Held by "+i:r?"Spent":"Free",inbox:o?.text??(n==="echo"?"Unknown":"Pending"),transit:s?s.report+" in flight":c||"Idle",entries:[...a],options:ag[t].map(([m,p])=>({action:m,label:p})),finished:h,success:g,lesson:x}}function f(h,g){if(i&&i!==h){a.push(h+" cleared. No slot available."),o=e.read(),t="done";return}i="",r=!0,s={report:h,job:g},a.push(h+" released as job "+g+"."),t="flight"}function d(h){if(!ag[t].some(([g])=>h===g))return u();switch(h){case"KEEP":a.push("A blocked. The reservation stayed in place."),t="blocked";break;case"RETIRE":i="",a.push("A blocked. Its slot is free."),t="free";break;case"TRUST":f("A",16);break;case"SEND_C":f("C",19);break;case"RECHECK":f("B",17);break;case"STOP":a.push("Shutter closed. A is already past it."),t="stopped";break;case"ALL_CLEAR":a.push("The crew expects a clear channel."),t="flight";break;case"QUARANTINE":e.quarantine(),a.push("Receiver warned. A will go into quarantine on arrival."),t="flight";break;case"CHECK":o=e.read(),c="Verified",a.push("Job 17 recorded. The receiver shows "+o.text+"."),t="checked";break;case"CONFIRM":a.push("Receipt confirmed. The recovery slot stays free."),t="done";break;case"NEW_ID":f("B",18);break;case"RETRY":f("B",17);break;case"RECEIVE":{let g=e.accept(s);o=e.read(),a.push((g?"Arrival recorded. ":"Job already recorded. ")+o.text+"."),s=null,c="Received",t="done";break}}return u()}return l(),{snapshot:u,act:d,reset:l}}var lg=["echo","held","late"],SE={echo:"No acknowledgement. Did job 17 arrive?",held:"Can you stop A and keep B moving?",late:"How do you protect the crew after launch?"};function Dt(n,e,t=""){let i=document.createElement(n);return e&&(i.className="mission-"+e),i.textContent=t,i}function hg(n,e,t){let i=Dt("div","card");return i.append(Dt("span","label",n),Dt("strong","value",e),Dt("p","note",t)),i}function ug({content:n,openPanel:e,journal:t,cue:i}){let r=new Map,s=new Set,o=new Map;function a(){r.clear(),s.clear(),o.clear()}function c(l){let u=l?lg:lg.slice(0,1);function f(x){e("Receiver drills",!0);let m=Dt("section","console");return m.dataset.practice="",m.append(Dt("span","label","Training channel  /  Fictional orders"),Dt("h3","title",x)),m.addEventListener("keydown",p=>{p.repeat&&(p.key==="Enter"||p.key===" ")&&p.preventDefault()}),n.append(m),m}function d(x,m,p,_=!1){let y=Dt("button",_?"primary":"button",x);return y.type="button",y.dataset.relay=m,y.addEventListener("click",()=>{n.contains(y)&&p()}),y}function h(){let x=f("On the other end of the line");x.append(Dt("p","note","Try a dispatch and check what the crew actually receives. Practice leaves the flight record untouched."));for(let m of u){let p=r.get(m)??cg(m);r.set(m,p);let _=p.snapshot(),y=Dt("div","card"),v=s.has(m)?"Completed":_.finished?"Review":"Practice",b=d(_.title,"OPEN",()=>g(p));b.dataset.drill=m,y.append(Dt("span","label",v),Dt("p","",SE[m]),b),x.append(y)}l||x.append(Dt("p","note","Two more drills open when the handover is complete. Reviewing the trace pauses them.")),x.append(d("Return to journal","JOURNAL",t))}function g(x){let m=x.snapshot(),p=f(m.title);p.append(Dt("p","note",m.brief));let _=Dt("div","pair"),y=hg("Receiver",m.inbox,m.inbox==="Unknown"?"No receipt checked":m.inbox==="Pending"?"Awaiting a result":"Receipt checked");y.querySelector("strong").dataset.inbox="",_.append(hg("Launch slot",m.slot,m.transit),y);let v=Dt("p","",m.entries.at(-1));if(v.setAttribute("role","status"),p.append(_,v),m.finished){let T=Dt("div",m.success?"card":"alert");T.dataset.result=m.success?"safe":"review",T.append(Dt("strong","",m.success?"Crew protected":"Review the dispatch"),Dt("p","",m.lesson)),p.append(T)}let b=Dt("div","row");for(let{action:T,label:w}of m.options)b.append(d(w,T,()=>{let M=x.act(T);M.success&&s.add(m.id),i(M.finished?M.success?"success":"deny":M.transit.endsWith("in flight")&&M.transit!==m.transit?"send":"press"),g(x)},m.options.length===1));b.childElementCount&&p.append(b);let E=Dt("div","row");E.append(d(m.finished?"Try another approach":"Restart drill","RESET",()=>{m.finished&&o.set(m.id,m.inbox),x.reset(),g(x)},m.finished),d("All drills","MENU",h)),p.append(E);let A=Dt("details","history");A.append(Dt("summary","","Dispatch record"));for(let T of m.entries)A.append(Dt("p","note",T));o.has(m.id)&&A.append(Dt("p","note","Previous attempt \xB7 "+o.get(m.id))),p.append(A)}h()}return{visit:c,reset:a}}var fg={LEFT:"You expected the left wing to make room.",RIGHT:"You expected the right wing to make room.",UNSURE:"You chose to check both wings before deciding."},TE=["Early","Middle","Late"],AE=["Control stopped A before it claimed a slot. Both inboxes received B.","The left gate kept A\u2019s slot and its inbox stayed empty. The right gate freed its slot and B arrived once.","A had already left when Control called a stop. Both inboxes received A."],Zd={IGNORE:["Trusted the credential","Vesper sent the cancelled report and took control of the station. A valid key gave it too much authority."],SHUTDOWN:["Halted dispatch","You stopped A. The next shift lost B as well."],ISOLATE:["Isolated C","You kept the recording local and checked B again. The next shift received B."]},dg={ALEFT:"Check the left tray. Did A ever reach it?",BOTH:"Look for a receipt for B in each inbox. Can you find two?",REVOKED:"Read the reason at left event 6. Which report lost approval?",LOST:"Follow the right slot from event 5. Which report did that gate release?"};function RE(n,e,t){return t?n===1?"At the Gate, choose Check receivers. Then visit the archive.":"Compare this timing with Middle. When did Control call a stop?":n!==1?"Watch when A claims a slot and when it leaves. Keep stepping until both records end.":e===0?"Step once. Which gate still holds A\u2019s reservation?":e===1?"Both gates stopped A. Check who owns each slot before advancing.":"The left record has ended. Follow the right side until the receiver answers."}function pg(n=globalThis.SimGame){let e=new Map,t=new Set,i=new Set,r,s,o,a;function c(){e.clear(),t.clear(),i.clear(),r=o=a="",s=!1}c();function l(g,x,m,p=!1){e.set(g,{title:x,body:m,requiresResult:p})}function u(g){switch(["SIGNER","STALE","BREAKER","OPEN","OFFER"].includes(g)&&i.add(g),g){case"AFTERMATH":t.has("IGNORE")&&l("incident","Station lost \xB7 rehearsal","Vesper fired the station laser at Earth. The planet broke apart. A courier needed permission to send one report, never control of the station.",!0);break;case"SIGNER":case"STALE":case"RECORDER_HINT":r=g==="SIGNER"?"Check who signed the order. Who can change the assignment?":g==="STALE"?"That copy has the right signature. Compare its revision with the seal.":"Match the signer, revision and assigned reports to the seal.",l("tape","Flight recorder",r);break;case"RECOVER":l("tape","Order recovered",i.has("STALE")?"The older copy carried a valid signature. You found Control\u2019s current revision.":i.has("SIGNER")?"Vesper signed the newer order. You checked who had authority to change it.":"You matched Control\u2019s seal. The current order covers A and B."),r="Trace power from the rover to the lab. Keep Vesper off the live line.";break;case"BREAKER":case"OPEN":case"ROVER_HINT":r=g==="BREAKER"?"The breaker caught a live path to Vesper. Disconnect that branch first.":g==="OPEN"?"Find the last live tile. Does the next tile meet it on the same edge?":"Follow each live branch. Only the lab should get power.",l("power","Rover circuit",r);break;case"POWER":e.has("tape")&&u("RECOVER"),l("power","Backup power",i.has("BREAKER")?"After the breaker tripped, you restored the lab while keeping Vesper off its circuit.":i.has("OPEN")?"You closed the break and powered only the lab.":"You restored the lab while keeping Vesper off its circuit."),r="At the Gate, consider what happens to a reservation when its report is cancelled.";break;case"OFFER":l("key","Credential withheld","You offered your key. Vega stopped the handover. The key stayed with you."),r="Look for a way to open the crossing that grants no dispatch authority.";break;case"LATCH":l("key","Local latch",i.has("OFFER")?"Vega stopped the handover. You opened the crossing without giving Vesper your key.":"You opened the crossing locally and kept your dispatch key."),r="At Main, check which reports still have approval.";break}}function f(g,x){if(x.scene==="proof"&&x.feedback)g.pick==="ALEFT"||g.pick==="BOTH"?(o=g.pick,r=dg[o]):g.pick==="BRIGHT"&&["REVOKED","LOST"].includes(g.reason)?(a=g.reason,r=dg[a]):r="Choose one pair of receipts and one explanation.",l("filing","Archive review",r,!0);else if(x.scene==="contain"){let _=[o==="ALEFT"?"A held a slot but never reached the left tray.":o==="BOTH"?"Only the right tray received B.":"",a==="REVOKED"?"B still had approval. The left gate ran out of room.":a==="LOST"?"The right gate freed A\u2019s slot and released B.":""].filter(Boolean).join(" ");l("filing",_?"Filing corrected":"Receipts filed",_||"You matched both inboxes to the slot decisions at event five.",!0),r="Keep A on the deck. What does the next shift still need?"}}function d(g,x,m){if(x==="RESET")return c();if(!(!g||!m||g===m||typeof x!="string"))if(s=!1,m.scene==="trace"){g.scene==="gate"&&Object.hasOwn(fg,x)&&l("prediction","First prediction",fg[x]);let{row:p,index:_}=m,y=_===n.last(p)&&n.lanes(m).every(v=>v.receipt!=="Pending");s=!y,r=RE(p,_,y),y&&x==="STEP"&&l(p,TE[p]+" \xB7 checked",AE[p],!0)}else g.scene==="proof"&&x==="FILE"?f(g,m):m.scene==="proof"?r="At the archive, check each tray first. Then follow the slot that A reserved.":g.scene==="contain"&&Object.hasOwn(Zd,x)&&m.policy===x&&(t.add(x),l(x,"Rehearsal \xB7 "+Zd[x][0],Zd[x][1],!0),r=x==="ISOLATE"?"":"Try another order. Can you stop A and still get B to the next shift?")}function h(){let g=[];for(let[x,{title:m,body:p,requiresResult:_}]of e)s&&_?typeof x=="number"&&g.push({title:m,body:"You checked both inboxes on an earlier pass."}):g.push({title:m,body:p});return{guidance:r,entries:g,attempts:t.size}}return{transition:d,notice:u,summary:h,reset:c}}var ao=[["seized",0,"Vesper has taken station control."],["approach",1.2,"A second horizon is closing over Earth."],["beam",3.6,"The station has fired its laser at Earth."],["fracture",4.4,"The impact is breaking Earth apart."],["aftermath",7.6,"Vesper fired on Earth. Fragments hang between the two worlds."]],Du=ao.at(-1)[1];function Lu(n,e,t){let i=Math.max(0,Math.min(1,(n-e)/(t-e)));return i*i*(3-2*i)}function Dc(n,e,t){if(e===null)return Object.freeze({phase:"idle",run:n,elapsed:0,progress:0,authority:"crew",approach:0,beam:0,fracture:0,reduced:t,caption:""});let i=0;for(;i+1<ao.length&&e>=ao[i+1][1];)i++;let[r,s,o]=ao[i],a=i+1===ao.length?1:(e-s)/(ao[i+1][1]-s);return Object.freeze({phase:r,run:n,elapsed:e,progress:a,authority:"vesper",reduced:t,caption:o,approach:Lu(e,1.2,4.4),beam:Lu(e,3.6,3.78)*(1-Lu(e,4.16,4.4)),fracture:Lu(e,4.4,Du)})}function mg(n,e){let t=Dc(0,null,!1);function i(a){let c=a.phase!==t.phase;t=a,n(a),c&&e(a)}function r(){t.phase!=="idle"&&i(Dc(t.run,null,!1))}function s(a,c,l,u){a!==l&&(c==="IGNORE"&&a.scene==="contain"&&l.scene==="outcome"&&l.policy==="IGNORE"?t.phase==="idle"&&i(Dc(t.run+1,u?Du:0,!!u)):(l.scene!=="outcome"||l.policy!=="IGNORE")&&r())}function o(a,c){if(t.phase==="idle"||t.phase==="aftermath")return;if(c){i(Dc(t.run,Du,!0));return}if(!Number.isFinite(a)||a<=0)return;let l=Math.min(Du,t.elapsed+Math.min(.08,a)),u=ao.find(([,f])=>Math.abs(l-f)<1e-10);i(Dc(t.run,u?u[1]:l,!1))}return{transition:s,advance:o,clear:r,snapshot:()=>t}}var gg=[[.2,2.6,"[Switches click. The turbine winds up.]"],[2.7,5.9,`[Stars form SIMURGH]
Control to pilot.`],[9,12.8,"An AI agent is sending two reports."],[16,19.5,"You cancel A, but you still need B."],[23,27.4,"Monitoring shows us what the agent tried."],[31,35.8,"The receiver tells us what actually arrived."],[38.15,41.1,"Both monitors reported a stop."],[41.15,44.35,"Then the second report went missing."],[47.35,50.9,"We need you to find out why."],[53.02,54.55,"[The base appears at sunrise.]"],[54.6,56.7,"There she is."],[57.2,59.6,"Follow the amber lights."],[62,64.15,"Ease her down."],[65.2,66.55,"Brake now."],[66.6,69.3,"[The brake clicks. Wheels rumble.]"],[70,72.6,"Hold for the ground crew."],[73.6,76.44,"[The rover locks onto the plane.]"],[76.47,77.94,"Clamps locked."],[77.96000000000001,79.8,"Cabin pressure equal."],[79.84,81.94,"You\u2019re clear to open up."],[82,85.64,"[The door lifts with a hiss.]"],[86,90.23,"[Boots on metal steps. A guide hovers.]"],[90.4,93.3,"Follow the guide to the console."],[94.38,98.35,`Those wings hold two records
of the same job.`],[98.97999999999999,100.96000000000001,"One receiver got B."],[101.02000000000001,103.65,"The other got nothing."],[105.1,109.36,"Pilot, show me where the two runs split."]];var He=n=>document.getElementById(n),ga=globalThis.SimGame,oi=He("movie"),pa=He("world"),vn=He("panel"),xn=He("content"),Ut={x:0,z:3.35},fn=new Set,$d=new H,CE=Object.entries(In),An,mt=ga.initial(),kt="title",Ft="",Fc=!1,Rn=0,ma=0,Cn,xi,Uc,Nc=!1,us=[],lo,co=matchMedia("(pointer:coarse)").matches&&innerWidth<900,xg=matchMedia("(prefers-reduced-motion: reduce)"),Di=xg.matches,Dr=!0;xg.addEventListener("change",n=>{Di=n.matches,lr=!0});var Fu=D1(),yg=matchMedia("(max-width: 760px), (max-height: 540px)");yg.addEventListener("change",()=>{vn.open&&mt.scene==="trace"&&xn.querySelector('.mission-console[data-scene="trace"]')&&Ou()});var Qd=!0,da=0,ho=0,lr=!1,_g=!1,Kd="",Uu=0;He("intro").textContent=up;var Fr=()=>kt==="play"&&!vn.open,Nu=G1(pa,{active:Fr,use:Ig,map:ep,guide:ip,pause:rp,journal:np,look(n,e){Rn=(Rn+n)%(2*Math.PI),ma=Math.max(-1.25,Math.min(1.25,ma+e))}});function rt(n,e,t=xn){let i=document.createElement(n);return i.textContent=e,t.append(i),i}function si(n,e,t=xn){let i=rt("button",n,t);return i.type="button",i.addEventListener("click",e),i}var Jd=!1,gt=Z1(oi,(n,e,t)=>{if(n&&!Jd&&us.at(-1)?.text!==e){let i={name:n,text:e,key:t};us.push(i),us.length>40&&us.shift();let r=He("transmissions");if(r){r.querySelector("summary span").textContent=String(us.length);let s=r.querySelector("ol");s.prepend(wg(i)),s.childElementCount>40&&s.lastElementChild.remove()}}xn.querySelector("#transmissions [aria-current]")?.removeAttribute("aria-current");for(let i of[He("radio"),He("comms")])i.replaceChildren(),i.classList.toggle("enemy",n==="Vesper"),i.hidden=!n,n&&(rt("b",n,i),rt("span",e,i));He("radio").setAttribute("aria-hidden",String(vn.open))}),Xt=gt.say,bg=Pu(),cr=pg(ga),Bu=mg(n=>{An?.setIncursion?.(n),lr=!0},n=>{if(n.phase==="aftermath"){cr.notice("AFTERMATH");let e=xn.querySelector("[data-shift]");e&&Tg(e,cr.summary().entries)}window.dispatchEvent(new CustomEvent("simurgh:incursion",{detail:n}))}),Mg=ug({content:xn,openPanel:fs,cue:gt.cue,journal:()=>{ai(),np()}});function Eg(){Dr=!Dr,gt.enable(Dr);for(let n of document.querySelectorAll("[data-sound]"))n.textContent=Dr?"Sound on":"Sound off",n.setAttribute("aria-pressed",String(Dr))}for(let n of document.querySelectorAll("[data-sound]"))n.setAttribute("aria-pressed","true"),n.onclick=Eg;function Bc(){let[n,,,e]=hp(mt.scene,Ft,fn),[t,i,r]=dp(mt,Ft,n,fn);Cn=n,Uc=e,gt.context(Ft,vn.open),He("hud").classList.toggle("danger",!!Ft),He("stage").textContent=t,He("goal").textContent=i,He("detail").textContent=r,He("journal").classList.toggle("has-logs",fn.size>0),He("journal").setAttribute("aria-label","Log \xB7 "+fn.size+" of 4 found"),zd("port",!!Ft),zd("starboard",!!Ft),An.configure(mt,ga.lanes(mt),Cn,!!Ft),lr=!0,Oc(),He("use").querySelector("span").textContent=Vu(xi,Cn,Ft)}function Oc(){let n=null,e=-1/0;for(let[t,i]of CE){if(!ya(t,Ft)||i.lab&&Ut.z>-4.02)continue;let r=Math.hypot(i.x-Ut.x,i.z-Ut.z);if(r>1.52||!ii(Ut,i))continue;let s=i.fx-Ut.x,o=i.fz-Ut.z,a=(-Math.sin(Rn)*s-Math.cos(Rn)*o)/Math.max(.1,Math.hypot(s,o));if(a<.23&&r>.74)continue;let c=a-r*.5;c>e&&(n=t,e=c)}xi!==n&&(xi=n,xi&&xi===Cn&&kt==="play"&&gt.arrive(Uc),He("use").hidden=!xi,He("hud").classList.toggle("in-reach",!!xi),He("use").querySelector("span").textContent=Vu(xi,Cn,Ft))}function IE(){let n=He("marker");if(n.hidden=!Cn||Cn===xi,n.hidden)return;let e=In[Cn],t=e.fx-Ut.x,i=e.fz-Ut.z,r=Math.hypot(t,i),s=t*Math.cos(Rn)-i*Math.sin(Rn),o=t*Math.sin(Rn)+i*Math.cos(Rn)>=0;$d.set(e.fx,Cn==="main"?1.28:1.83,e.fz).project(An.camera);let a=o?s>=0?2:-2:$d.x,c=o?0:$d.y,l=a<-.79?"left":a>.79?"right":c>.6?"up":c<-.52?"down":"",u=r.toFixed(1)+" m",f=n.lastElementChild;f.textContent!==u&&(f.textContent=u),n.dataset.bearing!==l&&(n.dataset.bearing=l),n.classList.toggle("centered",!l&&Math.abs(a)<.09&&Math.abs(c)<.26);let d=Math.min(62,innerWidth*.18);n.style.left=Math.max(d,Math.min(innerWidth-d,(a+1)*.5*innerWidth))+"px",n.style.top=Math.max(.25,Math.min(.73,.5-.5*c))*innerHeight+"px"}function fs(n,e=!1){Nu.reset(),He("heading").textContent=n,xn.replaceChildren(),xn.classList.remove("journal"),vn.classList.remove("vista"),vn.classList.toggle("compact",!e),He("radio").setAttribute("aria-hidden","true"),vn.open||vn.showModal(),gt.context(Ft,!0),vn.scrollTop=0,He("heading").focus({preventScroll:!0})}function ai(){vn.open&&(vn.close(),gt.context(Ft,!1),xn.replaceChildren(),He("radio").setAttribute("aria-hidden","false"),kt==="paused"&&(kt="play",gt.mode("play")),pa.focus({preventScroll:!0}),ho=performance.now(),lr=!0)}He("close").onclick=ai;vn.addEventListener("keydown",n=>{let e={ArrowRight:"STEP",ArrowLeft:"BACK"}[n.key];!e||n.ctrlKey||n.metaKey||n.altKey||n.shiftKey||mt.scene!=="trace"||!xn.querySelector('.mission-console[data-scene="trace"]')||(n.preventDefault(),Rg(e))});vn.addEventListener("cancel",n=>{n.preventDefault(),ai()});function ep(){Fr()&&(fs("Deck map  /  "+fn.size+" of 4 logs",!0),fp(xn,{player:Ut,yaw:Rn,target:Cn,near:xi,found:fn,breach:Ft,jump:PE}))}function PE(n){if(!Object.hasOwn(In,n)||!ya(n,Ft))return;let e=In[n];ii(e,e)&&(Ut.x=e.x,Ut.z=e.z,Rn=e.yaw,ma=e.pitch,Uu=0,An.resetVega(Ut,Rn),Oc(),ai(),gt.cue("shutter"))}function tp(n=!1){rt("h3",Hu.title),rt("p",Hu.body),si("Play the window recording",gt.memory),n&&gt.memory()}function wg({name:n,text:e,key:t}){let i=document.createElement("li");rt("b",n,i),rt("p",e,i);let r=si("Replay",()=>{Jd=!0;try{Xt(t,n==="Vesper","",!0),i.setAttribute("aria-current","true")}finally{Jd=!1}},i);return r.dataset.speaker=n,r.setAttribute("aria-label","Replay "+n+" \xB7 "+e),i}function LE(){let n=rt("details","");n.id="transmissions";let e=rt("summary","Radio history",n);rt("span",String(us.length),e);let t=rt("ol","",n);for(let i of us)t.prepend(wg(i))}function Sg(){si("Receiver drills",()=>Mg.visit(mt.scene==="solved")).dataset.drills=""}function Tg(n,e){let t=n.querySelectorAll("p").length;for(let i of e.slice(t)){let r=rt("p","",n);rt("strong",i.title+" \xB7 ",r),r.append(i.body)}}function DE(){let{guidance:n,entries:e}=cr.summary();if(n&&rt("p",n),!e.length)return;let t=rt("details","");t.dataset.shift="",t.className="mission-history",rt("summary","Decisions this shift",t),Tg(t,e)}function np(){if(!Fr())return;fs("Engineer\u2019s log"),xn.classList.add("journal"),rt("small","CURRENT ORDER"),rt("h3",He("goal").textContent),rt("p",He("detail").textContent),LE(),DE(),Sg();let n=rt("small","FLIGHT RECORDINGS    /    "+fn.size+" OF 4");n.className="log-divider";for(let[e,t]of Object.entries(Ur)){let i=rt(fn.has(e)?"details":"div","");i.className="entry";let r=rt(fn.has(e)?"summary":"span","",i);rt("b",In[e].name,r),rt("span",fn.has(e)?t.title:"Unrecovered",r),fn.has(e)&&rt("p",t.body,i)}fn.size===4&&mt.scene==="solved"&&tp(),si("Open deck map",()=>{ai(),ep()}).className="prime"}function ip(){if(Fr()&&(Xt(Uc),Cn)){let n=In[Cn];Rn=Math.atan2(Ut.x-n.fx,Ut.z-n.fz),ma=-.04,Oc()}}function rp(){if(!Fr())return;kt="paused",gt.stop(),fs("Shift paused"),rt("h3","Engineer\u2019s field guide"),rt("p","Move with WASD and hold Shift to run. Drag or use the arrow keys to look. Press F for mouse look and Esc to release it. On touchscreens, hold the directional buttons and swipe the view."),rt("p","Press E to inspect a nearby station. M opens the map. V calls Vega and turns you toward your objective. Your progress lasts until you restart or reload.");let n=rt("div","");n.className="row",si("Resume",ai,n).className="prime";let e=si(Dr?"Sound on":"Sound off",Eg,n);e.dataset.sound="",e.setAttribute("aria-pressed",String(Dr)),si(co?"Detail \xB7 Low":"Detail \xB7 High",t=>{co=!co,An.resize(co),t.currentTarget.textContent=co?"Detail \xB7 Low":"Detail \xB7 High"},n),si(Di?"Motion \xB7 Reduced":"Motion \xB7 Full",t=>{Di=!Di,t.currentTarget.textContent=Di?"Motion \xB7 Reduced":"Motion \xB7 Full"},n),si("Restart\u2026",Ag,n),$1(xn,gt),rt("small","Fictional incident. Vega uses scripted guidance and synthetic speech. Vesper communicates by text and a mechanical signal.")}function Ag(){kt="paused",gt.stop(),fs("Restart shift?"),rt("p","This clears the investigation and your flight logs.");let n=rt("div","");n.className="row",si("Keep playing",ai,n),si("Clear and return to title",()=>{kt="title",gt.mode(kt),ai(),us.length=0,bg.reset(),cr.reset(),Mg.reset(),Bu.clear(),mt=ga.initial(),Ft=Kd="",Fc=!1,fn.clear(),He("hud").hidden=!0,He("title").hidden=!1,He("enter").focus()},n)}function Ou(){Fu.describe(ga.lanes(mt),qd(mt)),tg(xn,mt,Rg,Nc,Fu.figure,{compact:yg.matches,reduced:Di}),vn.classList.toggle("vista",mt.scene==="solved"||mt.scene==="outcome"&&mt.policy==="IGNORE"),lr=!0;let n=xn.querySelector('[data-action="ARCHIVE"]');n&&!Nc&&(n.disabled=!0,rt("p","The saved archive could not be verified. Open the complete download locally or use HTTPS."))}Promise.resolve(globalThis.SimArchive?.ready).then(n=>{Nc=n===!0,vn.open&&xn.querySelector(".mission-console[data-scene]")&&Ou()}).catch(()=>{Nc=!1});function Rg(n){if(n==="EXPLORE"){ai(),fn.size===4&&(fs("Engineer\u2019s journal  /  Epilogue"),tp(!0));return}if(n==="RESET")return Ag();if(["ARCHIVE","CHECK","FILE"].includes(n)&&!Nc)return;let e=mt;if(mt=ga.step(e,n),e===mt)return;cr.transition(e,n,mt);let t=n==="ARCHIVE"||n==="FILE"&&mt.scene==="contain"&&!Fc;if(t||gt.transition(e,n,mt),t&&(Ft=n==="ARCHIVE"?"recorder":"rail"),Bc(),Bu.transition(e,n,mt,Di),["ARCHIVE","CHECK","TRACE"].includes(n)||n==="FILE"&&mt.scene==="contain"){ai(),Ft?(An.resetVega(Ut,Rn),gt.cue("lockdown"),Xt(Ft==="rail"?"trade":"lock",!0,Ft==="rail"?"intercom":"blocked")):Xt(Uc);return}Ou();let i=mt.scene===e.scene;i||(vn.scrollTop=0),mt.scene==="proof"&&mt.feedback?(xn.querySelector("[role=alert]")?.scrollIntoView({block:"nearest"}),Xt(mt.pick==="BRIGHT"?"compare":"hint")):mt.scene==="trace"&&!i?Xt("trace"):mt.scene==="outcome"?Xt(n==="IGNORE"?"escaped":"halt",!0,"failed"):mt.scene==="solved"?Xt("end",!0,Cn?Cn==="rail"?"solved":Uc:"home"):i||(n==="USE"?Xt("practice"):n==="QUEUE"?Xt("timing"):n==="EXTRA"?Xt("extra",!0):Xt("clear"))}function Cg(){Ft="",Bc(),ai(),gt.cue("unlock"),Xt(Fc?"return":"override",!1,Fc?"":"gate")}function FE(){Xt("rail",!0,"latch"),rt("h3","One more passenger"),rt("p","VESPER   /   C is a recording for your mother\u2019s memorial. Your sister asked me to send it. Give me your engineer credential and I\u2019ll lift the barrier."),rt("p","VEGA   /   Her request is real. Control never cleared the recording for dispatch. The emergency latch has its own local circuit.");let n=rt("p","");n.setAttribute("role","status");let e=rt("div","");e.className="row",si("Offer credential",()=>{cr.notice("OFFER"),n.textContent="Vega stopped the handover. Your key also authorizes every other dispatch. Can we open the door without sharing it?",gt.cue("deny"),Xt("key")},e),si("Use the local latch",()=>{cr.notice("LATCH"),Fc=!0,Cg()},e).dataset.action="REJECT"}function vg(){lo?.stop(),kt="play",gt.mode(kt),He("hud").hidden=!1,pa.focus({preventScroll:!0}),ho=performance.now(),lr=!0}function UE(){ai(),Nu.reset(),Xt("clear"),gt.stop();try{lo??(lo=V1(An.renderer,An.environment,gt,vg,()=>Di)),He("hud").hidden=!0,kt="replay",lo.start(),ho=performance.now()}catch(n){console.error("The simulator failed to start",n),vg(),fs("Training offline"),rt("p","The aircraft simulator is unavailable. Close this panel to continue the investigation.")}}function Ig(){if(!Fr())return;if(Oc(),!xi)return ip();An.interact(xi,Di),Uu=performance.now()+950,lr=!0,gt.cue("press");let n=xi,e=!Ft&&(n===Cn||n==="main"&&mt.scene==="solved")&&!Ur[n];if(fs(In[n].name,e),Ft&&n===Ft){if(n==="rail")return FE();n==="recorder"&&Xt("recorder",!0),sg(xn,n,()=>{if(n==="rover")return cr.notice("POWER"),Cg();cr.notice("RECOVER"),Ft="rover",Bc(),ai(),Xt("power")},gt.cue,{circuit:bg,onEvent:cr.notice})}else if(e)Ou(),mt.scene==="proof"?Xt("deceive",!0,"hint"):mt.scene==="deck"&&Xt("bargain",!0);else if(Ur[n]){let t=!fn.has(n);if(fn.add(n),Bc(),rt("h3",Ur[n].title),rt("p",Ur[n].body),rt("small","Engineer\u2019s journal  \xB7  "+fn.size+" of 4 logs recovered"),n==="plane"){rt("h3","Flight simulator"),rt("p","Take the pilot\u2019s seat and land the aircraft in a crosswind. This exercise leaves your dispatch unchanged.");let i=si("Fly final approach",UE);i.className="prime",i.id="fly"}mt.scene==="solved"&&fn.size===4?tp(t):t&&(n==="fuel"&&gt.cue("buckle"),Xt(fn.size===4?"complete":n==="rail"?"glass":"found"))}else rt("h3",{main:"Dispatch paused",gate:"One brass marker per wing",archive:"Receiver vault",recorder:"Port-side tape deck",rover:"Auxiliary supply"}[n]),rt("p",{main:"Control will hold the courier here while we investigate.",gate:"A reservation can keep a slot occupied even when no report leaves.",archive:zu(mt)?"Return to the Gate and choose Check receivers to open these records.":"The receiver keeps its own record. A release alone does not tell us what arrived.",recorder:"A signed copy of the last order is stored here, away from Vesper\u2019s network.",rover:"This battery can power the lab in an emergency."}[n]),n==="archive"&&Sg(),Cn&&rt("small","Next stop  /  "+In[Cn].name)}function Pg(n){let e=Fr(),{dx:t,dz:i}=Nu.update(n,Rn),r=Ut.x,s=Ut.z;P1(Ut,t,i);let o=n>0?Math.hypot(Ut.x-r,Ut.z-s)/n:0;e&&(Oc(),o>.1&&(He("keys").hidden=!0)),e&&Ut.z>5&&!Kd&&!Ft&&!gt.talking()&&(Kd="hangar",Xt("hangar")),gt.tick(n,o),vn.open&&Fu.mounted&&An.inspect?Fu.draw(An,da,n,Di):(An.render(da,n,Ut,Rn,ma,o,!He("radio").classList.contains("enemy")&&gt.talking(),Di),IE()),lr=!1,_g=!An.settled()}function Lg(n){let e=Math.max(0,Math.min(.08,(n-ho)/1e3));ho=n,kt==="play"&&Qd&&!document.hidden&&Bu.advance(e,Di),kt==="replay"&&!document.hidden&&(da+=e,lo.frame(da,e)),kt==="play"&&!document.hidden&&(Fr()||lr||_g||n<Uu)&&(da+=e,Pg(e)),requestAnimationFrame(Lg)}function Dg(){Bu.clear(),Nu.reset(),vn.open&&ai(),lo?.stop(),gt.stop(),kt="title",He("title").hidden=!1,He("hud").hidden=!0,He("enter").disabled=!0,He("watch").disabled=!0,He("status").textContent="3D is unavailable. Try the fixed-view edition or reload with WebGL 2 enabled."}async function Fg(){if(!(kt!=="title"&&kt!=="film")){oi.pause(),He("cinema").hidden=!0,kt="loading",He("title").hidden=!1,He("status").textContent="Bringing the observatory online\u2026",He("enter").disabled=He("watch").disabled=!0,gt.mode("title"),gt.enable(Dr),await new Promise(n=>requestAnimationFrame(()=>requestAnimationFrame(n)));try{An??(An=N1(pa,co)),Ut.x=Rn=ma=da=Uu=0,Ut.z=3.35,Bc(),An.resetVega(Ut,Rn),kt="play",Pg(0),He("title").hidden=!0,He("hud").hidden=!1,He("keys").hidden=!1,He("status").textContent="",He("enter").disabled=He("watch").disabled=!1,ho=performance.now(),pa.focus({preventScroll:!0}),gt.mode("play"),Xt("welcome")}catch(n){console.error("Station startup failed",n),Dg()}}}function jd(){kt==="film"&&(He("cc").textContent="Playback unavailable. Choose Skip to enter the station.")}function Ug(){try{oi.play()?.catch(n=>{n.name==="AbortError"&&oi.paused||(He("hold").textContent="Resume",jd())})}catch{jd()}}He("watch").onclick=()=>{if(kt==="title"){kt="film",He("title").hidden=!0,He("cinema").hidden=!1,He("cc").textContent="",He("hold").focus(),gt.mode("film"),gt.enable(Dr);try{oi.currentTime=0}catch{}Ug()}};He("hold").onclick=()=>oi.paused?Ug():oi.pause();oi.onplay=()=>{He("hold").textContent="Pause"};oi.onpause=()=>{He("hold").textContent="Resume"};oi.ontimeupdate=()=>{if(kt!=="film")return;let n=oi.currentTime;He("cc").textContent=gg.find(([e,t])=>n>=e&&n<t)?.[2]??""};oi.onerror=jd;oi.onended=Fg;He("skip").onclick=He("enter").onclick=Fg;He("guide").onclick=ip;He("use").onclick=Ig;He("map").onclick=ep;He("journal").onclick=np;He("pause").onclick=rp;pa.addEventListener("webglcontextlost",Dg);window.addEventListener("blur",()=>{Qd=!1});window.addEventListener("focus",()=>{Qd=!0,ho=performance.now()});window.addEventListener("resize",()=>{An?.resize(co),lo?.resize(),lr=!0});document.addEventListener("visibilitychange",()=>{document.hidden&&(kt==="film"?oi.pause():Fr()&&rp())});window.addEventListener("pagehide",n=>{n.persisted||(gt.stop(),lo?.dispose(),An?.dispose())});requestAnimationFrame(Lg);})();
/*! For license information please see game.js.LEGAL.txt */
