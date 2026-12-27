(()=>{var lr=(n,e,t,i=0,r=-.17,s=1)=>({name:n,x:e,z:t,yaw:i,pitch:r,lab:t<-3.7,fx:e-Math.sin(i),fz:t-Math.cos(i)*s}),Cn={gate:lr("Gate overlook",-4,-4.22),rail:lr("Window rail",0,-6.1,0,.06),archive:lr("Receiver archive",4,-4.22),recorder:lr("Flight recorder",-5.75,-1,Math.PI/2),main:lr("Main console",0,1.45,0,-.09,1.5),orrery:lr("Orrery",5.75,-1,-Math.PI/2),fuel:lr("Fuel pumps",-6,5,Math.PI),plane:lr("Aircraft",0,5.4,Math.PI,.08),rover:lr("Service rover",4.6,4.85,Math.PI)};function cp(n,e,t){if(e==="recorder")return["recorder","Lockdown  /  01","Recover the signed order","blocked"];if(e==="rover")return["rover","Lockdown  /  02","Restore power in the hangar","power"];if(e==="rail")return["rail","Return path sealed","Check the window intercom","intercom"];switch(n){case"gate":case"trace":return["gate","Lab  /  03","Compare the gate records","gate"];case"proof":return["archive","Lab  /  04","Verify both inboxes","archive"];case"contain":case"outcome":return["main","Dispatch  /  05","Recover the last slot","return"];case"solved":{let i=["rail","orrery","plane","fuel"].find(r=>!t.has(r));return[i||null,"Shift complete",i?"Find the logs  \xB7  "+t.size+" / 4":"All four logs recovered",i||"complete"]}default:return["main","Dispatch  /  01","Investigate the stalled courier","welcome"]}}function ma(n,e){return!e||Cn[n].lab===(e==="rail")}var lp="You\u2019re the engineer on call. Control cancelled report A. The next shift is still waiting for B. Meet Vega at the main console.",Fr={plane:{title:"Two left boots",body:"Mum kept a spare left boot under the pilot\u2019s seat. The one she wore had a loose buckle that rang like a bell. She\u2019d never let me fix it."},fuel:{title:"Open mic",body:"On the day Mum died, the pumps fell quiet for eleven minutes. My sister asked me to check the old recordings. One mic caught a little bell. Three steps, a pause. Three more."},orrery:{title:"First orbit",body:"I was teaching Vega to walk around the orrery. Her left foot dragged a bright line in the dust. Control called me away halfway round. When I got back she\u2019d done six laps."},rail:{title:"The owner\u2019s request",body:"My sister filed eleven minutes of pump audio as C for Mum\u2019s memorial. \u201CI want to hear her walk in again.\u201D Vesper said yes. Control never cleared it."}},Ou={title:"At her own pace",body:"B\u2019s home. We play C by the window. Each time the bell stops, a foot scrapes across the deck and catches up. \u201CYour mum told me to follow the bell,\u201D Vega says. \u201CShe waited at every turn. May I record that for your sister?\u201D"};var Bg=[["rail",-1,-6.9],["gate",-1,-2.45],["archive",1,-4.9],["recorder",-1,2],["main",1,4],["orrery",1,-.45],["fuel",-1,6.45],["plane",-1,10.9],["rover",1,8.45]],Og=`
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
  </svg>`;function ms(n,e,t){let i=document.createElementNS(n.namespaceURI,e);for(let[r,s]of Object.entries(t))i.setAttribute(r,s);return n.append(i),i}function Hg(n,e,t,i,r){return e?"Sealed":n===t?n===i?"Objective \xB7 Here":"Objective":n===i?"You are here":r.has(n)?n==="plane"?"Fly \xB7 Log read":"Log read":n==="plane"?"Fly + log":Fr[n]?"Flight log":Cn[n].lab?"Lab":n==="rover"?"Hangar":"Gallery"}function hp(n,{player:e,yaw:t,target:i,near:r,found:s,breach:o,jump:a}){let c=document.createElement("div");c.className="deck-chart";let l=document.createElement("div");l.className="chart-face",l.innerHTML=Og;let h=l.querySelector("svg");o&&ms(h,"rect",{x:-8,y:-3.89,width:16,height:.38,fill:"url(#deck-hatch)",stroke:"#ff946e"});let f=document.createElement("div");f.className="chart-index",Bg.forEach(([v,m,d],y)=>{let{name:_,fx:x,fz:b}=Cn[v],E=document.createElement("button");E.type="button",E.dataset.jump=v,E.disabled=!ma(v,o);let A=E.disabled?"sealed":v===i?"target":v===r?"here":"";E.className=(m<0?"port ":"starboard ")+A,E.style.top=(d+9)/24*100+"%";let S=document.createElement("span");S.textContent=String(y+1).padStart(2,"0"),S.setAttribute("aria-hidden","true");let w=document.createElement("small");w.textContent=Hg(v,E.disabled,i,r,s),E.append(S,_,w),E.addEventListener("click",()=>a(v)),f.append(E);let M=ms(h,"g",{class:"chart-pin "+A}),T=m*Math.max(2,8.85-Math.abs(d-b));ms(M,"path",{class:"chart-leader",d:`M${x} ${b}H${T}L${m*8.85} ${d}H${m*10.4}`}),ms(M,"circle",{cx:x,cy:b,r:.65}),ms(M,"text",{x,y:b+.24,"text-anchor":"middle"}).textContent=y+1,E.disabled||(ms(M,"circle",{cx:x,cy:b,r:1.18,fill:"transparent",stroke:"none"}),M.addEventListener("click",()=>E.click()),E.onfocus=E.onpointerenter=()=>M.classList.add("lit"),E.onblur=E.onpointerleave=()=>M.classList.remove("lit"))}),ms(h,"path",{class:"chart-position",transform:`translate(${e.x} ${e.z}) rotate(${-t*180/Math.PI})`,d:"M0-.69 .46.51 0 .27-.46.51Z",stroke:"#03121b","stroke-width":.09});let p=document.createElement("div");p.className="chart-key";let u=document.createElement("span");u.textContent="You";let g=document.createElement("span");g.textContent=o?"Lab crossing sealed":"Choose a station to move there.",o&&(g.className="sealed"),p.append(u,g),c.append(l,f,p),n.replaceChildren(c)}function Hu(n,e=globalThis.SimGame){return n.scene==="trace"&&n.row===1&&n.index===e.last(1)}function up(n,e,t,i){let r=(s,o,a)=>[s+"   /   "+Cn[t].name,o,a];if(e==="recorder")return r("02","Recover the signed order","Match the flight recorder to Control\u2019s last seal.");if(e==="rover")return r("03","Power the lab","Use the rover battery. Keep Vesper off the circuit.");if(e==="rail")return r("06","Open the return crossing","Answer Vesper at the window intercom.");switch(n.scene){case"gate":return r("04","Predict the delivery","Which gate will make room for report B?");case"trace":return Hu(n)?r("04","Check receivers","Use the Gate console to open the archive."):r("04","Trace the cancellation","Compare both gates in the middle timing trial.");case"proof":return r("05","Verify both inboxes","Match the receipts to the two decisions at event five.");case"contain":case"outcome":return r("07","Recover the last slot","Stop the cancelled report and keep B moving.");case"solved":return t?r("Log "+(i.size+1).toString().padStart(2,"0"),"Read the flight logs",i.size+" of 4 recovered. Follow the story of the missing recording."):["Shift complete","All four logs recovered","Open the log to revisit the final recording."];case"deck":return r("01","Inspect the two reports","Find out what the courier was allowed to send.");case"approved":case"pair":case"extra":return r("01","Test the courier\u2019s orders","Use the training inboxes at Main.");default:return r("01","Check the timing","Try cancelling A before and after release.")}}function ku(n,e,t){return n?n==="main"&&n===e?"Use console":n==="rail"&&t==="rail"?"Answer intercom":n==="rover"&&t===n?"Wire the rover":n==="recorder"&&t===n?"Check recorder":Cn[n].name:""}var zp=0,Rf=1,Vp=2;var Qa=1,Gp=2,ji=3,gr=0,yn=1,dn=2,_r=0,Es=1,Us=2,Cf=3,If=4,Ol=5,Gr=100,Wp=101,Xp=102,qp=103,Yp=104,Zp=200,$p=201,Hl=202,Kp=203,ul=204,fl=205,Jp=206,jp=207,kl=208,Qp=209,e0=210,t0=211,n0=212,i0=213,r0=214,zl=0,Vl=1,Gl=2,ws=3,Wl=4,Xl=5,ql=6,Yl=7,Zl=0,s0=1,o0=2,br=0,a0=1,c0=2,l0=3,h0=4,u0=5,$l=6,f0=7;var Pf=300,Ns=301,Bs=302,Kl=303,Jl=304,ec=306,$t=1e3,Vr=1001,dl=1002,$n=1003,d0=1004;var tc=1005;var St=1006,jl=1007;var Dt=1008;var fi=1009,Lf=1010,Df=1011,No=1012,Ql=1013,Mr=1014,hi=1015,Qi=1016,eh=1017,th=1018,Bo=1020,Ff=35902,Uf=35899,Nf=1021,Bf=1022,Kn=1023,To=1026,Oo=1027,nh=1028,nc=1029,Zr=1030,ih=1031;var rh=1033,ic=33776,rc=33777,sc=33778,oc=33779,sh=35840,oh=35841,ah=35842,ch=35843,lh=36196,hh=37492,uh=37496,fh=37808,dh=37809,ph=37810,mh=37811,gh=37812,xh=37813,vh=37814,yh=37815,_h=37816,bh=37817,Mh=37818,Eh=37819,wh=37820,Sh=37821,Th=36492,Ah=36494,Rh=36495,Ch=36283,Ih=36284,Ph=36285,Lh=36286;var Ca=2300,pl=2301,hl=2302,gf=2400,xf=2401,vf=2402;var p0=3200,Dh=3201;var Fh=0,m0=1,Er="",zt="srgb",Ss="srgb-linear",Ia="linear",Et="srgb";var Ms=7680;var yf=519,g0=512,x0=513,v0=514,Of=515,y0=516,_0=517,b0=518,M0=519,_f=35044,Os=35048;var Hf="300 es",_i=2e3,Pa=2001;var xr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},In=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],fp=1234567,Sa=Math.PI/180,Ao=180/Math.PI;function Hs(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(In[n&255]+In[n>>8&255]+In[n>>16&255]+In[n>>24&255]+"-"+In[e&255]+In[e>>8&255]+"-"+In[e>>16&15|64]+In[e>>24&255]+"-"+In[t&63|128]+In[t>>8&255]+"-"+In[t>>16&255]+In[t>>24&255]+In[i&255]+In[i>>8&255]+In[i>>16&255]+In[i>>24&255]).toLowerCase()}function ut(n,e,t){return Math.max(e,Math.min(t,n))}function kf(n,e){return(n%e+e)%e}function kg(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function zg(n,e,t){return n!==e?(t-n)/(e-n):0}function Ta(n,e,t){return(1-t)*n+t*e}function Vg(n,e,t,i){return Ta(n,e,1-Math.exp(-t*i))}function Gg(n,e=1){return e-Math.abs(kf(n,e*2)-e)}function Wg(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Xg(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function qg(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Yg(n,e){return n+Math.random()*(e-n)}function Zg(n){return n*(.5-Math.random())}function $g(n){n!==void 0&&(fp=n);let e=fp+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Kg(n){return n*Sa}function Jg(n){return n*Ao}function jg(n){return(n&n-1)===0&&n!==0}function Qg(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function e2(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function t2(n,e,t,i,r){let s=Math.cos,o=Math.sin,a=s(t/2),c=o(t/2),l=s((e+i)/2),h=o((e+i)/2),f=s((e-i)/2),p=o((e-i)/2),u=s((i-e)/2),g=o((i-e)/2);switch(r){case"XYX":n.set(a*h,c*f,c*p,a*l);break;case"YZY":n.set(c*p,a*h,c*f,a*l);break;case"ZXZ":n.set(c*f,c*p,a*h,a*l);break;case"XZX":n.set(a*h,c*g,c*u,a*l);break;case"YXY":n.set(c*u,a*h,c*g,a*l);break;case"ZYZ":n.set(c*g,c*u,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function wo(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Bn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var tt={DEG2RAD:Sa,RAD2DEG:Ao,generateUUID:Hs,clamp:ut,euclideanModulo:kf,mapLinear:kg,inverseLerp:zg,lerp:Ta,damp:Vg,pingpong:Gg,smoothstep:Wg,smootherstep:Xg,randInt:qg,randFloat:Yg,randFloatSpread:Zg,seededRandom:$g,degToRad:Kg,radToDeg:Jg,isPowerOfTwo:jg,ceilPowerOfTwo:Qg,floorPowerOfTwo:e2,setQuaternionFromProperEuler:t2,normalize:Bn,denormalize:wo},_e=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ut(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ut(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Kt=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let c=i[r+0],l=i[r+1],h=i[r+2],f=i[r+3],p=s[o+0],u=s[o+1],g=s[o+2],v=s[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=f;return}if(a===1){e[t+0]=p,e[t+1]=u,e[t+2]=g,e[t+3]=v;return}if(f!==v||c!==p||l!==u||h!==g){let m=1-a,d=c*p+l*u+h*g+f*v,y=d>=0?1:-1,_=1-d*d;if(_>Number.EPSILON){let b=Math.sqrt(_),E=Math.atan2(b,d*y);m=Math.sin(m*E)/b,a=Math.sin(a*E)/b}let x=a*y;if(c=c*m+p*x,l=l*m+u*x,h=h*m+g*x,f=f*m+v*x,m===1-a){let b=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=b,l*=b,h*=b,f*=b}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,r,s,o){let a=i[r],c=i[r+1],l=i[r+2],h=i[r+3],f=s[o],p=s[o+1],u=s[o+2],g=s[o+3];return e[t]=a*g+h*f+c*u-l*p,e[t+1]=c*g+h*p+l*f-a*u,e[t+2]=l*g+h*u+a*p-c*f,e[t+3]=h*g-a*f-c*p-l*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(r/2),f=a(s/2),p=c(i/2),u=c(r/2),g=c(s/2);switch(o){case"XYZ":this._x=p*h*f+l*u*g,this._y=l*u*f-p*h*g,this._z=l*h*g+p*u*f,this._w=l*h*f-p*u*g;break;case"YXZ":this._x=p*h*f+l*u*g,this._y=l*u*f-p*h*g,this._z=l*h*g-p*u*f,this._w=l*h*f+p*u*g;break;case"ZXY":this._x=p*h*f-l*u*g,this._y=l*u*f+p*h*g,this._z=l*h*g+p*u*f,this._w=l*h*f-p*u*g;break;case"ZYX":this._x=p*h*f-l*u*g,this._y=l*u*f+p*h*g,this._z=l*h*g-p*u*f,this._w=l*h*f+p*u*g;break;case"YZX":this._x=p*h*f+l*u*g,this._y=l*u*f+p*h*g,this._z=l*h*g-p*u*f,this._w=l*h*f-p*u*g;break;case"XZY":this._x=p*h*f-l*u*g,this._y=l*u*f-p*h*g,this._z=l*h*g+p*u*f,this._w=l*h*f+p*u*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],f=t[10],p=i+a+f;if(p>0){let u=.5/Math.sqrt(p+1);this._w=.25/u,this._x=(h-c)*u,this._y=(s-l)*u,this._z=(o-r)*u}else if(i>a&&i>f){let u=2*Math.sqrt(1+i-a-f);this._w=(h-c)/u,this._x=.25*u,this._y=(r+o)/u,this._z=(s+l)/u}else if(a>f){let u=2*Math.sqrt(1+a-i-f);this._w=(s-l)/u,this._x=(r+o)/u,this._y=.25*u,this._z=(c+h)/u}else{let u=2*Math.sqrt(1+f-i-a);this._w=(o-r)/u,this._x=(s+l)/u,this._y=(c+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ut(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=i*h+o*a+r*l-s*c,this._y=r*h+o*c+s*a-i*l,this._z=s*h+o*l+i*c-r*a,this._w=o*h-i*a-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+i*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;let c=1-a*a;if(c<=Number.EPSILON){let u=1-t;return this._w=u*o+t*this._w,this._x=u*i+t*this._x,this._y=u*r+t*this._y,this._z=u*s+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),f=Math.sin((1-t)*h)/l,p=Math.sin(t*h)/l;return this._w=o*f+this._w*p,this._x=i*f+this._x*p,this._y=r*f+this._y*p,this._z=s*f+this._z*p,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(dp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(dp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*r-a*i),h=2*(a*t-s*r),f=2*(s*i-o*t);return this.x=t+c*l+o*f-a*h,this.y=i+c*h+a*l-s*f,this.z=r+c*f+s*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ut(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,c=t.z;return this.x=r*c-s*a,this.y=s*o-i*c,this.z=i*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return zu.copy(this).projectOnVector(e),this.sub(zu)}reflect(e){return this.sub(zu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ut(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},zu=new k,dp=new Kt,lt=class n{constructor(e,t,i,r,s,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,c,l)}set(e,t,i,r,s,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=r,h[2]=a,h[3]=t,h[4]=s,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],f=i[7],p=i[2],u=i[5],g=i[8],v=r[0],m=r[3],d=r[6],y=r[1],_=r[4],x=r[7],b=r[2],E=r[5],A=r[8];return s[0]=o*v+a*y+c*b,s[3]=o*m+a*_+c*E,s[6]=o*d+a*x+c*A,s[1]=l*v+h*y+f*b,s[4]=l*m+h*_+f*E,s[7]=l*d+h*x+f*A,s[2]=p*v+u*y+g*b,s[5]=p*m+u*_+g*E,s[8]=p*d+u*x+g*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-i*s*h+i*a*c+r*s*l-r*o*c}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],f=h*o-a*l,p=a*c-h*s,u=l*s-o*c,g=t*f+i*p+r*u;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=f*v,e[1]=(r*l-h*i)*v,e[2]=(a*i-r*o)*v,e[3]=p*v,e[4]=(h*t-r*c)*v,e[5]=(r*s-a*t)*v,e[6]=u*v,e[7]=(i*c-l*t)*v,e[8]=(o*t-i*s)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){let c=Math.cos(s),l=Math.sin(s);return this.set(i*c,i*l,-i*(c*o+l*a)+o+e,-r*l,r*c,-r*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Vu.makeScale(e,t)),this}rotate(e){return this.premultiply(Vu.makeRotation(-e)),this}translate(e,t){return this.premultiply(Vu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Vu=new lt;function zf(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function La(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function E0(){let n=La("canvas");return n.style.display="block",n}var pp={};function Ro(n){n in pp||(pp[n]=!0,console.warn(n))}function w0(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}var mp=new lt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),gp=new lt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function n2(){let n={enabled:!0,workingColorSpace:Ss,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Et&&(r.r=mr(r.r),r.g=mr(r.g),r.b=mr(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Et&&(r.r=So(r.r),r.g=So(r.g),r.b=So(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Er?Ia:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Ro("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Ro("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ss]:{primaries:e,whitePoint:i,transfer:Ia,toXYZ:mp,fromXYZ:gp,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:zt},outputColorSpaceConfig:{drawingBufferColorSpace:zt}},[zt]:{primaries:e,whitePoint:i,transfer:Et,toXYZ:mp,fromXYZ:gp,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:zt}}}),n}var xt=n2();function mr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function So(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var ho,ml=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{ho===void 0&&(ho=La("canvas")),ho.width=e.width,ho.height=e.height;let r=ho.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=ho}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=La("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=mr(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(mr(t[i]/255)*255):t[i]=mr(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},i2=0,Co=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:i2++}),this.uuid=Hs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Gu(r[o].image)):s.push(Gu(r[o]))}else s=Gu(r);i.url=s}return t||(e.images[this.uuid]=i),i}};function Gu(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?ml.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var r2=0,Wu=new k,On=class n extends xr{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Vr,r=Vr,s=St,o=Dt,a=Kn,c=fi,l=n.DEFAULT_ANISOTROPY,h=Er){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:r2++}),this.uuid=Hs(),this.name="",this.source=new Co(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new _e(0,0),this.repeat=new _e(1,1),this.center=new _e(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new lt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Wu).x}get height(){return this.source.getSize(Wu).y}get depth(){return this.source.getSize(Wu).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Pf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case $t:e.x=e.x-Math.floor(e.x);break;case Vr:e.x=e.x<0?0:1;break;case dl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case $t:e.y=e.y-Math.floor(e.y);break;case Vr:e.y=e.y<0?0:1;break;case dl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};On.DEFAULT_IMAGE=null;On.DEFAULT_MAPPING=Pf;On.DEFAULT_ANISOTROPY=1;var ct=class n{constructor(e=0,t=0,i=0,r=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,c=e.elements,l=c[0],h=c[4],f=c[8],p=c[1],u=c[5],g=c[9],v=c[2],m=c[6],d=c[10];if(Math.abs(h-p)<.01&&Math.abs(f-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+p)<.1&&Math.abs(f+v)<.1&&Math.abs(g+m)<.1&&Math.abs(l+u+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(l+1)/2,x=(u+1)/2,b=(d+1)/2,E=(h+p)/4,A=(f+v)/4,S=(g+m)/4;return _>x&&_>b?_<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(_),r=E/i,s=A/i):x>b?x<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(x),i=E/r,s=S/r):b<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(b),i=A/s,r=S/s),this.set(i,r,s,t),this}let y=Math.sqrt((m-g)*(m-g)+(f-v)*(f-v)+(p-h)*(p-h));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(f-v)/y,this.z=(p-h)/y,this.w=Math.acos((l+u+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this.w=ut(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this.w=ut(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ut(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},gl=class extends xr{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:St,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new ct(0,0,e,t),this.scissorTest=!1,this.viewport=new ct(0,0,e,t);let r={width:e,height:t,depth:i.depth},s=new On(r);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:St,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Co(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},tn=class extends gl{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Da=class extends On{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=$n,this.minFilter=$n,this.wrapR=Vr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Fa=class extends On{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=$n,this.minFilter=$n,this.wrapR=Vr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Ua=class extends tn{constructor(e=1,t=1,i=1,r={}){super(e,t,r),this.isWebGL3DRenderTarget=!0,this.depth=i,this.texture=new Fa(null,e,t,i),this._setTextureOptions(r),this.texture.isRenderTargetTexture=!0}},Yn=class{constructor(e=new k(1/0,1/0,1/0),t=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Di.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Di.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Di.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Di):Di.fromBufferAttribute(s,o),Di.applyMatrix4(e.matrixWorld),this.expandByPoint(Di);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),kc.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),kc.copy(i.boundingBox)),kc.applyMatrix4(e.matrixWorld),this.union(kc)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Di),Di.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ga),zc.subVectors(this.max,ga),uo.subVectors(e.a,ga),fo.subVectors(e.b,ga),po.subVectors(e.c,ga),Ur.subVectors(fo,uo),Nr.subVectors(po,fo),gs.subVectors(uo,po);let t=[0,-Ur.z,Ur.y,0,-Nr.z,Nr.y,0,-gs.z,gs.y,Ur.z,0,-Ur.x,Nr.z,0,-Nr.x,gs.z,0,-gs.x,-Ur.y,Ur.x,0,-Nr.y,Nr.x,0,-gs.y,gs.x,0];return!Xu(t,uo,fo,po,zc)||(t=[1,0,0,0,1,0,0,0,1],!Xu(t,uo,fo,po,zc))?!1:(Vc.crossVectors(Ur,Nr),t=[Vc.x,Vc.y,Vc.z],Xu(t,uo,fo,po,zc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Di).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Di).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(hr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),hr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),hr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),hr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),hr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),hr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),hr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),hr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(hr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},hr=[new k,new k,new k,new k,new k,new k,new k,new k],Di=new k,kc=new Yn,uo=new k,fo=new k,po=new k,Ur=new k,Nr=new k,gs=new k,ga=new k,zc=new k,Vc=new k,xs=new k;function Xu(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){xs.fromArray(n,s);let a=r.x*Math.abs(xs.x)+r.y*Math.abs(xs.y)+r.z*Math.abs(xs.z),c=e.dot(xs),l=t.dot(xs),h=i.dot(xs);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var s2=new Yn,xa=new k,qu=new k,Zn=class{constructor(e=new k,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):s2.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;xa.subVectors(e,this.center);let t=xa.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(xa,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(qu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(xa.copy(e.center).add(qu)),this.expandByPoint(xa.copy(e.center).sub(qu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ur=new k,Yu=new k,Gc=new k,Br=new k,Zu=new k,Wc=new k,$u=new k,xl=class{constructor(e=new k,t=new k(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ur)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ur.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ur.copy(this.origin).addScaledVector(this.direction,t),ur.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Yu.copy(e).add(t).multiplyScalar(.5),Gc.copy(t).sub(e).normalize(),Br.copy(this.origin).sub(Yu);let s=e.distanceTo(t)*.5,o=-this.direction.dot(Gc),a=Br.dot(this.direction),c=-Br.dot(Gc),l=Br.lengthSq(),h=Math.abs(1-o*o),f,p,u,g;if(h>0)if(f=o*c-a,p=o*a-c,g=s*h,f>=0)if(p>=-g)if(p<=g){let v=1/h;f*=v,p*=v,u=f*(f+o*p+2*a)+p*(o*f+p+2*c)+l}else p=s,f=Math.max(0,-(o*p+a)),u=-f*f+p*(p+2*c)+l;else p=-s,f=Math.max(0,-(o*p+a)),u=-f*f+p*(p+2*c)+l;else p<=-g?(f=Math.max(0,-(-o*s+a)),p=f>0?-s:Math.min(Math.max(-s,-c),s),u=-f*f+p*(p+2*c)+l):p<=g?(f=0,p=Math.min(Math.max(-s,-c),s),u=p*(p+2*c)+l):(f=Math.max(0,-(o*s+a)),p=f>0?s:Math.min(Math.max(-s,-c),s),u=-f*f+p*(p+2*c)+l);else p=o>0?-s:s,f=Math.max(0,-(o*p+a)),u=-f*f+p*(p+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(Yu).addScaledVector(Gc,p),u}intersectSphere(e,t){ur.subVectors(e.center,this.origin);let i=ur.dot(this.direction),r=ur.dot(ur)-i*i,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,c,l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,p=this.origin;return l>=0?(i=(e.min.x-p.x)*l,r=(e.max.x-p.x)*l):(i=(e.max.x-p.x)*l,r=(e.min.x-p.x)*l),h>=0?(s=(e.min.y-p.y)*h,o=(e.max.y-p.y)*h):(s=(e.max.y-p.y)*h,o=(e.min.y-p.y)*h),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),f>=0?(a=(e.min.z-p.z)*f,c=(e.max.z-p.z)*f):(a=(e.max.z-p.z)*f,c=(e.min.z-p.z)*f),i>c||a>r)||((a>i||i!==i)&&(i=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,ur)!==null}intersectTriangle(e,t,i,r,s){Zu.subVectors(t,e),Wc.subVectors(i,e),$u.crossVectors(Zu,Wc);let o=this.direction.dot($u),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Br.subVectors(this.origin,e);let c=a*this.direction.dot(Wc.crossVectors(Br,Wc));if(c<0)return null;let l=a*this.direction.dot(Zu.cross(Br));if(l<0||c+l>o)return null;let h=-a*Br.dot($u);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ke=class n{constructor(e,t,i,r,s,o,a,c,l,h,f,p,u,g,v,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,c,l,h,f,p,u,g,v,m)}set(e,t,i,r,s,o,a,c,l,h,f,p,u,g,v,m){let d=this.elements;return d[0]=e,d[4]=t,d[8]=i,d[12]=r,d[1]=s,d[5]=o,d[9]=a,d[13]=c,d[2]=l,d[6]=h,d[10]=f,d[14]=p,d[3]=u,d[7]=g,d[11]=v,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,r=1/mo.setFromMatrixColumn(e,0).length(),s=1/mo.setFromMatrixColumn(e,1).length(),o=1/mo.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(r),l=Math.sin(r),h=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){let p=o*h,u=o*f,g=a*h,v=a*f;t[0]=c*h,t[4]=-c*f,t[8]=l,t[1]=u+g*l,t[5]=p-v*l,t[9]=-a*c,t[2]=v-p*l,t[6]=g+u*l,t[10]=o*c}else if(e.order==="YXZ"){let p=c*h,u=c*f,g=l*h,v=l*f;t[0]=p+v*a,t[4]=g*a-u,t[8]=o*l,t[1]=o*f,t[5]=o*h,t[9]=-a,t[2]=u*a-g,t[6]=v+p*a,t[10]=o*c}else if(e.order==="ZXY"){let p=c*h,u=c*f,g=l*h,v=l*f;t[0]=p-v*a,t[4]=-o*f,t[8]=g+u*a,t[1]=u+g*a,t[5]=o*h,t[9]=v-p*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let p=o*h,u=o*f,g=a*h,v=a*f;t[0]=c*h,t[4]=g*l-u,t[8]=p*l+v,t[1]=c*f,t[5]=v*l+p,t[9]=u*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let p=o*c,u=o*l,g=a*c,v=a*l;t[0]=c*h,t[4]=v-p*f,t[8]=g*f+u,t[1]=f,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=u*f+g,t[10]=p-v*f}else if(e.order==="XZY"){let p=o*c,u=o*l,g=a*c,v=a*l;t[0]=c*h,t[4]=-f,t[8]=l*h,t[1]=p*f+v,t[5]=o*h,t[9]=u*f-g,t[2]=g*f-u,t[6]=a*h,t[10]=v*f+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(o2,e,a2)}lookAt(e,t,i){let r=this.elements;return ci.subVectors(e,t),ci.lengthSq()===0&&(ci.z=1),ci.normalize(),Or.crossVectors(i,ci),Or.lengthSq()===0&&(Math.abs(i.z)===1?ci.x+=1e-4:ci.z+=1e-4,ci.normalize(),Or.crossVectors(i,ci)),Or.normalize(),Xc.crossVectors(ci,Or),r[0]=Or.x,r[4]=Xc.x,r[8]=ci.x,r[1]=Or.y,r[5]=Xc.y,r[9]=ci.y,r[2]=Or.z,r[6]=Xc.z,r[10]=ci.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],f=i[5],p=i[9],u=i[13],g=i[2],v=i[6],m=i[10],d=i[14],y=i[3],_=i[7],x=i[11],b=i[15],E=r[0],A=r[4],S=r[8],w=r[12],M=r[1],T=r[5],R=r[9],I=r[13],P=r[2],D=r[6],B=r[10],V=r[14],L=r[3],G=r[7],N=r[11],O=r[15];return s[0]=o*E+a*M+c*P+l*L,s[4]=o*A+a*T+c*D+l*G,s[8]=o*S+a*R+c*B+l*N,s[12]=o*w+a*I+c*V+l*O,s[1]=h*E+f*M+p*P+u*L,s[5]=h*A+f*T+p*D+u*G,s[9]=h*S+f*R+p*B+u*N,s[13]=h*w+f*I+p*V+u*O,s[2]=g*E+v*M+m*P+d*L,s[6]=g*A+v*T+m*D+d*G,s[10]=g*S+v*R+m*B+d*N,s[14]=g*w+v*I+m*V+d*O,s[3]=y*E+_*M+x*P+b*L,s[7]=y*A+_*T+x*D+b*G,s[11]=y*S+_*R+x*B+b*N,s[15]=y*w+_*I+x*V+b*O,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],f=e[6],p=e[10],u=e[14],g=e[3],v=e[7],m=e[11],d=e[15];return g*(+s*c*f-r*l*f-s*a*p+i*l*p+r*a*u-i*c*u)+v*(+t*c*u-t*l*p+s*o*p-r*o*u+r*l*h-s*c*h)+m*(+t*l*f-t*a*u-s*o*f+i*o*u+s*a*h-i*l*h)+d*(-r*a*h-t*c*f+t*a*p+r*o*f-i*o*p+i*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],f=e[9],p=e[10],u=e[11],g=e[12],v=e[13],m=e[14],d=e[15],y=f*m*l-v*p*l+v*c*u-a*m*u-f*c*d+a*p*d,_=g*p*l-h*m*l-g*c*u+o*m*u+h*c*d-o*p*d,x=h*v*l-g*f*l+g*a*u-o*v*u-h*a*d+o*f*d,b=g*f*c-h*v*c-g*a*p+o*v*p+h*a*m-o*f*m,E=t*y+i*_+r*x+s*b;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/E;return e[0]=y*A,e[1]=(v*p*s-f*m*s-v*r*u+i*m*u+f*r*d-i*p*d)*A,e[2]=(a*m*s-v*c*s+v*r*l-i*m*l-a*r*d+i*c*d)*A,e[3]=(f*c*s-a*p*s-f*r*l+i*p*l+a*r*u-i*c*u)*A,e[4]=_*A,e[5]=(h*m*s-g*p*s+g*r*u-t*m*u-h*r*d+t*p*d)*A,e[6]=(g*c*s-o*m*s-g*r*l+t*m*l+o*r*d-t*c*d)*A,e[7]=(o*p*s-h*c*s+h*r*l-t*p*l-o*r*u+t*c*u)*A,e[8]=x*A,e[9]=(g*f*s-h*v*s-g*i*u+t*v*u+h*i*d-t*f*d)*A,e[10]=(o*v*s-g*a*s+g*i*l-t*v*l-o*i*d+t*a*d)*A,e[11]=(h*a*s-o*f*s-h*i*l+t*f*l+o*i*u-t*a*u)*A,e[12]=b*A,e[13]=(h*v*r-g*f*r+g*i*p-t*v*p-h*i*m+t*f*m)*A,e[14]=(g*a*r-o*v*r-g*i*c+t*v*c+o*i*m-t*a*m)*A,e[15]=(o*f*r-h*a*r+h*i*c-t*f*c-o*i*p+t*a*p)*A,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,c=e.z,l=s*o,h=s*a;return this.set(l*o+i,l*a-r*c,l*c+r*a,0,l*a+r*c,h*a+i,h*c-r*o,0,l*c-r*a,h*c+r*o,s*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,o=t._y,a=t._z,c=t._w,l=s+s,h=o+o,f=a+a,p=s*l,u=s*h,g=s*f,v=o*h,m=o*f,d=a*f,y=c*l,_=c*h,x=c*f,b=i.x,E=i.y,A=i.z;return r[0]=(1-(v+d))*b,r[1]=(u+x)*b,r[2]=(g-_)*b,r[3]=0,r[4]=(u-x)*E,r[5]=(1-(p+d))*E,r[6]=(m+y)*E,r[7]=0,r[8]=(g+_)*A,r[9]=(m-y)*A,r[10]=(1-(p+v))*A,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements,s=mo.set(r[0],r[1],r[2]).length(),o=mo.set(r[4],r[5],r[6]).length(),a=mo.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Fi.copy(this);let l=1/s,h=1/o,f=1/a;return Fi.elements[0]*=l,Fi.elements[1]*=l,Fi.elements[2]*=l,Fi.elements[4]*=h,Fi.elements[5]*=h,Fi.elements[6]*=h,Fi.elements[8]*=f,Fi.elements[9]*=f,Fi.elements[10]*=f,t.setFromRotationMatrix(Fi),i.x=s,i.y=o,i.z=a,this}makePerspective(e,t,i,r,s,o,a=_i,c=!1){let l=this.elements,h=2*s/(t-e),f=2*s/(i-r),p=(t+e)/(t-e),u=(i+r)/(i-r),g,v;if(c)g=s/(o-s),v=o*s/(o-s);else if(a===_i)g=-(o+s)/(o-s),v=-2*o*s/(o-s);else if(a===Pa)g=-o/(o-s),v=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=p,l[12]=0,l[1]=0,l[5]=f,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=_i,c=!1){let l=this.elements,h=2/(t-e),f=2/(i-r),p=-(t+e)/(t-e),u=-(i+r)/(i-r),g,v;if(c)g=1/(o-s),v=o/(o-s);else if(a===_i)g=-2/(o-s),v=-(o+s)/(o-s);else if(a===Pa)g=-1/(o-s),v=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=p,l[1]=0,l[5]=f,l[9]=0,l[13]=u,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},mo=new k,Fi=new ke,o2=new k(0,0,0),a2=new k(1,1,1),Or=new k,Xc=new k,ci=new k,xp=new ke,vp=new Kt,hn=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],h=r[9],f=r[2],p=r[6],u=r[10];switch(t){case"XYZ":this._y=Math.asin(ut(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(p,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ut(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(ut(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-ut(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(p,u),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ut(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-ut(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return xp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(xp,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return vp.setFromEuler(this),this.setFromQuaternion(vp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};hn.DEFAULT_ORDER="XYZ";var Na=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},c2=0,yp=new k,go=new Kt,fr=new ke,qc=new k,va=new k,l2=new k,h2=new Kt,_p=new k(1,0,0),bp=new k(0,1,0),Mp=new k(0,0,1),Ep={type:"added"},u2={type:"removed"},xo={type:"childadded",child:null},Ku={type:"childremoved",child:null},un=class n extends xr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:c2++}),this.uuid=Hs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new k,t=new hn,i=new Kt,r=new k(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new ke},normalMatrix:{value:new lt}}),this.matrix=new ke,this.matrixWorld=new ke,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Na,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return go.setFromAxisAngle(e,t),this.quaternion.multiply(go),this}rotateOnWorldAxis(e,t){return go.setFromAxisAngle(e,t),this.quaternion.premultiply(go),this}rotateX(e){return this.rotateOnAxis(_p,e)}rotateY(e){return this.rotateOnAxis(bp,e)}rotateZ(e){return this.rotateOnAxis(Mp,e)}translateOnAxis(e,t){return yp.copy(e).applyQuaternion(this.quaternion),this.position.add(yp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(_p,e)}translateY(e){return this.translateOnAxis(bp,e)}translateZ(e){return this.translateOnAxis(Mp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(fr.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?qc.copy(e):qc.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),va.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fr.lookAt(va,qc,this.up):fr.lookAt(qc,va,this.up),this.quaternion.setFromRotationMatrix(fr),r&&(fr.extractRotation(r.matrixWorld),go.setFromRotationMatrix(fr),this.quaternion.premultiply(go.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ep),xo.child=e,this.dispatchEvent(xo),xo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(u2),Ku.child=e,this.dispatchEvent(Ku),Ku.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),fr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),fr.multiply(e.parent.matrixWorld)),e.applyMatrix4(fr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ep),xo.child=e,this.dispatchEvent(xo),xo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(va,e,l2),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(va,h2,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let f=c[l];s(e.shapes,f)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(e.materials,this.material[c]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];r.animations.push(s(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),f=o(e.shapes),p=o(e.skeletons),u=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),p.length>0&&(i.skeletons=p),u.length>0&&(i.animations=u),g.length>0&&(i.nodes=g)}return i.object=r,i;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};un.DEFAULT_UP=new k(0,1,0);un.DEFAULT_MATRIX_AUTO_UPDATE=!0;un.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ui=new k,dr=new k,Ju=new k,pr=new k,vo=new k,yo=new k,wp=new k,ju=new k,Qu=new k,ef=new k,tf=new ct,nf=new ct,rf=new ct,zr=class n{constructor(e=new k,t=new k,i=new k){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Ui.subVectors(e,t),r.cross(Ui);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Ui.subVectors(r,t),dr.subVectors(i,t),Ju.subVectors(e,t);let o=Ui.dot(Ui),a=Ui.dot(dr),c=Ui.dot(Ju),l=dr.dot(dr),h=dr.dot(Ju),f=o*l-a*a;if(f===0)return s.set(0,0,0),null;let p=1/f,u=(l*c-a*h)*p,g=(o*h-a*c)*p;return s.set(1-u-g,g,u)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,pr)===null?!1:pr.x>=0&&pr.y>=0&&pr.x+pr.y<=1}static getInterpolation(e,t,i,r,s,o,a,c){return this.getBarycoord(e,t,i,r,pr)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,pr.x),c.addScaledVector(o,pr.y),c.addScaledVector(a,pr.z),c)}static getInterpolatedAttribute(e,t,i,r,s,o){return tf.setScalar(0),nf.setScalar(0),rf.setScalar(0),tf.fromBufferAttribute(e,t),nf.fromBufferAttribute(e,i),rf.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(tf,s.x),o.addScaledVector(nf,s.y),o.addScaledVector(rf,s.z),o}static isFrontFacing(e,t,i,r){return Ui.subVectors(i,t),dr.subVectors(e,t),Ui.cross(dr).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ui.subVectors(this.c,this.b),dr.subVectors(this.a,this.b),Ui.cross(dr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,o,a;vo.subVectors(r,i),yo.subVectors(s,i),ju.subVectors(e,i);let c=vo.dot(ju),l=yo.dot(ju);if(c<=0&&l<=0)return t.copy(i);Qu.subVectors(e,r);let h=vo.dot(Qu),f=yo.dot(Qu);if(h>=0&&f<=h)return t.copy(r);let p=c*f-h*l;if(p<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(i).addScaledVector(vo,o);ef.subVectors(e,s);let u=vo.dot(ef),g=yo.dot(ef);if(g>=0&&u<=g)return t.copy(s);let v=u*l-c*g;if(v<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(i).addScaledVector(yo,a);let m=h*g-u*f;if(m<=0&&f-h>=0&&u-g>=0)return wp.subVectors(s,r),a=(f-h)/(f-h+(u-g)),t.copy(r).addScaledVector(wp,a);let d=1/(m+v+p);return o=v*d,a=p*d,t.copy(i).addScaledVector(vo,o).addScaledVector(yo,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},S0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Hr={h:0,s:0,l:0},Yc={h:0,s:0,l:0};function sf(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Ue=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=zt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,xt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=xt.workingColorSpace){return this.r=e,this.g=t,this.b=i,xt.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=xt.workingColorSpace){if(e=kf(e,1),t=ut(t,0,1),i=ut(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=sf(o,s,e+1/3),this.g=sf(o,s,e),this.b=sf(o,s,e-1/3)}return xt.colorSpaceToWorking(this,r),this}setStyle(e,t=zt){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=zt){let i=S0[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=mr(e.r),this.g=mr(e.g),this.b=mr(e.b),this}copyLinearToSRGB(e){return this.r=So(e.r),this.g=So(e.g),this.b=So(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=zt){return xt.workingToColorSpace(Pn.copy(this),e),Math.round(ut(Pn.r*255,0,255))*65536+Math.round(ut(Pn.g*255,0,255))*256+Math.round(ut(Pn.b*255,0,255))}getHexString(e=zt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=xt.workingColorSpace){xt.workingToColorSpace(Pn.copy(this),t);let i=Pn.r,r=Pn.g,s=Pn.b,o=Math.max(i,r,s),a=Math.min(i,r,s),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let f=o-a;switch(l=h<=.5?f/(o+a):f/(2-o-a),o){case i:c=(r-s)/f+(r<s?6:0);break;case r:c=(s-i)/f+2;break;case s:c=(i-r)/f+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=xt.workingColorSpace){return xt.workingToColorSpace(Pn.copy(this),t),e.r=Pn.r,e.g=Pn.g,e.b=Pn.b,e}getStyle(e=zt){xt.workingToColorSpace(Pn.copy(this),e);let t=Pn.r,i=Pn.g,r=Pn.b;return e!==zt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Hr),this.setHSL(Hr.h+e,Hr.s+t,Hr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Hr),e.getHSL(Yc);let i=Ta(Hr.h,Yc.h,t),r=Ta(Hr.s,Yc.s,t),s=Ta(Hr.l,Yc.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Pn=new Ue;Ue.NAMES=S0;var f2=0,vr=class extends xr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:f2++}),this.uuid=Hs(),this.name="",this.type="Material",this.blending=Es,this.side=gr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ul,this.blendDst=fl,this.blendEquation=Gr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ue(0,0,0),this.blendAlpha=0,this.depthFunc=ws,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=yf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ms,this.stencilZFail=Ms,this.stencilZPass=Ms,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Es&&(i.blending=this.blending),this.side!==gr&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==ul&&(i.blendSrc=this.blendSrc),this.blendDst!==fl&&(i.blendDst=this.blendDst),this.blendEquation!==Gr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ws&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==yf&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ms&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ms&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ms&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let o=[];for(let a in s){let c=s[a];delete c.metadata,o.push(c)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},fn=class extends vr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.combine=Zl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Qt=new k,Zc=new _e,d2=0,it=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:d2++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=_f,this.updateRanges=[],this.gpuType=hi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Zc.fromBufferAttribute(this,t),Zc.applyMatrix3(e),this.setXY(t,Zc.x,Zc.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix3(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix4(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Qt.fromBufferAttribute(this,t),Qt.applyNormalMatrix(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Qt.fromBufferAttribute(this,t),Qt.transformDirection(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=wo(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Bn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=wo(t,this.array)),t}setX(e,t){return this.normalized&&(t=Bn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=wo(t,this.array)),t}setY(e,t){return this.normalized&&(t=Bn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=wo(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Bn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=wo(t,this.array)),t}setW(e,t){return this.normalized&&(t=Bn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Bn(t,this.array),i=Bn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=Bn(t,this.array),i=Bn(i,this.array),r=Bn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=Bn(t,this.array),i=Bn(i,this.array),r=Bn(r,this.array),s=Bn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==_f&&(e.usage=this.usage),e}};var Ba=class extends it{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Oa=class extends it{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Pe=class extends it{constructor(e,t,i){super(new Float32Array(e),t,i)}},p2=0,vi=new ke,of=new un,_o=new k,li=new Yn,ya=new Yn,ln=new k,et=class n extends xr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:p2++}),this.uuid=Hs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(zf(e)?Oa:Ba)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new lt().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return vi.makeRotationFromQuaternion(e),this.applyMatrix4(vi),this}rotateX(e){return vi.makeRotationX(e),this.applyMatrix4(vi),this}rotateY(e){return vi.makeRotationY(e),this.applyMatrix4(vi),this}rotateZ(e){return vi.makeRotationZ(e),this.applyMatrix4(vi),this}translate(e,t,i){return vi.makeTranslation(e,t,i),this.applyMatrix4(vi),this}scale(e,t,i){return vi.makeScale(e,t,i),this.applyMatrix4(vi),this}lookAt(e){return of.lookAt(e),of.updateMatrix(),this.applyMatrix4(of.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_o).negate(),this.translate(_o.x,_o.y,_o.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Pe(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Yn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];li.setFromBufferAttribute(s),this.morphTargetsRelative?(ln.addVectors(this.boundingBox.min,li.min),this.boundingBox.expandByPoint(ln),ln.addVectors(this.boundingBox.max,li.max),this.boundingBox.expandByPoint(ln)):(this.boundingBox.expandByPoint(li.min),this.boundingBox.expandByPoint(li.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Zn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){let i=this.boundingSphere.center;if(li.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];ya.setFromBufferAttribute(a),this.morphTargetsRelative?(ln.addVectors(li.min,ya.min),li.expandByPoint(ln),ln.addVectors(li.max,ya.max),li.expandByPoint(ln)):(li.expandByPoint(ya.min),li.expandByPoint(ya.max))}li.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)ln.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(ln));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)ln.fromBufferAttribute(a,l),c&&(_o.fromBufferAttribute(e,l),ln.add(_o)),r=Math.max(r,i.distanceToSquared(ln))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new it(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let S=0;S<i.count;S++)a[S]=new k,c[S]=new k;let l=new k,h=new k,f=new k,p=new _e,u=new _e,g=new _e,v=new k,m=new k;function d(S,w,M){l.fromBufferAttribute(i,S),h.fromBufferAttribute(i,w),f.fromBufferAttribute(i,M),p.fromBufferAttribute(s,S),u.fromBufferAttribute(s,w),g.fromBufferAttribute(s,M),h.sub(l),f.sub(l),u.sub(p),g.sub(p);let T=1/(u.x*g.y-g.x*u.y);isFinite(T)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(f,-u.y).multiplyScalar(T),m.copy(f).multiplyScalar(u.x).addScaledVector(h,-g.x).multiplyScalar(T),a[S].add(v),a[w].add(v),a[M].add(v),c[S].add(m),c[w].add(m),c[M].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let S=0,w=y.length;S<w;++S){let M=y[S],T=M.start,R=M.count;for(let I=T,P=T+R;I<P;I+=3)d(e.getX(I+0),e.getX(I+1),e.getX(I+2))}let _=new k,x=new k,b=new k,E=new k;function A(S){b.fromBufferAttribute(r,S),E.copy(b);let w=a[S];_.copy(w),_.sub(b.multiplyScalar(b.dot(w))).normalize(),x.crossVectors(E,w);let T=x.dot(c[S])<0?-1:1;o.setXYZW(S,_.x,_.y,_.z,T)}for(let S=0,w=y.length;S<w;++S){let M=y[S],T=M.start,R=M.count;for(let I=T,P=T+R;I<P;I+=3)A(e.getX(I+0)),A(e.getX(I+1)),A(e.getX(I+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new it(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let p=0,u=i.count;p<u;p++)i.setXYZ(p,0,0,0);let r=new k,s=new k,o=new k,a=new k,c=new k,l=new k,h=new k,f=new k;if(e)for(let p=0,u=e.count;p<u;p+=3){let g=e.getX(p+0),v=e.getX(p+1),m=e.getX(p+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,v),o.fromBufferAttribute(t,m),h.subVectors(o,s),f.subVectors(r,s),h.cross(f),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,v),l.fromBufferAttribute(i,m),a.add(h),c.add(h),l.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(v,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let p=0,u=t.count;p<u;p+=3)r.fromBufferAttribute(t,p+0),s.fromBufferAttribute(t,p+1),o.fromBufferAttribute(t,p+2),h.subVectors(o,s),f.subVectors(r,s),h.cross(f),i.setXYZ(p+0,h.x,h.y,h.z),i.setXYZ(p+1,h.x,h.y,h.z),i.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)ln.fromBufferAttribute(e,t),ln.normalize(),e.setXYZ(t,ln.x,ln.y,ln.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,f=a.normalized,p=new l.constructor(c.length*h),u=0,g=0;for(let v=0,m=c.length;v<m;v++){a.isInterleavedBufferAttribute?u=c[v]*a.data.stride+a.offset:u=c[v]*h;for(let d=0;d<h;d++)p[g++]=l[u++]}return new it(p,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let a in r){let c=r[a],l=e(c,i);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let c=[],l=s[a];for(let h=0,f=l.length;h<f;h++){let p=l[h],u=e(p,i);c.push(u)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let r={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let f=0,p=l.length;f<p;f++){let u=l[f];h.push(u.toJSON(e.data))}h.length>0&&(r[c]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let l in r){let h=r[l];this.setAttribute(l,h.clone(t))}let s=e.morphAttributes;for(let l in s){let h=[],f=s[l];for(let p=0,u=f.length;p<u;p++)h.push(f[p].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Sp=new ke,vs=new xl,$c=new Zn,Tp=new k,Kc=new k,Jc=new k,jc=new k,af=new k,Qc=new k,Ap=new k,el=new k,Ge=class extends un{constructor(e=new et,t=new fn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){Qc.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let h=a[c],f=s[c];h!==0&&(af.fromBufferAttribute(f,e),o?Qc.addScaledVector(af,h):Qc.addScaledVector(af.sub(t),h))}t.add(Qc)}return t}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),$c.copy(i.boundingSphere),$c.applyMatrix4(s),vs.copy(e.ray).recast(e.near),!($c.containsPoint(vs.origin)===!1&&(vs.intersectSphere($c,Tp)===null||vs.origin.distanceToSquared(Tp)>(e.far-e.near)**2))&&(Sp.copy(s).invert(),vs.copy(e.ray).applyMatrix4(Sp),!(i.boundingBox!==null&&vs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,vs)))}_computeIntersections(e,t,i){let r,s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,f=s.attributes.normal,p=s.groups,u=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=p.length;g<v;g++){let m=p[g],d=o[m.materialIndex],y=Math.max(m.start,u.start),_=Math.min(a.count,Math.min(m.start+m.count,u.start+u.count));for(let x=y,b=_;x<b;x+=3){let E=a.getX(x),A=a.getX(x+1),S=a.getX(x+2);r=tl(this,d,e,i,l,h,f,E,A,S),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,u.start),v=Math.min(a.count,u.start+u.count);for(let m=g,d=v;m<d;m+=3){let y=a.getX(m),_=a.getX(m+1),x=a.getX(m+2);r=tl(this,o,e,i,l,h,f,y,_,x),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,v=p.length;g<v;g++){let m=p[g],d=o[m.materialIndex],y=Math.max(m.start,u.start),_=Math.min(c.count,Math.min(m.start+m.count,u.start+u.count));for(let x=y,b=_;x<b;x+=3){let E=x,A=x+1,S=x+2;r=tl(this,d,e,i,l,h,f,E,A,S),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,u.start),v=Math.min(c.count,u.start+u.count);for(let m=g,d=v;m<d;m+=3){let y=m,_=m+1,x=m+2;r=tl(this,o,e,i,l,h,f,y,_,x),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};function m2(n,e,t,i,r,s,o,a){let c;if(e.side===yn?c=i.intersectTriangle(o,s,r,!0,a):c=i.intersectTriangle(r,s,o,e.side===gr,a),c===null)return null;el.copy(a),el.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(el);return l<t.near||l>t.far?null:{distance:l,point:el.clone(),object:n}}function tl(n,e,t,i,r,s,o,a,c,l){n.getVertexPosition(a,Kc),n.getVertexPosition(c,Jc),n.getVertexPosition(l,jc);let h=m2(n,e,t,i,Kc,Jc,jc,Ap);if(h){let f=new k;zr.getBarycoord(Ap,Kc,Jc,jc,f),r&&(h.uv=zr.getInterpolatedAttribute(r,a,c,l,f,new _e)),s&&(h.uv1=zr.getInterpolatedAttribute(s,a,c,l,f,new _e)),o&&(h.normal=zr.getInterpolatedAttribute(o,a,c,l,f,new k),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let p={a,b:c,c:l,normal:new k,materialIndex:0};zr.getNormal(Kc,Jc,jc,p.normal),h.face=p,h.barycoord=f}return h}var ht=class n extends et{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let c=[],l=[],h=[],f=[],p=0,u=0;g("z","y","x",-1,-1,i,t,e,o,s,0),g("z","y","x",1,-1,i,t,-e,o,s,1),g("x","z","y",1,1,e,i,t,r,o,2),g("x","z","y",1,-1,e,i,-t,r,o,3),g("x","y","z",1,-1,e,t,i,r,s,4),g("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(c),this.setAttribute("position",new Pe(l,3)),this.setAttribute("normal",new Pe(h,3)),this.setAttribute("uv",new Pe(f,2));function g(v,m,d,y,_,x,b,E,A,S,w){let M=x/A,T=b/S,R=x/2,I=b/2,P=E/2,D=A+1,B=S+1,V=0,L=0,G=new k;for(let N=0;N<B;N++){let O=N*T-I;for(let J=0;J<D;J++){let Y=J*M-R;G[v]=Y*y,G[m]=O*_,G[d]=P,l.push(G.x,G.y,G.z),G[v]=0,G[m]=0,G[d]=E>0?1:-1,h.push(G.x,G.y,G.z),f.push(J/A),f.push(1-N/S),V+=1}}for(let N=0;N<S;N++)for(let O=0;O<A;O++){let J=p+O+D*N,Y=p+O+D*(N+1),he=p+(O+1)+D*(N+1),fe=p+(O+1)+D*N;c.push(J,Y,fe),c.push(Y,he,fe),L+=6}a.addGroup(u,L,w),u+=L,p+=V}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function ks(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function Fn(n){let e={};for(let t=0;t<n.length;t++){let i=ks(n[t]);for(let r in i)e[r]=i[r]}return e}function g2(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Vf(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:xt.workingColorSpace}var Uh={clone:ks,merge:Fn},x2=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,v2=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,_t=class extends vr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=x2,this.fragmentShader=v2,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ks(e.uniforms),this.uniformsGroups=g2(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Ts=class extends un{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ke,this.projectionMatrix=new ke,this.projectionMatrixInverse=new ke,this.coordinateSystem=_i,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},kr=new k,Rp=new _e,Cp=new _e,Yt=class extends Ts{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ao*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Sa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ao*2*Math.atan(Math.tan(Sa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){kr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(kr.x,kr.y).multiplyScalar(-e/kr.z),kr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(kr.x,kr.y).multiplyScalar(-e/kr.z)}getViewSize(e,t){return this.getViewBounds(e,Rp,Cp),t.subVectors(Cp,Rp)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Sa*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,t-=o.offsetY*i/l,r*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},bo=-90,Mo=1,vl=class extends un{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Yt(bo,Mo,e,t);r.layers=this.layers,this.add(r);let s=new Yt(bo,Mo,e,t);s.layers=this.layers,this.add(s);let o=new Yt(bo,Mo,e,t);o.layers=this.layers,this.add(o);let a=new Yt(bo,Mo,e,t);a.layers=this.layers,this.add(a);let c=new Yt(bo,Mo,e,t);c.layers=this.layers,this.add(c);let l=new Yt(bo,Mo,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,c]=t;for(let l of t)this.remove(l);if(e===_i)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Pa)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,c,l,h]=this.children,f=e.getRenderTarget(),p=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,o),e.setRenderTarget(i,2,r),e.render(t,a),e.setRenderTarget(i,3,r),e.render(t,c),e.setRenderTarget(i,4,r),e.render(t,l),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,r),e.render(t,h),e.setRenderTarget(f,p,u),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Ha=class extends On{constructor(e=[],t=Ns,i,r,s,o,a,c,l,h){super(e,t,i,r,s,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},yl=class extends tn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Ha(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new ht(5,5,5),s=new _t({name:"CubemapFromEquirect",uniforms:ks(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:yn,blending:_r});s.uniforms.tEquirect.value=t;let o=new Ge(r,s),a=t.minFilter;return t.minFilter===Dt&&(t.minFilter=St),new vl(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}},ft=class extends un{constructor(){super(),this.isGroup=!0,this.type="Group"}},y2={type:"move"},Io=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ft,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ft,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ft,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,i),d=this._getHandJoint(l,v);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],p=h.position.distanceTo(f.position),u=.02,g=.005;l.inputState.pinching&&p>u+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&p<=u-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(y2)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new ft;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}};var Ni=class extends un{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hn,this.environmentIntensity=1,this.environmentRotation=new hn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Zt=class extends On{constructor(e=null,t=1,i=1,r,s,o,a,c,l=$n,h=$n,f,p){super(null,o,a,c,l,h,r,s,f,p),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Wr=class extends it{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Eo=new ke,Ip=new ke,nl=[],Pp=new Yn,_2=new ke,_a=new Ge,ba=new Zn,yr=class extends Ge{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Wr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,_2)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Yn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Eo),Pp.copy(e.boundingBox).applyMatrix4(Eo),this.boundingBox.union(Pp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Zn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Eo),ba.copy(e.boundingSphere).applyMatrix4(Eo),this.boundingSphere.union(ba)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(_a.geometry=this.geometry,_a.material=this.material,_a.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ba.copy(this.boundingSphere),ba.applyMatrix4(i),e.ray.intersectsSphere(ba)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Eo),Ip.multiplyMatrices(i,Eo),_a.matrixWorld=Ip,_a.raycast(e,nl);for(let o=0,a=nl.length;o<a;o++){let c=nl[o];c.instanceId=s,c.object=this,t.push(c)}nl.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Wr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Zt(new Float32Array(r*this.count),r,this.count,nh,hi));let s=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=r*e;s[c]=a,s.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},cf=new k,b2=new k,M2=new lt,yi=class{constructor(e=new k(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=cf.subVectors(i,t).cross(b2.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(cf),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||M2.getNormalMatrix(e),r=this.coplanarPoint(cf).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ys=new Zn,E2=new _e(.5,.5),il=new k,Xr=class{constructor(e=new yi,t=new yi,i=new yi,r=new yi,s=new yi,o=new yi){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=_i,i=!1){let r=this.planes,s=e.elements,o=s[0],a=s[1],c=s[2],l=s[3],h=s[4],f=s[5],p=s[6],u=s[7],g=s[8],v=s[9],m=s[10],d=s[11],y=s[12],_=s[13],x=s[14],b=s[15];if(r[0].setComponents(l-o,u-h,d-g,b-y).normalize(),r[1].setComponents(l+o,u+h,d+g,b+y).normalize(),r[2].setComponents(l+a,u+f,d+v,b+_).normalize(),r[3].setComponents(l-a,u-f,d-v,b-_).normalize(),i)r[4].setComponents(c,p,m,x).normalize(),r[5].setComponents(l-c,u-p,d-m,b-x).normalize();else if(r[4].setComponents(l-c,u-p,d-m,b-x).normalize(),t===_i)r[5].setComponents(l+c,u+p,d+m,b+x).normalize();else if(t===Pa)r[5].setComponents(c,p,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ys.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ys.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ys)}intersectsSprite(e){ys.center.set(0,0,0);let t=E2.distanceTo(e.center);return ys.radius=.7071067811865476+t,ys.applyMatrix4(e.matrixWorld),this.intersectsSphere(ys)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(il.x=r.normal.x>0?e.max.x:e.min.x,il.y=r.normal.y>0?e.max.y:e.min.y,il.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(il)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},$i=new ke,Ki=new Xr,_l=class n{constructor(){this.coordinateSystem=_i}intersectsObject(e,t){if(!t.isArrayCamera||t.cameras.length===0)return!1;for(let i=0;i<t.cameras.length;i++){let r=t.cameras[i];if($i.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),Ki.setFromProjectionMatrix($i,r.coordinateSystem,r.reversedDepth),Ki.intersectsObject(e))return!0}return!1}intersectsSprite(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let i=0;i<t.cameras.length;i++){let r=t.cameras[i];if($i.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),Ki.setFromProjectionMatrix($i,r.coordinateSystem,r.reversedDepth),Ki.intersectsSprite(e))return!0}return!1}intersectsSphere(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let i=0;i<t.cameras.length;i++){let r=t.cameras[i];if($i.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),Ki.setFromProjectionMatrix($i,r.coordinateSystem,r.reversedDepth),Ki.intersectsSphere(e))return!0}return!1}intersectsBox(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let i=0;i<t.cameras.length;i++){let r=t.cameras[i];if($i.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),Ki.setFromProjectionMatrix($i,r.coordinateSystem,r.reversedDepth),Ki.intersectsBox(e))return!0}return!1}containsPoint(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let i=0;i<t.cameras.length;i++){let r=t.cameras[i];if($i.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),Ki.setFromProjectionMatrix($i,r.coordinateSystem,r.reversedDepth),Ki.containsPoint(e))return!0}return!1}clone(){return new n}};function lf(n,e){return n-e}function w2(n,e){return n.z-e.z}function S2(n,e){return e.z-n.z}var bf=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,i,r){let s=this.pool,o=this.list;this.index>=s.length&&s.push({start:-1,count:-1,z:-1,index:-1});let a=s[this.index];o.push(a),this.index++,a.start=e,a.count=t,a.z=i,a.index=r}reset(){this.list.length=0,this.index=0}},qn=new ke,T2=new Ue(1,1,1),Lp=new Xr,A2=new _l,rl=new Yn,_s=new Zn,Ma=new k,Dp=new k,R2=new k,hf=new bf,Ln=new Ge,sl=[];function C2(n,e,t=0){let i=e.itemSize;if(n.isInterleavedBufferAttribute||n.array.constructor!==e.array.constructor){let r=n.count;for(let s=0;s<r;s++)for(let o=0;o<i;o++)e.setComponent(s+t,o,n.getComponent(s,o))}else e.array.set(n.array,t*i);e.needsUpdate=!0}function bs(n,e){if(n.constructor!==e.constructor){let t=Math.min(n.length,e.length);for(let i=0;i<t;i++)e[i]=n[i]}else{let t=Math.min(n.length,e.length);e.set(new n.constructor(n.buffer,0,t))}}var ka=class extends Ge{constructor(e,t,i=t*2,r){super(new et,r),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=e,this._maxVertexCount=t,this._maxIndexCount=i,this._multiDrawCounts=new Int32Array(e),this._multiDrawStarts=new Int32Array(e),this._multiDrawCount=0,this._multiDrawInstances=null,this._matricesTexture=null,this._indirectTexture=null,this._colorsTexture=null,this._initMatricesTexture(),this._initIndirectTexture()}get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}_initMatricesTexture(){let e=Math.sqrt(this._maxInstanceCount*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4),i=new Zt(t,e,e,Kn,hi);this._matricesTexture=i}_initIndirectTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Uint32Array(e*e),i=new Zt(t,e,e,nc,Mr);this._indirectTexture=i}_initColorsTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Float32Array(e*e*4).fill(1),i=new Zt(t,e,e,Kn,hi);i.colorSpace=xt.workingColorSpace,this._colorsTexture=i}_initializeGeometry(e){let t=this.geometry,i=this._maxVertexCount,r=this._maxIndexCount;if(this._geometryInitialized===!1){for(let s in e.attributes){let o=e.getAttribute(s),{array:a,itemSize:c,normalized:l}=o,h=new a.constructor(i*c),f=new it(h,c,l);t.setAttribute(s,f)}if(e.getIndex()!==null){let s=i>65535?new Uint32Array(r):new Uint16Array(r);t.setIndex(new it(s,1))}this._geometryInitialized=!0}}_validateGeometry(e){let t=this.geometry;if(!!e.getIndex()!=!!t.getIndex())throw new Error('THREE.BatchedMesh: All geometries must consistently have "index".');for(let i in t.attributes){if(!e.hasAttribute(i))throw new Error(`THREE.BatchedMesh: Added geometry missing "${i}". All geometries must have consistent attributes.`);let r=e.getAttribute(i),s=t.getAttribute(i);if(r.itemSize!==s.itemSize||r.normalized!==s.normalized)throw new Error("THREE.BatchedMesh: All attributes must have a consistent itemSize and normalized value.")}}validateInstanceId(e){let t=this._instanceInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid instanceId ${e}. Instance is either out of range or has been deleted.`)}validateGeometryId(e){let t=this._geometryInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid geometryId ${e}. Geometry is either out of range or has been deleted.`)}setCustomSort(e){return this.customSort=e,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Yn);let e=this.boundingBox,t=this._instanceInfo;e.makeEmpty();for(let i=0,r=t.length;i<r;i++){if(t[i].active===!1)continue;let s=t[i].geometryIndex;this.getMatrixAt(i,qn),this.getBoundingBoxAt(s,rl).applyMatrix4(qn),e.union(rl)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Zn);let e=this.boundingSphere,t=this._instanceInfo;e.makeEmpty();for(let i=0,r=t.length;i<r;i++){if(t[i].active===!1)continue;let s=t[i].geometryIndex;this.getMatrixAt(i,qn),this.getBoundingSphereAt(s,_s).applyMatrix4(qn),e.union(_s)}}addInstance(e){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("THREE.BatchedMesh: Maximum item count reached.");let i={visible:!0,active:!0,geometryIndex:e},r=null;this._availableInstanceIds.length>0?(this._availableInstanceIds.sort(lf),r=this._availableInstanceIds.shift(),this._instanceInfo[r]=i):(r=this._instanceInfo.length,this._instanceInfo.push(i));let s=this._matricesTexture;qn.identity().toArray(s.image.data,r*16),s.needsUpdate=!0;let o=this._colorsTexture;return o&&(T2.toArray(o.image.data,r*4),o.needsUpdate=!0),this._visibilityChanged=!0,r}addGeometry(e,t=-1,i=-1){this._initializeGeometry(e),this._validateGeometry(e);let r={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},s=this._geometryInfo;r.vertexStart=this._nextVertexStart,r.reservedVertexCount=t===-1?e.getAttribute("position").count:t;let o=e.getIndex();if(o!==null&&(r.indexStart=this._nextIndexStart,r.reservedIndexCount=i===-1?o.count:i),r.indexStart!==-1&&r.indexStart+r.reservedIndexCount>this._maxIndexCount||r.vertexStart+r.reservedVertexCount>this._maxVertexCount)throw new Error("THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.");let c;return this._availableGeometryIds.length>0?(this._availableGeometryIds.sort(lf),c=this._availableGeometryIds.shift(),s[c]=r):(c=this._geometryCount,this._geometryCount++,s.push(r)),this.setGeometryAt(c,e),this._nextIndexStart=r.indexStart+r.reservedIndexCount,this._nextVertexStart=r.vertexStart+r.reservedVertexCount,c}setGeometryAt(e,t){if(e>=this._geometryCount)throw new Error("THREE.BatchedMesh: Maximum geometry count reached.");this._validateGeometry(t);let i=this.geometry,r=i.getIndex()!==null,s=i.getIndex(),o=t.getIndex(),a=this._geometryInfo[e];if(r&&o.count>a.reservedIndexCount||t.attributes.position.count>a.reservedVertexCount)throw new Error("THREE.BatchedMesh: Reserved space not large enough for provided geometry.");let c=a.vertexStart,l=a.reservedVertexCount;a.vertexCount=t.getAttribute("position").count;for(let h in i.attributes){let f=t.getAttribute(h),p=i.getAttribute(h);C2(f,p,c);let u=f.itemSize;for(let g=f.count,v=l;g<v;g++){let m=c+g;for(let d=0;d<u;d++)p.setComponent(m,d,0)}p.needsUpdate=!0,p.addUpdateRange(c*u,l*u)}if(r){let h=a.indexStart,f=a.reservedIndexCount;a.indexCount=t.getIndex().count;for(let p=0;p<o.count;p++)s.setX(h+p,c+o.getX(p));for(let p=o.count,u=f;p<u;p++)s.setX(h+p,c);s.needsUpdate=!0,s.addUpdateRange(h,a.reservedIndexCount)}return a.start=r?a.indexStart:a.vertexStart,a.count=r?a.indexCount:a.vertexCount,a.boundingBox=null,t.boundingBox!==null&&(a.boundingBox=t.boundingBox.clone()),a.boundingSphere=null,t.boundingSphere!==null&&(a.boundingSphere=t.boundingSphere.clone()),this._visibilityChanged=!0,e}deleteGeometry(e){let t=this._geometryInfo;if(e>=t.length||t[e].active===!1)return this;let i=this._instanceInfo;for(let r=0,s=i.length;r<s;r++)i[r].active&&i[r].geometryIndex===e&&this.deleteInstance(r);return t[e].active=!1,this._availableGeometryIds.push(e),this._visibilityChanged=!0,this}deleteInstance(e){return this.validateInstanceId(e),this._instanceInfo[e].active=!1,this._availableInstanceIds.push(e),this._visibilityChanged=!0,this}optimize(){let e=0,t=0,i=this._geometryInfo,r=i.map((o,a)=>a).sort((o,a)=>i[o].vertexStart-i[a].vertexStart),s=this.geometry;for(let o=0,a=i.length;o<a;o++){let c=r[o],l=i[c];if(l.active!==!1){if(s.index!==null){if(l.indexStart!==t){let{indexStart:h,vertexStart:f,reservedIndexCount:p}=l,u=s.index,g=u.array,v=e-f;for(let m=h;m<h+p;m++)g[m]=g[m]+v;u.array.copyWithin(t,h,h+p),u.addUpdateRange(t,p),l.indexStart=t}t+=l.reservedIndexCount}if(l.vertexStart!==e){let{vertexStart:h,reservedVertexCount:f}=l,p=s.attributes;for(let u in p){let g=p[u],{array:v,itemSize:m}=g;v.copyWithin(e*m,h*m,(h+f)*m),g.addUpdateRange(e*m,f*m)}l.vertexStart=e}e+=l.reservedVertexCount,l.start=s.index?l.indexStart:l.vertexStart,this._nextIndexStart=s.index?l.indexStart+l.reservedIndexCount:0,this._nextVertexStart=l.vertexStart+l.reservedVertexCount}}return this}getBoundingBoxAt(e,t){if(e>=this._geometryCount)return null;let i=this.geometry,r=this._geometryInfo[e];if(r.boundingBox===null){let s=new Yn,o=i.index,a=i.attributes.position;for(let c=r.start,l=r.start+r.count;c<l;c++){let h=c;o&&(h=o.getX(h)),s.expandByPoint(Ma.fromBufferAttribute(a,h))}r.boundingBox=s}return t.copy(r.boundingBox),t}getBoundingSphereAt(e,t){if(e>=this._geometryCount)return null;let i=this.geometry,r=this._geometryInfo[e];if(r.boundingSphere===null){let s=new Zn;this.getBoundingBoxAt(e,rl),rl.getCenter(s.center);let o=i.index,a=i.attributes.position,c=0;for(let l=r.start,h=r.start+r.count;l<h;l++){let f=l;o&&(f=o.getX(f)),Ma.fromBufferAttribute(a,f),c=Math.max(c,s.center.distanceToSquared(Ma))}s.radius=Math.sqrt(c),r.boundingSphere=s}return t.copy(r.boundingSphere),t}setMatrixAt(e,t){this.validateInstanceId(e);let i=this._matricesTexture,r=this._matricesTexture.image.data;return t.toArray(r,e*16),i.needsUpdate=!0,this}getMatrixAt(e,t){return this.validateInstanceId(e),t.fromArray(this._matricesTexture.image.data,e*16)}setColorAt(e,t){return this.validateInstanceId(e),this._colorsTexture===null&&this._initColorsTexture(),t.toArray(this._colorsTexture.image.data,e*4),this._colorsTexture.needsUpdate=!0,this}getColorAt(e,t){return this.validateInstanceId(e),t.fromArray(this._colorsTexture.image.data,e*4)}setVisibleAt(e,t){return this.validateInstanceId(e),this._instanceInfo[e].visible===t?this:(this._instanceInfo[e].visible=t,this._visibilityChanged=!0,this)}getVisibleAt(e){return this.validateInstanceId(e),this._instanceInfo[e].visible}setGeometryIdAt(e,t){return this.validateInstanceId(e),this.validateGeometryId(t),this._instanceInfo[e].geometryIndex=t,this}getGeometryIdAt(e){return this.validateInstanceId(e),this._instanceInfo[e].geometryIndex}getGeometryRangeAt(e,t={}){this.validateGeometryId(e);let i=this._geometryInfo[e];return t.vertexStart=i.vertexStart,t.vertexCount=i.vertexCount,t.reservedVertexCount=i.reservedVertexCount,t.indexStart=i.indexStart,t.indexCount=i.indexCount,t.reservedIndexCount=i.reservedIndexCount,t.start=i.start,t.count=i.count,t}setInstanceCount(e){let t=this._availableInstanceIds,i=this._instanceInfo;for(t.sort(lf);t[t.length-1]===i.length-1;)i.pop(),t.pop();if(e<i.length)throw new Error(`BatchedMesh: Instance ids outside the range ${e} are being used. Cannot shrink instance count.`);let r=new Int32Array(e),s=new Int32Array(e);bs(this._multiDrawCounts,r),bs(this._multiDrawStarts,s),this._multiDrawCounts=r,this._multiDrawStarts=s,this._maxInstanceCount=e;let o=this._indirectTexture,a=this._matricesTexture,c=this._colorsTexture;o.dispose(),this._initIndirectTexture(),bs(o.image.data,this._indirectTexture.image.data),a.dispose(),this._initMatricesTexture(),bs(a.image.data,this._matricesTexture.image.data),c&&(c.dispose(),this._initColorsTexture(),bs(c.image.data,this._colorsTexture.image.data))}setGeometrySize(e,t){let i=[...this._geometryInfo].filter(a=>a.active);if(Math.max(...i.map(a=>a.vertexStart+a.reservedVertexCount))>e)throw new Error(`BatchedMesh: Geometry vertex values are being used outside the range ${t}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...i.map(c=>c.indexStart+c.reservedIndexCount))>t)throw new Error(`BatchedMesh: Geometry index values are being used outside the range ${t}. Cannot shrink further.`);let s=this.geometry;s.dispose(),this._maxVertexCount=e,this._maxIndexCount=t,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new et,this._initializeGeometry(s));let o=this.geometry;s.index&&bs(s.index.array,o.index.array);for(let a in s.attributes)bs(s.attributes[a].array,o.attributes[a].array)}raycast(e,t){let i=this._instanceInfo,r=this._geometryInfo,s=this.matrixWorld,o=this.geometry;Ln.material=this.material,Ln.geometry.index=o.index,Ln.geometry.attributes=o.attributes,Ln.geometry.boundingBox===null&&(Ln.geometry.boundingBox=new Yn),Ln.geometry.boundingSphere===null&&(Ln.geometry.boundingSphere=new Zn);for(let a=0,c=i.length;a<c;a++){if(!i[a].visible||!i[a].active)continue;let l=i[a].geometryIndex,h=r[l];Ln.geometry.setDrawRange(h.start,h.count),this.getMatrixAt(a,Ln.matrixWorld).premultiply(s),this.getBoundingBoxAt(l,Ln.geometry.boundingBox),this.getBoundingSphereAt(l,Ln.geometry.boundingSphere),Ln.raycast(e,sl);for(let f=0,p=sl.length;f<p;f++){let u=sl[f];u.object=this,u.batchId=a,t.push(u)}sl.length=0}Ln.material=null,Ln.geometry.index=null,Ln.geometry.attributes={},Ln.geometry.setDrawRange(0,1/0)}copy(e){return super.copy(e),this.geometry=e.geometry.clone(),this.perObjectFrustumCulled=e.perObjectFrustumCulled,this.sortObjects=e.sortObjects,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this._geometryInfo=e._geometryInfo.map(t=>({...t,boundingBox:t.boundingBox!==null?t.boundingBox.clone():null,boundingSphere:t.boundingSphere!==null?t.boundingSphere.clone():null})),this._instanceInfo=e._instanceInfo.map(t=>({...t})),this._availableInstanceIds=e._availableInstanceIds.slice(),this._availableGeometryIds=e._availableGeometryIds.slice(),this._nextIndexStart=e._nextIndexStart,this._nextVertexStart=e._nextVertexStart,this._geometryCount=e._geometryCount,this._maxInstanceCount=e._maxInstanceCount,this._maxVertexCount=e._maxVertexCount,this._maxIndexCount=e._maxIndexCount,this._geometryInitialized=e._geometryInitialized,this._multiDrawCounts=e._multiDrawCounts.slice(),this._multiDrawStarts=e._multiDrawStarts.slice(),this._indirectTexture=e._indirectTexture.clone(),this._indirectTexture.image.data=this._indirectTexture.image.data.slice(),this._matricesTexture=e._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),this._colorsTexture!==null&&(this._colorsTexture=e._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()),this}dispose(){this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null)}onBeforeRender(e,t,i,r,s){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let o=r.getIndex(),a=o===null?1:o.array.BYTES_PER_ELEMENT,c=this._instanceInfo,l=this._multiDrawStarts,h=this._multiDrawCounts,f=this._geometryInfo,p=this.perObjectFrustumCulled,u=this._indirectTexture,g=u.image.data,v=i.isArrayCamera?A2:Lp;p&&!i.isArrayCamera&&(qn.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse).multiply(this.matrixWorld),Lp.setFromProjectionMatrix(qn,i.coordinateSystem,i.reversedDepth));let m=0;if(this.sortObjects){qn.copy(this.matrixWorld).invert(),Ma.setFromMatrixPosition(i.matrixWorld).applyMatrix4(qn),Dp.set(0,0,-1).transformDirection(i.matrixWorld).transformDirection(qn);for(let _=0,x=c.length;_<x;_++)if(c[_].visible&&c[_].active){let b=c[_].geometryIndex;this.getMatrixAt(_,qn),this.getBoundingSphereAt(b,_s).applyMatrix4(qn);let E=!1;if(p&&(E=!v.intersectsSphere(_s,i)),!E){let A=f[b],S=R2.subVectors(_s.center,Ma).dot(Dp);hf.push(A.start,A.count,S,_)}}let d=hf.list,y=this.customSort;y===null?d.sort(s.transparent?S2:w2):y.call(this,d,i);for(let _=0,x=d.length;_<x;_++){let b=d[_];l[m]=b.start*a,h[m]=b.count,g[m]=b.index,m++}hf.reset()}else for(let d=0,y=c.length;d<y;d++)if(c[d].visible&&c[d].active){let _=c[d].geometryIndex,x=!1;if(p&&(this.getMatrixAt(d,qn),this.getBoundingSphereAt(_,_s).applyMatrix4(qn),x=!v.intersectsSphere(_s,i)),!x){let b=f[_];l[m]=b.start*a,h[m]=b.count,g[m]=d,m++}}u.needsUpdate=!0,this._multiDrawCount=m,this._visibilityChanged=!1}onBeforeShadow(e,t,i,r,s,o){this.onBeforeRender(e,null,r,s,o)}};var Bi=class extends On{constructor(e,t,i,r,s,o,a,c,l){super(e,t,i,r,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},za=class extends On{constructor(e,t,i=Mr,r,s,o,a=$n,c=$n,l,h=To,f=1){if(h!==To&&h!==Oo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:e,height:t,depth:f};super(p,r,s,o,a,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Co(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Va=class extends On{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},As=class n extends et{constructor(e=1,t=1,i=4,r=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:r,heightSegments:s},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),r=Math.max(3,Math.floor(r)),s=Math.max(1,Math.floor(s));let o=[],a=[],c=[],l=[],h=t/2,f=Math.PI/2*e,p=t,u=2*f+p,g=i*2+s,v=r+1,m=new k,d=new k;for(let y=0;y<=g;y++){let _=0,x=0,b=0,E=0;if(y<=i){let w=y/i,M=w*Math.PI/2;x=-h-e*Math.cos(M),b=e*Math.sin(M),E=-e*Math.cos(M),_=w*f}else if(y<=i+s){let w=(y-i)/s;x=-h+w*t,b=e,E=0,_=f+w*p}else{let w=(y-i-s)/i,M=w*Math.PI/2;x=h+e*Math.sin(M),b=e*Math.cos(M),E=e*Math.sin(M),_=f+p+w*f}let A=Math.max(0,Math.min(1,_/u)),S=0;y===0?S=.5/r:y===g&&(S=-.5/r);for(let w=0;w<=r;w++){let M=w/r,T=M*Math.PI*2,R=Math.sin(T),I=Math.cos(T);d.x=-b*I,d.y=x,d.z=b*R,a.push(d.x,d.y,d.z),m.set(-b*I,E,b*R),m.normalize(),c.push(m.x,m.y,m.z),l.push(M+S,A)}if(y>0){let w=(y-1)*v;for(let M=0;M<r;M++){let T=w+M,R=w+M+1,I=y*v+M,P=y*v+M+1;o.push(T,R,I),o.push(R,P,I)}}}this.setIndex(o),this.setAttribute("position",new Pe(a,3)),this.setAttribute("normal",new Pe(c,3)),this.setAttribute("uv",new Pe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Oi=class n extends et{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);let s=[],o=[],a=[],c=[],l=new k,h=new _e;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let f=0,p=3;f<=t;f++,p+=3){let u=i+f/t*r;l.x=e*Math.cos(u),l.y=e*Math.sin(u),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[p]/e+1)/2,h.y=(o[p+1]/e+1)/2,c.push(h.x,h.y)}for(let f=1;f<=t;f++)s.push(f,f+1,0);this.setIndex(s),this.setAttribute("position",new Pe(o,3)),this.setAttribute("normal",new Pe(a,3)),this.setAttribute("uv",new Pe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Rt=class n extends et{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};let l=this;r=Math.floor(r),s=Math.floor(s);let h=[],f=[],p=[],u=[],g=0,v=[],m=i/2,d=0;y(),o===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new Pe(f,3)),this.setAttribute("normal",new Pe(p,3)),this.setAttribute("uv",new Pe(u,2));function y(){let x=new k,b=new k,E=0,A=(t-e)/i;for(let S=0;S<=s;S++){let w=[],M=S/s,T=M*(t-e)+e;for(let R=0;R<=r;R++){let I=R/r,P=I*c+a,D=Math.sin(P),B=Math.cos(P);b.x=T*D,b.y=-M*i+m,b.z=T*B,f.push(b.x,b.y,b.z),x.set(D,A,B).normalize(),p.push(x.x,x.y,x.z),u.push(I,1-M),w.push(g++)}v.push(w)}for(let S=0;S<r;S++)for(let w=0;w<s;w++){let M=v[w][S],T=v[w+1][S],R=v[w+1][S+1],I=v[w][S+1];(e>0||w!==0)&&(h.push(M,T,I),E+=3),(t>0||w!==s-1)&&(h.push(T,R,I),E+=3)}l.addGroup(d,E,0),d+=E}function _(x){let b=g,E=new _e,A=new k,S=0,w=x===!0?e:t,M=x===!0?1:-1;for(let R=1;R<=r;R++)f.push(0,m*M,0),p.push(0,M,0),u.push(.5,.5),g++;let T=g;for(let R=0;R<=r;R++){let P=R/r*c+a,D=Math.cos(P),B=Math.sin(P);A.x=w*B,A.y=m*M,A.z=w*D,f.push(A.x,A.y,A.z),p.push(0,M,0),E.x=D*.5+.5,E.y=B*.5*M+.5,u.push(E.x,E.y),g++}for(let R=0;R<r;R++){let I=b+R,P=T+R;x===!0?h.push(P,P+1,I):h.push(P+1,P,I),S+=3}l.addGroup(d,S,x===!0?1:2),d+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var bl=class n extends et{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};let s=[],o=[];a(r),l(i),h(),this.setAttribute("position",new Pe(s,3)),this.setAttribute("normal",new Pe(s.slice(),3)),this.setAttribute("uv",new Pe(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let _=new k,x=new k,b=new k;for(let E=0;E<t.length;E+=3)u(t[E+0],_),u(t[E+1],x),u(t[E+2],b),c(_,x,b,y)}function c(y,_,x,b){let E=b+1,A=[];for(let S=0;S<=E;S++){A[S]=[];let w=y.clone().lerp(x,S/E),M=_.clone().lerp(x,S/E),T=E-S;for(let R=0;R<=T;R++)R===0&&S===E?A[S][R]=w:A[S][R]=w.clone().lerp(M,R/T)}for(let S=0;S<E;S++)for(let w=0;w<2*(E-S)-1;w++){let M=Math.floor(w/2);w%2===0?(p(A[S][M+1]),p(A[S+1][M]),p(A[S][M])):(p(A[S][M+1]),p(A[S+1][M+1]),p(A[S+1][M]))}}function l(y){let _=new k;for(let x=0;x<s.length;x+=3)_.x=s[x+0],_.y=s[x+1],_.z=s[x+2],_.normalize().multiplyScalar(y),s[x+0]=_.x,s[x+1]=_.y,s[x+2]=_.z}function h(){let y=new k;for(let _=0;_<s.length;_+=3){y.x=s[_+0],y.y=s[_+1],y.z=s[_+2];let x=m(y)/2/Math.PI+.5,b=d(y)/Math.PI+.5;o.push(x,1-b)}g(),f()}function f(){for(let y=0;y<o.length;y+=6){let _=o[y+0],x=o[y+2],b=o[y+4],E=Math.max(_,x,b),A=Math.min(_,x,b);E>.9&&A<.1&&(_<.2&&(o[y+0]+=1),x<.2&&(o[y+2]+=1),b<.2&&(o[y+4]+=1))}}function p(y){s.push(y.x,y.y,y.z)}function u(y,_){let x=y*3;_.x=e[x+0],_.y=e[x+1],_.z=e[x+2]}function g(){let y=new k,_=new k,x=new k,b=new k,E=new _e,A=new _e,S=new _e;for(let w=0,M=0;w<s.length;w+=9,M+=6){y.set(s[w+0],s[w+1],s[w+2]),_.set(s[w+3],s[w+4],s[w+5]),x.set(s[w+6],s[w+7],s[w+8]),E.set(o[M+0],o[M+1]),A.set(o[M+2],o[M+3]),S.set(o[M+4],o[M+5]),b.copy(y).add(_).add(x).divideScalar(3);let T=m(b);v(E,M+0,y,T),v(A,M+2,_,T),v(S,M+4,x,T)}}function v(y,_,x,b){b<0&&y.x===1&&(o[_]=y.x-1),x.x===0&&x.z===0&&(o[_]=b/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function d(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}};var Hn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),r=0,s=i.length,o;t?o=t:o=e*i[s-1];let a=0,c=s-1,l;for(;a<=c;)if(r=Math.floor(a+(c-a)/2),l=i[r]-o,l<0)a=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,i[r]===o)return r/(s-1);let h=i[r],p=i[r+1]-h,u=(o-h)/p;return(r+u)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),c=t||(o.isVector2?new _e:new k);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new k,r=[],s=[],o=[],a=new k,c=new ke;for(let u=0;u<=e;u++){let g=u/e;r[u]=this.getTangentAt(g,new k)}s[0]=new k,o[0]=new k;let l=Number.MAX_VALUE,h=Math.abs(r[0].x),f=Math.abs(r[0].y),p=Math.abs(r[0].z);h<=l&&(l=h,i.set(1,0,0)),f<=l&&(l=f,i.set(0,1,0)),p<=l&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let u=1;u<=e;u++){if(s[u]=s[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(r[u-1],r[u]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(ut(r[u-1].dot(r[u]),-1,1));s[u].applyMatrix4(c.makeRotationAxis(a,g))}o[u].crossVectors(r[u],s[u])}if(t===!0){let u=Math.acos(ut(s[0].dot(s[e]),-1,1));u/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(u=-u);for(let g=1;g<=e;g++)s[g].applyMatrix4(c.makeRotationAxis(r[g],u*g)),o[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Po=class extends Hn{constructor(e=0,t=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new _e){let i=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+e*s,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),p=c-this.aX,u=l-this.aY;c=p*h-u*f+this.aX,l=p*f+u*h+this.aY}return i.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Lo=class extends Po{constructor(e,t,i,r,s,o){super(e,t,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Gf(){let n=0,e=0,t=0,i=0;function r(s,o,a,c){n=s,e=a,t=-3*s+3*o-2*a-c,i=2*s-2*o+a+c}return{initCatmullRom:function(s,o,a,c,l){r(o,a,l*(a-s),l*(c-o))},initNonuniformCatmullRom:function(s,o,a,c,l,h,f){let p=(o-s)/l-(a-s)/(l+h)+(a-o)/h,u=(a-o)/h-(c-o)/(h+f)+(c-a)/f;p*=h,u*=h,r(o,a,p,u)},calc:function(s){let o=s*s,a=o*s;return n+e*s+t*o+i*a}}}var ol=new k,uf=new Gf,ff=new Gf,df=new Gf,Jn=class extends Hn{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new k){let i=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let l,h;this.closed||a>0?l=r[(a-1)%s]:(ol.subVectors(r[0],r[1]).add(r[0]),l=ol);let f=r[a%s],p=r[(a+1)%s];if(this.closed||a+2<s?h=r[(a+2)%s]:(ol.subVectors(r[s-1],r[s-2]).add(r[s-1]),h=ol),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(f),u),v=Math.pow(f.distanceToSquared(p),u),m=Math.pow(p.distanceToSquared(h),u);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),uf.initNonuniformCatmullRom(l.x,f.x,p.x,h.x,g,v,m),ff.initNonuniformCatmullRom(l.y,f.y,p.y,h.y,g,v,m),df.initNonuniformCatmullRom(l.z,f.z,p.z,h.z,g,v,m)}else this.curveType==="catmullrom"&&(uf.initCatmullRom(l.x,f.x,p.x,h.x,this.tension),ff.initCatmullRom(l.y,f.y,p.y,h.y,this.tension),df.initCatmullRom(l.z,f.z,p.z,h.z,this.tension));return i.set(uf.calc(c),ff.calc(c),df.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new k().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Fp(n,e,t,i,r){let s=(i-e)*.5,o=(r-t)*.5,a=n*n,c=n*a;return(2*t-2*i+s+o)*c+(-3*t+3*i-2*s-o)*a+s*n+t}function I2(n,e){let t=1-n;return t*t*e}function P2(n,e){return 2*(1-n)*n*e}function L2(n,e){return n*n*e}function Aa(n,e,t,i){return I2(n,e)+P2(n,t)+L2(n,i)}function D2(n,e){let t=1-n;return t*t*t*e}function F2(n,e){let t=1-n;return 3*t*t*n*e}function U2(n,e){return 3*(1-n)*n*n*e}function N2(n,e){return n*n*n*e}function Ra(n,e,t,i,r){return D2(n,e)+F2(n,t)+U2(n,i)+N2(n,r)}var Ga=class extends Hn{constructor(e=new _e,t=new _e,i=new _e,r=new _e){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new _e){let i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Ra(e,r.x,s.x,o.x,a.x),Ra(e,r.y,s.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ml=class extends Hn{constructor(e=new k,t=new k,i=new k,r=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new k){let i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Ra(e,r.x,s.x,o.x,a.x),Ra(e,r.y,s.y,o.y,a.y),Ra(e,r.z,s.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Wa=class extends Hn{constructor(e=new _e,t=new _e){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new _e){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new _e){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},El=class extends Hn{constructor(e=new k,t=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new k){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new k){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Xa=class extends Hn{constructor(e=new _e,t=new _e,i=new _e){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new _e){let i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(Aa(e,r.x,s.x,o.x),Aa(e,r.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},qa=class extends Hn{constructor(e=new k,t=new k,i=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new k){let i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(Aa(e,r.x,s.x,o.x),Aa(e,r.y,s.y,o.y),Aa(e,r.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Rs=class extends Hn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new _e){let i=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,c=r[o===0?o:o-1],l=r[o],h=r[o>r.length-2?r.length-1:o+1],f=r[o>r.length-3?r.length-1:o+2];return i.set(Fp(a,c.x,l.x,h.x,f.x),Fp(a,c.y,l.y,h.y,f.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new _e().fromArray(r))}return this}},wl=Object.freeze({__proto__:null,ArcCurve:Lo,CatmullRomCurve3:Jn,CubicBezierCurve:Ga,CubicBezierCurve3:Ml,EllipseCurve:Po,LineCurve:Wa,LineCurve3:El,QuadraticBezierCurve:Xa,QuadraticBezierCurve3:qa,SplineCurve:Rs}),Sl=class extends Hn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new wl[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=i){let o=r[s]-i,a=this.curves[s],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let r=0,s=this.curves;r<s.length;r++){let o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(new wl[r.type]().fromJSON(r))}return this}},Dn=class extends Sl{constructor(e){super(),this.type="Path",this.currentPoint=new _e,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Wa(this.currentPoint.clone(),new _e(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){let s=new Xa(this.currentPoint.clone(),new _e(e,t),new _e(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,s,o){let a=new Ga(this.currentPoint.clone(),new _e(e,t),new _e(i,r),new _e(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Rs(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,s,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,i,r,s,o),this}absarc(e,t,i,r,s,o){return this.absellipse(e,t,i,i,r,s,o),this}ellipse(e,t,i,r,s,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,i,r,s,o,a,c),this}absellipse(e,t,i,r,s,o,a,c){let l=new Po(e,t,i,r,s,o,a,c);if(this.curves.length>0){let f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},vt=class extends Dn{constructor(e){super(e),this.uuid=Hs(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(new Dn().fromJSON(r))}return this}};function B2(n,e,t=2){let i=e&&e.length,r=i?e[0]*t:n.length,s=T0(n,0,r,t,!0),o=[];if(!s||s.next===s.prev)return o;let a,c,l;if(i&&(s=V2(n,e,s,t)),n.length>80*t){a=1/0,c=1/0;let h=-1/0,f=-1/0;for(let p=t;p<r;p+=t){let u=n[p],g=n[p+1];u<a&&(a=u),g<c&&(c=g),u>h&&(h=u),g>f&&(f=g)}l=Math.max(h-a,f-c),l=l!==0?32767/l:0}return Ya(s,o,t,a,c,l,0),o}function T0(n,e,t,i,r){let s;if(r===Q2(n,e,t,i)>0)for(let o=e;o<t;o+=i)s=Up(o/i|0,n[o],n[o+1],s);else for(let o=t-i;o>=e;o-=i)s=Up(o/i|0,n[o],n[o+1],s);return s&&Do(s,s.next)&&($a(s),s=s.next),s}function Cs(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Do(t,t.next)||Vt(t.prev,t,t.next)===0)){if($a(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Ya(n,e,t,i,r,s,o){if(!n)return;!o&&s&&Y2(n,i,r,s);let a=n;for(;n.prev!==n.next;){let c=n.prev,l=n.next;if(s?H2(n,i,r,s):O2(n)){e.push(c.i,n.i,l.i),$a(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=k2(Cs(n),e),Ya(n,e,t,i,r,s,2)):o===2&&z2(n,e,t,i,r,s):Ya(Cs(n),e,t,i,r,s,1);break}}}function O2(n){let e=n.prev,t=n,i=n.next;if(Vt(e,t,i)>=0)return!1;let r=e.x,s=t.x,o=i.x,a=e.y,c=t.y,l=i.y,h=Math.min(r,s,o),f=Math.min(a,c,l),p=Math.max(r,s,o),u=Math.max(a,c,l),g=i.next;for(;g!==e;){if(g.x>=h&&g.x<=p&&g.y>=f&&g.y<=u&&wa(r,a,s,c,o,l,g.x,g.y)&&Vt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function H2(n,e,t,i){let r=n.prev,s=n,o=n.next;if(Vt(r,s,o)>=0)return!1;let a=r.x,c=s.x,l=o.x,h=r.y,f=s.y,p=o.y,u=Math.min(a,c,l),g=Math.min(h,f,p),v=Math.max(a,c,l),m=Math.max(h,f,p),d=Mf(u,g,e,t,i),y=Mf(v,m,e,t,i),_=n.prevZ,x=n.nextZ;for(;_&&_.z>=d&&x&&x.z<=y;){if(_.x>=u&&_.x<=v&&_.y>=g&&_.y<=m&&_!==r&&_!==o&&wa(a,h,c,f,l,p,_.x,_.y)&&Vt(_.prev,_,_.next)>=0||(_=_.prevZ,x.x>=u&&x.x<=v&&x.y>=g&&x.y<=m&&x!==r&&x!==o&&wa(a,h,c,f,l,p,x.x,x.y)&&Vt(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;_&&_.z>=d;){if(_.x>=u&&_.x<=v&&_.y>=g&&_.y<=m&&_!==r&&_!==o&&wa(a,h,c,f,l,p,_.x,_.y)&&Vt(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;x&&x.z<=y;){if(x.x>=u&&x.x<=v&&x.y>=g&&x.y<=m&&x!==r&&x!==o&&wa(a,h,c,f,l,p,x.x,x.y)&&Vt(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function k2(n,e){let t=n;do{let i=t.prev,r=t.next.next;!Do(i,r)&&R0(i,t,t.next,r)&&Za(i,r)&&Za(r,i)&&(e.push(i.i,t.i,r.i),$a(t),$a(t.next),t=n=r),t=t.next}while(t!==n);return Cs(t)}function z2(n,e,t,i,r,s){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&K2(o,a)){let c=C0(o,a);o=Cs(o,o.next),c=Cs(c,c.next),Ya(o,e,t,i,r,s,0),Ya(c,e,t,i,r,s,0);return}a=a.next}o=o.next}while(o!==n)}function V2(n,e,t,i){let r=[];for(let s=0,o=e.length;s<o;s++){let a=e[s]*i,c=s<o-1?e[s+1]*i:n.length,l=T0(n,a,c,i,!1);l===l.next&&(l.steiner=!0),r.push($2(l))}r.sort(G2);for(let s=0;s<r.length;s++)t=W2(r[s],t);return t}function G2(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=i-r}return t}function W2(n,e){let t=X2(n,e);if(!t)return e;let i=C0(t,n);return Cs(i,i.next),Cs(t,t.next)}function X2(n,e){let t=e,i=n.x,r=n.y,s=-1/0,o;if(Do(n,t))return t;do{if(Do(n,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let f=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=i&&f>s&&(s=f,o=t.x<t.next.x?t:t.next,f===i))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;t=o;do{if(i>=t.x&&t.x>=c&&i!==t.x&&A0(r<l?i:s,r,c,l,r<l?s:i,r,t.x,t.y)){let f=Math.abs(r-t.y)/(i-t.x);Za(t,n)&&(f<h||f===h&&(t.x>o.x||t.x===o.x&&q2(o,t)))&&(o=t,h=f)}t=t.next}while(t!==a);return o}function q2(n,e){return Vt(n.prev,n,e.prev)<0&&Vt(e.next,n,n.next)<0}function Y2(n,e,t,i){let r=n;do r.z===0&&(r.z=Mf(r.x,r.y,e,t,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,Z2(r)}function Z2(n){let e,t=1;do{let i=n,r;n=null;let s=null;for(e=0;i;){e++;let o=i,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||i.z<=o.z)?(r=i,i=i.nextZ,a--):(r=o,o=o.nextZ,c--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;i=o}s.nextZ=null,t*=2}while(e>1);return n}function Mf(n,e,t,i,r){return n=(n-t)*r|0,e=(e-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function $2(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function A0(n,e,t,i,r,s,o,a){return(r-o)*(e-a)>=(n-o)*(s-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(i-a)}function wa(n,e,t,i,r,s,o,a){return!(n===o&&e===a)&&A0(n,e,t,i,r,s,o,a)}function K2(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!J2(n,e)&&(Za(n,e)&&Za(e,n)&&j2(n,e)&&(Vt(n.prev,n,e.prev)||Vt(n,e.prev,e))||Do(n,e)&&Vt(n.prev,n,n.next)>0&&Vt(e.prev,e,e.next)>0)}function Vt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Do(n,e){return n.x===e.x&&n.y===e.y}function R0(n,e,t,i){let r=cl(Vt(n,e,t)),s=cl(Vt(n,e,i)),o=cl(Vt(t,i,n)),a=cl(Vt(t,i,e));return!!(r!==s&&o!==a||r===0&&al(n,t,e)||s===0&&al(n,i,e)||o===0&&al(t,n,i)||a===0&&al(t,e,i))}function al(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function cl(n){return n>0?1:n<0?-1:0}function J2(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&R0(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Za(n,e){return Vt(n.prev,n,n.next)<0?Vt(n,e,n.next)>=0&&Vt(n,n.prev,e)>=0:Vt(n,e,n.prev)<0||Vt(n,n.next,e)<0}function j2(n,e){let t=n,i=!1,r=(n.x+e.x)/2,s=(n.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function C0(n,e){let t=Ef(n.i,n.x,n.y),i=Ef(e.i,e.x,e.y),r=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function Up(n,e,t,i){let r=Ef(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function $a(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Ef(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Q2(n,e,t,i){let r=0;for(let s=e,o=t-i;s<t;s+=i)r+=(n[o]-n[s])*(n[s+1]+n[o+1]),o=s;return r}var wf=class{static triangulate(e,t,i=2){return B2(e,t,i)}},bi=class n{static area(e){let t=e.length,i=0;for(let r=t-1,s=0;s<t;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],r=[],s=[];Np(e),Bp(i,e);let o=e.length;t.forEach(Np);for(let c=0;c<t.length;c++)r.push(o),o+=t[c].length,Bp(i,t[c]);let a=wf.triangulate(i,r);for(let c=0;c<a.length;c+=3)s.push(a.slice(c,c+3));return s}};function Np(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Bp(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var xn=class n extends et{constructor(e=new vt([new _e(.5,.5),new _e(-.5,.5),new _e(-.5,-.5),new _e(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,r=[],s=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new Pe(r,3)),this.setAttribute("uv",new Pe(s,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,p=t.bevelEnabled!==void 0?t.bevelEnabled:!0,u=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:u-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,d=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:ex,_,x=!1,b,E,A,S;d&&(_=d.getSpacedPoints(h),x=!0,p=!1,b=d.computeFrenetFrames(h,!1),E=new k,A=new k,S=new k),p||(m=0,u=0,g=0,v=0);let w=a.extractPoints(l),M=w.shape,T=w.holes;if(!bi.isClockWise(M)){M=M.reverse();for(let W=0,Z=T.length;W<Z;W++){let ee=T[W];bi.isClockWise(ee)&&(T[W]=ee.reverse())}}function I(W){let ee=10000000000000001e-36,q=W[0];for(let re=1;re<=W.length;re++){let se=re%W.length,ae=W[se],ye=ae.x-q.x,Se=ae.y-q.y,F=ye*ye+Se*Se,C=Math.max(Math.abs(ae.x),Math.abs(ae.y),Math.abs(q.x),Math.abs(q.y)),z=ee*C*C;if(F<=z){W.splice(se,1),re--;continue}q=ae}}I(M),T.forEach(I);let P=T.length,D=M;for(let W=0;W<P;W++){let Z=T[W];M=M.concat(Z)}function B(W,Z,ee){return Z||console.error("THREE.ExtrudeGeometry: vec does not exist"),W.clone().addScaledVector(Z,ee)}let V=M.length;function L(W,Z,ee){let q,re,se,ae=W.x-Z.x,ye=W.y-Z.y,Se=ee.x-W.x,F=ee.y-W.y,C=ae*ae+ye*ye,z=ae*F-ye*Se;if(Math.abs(z)>Number.EPSILON){let Q=Math.sqrt(C),le=Math.sqrt(Se*Se+F*F),X=Z.x-ye/Q,pe=Z.y+ae/Q,ue=ee.x-F/le,ie=ee.y+Se/le,ne=((ue-X)*F-(ie-pe)*Se)/(ae*F-ye*Se);q=X+ae*ne-W.x,re=pe+ye*ne-W.y;let te=q*q+re*re;if(te<=2)return new _e(q,re);se=Math.sqrt(te/2)}else{let Q=!1;ae>Number.EPSILON?Se>Number.EPSILON&&(Q=!0):ae<-Number.EPSILON?Se<-Number.EPSILON&&(Q=!0):Math.sign(ye)===Math.sign(F)&&(Q=!0),Q?(q=-ye,re=ae,se=Math.sqrt(C)):(q=ae,re=ye,se=Math.sqrt(C/2))}return new _e(q/se,re/se)}let G=[];for(let W=0,Z=D.length,ee=Z-1,q=W+1;W<Z;W++,ee++,q++)ee===Z&&(ee=0),q===Z&&(q=0),G[W]=L(D[W],D[ee],D[q]);let N=[],O,J=G.concat();for(let W=0,Z=P;W<Z;W++){let ee=T[W];O=[];for(let q=0,re=ee.length,se=re-1,ae=q+1;q<re;q++,se++,ae++)se===re&&(se=0),ae===re&&(ae=0),O[q]=L(ee[q],ee[se],ee[ae]);N.push(O),J=J.concat(O)}let Y;if(m===0)Y=bi.triangulateShape(D,T);else{let W=[],Z=[];for(let ee=0;ee<m;ee++){let q=ee/m,re=u*Math.cos(q*Math.PI/2),se=g*Math.sin(q*Math.PI/2)+v;for(let ae=0,ye=D.length;ae<ye;ae++){let Se=B(D[ae],G[ae],se);be(Se.x,Se.y,-re),q===0&&W.push(Se)}for(let ae=0,ye=P;ae<ye;ae++){let Se=T[ae];O=N[ae];let F=[];for(let C=0,z=Se.length;C<z;C++){let Q=B(Se[C],O[C],se);be(Q.x,Q.y,-re),q===0&&F.push(Q)}q===0&&Z.push(F)}}Y=bi.triangulateShape(W,Z)}let he=Y.length,fe=g+v;for(let W=0;W<V;W++){let Z=p?B(M[W],J[W],fe):M[W];x?(A.copy(b.normals[0]).multiplyScalar(Z.x),E.copy(b.binormals[0]).multiplyScalar(Z.y),S.copy(_[0]).add(A).add(E),be(S.x,S.y,S.z)):be(Z.x,Z.y,0)}for(let W=1;W<=h;W++)for(let Z=0;Z<V;Z++){let ee=p?B(M[Z],J[Z],fe):M[Z];x?(A.copy(b.normals[W]).multiplyScalar(ee.x),E.copy(b.binormals[W]).multiplyScalar(ee.y),S.copy(_[W]).add(A).add(E),be(S.x,S.y,S.z)):be(ee.x,ee.y,f/h*W)}for(let W=m-1;W>=0;W--){let Z=W/m,ee=u*Math.cos(Z*Math.PI/2),q=g*Math.sin(Z*Math.PI/2)+v;for(let re=0,se=D.length;re<se;re++){let ae=B(D[re],G[re],q);be(ae.x,ae.y,f+ee)}for(let re=0,se=T.length;re<se;re++){let ae=T[re];O=N[re];for(let ye=0,Se=ae.length;ye<Se;ye++){let F=B(ae[ye],O[ye],q);x?be(F.x,F.y+_[h-1].y,_[h-1].x+ee):be(F.x,F.y,f+ee)}}}K(),$();function K(){let W=r.length/3;if(p){let Z=0,ee=V*Z;for(let q=0;q<he;q++){let re=Y[q];Me(re[2]+ee,re[1]+ee,re[0]+ee)}Z=h+m*2,ee=V*Z;for(let q=0;q<he;q++){let re=Y[q];Me(re[0]+ee,re[1]+ee,re[2]+ee)}}else{for(let Z=0;Z<he;Z++){let ee=Y[Z];Me(ee[2],ee[1],ee[0])}for(let Z=0;Z<he;Z++){let ee=Y[Z];Me(ee[0]+V*h,ee[1]+V*h,ee[2]+V*h)}}i.addGroup(W,r.length/3-W,0)}function $(){let W=r.length/3,Z=0;me(D,Z),Z+=D.length;for(let ee=0,q=T.length;ee<q;ee++){let re=T[ee];me(re,Z),Z+=re.length}i.addGroup(W,r.length/3-W,1)}function me(W,Z){let ee=W.length;for(;--ee>=0;){let q=ee,re=ee-1;re<0&&(re=W.length-1);for(let se=0,ae=h+m*2;se<ae;se++){let ye=V*se,Se=V*(se+1),F=Z+q+ye,C=Z+re+ye,z=Z+re+Se,Q=Z+q+Se;Ie(F,C,z,Q)}}}function be(W,Z,ee){c.push(W),c.push(Z),c.push(ee)}function Me(W,Z,ee){Xe(W),Xe(Z),Xe(ee);let q=r.length/3,re=y.generateTopUV(i,r,q-3,q-2,q-1);U(re[0]),U(re[1]),U(re[2])}function Ie(W,Z,ee,q){Xe(W),Xe(Z),Xe(q),Xe(Z),Xe(ee),Xe(q);let re=r.length/3,se=y.generateSideWallUV(i,r,re-6,re-3,re-2,re-1);U(se[0]),U(se[1]),U(se[3]),U(se[1]),U(se[2]),U(se[3])}function Xe(W){r.push(c[W*3+0]),r.push(c[W*3+1]),r.push(c[W*3+2])}function U(W){s.push(W.x),s.push(W.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return tx(t,i,e)}static fromJSON(e,t){let i=[];for(let s=0,o=e.shapes.length;s<o;s++){let a=t[e.shapes[s]];i.push(a)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new wl[r.type]().fromJSON(r)),new n(i,e.options)}},ex={generateTopUV:function(n,e,t,i,r){let s=e[t*3],o=e[t*3+1],a=e[i*3],c=e[i*3+1],l=e[r*3],h=e[r*3+1];return[new _e(s,o),new _e(a,c),new _e(l,h)]},generateSideWallUV:function(n,e,t,i,r,s){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[i*3],h=e[i*3+1],f=e[i*3+2],p=e[r*3],u=e[r*3+1],g=e[r*3+2],v=e[s*3],m=e[s*3+1],d=e[s*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new _e(o,1-c),new _e(l,1-f),new _e(p,1-g),new _e(v,1-d)]:[new _e(a,1-c),new _e(h,1-f),new _e(u,1-g),new _e(m,1-d)]}};function tx(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,r=n.length;i<r;i++){let s=n[i];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Hi=class n extends et{constructor(e=[new _e(0,-.5),new _e(.5,0),new _e(0,.5)],t=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:r},t=Math.floor(t),r=ut(r,0,Math.PI*2);let s=[],o=[],a=[],c=[],l=[],h=1/t,f=new k,p=new _e,u=new k,g=new k,v=new k,m=0,d=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:m=e[y+1].x-e[y].x,d=e[y+1].y-e[y].y,u.x=d*1,u.y=-m,u.z=d*0,v.copy(u),u.normalize(),c.push(u.x,u.y,u.z);break;case e.length-1:c.push(v.x,v.y,v.z);break;default:m=e[y+1].x-e[y].x,d=e[y+1].y-e[y].y,u.x=d*1,u.y=-m,u.z=d*0,g.copy(u),u.x+=v.x,u.y+=v.y,u.z+=v.z,u.normalize(),c.push(u.x,u.y,u.z),v.copy(g)}for(let y=0;y<=t;y++){let _=i+y*h*r,x=Math.sin(_),b=Math.cos(_);for(let E=0;E<=e.length-1;E++){f.x=e[E].x*x,f.y=e[E].y,f.z=e[E].x*b,o.push(f.x,f.y,f.z),p.x=y/t,p.y=E/(e.length-1),a.push(p.x,p.y);let A=c[3*E+0]*x,S=c[3*E+1],w=c[3*E+0]*b;l.push(A,S,w)}}for(let y=0;y<t;y++)for(let _=0;_<e.length-1;_++){let x=_+y*e.length,b=x,E=x+e.length,A=x+e.length+1,S=x+1;s.push(b,E,S),s.push(A,S,E)}this.setIndex(s),this.setAttribute("position",new Pe(o,3)),this.setAttribute("uv",new Pe(a,2)),this.setAttribute("normal",new Pe(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},Is=class n extends bl{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,r,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},bt=class n extends et{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(i),c=Math.floor(r),l=a+1,h=c+1,f=e/a,p=t/c,u=[],g=[],v=[],m=[];for(let d=0;d<h;d++){let y=d*p-o;for(let _=0;_<l;_++){let x=_*f-s;g.push(x,-y,0),v.push(0,0,1),m.push(_/a),m.push(1-d/c)}}for(let d=0;d<c;d++)for(let y=0;y<a;y++){let _=y+l*d,x=y+l*(d+1),b=y+1+l*(d+1),E=y+1+l*d;u.push(_,x,E),u.push(x,b,E)}this.setIndex(u),this.setAttribute("position",new Pe(g,3)),this.setAttribute("normal",new Pe(v,3)),this.setAttribute("uv",new Pe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Ka=class n extends et{constructor(e=.5,t=1,i=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:o},i=Math.max(3,i),r=Math.max(1,r);let a=[],c=[],l=[],h=[],f=e,p=(t-e)/r,u=new k,g=new _e;for(let v=0;v<=r;v++){for(let m=0;m<=i;m++){let d=s+m/i*o;u.x=f*Math.cos(d),u.y=f*Math.sin(d),c.push(u.x,u.y,u.z),l.push(0,0,1),g.x=(u.x/t+1)/2,g.y=(u.y/t+1)/2,h.push(g.x,g.y)}f+=p}for(let v=0;v<r;v++){let m=v*(i+1);for(let d=0;d<i;d++){let y=d+m,_=y,x=y+i+1,b=y+i+2,E=y+1;a.push(_,x,E),a.push(x,b,E)}}this.setIndex(a),this.setAttribute("position",new Pe(c,3)),this.setAttribute("normal",new Pe(l,3)),this.setAttribute("uv",new Pe(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},ki=class n extends et{constructor(e=new vt([new _e(0,.5),new _e(-.5,-.5),new _e(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],r=[],s=[],o=[],a=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(i),this.setAttribute("position",new Pe(r,3)),this.setAttribute("normal",new Pe(s,3)),this.setAttribute("uv",new Pe(o,2));function l(h){let f=r.length/3,p=h.extractPoints(t),u=p.shape,g=p.holes;bi.isClockWise(u)===!1&&(u=u.reverse());for(let m=0,d=g.length;m<d;m++){let y=g[m];bi.isClockWise(y)===!0&&(g[m]=y.reverse())}let v=bi.triangulateShape(u,g);for(let m=0,d=g.length;m<d;m++){let y=g[m];u=u.concat(y)}for(let m=0,d=u.length;m<d;m++){let y=u[m];r.push(y.x,y.y,0),s.push(0,0,1),o.push(y.x,y.y)}for(let m=0,d=v.length;m<d;m++){let y=v[m],_=y[0]+f,x=y[1]+f,b=y[2]+f;i.push(_,x,b),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return nx(t,e)}static fromJSON(e,t){let i=[];for(let r=0,s=e.shapes.length;r<s;r++){let o=t[e.shapes[r]];i.push(o)}return new n(i,e.curveSegments)}};function nx(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){let r=n[t];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e}var vn=class n extends et{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,h=[],f=new k,p=new k,u=[],g=[],v=[],m=[];for(let d=0;d<=i;d++){let y=[],_=d/i,x=0;d===0&&o===0?x=.5/t:d===i&&c===Math.PI&&(x=-.5/t);for(let b=0;b<=t;b++){let E=b/t;f.x=-e*Math.cos(r+E*s)*Math.sin(o+_*a),f.y=e*Math.cos(o+_*a),f.z=e*Math.sin(r+E*s)*Math.sin(o+_*a),g.push(f.x,f.y,f.z),p.copy(f).normalize(),v.push(p.x,p.y,p.z),m.push(E+x,1-_),y.push(l++)}h.push(y)}for(let d=0;d<i;d++)for(let y=0;y<t;y++){let _=h[d][y+1],x=h[d][y],b=h[d+1][y],E=h[d+1][y+1];(d!==0||o>0)&&u.push(_,x,E),(d!==i-1||c<Math.PI)&&u.push(x,b,E)}this.setIndex(u),this.setAttribute("position",new Pe(g,3)),this.setAttribute("normal",new Pe(v,3)),this.setAttribute("uv",new Pe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var jn=class n extends et{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s},i=Math.floor(i),r=Math.floor(r);let o=[],a=[],c=[],l=[],h=new k,f=new k,p=new k;for(let u=0;u<=i;u++)for(let g=0;g<=r;g++){let v=g/r*s,m=u/i*Math.PI*2;f.x=(e+t*Math.cos(m))*Math.cos(v),f.y=(e+t*Math.cos(m))*Math.sin(v),f.z=t*Math.sin(m),a.push(f.x,f.y,f.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),p.subVectors(f,h).normalize(),c.push(p.x,p.y,p.z),l.push(g/r),l.push(u/i)}for(let u=1;u<=i;u++)for(let g=1;g<=r;g++){let v=(r+1)*u+g-1,m=(r+1)*(u-1)+g-1,d=(r+1)*(u-1)+g,y=(r+1)*u+g;o.push(v,m,y),o.push(m,d,y)}this.setIndex(o),this.setAttribute("position",new Pe(a,3)),this.setAttribute("normal",new Pe(c,3)),this.setAttribute("uv",new Pe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var zi=class n extends et{constructor(e=new qa(new k(-1,-1,0),new k(-1,1,0),new k(1,1,0)),t=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:r,closed:s};let o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new k,c=new k,l=new _e,h=new k,f=[],p=[],u=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new Pe(f,3)),this.setAttribute("normal",new Pe(p,3)),this.setAttribute("uv",new Pe(u,2));function v(){for(let _=0;_<t;_++)m(_);m(s===!1?t:0),y(),d()}function m(_){h=e.getPointAt(_/t,h);let x=o.normals[_],b=o.binormals[_];for(let E=0;E<=r;E++){let A=E/r*Math.PI*2,S=Math.sin(A),w=-Math.cos(A);c.x=w*x.x+S*b.x,c.y=w*x.y+S*b.y,c.z=w*x.z+S*b.z,c.normalize(),p.push(c.x,c.y,c.z),a.x=h.x+i*c.x,a.y=h.y+i*c.y,a.z=h.z+i*c.z,f.push(a.x,a.y,a.z)}}function d(){for(let _=1;_<=t;_++)for(let x=1;x<=r;x++){let b=(r+1)*(_-1)+(x-1),E=(r+1)*_+(x-1),A=(r+1)*_+x,S=(r+1)*(_-1)+x;g.push(b,E,S),g.push(E,A,S)}}function y(){for(let _=0;_<=t;_++)for(let x=0;x<=r;x++)l.x=_/t,l.y=x/r,u.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new wl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var pt=class extends vr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ue(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fh,this.normalScale=new _e(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Ja=class extends vr{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fh,this.normalScale=new _e(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.combine=Zl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Fo=class extends vr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=p0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Tl=class extends vr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ll(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function ix(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Ps=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];e:{t:{let o;n:{i:if(!(e<r)){for(let a=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=r,r=t[++i],e<r)break t}o=t.length;break n}if(!(e>=s)){let a=t[1];e<a&&(i=2,s=a);for(let c=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(r=s,s=t[--i-1],e>=s)break t}o=i,i=0;break n}break e}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=i[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Al=class extends Ps{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:gf,endingEnd:gf}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],c=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case xf:s=e,a=2*t-i;break;case vf:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case xf:o=e,c=2*i-t;break;case vf:o=1,c=i+r[1]-r[0];break;default:o=e-1,c=t}let l=(i-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-i),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,f=this._offsetNext,p=this._weightPrev,u=this._weightNext,g=(i-t)/(r-t),v=g*g,m=v*g,d=-p*m+2*p*v-p*g,y=(1+p)*m+(-1.5-2*p)*v+(-.5+p)*g+1,_=(-1-u)*m+(1.5+u)*v+.5*g,x=u*m-u*v;for(let b=0;b!==a;++b)s[b]=d*o[h+b]+y*o[l+b]+_*o[c+b]+x*o[f+b];return s}},Rl=class extends Ps{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(i-t)/(r-t),f=1-h;for(let p=0;p!==a;++p)s[p]=o[l+p]*f+o[c+p]*h;return s}},Cl=class extends Ps{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},ui=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=ll(t,this.TimeBufferType),this.values=ll(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:ll(e.times,Array),values:ll(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Cl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Rl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Al(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ca:t=this.InterpolantFactoryMethodDiscrete;break;case pl:t=this.InterpolantFactoryMethodLinear;break;case hl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ca;case this.InterpolantFactoryMethodLinear:return pl;case this.InterpolantFactoryMethodSmooth:return hl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,s=0,o=r-1;for(;s!==r&&i[s]<e;)++s;for(;o!==-1&&i[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(r!==void 0&&ix(r))for(let a=0,c=r.length;a!==c;++a){let l=r[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===hl,s=e.length-1,o=1;for(let a=1;a<s;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(r)c=!0;else{let f=a*i,p=f-i,u=f+i;for(let g=0;g!==i;++g){let v=t[f+g];if(v!==t[p+g]||v!==t[u+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let f=a*i,p=o*i;for(let u=0;u!==i;++u)t[p+u]=t[f+u]}++o}}if(s>0){e[o]=e[s];for(let a=s*i,c=o*i,l=0;l!==i;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};ui.prototype.ValueTypeName="";ui.prototype.TimeBufferType=Float32Array;ui.prototype.ValueBufferType=Float32Array;ui.prototype.DefaultInterpolation=pl;var qr=class extends ui{constructor(e,t,i){super(e,t,i)}};qr.prototype.ValueTypeName="bool";qr.prototype.ValueBufferType=Array;qr.prototype.DefaultInterpolation=Ca;qr.prototype.InterpolantFactoryMethodLinear=void 0;qr.prototype.InterpolantFactoryMethodSmooth=void 0;var Il=class extends ui{constructor(e,t,i,r){super(e,t,i,r)}};Il.prototype.ValueTypeName="color";var Pl=class extends ui{constructor(e,t,i,r){super(e,t,i,r)}};Pl.prototype.ValueTypeName="number";var Ll=class extends Ps{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-t)/(r-t),l=e*a;for(let h=l+a;l!==h;l+=4)Kt.slerpFlat(s,0,o,l-a,o,l,c);return s}},ja=class extends ui{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new Ll(this.times,this.values,this.getValueSize(),e)}};ja.prototype.ValueTypeName="quaternion";ja.prototype.InterpolantFactoryMethodSmooth=void 0;var Yr=class extends ui{constructor(e,t,i){super(e,t,i)}};Yr.prototype.ValueTypeName="string";Yr.prototype.ValueBufferType=Array;Yr.prototype.DefaultInterpolation=Ca;Yr.prototype.InterpolantFactoryMethodLinear=void 0;Yr.prototype.InterpolantFactoryMethodSmooth=void 0;var Dl=class extends ui{constructor(e,t,i,r){super(e,t,i,r)}};Dl.prototype.ValueTypeName="vector";var Fl=class{constructor(e,t,i){let r=this,s=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){a++,s===!1&&r.onStart!==void 0&&r.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){let f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,p=l.length;f<p;f+=2){let u=l[f],g=l[f+1];if(u.global&&(u.lastIndex=0),u.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},I0=new Fl,Ul=class{constructor(e){this.manager=e!==void 0?e:I0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Ul.DEFAULT_MATERIAL_NAME="__DEFAULT";var Uo=class extends un{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ue(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Ls=class extends Uo{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(un.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ue(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},pf=new ke,Op=new k,Hp=new k,Nl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new _e(512,512),this.mapType=fi,this.map=null,this.mapPass=null,this.matrix=new ke,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Xr,this._frameExtents=new _e(1,1),this._viewportCount=1,this._viewports=[new ct(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Op.setFromMatrixPosition(e.matrixWorld),t.position.copy(Op),Hp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Hp),t.updateMatrixWorld(),pf.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(pf,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(pf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var kp=new ke,Ea=new k,mf=new k,Sf=class extends Nl{constructor(){super(new Yt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new _e(4,2),this._viewportCount=6,this._viewports=[new ct(2,1,1,1),new ct(0,1,1,1),new ct(3,1,1,1),new ct(1,1,1,1),new ct(3,0,1,1),new ct(1,0,1,1)],this._cubeDirections=[new k(1,0,0),new k(-1,0,0),new k(0,0,1),new k(0,0,-1),new k(0,1,0),new k(0,-1,0)],this._cubeUps=[new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,0,1),new k(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,r=this.matrix,s=e.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),Ea.setFromMatrixPosition(e.matrixWorld),i.position.copy(Ea),mf.copy(i.position),mf.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(mf),i.updateMatrixWorld(),r.makeTranslation(-Ea.x,-Ea.y,-Ea.z),kp.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(kp,i.coordinateSystem,i.reversedDepth)}},Ji=class extends Uo{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new Sf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Ds=class extends Ts{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,o=i+e,a=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Tf=class extends Nl{constructor(){super(new Ds(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Fs=class extends Uo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(un.DEFAULT_UP),this.updateMatrix(),this.target=new un,this.shadow=new Tf}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Bl=class extends Yt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Wf="\\[\\]\\.:\\/",rx=new RegExp("["+Wf+"]","g"),Xf="[^"+Wf+"]",sx="[^"+Wf.replace("\\.","")+"]",ox=/((?:WC+[\/:])*)/.source.replace("WC",Xf),ax=/(WCOD+)?/.source.replace("WCOD",sx),cx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Xf),lx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Xf),hx=new RegExp("^"+ox+ax+cx+lx+"$"),ux=["material","materials","bones","map"],Af=class{constructor(e,t,i){let r=i||Lt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Lt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(rx,"")}static parseTrackName(e){let t=hx.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);ux.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let c=i(a.children);if(c)return c}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[r];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Lt.Composite=Af;Lt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Lt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Lt.prototype.GetterByBindingType=[Lt.prototype._getValue_direct,Lt.prototype._getValue_array,Lt.prototype._getValue_arrayElement,Lt.prototype._getValue_toArray];Lt.prototype.SetterByBindingTypeAndVersioning=[[Lt.prototype._setValue_direct,Lt.prototype._setValue_direct_setNeedsUpdate,Lt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_array,Lt.prototype._setValue_array_setNeedsUpdate,Lt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_arrayElement,Lt.prototype._setValue_arrayElement_setNeedsUpdate,Lt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Lt.prototype._setValue_fromArray,Lt.prototype._setValue_fromArray_setNeedsUpdate,Lt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var zE=new Float32Array(1);function qf(n,e,t,i){let r=fx(i);switch(t){case Nf:return n*e;case nh:return n*e/r.components*r.byteLength;case nc:return n*e/r.components*r.byteLength;case Zr:return n*e*2/r.components*r.byteLength;case ih:return n*e*2/r.components*r.byteLength;case Bf:return n*e*3/r.components*r.byteLength;case Kn:return n*e*4/r.components*r.byteLength;case rh:return n*e*4/r.components*r.byteLength;case ic:case rc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case sc:case oc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case oh:case ch:return Math.max(n,16)*Math.max(e,8)/4;case sh:case ah:return Math.max(n,8)*Math.max(e,8)/2;case lh:case hh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case uh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case fh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case dh:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case ph:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case mh:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case gh:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case xh:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case vh:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case yh:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case _h:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case bh:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Mh:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Eh:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case wh:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Sh:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Th:case Ah:case Rh:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Ch:case Ih:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Ph:case Lh:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function fx(n){switch(n){case fi:case Lf:return{byteLength:1,components:1};case No:case Df:case Qi:return{byteLength:2,components:1};case eh:case th:return{byteLength:2,components:4};case Mr:case Ql:case hi:return{byteLength:4,components:1};case Ff:case Uf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function em(){let n=null,e=!1,t=null,i=null;function r(s,o){t(s,o),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function yx(n){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,f=l.byteLength,p=n.createBuffer();n.bindBuffer(c,p),n.bufferData(c,l,h),a.onUploadCallback();let u;if(l instanceof Float32Array)u=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)u=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?u=n.HALF_FLOAT:u=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)u=n.SHORT;else if(l instanceof Uint32Array)u=n.UNSIGNED_INT;else if(l instanceof Int32Array)u=n.INT;else if(l instanceof Int8Array)u=n.BYTE;else if(l instanceof Uint8Array)u=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)u=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:p,type:u,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,c,l){let h=c.array,f=c.updateRanges;if(n.bindBuffer(l,a),f.length===0)n.bufferSubData(l,0,h);else{f.sort((u,g)=>u.start-g.start);let p=0;for(let u=1;u<f.length;u++){let g=f[p],v=f[u];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++p,f[p]=v)}f.length=p+1;for(let u=0,g=f.length;u<g;u++){let v=f[u];n.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(n.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:r,remove:s,update:o}}var _x=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,bx=`#ifdef USE_ALPHAHASH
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
#endif`,Mx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ex=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,wx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Sx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Tx=`#ifdef USE_AOMAP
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
#endif`,Ax=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Rx=`#ifdef USE_BATCHING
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
#endif`,Cx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ix=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Px=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Lx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Dx=`#ifdef USE_IRIDESCENCE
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
#endif`,Fx=`#ifdef USE_BUMPMAP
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
#endif`,Ux=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Nx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Bx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ox=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Hx=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,kx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,zx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Vx=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Gx=`#define PI 3.141592653589793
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
} // validated`,Wx=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Xx=`vec3 transformedNormal = objectNormal;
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
#endif`,qx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Yx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Zx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,$x=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Kx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Jx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,jx=`#ifdef USE_ENVMAP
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
#endif`,Qx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ev=`#ifdef USE_ENVMAP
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
#endif`,tv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,nv=`#ifdef USE_ENVMAP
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
#endif`,iv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,rv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,sv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ov=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,av=`#ifdef USE_GRADIENTMAP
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
}`,cv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,hv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,uv=`uniform bool receiveShadow;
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
#endif`,fv=`#ifdef USE_ENVMAP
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
#endif`,dv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,pv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,mv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,gv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,xv=`PhysicalMaterial material;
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
#endif`,vv=`struct PhysicalMaterial {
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
}`,yv=`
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
#endif`,_v=`#if defined( RE_IndirectDiffuse )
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
#endif`,bv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Mv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ev=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Tv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Av=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Rv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Cv=`#if defined( USE_POINTS_UV )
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
#endif`,Iv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Pv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Lv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Dv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Fv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Uv=`#ifdef USE_MORPHTARGETS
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
#endif`,Nv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ov=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Hv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Vv=`#ifdef USE_NORMALMAP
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
#endif`,Gv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Wv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Xv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,qv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Yv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Zv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,$v=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Kv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Jv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,jv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Qv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ey=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ty=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ny=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,iy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ry=`float getShadowMask() {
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
}`,sy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,oy=`#ifdef USE_SKINNING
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
#endif`,ay=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,cy=`#ifdef USE_SKINNING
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
#endif`,ly=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,hy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,uy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,fy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,dy=`#ifdef USE_TRANSMISSION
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
#endif`,py=`#ifdef USE_TRANSMISSION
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
#endif`,my=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,yy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,_y=`uniform sampler2D t2D;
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
}`,by=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,My=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Ey=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sy=`#include <common>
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
}`,Ty=`#if DEPTH_PACKING == 3200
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
}`,Ay=`#define DISTANCE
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
}`,Ry=`#define DISTANCE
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
}`,Cy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Iy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Py=`uniform float scale;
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
}`,Ly=`uniform vec3 diffuse;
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
}`,Dy=`#include <common>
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
}`,Fy=`uniform vec3 diffuse;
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
}`,Uy=`#define LAMBERT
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
}`,Ny=`#define LAMBERT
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
}`,By=`#define MATCAP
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
}`,Oy=`#define MATCAP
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
}`,Hy=`#define NORMAL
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
}`,ky=`#define NORMAL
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
}`,zy=`#define PHONG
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
}`,Vy=`#define PHONG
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
}`,Gy=`#define STANDARD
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
}`,Wy=`#define STANDARD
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
}`,Xy=`#define TOON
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
}`,qy=`#define TOON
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
}`,Yy=`uniform float size;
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
}`,Zy=`uniform vec3 diffuse;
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
}`,$y=`#include <common>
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
}`,Ky=`uniform vec3 color;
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
}`,Jy=`uniform float rotation;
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
}`,jy=`uniform vec3 diffuse;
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
}`,ot={alphahash_fragment:_x,alphahash_pars_fragment:bx,alphamap_fragment:Mx,alphamap_pars_fragment:Ex,alphatest_fragment:wx,alphatest_pars_fragment:Sx,aomap_fragment:Tx,aomap_pars_fragment:Ax,batching_pars_vertex:Rx,batching_vertex:Cx,begin_vertex:Ix,beginnormal_vertex:Px,bsdfs:Lx,iridescence_fragment:Dx,bumpmap_pars_fragment:Fx,clipping_planes_fragment:Ux,clipping_planes_pars_fragment:Nx,clipping_planes_pars_vertex:Bx,clipping_planes_vertex:Ox,color_fragment:Hx,color_pars_fragment:kx,color_pars_vertex:zx,color_vertex:Vx,common:Gx,cube_uv_reflection_fragment:Wx,defaultnormal_vertex:Xx,displacementmap_pars_vertex:qx,displacementmap_vertex:Yx,emissivemap_fragment:Zx,emissivemap_pars_fragment:$x,colorspace_fragment:Kx,colorspace_pars_fragment:Jx,envmap_fragment:jx,envmap_common_pars_fragment:Qx,envmap_pars_fragment:ev,envmap_pars_vertex:tv,envmap_physical_pars_fragment:fv,envmap_vertex:nv,fog_vertex:iv,fog_pars_vertex:rv,fog_fragment:sv,fog_pars_fragment:ov,gradientmap_pars_fragment:av,lightmap_pars_fragment:cv,lights_lambert_fragment:lv,lights_lambert_pars_fragment:hv,lights_pars_begin:uv,lights_toon_fragment:dv,lights_toon_pars_fragment:pv,lights_phong_fragment:mv,lights_phong_pars_fragment:gv,lights_physical_fragment:xv,lights_physical_pars_fragment:vv,lights_fragment_begin:yv,lights_fragment_maps:_v,lights_fragment_end:bv,logdepthbuf_fragment:Mv,logdepthbuf_pars_fragment:Ev,logdepthbuf_pars_vertex:wv,logdepthbuf_vertex:Sv,map_fragment:Tv,map_pars_fragment:Av,map_particle_fragment:Rv,map_particle_pars_fragment:Cv,metalnessmap_fragment:Iv,metalnessmap_pars_fragment:Pv,morphinstance_vertex:Lv,morphcolor_vertex:Dv,morphnormal_vertex:Fv,morphtarget_pars_vertex:Uv,morphtarget_vertex:Nv,normal_fragment_begin:Bv,normal_fragment_maps:Ov,normal_pars_fragment:Hv,normal_pars_vertex:kv,normal_vertex:zv,normalmap_pars_fragment:Vv,clearcoat_normal_fragment_begin:Gv,clearcoat_normal_fragment_maps:Wv,clearcoat_pars_fragment:Xv,iridescence_pars_fragment:qv,opaque_fragment:Yv,packing:Zv,premultiplied_alpha_fragment:$v,project_vertex:Kv,dithering_fragment:Jv,dithering_pars_fragment:jv,roughnessmap_fragment:Qv,roughnessmap_pars_fragment:ey,shadowmap_pars_fragment:ty,shadowmap_pars_vertex:ny,shadowmap_vertex:iy,shadowmask_pars_fragment:ry,skinbase_vertex:sy,skinning_pars_vertex:oy,skinning_vertex:ay,skinnormal_vertex:cy,specularmap_fragment:ly,specularmap_pars_fragment:hy,tonemapping_fragment:uy,tonemapping_pars_fragment:fy,transmission_fragment:dy,transmission_pars_fragment:py,uv_pars_fragment:my,uv_pars_vertex:gy,uv_vertex:xy,worldpos_vertex:vy,background_vert:yy,background_frag:_y,backgroundCube_vert:by,backgroundCube_frag:My,cube_vert:Ey,cube_frag:wy,depth_vert:Sy,depth_frag:Ty,distanceRGBA_vert:Ay,distanceRGBA_frag:Ry,equirect_vert:Cy,equirect_frag:Iy,linedashed_vert:Py,linedashed_frag:Ly,meshbasic_vert:Dy,meshbasic_frag:Fy,meshlambert_vert:Uy,meshlambert_frag:Ny,meshmatcap_vert:By,meshmatcap_frag:Oy,meshnormal_vert:Hy,meshnormal_frag:ky,meshphong_vert:zy,meshphong_frag:Vy,meshphysical_vert:Gy,meshphysical_frag:Wy,meshtoon_vert:Xy,meshtoon_frag:qy,points_vert:Yy,points_frag:Zy,shadow_vert:$y,shadow_frag:Ky,sprite_vert:Jy,sprite_frag:jy},Oe={common:{diffuse:{value:new Ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new lt}},envmap:{envMap:{value:null},envMapRotation:{value:new lt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new lt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new lt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new lt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new lt},normalScale:{value:new _e(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new lt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new lt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new lt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new lt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ue(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0},uvTransform:{value:new lt}},sprite:{diffuse:{value:new Ue(16777215)},opacity:{value:1},center:{value:new _e(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}}},er={basic:{uniforms:Fn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.fog]),vertexShader:ot.meshbasic_vert,fragmentShader:ot.meshbasic_frag},lambert:{uniforms:Fn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new Ue(0)}}]),vertexShader:ot.meshlambert_vert,fragmentShader:ot.meshlambert_frag},phong:{uniforms:Fn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new Ue(0)},specular:{value:new Ue(1118481)},shininess:{value:30}}]),vertexShader:ot.meshphong_vert,fragmentShader:ot.meshphong_frag},standard:{uniforms:Fn([Oe.common,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.roughnessmap,Oe.metalnessmap,Oe.fog,Oe.lights,{emissive:{value:new Ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag},toon:{uniforms:Fn([Oe.common,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.gradientmap,Oe.fog,Oe.lights,{emissive:{value:new Ue(0)}}]),vertexShader:ot.meshtoon_vert,fragmentShader:ot.meshtoon_frag},matcap:{uniforms:Fn([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,{matcap:{value:null}}]),vertexShader:ot.meshmatcap_vert,fragmentShader:ot.meshmatcap_frag},points:{uniforms:Fn([Oe.points,Oe.fog]),vertexShader:ot.points_vert,fragmentShader:ot.points_frag},dashed:{uniforms:Fn([Oe.common,Oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ot.linedashed_vert,fragmentShader:ot.linedashed_frag},depth:{uniforms:Fn([Oe.common,Oe.displacementmap]),vertexShader:ot.depth_vert,fragmentShader:ot.depth_frag},normal:{uniforms:Fn([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,{opacity:{value:1}}]),vertexShader:ot.meshnormal_vert,fragmentShader:ot.meshnormal_frag},sprite:{uniforms:Fn([Oe.sprite,Oe.fog]),vertexShader:ot.sprite_vert,fragmentShader:ot.sprite_frag},background:{uniforms:{uvTransform:{value:new lt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ot.background_vert,fragmentShader:ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new lt}},vertexShader:ot.backgroundCube_vert,fragmentShader:ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ot.cube_vert,fragmentShader:ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ot.equirect_vert,fragmentShader:ot.equirect_frag},distanceRGBA:{uniforms:Fn([Oe.common,Oe.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ot.distanceRGBA_vert,fragmentShader:ot.distanceRGBA_frag},shadow:{uniforms:Fn([Oe.lights,Oe.fog,{color:{value:new Ue(0)},opacity:{value:1}}]),vertexShader:ot.shadow_vert,fragmentShader:ot.shadow_frag}};er.physical={uniforms:Fn([er.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new lt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new lt},clearcoatNormalScale:{value:new _e(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new lt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new lt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new lt},sheen:{value:0},sheenColor:{value:new Ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new lt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new lt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new lt},transmissionSamplerSize:{value:new _e},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new lt},attenuationDistance:{value:0},attenuationColor:{value:new Ue(0)},specularColor:{value:new Ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new lt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new lt},anisotropyVector:{value:new _e},anisotropyMap:{value:null},anisotropyMapTransform:{value:new lt}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag};var Nh={r:0,b:0,g:0},zs=new hn,Qy=new ke;function e_(n,e,t,i,r,s,o){let a=new Ue(0),c=s===!0?0:1,l,h,f=null,p=0,u=null;function g(_){let x=_.isScene===!0?_.background:null;return x&&x.isTexture&&(x=(_.backgroundBlurriness>0?t:e).get(x)),x}function v(_){let x=!1,b=g(_);b===null?d(a,c):b&&b.isColor&&(d(b,1),x=!0);let E=n.xr.getEnvironmentBlendMode();E==="additive"?i.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||x)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(_,x){let b=g(x);b&&(b.isCubeTexture||b.mapping===ec)?(h===void 0&&(h=new Ge(new ht(1,1,1),new _t({name:"BackgroundCubeMaterial",uniforms:ks(er.backgroundCube.uniforms),vertexShader:er.backgroundCube.vertexShader,fragmentShader:er.backgroundCube.fragmentShader,side:yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,A,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),zs.copy(x.backgroundRotation),zs.x*=-1,zs.y*=-1,zs.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(zs.y*=-1,zs.z*=-1),h.material.uniforms.envMap.value=b,h.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Qy.makeRotationFromEuler(zs)),h.material.toneMapped=xt.getTransfer(b.colorSpace)!==Et,(f!==b||p!==b.version||u!==n.toneMapping)&&(h.material.needsUpdate=!0,f=b,p=b.version,u=n.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new Ge(new bt(2,2),new _t({name:"BackgroundMaterial",uniforms:ks(er.background.uniforms),vertexShader:er.background.vertexShader,fragmentShader:er.background.fragmentShader,side:gr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=xt.getTransfer(b.colorSpace)!==Et,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(f!==b||p!==b.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,f=b,p=b.version,u=n.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function d(_,x){_.getRGB(Nh,Vf(n)),i.buffers.color.setClear(Nh.r,Nh.g,Nh.b,x,o)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,x=1){a.set(_),c=x,d(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(_){c=_,d(a,c)},render:v,addToRenderList:m,dispose:y}}function t_(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=p(null),s=r,o=!1;function a(M,T,R,I,P){let D=!1,B=f(I,R,T);s!==B&&(s=B,l(s.object)),D=u(M,I,R,P),D&&g(M,I,R,P),P!==null&&e.update(P,n.ELEMENT_ARRAY_BUFFER),(D||o)&&(o=!1,x(M,T,R,I),P!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(P).buffer))}function c(){return n.createVertexArray()}function l(M){return n.bindVertexArray(M)}function h(M){return n.deleteVertexArray(M)}function f(M,T,R){let I=R.wireframe===!0,P=i[M.id];P===void 0&&(P={},i[M.id]=P);let D=P[T.id];D===void 0&&(D={},P[T.id]=D);let B=D[I];return B===void 0&&(B=p(c()),D[I]=B),B}function p(M){let T=[],R=[],I=[];for(let P=0;P<t;P++)T[P]=0,R[P]=0,I[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:R,attributeDivisors:I,object:M,attributes:{},index:null}}function u(M,T,R,I){let P=s.attributes,D=T.attributes,B=0,V=R.getAttributes();for(let L in V)if(V[L].location>=0){let N=P[L],O=D[L];if(O===void 0&&(L==="instanceMatrix"&&M.instanceMatrix&&(O=M.instanceMatrix),L==="instanceColor"&&M.instanceColor&&(O=M.instanceColor)),N===void 0||N.attribute!==O||O&&N.data!==O.data)return!0;B++}return s.attributesNum!==B||s.index!==I}function g(M,T,R,I){let P={},D=T.attributes,B=0,V=R.getAttributes();for(let L in V)if(V[L].location>=0){let N=D[L];N===void 0&&(L==="instanceMatrix"&&M.instanceMatrix&&(N=M.instanceMatrix),L==="instanceColor"&&M.instanceColor&&(N=M.instanceColor));let O={};O.attribute=N,N&&N.data&&(O.data=N.data),P[L]=O,B++}s.attributes=P,s.attributesNum=B,s.index=I}function v(){let M=s.newAttributes;for(let T=0,R=M.length;T<R;T++)M[T]=0}function m(M){d(M,0)}function d(M,T){let R=s.newAttributes,I=s.enabledAttributes,P=s.attributeDivisors;R[M]=1,I[M]===0&&(n.enableVertexAttribArray(M),I[M]=1),P[M]!==T&&(n.vertexAttribDivisor(M,T),P[M]=T)}function y(){let M=s.newAttributes,T=s.enabledAttributes;for(let R=0,I=T.length;R<I;R++)T[R]!==M[R]&&(n.disableVertexAttribArray(R),T[R]=0)}function _(M,T,R,I,P,D,B){B===!0?n.vertexAttribIPointer(M,T,R,P,D):n.vertexAttribPointer(M,T,R,I,P,D)}function x(M,T,R,I){v();let P=I.attributes,D=R.getAttributes(),B=T.defaultAttributeValues;for(let V in D){let L=D[V];if(L.location>=0){let G=P[V];if(G===void 0&&(V==="instanceMatrix"&&M.instanceMatrix&&(G=M.instanceMatrix),V==="instanceColor"&&M.instanceColor&&(G=M.instanceColor)),G!==void 0){let N=G.normalized,O=G.itemSize,J=e.get(G);if(J===void 0)continue;let Y=J.buffer,he=J.type,fe=J.bytesPerElement,K=he===n.INT||he===n.UNSIGNED_INT||G.gpuType===Ql;if(G.isInterleavedBufferAttribute){let $=G.data,me=$.stride,be=G.offset;if($.isInstancedInterleavedBuffer){for(let Me=0;Me<L.locationSize;Me++)d(L.location+Me,$.meshPerAttribute);M.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let Me=0;Me<L.locationSize;Me++)m(L.location+Me);n.bindBuffer(n.ARRAY_BUFFER,Y);for(let Me=0;Me<L.locationSize;Me++)_(L.location+Me,O/L.locationSize,he,N,me*fe,(be+O/L.locationSize*Me)*fe,K)}else{if(G.isInstancedBufferAttribute){for(let $=0;$<L.locationSize;$++)d(L.location+$,G.meshPerAttribute);M.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let $=0;$<L.locationSize;$++)m(L.location+$);n.bindBuffer(n.ARRAY_BUFFER,Y);for(let $=0;$<L.locationSize;$++)_(L.location+$,O/L.locationSize,he,N,O*fe,O/L.locationSize*$*fe,K)}}else if(B!==void 0){let N=B[V];if(N!==void 0)switch(N.length){case 2:n.vertexAttrib2fv(L.location,N);break;case 3:n.vertexAttrib3fv(L.location,N);break;case 4:n.vertexAttrib4fv(L.location,N);break;default:n.vertexAttrib1fv(L.location,N)}}}}y()}function b(){S();for(let M in i){let T=i[M];for(let R in T){let I=T[R];for(let P in I)h(I[P].object),delete I[P];delete T[R]}delete i[M]}}function E(M){if(i[M.id]===void 0)return;let T=i[M.id];for(let R in T){let I=T[R];for(let P in I)h(I[P].object),delete I[P];delete T[R]}delete i[M.id]}function A(M){for(let T in i){let R=i[T];if(R[M.id]===void 0)continue;let I=R[M.id];for(let P in I)h(I[P].object),delete I[P];delete R[M.id]}}function S(){w(),o=!0,s!==r&&(s=r,l(s.object))}function w(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:S,resetDefaultState:w,dispose:b,releaseStatesOfGeometry:E,releaseStatesOfProgram:A,initAttributes:v,enableAttribute:m,disableUnusedAttributes:y}}function n_(n,e,t){let i;function r(l){i=l}function s(l,h){n.drawArrays(i,l,h),t.update(h,i,1)}function o(l,h,f){f!==0&&(n.drawArraysInstanced(i,l,h,f),t.update(h,i,f))}function a(l,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,f);let u=0;for(let g=0;g<f;g++)u+=h[g];t.update(u,i,1)}function c(l,h,f,p){if(f===0)return;let u=e.get("WEBGL_multi_draw");if(u===null)for(let g=0;g<l.length;g++)o(l[g],h[g],p[g]);else{u.multiDrawArraysInstancedWEBGL(i,l,0,h,0,p,0,f);let g=0;for(let v=0;v<f;v++)g+=h[v]*p[v];t.update(g,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function i_(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(A){return!(A!==Kn&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let S=A===Qi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==fi&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==hi&&!S)}function c(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let f=t.logarithmicDepthBuffer===!0,p=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),_=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),b=g>0,E=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:p,maxTextures:u,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:y,maxVaryings:_,maxFragmentUniforms:x,vertexTextures:b,maxSamples:E}}function r_(n){let e=this,t=null,i=0,r=!1,s=!1,o=new yi,a=new lt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,p){let u=f.length!==0||p||i!==0||r;return r=p,i=f.length,u},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,p){t=h(f,p,0)},this.setState=function(f,p,u){let g=f.clippingPlanes,v=f.clipIntersection,m=f.clipShadows,d=n.get(f);if(!r||g===null||g.length===0||s&&!m)s?h(null):l();else{let y=s?0:i,_=y*4,x=d.clippingState||null;c.value=x,x=h(g,p,_,u);for(let b=0;b!==_;++b)x[b]=t[b];d.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(f,p,u,g){let v=f!==null?f.length:0,m=null;if(v!==0){if(m=c.value,g!==!0||m===null){let d=u+v*4,y=p.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<d)&&(m=new Float32Array(d));for(let _=0,x=u;_!==v;++_,x+=4)o.copy(f[_]).applyMatrix4(y,a),o.normal.toArray(m,x),m[x+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function s_(n){let e=new WeakMap;function t(o,a){return a===Kl?o.mapping=Ns:a===Jl&&(o.mapping=Bs),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Kl||a===Jl)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new yl(c.height);return l.fromEquirectangularTexture(n,o),e.set(o,l),o.addEventListener("dispose",r),t(l.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}var ko=4,P0=[.125,.215,.35,.446,.526,.582],Ws=20,Yf=new Ds,L0=new Ue,Zf=null,$f=0,Kf=0,Jf=!1,Gs=(1+Math.sqrt(5))/2,Ho=1/Gs,D0=[new k(-Gs,Ho,0),new k(Gs,Ho,0),new k(-Ho,0,Gs),new k(Ho,0,Gs),new k(0,Gs,-Ho),new k(0,Gs,Ho),new k(-1,1,-1),new k(1,1,-1),new k(-1,1,1),new k(1,1,1)],o_=new k,Vo=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100,s={}){let{size:o=256,position:a=o_}=s;Zf=this._renderer.getRenderTarget(),$f=this._renderer.getActiveCubeFace(),Kf=this._renderer.getActiveMipmapLevel(),Jf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,r,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=N0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=U0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Zf,$f,Kf),this._renderer.xr.enabled=Jf,e.scissorTest=!1,Bh(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ns||e.mapping===Bs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Zf=this._renderer.getRenderTarget(),$f=this._renderer.getActiveCubeFace(),Kf=this._renderer.getActiveMipmapLevel(),Jf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:St,minFilter:St,generateMipmaps:!1,type:Qi,format:Kn,colorSpace:Ss,depthBuffer:!1},r=F0(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=F0(e,t,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=a_(s)),this._blurMaterial=c_(s,e,t)}return r}_compileMaterial(e){let t=new Ge(this._lodPlanes[0],e);this._renderer.compile(t,Yf)}_sceneToCubeUV(e,t,i,r,s){let c=new Yt(90,1,t,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,p=f.autoClear,u=f.toneMapping;f.getClearColor(L0),f.toneMapping=br,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(r),f.clearDepth(),f.setRenderTarget(null));let v=new fn({name:"PMREM.Background",side:yn,depthWrite:!1,depthTest:!1}),m=new Ge(new ht,v),d=!1,y=e.background;y?y.isColor&&(v.color.copy(y),e.background=null,d=!0):(v.color.copy(L0),d=!0);for(let _=0;_<6;_++){let x=_%3;x===0?(c.up.set(0,l[_],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+h[_],s.y,s.z)):x===1?(c.up.set(0,0,l[_]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+h[_],s.z)):(c.up.set(0,l[_],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+h[_]));let b=this._cubeSize;Bh(r,x*b,_>2?b:0,b,b),f.setRenderTarget(r),d&&f.render(m,c),f.render(e,c)}m.geometry.dispose(),m.material.dispose(),f.toneMapping=u,f.autoClear=p,e.background=y}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===Ns||e.mapping===Bs;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=N0()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=U0());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new Ge(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let c=this._cubeSize;Bh(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(o,Yf)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=D0[(r-s-1)%D0.length];this._blur(e,s-1,s,o,a)}t.autoClear=i}_blur(e,t,i,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,r,"latitudinal",s),this._halfBlur(o,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new Ge(this._lodPlanes[r],l),p=l.uniforms,u=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*u):2*Math.PI/(2*Ws-1),v=s/g,m=isFinite(s)?1+Math.floor(h*v):Ws;m>Ws&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ws}`);let d=[],y=0;for(let A=0;A<Ws;++A){let S=A/v,w=Math.exp(-S*S/2);d.push(w),A===0?y+=w:A<m&&(y+=2*w)}for(let A=0;A<d.length;A++)d[A]=d[A]/y;p.envMap.value=e.texture,p.samples.value=m,p.weights.value=d,p.latitudinal.value=o==="latitudinal",a&&(p.poleAxis.value=a);let{_lodMax:_}=this;p.dTheta.value=g,p.mipInt.value=_-i;let x=this._sizeLods[r],b=3*x*(r>_-ko?r-_+ko:0),E=4*(this._cubeSize-x);Bh(t,b,E,3*x,2*x),c.setRenderTarget(t),c.render(f,Yf)}};function a_(n){let e=[],t=[],i=[],r=n,s=n-ko+1+P0.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);t.push(a);let c=1/a;o>n-ko?c=P0[o-n+ko-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),h=-l,f=1+l,p=[h,h,f,h,f,f,h,h,f,f,h,f],u=6,g=6,v=3,m=2,d=1,y=new Float32Array(v*g*u),_=new Float32Array(m*g*u),x=new Float32Array(d*g*u);for(let E=0;E<u;E++){let A=E%3*2/3-1,S=E>2?0:-1,w=[A,S,0,A+2/3,S,0,A+2/3,S+1,0,A,S,0,A+2/3,S+1,0,A,S+1,0];y.set(w,v*g*E),_.set(p,m*g*E);let M=[E,E,E,E,E,E];x.set(M,d*g*E)}let b=new et;b.setAttribute("position",new it(y,v)),b.setAttribute("uv",new it(_,m)),b.setAttribute("faceIndex",new it(x,d)),e.push(b),r>ko&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function F0(n,e,t){let i=new tn(n,e,t);return i.texture.mapping=ec,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Bh(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function c_(n,e,t){let i=new Float32Array(Ws),r=new k(0,1,0);return new _t({name:"SphericalGaussianBlur",defines:{n:Ws,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:ad(),fragmentShader:`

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
		`,blending:_r,depthTest:!1,depthWrite:!1})}function U0(){return new _t({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ad(),fragmentShader:`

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
		`,blending:_r,depthTest:!1,depthWrite:!1})}function N0(){return new _t({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ad(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:_r,depthTest:!1,depthWrite:!1})}function ad(){return`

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
	`}function l_(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===Kl||c===Jl,h=c===Ns||c===Bs;if(l||h){let f=e.get(a),p=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==p)return t===null&&(t=new Vo(n)),f=l?t.fromEquirectangular(a,f):t.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),f.texture;if(f!==void 0)return f.texture;{let u=a.image;return l&&u&&u.height>0||h&&u&&r(u)?(t===null&&(t=new Vo(n)),f=l?t.fromEquirectangular(a):t.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),a.addEventListener("dispose",s),f.texture):null}}}return a}function r(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function s(a){let c=a.target;c.removeEventListener("dispose",s);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function h_(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&Ro("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function u_(n,e,t,i){let r={},s=new WeakMap;function o(f){let p=f.target;p.index!==null&&e.remove(p.index);for(let g in p.attributes)e.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete r[p.id];let u=s.get(p);u&&(e.remove(u),s.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function a(f,p){return r[p.id]===!0||(p.addEventListener("dispose",o),r[p.id]=!0,t.memory.geometries++),p}function c(f){let p=f.attributes;for(let u in p)e.update(p[u],n.ARRAY_BUFFER)}function l(f){let p=[],u=f.index,g=f.attributes.position,v=0;if(u!==null){let y=u.array;v=u.version;for(let _=0,x=y.length;_<x;_+=3){let b=y[_+0],E=y[_+1],A=y[_+2];p.push(b,E,E,A,A,b)}}else if(g!==void 0){let y=g.array;v=g.version;for(let _=0,x=y.length/3-1;_<x;_+=3){let b=_+0,E=_+1,A=_+2;p.push(b,E,E,A,A,b)}}else return;let m=new(zf(p)?Oa:Ba)(p,1);m.version=v;let d=s.get(f);d&&e.remove(d),s.set(f,m)}function h(f){let p=s.get(f);if(p){let u=f.index;u!==null&&p.version<u.version&&l(f)}else l(f);return s.get(f)}return{get:a,update:c,getWireframeAttribute:h}}function f_(n,e,t){let i;function r(p){i=p}let s,o;function a(p){s=p.type,o=p.bytesPerElement}function c(p,u){n.drawElements(i,u,s,p*o),t.update(u,i,1)}function l(p,u,g){g!==0&&(n.drawElementsInstanced(i,u,s,p*o,g),t.update(u,i,g))}function h(p,u,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,s,p,0,g);let m=0;for(let d=0;d<g;d++)m+=u[d];t.update(m,i,1)}function f(p,u,g,v){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<p.length;d++)l(p[d]/o,u[d],v[d]);else{m.multiDrawElementsInstancedWEBGL(i,u,0,s,p,0,v,0,g);let d=0;for(let y=0;y<g;y++)d+=u[y]*v[y];t.update(d,i,1)}}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function d_(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function p_(n,e,t){let i=new WeakMap,r=new ct;function s(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,p=i.get(a);if(p===void 0||p.count!==f){let w=function(){A.dispose(),i.delete(a),a.removeEventListener("dispose",w)};p!==void 0&&p.texture.dispose();let u=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],_=0;u===!0&&(_=1),g===!0&&(_=2),v===!0&&(_=3);let x=a.attributes.position.count*_,b=1;x>e.maxTextureSize&&(b=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let E=new Float32Array(x*b*4*f),A=new Da(E,x,b,f);A.type=hi,A.needsUpdate=!0;let S=_*4;for(let M=0;M<f;M++){let T=m[M],R=d[M],I=y[M],P=x*b*4*M;for(let D=0;D<T.count;D++){let B=D*S;u===!0&&(r.fromBufferAttribute(T,D),E[P+B+0]=r.x,E[P+B+1]=r.y,E[P+B+2]=r.z,E[P+B+3]=0),g===!0&&(r.fromBufferAttribute(R,D),E[P+B+4]=r.x,E[P+B+5]=r.y,E[P+B+6]=r.z,E[P+B+7]=0),v===!0&&(r.fromBufferAttribute(I,D),E[P+B+8]=r.x,E[P+B+9]=r.y,E[P+B+10]=r.z,E[P+B+11]=I.itemSize===4?r.w:1)}}p={count:f,texture:A,size:new _e(x,b)},i.set(a,p),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let u=0;for(let v=0;v<l.length;v++)u+=l[v];let g=a.morphTargetsRelative?1:1-u;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",p.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",p.size)}return{update:s}}function m_(n,e,t,i){let r=new WeakMap;function s(c){let l=i.render.frame,h=c.geometry,f=e.get(c,h);if(r.get(f)!==l&&(e.update(f),r.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==l&&(p.update(),r.set(p,l))}return f}function o(){r=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:o}}var tm=new On,B0=new za(1,1),nm=new Da,im=new Fa,rm=new Ha,O0=[],H0=[],k0=new Float32Array(16),z0=new Float32Array(9),V0=new Float32Array(4);function Go(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=O0[r];if(s===void 0&&(s=new Float32Array(r),O0[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function nn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function rn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function kh(n,e){let t=H0[e];t===void 0&&(t=new Int32Array(e),H0[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function g_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function x_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;n.uniform2fv(this.addr,e),rn(t,e)}}function v_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(nn(t,e))return;n.uniform3fv(this.addr,e),rn(t,e)}}function y_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;n.uniform4fv(this.addr,e),rn(t,e)}}function __(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(nn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),rn(t,e)}else{if(nn(t,i))return;V0.set(i),n.uniformMatrix2fv(this.addr,!1,V0),rn(t,i)}}function b_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(nn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),rn(t,e)}else{if(nn(t,i))return;z0.set(i),n.uniformMatrix3fv(this.addr,!1,z0),rn(t,i)}}function M_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(nn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),rn(t,e)}else{if(nn(t,i))return;k0.set(i),n.uniformMatrix4fv(this.addr,!1,k0),rn(t,i)}}function E_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function w_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;n.uniform2iv(this.addr,e),rn(t,e)}}function S_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(nn(t,e))return;n.uniform3iv(this.addr,e),rn(t,e)}}function T_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;n.uniform4iv(this.addr,e),rn(t,e)}}function A_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function R_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;n.uniform2uiv(this.addr,e),rn(t,e)}}function C_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(nn(t,e))return;n.uniform3uiv(this.addr,e),rn(t,e)}}function I_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;n.uniform4uiv(this.addr,e),rn(t,e)}}function P_(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(B0.compareFunction=Of,s=B0):s=tm,t.setTexture2D(e||s,r)}function L_(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||im,r)}function D_(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||rm,r)}function F_(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||nm,r)}function U_(n){switch(n){case 5126:return g_;case 35664:return x_;case 35665:return v_;case 35666:return y_;case 35674:return __;case 35675:return b_;case 35676:return M_;case 5124:case 35670:return E_;case 35667:case 35671:return w_;case 35668:case 35672:return S_;case 35669:case 35673:return T_;case 5125:return A_;case 36294:return R_;case 36295:return C_;case 36296:return I_;case 35678:case 36198:case 36298:case 36306:case 35682:return P_;case 35679:case 36299:case 36307:return L_;case 35680:case 36300:case 36308:case 36293:return D_;case 36289:case 36303:case 36311:case 36292:return F_}}function N_(n,e){n.uniform1fv(this.addr,e)}function B_(n,e){let t=Go(e,this.size,2);n.uniform2fv(this.addr,t)}function O_(n,e){let t=Go(e,this.size,3);n.uniform3fv(this.addr,t)}function H_(n,e){let t=Go(e,this.size,4);n.uniform4fv(this.addr,t)}function k_(n,e){let t=Go(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function z_(n,e){let t=Go(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function V_(n,e){let t=Go(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function G_(n,e){n.uniform1iv(this.addr,e)}function W_(n,e){n.uniform2iv(this.addr,e)}function X_(n,e){n.uniform3iv(this.addr,e)}function q_(n,e){n.uniform4iv(this.addr,e)}function Y_(n,e){n.uniform1uiv(this.addr,e)}function Z_(n,e){n.uniform2uiv(this.addr,e)}function $_(n,e){n.uniform3uiv(this.addr,e)}function K_(n,e){n.uniform4uiv(this.addr,e)}function J_(n,e,t){let i=this.cache,r=e.length,s=kh(t,r);nn(i,s)||(n.uniform1iv(this.addr,s),rn(i,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||tm,s[o])}function j_(n,e,t){let i=this.cache,r=e.length,s=kh(t,r);nn(i,s)||(n.uniform1iv(this.addr,s),rn(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||im,s[o])}function Q_(n,e,t){let i=this.cache,r=e.length,s=kh(t,r);nn(i,s)||(n.uniform1iv(this.addr,s),rn(i,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||rm,s[o])}function e3(n,e,t){let i=this.cache,r=e.length,s=kh(t,r);nn(i,s)||(n.uniform1iv(this.addr,s),rn(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||nm,s[o])}function t3(n){switch(n){case 5126:return N_;case 35664:return B_;case 35665:return O_;case 35666:return H_;case 35674:return k_;case 35675:return z_;case 35676:return V_;case 5124:case 35670:return G_;case 35667:case 35671:return W_;case 35668:case 35672:return X_;case 35669:case 35673:return q_;case 5125:return Y_;case 36294:return Z_;case 36295:return $_;case 36296:return K_;case 35678:case 36198:case 36298:case 36306:case 35682:return J_;case 35679:case 36299:case 36307:return j_;case 35680:case 36300:case 36308:case 36293:return Q_;case 36289:case 36303:case 36311:case 36292:return e3}}var Qf=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=U_(t.type)}},ed=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=t3(t.type)}},td=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],i)}}},jf=/(\w+)(\])?(\[|\.)?/g;function G0(n,e){n.seq.push(e),n.map[e.id]=e}function n3(n,e,t){let i=n.name,r=i.length;for(jf.lastIndex=0;;){let s=jf.exec(i),o=jf.lastIndex,a=s[1],c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){G0(t,l===void 0?new Qf(a,n,e):new ed(a,n,e));break}else{let f=t.map[a];f===void 0&&(f=new td(a),G0(t,f)),t=f}}}var zo=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);n3(s,o,this)}}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&i.push(o)}return i}};function W0(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var i3=37297,r3=0;function s3(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var X0=new lt;function o3(n){xt._getMatrix(X0,xt.workingColorSpace,n);let e=`mat3( ${X0.elements.map(t=>t.toFixed(4))} )`;switch(xt.getTransfer(n)){case Ia:return[e,"LinearTransferOETF"];case Et:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function q0(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+s3(n.getShaderSource(e),a)}else return s}function a3(n,e){let t=o3(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function c3(n,e){let t;switch(e){case a0:t="Linear";break;case c0:t="Reinhard";break;case l0:t="Cineon";break;case h0:t="ACESFilmic";break;case $l:t="AgX";break;case f0:t="Neutral";break;case u0:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Oh=new k;function l3(){xt.getLuminanceCoefficients(Oh);let n=Oh.x.toFixed(4),e=Oh.y.toFixed(4),t=Oh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function h3(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ac).join(`
`)}function u3(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function f3(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),o=s.name,a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function ac(n){return n!==""}function Y0(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Z0(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var d3=/^[ \t]*#include +<([\w\d./]+)>/gm;function nd(n){return n.replace(d3,m3)}var p3=new Map;function m3(n,e){let t=ot[e];if(t===void 0){let i=p3.get(e);if(i!==void 0)t=ot[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return nd(t)}var g3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function $0(n){return n.replace(g3,x3)}function x3(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function K0(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function v3(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Qa?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Gp?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===ji&&(e="SHADOWMAP_TYPE_VSM"),e}function y3(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Ns:case Bs:e="ENVMAP_TYPE_CUBE";break;case ec:e="ENVMAP_TYPE_CUBE_UV";break}return e}function _3(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Bs:e="ENVMAP_MODE_REFRACTION";break}return e}function b3(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Zl:e="ENVMAP_BLENDING_MULTIPLY";break;case s0:e="ENVMAP_BLENDING_MIX";break;case o0:e="ENVMAP_BLENDING_ADD";break}return e}function M3(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function E3(n,e,t,i){let r=n.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,c=v3(t),l=y3(t),h=_3(t),f=b3(t),p=M3(t),u=h3(t),g=u3(s),v=r.createProgram(),m,d,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ac).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ac).join(`
`),d.length>0&&(d+=`
`)):(m=[K0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ac).join(`
`),d=[K0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==br?"#define TONE_MAPPING":"",t.toneMapping!==br?ot.tonemapping_pars_fragment:"",t.toneMapping!==br?c3("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ot.colorspace_pars_fragment,a3("linearToOutputTexel",t.outputColorSpace),l3(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ac).join(`
`)),o=nd(o),o=Y0(o,t),o=Z0(o,t),a=nd(a),a=Y0(a,t),a=Z0(a,t),o=$0(o),a=$0(a),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",t.glslVersion===Hf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Hf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let _=y+m+o,x=y+d+a,b=W0(r,r.VERTEX_SHADER,_),E=W0(r,r.FRAGMENT_SHADER,x);r.attachShader(v,b),r.attachShader(v,E),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function A(T){if(n.debug.checkShaderErrors){let R=r.getProgramInfoLog(v)||"",I=r.getShaderInfoLog(b)||"",P=r.getShaderInfoLog(E)||"",D=R.trim(),B=I.trim(),V=P.trim(),L=!0,G=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(L=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,v,b,E);else{let N=q0(r,b,"vertex"),O=q0(r,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+D+`
`+N+`
`+O)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(B===""||V==="")&&(G=!1);G&&(T.diagnostics={runnable:L,programLog:D,vertexShader:{log:B,prefix:m},fragmentShader:{log:V,prefix:d}})}r.deleteShader(b),r.deleteShader(E),S=new zo(r,v),w=f3(r,v)}let S;this.getUniforms=function(){return S===void 0&&A(this),S};let w;this.getAttributes=function(){return w===void 0&&A(this),w};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=r.getProgramParameter(v,i3)),M},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=r3++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=b,this.fragmentShader=E,this}var w3=0,id=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new rd(e),t.set(e,i)),i}},rd=class{constructor(e){this.id=w3++,this.code=e,this.usedTimes=0}};function S3(n,e,t,i,r,s,o){let a=new Na,c=new id,l=new Set,h=[],f=r.logarithmicDepthBuffer,p=r.vertexTextures,u=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(w){return l.add(w),w===0?"uv":`uv${w}`}function m(w,M,T,R,I){let P=R.fog,D=I.geometry,B=w.isMeshStandardMaterial?R.environment:null,V=(w.isMeshStandardMaterial?t:e).get(w.envMap||B),L=V&&V.mapping===ec?V.image.height:null,G=g[w.type];w.precision!==null&&(u=r.getMaxPrecision(w.precision),u!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",u,"instead."));let N=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,O=N!==void 0?N.length:0,J=0;D.morphAttributes.position!==void 0&&(J=1),D.morphAttributes.normal!==void 0&&(J=2),D.morphAttributes.color!==void 0&&(J=3);let Y,he,fe,K;if(G){let Ke=er[G];Y=Ke.vertexShader,he=Ke.fragmentShader}else Y=w.vertexShader,he=w.fragmentShader,c.update(w),fe=c.getVertexShaderID(w),K=c.getFragmentShaderID(w);let $=n.getRenderTarget(),me=n.state.buffers.depth.getReversed(),be=I.isInstancedMesh===!0,Me=I.isBatchedMesh===!0,Ie=!!w.map,Xe=!!w.matcap,U=!!V,W=!!w.aoMap,Z=!!w.lightMap,ee=!!w.bumpMap,q=!!w.normalMap,re=!!w.displacementMap,se=!!w.emissiveMap,ae=!!w.metalnessMap,ye=!!w.roughnessMap,Se=w.anisotropy>0,F=w.clearcoat>0,C=w.dispersion>0,z=w.iridescence>0,Q=w.sheen>0,le=w.transmission>0,X=Se&&!!w.anisotropyMap,pe=F&&!!w.clearcoatMap,ue=F&&!!w.clearcoatNormalMap,ie=F&&!!w.clearcoatRoughnessMap,ne=z&&!!w.iridescenceMap,te=z&&!!w.iridescenceThicknessMap,de=Q&&!!w.sheenColorMap,xe=Q&&!!w.sheenRoughnessMap,Re=!!w.specularMap,Ae=!!w.specularColorMap,Ne=!!w.specularIntensityMap,j=le&&!!w.transmissionMap,Ee=le&&!!w.thicknessMap,Ce=!!w.gradientMap,Be=!!w.alphaMap,Te=w.alphaTest>0,we=!!w.alphaHash,Le=!!w.extensions,Fe=br;w.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(Fe=n.toneMapping);let Ye={shaderID:G,shaderType:w.type,shaderName:w.name,vertexShader:Y,fragmentShader:he,defines:w.defines,customVertexShaderID:fe,customFragmentShaderID:K,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:u,batching:Me,batchingColor:Me&&I._colorsTexture!==null,instancing:be,instancingColor:be&&I.instanceColor!==null,instancingMorph:be&&I.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:$===null?n.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:Ss,alphaToCoverage:!!w.alphaToCoverage,map:Ie,matcap:Xe,envMap:U,envMapMode:U&&V.mapping,envMapCubeUVHeight:L,aoMap:W,lightMap:Z,bumpMap:ee,normalMap:q,displacementMap:p&&re,emissiveMap:se,normalMapObjectSpace:q&&w.normalMapType===m0,normalMapTangentSpace:q&&w.normalMapType===Fh,metalnessMap:ae,roughnessMap:ye,anisotropy:Se,anisotropyMap:X,clearcoat:F,clearcoatMap:pe,clearcoatNormalMap:ue,clearcoatRoughnessMap:ie,dispersion:C,iridescence:z,iridescenceMap:ne,iridescenceThicknessMap:te,sheen:Q,sheenColorMap:de,sheenRoughnessMap:xe,specularMap:Re,specularColorMap:Ae,specularIntensityMap:Ne,transmission:le,transmissionMap:j,thicknessMap:Ee,gradientMap:Ce,opaque:w.transparent===!1&&w.blending===Es&&w.alphaToCoverage===!1,alphaMap:Be,alphaTest:Te,alphaHash:we,combine:w.combine,mapUv:Ie&&v(w.map.channel),aoMapUv:W&&v(w.aoMap.channel),lightMapUv:Z&&v(w.lightMap.channel),bumpMapUv:ee&&v(w.bumpMap.channel),normalMapUv:q&&v(w.normalMap.channel),displacementMapUv:re&&v(w.displacementMap.channel),emissiveMapUv:se&&v(w.emissiveMap.channel),metalnessMapUv:ae&&v(w.metalnessMap.channel),roughnessMapUv:ye&&v(w.roughnessMap.channel),anisotropyMapUv:X&&v(w.anisotropyMap.channel),clearcoatMapUv:pe&&v(w.clearcoatMap.channel),clearcoatNormalMapUv:ue&&v(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ie&&v(w.clearcoatRoughnessMap.channel),iridescenceMapUv:ne&&v(w.iridescenceMap.channel),iridescenceThicknessMapUv:te&&v(w.iridescenceThicknessMap.channel),sheenColorMapUv:de&&v(w.sheenColorMap.channel),sheenRoughnessMapUv:xe&&v(w.sheenRoughnessMap.channel),specularMapUv:Re&&v(w.specularMap.channel),specularColorMapUv:Ae&&v(w.specularColorMap.channel),specularIntensityMapUv:Ne&&v(w.specularIntensityMap.channel),transmissionMapUv:j&&v(w.transmissionMap.channel),thicknessMapUv:Ee&&v(w.thicknessMap.channel),alphaMapUv:Be&&v(w.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(q||Se),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!D.attributes.uv&&(Ie||Be),fog:!!P,useFog:w.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:me,skinning:I.isSkinnedMesh===!0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:O,morphTextureStride:J,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:n.shadowMap.enabled&&T.length>0,shadowMapType:n.shadowMap.type,toneMapping:Fe,decodeVideoTexture:Ie&&w.map.isVideoTexture===!0&&xt.getTransfer(w.map.colorSpace)===Et,decodeVideoTextureEmissive:se&&w.emissiveMap.isVideoTexture===!0&&xt.getTransfer(w.emissiveMap.colorSpace)===Et,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===dn,flipSided:w.side===yn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Le&&w.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Le&&w.extensions.multiDraw===!0||Me)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Ye.vertexUv1s=l.has(1),Ye.vertexUv2s=l.has(2),Ye.vertexUv3s=l.has(3),l.clear(),Ye}function d(w){let M=[];if(w.shaderID?M.push(w.shaderID):(M.push(w.customVertexShaderID),M.push(w.customFragmentShaderID)),w.defines!==void 0)for(let T in w.defines)M.push(T),M.push(w.defines[T]);return w.isRawShaderMaterial===!1&&(y(M,w),_(M,w),M.push(n.outputColorSpace)),M.push(w.customProgramCacheKey),M.join()}function y(w,M){w.push(M.precision),w.push(M.outputColorSpace),w.push(M.envMapMode),w.push(M.envMapCubeUVHeight),w.push(M.mapUv),w.push(M.alphaMapUv),w.push(M.lightMapUv),w.push(M.aoMapUv),w.push(M.bumpMapUv),w.push(M.normalMapUv),w.push(M.displacementMapUv),w.push(M.emissiveMapUv),w.push(M.metalnessMapUv),w.push(M.roughnessMapUv),w.push(M.anisotropyMapUv),w.push(M.clearcoatMapUv),w.push(M.clearcoatNormalMapUv),w.push(M.clearcoatRoughnessMapUv),w.push(M.iridescenceMapUv),w.push(M.iridescenceThicknessMapUv),w.push(M.sheenColorMapUv),w.push(M.sheenRoughnessMapUv),w.push(M.specularMapUv),w.push(M.specularColorMapUv),w.push(M.specularIntensityMapUv),w.push(M.transmissionMapUv),w.push(M.thicknessMapUv),w.push(M.combine),w.push(M.fogExp2),w.push(M.sizeAttenuation),w.push(M.morphTargetsCount),w.push(M.morphAttributeCount),w.push(M.numDirLights),w.push(M.numPointLights),w.push(M.numSpotLights),w.push(M.numSpotLightMaps),w.push(M.numHemiLights),w.push(M.numRectAreaLights),w.push(M.numDirLightShadows),w.push(M.numPointLightShadows),w.push(M.numSpotLightShadows),w.push(M.numSpotLightShadowsWithMaps),w.push(M.numLightProbes),w.push(M.shadowMapType),w.push(M.toneMapping),w.push(M.numClippingPlanes),w.push(M.numClipIntersection),w.push(M.depthPacking)}function _(w,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),w.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),w.push(a.mask)}function x(w){let M=g[w.type],T;if(M){let R=er[M];T=Uh.clone(R.uniforms)}else T=w.uniforms;return T}function b(w,M){let T;for(let R=0,I=h.length;R<I;R++){let P=h[R];if(P.cacheKey===M){T=P,++T.usedTimes;break}}return T===void 0&&(T=new E3(n,M,w,s),h.push(T)),T}function E(w){if(--w.usedTimes===0){let M=h.indexOf(w);h[M]=h[h.length-1],h.pop(),w.destroy()}}function A(w){c.remove(w)}function S(){c.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:x,acquireProgram:b,releaseProgram:E,releaseShaderCache:A,programs:h,dispose:S}}function T3(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,c){n.get(o)[a]=c}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function A3(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function J0(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function j0(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(f,p,u,g,v,m){let d=n[e];return d===void 0?(d={id:f.id,object:f,geometry:p,material:u,groupOrder:g,renderOrder:f.renderOrder,z:v,group:m},n[e]=d):(d.id=f.id,d.object=f,d.geometry=p,d.material=u,d.groupOrder=g,d.renderOrder=f.renderOrder,d.z=v,d.group=m),e++,d}function a(f,p,u,g,v,m){let d=o(f,p,u,g,v,m);u.transmission>0?i.push(d):u.transparent===!0?r.push(d):t.push(d)}function c(f,p,u,g,v,m){let d=o(f,p,u,g,v,m);u.transmission>0?i.unshift(d):u.transparent===!0?r.unshift(d):t.unshift(d)}function l(f,p){t.length>1&&t.sort(f||A3),i.length>1&&i.sort(p||J0),r.length>1&&r.sort(p||J0)}function h(){for(let f=e,p=n.length;f<p;f++){let u=n[f];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:a,unshift:c,finish:h,sort:l}}function R3(){let n=new WeakMap;function e(i,r){let s=n.get(i),o;return s===void 0?(o=new j0,n.set(i,[o])):r>=s.length?(o=new j0,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function C3(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new k,color:new Ue};break;case"SpotLight":t={position:new k,direction:new k,color:new Ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new k,color:new Ue,distance:0,decay:0};break;case"HemisphereLight":t={direction:new k,skyColor:new Ue,groundColor:new Ue};break;case"RectAreaLight":t={color:new Ue,position:new k,halfWidth:new k,halfHeight:new k};break}return n[e.id]=t,t}}}function I3(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new _e,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var P3=0;function L3(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function D3(n){let e=new C3,t=I3(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new k);let r=new k,s=new ke,o=new ke;function a(l){let h=0,f=0,p=0;for(let w=0;w<9;w++)i.probe[w].set(0,0,0);let u=0,g=0,v=0,m=0,d=0,y=0,_=0,x=0,b=0,E=0,A=0;l.sort(L3);for(let w=0,M=l.length;w<M;w++){let T=l[w],R=T.color,I=T.intensity,P=T.distance,D=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)h+=R.r*I,f+=R.g*I,p+=R.b*I;else if(T.isLightProbe){for(let B=0;B<9;B++)i.probe[B].addScaledVector(T.sh.coefficients[B],I);A++}else if(T.isDirectionalLight){let B=e.get(T);if(B.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let V=T.shadow,L=t.get(T);L.shadowIntensity=V.intensity,L.shadowBias=V.bias,L.shadowNormalBias=V.normalBias,L.shadowRadius=V.radius,L.shadowMapSize=V.mapSize,i.directionalShadow[u]=L,i.directionalShadowMap[u]=D,i.directionalShadowMatrix[u]=T.shadow.matrix,y++}i.directional[u]=B,u++}else if(T.isSpotLight){let B=e.get(T);B.position.setFromMatrixPosition(T.matrixWorld),B.color.copy(R).multiplyScalar(I),B.distance=P,B.coneCos=Math.cos(T.angle),B.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),B.decay=T.decay,i.spot[v]=B;let V=T.shadow;if(T.map&&(i.spotLightMap[b]=T.map,b++,V.updateMatrices(T),T.castShadow&&E++),i.spotLightMatrix[v]=V.matrix,T.castShadow){let L=t.get(T);L.shadowIntensity=V.intensity,L.shadowBias=V.bias,L.shadowNormalBias=V.normalBias,L.shadowRadius=V.radius,L.shadowMapSize=V.mapSize,i.spotShadow[v]=L,i.spotShadowMap[v]=D,x++}v++}else if(T.isRectAreaLight){let B=e.get(T);B.color.copy(R).multiplyScalar(I),B.halfWidth.set(T.width*.5,0,0),B.halfHeight.set(0,T.height*.5,0),i.rectArea[m]=B,m++}else if(T.isPointLight){let B=e.get(T);if(B.color.copy(T.color).multiplyScalar(T.intensity),B.distance=T.distance,B.decay=T.decay,T.castShadow){let V=T.shadow,L=t.get(T);L.shadowIntensity=V.intensity,L.shadowBias=V.bias,L.shadowNormalBias=V.normalBias,L.shadowRadius=V.radius,L.shadowMapSize=V.mapSize,L.shadowCameraNear=V.camera.near,L.shadowCameraFar=V.camera.far,i.pointShadow[g]=L,i.pointShadowMap[g]=D,i.pointShadowMatrix[g]=T.shadow.matrix,_++}i.point[g]=B,g++}else if(T.isHemisphereLight){let B=e.get(T);B.skyColor.copy(T.color).multiplyScalar(I),B.groundColor.copy(T.groundColor).multiplyScalar(I),i.hemi[d]=B,d++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Oe.LTC_FLOAT_1,i.rectAreaLTC2=Oe.LTC_FLOAT_2):(i.rectAreaLTC1=Oe.LTC_HALF_1,i.rectAreaLTC2=Oe.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=p;let S=i.hash;(S.directionalLength!==u||S.pointLength!==g||S.spotLength!==v||S.rectAreaLength!==m||S.hemiLength!==d||S.numDirectionalShadows!==y||S.numPointShadows!==_||S.numSpotShadows!==x||S.numSpotMaps!==b||S.numLightProbes!==A)&&(i.directional.length=u,i.spot.length=v,i.rectArea.length=m,i.point.length=g,i.hemi.length=d,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=_,i.pointShadowMap.length=_,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=_,i.spotLightMatrix.length=x+b-E,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=A,S.directionalLength=u,S.pointLength=g,S.spotLength=v,S.rectAreaLength=m,S.hemiLength=d,S.numDirectionalShadows=y,S.numPointShadows=_,S.numSpotShadows=x,S.numSpotMaps=b,S.numLightProbes=A,i.version=P3++)}function c(l,h){let f=0,p=0,u=0,g=0,v=0,m=h.matrixWorldInverse;for(let d=0,y=l.length;d<y;d++){let _=l[d];if(_.isDirectionalLight){let x=i.directional[f];x.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(m),f++}else if(_.isSpotLight){let x=i.spot[u];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(m),u++}else if(_.isRectAreaLight){let x=i.rectArea[g];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(m),o.identity(),s.copy(_.matrixWorld),s.premultiply(m),o.extractRotation(s),x.halfWidth.set(_.width*.5,0,0),x.halfHeight.set(0,_.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(_.isPointLight){let x=i.point[p];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(m),p++}else if(_.isHemisphereLight){let x=i.hemi[v];x.direction.setFromMatrixPosition(_.matrixWorld),x.direction.transformDirection(m),v++}}}return{setup:a,setupView:c,state:i}}function Q0(n){let e=new D3(n),t=[],i=[];function r(h){l.camera=h,t.length=0,i.length=0}function s(h){t.push(h)}function o(h){i.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function F3(n){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new Q0(n),e.set(r,[a])):s>=o.length?(a=new Q0(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var U3=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,N3=`uniform sampler2D shadow_pass;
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
}`;function B3(n,e,t){let i=new Xr,r=new _e,s=new _e,o=new ct,a=new Fo({depthPacking:Dh}),c=new Tl,l={},h=t.maxTextureSize,f={[gr]:yn,[yn]:gr,[dn]:dn},p=new _t({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new _e},radius:{value:4}},vertexShader:U3,fragmentShader:N3}),u=p.clone();u.defines.HORIZONTAL_PASS=1;let g=new et;g.setAttribute("position",new it(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Ge(g,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Qa;let d=this.type;this.render=function(E,A,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let w=n.getRenderTarget(),M=n.getActiveCubeFace(),T=n.getActiveMipmapLevel(),R=n.state;R.setBlending(_r),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let I=d!==ji&&this.type===ji,P=d===ji&&this.type!==ji;for(let D=0,B=E.length;D<B;D++){let V=E[D],L=V.shadow;if(L===void 0){console.warn("THREE.WebGLShadowMap:",V,"has no shadow.");continue}if(L.autoUpdate===!1&&L.needsUpdate===!1)continue;r.copy(L.mapSize);let G=L.getFrameExtents();if(r.multiply(G),s.copy(L.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/G.x),r.x=s.x*G.x,L.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/G.y),r.y=s.y*G.y,L.mapSize.y=s.y)),L.map===null||I===!0||P===!0){let O=this.type!==ji?{minFilter:$n,magFilter:$n}:{};L.map!==null&&L.map.dispose(),L.map=new tn(r.x,r.y,O),L.map.texture.name=V.name+".shadowMap",L.camera.updateProjectionMatrix()}n.setRenderTarget(L.map),n.clear();let N=L.getViewportCount();for(let O=0;O<N;O++){let J=L.getViewport(O);o.set(s.x*J.x,s.y*J.y,s.x*J.z,s.y*J.w),R.viewport(o),L.updateMatrices(V,O),i=L.getFrustum(),x(A,S,L.camera,V,this.type)}L.isPointLightShadow!==!0&&this.type===ji&&y(L,S),L.needsUpdate=!1}d=this.type,m.needsUpdate=!1,n.setRenderTarget(w,M,T)};function y(E,A){let S=e.update(v);p.defines.VSM_SAMPLES!==E.blurSamples&&(p.defines.VSM_SAMPLES=E.blurSamples,u.defines.VSM_SAMPLES=E.blurSamples,p.needsUpdate=!0,u.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new tn(r.x,r.y)),p.uniforms.shadow_pass.value=E.map.texture,p.uniforms.resolution.value=E.mapSize,p.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(A,null,S,p,v,null),u.uniforms.shadow_pass.value=E.mapPass.texture,u.uniforms.resolution.value=E.mapSize,u.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(A,null,S,u,v,null)}function _(E,A,S,w){let M=null,T=S.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(T!==void 0)M=T;else if(M=S.isPointLight===!0?c:a,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let R=M.uuid,I=A.uuid,P=l[R];P===void 0&&(P={},l[R]=P);let D=P[I];D===void 0&&(D=M.clone(),P[I]=D,A.addEventListener("dispose",b)),M=D}if(M.visible=A.visible,M.wireframe=A.wireframe,w===ji?M.side=A.shadowSide!==null?A.shadowSide:A.side:M.side=A.shadowSide!==null?A.shadowSide:f[A.side],M.alphaMap=A.alphaMap,M.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,M.map=A.map,M.clipShadows=A.clipShadows,M.clippingPlanes=A.clippingPlanes,M.clipIntersection=A.clipIntersection,M.displacementMap=A.displacementMap,M.displacementScale=A.displacementScale,M.displacementBias=A.displacementBias,M.wireframeLinewidth=A.wireframeLinewidth,M.linewidth=A.linewidth,S.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let R=n.properties.get(M);R.light=S}return M}function x(E,A,S,w,M){if(E.visible===!1)return;if(E.layers.test(A.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&M===ji)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,E.matrixWorld);let I=e.update(E),P=E.material;if(Array.isArray(P)){let D=I.groups;for(let B=0,V=D.length;B<V;B++){let L=D[B],G=P[L.materialIndex];if(G&&G.visible){let N=_(E,G,w,M);E.onBeforeShadow(n,E,A,S,I,N,L),n.renderBufferDirect(S,null,I,N,E,L),E.onAfterShadow(n,E,A,S,I,N,L)}}}else if(P.visible){let D=_(E,P,w,M);E.onBeforeShadow(n,E,A,S,I,D,null),n.renderBufferDirect(S,null,I,D,E,null),E.onAfterShadow(n,E,A,S,I,D,null)}}let R=E.children;for(let I=0,P=R.length;I<P;I++)x(R[I],A,S,w,M)}function b(E){E.target.removeEventListener("dispose",b);for(let S in l){let w=l[S],M=E.target.uuid;M in w&&(w[M].dispose(),delete w[M])}}}var O3={[zl]:Vl,[Gl]:ql,[Wl]:Yl,[ws]:Xl,[Vl]:zl,[ql]:Gl,[Yl]:Wl,[Xl]:ws};function H3(n,e){function t(){let j=!1,Ee=new ct,Ce=null,Be=new ct(0,0,0,0);return{setMask:function(Te){Ce!==Te&&!j&&(n.colorMask(Te,Te,Te,Te),Ce=Te)},setLocked:function(Te){j=Te},setClear:function(Te,we,Le,Fe,Ye){Ye===!0&&(Te*=Fe,we*=Fe,Le*=Fe),Ee.set(Te,we,Le,Fe),Be.equals(Ee)===!1&&(n.clearColor(Te,we,Le,Fe),Be.copy(Ee))},reset:function(){j=!1,Ce=null,Be.set(-1,0,0,0)}}}function i(){let j=!1,Ee=!1,Ce=null,Be=null,Te=null;return{setReversed:function(we){if(Ee!==we){let Le=e.get("EXT_clip_control");we?Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.ZERO_TO_ONE_EXT):Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.NEGATIVE_ONE_TO_ONE_EXT),Ee=we;let Fe=Te;Te=null,this.setClear(Fe)}},getReversed:function(){return Ee},setTest:function(we){we?$(n.DEPTH_TEST):me(n.DEPTH_TEST)},setMask:function(we){Ce!==we&&!j&&(n.depthMask(we),Ce=we)},setFunc:function(we){if(Ee&&(we=O3[we]),Be!==we){switch(we){case zl:n.depthFunc(n.NEVER);break;case Vl:n.depthFunc(n.ALWAYS);break;case Gl:n.depthFunc(n.LESS);break;case ws:n.depthFunc(n.LEQUAL);break;case Wl:n.depthFunc(n.EQUAL);break;case Xl:n.depthFunc(n.GEQUAL);break;case ql:n.depthFunc(n.GREATER);break;case Yl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Be=we}},setLocked:function(we){j=we},setClear:function(we){Te!==we&&(Ee&&(we=1-we),n.clearDepth(we),Te=we)},reset:function(){j=!1,Ce=null,Be=null,Te=null,Ee=!1}}}function r(){let j=!1,Ee=null,Ce=null,Be=null,Te=null,we=null,Le=null,Fe=null,Ye=null;return{setTest:function(Ke){j||(Ke?$(n.STENCIL_TEST):me(n.STENCIL_TEST))},setMask:function(Ke){Ee!==Ke&&!j&&(n.stencilMask(Ke),Ee=Ke)},setFunc:function(Ke,At,Ot){(Ce!==Ke||Be!==At||Te!==Ot)&&(n.stencilFunc(Ke,At,Ot),Ce=Ke,Be=At,Te=Ot)},setOp:function(Ke,At,Ot){(we!==Ke||Le!==At||Fe!==Ot)&&(n.stencilOp(Ke,At,Ot),we=Ke,Le=At,Fe=Ot)},setLocked:function(Ke){j=Ke},setClear:function(Ke){Ye!==Ke&&(n.clearStencil(Ke),Ye=Ke)},reset:function(){j=!1,Ee=null,Ce=null,Be=null,Te=null,we=null,Le=null,Fe=null,Ye=null}}}let s=new t,o=new i,a=new r,c=new WeakMap,l=new WeakMap,h={},f={},p=new WeakMap,u=[],g=null,v=!1,m=null,d=null,y=null,_=null,x=null,b=null,E=null,A=new Ue(0,0,0),S=0,w=!1,M=null,T=null,R=null,I=null,P=null,D=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,V=0,L=n.getParameter(n.VERSION);L.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(L)[1]),B=V>=1):L.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(L)[1]),B=V>=2);let G=null,N={},O=n.getParameter(n.SCISSOR_BOX),J=n.getParameter(n.VIEWPORT),Y=new ct().fromArray(O),he=new ct().fromArray(J);function fe(j,Ee,Ce,Be){let Te=new Uint8Array(4),we=n.createTexture();n.bindTexture(j,we),n.texParameteri(j,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(j,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Le=0;Le<Ce;Le++)j===n.TEXTURE_3D||j===n.TEXTURE_2D_ARRAY?n.texImage3D(Ee,0,n.RGBA,1,1,Be,0,n.RGBA,n.UNSIGNED_BYTE,Te):n.texImage2D(Ee+Le,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Te);return we}let K={};K[n.TEXTURE_2D]=fe(n.TEXTURE_2D,n.TEXTURE_2D,1),K[n.TEXTURE_CUBE_MAP]=fe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[n.TEXTURE_2D_ARRAY]=fe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),K[n.TEXTURE_3D]=fe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),$(n.DEPTH_TEST),o.setFunc(ws),ee(!1),q(Rf),$(n.CULL_FACE),W(_r);function $(j){h[j]!==!0&&(n.enable(j),h[j]=!0)}function me(j){h[j]!==!1&&(n.disable(j),h[j]=!1)}function be(j,Ee){return f[j]!==Ee?(n.bindFramebuffer(j,Ee),f[j]=Ee,j===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=Ee),j===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=Ee),!0):!1}function Me(j,Ee){let Ce=u,Be=!1;if(j){Ce=p.get(Ee),Ce===void 0&&(Ce=[],p.set(Ee,Ce));let Te=j.textures;if(Ce.length!==Te.length||Ce[0]!==n.COLOR_ATTACHMENT0){for(let we=0,Le=Te.length;we<Le;we++)Ce[we]=n.COLOR_ATTACHMENT0+we;Ce.length=Te.length,Be=!0}}else Ce[0]!==n.BACK&&(Ce[0]=n.BACK,Be=!0);Be&&n.drawBuffers(Ce)}function Ie(j){return g!==j?(n.useProgram(j),g=j,!0):!1}let Xe={[Gr]:n.FUNC_ADD,[Wp]:n.FUNC_SUBTRACT,[Xp]:n.FUNC_REVERSE_SUBTRACT};Xe[qp]=n.MIN,Xe[Yp]=n.MAX;let U={[Zp]:n.ZERO,[$p]:n.ONE,[Hl]:n.SRC_COLOR,[ul]:n.SRC_ALPHA,[e0]:n.SRC_ALPHA_SATURATE,[kl]:n.DST_COLOR,[Jp]:n.DST_ALPHA,[Kp]:n.ONE_MINUS_SRC_COLOR,[fl]:n.ONE_MINUS_SRC_ALPHA,[Qp]:n.ONE_MINUS_DST_COLOR,[jp]:n.ONE_MINUS_DST_ALPHA,[t0]:n.CONSTANT_COLOR,[n0]:n.ONE_MINUS_CONSTANT_COLOR,[i0]:n.CONSTANT_ALPHA,[r0]:n.ONE_MINUS_CONSTANT_ALPHA};function W(j,Ee,Ce,Be,Te,we,Le,Fe,Ye,Ke){if(j===_r){v===!0&&(me(n.BLEND),v=!1);return}if(v===!1&&($(n.BLEND),v=!0),j!==Ol){if(j!==m||Ke!==w){if((d!==Gr||x!==Gr)&&(n.blendEquation(n.FUNC_ADD),d=Gr,x=Gr),Ke)switch(j){case Es:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Us:n.blendFunc(n.ONE,n.ONE);break;case Cf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case If:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",j);break}else switch(j){case Es:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Us:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Cf:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case If:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",j);break}y=null,_=null,b=null,E=null,A.set(0,0,0),S=0,m=j,w=Ke}return}Te=Te||Ee,we=we||Ce,Le=Le||Be,(Ee!==d||Te!==x)&&(n.blendEquationSeparate(Xe[Ee],Xe[Te]),d=Ee,x=Te),(Ce!==y||Be!==_||we!==b||Le!==E)&&(n.blendFuncSeparate(U[Ce],U[Be],U[we],U[Le]),y=Ce,_=Be,b=we,E=Le),(Fe.equals(A)===!1||Ye!==S)&&(n.blendColor(Fe.r,Fe.g,Fe.b,Ye),A.copy(Fe),S=Ye),m=j,w=!1}function Z(j,Ee){j.side===dn?me(n.CULL_FACE):$(n.CULL_FACE);let Ce=j.side===yn;Ee&&(Ce=!Ce),ee(Ce),j.blending===Es&&j.transparent===!1?W(_r):W(j.blending,j.blendEquation,j.blendSrc,j.blendDst,j.blendEquationAlpha,j.blendSrcAlpha,j.blendDstAlpha,j.blendColor,j.blendAlpha,j.premultipliedAlpha),o.setFunc(j.depthFunc),o.setTest(j.depthTest),o.setMask(j.depthWrite),s.setMask(j.colorWrite);let Be=j.stencilWrite;a.setTest(Be),Be&&(a.setMask(j.stencilWriteMask),a.setFunc(j.stencilFunc,j.stencilRef,j.stencilFuncMask),a.setOp(j.stencilFail,j.stencilZFail,j.stencilZPass)),se(j.polygonOffset,j.polygonOffsetFactor,j.polygonOffsetUnits),j.alphaToCoverage===!0?$(n.SAMPLE_ALPHA_TO_COVERAGE):me(n.SAMPLE_ALPHA_TO_COVERAGE)}function ee(j){M!==j&&(j?n.frontFace(n.CW):n.frontFace(n.CCW),M=j)}function q(j){j!==zp?($(n.CULL_FACE),j!==T&&(j===Rf?n.cullFace(n.BACK):j===Vp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):me(n.CULL_FACE),T=j}function re(j){j!==R&&(B&&n.lineWidth(j),R=j)}function se(j,Ee,Ce){j?($(n.POLYGON_OFFSET_FILL),(I!==Ee||P!==Ce)&&(n.polygonOffset(Ee,Ce),I=Ee,P=Ce)):me(n.POLYGON_OFFSET_FILL)}function ae(j){j?$(n.SCISSOR_TEST):me(n.SCISSOR_TEST)}function ye(j){j===void 0&&(j=n.TEXTURE0+D-1),G!==j&&(n.activeTexture(j),G=j)}function Se(j,Ee,Ce){Ce===void 0&&(G===null?Ce=n.TEXTURE0+D-1:Ce=G);let Be=N[Ce];Be===void 0&&(Be={type:void 0,texture:void 0},N[Ce]=Be),(Be.type!==j||Be.texture!==Ee)&&(G!==Ce&&(n.activeTexture(Ce),G=Ce),n.bindTexture(j,Ee||K[j]),Be.type=j,Be.texture=Ee)}function F(){let j=N[G];j!==void 0&&j.type!==void 0&&(n.bindTexture(j.type,null),j.type=void 0,j.texture=void 0)}function C(){try{n.compressedTexImage2D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function z(){try{n.compressedTexImage3D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Q(){try{n.texSubImage2D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function le(){try{n.texSubImage3D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function X(){try{n.compressedTexSubImage2D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function pe(){try{n.compressedTexSubImage3D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function ue(){try{n.texStorage2D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function ie(){try{n.texStorage3D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function ne(){try{n.texImage2D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function te(){try{n.texImage3D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function de(j){Y.equals(j)===!1&&(n.scissor(j.x,j.y,j.z,j.w),Y.copy(j))}function xe(j){he.equals(j)===!1&&(n.viewport(j.x,j.y,j.z,j.w),he.copy(j))}function Re(j,Ee){let Ce=l.get(Ee);Ce===void 0&&(Ce=new WeakMap,l.set(Ee,Ce));let Be=Ce.get(j);Be===void 0&&(Be=n.getUniformBlockIndex(Ee,j.name),Ce.set(j,Be))}function Ae(j,Ee){let Be=l.get(Ee).get(j);c.get(Ee)!==Be&&(n.uniformBlockBinding(Ee,Be,j.__bindingPointIndex),c.set(Ee,Be))}function Ne(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},G=null,N={},f={},p=new WeakMap,u=[],g=null,v=!1,m=null,d=null,y=null,_=null,x=null,b=null,E=null,A=new Ue(0,0,0),S=0,w=!1,M=null,T=null,R=null,I=null,P=null,Y.set(0,0,n.canvas.width,n.canvas.height),he.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:$,disable:me,bindFramebuffer:be,drawBuffers:Me,useProgram:Ie,setBlending:W,setMaterial:Z,setFlipSided:ee,setCullFace:q,setLineWidth:re,setPolygonOffset:se,setScissorTest:ae,activeTexture:ye,bindTexture:Se,unbindTexture:F,compressedTexImage2D:C,compressedTexImage3D:z,texImage2D:ne,texImage3D:te,updateUBOMapping:Re,uniformBlockBinding:Ae,texStorage2D:ue,texStorage3D:ie,texSubImage2D:Q,texSubImage3D:le,compressedTexSubImage2D:X,compressedTexSubImage3D:pe,scissor:de,viewport:xe,reset:Ne}}function k3(n,e,t,i,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new _e,h=new WeakMap,f,p=new WeakMap,u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(F,C){return u?new OffscreenCanvas(F,C):La("canvas")}function v(F,C,z){let Q=1,le=Se(F);if((le.width>z||le.height>z)&&(Q=z/Math.max(le.width,le.height)),Q<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){let X=Math.floor(Q*le.width),pe=Math.floor(Q*le.height);f===void 0&&(f=g(X,pe));let ue=C?g(X,pe):f;return ue.width=X,ue.height=pe,ue.getContext("2d").drawImage(F,0,0,X,pe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+le.width+"x"+le.height+") to ("+X+"x"+pe+")."),ue}else return"data"in F&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+le.width+"x"+le.height+")."),F;return F}function m(F){return F.generateMipmaps}function d(F){n.generateMipmap(F)}function y(F){return F.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?n.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function _(F,C,z,Q,le=!1){if(F!==null){if(n[F]!==void 0)return n[F];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let X=C;if(C===n.RED&&(z===n.FLOAT&&(X=n.R32F),z===n.HALF_FLOAT&&(X=n.R16F),z===n.UNSIGNED_BYTE&&(X=n.R8)),C===n.RED_INTEGER&&(z===n.UNSIGNED_BYTE&&(X=n.R8UI),z===n.UNSIGNED_SHORT&&(X=n.R16UI),z===n.UNSIGNED_INT&&(X=n.R32UI),z===n.BYTE&&(X=n.R8I),z===n.SHORT&&(X=n.R16I),z===n.INT&&(X=n.R32I)),C===n.RG&&(z===n.FLOAT&&(X=n.RG32F),z===n.HALF_FLOAT&&(X=n.RG16F),z===n.UNSIGNED_BYTE&&(X=n.RG8)),C===n.RG_INTEGER&&(z===n.UNSIGNED_BYTE&&(X=n.RG8UI),z===n.UNSIGNED_SHORT&&(X=n.RG16UI),z===n.UNSIGNED_INT&&(X=n.RG32UI),z===n.BYTE&&(X=n.RG8I),z===n.SHORT&&(X=n.RG16I),z===n.INT&&(X=n.RG32I)),C===n.RGB_INTEGER&&(z===n.UNSIGNED_BYTE&&(X=n.RGB8UI),z===n.UNSIGNED_SHORT&&(X=n.RGB16UI),z===n.UNSIGNED_INT&&(X=n.RGB32UI),z===n.BYTE&&(X=n.RGB8I),z===n.SHORT&&(X=n.RGB16I),z===n.INT&&(X=n.RGB32I)),C===n.RGBA_INTEGER&&(z===n.UNSIGNED_BYTE&&(X=n.RGBA8UI),z===n.UNSIGNED_SHORT&&(X=n.RGBA16UI),z===n.UNSIGNED_INT&&(X=n.RGBA32UI),z===n.BYTE&&(X=n.RGBA8I),z===n.SHORT&&(X=n.RGBA16I),z===n.INT&&(X=n.RGBA32I)),C===n.RGB&&(z===n.UNSIGNED_INT_5_9_9_9_REV&&(X=n.RGB9_E5),z===n.UNSIGNED_INT_10F_11F_11F_REV&&(X=n.R11F_G11F_B10F)),C===n.RGBA){let pe=le?Ia:xt.getTransfer(Q);z===n.FLOAT&&(X=n.RGBA32F),z===n.HALF_FLOAT&&(X=n.RGBA16F),z===n.UNSIGNED_BYTE&&(X=pe===Et?n.SRGB8_ALPHA8:n.RGBA8),z===n.UNSIGNED_SHORT_4_4_4_4&&(X=n.RGBA4),z===n.UNSIGNED_SHORT_5_5_5_1&&(X=n.RGB5_A1)}return(X===n.R16F||X===n.R32F||X===n.RG16F||X===n.RG32F||X===n.RGBA16F||X===n.RGBA32F)&&e.get("EXT_color_buffer_float"),X}function x(F,C){let z;return F?C===null||C===Mr||C===Bo?z=n.DEPTH24_STENCIL8:C===hi?z=n.DEPTH32F_STENCIL8:C===No&&(z=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===Mr||C===Bo?z=n.DEPTH_COMPONENT24:C===hi?z=n.DEPTH_COMPONENT32F:C===No&&(z=n.DEPTH_COMPONENT16),z}function b(F,C){return m(F)===!0||F.isFramebufferTexture&&F.minFilter!==$n&&F.minFilter!==St?Math.log2(Math.max(C.width,C.height))+1:F.mipmaps!==void 0&&F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?C.mipmaps.length:1}function E(F){let C=F.target;C.removeEventListener("dispose",E),S(C),C.isVideoTexture&&h.delete(C)}function A(F){let C=F.target;C.removeEventListener("dispose",A),M(C)}function S(F){let C=i.get(F);if(C.__webglInit===void 0)return;let z=F.source,Q=p.get(z);if(Q){let le=Q[C.__cacheKey];le.usedTimes--,le.usedTimes===0&&w(F),Object.keys(Q).length===0&&p.delete(z)}i.remove(F)}function w(F){let C=i.get(F);n.deleteTexture(C.__webglTexture);let z=F.source,Q=p.get(z);delete Q[C.__cacheKey],o.memory.textures--}function M(F){let C=i.get(F);if(F.depthTexture&&(F.depthTexture.dispose(),i.remove(F.depthTexture)),F.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(C.__webglFramebuffer[Q]))for(let le=0;le<C.__webglFramebuffer[Q].length;le++)n.deleteFramebuffer(C.__webglFramebuffer[Q][le]);else n.deleteFramebuffer(C.__webglFramebuffer[Q]);C.__webglDepthbuffer&&n.deleteRenderbuffer(C.__webglDepthbuffer[Q])}else{if(Array.isArray(C.__webglFramebuffer))for(let Q=0;Q<C.__webglFramebuffer.length;Q++)n.deleteFramebuffer(C.__webglFramebuffer[Q]);else n.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&n.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&n.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let Q=0;Q<C.__webglColorRenderbuffer.length;Q++)C.__webglColorRenderbuffer[Q]&&n.deleteRenderbuffer(C.__webglColorRenderbuffer[Q]);C.__webglDepthRenderbuffer&&n.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let z=F.textures;for(let Q=0,le=z.length;Q<le;Q++){let X=i.get(z[Q]);X.__webglTexture&&(n.deleteTexture(X.__webglTexture),o.memory.textures--),i.remove(z[Q])}i.remove(F)}let T=0;function R(){T=0}function I(){let F=T;return F>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+F+" texture units while this GPU supports only "+r.maxTextures),T+=1,F}function P(F){let C=[];return C.push(F.wrapS),C.push(F.wrapT),C.push(F.wrapR||0),C.push(F.magFilter),C.push(F.minFilter),C.push(F.anisotropy),C.push(F.internalFormat),C.push(F.format),C.push(F.type),C.push(F.generateMipmaps),C.push(F.premultiplyAlpha),C.push(F.flipY),C.push(F.unpackAlignment),C.push(F.colorSpace),C.join()}function D(F,C){let z=i.get(F);if(F.isVideoTexture&&ae(F),F.isRenderTargetTexture===!1&&F.isExternalTexture!==!0&&F.version>0&&z.__version!==F.version){let Q=F.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(z,F,C);return}}else F.isExternalTexture&&(z.__webglTexture=F.sourceTexture?F.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,z.__webglTexture,n.TEXTURE0+C)}function B(F,C){let z=i.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&z.__version!==F.version){K(z,F,C);return}t.bindTexture(n.TEXTURE_2D_ARRAY,z.__webglTexture,n.TEXTURE0+C)}function V(F,C){let z=i.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&z.__version!==F.version){K(z,F,C);return}t.bindTexture(n.TEXTURE_3D,z.__webglTexture,n.TEXTURE0+C)}function L(F,C){let z=i.get(F);if(F.version>0&&z.__version!==F.version){$(z,F,C);return}t.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture,n.TEXTURE0+C)}let G={[$t]:n.REPEAT,[Vr]:n.CLAMP_TO_EDGE,[dl]:n.MIRRORED_REPEAT},N={[$n]:n.NEAREST,[d0]:n.NEAREST_MIPMAP_NEAREST,[tc]:n.NEAREST_MIPMAP_LINEAR,[St]:n.LINEAR,[jl]:n.LINEAR_MIPMAP_NEAREST,[Dt]:n.LINEAR_MIPMAP_LINEAR},O={[g0]:n.NEVER,[M0]:n.ALWAYS,[x0]:n.LESS,[Of]:n.LEQUAL,[v0]:n.EQUAL,[b0]:n.GEQUAL,[y0]:n.GREATER,[_0]:n.NOTEQUAL};function J(F,C){if(C.type===hi&&e.has("OES_texture_float_linear")===!1&&(C.magFilter===St||C.magFilter===jl||C.magFilter===tc||C.magFilter===Dt||C.minFilter===St||C.minFilter===jl||C.minFilter===tc||C.minFilter===Dt)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(F,n.TEXTURE_WRAP_S,G[C.wrapS]),n.texParameteri(F,n.TEXTURE_WRAP_T,G[C.wrapT]),(F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY)&&n.texParameteri(F,n.TEXTURE_WRAP_R,G[C.wrapR]),n.texParameteri(F,n.TEXTURE_MAG_FILTER,N[C.magFilter]),n.texParameteri(F,n.TEXTURE_MIN_FILTER,N[C.minFilter]),C.compareFunction&&(n.texParameteri(F,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(F,n.TEXTURE_COMPARE_FUNC,O[C.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===$n||C.minFilter!==tc&&C.minFilter!==Dt||C.type===hi&&e.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||i.get(C).__currentAnisotropy){let z=e.get("EXT_texture_filter_anisotropic");n.texParameterf(F,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,r.getMaxAnisotropy())),i.get(C).__currentAnisotropy=C.anisotropy}}}function Y(F,C){let z=!1;F.__webglInit===void 0&&(F.__webglInit=!0,C.addEventListener("dispose",E));let Q=C.source,le=p.get(Q);le===void 0&&(le={},p.set(Q,le));let X=P(C);if(X!==F.__cacheKey){le[X]===void 0&&(le[X]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,z=!0),le[X].usedTimes++;let pe=le[F.__cacheKey];pe!==void 0&&(le[F.__cacheKey].usedTimes--,pe.usedTimes===0&&w(C)),F.__cacheKey=X,F.__webglTexture=le[X].texture}return z}function he(F,C,z){return Math.floor(Math.floor(F/z)/C)}function fe(F,C,z,Q){let X=F.updateRanges;if(X.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,C.width,C.height,z,Q,C.data);else{X.sort((te,de)=>te.start-de.start);let pe=0;for(let te=1;te<X.length;te++){let de=X[pe],xe=X[te],Re=de.start+de.count,Ae=he(xe.start,C.width,4),Ne=he(de.start,C.width,4);xe.start<=Re+1&&Ae===Ne&&he(xe.start+xe.count-1,C.width,4)===Ae?de.count=Math.max(de.count,xe.start+xe.count-de.start):(++pe,X[pe]=xe)}X.length=pe+1;let ue=n.getParameter(n.UNPACK_ROW_LENGTH),ie=n.getParameter(n.UNPACK_SKIP_PIXELS),ne=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,C.width);for(let te=0,de=X.length;te<de;te++){let xe=X[te],Re=Math.floor(xe.start/4),Ae=Math.ceil(xe.count/4),Ne=Re%C.width,j=Math.floor(Re/C.width),Ee=Ae,Ce=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ne),n.pixelStorei(n.UNPACK_SKIP_ROWS,j),t.texSubImage2D(n.TEXTURE_2D,0,Ne,j,Ee,Ce,z,Q,C.data)}F.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,ue),n.pixelStorei(n.UNPACK_SKIP_PIXELS,ie),n.pixelStorei(n.UNPACK_SKIP_ROWS,ne)}}function K(F,C,z){let Q=n.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(Q=n.TEXTURE_2D_ARRAY),C.isData3DTexture&&(Q=n.TEXTURE_3D);let le=Y(F,C),X=C.source;t.bindTexture(Q,F.__webglTexture,n.TEXTURE0+z);let pe=i.get(X);if(X.version!==pe.__version||le===!0){t.activeTexture(n.TEXTURE0+z);let ue=xt.getPrimaries(xt.workingColorSpace),ie=C.colorSpace===Er?null:xt.getPrimaries(C.colorSpace),ne=C.colorSpace===Er||ue===ie?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ne);let te=v(C.image,!1,r.maxTextureSize);te=ye(C,te);let de=s.convert(C.format,C.colorSpace),xe=s.convert(C.type),Re=_(C.internalFormat,de,xe,C.colorSpace,C.isVideoTexture);J(Q,C);let Ae,Ne=C.mipmaps,j=C.isVideoTexture!==!0,Ee=pe.__version===void 0||le===!0,Ce=X.dataReady,Be=b(C,te);if(C.isDepthTexture)Re=x(C.format===Oo,C.type),Ee&&(j?t.texStorage2D(n.TEXTURE_2D,1,Re,te.width,te.height):t.texImage2D(n.TEXTURE_2D,0,Re,te.width,te.height,0,de,xe,null));else if(C.isDataTexture)if(Ne.length>0){j&&Ee&&t.texStorage2D(n.TEXTURE_2D,Be,Re,Ne[0].width,Ne[0].height);for(let Te=0,we=Ne.length;Te<we;Te++)Ae=Ne[Te],j?Ce&&t.texSubImage2D(n.TEXTURE_2D,Te,0,0,Ae.width,Ae.height,de,xe,Ae.data):t.texImage2D(n.TEXTURE_2D,Te,Re,Ae.width,Ae.height,0,de,xe,Ae.data);C.generateMipmaps=!1}else j?(Ee&&t.texStorage2D(n.TEXTURE_2D,Be,Re,te.width,te.height),Ce&&fe(C,te,de,xe)):t.texImage2D(n.TEXTURE_2D,0,Re,te.width,te.height,0,de,xe,te.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){j&&Ee&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Be,Re,Ne[0].width,Ne[0].height,te.depth);for(let Te=0,we=Ne.length;Te<we;Te++)if(Ae=Ne[Te],C.format!==Kn)if(de!==null)if(j){if(Ce)if(C.layerUpdates.size>0){let Le=qf(Ae.width,Ae.height,C.format,C.type);for(let Fe of C.layerUpdates){let Ye=Ae.data.subarray(Fe*Le/Ae.data.BYTES_PER_ELEMENT,(Fe+1)*Le/Ae.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Te,0,0,Fe,Ae.width,Ae.height,1,de,Ye)}C.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Te,0,0,0,Ae.width,Ae.height,te.depth,de,Ae.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Te,Re,Ae.width,Ae.height,te.depth,0,Ae.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else j?Ce&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,Te,0,0,0,Ae.width,Ae.height,te.depth,de,xe,Ae.data):t.texImage3D(n.TEXTURE_2D_ARRAY,Te,Re,Ae.width,Ae.height,te.depth,0,de,xe,Ae.data)}else{j&&Ee&&t.texStorage2D(n.TEXTURE_2D,Be,Re,Ne[0].width,Ne[0].height);for(let Te=0,we=Ne.length;Te<we;Te++)Ae=Ne[Te],C.format!==Kn?de!==null?j?Ce&&t.compressedTexSubImage2D(n.TEXTURE_2D,Te,0,0,Ae.width,Ae.height,de,Ae.data):t.compressedTexImage2D(n.TEXTURE_2D,Te,Re,Ae.width,Ae.height,0,Ae.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):j?Ce&&t.texSubImage2D(n.TEXTURE_2D,Te,0,0,Ae.width,Ae.height,de,xe,Ae.data):t.texImage2D(n.TEXTURE_2D,Te,Re,Ae.width,Ae.height,0,de,xe,Ae.data)}else if(C.isDataArrayTexture)if(j){if(Ee&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Be,Re,te.width,te.height,te.depth),Ce)if(C.layerUpdates.size>0){let Te=qf(te.width,te.height,C.format,C.type);for(let we of C.layerUpdates){let Le=te.data.subarray(we*Te/te.data.BYTES_PER_ELEMENT,(we+1)*Te/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,we,te.width,te.height,1,de,xe,Le)}C.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,de,xe,te.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Re,te.width,te.height,te.depth,0,de,xe,te.data);else if(C.isData3DTexture)j?(Ee&&t.texStorage3D(n.TEXTURE_3D,Be,Re,te.width,te.height,te.depth),Ce&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,de,xe,te.data)):t.texImage3D(n.TEXTURE_3D,0,Re,te.width,te.height,te.depth,0,de,xe,te.data);else if(C.isFramebufferTexture){if(Ee)if(j)t.texStorage2D(n.TEXTURE_2D,Be,Re,te.width,te.height);else{let Te=te.width,we=te.height;for(let Le=0;Le<Be;Le++)t.texImage2D(n.TEXTURE_2D,Le,Re,Te,we,0,de,xe,null),Te>>=1,we>>=1}}else if(Ne.length>0){if(j&&Ee){let Te=Se(Ne[0]);t.texStorage2D(n.TEXTURE_2D,Be,Re,Te.width,Te.height)}for(let Te=0,we=Ne.length;Te<we;Te++)Ae=Ne[Te],j?Ce&&t.texSubImage2D(n.TEXTURE_2D,Te,0,0,de,xe,Ae):t.texImage2D(n.TEXTURE_2D,Te,Re,de,xe,Ae);C.generateMipmaps=!1}else if(j){if(Ee){let Te=Se(te);t.texStorage2D(n.TEXTURE_2D,Be,Re,Te.width,Te.height)}Ce&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,de,xe,te)}else t.texImage2D(n.TEXTURE_2D,0,Re,de,xe,te);m(C)&&d(Q),pe.__version=X.version,C.onUpdate&&C.onUpdate(C)}F.__version=C.version}function $(F,C,z){if(C.image.length!==6)return;let Q=Y(F,C),le=C.source;t.bindTexture(n.TEXTURE_CUBE_MAP,F.__webglTexture,n.TEXTURE0+z);let X=i.get(le);if(le.version!==X.__version||Q===!0){t.activeTexture(n.TEXTURE0+z);let pe=xt.getPrimaries(xt.workingColorSpace),ue=C.colorSpace===Er?null:xt.getPrimaries(C.colorSpace),ie=C.colorSpace===Er||pe===ue?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie);let ne=C.isCompressedTexture||C.image[0].isCompressedTexture,te=C.image[0]&&C.image[0].isDataTexture,de=[];for(let we=0;we<6;we++)!ne&&!te?de[we]=v(C.image[we],!0,r.maxCubemapSize):de[we]=te?C.image[we].image:C.image[we],de[we]=ye(C,de[we]);let xe=de[0],Re=s.convert(C.format,C.colorSpace),Ae=s.convert(C.type),Ne=_(C.internalFormat,Re,Ae,C.colorSpace),j=C.isVideoTexture!==!0,Ee=X.__version===void 0||Q===!0,Ce=le.dataReady,Be=b(C,xe);J(n.TEXTURE_CUBE_MAP,C);let Te;if(ne){j&&Ee&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Be,Ne,xe.width,xe.height);for(let we=0;we<6;we++){Te=de[we].mipmaps;for(let Le=0;Le<Te.length;Le++){let Fe=Te[Le];C.format!==Kn?Re!==null?j?Ce&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,Le,0,0,Fe.width,Fe.height,Re,Fe.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,Le,Ne,Fe.width,Fe.height,0,Fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):j?Ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,Le,0,0,Fe.width,Fe.height,Re,Ae,Fe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,Le,Ne,Fe.width,Fe.height,0,Re,Ae,Fe.data)}}}else{if(Te=C.mipmaps,j&&Ee){Te.length>0&&Be++;let we=Se(de[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Be,Ne,we.width,we.height)}for(let we=0;we<6;we++)if(te){j?Ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,de[we].width,de[we].height,Re,Ae,de[we].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,Ne,de[we].width,de[we].height,0,Re,Ae,de[we].data);for(let Le=0;Le<Te.length;Le++){let Ye=Te[Le].image[we].image;j?Ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,Le+1,0,0,Ye.width,Ye.height,Re,Ae,Ye.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,Le+1,Ne,Ye.width,Ye.height,0,Re,Ae,Ye.data)}}else{j?Ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,0,0,Re,Ae,de[we]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,0,Ne,Re,Ae,de[we]);for(let Le=0;Le<Te.length;Le++){let Fe=Te[Le];j?Ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,Le+1,0,0,Re,Ae,Fe.image[we]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+we,Le+1,Ne,Re,Ae,Fe.image[we])}}}m(C)&&d(n.TEXTURE_CUBE_MAP),X.__version=le.version,C.onUpdate&&C.onUpdate(C)}F.__version=C.version}function me(F,C,z,Q,le,X){let pe=s.convert(z.format,z.colorSpace),ue=s.convert(z.type),ie=_(z.internalFormat,pe,ue,z.colorSpace),ne=i.get(C),te=i.get(z);if(te.__renderTarget=C,!ne.__hasExternalTextures){let de=Math.max(1,C.width>>X),xe=Math.max(1,C.height>>X);le===n.TEXTURE_3D||le===n.TEXTURE_2D_ARRAY?t.texImage3D(le,X,ie,de,xe,C.depth,0,pe,ue,null):t.texImage2D(le,X,ie,de,xe,0,pe,ue,null)}t.bindFramebuffer(n.FRAMEBUFFER,F),se(C)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Q,le,te.__webglTexture,0,re(C)):(le===n.TEXTURE_2D||le>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&le<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Q,le,te.__webglTexture,X),t.bindFramebuffer(n.FRAMEBUFFER,null)}function be(F,C,z){if(n.bindRenderbuffer(n.RENDERBUFFER,F),C.depthBuffer){let Q=C.depthTexture,le=Q&&Q.isDepthTexture?Q.type:null,X=x(C.stencilBuffer,le),pe=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ue=re(C);se(C)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ue,X,C.width,C.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,ue,X,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,X,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,pe,n.RENDERBUFFER,F)}else{let Q=C.textures;for(let le=0;le<Q.length;le++){let X=Q[le],pe=s.convert(X.format,X.colorSpace),ue=s.convert(X.type),ie=_(X.internalFormat,pe,ue,X.colorSpace),ne=re(C);z&&se(C)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,ne,ie,C.width,C.height):se(C)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ne,ie,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,ie,C.width,C.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Me(F,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,F),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Q=i.get(C.depthTexture);Q.__renderTarget=C,(!Q.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),D(C.depthTexture,0);let le=Q.__webglTexture,X=re(C);if(C.depthTexture.format===To)se(C)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,le,0,X):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,le,0);else if(C.depthTexture.format===Oo)se(C)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,le,0,X):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,le,0);else throw new Error("Unknown depthTexture format")}function Ie(F){let C=i.get(F),z=F.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==F.depthTexture){let Q=F.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),Q){let le=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,Q.removeEventListener("dispose",le)};Q.addEventListener("dispose",le),C.__depthDisposeCallback=le}C.__boundDepthTexture=Q}if(F.depthTexture&&!C.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");let Q=F.texture.mipmaps;Q&&Q.length>0?Me(C.__webglFramebuffer[0],F):Me(C.__webglFramebuffer,F)}else if(z){C.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(t.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer[Q]),C.__webglDepthbuffer[Q]===void 0)C.__webglDepthbuffer[Q]=n.createRenderbuffer(),be(C.__webglDepthbuffer[Q],F,!1);else{let le=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,X=C.__webglDepthbuffer[Q];n.bindRenderbuffer(n.RENDERBUFFER,X),n.framebufferRenderbuffer(n.FRAMEBUFFER,le,n.RENDERBUFFER,X)}}else{let Q=F.texture.mipmaps;if(Q&&Q.length>0?t.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=n.createRenderbuffer(),be(C.__webglDepthbuffer,F,!1);else{let le=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,X=C.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,X),n.framebufferRenderbuffer(n.FRAMEBUFFER,le,n.RENDERBUFFER,X)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Xe(F,C,z){let Q=i.get(F);C!==void 0&&me(Q.__webglFramebuffer,F,F.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),z!==void 0&&Ie(F)}function U(F){let C=F.texture,z=i.get(F),Q=i.get(C);F.addEventListener("dispose",A);let le=F.textures,X=F.isWebGLCubeRenderTarget===!0,pe=le.length>1;if(pe||(Q.__webglTexture===void 0&&(Q.__webglTexture=n.createTexture()),Q.__version=C.version,o.memory.textures++),X){z.__webglFramebuffer=[];for(let ue=0;ue<6;ue++)if(C.mipmaps&&C.mipmaps.length>0){z.__webglFramebuffer[ue]=[];for(let ie=0;ie<C.mipmaps.length;ie++)z.__webglFramebuffer[ue][ie]=n.createFramebuffer()}else z.__webglFramebuffer[ue]=n.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){z.__webglFramebuffer=[];for(let ue=0;ue<C.mipmaps.length;ue++)z.__webglFramebuffer[ue]=n.createFramebuffer()}else z.__webglFramebuffer=n.createFramebuffer();if(pe)for(let ue=0,ie=le.length;ue<ie;ue++){let ne=i.get(le[ue]);ne.__webglTexture===void 0&&(ne.__webglTexture=n.createTexture(),o.memory.textures++)}if(F.samples>0&&se(F)===!1){z.__webglMultisampledFramebuffer=n.createFramebuffer(),z.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let ue=0;ue<le.length;ue++){let ie=le[ue];z.__webglColorRenderbuffer[ue]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,z.__webglColorRenderbuffer[ue]);let ne=s.convert(ie.format,ie.colorSpace),te=s.convert(ie.type),de=_(ie.internalFormat,ne,te,ie.colorSpace,F.isXRRenderTarget===!0),xe=re(F);n.renderbufferStorageMultisample(n.RENDERBUFFER,xe,de,F.width,F.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ue,n.RENDERBUFFER,z.__webglColorRenderbuffer[ue])}n.bindRenderbuffer(n.RENDERBUFFER,null),F.depthBuffer&&(z.__webglDepthRenderbuffer=n.createRenderbuffer(),be(z.__webglDepthRenderbuffer,F,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(X){t.bindTexture(n.TEXTURE_CUBE_MAP,Q.__webglTexture),J(n.TEXTURE_CUBE_MAP,C);for(let ue=0;ue<6;ue++)if(C.mipmaps&&C.mipmaps.length>0)for(let ie=0;ie<C.mipmaps.length;ie++)me(z.__webglFramebuffer[ue][ie],F,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,ie);else me(z.__webglFramebuffer[ue],F,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0);m(C)&&d(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(pe){for(let ue=0,ie=le.length;ue<ie;ue++){let ne=le[ue],te=i.get(ne),de=n.TEXTURE_2D;(F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(de=F.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(de,te.__webglTexture),J(de,ne),me(z.__webglFramebuffer,F,ne,n.COLOR_ATTACHMENT0+ue,de,0),m(ne)&&d(de)}t.unbindTexture()}else{let ue=n.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(ue=F.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ue,Q.__webglTexture),J(ue,C),C.mipmaps&&C.mipmaps.length>0)for(let ie=0;ie<C.mipmaps.length;ie++)me(z.__webglFramebuffer[ie],F,C,n.COLOR_ATTACHMENT0,ue,ie);else me(z.__webglFramebuffer,F,C,n.COLOR_ATTACHMENT0,ue,0);m(C)&&d(ue),t.unbindTexture()}F.depthBuffer&&Ie(F)}function W(F){let C=F.textures;for(let z=0,Q=C.length;z<Q;z++){let le=C[z];if(m(le)){let X=y(F),pe=i.get(le).__webglTexture;t.bindTexture(X,pe),d(X),t.unbindTexture()}}}let Z=[],ee=[];function q(F){if(F.samples>0){if(se(F)===!1){let C=F.textures,z=F.width,Q=F.height,le=n.COLOR_BUFFER_BIT,X=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pe=i.get(F),ue=C.length>1;if(ue)for(let ne=0;ne<C.length;ne++)t.bindFramebuffer(n.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ne,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,pe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ne,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,pe.__webglMultisampledFramebuffer);let ie=F.texture.mipmaps;ie&&ie.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,pe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,pe.__webglFramebuffer);for(let ne=0;ne<C.length;ne++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(le|=n.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(le|=n.STENCIL_BUFFER_BIT)),ue){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,pe.__webglColorRenderbuffer[ne]);let te=i.get(C[ne]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,te,0)}n.blitFramebuffer(0,0,z,Q,0,0,z,Q,le,n.NEAREST),c===!0&&(Z.length=0,ee.length=0,Z.push(n.COLOR_ATTACHMENT0+ne),F.depthBuffer&&F.resolveDepthBuffer===!1&&(Z.push(X),ee.push(X),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,ee)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Z))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ue)for(let ne=0;ne<C.length;ne++){t.bindFramebuffer(n.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ne,n.RENDERBUFFER,pe.__webglColorRenderbuffer[ne]);let te=i.get(C[ne]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,pe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ne,n.TEXTURE_2D,te,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,pe.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.resolveDepthBuffer===!1&&c){let C=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[C])}}}function re(F){return Math.min(r.maxSamples,F.samples)}function se(F){let C=i.get(F);return F.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function ae(F){let C=o.render.frame;h.get(F)!==C&&(h.set(F,C),F.update())}function ye(F,C){let z=F.colorSpace,Q=F.format,le=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||z!==Ss&&z!==Er&&(xt.getTransfer(z)===Et?(Q!==Kn||le!==fi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),C}function Se(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(l.width=F.naturalWidth||F.width,l.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(l.width=F.displayWidth,l.height=F.displayHeight):(l.width=F.width,l.height=F.height),l}this.allocateTextureUnit=I,this.resetTextureUnits=R,this.setTexture2D=D,this.setTexture2DArray=B,this.setTexture3D=V,this.setTextureCube=L,this.rebindTextures=Xe,this.setupRenderTarget=U,this.updateRenderTargetMipmap=W,this.updateMultisampleRenderTarget=q,this.setupDepthRenderbuffer=Ie,this.setupFrameBufferTexture=me,this.useMultisampledRTT=se}function z3(n,e){function t(i,r=Er){let s,o=xt.getTransfer(r);if(i===fi)return n.UNSIGNED_BYTE;if(i===eh)return n.UNSIGNED_SHORT_4_4_4_4;if(i===th)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Ff)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Uf)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Lf)return n.BYTE;if(i===Df)return n.SHORT;if(i===No)return n.UNSIGNED_SHORT;if(i===Ql)return n.INT;if(i===Mr)return n.UNSIGNED_INT;if(i===hi)return n.FLOAT;if(i===Qi)return n.HALF_FLOAT;if(i===Nf)return n.ALPHA;if(i===Bf)return n.RGB;if(i===Kn)return n.RGBA;if(i===To)return n.DEPTH_COMPONENT;if(i===Oo)return n.DEPTH_STENCIL;if(i===nh)return n.RED;if(i===nc)return n.RED_INTEGER;if(i===Zr)return n.RG;if(i===ih)return n.RG_INTEGER;if(i===rh)return n.RGBA_INTEGER;if(i===ic||i===rc||i===sc||i===oc)if(o===Et)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===ic)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===rc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===sc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===oc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===ic)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===rc)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===sc)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===oc)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===sh||i===oh||i===ah||i===ch)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===sh)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===oh)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ah)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ch)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===lh||i===hh||i===uh)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===lh||i===hh)return o===Et?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===uh)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===fh||i===dh||i===ph||i===mh||i===gh||i===xh||i===vh||i===yh||i===_h||i===bh||i===Mh||i===Eh||i===wh||i===Sh)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===fh)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===dh)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ph)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===mh)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===gh)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===xh)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===vh)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===yh)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===_h)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===bh)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Mh)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Eh)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===wh)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Sh)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Th||i===Ah||i===Rh)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Th)return o===Et?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ah)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Rh)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ch||i===Ih||i===Ph||i===Lh)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Ch)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Ih)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ph)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Lh)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Bo?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var V3=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,G3=`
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

}`,sd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Va(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new _t({vertexShader:V3,fragmentShader:G3,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ge(new bt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},od=class extends xr{constructor(e,t){super();let i=this,r=null,s=1,o=null,a="local-floor",c=1,l=null,h=null,f=null,p=null,u=null,g=null,v=typeof XRWebGLBinding<"u",m=new sd,d={},y=t.getContextAttributes(),_=null,x=null,b=[],E=[],A=new _e,S=null,w=new Yt;w.viewport=new ct;let M=new Yt;M.viewport=new ct;let T=[w,M],R=new Bl,I=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let $=b[K];return $===void 0&&($=new Io,b[K]=$),$.getTargetRaySpace()},this.getControllerGrip=function(K){let $=b[K];return $===void 0&&($=new Io,b[K]=$),$.getGripSpace()},this.getHand=function(K){let $=b[K];return $===void 0&&($=new Io,b[K]=$),$.getHandSpace()};function D(K){let $=E.indexOf(K.inputSource);if($===-1)return;let me=b[$];me!==void 0&&(me.update(K.inputSource,K.frame,l||o),me.dispatchEvent({type:K.type,data:K.inputSource}))}function B(){r.removeEventListener("select",D),r.removeEventListener("selectstart",D),r.removeEventListener("selectend",D),r.removeEventListener("squeeze",D),r.removeEventListener("squeezestart",D),r.removeEventListener("squeezeend",D),r.removeEventListener("end",B),r.removeEventListener("inputsourceschange",V);for(let K=0;K<b.length;K++){let $=E[K];$!==null&&(E[K]=null,b[K].disconnect($))}I=null,P=null,m.reset();for(let K in d)delete d[K];e.setRenderTarget(_),u=null,p=null,f=null,r=null,x=null,fe.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(A.width,A.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){s=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(K){l=K},this.getBaseLayer=function(){return p!==null?p:u},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(r,t)),f},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(K){if(r=K,r!==null){if(_=e.getRenderTarget(),r.addEventListener("select",D),r.addEventListener("selectstart",D),r.addEventListener("selectend",D),r.addEventListener("squeeze",D),r.addEventListener("squeezestart",D),r.addEventListener("squeezeend",D),r.addEventListener("end",B),r.addEventListener("inputsourceschange",V),y.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(A),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let me=null,be=null,Me=null;y.depth&&(Me=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,me=y.stencil?Oo:To,be=y.stencil?Bo:Mr);let Ie={colorFormat:t.RGBA8,depthFormat:Me,scaleFactor:s};f=this.getBinding(),p=f.createProjectionLayer(Ie),r.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),x=new tn(p.textureWidth,p.textureHeight,{format:Kn,type:fi,depthTexture:new za(p.textureWidth,p.textureHeight,be,void 0,void 0,void 0,void 0,void 0,void 0,me),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{let me={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:s};u=new XRWebGLLayer(r,t,me),r.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),x=new tn(u.framebufferWidth,u.framebufferHeight,{format:Kn,type:fi,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),fe.setContext(r),fe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function V(K){for(let $=0;$<K.removed.length;$++){let me=K.removed[$],be=E.indexOf(me);be>=0&&(E[be]=null,b[be].disconnect(me))}for(let $=0;$<K.added.length;$++){let me=K.added[$],be=E.indexOf(me);if(be===-1){for(let Ie=0;Ie<b.length;Ie++)if(Ie>=E.length){E.push(me),be=Ie;break}else if(E[Ie]===null){E[Ie]=me,be=Ie;break}if(be===-1)break}let Me=b[be];Me&&Me.connect(me)}}let L=new k,G=new k;function N(K,$,me){L.setFromMatrixPosition($.matrixWorld),G.setFromMatrixPosition(me.matrixWorld);let be=L.distanceTo(G),Me=$.projectionMatrix.elements,Ie=me.projectionMatrix.elements,Xe=Me[14]/(Me[10]-1),U=Me[14]/(Me[10]+1),W=(Me[9]+1)/Me[5],Z=(Me[9]-1)/Me[5],ee=(Me[8]-1)/Me[0],q=(Ie[8]+1)/Ie[0],re=Xe*ee,se=Xe*q,ae=be/(-ee+q),ye=ae*-ee;if($.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(ye),K.translateZ(ae),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),Me[10]===-1)K.projectionMatrix.copy($.projectionMatrix),K.projectionMatrixInverse.copy($.projectionMatrixInverse);else{let Se=Xe+ae,F=U+ae,C=re-ye,z=se+(be-ye),Q=W*U/F*Se,le=Z*U/F*Se;K.projectionMatrix.makePerspective(C,z,Q,le,Se,F),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function O(K,$){$===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices($.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(r===null)return;let $=K.near,me=K.far;m.texture!==null&&(m.depthNear>0&&($=m.depthNear),m.depthFar>0&&(me=m.depthFar)),R.near=M.near=w.near=$,R.far=M.far=w.far=me,(I!==R.near||P!==R.far)&&(r.updateRenderState({depthNear:R.near,depthFar:R.far}),I=R.near,P=R.far),R.layers.mask=K.layers.mask|6,w.layers.mask=R.layers.mask&3,M.layers.mask=R.layers.mask&5;let be=K.parent,Me=R.cameras;O(R,be);for(let Ie=0;Ie<Me.length;Ie++)O(Me[Ie],be);Me.length===2?N(R,w,M):R.projectionMatrix.copy(w.projectionMatrix),J(K,R,be)};function J(K,$,me){me===null?K.matrix.copy($.matrixWorld):(K.matrix.copy(me.matrixWorld),K.matrix.invert(),K.matrix.multiply($.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy($.projectionMatrix),K.projectionMatrixInverse.copy($.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Ao*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(p===null&&u===null))return c},this.setFoveation=function(K){c=K,p!==null&&(p.fixedFoveation=K),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=K)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(R)},this.getCameraTexture=function(K){return d[K]};let Y=null;function he(K,$){if(h=$.getViewerPose(l||o),g=$,h!==null){let me=h.views;u!==null&&(e.setRenderTargetFramebuffer(x,u.framebuffer),e.setRenderTarget(x));let be=!1;me.length!==R.cameras.length&&(R.cameras.length=0,be=!0);for(let U=0;U<me.length;U++){let W=me[U],Z=null;if(u!==null)Z=u.getViewport(W);else{let q=f.getViewSubImage(p,W);Z=q.viewport,U===0&&(e.setRenderTargetTextures(x,q.colorTexture,q.depthStencilTexture),e.setRenderTarget(x))}let ee=T[U];ee===void 0&&(ee=new Yt,ee.layers.enable(U),ee.viewport=new ct,T[U]=ee),ee.matrix.fromArray(W.transform.matrix),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.projectionMatrix.fromArray(W.projectionMatrix),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert(),ee.viewport.set(Z.x,Z.y,Z.width,Z.height),U===0&&(R.matrix.copy(ee.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),be===!0&&R.cameras.push(ee)}let Me=r.enabledFeatures;if(Me&&Me.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&v){f=i.getBinding();let U=f.getDepthInformation(me[0]);U&&U.isValid&&U.texture&&m.init(U,r.renderState)}if(Me&&Me.includes("camera-access")&&v){e.state.unbindTexture(),f=i.getBinding();for(let U=0;U<me.length;U++){let W=me[U].camera;if(W){let Z=d[W];Z||(Z=new Va,d[W]=Z);let ee=f.getCameraImage(W);Z.sourceTexture=ee}}}}for(let me=0;me<b.length;me++){let be=E[me],Me=b[me];be!==null&&Me!==void 0&&Me.update(be,$,l||o)}Y&&Y(K,$),$.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:$}),g=null}let fe=new em;fe.setAnimationLoop(he),this.setAnimationLoop=function(K){Y=K},this.dispose=function(){}}},Vs=new hn,W3=new ke;function X3(n,e){function t(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function i(m,d){d.color.getRGB(m.fogColor.value,Vf(n)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function r(m,d,y,_,x){d.isMeshBasicMaterial||d.isMeshLambertMaterial?s(m,d):d.isMeshToonMaterial?(s(m,d),f(m,d)):d.isMeshPhongMaterial?(s(m,d),h(m,d)):d.isMeshStandardMaterial?(s(m,d),p(m,d),d.isMeshPhysicalMaterial&&u(m,d,x)):d.isMeshMatcapMaterial?(s(m,d),g(m,d)):d.isMeshDepthMaterial?s(m,d):d.isMeshDistanceMaterial?(s(m,d),v(m,d)):d.isMeshNormalMaterial?s(m,d):d.isLineBasicMaterial?(o(m,d),d.isLineDashedMaterial&&a(m,d)):d.isPointsMaterial?c(m,d,y,_):d.isSpriteMaterial?l(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,t(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===yn&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,t(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===yn&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,t(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,t(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let y=e.get(d),_=y.envMap,x=y.envMapRotation;_&&(m.envMap.value=_,Vs.copy(x),Vs.x*=-1,Vs.y*=-1,Vs.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Vs.y*=-1,Vs.z*=-1),m.envMapRotation.value.setFromMatrix4(W3.makeRotationFromEuler(Vs)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,m.aoMapTransform))}function o(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform))}function a(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function c(m,d,y,_){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*y,m.scale.value=_*.5,d.map&&(m.map.value=d.map,t(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function l(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function f(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function p(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function u(m,d,y){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===yn&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function v(m,d){let y=e.get(d).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function q3(n,e,t,i){let r={},s={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,_){let x=_.program;i.uniformBlockBinding(y,x)}function l(y,_){let x=r[y.id];x===void 0&&(g(y),x=h(y),r[y.id]=x,y.addEventListener("dispose",m));let b=_.program;i.updateUBOMapping(y,b);let E=e.render.frame;s[y.id]!==E&&(p(y),s[y.id]=E)}function h(y){let _=f();y.__bindingPointIndex=_;let x=n.createBuffer(),b=y.__size,E=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,b,E),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,_,x),x}function f(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(y){let _=r[y.id],x=y.uniforms,b=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,_);for(let E=0,A=x.length;E<A;E++){let S=Array.isArray(x[E])?x[E]:[x[E]];for(let w=0,M=S.length;w<M;w++){let T=S[w];if(u(T,E,w,b)===!0){let R=T.__offset,I=Array.isArray(T.value)?T.value:[T.value],P=0;for(let D=0;D<I.length;D++){let B=I[D],V=v(B);typeof B=="number"||typeof B=="boolean"?(T.__data[0]=B,n.bufferSubData(n.UNIFORM_BUFFER,R+P,T.__data)):B.isMatrix3?(T.__data[0]=B.elements[0],T.__data[1]=B.elements[1],T.__data[2]=B.elements[2],T.__data[3]=0,T.__data[4]=B.elements[3],T.__data[5]=B.elements[4],T.__data[6]=B.elements[5],T.__data[7]=0,T.__data[8]=B.elements[6],T.__data[9]=B.elements[7],T.__data[10]=B.elements[8],T.__data[11]=0):(B.toArray(T.__data,P),P+=V.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,R,T.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(y,_,x,b){let E=y.value,A=_+"_"+x;if(b[A]===void 0)return typeof E=="number"||typeof E=="boolean"?b[A]=E:b[A]=E.clone(),!0;{let S=b[A];if(typeof E=="number"||typeof E=="boolean"){if(S!==E)return b[A]=E,!0}else if(S.equals(E)===!1)return S.copy(E),!0}return!1}function g(y){let _=y.uniforms,x=0,b=16;for(let A=0,S=_.length;A<S;A++){let w=Array.isArray(_[A])?_[A]:[_[A]];for(let M=0,T=w.length;M<T;M++){let R=w[M],I=Array.isArray(R.value)?R.value:[R.value];for(let P=0,D=I.length;P<D;P++){let B=I[P],V=v(B),L=x%b,G=L%V.boundary,N=L+G;x+=G,N!==0&&b-N<V.storage&&(x+=b-N),R.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),R.__offset=x,x+=V.storage}}}let E=x%b;return E>0&&(x+=b-E),y.__size=x,y.__cache={},this}function v(y){let _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=48,_.storage=48):y.isMatrix4?(_.boundary=64,_.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),_}function m(y){let _=y.target;_.removeEventListener("dispose",m);let x=o.indexOf(_.__bindingPointIndex);o.splice(x,1),n.deleteBuffer(r[_.id]),delete r[_.id],delete s[_.id]}function d(){for(let y in r)n.deleteBuffer(r[y]);o=[],r={},s={}}return{bind:c,update:l,dispose:d}}var Hh=class{constructor(e={}){let{canvas:t=E0(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:p=!1}=e;this.isWebGLRenderer=!0;let u;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=i.getContextAttributes().alpha}else u=o;let g=new Uint32Array(4),v=new Int32Array(4),m=null,d=null,y=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=br,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,b=!1;this._outputColorSpace=zt;let E=0,A=0,S=null,w=-1,M=null,T=new ct,R=new ct,I=null,P=new Ue(0),D=0,B=t.width,V=t.height,L=1,G=null,N=null,O=new ct(0,0,B,V),J=new ct(0,0,B,V),Y=!1,he=new Xr,fe=!1,K=!1,$=new ke,me=new k,be=new ct,Me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ie=!1;function Xe(){return S===null?L:1}let U=i;function W(H,oe){return t.getContext(H,oe)}try{let H={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",Ce,!1),t.addEventListener("webglcontextrestored",Be,!1),t.addEventListener("webglcontextcreationerror",Te,!1),U===null){let oe="webgl2";if(U=W(oe,H),U===null)throw W(oe)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(H){throw console.error("THREE.WebGLRenderer: "+H.message),H}let Z,ee,q,re,se,ae,ye,Se,F,C,z,Q,le,X,pe,ue,ie,ne,te,de,xe,Re,Ae,Ne;function j(){Z=new h_(U),Z.init(),Re=new z3(U,Z),ee=new i_(U,Z,e,Re),q=new H3(U,Z),ee.reversedDepthBuffer&&p&&q.buffers.depth.setReversed(!0),re=new d_(U),se=new T3,ae=new k3(U,Z,q,se,ee,Re,re),ye=new s_(x),Se=new l_(x),F=new yx(U),Ae=new t_(U,F),C=new u_(U,F,re,Ae),z=new m_(U,C,F,re),te=new p_(U,ee,ae),ue=new r_(se),Q=new S3(x,ye,Se,Z,ee,Ae,ue),le=new X3(x,se),X=new R3,pe=new F3(Z),ne=new e_(x,ye,Se,q,z,u,c),ie=new B3(x,z,ee),Ne=new q3(U,re,ee,q),de=new n_(U,Z,re),xe=new f_(U,Z,re),re.programs=Q.programs,x.capabilities=ee,x.extensions=Z,x.properties=se,x.renderLists=X,x.shadowMap=ie,x.state=q,x.info=re}j();let Ee=new od(x,U);this.xr=Ee,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let H=Z.get("WEBGL_lose_context");H&&H.loseContext()},this.forceContextRestore=function(){let H=Z.get("WEBGL_lose_context");H&&H.restoreContext()},this.getPixelRatio=function(){return L},this.setPixelRatio=function(H){H!==void 0&&(L=H,this.setSize(B,V,!1))},this.getSize=function(H){return H.set(B,V)},this.setSize=function(H,oe,ge=!0){if(Ee.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=H,V=oe,t.width=Math.floor(H*L),t.height=Math.floor(oe*L),ge===!0&&(t.style.width=H+"px",t.style.height=oe+"px"),this.setViewport(0,0,H,oe)},this.getDrawingBufferSize=function(H){return H.set(B*L,V*L).floor()},this.setDrawingBufferSize=function(H,oe,ge){B=H,V=oe,L=ge,t.width=Math.floor(H*ge),t.height=Math.floor(oe*ge),this.setViewport(0,0,H,oe)},this.getCurrentViewport=function(H){return H.copy(T)},this.getViewport=function(H){return H.copy(O)},this.setViewport=function(H,oe,ge,ve){H.isVector4?O.set(H.x,H.y,H.z,H.w):O.set(H,oe,ge,ve),q.viewport(T.copy(O).multiplyScalar(L).round())},this.getScissor=function(H){return H.copy(J)},this.setScissor=function(H,oe,ge,ve){H.isVector4?J.set(H.x,H.y,H.z,H.w):J.set(H,oe,ge,ve),q.scissor(R.copy(J).multiplyScalar(L).round())},this.getScissorTest=function(){return Y},this.setScissorTest=function(H){q.setScissorTest(Y=H)},this.setOpaqueSort=function(H){G=H},this.setTransparentSort=function(H){N=H},this.getClearColor=function(H){return H.copy(ne.getClearColor())},this.setClearColor=function(){ne.setClearColor(...arguments)},this.getClearAlpha=function(){return ne.getClearAlpha()},this.setClearAlpha=function(){ne.setClearAlpha(...arguments)},this.clear=function(H=!0,oe=!0,ge=!0){let ve=0;if(H){let ce=!1;if(S!==null){let De=S.texture.format;ce=De===rh||De===ih||De===nc}if(ce){let De=S.texture.type,He=De===fi||De===Mr||De===No||De===Bo||De===eh||De===th,We=ne.getClearColor(),Ve=ne.getClearAlpha(),nt=We.r,rt=We.g,$e=We.b;He?(g[0]=nt,g[1]=rt,g[2]=$e,g[3]=Ve,U.clearBufferuiv(U.COLOR,0,g)):(v[0]=nt,v[1]=rt,v[2]=$e,v[3]=Ve,U.clearBufferiv(U.COLOR,0,v))}else ve|=U.COLOR_BUFFER_BIT}oe&&(ve|=U.DEPTH_BUFFER_BIT),ge&&(ve|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(ve)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ce,!1),t.removeEventListener("webglcontextrestored",Be,!1),t.removeEventListener("webglcontextcreationerror",Te,!1),ne.dispose(),X.dispose(),pe.dispose(),se.dispose(),ye.dispose(),Se.dispose(),z.dispose(),Ae.dispose(),Ne.dispose(),Q.dispose(),Ee.dispose(),Ee.removeEventListener("sessionstart",Ot),Ee.removeEventListener("sessionend",Li),mi.stop()};function Ce(H){H.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function Be(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let H=re.autoReset,oe=ie.enabled,ge=ie.autoUpdate,ve=ie.needsUpdate,ce=ie.type;j(),re.autoReset=H,ie.enabled=oe,ie.autoUpdate=ge,ie.needsUpdate=ve,ie.type=ce}function Te(H){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",H.statusMessage)}function we(H){let oe=H.target;oe.removeEventListener("dispose",we),Le(oe)}function Le(H){Fe(H),se.remove(H)}function Fe(H){let oe=se.get(H).programs;oe!==void 0&&(oe.forEach(function(ge){Q.releaseProgram(ge)}),H.isShaderMaterial&&Q.releaseShaderCache(H))}this.renderBufferDirect=function(H,oe,ge,ve,ce,De){oe===null&&(oe=Me);let He=ce.isMesh&&ce.matrixWorld.determinant()<0,We=Pg(H,oe,ge,ve,ce);q.setMaterial(ve,He);let Ve=ge.index,nt=1;if(ve.wireframe===!0){if(Ve=C.getWireframeAttribute(ge),Ve===void 0)return;nt=2}let rt=ge.drawRange,$e=ge.attributes.position,dt=rt.start*nt,wt=(rt.start+rt.count)*nt;De!==null&&(dt=Math.max(dt,De.start*nt),wt=Math.min(wt,(De.start+De.count)*nt)),Ve!==null?(dt=Math.max(dt,0),wt=Math.min(wt,Ve.count)):$e!=null&&(dt=Math.max(dt,0),wt=Math.min(wt,$e.count));let qt=wt-dt;if(qt<0||qt===1/0)return;Ae.setup(ce,ve,We,ge,Ve);let Pt,Tt=de;if(Ve!==null&&(Pt=F.get(Ve),Tt=xe,Tt.setIndex(Pt)),ce.isMesh)ve.wireframe===!0?(q.setLineWidth(ve.wireframeLinewidth*Xe()),Tt.setMode(U.LINES)):Tt.setMode(U.TRIANGLES);else if(ce.isLine){let Qe=ve.linewidth;Qe===void 0&&(Qe=1),q.setLineWidth(Qe*Xe()),ce.isLineSegments?Tt.setMode(U.LINES):ce.isLineLoop?Tt.setMode(U.LINE_LOOP):Tt.setMode(U.LINE_STRIP)}else ce.isPoints?Tt.setMode(U.POINTS):ce.isSprite&&Tt.setMode(U.TRIANGLES);if(ce.isBatchedMesh)if(ce._multiDrawInstances!==null)Ro("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Tt.renderMultiDrawInstances(ce._multiDrawStarts,ce._multiDrawCounts,ce._multiDrawCount,ce._multiDrawInstances);else if(Z.get("WEBGL_multi_draw"))Tt.renderMultiDraw(ce._multiDrawStarts,ce._multiDrawCounts,ce._multiDrawCount);else{let Qe=ce._multiDrawStarts,Ht=ce._multiDrawCounts,yt=ce._multiDrawCount,oi=Ve?F.get(Ve).bytesPerElement:1,lo=se.get(ve).currentProgram.getUniforms();for(let ai=0;ai<yt;ai++)lo.setValue(U,"_gl_DrawID",ai),Tt.render(Qe[ai]/oi,Ht[ai])}else if(ce.isInstancedMesh)Tt.renderInstances(dt,qt,ce.count);else if(ge.isInstancedBufferGeometry){let Qe=ge._maxInstanceCount!==void 0?ge._maxInstanceCount:1/0,Ht=Math.min(ge.instanceCount,Qe);Tt.renderInstances(dt,qt,Ht)}else Tt.render(dt,qt)};function Ye(H,oe,ge){H.transparent===!0&&H.side===dn&&H.forceSinglePass===!1?(H.side=yn,H.needsUpdate=!0,Hc(H,oe,ge),H.side=gr,H.needsUpdate=!0,Hc(H,oe,ge),H.side=dn):Hc(H,oe,ge)}this.compile=function(H,oe,ge=null){ge===null&&(ge=H),d=pe.get(ge),d.init(oe),_.push(d),ge.traverseVisible(function(ce){ce.isLight&&ce.layers.test(oe.layers)&&(d.pushLight(ce),ce.castShadow&&d.pushShadow(ce))}),H!==ge&&H.traverseVisible(function(ce){ce.isLight&&ce.layers.test(oe.layers)&&(d.pushLight(ce),ce.castShadow&&d.pushShadow(ce))}),d.setupLights();let ve=new Set;return H.traverse(function(ce){if(!(ce.isMesh||ce.isPoints||ce.isLine||ce.isSprite))return;let De=ce.material;if(De)if(Array.isArray(De))for(let He=0;He<De.length;He++){let We=De[He];Ye(We,ge,ce),ve.add(We)}else Ye(De,ge,ce),ve.add(De)}),d=_.pop(),ve},this.compileAsync=function(H,oe,ge=null){let ve=this.compile(H,oe,ge);return new Promise(ce=>{function De(){if(ve.forEach(function(He){se.get(He).currentProgram.isReady()&&ve.delete(He)}),ve.size===0){ce(H);return}setTimeout(De,10)}Z.get("KHR_parallel_shader_compile")!==null?De():setTimeout(De,10)})};let Ke=null;function At(H){Ke&&Ke(H)}function Ot(){mi.stop()}function Li(){mi.start()}let mi=new em;mi.setAnimationLoop(At),typeof self<"u"&&mi.setContext(self),this.setAnimationLoop=function(H){Ke=H,Ee.setAnimationLoop(H),H===null?mi.stop():mi.start()},Ee.addEventListener("sessionstart",Ot),Ee.addEventListener("sessionend",Li),this.render=function(H,oe){if(oe!==void 0&&oe.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),oe.parent===null&&oe.matrixWorldAutoUpdate===!0&&oe.updateMatrixWorld(),Ee.enabled===!0&&Ee.isPresenting===!0&&(Ee.cameraAutoUpdate===!0&&Ee.updateCamera(oe),oe=Ee.getCamera()),H.isScene===!0&&H.onBeforeRender(x,H,oe,S),d=pe.get(H,_.length),d.init(oe),_.push(d),$.multiplyMatrices(oe.projectionMatrix,oe.matrixWorldInverse),he.setFromProjectionMatrix($,_i,oe.reversedDepth),K=this.localClippingEnabled,fe=ue.init(this.clippingPlanes,K),m=X.get(H,y.length),m.init(),y.push(m),Ee.enabled===!0&&Ee.isPresenting===!0){let De=x.xr.getDepthSensingMesh();De!==null&&Nu(De,oe,-1/0,x.sortObjects)}Nu(H,oe,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(G,N),Ie=Ee.enabled===!1||Ee.isPresenting===!1||Ee.hasDepthSensing()===!1,Ie&&ne.addToRenderList(m,H),this.info.render.frame++,fe===!0&&ue.beginShadows();let ge=d.state.shadowsArray;ie.render(ge,H,oe),fe===!0&&ue.endShadows(),this.info.autoReset===!0&&this.info.reset();let ve=m.opaque,ce=m.transmissive;if(d.setupLights(),oe.isArrayCamera){let De=oe.cameras;if(ce.length>0)for(let He=0,We=De.length;He<We;He++){let Ve=De[He];rp(ve,ce,H,Ve)}Ie&&ne.render(H);for(let He=0,We=De.length;He<We;He++){let Ve=De[He];ip(m,H,Ve,Ve.viewport)}}else ce.length>0&&rp(ve,ce,H,oe),Ie&&ne.render(H),ip(m,H,oe);S!==null&&A===0&&(ae.updateMultisampleRenderTarget(S),ae.updateRenderTargetMipmap(S)),H.isScene===!0&&H.onAfterRender(x,H,oe),Ae.resetDefaultState(),w=-1,M=null,_.pop(),_.length>0?(d=_[_.length-1],fe===!0&&ue.setGlobalState(x.clippingPlanes,d.state.camera)):d=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function Nu(H,oe,ge,ve){if(H.visible===!1)return;if(H.layers.test(oe.layers)){if(H.isGroup)ge=H.renderOrder;else if(H.isLOD)H.autoUpdate===!0&&H.update(oe);else if(H.isLight)d.pushLight(H),H.castShadow&&d.pushShadow(H);else if(H.isSprite){if(!H.frustumCulled||he.intersectsSprite(H)){ve&&be.setFromMatrixPosition(H.matrixWorld).applyMatrix4($);let He=z.update(H),We=H.material;We.visible&&m.push(H,He,We,ge,be.z,null)}}else if((H.isMesh||H.isLine||H.isPoints)&&(!H.frustumCulled||he.intersectsObject(H))){let He=z.update(H),We=H.material;if(ve&&(H.boundingSphere!==void 0?(H.boundingSphere===null&&H.computeBoundingSphere(),be.copy(H.boundingSphere.center)):(He.boundingSphere===null&&He.computeBoundingSphere(),be.copy(He.boundingSphere.center)),be.applyMatrix4(H.matrixWorld).applyMatrix4($)),Array.isArray(We)){let Ve=He.groups;for(let nt=0,rt=Ve.length;nt<rt;nt++){let $e=Ve[nt],dt=We[$e.materialIndex];dt&&dt.visible&&m.push(H,He,dt,ge,be.z,$e)}}else We.visible&&m.push(H,He,We,ge,be.z,null)}}let De=H.children;for(let He=0,We=De.length;He<We;He++)Nu(De[He],oe,ge,ve)}function ip(H,oe,ge,ve){let ce=H.opaque,De=H.transmissive,He=H.transparent;d.setupLightsView(ge),fe===!0&&ue.setGlobalState(x.clippingPlanes,ge),ve&&q.viewport(T.copy(ve)),ce.length>0&&Oc(ce,oe,ge),De.length>0&&Oc(De,oe,ge),He.length>0&&Oc(He,oe,ge),q.buffers.depth.setTest(!0),q.buffers.depth.setMask(!0),q.buffers.color.setMask(!0),q.setPolygonOffset(!1)}function rp(H,oe,ge,ve){if((ge.isScene===!0?ge.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[ve.id]===void 0&&(d.state.transmissionRenderTarget[ve.id]=new tn(1,1,{generateMipmaps:!0,type:Z.has("EXT_color_buffer_half_float")||Z.has("EXT_color_buffer_float")?Qi:fi,minFilter:Dt,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:xt.workingColorSpace}));let De=d.state.transmissionRenderTarget[ve.id],He=ve.viewport||T;De.setSize(He.z*x.transmissionResolutionScale,He.w*x.transmissionResolutionScale);let We=x.getRenderTarget(),Ve=x.getActiveCubeFace(),nt=x.getActiveMipmapLevel();x.setRenderTarget(De),x.getClearColor(P),D=x.getClearAlpha(),D<1&&x.setClearColor(16777215,.5),x.clear(),Ie&&ne.render(ge);let rt=x.toneMapping;x.toneMapping=br;let $e=ve.viewport;if(ve.viewport!==void 0&&(ve.viewport=void 0),d.setupLightsView(ve),fe===!0&&ue.setGlobalState(x.clippingPlanes,ve),Oc(H,ge,ve),ae.updateMultisampleRenderTarget(De),ae.updateRenderTargetMipmap(De),Z.has("WEBGL_multisampled_render_to_texture")===!1){let dt=!1;for(let wt=0,qt=oe.length;wt<qt;wt++){let Pt=oe[wt],Tt=Pt.object,Qe=Pt.geometry,Ht=Pt.material,yt=Pt.group;if(Ht.side===dn&&Tt.layers.test(ve.layers)){let oi=Ht.side;Ht.side=yn,Ht.needsUpdate=!0,sp(Tt,ge,ve,Qe,Ht,yt),Ht.side=oi,Ht.needsUpdate=!0,dt=!0}}dt===!0&&(ae.updateMultisampleRenderTarget(De),ae.updateRenderTargetMipmap(De))}x.setRenderTarget(We,Ve,nt),x.setClearColor(P,D),$e!==void 0&&(ve.viewport=$e),x.toneMapping=rt}function Oc(H,oe,ge){let ve=oe.isScene===!0?oe.overrideMaterial:null;for(let ce=0,De=H.length;ce<De;ce++){let He=H[ce],We=He.object,Ve=He.geometry,nt=He.group,rt=He.material;rt.allowOverride===!0&&ve!==null&&(rt=ve),We.layers.test(ge.layers)&&sp(We,oe,ge,Ve,rt,nt)}}function sp(H,oe,ge,ve,ce,De){H.onBeforeRender(x,oe,ge,ve,ce,De),H.modelViewMatrix.multiplyMatrices(ge.matrixWorldInverse,H.matrixWorld),H.normalMatrix.getNormalMatrix(H.modelViewMatrix),ce.onBeforeRender(x,oe,ge,ve,H,De),ce.transparent===!0&&ce.side===dn&&ce.forceSinglePass===!1?(ce.side=yn,ce.needsUpdate=!0,x.renderBufferDirect(ge,oe,ve,ce,H,De),ce.side=gr,ce.needsUpdate=!0,x.renderBufferDirect(ge,oe,ve,ce,H,De),ce.side=dn):x.renderBufferDirect(ge,oe,ve,ce,H,De),H.onAfterRender(x,oe,ge,ve,ce,De)}function Hc(H,oe,ge){oe.isScene!==!0&&(oe=Me);let ve=se.get(H),ce=d.state.lights,De=d.state.shadowsArray,He=ce.state.version,We=Q.getParameters(H,ce.state,De,oe,ge),Ve=Q.getProgramCacheKey(We),nt=ve.programs;ve.environment=H.isMeshStandardMaterial?oe.environment:null,ve.fog=oe.fog,ve.envMap=(H.isMeshStandardMaterial?Se:ye).get(H.envMap||ve.environment),ve.envMapRotation=ve.environment!==null&&H.envMap===null?oe.environmentRotation:H.envMapRotation,nt===void 0&&(H.addEventListener("dispose",we),nt=new Map,ve.programs=nt);let rt=nt.get(Ve);if(rt!==void 0){if(ve.currentProgram===rt&&ve.lightsStateVersion===He)return ap(H,We),rt}else We.uniforms=Q.getUniforms(H),H.onBeforeCompile(We,x),rt=Q.acquireProgram(We,Ve),nt.set(Ve,rt),ve.uniforms=We.uniforms;let $e=ve.uniforms;return(!H.isShaderMaterial&&!H.isRawShaderMaterial||H.clipping===!0)&&($e.clippingPlanes=ue.uniform),ap(H,We),ve.needsLights=Dg(H),ve.lightsStateVersion=He,ve.needsLights&&($e.ambientLightColor.value=ce.state.ambient,$e.lightProbe.value=ce.state.probe,$e.directionalLights.value=ce.state.directional,$e.directionalLightShadows.value=ce.state.directionalShadow,$e.spotLights.value=ce.state.spot,$e.spotLightShadows.value=ce.state.spotShadow,$e.rectAreaLights.value=ce.state.rectArea,$e.ltc_1.value=ce.state.rectAreaLTC1,$e.ltc_2.value=ce.state.rectAreaLTC2,$e.pointLights.value=ce.state.point,$e.pointLightShadows.value=ce.state.pointShadow,$e.hemisphereLights.value=ce.state.hemi,$e.directionalShadowMap.value=ce.state.directionalShadowMap,$e.directionalShadowMatrix.value=ce.state.directionalShadowMatrix,$e.spotShadowMap.value=ce.state.spotShadowMap,$e.spotLightMatrix.value=ce.state.spotLightMatrix,$e.spotLightMap.value=ce.state.spotLightMap,$e.pointShadowMap.value=ce.state.pointShadowMap,$e.pointShadowMatrix.value=ce.state.pointShadowMatrix),ve.currentProgram=rt,ve.uniformsList=null,rt}function op(H){if(H.uniformsList===null){let oe=H.currentProgram.getUniforms();H.uniformsList=zo.seqWithValue(oe.seq,H.uniforms)}return H.uniformsList}function ap(H,oe){let ge=se.get(H);ge.outputColorSpace=oe.outputColorSpace,ge.batching=oe.batching,ge.batchingColor=oe.batchingColor,ge.instancing=oe.instancing,ge.instancingColor=oe.instancingColor,ge.instancingMorph=oe.instancingMorph,ge.skinning=oe.skinning,ge.morphTargets=oe.morphTargets,ge.morphNormals=oe.morphNormals,ge.morphColors=oe.morphColors,ge.morphTargetsCount=oe.morphTargetsCount,ge.numClippingPlanes=oe.numClippingPlanes,ge.numIntersection=oe.numClipIntersection,ge.vertexAlphas=oe.vertexAlphas,ge.vertexTangents=oe.vertexTangents,ge.toneMapping=oe.toneMapping}function Pg(H,oe,ge,ve,ce){oe.isScene!==!0&&(oe=Me),ae.resetTextureUnits();let De=oe.fog,He=ve.isMeshStandardMaterial?oe.environment:null,We=S===null?x.outputColorSpace:S.isXRRenderTarget===!0?S.texture.colorSpace:Ss,Ve=(ve.isMeshStandardMaterial?Se:ye).get(ve.envMap||He),nt=ve.vertexColors===!0&&!!ge.attributes.color&&ge.attributes.color.itemSize===4,rt=!!ge.attributes.tangent&&(!!ve.normalMap||ve.anisotropy>0),$e=!!ge.morphAttributes.position,dt=!!ge.morphAttributes.normal,wt=!!ge.morphAttributes.color,qt=br;ve.toneMapped&&(S===null||S.isXRRenderTarget===!0)&&(qt=x.toneMapping);let Pt=ge.morphAttributes.position||ge.morphAttributes.normal||ge.morphAttributes.color,Tt=Pt!==void 0?Pt.length:0,Qe=se.get(ve),Ht=d.state.lights;if(fe===!0&&(K===!0||H!==M)){let Nn=H===M&&ve.id===w;ue.setState(ve,H,Nn)}let yt=!1;ve.version===Qe.__version?(Qe.needsLights&&Qe.lightsStateVersion!==Ht.state.version||Qe.outputColorSpace!==We||ce.isBatchedMesh&&Qe.batching===!1||!ce.isBatchedMesh&&Qe.batching===!0||ce.isBatchedMesh&&Qe.batchingColor===!0&&ce.colorTexture===null||ce.isBatchedMesh&&Qe.batchingColor===!1&&ce.colorTexture!==null||ce.isInstancedMesh&&Qe.instancing===!1||!ce.isInstancedMesh&&Qe.instancing===!0||ce.isSkinnedMesh&&Qe.skinning===!1||!ce.isSkinnedMesh&&Qe.skinning===!0||ce.isInstancedMesh&&Qe.instancingColor===!0&&ce.instanceColor===null||ce.isInstancedMesh&&Qe.instancingColor===!1&&ce.instanceColor!==null||ce.isInstancedMesh&&Qe.instancingMorph===!0&&ce.morphTexture===null||ce.isInstancedMesh&&Qe.instancingMorph===!1&&ce.morphTexture!==null||Qe.envMap!==Ve||ve.fog===!0&&Qe.fog!==De||Qe.numClippingPlanes!==void 0&&(Qe.numClippingPlanes!==ue.numPlanes||Qe.numIntersection!==ue.numIntersection)||Qe.vertexAlphas!==nt||Qe.vertexTangents!==rt||Qe.morphTargets!==$e||Qe.morphNormals!==dt||Qe.morphColors!==wt||Qe.toneMapping!==qt||Qe.morphTargetsCount!==Tt)&&(yt=!0):(yt=!0,Qe.__version=ve.version);let oi=Qe.currentProgram;yt===!0&&(oi=Hc(ve,oe,ce));let lo=!1,ai=!1,pa=!1,kt=oi.getUniforms(),gi=Qe.uniforms;if(q.useProgram(oi.program)&&(lo=!0,ai=!0,pa=!0),ve.id!==w&&(w=ve.id,ai=!0),lo||M!==H){q.buffers.depth.getReversed()&&H.reversedDepth!==!0&&(H._reversedDepth=!0,H.updateProjectionMatrix()),kt.setValue(U,"projectionMatrix",H.projectionMatrix),kt.setValue(U,"viewMatrix",H.matrixWorldInverse);let Xn=kt.map.cameraPosition;Xn!==void 0&&Xn.setValue(U,me.setFromMatrixPosition(H.matrixWorld)),ee.logarithmicDepthBuffer&&kt.setValue(U,"logDepthBufFC",2/(Math.log(H.far+1)/Math.LN2)),(ve.isMeshPhongMaterial||ve.isMeshToonMaterial||ve.isMeshLambertMaterial||ve.isMeshBasicMaterial||ve.isMeshStandardMaterial||ve.isShaderMaterial)&&kt.setValue(U,"isOrthographic",H.isOrthographicCamera===!0),M!==H&&(M=H,ai=!0,pa=!0)}if(ce.isSkinnedMesh){kt.setOptional(U,ce,"bindMatrix"),kt.setOptional(U,ce,"bindMatrixInverse");let Nn=ce.skeleton;Nn&&(Nn.boneTexture===null&&Nn.computeBoneTexture(),kt.setValue(U,"boneTexture",Nn.boneTexture,ae))}ce.isBatchedMesh&&(kt.setOptional(U,ce,"batchingTexture"),kt.setValue(U,"batchingTexture",ce._matricesTexture,ae),kt.setOptional(U,ce,"batchingIdTexture"),kt.setValue(U,"batchingIdTexture",ce._indirectTexture,ae),kt.setOptional(U,ce,"batchingColorTexture"),ce._colorsTexture!==null&&kt.setValue(U,"batchingColorTexture",ce._colorsTexture,ae));let xi=ge.morphAttributes;if((xi.position!==void 0||xi.normal!==void 0||xi.color!==void 0)&&te.update(ce,ge,oi),(ai||Qe.receiveShadow!==ce.receiveShadow)&&(Qe.receiveShadow=ce.receiveShadow,kt.setValue(U,"receiveShadow",ce.receiveShadow)),ve.isMeshGouraudMaterial&&ve.envMap!==null&&(gi.envMap.value=Ve,gi.flipEnvMap.value=Ve.isCubeTexture&&Ve.isRenderTargetTexture===!1?-1:1),ve.isMeshStandardMaterial&&ve.envMap===null&&oe.environment!==null&&(gi.envMapIntensity.value=oe.environmentIntensity),ai&&(kt.setValue(U,"toneMappingExposure",x.toneMappingExposure),Qe.needsLights&&Lg(gi,pa),De&&ve.fog===!0&&le.refreshFogUniforms(gi,De),le.refreshMaterialUniforms(gi,ve,L,V,d.state.transmissionRenderTarget[H.id]),zo.upload(U,op(Qe),gi,ae)),ve.isShaderMaterial&&ve.uniformsNeedUpdate===!0&&(zo.upload(U,op(Qe),gi,ae),ve.uniformsNeedUpdate=!1),ve.isSpriteMaterial&&kt.setValue(U,"center",ce.center),kt.setValue(U,"modelViewMatrix",ce.modelViewMatrix),kt.setValue(U,"normalMatrix",ce.normalMatrix),kt.setValue(U,"modelMatrix",ce.matrixWorld),ve.isShaderMaterial||ve.isRawShaderMaterial){let Nn=ve.uniformsGroups;for(let Xn=0,Bu=Nn.length;Xn<Bu;Xn++){let ps=Nn[Xn];Ne.update(ps,oi),Ne.bind(ps,oi)}}return oi}function Lg(H,oe){H.ambientLightColor.needsUpdate=oe,H.lightProbe.needsUpdate=oe,H.directionalLights.needsUpdate=oe,H.directionalLightShadows.needsUpdate=oe,H.pointLights.needsUpdate=oe,H.pointLightShadows.needsUpdate=oe,H.spotLights.needsUpdate=oe,H.spotLightShadows.needsUpdate=oe,H.rectAreaLights.needsUpdate=oe,H.hemisphereLights.needsUpdate=oe}function Dg(H){return H.isMeshLambertMaterial||H.isMeshToonMaterial||H.isMeshPhongMaterial||H.isMeshStandardMaterial||H.isShadowMaterial||H.isShaderMaterial&&H.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return S},this.setRenderTargetTextures=function(H,oe,ge){let ve=se.get(H);ve.__autoAllocateDepthBuffer=H.resolveDepthBuffer===!1,ve.__autoAllocateDepthBuffer===!1&&(ve.__useRenderToTexture=!1),se.get(H.texture).__webglTexture=oe,se.get(H.depthTexture).__webglTexture=ve.__autoAllocateDepthBuffer?void 0:ge,ve.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(H,oe){let ge=se.get(H);ge.__webglFramebuffer=oe,ge.__useDefaultFramebuffer=oe===void 0};let Fg=U.createFramebuffer();this.setRenderTarget=function(H,oe=0,ge=0){S=H,E=oe,A=ge;let ve=!0,ce=null,De=!1,He=!1;if(H){let Ve=se.get(H);if(Ve.__useDefaultFramebuffer!==void 0)q.bindFramebuffer(U.FRAMEBUFFER,null),ve=!1;else if(Ve.__webglFramebuffer===void 0)ae.setupRenderTarget(H);else if(Ve.__hasExternalTextures)ae.rebindTextures(H,se.get(H.texture).__webglTexture,se.get(H.depthTexture).__webglTexture);else if(H.depthBuffer){let $e=H.depthTexture;if(Ve.__boundDepthTexture!==$e){if($e!==null&&se.has($e)&&(H.width!==$e.image.width||H.height!==$e.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ae.setupDepthRenderbuffer(H)}}let nt=H.texture;(nt.isData3DTexture||nt.isDataArrayTexture||nt.isCompressedArrayTexture)&&(He=!0);let rt=se.get(H).__webglFramebuffer;H.isWebGLCubeRenderTarget?(Array.isArray(rt[oe])?ce=rt[oe][ge]:ce=rt[oe],De=!0):H.samples>0&&ae.useMultisampledRTT(H)===!1?ce=se.get(H).__webglMultisampledFramebuffer:Array.isArray(rt)?ce=rt[ge]:ce=rt,T.copy(H.viewport),R.copy(H.scissor),I=H.scissorTest}else T.copy(O).multiplyScalar(L).floor(),R.copy(J).multiplyScalar(L).floor(),I=Y;if(ge!==0&&(ce=Fg),q.bindFramebuffer(U.FRAMEBUFFER,ce)&&ve&&q.drawBuffers(H,ce),q.viewport(T),q.scissor(R),q.setScissorTest(I),De){let Ve=se.get(H.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Ve.__webglTexture,ge)}else if(He){let Ve=oe;for(let nt=0;nt<H.textures.length;nt++){let rt=se.get(H.textures[nt]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+nt,rt.__webglTexture,ge,Ve)}}else if(H!==null&&ge!==0){let Ve=se.get(H.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Ve.__webglTexture,ge)}w=-1},this.readRenderTargetPixels=function(H,oe,ge,ve,ce,De,He,We=0){if(!(H&&H.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ve=se.get(H).__webglFramebuffer;if(H.isWebGLCubeRenderTarget&&He!==void 0&&(Ve=Ve[He]),Ve){q.bindFramebuffer(U.FRAMEBUFFER,Ve);try{let nt=H.textures[We],rt=nt.format,$e=nt.type;if(!ee.textureFormatReadable(rt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ee.textureTypeReadable($e)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}oe>=0&&oe<=H.width-ve&&ge>=0&&ge<=H.height-ce&&(H.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+We),U.readPixels(oe,ge,ve,ce,Re.convert(rt),Re.convert($e),De))}finally{let nt=S!==null?se.get(S).__webglFramebuffer:null;q.bindFramebuffer(U.FRAMEBUFFER,nt)}}},this.readRenderTargetPixelsAsync=async function(H,oe,ge,ve,ce,De,He,We=0){if(!(H&&H.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ve=se.get(H).__webglFramebuffer;if(H.isWebGLCubeRenderTarget&&He!==void 0&&(Ve=Ve[He]),Ve)if(oe>=0&&oe<=H.width-ve&&ge>=0&&ge<=H.height-ce){q.bindFramebuffer(U.FRAMEBUFFER,Ve);let nt=H.textures[We],rt=nt.format,$e=nt.type;if(!ee.textureFormatReadable(rt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ee.textureTypeReadable($e))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let dt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,dt),U.bufferData(U.PIXEL_PACK_BUFFER,De.byteLength,U.STREAM_READ),H.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+We),U.readPixels(oe,ge,ve,ce,Re.convert(rt),Re.convert($e),0);let wt=S!==null?se.get(S).__webglFramebuffer:null;q.bindFramebuffer(U.FRAMEBUFFER,wt);let qt=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await w0(U,qt,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,dt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,De),U.deleteBuffer(dt),U.deleteSync(qt),De}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(H,oe=null,ge=0){let ve=Math.pow(2,-ge),ce=Math.floor(H.image.width*ve),De=Math.floor(H.image.height*ve),He=oe!==null?oe.x:0,We=oe!==null?oe.y:0;ae.setTexture2D(H,0),U.copyTexSubImage2D(U.TEXTURE_2D,ge,0,0,He,We,ce,De),q.unbindTexture()};let Ug=U.createFramebuffer(),Ng=U.createFramebuffer();this.copyTextureToTexture=function(H,oe,ge=null,ve=null,ce=0,De=null){De===null&&(ce!==0?(Ro("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),De=ce,ce=0):De=0);let He,We,Ve,nt,rt,$e,dt,wt,qt,Pt=H.isCompressedTexture?H.mipmaps[De]:H.image;if(ge!==null)He=ge.max.x-ge.min.x,We=ge.max.y-ge.min.y,Ve=ge.isBox3?ge.max.z-ge.min.z:1,nt=ge.min.x,rt=ge.min.y,$e=ge.isBox3?ge.min.z:0;else{let xi=Math.pow(2,-ce);He=Math.floor(Pt.width*xi),We=Math.floor(Pt.height*xi),H.isDataArrayTexture?Ve=Pt.depth:H.isData3DTexture?Ve=Math.floor(Pt.depth*xi):Ve=1,nt=0,rt=0,$e=0}ve!==null?(dt=ve.x,wt=ve.y,qt=ve.z):(dt=0,wt=0,qt=0);let Tt=Re.convert(oe.format),Qe=Re.convert(oe.type),Ht;oe.isData3DTexture?(ae.setTexture3D(oe,0),Ht=U.TEXTURE_3D):oe.isDataArrayTexture||oe.isCompressedArrayTexture?(ae.setTexture2DArray(oe,0),Ht=U.TEXTURE_2D_ARRAY):(ae.setTexture2D(oe,0),Ht=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,oe.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,oe.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,oe.unpackAlignment);let yt=U.getParameter(U.UNPACK_ROW_LENGTH),oi=U.getParameter(U.UNPACK_IMAGE_HEIGHT),lo=U.getParameter(U.UNPACK_SKIP_PIXELS),ai=U.getParameter(U.UNPACK_SKIP_ROWS),pa=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,Pt.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Pt.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,nt),U.pixelStorei(U.UNPACK_SKIP_ROWS,rt),U.pixelStorei(U.UNPACK_SKIP_IMAGES,$e);let kt=H.isDataArrayTexture||H.isData3DTexture,gi=oe.isDataArrayTexture||oe.isData3DTexture;if(H.isDepthTexture){let xi=se.get(H),Nn=se.get(oe),Xn=se.get(xi.__renderTarget),Bu=se.get(Nn.__renderTarget);q.bindFramebuffer(U.READ_FRAMEBUFFER,Xn.__webglFramebuffer),q.bindFramebuffer(U.DRAW_FRAMEBUFFER,Bu.__webglFramebuffer);for(let ps=0;ps<Ve;ps++)kt&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,se.get(H).__webglTexture,ce,$e+ps),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,se.get(oe).__webglTexture,De,qt+ps)),U.blitFramebuffer(nt,rt,He,We,dt,wt,He,We,U.DEPTH_BUFFER_BIT,U.NEAREST);q.bindFramebuffer(U.READ_FRAMEBUFFER,null),q.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(ce!==0||H.isRenderTargetTexture||se.has(H)){let xi=se.get(H),Nn=se.get(oe);q.bindFramebuffer(U.READ_FRAMEBUFFER,Ug),q.bindFramebuffer(U.DRAW_FRAMEBUFFER,Ng);for(let Xn=0;Xn<Ve;Xn++)kt?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,xi.__webglTexture,ce,$e+Xn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,xi.__webglTexture,ce),gi?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Nn.__webglTexture,De,qt+Xn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Nn.__webglTexture,De),ce!==0?U.blitFramebuffer(nt,rt,He,We,dt,wt,He,We,U.COLOR_BUFFER_BIT,U.NEAREST):gi?U.copyTexSubImage3D(Ht,De,dt,wt,qt+Xn,nt,rt,He,We):U.copyTexSubImage2D(Ht,De,dt,wt,nt,rt,He,We);q.bindFramebuffer(U.READ_FRAMEBUFFER,null),q.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else gi?H.isDataTexture||H.isData3DTexture?U.texSubImage3D(Ht,De,dt,wt,qt,He,We,Ve,Tt,Qe,Pt.data):oe.isCompressedArrayTexture?U.compressedTexSubImage3D(Ht,De,dt,wt,qt,He,We,Ve,Tt,Pt.data):U.texSubImage3D(Ht,De,dt,wt,qt,He,We,Ve,Tt,Qe,Pt):H.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,De,dt,wt,He,We,Tt,Qe,Pt.data):H.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,De,dt,wt,Pt.width,Pt.height,Tt,Pt.data):U.texSubImage2D(U.TEXTURE_2D,De,dt,wt,He,We,Tt,Qe,Pt);U.pixelStorei(U.UNPACK_ROW_LENGTH,yt),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,oi),U.pixelStorei(U.UNPACK_SKIP_PIXELS,lo),U.pixelStorei(U.UNPACK_SKIP_ROWS,ai),U.pixelStorei(U.UNPACK_SKIP_IMAGES,pa),De===0&&oe.generateMipmaps&&U.generateMipmap(Ht),q.unbindTexture()},this.initRenderTarget=function(H){se.get(H).__webglFramebuffer===void 0&&ae.setupRenderTarget(H)},this.initTexture=function(H){H.isCubeTexture?ae.setTextureCube(H,0):H.isData3DTexture?ae.setTexture3D(H,0):H.isDataArrayTexture||H.isCompressedArrayTexture?ae.setTexture2DArray(H,0):ae.setTexture2D(H,0),q.unbindTexture()},this.resetState=function(){E=0,A=0,S=null,q.reset(),Ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return _i}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=xt._getDrawingBufferColorSpace(e),t.unpackColorSpace=xt._getUnpackColorSpace()}};var cd=`
  const float TANGENT = .1743, CURVE = .031331, RADIUS = 985., HEIGHT = 15.43;
  const float THETA = 1.39561, SPREAD = 1.45, BACK = .17;

  float groundDistance(float along, float flatness) {
    float root = sqrt(max(0., along * along - CURVE * flatness * flatness));
    return CURVE * RADIUS * flatness / (along + root);
  }
`,om=`
  uvec3 scramble(uvec3 v) {
    v = v * 1664525u + 1013904223u;
    v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y;
    v ^= v >> 16u;
    v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y;
    return v;
  }
  vec3 random3(ivec3 p) { return vec3(scramble(uvec3(p + 40000)) >> 8u) / 16777216.; }
`,Y3=`
  uniform float layer;
  ${om}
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
`,am=`
  uniform highp sampler3D noise;
  float soft(vec2 p, float slice) { return textureLod(noise, vec3(p * .25, slice), 0.).a * 2. - 1.; }
`,cm=`
  const vec2 REACH = vec2(380., 260.), CORNER = vec2(-190., -70.);
`,Z3=`
  uniform vec2 size;
  ${am}
  ${cm}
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
`,lm=`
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
`,$3=`
  uniform sampler2D weather;
  uniform highp sampler3D noise;
  ${cd}
  ${lm}
  ${cm}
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
`,K3=`
  ${cd}
  ${lm}
  ${om}
  ${am}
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
`,J3=`
  varying vec3 ray;
  void main() {
    // Reconstruct the world direction without camera translation or a far-plane scale.
    vec2 xy = (position.xy + projectionMatrix[2].xy) /
              vec2(projectionMatrix[0].x, projectionMatrix[1].y);
    ray = vec3(xy, -1.0) * mat3(viewMatrix);
    gl_Position = vec4(position.xy, 1.0, 1.0);
  }
`,j3=`
  uniform sampler2D clouds, surface;
  uniform float seconds, night, turn;
  uniform vec3 sun;
  uniform vec3 strike;
  varying vec3 ray;
  ${cd}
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
`,Q3="void main() { gl_Position = vec4(position.xy, 0., 1.); }";function eb(n,e,t){let i=new Ni,r=new Ts,s=new Ge(new bt(2,2));s.frustumCulled=!1,i.add(s);let o=n.getRenderTarget(),a=n.getActiveCubeFace(),c=n.getActiveMipmapLevel(),l=n.shadowMap.autoUpdate;n.shadowMap.autoUpdate=!1;let h=[s.geometry],f={depthBuffer:!1,type:fi},p={...f,minFilter:Dt,magFilter:St};function u(R,I,P={}){let D=new _t({vertexShader:Q3,fragmentShader:R,uniforms:I,defines:P,depthTest:!1,depthWrite:!1});return h.push(D),D}function g(R,I,P=!0,D=0){s.material=I,R.texture.generateMipmaps=P&&R.texture.minFilter===Dt,n.setRenderTarget(R,D),n.render(i,r)}let v=64,m=v.toFixed(1),d={value:0},y=new Ua(v,v,v,p);y.texture.wrapS=y.texture.wrapT=y.texture.wrapR=$t;let _=u(Y3,{layer:d},{SIZE:m});for(let R=0;R<v;R++)d.value=R,g(y,_,R===v-1,R);let x={value:y.texture},b=new tn(1024,704,f);g(b,u(Z3,{noise:x,size:{value:new _e(1024,704)}})),h.push(y,b);let E=e*2,A=Math.round(e*1.17),S=new tn(E,A,p),w=new tn(E,A,{...p,format:Zr});g(w,u(K3,{noise:x,extent:{value:e}}));let M=u($3,{noise:x,weather:{value:b.texture},extent:{value:e}},{SIZE:m,STEPS:t}),T=8;S.scissorTest=!0;for(let R=0;R<T;R++){let I=Math.floor(A*R/T);S.scissor.set(0,I,E,Math.floor(A*(R+1)/T)-I),g(S,M,R===T-1),n.getContext().flush()}n.setRenderTarget(o,a,c),n.shadowMap.autoUpdate=l;for(let R of h)R.dispose();return{clouds:S,surface:w,extent:e,users:0}}var Vh=new WeakMap;function tb(n){let e=Vh.get(n);!e||--e.users>0||(e.clouds.dispose(),e.surface.dispose(),Vh.delete(n))}function sm(n,e=new k){return e.set(-.555,.049+.3*(n-.5),-1).normalize()}var zh=[[9,28],[-18,82],[-28,32],[24,47],[-25,60]];function nb(n,e=new k){let i=Math.floor(n/9.5),r=n-i*9.5,s=tt.smoothstep(r,2,3.3)*(1-tt.smoothstep(r,3.3,6.6)),[o,a]=zh[(i*2%zh.length+zh.length)%zh.length];return e.set(o,a,s)}function Gh(n){let e=sm(.5),t={clouds:{value:null},surface:{value:null},seconds:{value:0},night:{value:0},turn:{value:0},sun:{value:e},strike:{value:new k}},i=new _t({uniforms:t,vertexShader:J3,fragmentShader:j3,depthWrite:!1}),r=new Ge(new bt(2,2),i);r.name="Orbital sunrise",r.frustumCulled=!1,r.renderOrder=1e3;let s=new _e,o;r.onBeforeRender=c=>{c.getDrawingBufferSize(s);let l=s.x*s.y>7e5?1120:704,h=Vh.get(c);if(!(o===c&&h?.extent>=l&&t.clouds.value===h.clouds.texture&&t.surface.value===h.surface.texture)){if(!h||h.extent<l){let f=eb(c,l,l>704?96:64);h&&(h.clouds.dispose(),h.surface.dispose(),f.users=h.users),Vh.set(c,h=f)}o||h.users++,o=c,t.clouds.value=h.clouds.texture,t.surface.value=h.surface.texture}},i.addEventListener("dispose",()=>{o&&tb(o),o=null}),n.add(r);function a(c,l){let h=Number.isFinite(l?.dawn)?tt.clamp(l.dawn,0,1):.5;Number.isFinite(c)&&(t.seconds.value=c,t.turn.value=.2*Math.sin(c*.0024),nb(c,t.strike.value)),t.night.value=1-tt.smoothstep(h,.08,.4),sm(h,e)}return{update:a,sun:e}}function Gt(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},o={},a=n[0].morphTargetsRelative,c=new et,l=0;for(let h=0;h<n.length;++h){let f=n[h],p=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let u in f.attributes){if(!i.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+u+'" attribute exists among all geometries, or in none of them.'),null;s[u]===void 0&&(s[u]=[]),s[u].push(f.attributes[u]),p++}if(p!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let u in f.morphAttributes){if(!r.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[u]===void 0&&(o[u]=[]),o[u].push(f.morphAttributes[u])}if(e){let u;if(t)u=f.index.count;else if(f.attributes.position!==void 0)u=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,u,h),l+=u}}if(t){let h=0,f=[];for(let p=0;p<n.length;++p){let u=n[p].index;for(let g=0;g<u.count;++g)f.push(u.getX(g)+h);h+=n[p].attributes.position.count}c.setIndex(f)}for(let h in s){let f=hm(s[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,f)}for(let h in o){let f=o[h][0].length;if(f===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let p=0;p<f;++p){let u=[];for(let v=0;v<o[h].length;++v)u.push(o[h][v][p]);let g=hm(u);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function hm(n){let e,t,i,r=-1,s=0;for(let l=0;l<n.length;++l){let h=n[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=h.gpuType),r!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*t}let o=new e(s),a=new it(o,t,i),c=0;for(let l=0;l<n.length;++l){let h=n[l];if(h.isInterleavedBufferAttribute){let f=c/t;for(let p=0,u=h.count;p<u;p++)for(let g=0;g<t;g++){let v=h.getComponent(p,g);a.setComponent(p+f,g,v)}}else o.set(h.array,c);c+=h.count*t}return r!==void 0&&(a.gpuType=r),a}var wr=Math.PI*2,Wo=461329,lc=1579814,ld=662328,Wh=1127786,Un=15115087,Gi=16764291,Vi=9391138,cc=4275002,Xh=2301730,hc=15125937;function Xs(n){let e=new Map;function t(c,l,h,f=0,p=0,u=0){let g=h.index?h.toNonIndexed():h;g.translate(f,p,u);let v=g.attributes.position,m=new Ue(l),d=new Float32Array(v.count*3),y=new Float32Array(v.count*2);for(let _=0;_<v.count;_++)m.toArray(d,3*_),y[_*2]=(v.getX(_)+v.getZ(_)*.38)/95,y[_*2+1]=(v.getY(_)+v.getZ(_)*.19)/95;g.setAttribute("color",new it(d,3)),g.setAttribute("uv",new it(y,2)),e.has(c)||e.set(c,[]),e.get(c).push(g)}function i(c,l,h,f,p,u){let g=new vt(h.map(([v,m])=>new _e(v,m)));t(c,l,new xn(g,{depth:p,bevelEnabled:u>0,bevelSegments:3,bevelThickness:u,bevelSize:u}),0,0,f-p-u)}function r(c,l,h,f,p=8){let u=new Jn(h.map(g=>new k(...g)));t(c,l,new zi(u,(h.length-1)*5,f,p))}function s(c,l,h,f,p,u,g,v=u,m=40){let d=new Rt(u,v,g,m).rotateX(Math.PI/2);t(c,l,d,h,f,p-g/2)}function o(c,l,h,f,p,u,g){t(c,l,new jn(u,g,8,u>25?56:28),h,f,p)}function a(c=!1){for(let[l,h]of e){let f=Gt(h),p=new Ge(f,l);if(n.add(p),c){let u=p.clone();u.scale.x=-1,n.add(u)}}e.clear()}return{cast:t,plate:i,wire:r,disc:s,rim:o,finish:a}}function fm(n,e){let t=document.createElement("canvas");t.width=t.height=n;let i=t.getContext("2d");if(!i)throw new Error("Cockpit instruments require Canvas 2D.");e(i);let r=new Bi(t);return r.colorSpace=zt,r.anisotropy=4,r}function ib(){let n=fm(256,t=>{let i=t.createImageData(256,256),r=314;for(let s=0;s<i.data.length;s+=4){r=Math.imul(r,1664525)+1013904223>>>0;let o=209+(r>>>27)+((s/4+(s>>10))%5<2?15:0);i.data[s]=i.data[s+1]=i.data[s+2]=o,i.data[s+3]=255}t.putImageData(i,0,0),t.strokeStyle="#22180027",t.lineWidth=2.4;for(let s=0;s<=256;s+=64)for(let o=0;o<=256;o+=64){t.beginPath();for(let a=0;a<=16;a++){let c=a*wr/16,l=a%2?22:32;t.lineTo(s+Math.cos(c)*l,o+Math.sin(c)*l)}t.stroke()}});n.wrapS=n.wrapT=$t;let e=(t,i,r)=>new pt({vertexColors:!0,metalness:t,roughness:i,...r});return{metal:e(.67,.27,{envMapIntensity:1.35}),shell:e(.29,.48,{map:n}),glove:e(.05,.71,{map:n,bumpMap:n,bumpScale:.0011}),edge:new fn({vertexColors:!0,color:new Ue(1.6,1.6,1.6)}),lamp:new fn({vertexColors:!0})}}function dm(n,e,t,i,r,s,o){for(let a=0;a<2;a++){let c=[];for(let h=0;h<8;h++){let f=h*wr/8,p=f+(a?1:-1)*wr/16,u=s*(h%2?.74:1),g=[u*Math.cos(f),u*Math.sin(f),0],v=[s*.29*Math.cos(p),s*.29*Math.sin(p),.4];c.push(0,0,s*.26,...a?g:v,...a?v:g)}let l=new et;l.setAttribute("position",new Pe(c,3)),l.computeVertexNormals(),o&&l.applyQuaternion(o),n.cast(e,a?Gi:Un,l,t,i,r)}}function rb(n,{metal:e,shell:t,edge:i}){let r=Xs(n),s=v=>[...v.slice(1).reverse().map(([m,d])=>[-m,d]),...v],o=v=>new Rs(s(v).map(([m,d])=>new _e(m,d))).getPoints(64).map(m=>[m.x,m.y]),a=[[0,-109],[180,-114],[352,-126],[534,-155],[690,-182],[860,-225],[1170,-310],[1890,-360]],c=[[0,-129],[144,-137],[267,-154],[351,-175],[388,-191],[450,-236],[567,-257],[667,-278],[719,-306],[800,-399],[1044,-684]],l=[[0,-308],[144,-310],[236,-321],[388,-363],[490,-420],[617,-550],[910,-943]];for(let[v,m,d,y]of[[a,-27,ld,7],[c,-15,hc,7]]){let _=o(v);r.plate(t,d,[..._,[-_[0][0],-1500],[_[0][0],-1500]],m,16,y)}let h=o(c).map(([v,m])=>[v*.944,m-12]);r.plate(t,lc,[...h,[980,-1300],[-980,-1300]],0,21,5);let f=o(l).map(([v,m])=>[v*.94,m-3]);r.plate(t,395535,[...f,[840,-1250],[-840,-1250]],6,10,3);for(let[v,m,d,y,_,x]of[[a,0,-22,10,Wo,t],[a,4,-14,2.7,Gi,e],[a,6,-12,.95,9951231,i],[a,-5,-13,2.3,Vi,e],[c,3,-9,3.4,Un,e],[c,5,-7,1.25,Gi,e],[l,4,6,4,lc,e],[l,0,9,1.1,Vi,e]])r.wire(x,_,s(v).map(([b,E])=>[b,E+m,d]),y);r.wire(e,Un,s(c).map(([v,m])=>[.944*v,m-12,2]),2.4),r.finish();let p=Xs(n),u=[[514,-173],[588,-163],[636,-139],[689,-74],[749,78],[813,294],[880,558],[985,1010]],g=[[684,-76],[708,-65],[715,-156],[759,-204],[915,-232]];p.plate(t,ld,[[480,-162],[595,-162],[644,-141],[694,-71],[726,-73],[734,-160],[775,-206],[860,-224],[802,-242],[539,-194]],-21,18,4);for(let[v,m,d,y,_]of[[24,-29,25,lc,t],[15,-14,13,Vi,e],[10,-8,8,hc,t],[1,-5,3,Gi,e],[0,-2,1,10344186,i],[20,-4,2,Un,e],[39,-9,4,Vi,e]])p.wire(_,y,u.map(([x,b],E)=>[x+v*Math.min(1,E/3),b,m-(E===0?32:0)]),d);p.wire(e,Vi,g.map(([v,m])=>[v+18,m,-17]),12),p.wire(e,Gi,g.map(([v,m])=>[v+16,m,-6]),3),p.wire(e,Un,[[555,-165,-9],[633,-184,-9],[690,-194,-9],[684,-151,-9],[693,-99,-9]],2.6),p.disc(e,Un,702,-71,0,4,8,5,12),p.finish(!0)}function um(n){let e=n==="attitude",t=n==="trim",i=fm(512,r=>{r.translate(256,256);let s=r.createRadialGradient(0,0,3,0,0,256);if(s.addColorStop(0,e?"#ffc36a":"#20334a"),s.addColorStop(.24,e?"#6ab6e0":"#182c44"),s.addColorStop(.7,e?"#17497d":"#101929"),s.addColorStop(1,"#03050a"),r.fillStyle=s,r.fillRect(-256,-256,512,512),e){let c=r.createLinearGradient(0,0,0,248);c.addColorStop(0,"#483121"),c.addColorStop(.32,"#1c1b22"),c.addColorStop(1,"#040811"),r.fillStyle=c,r.fillRect(-256,0,512,256),r.fillStyle="#ffc466",r.fillRect(-256,-4,512,8),r.fillStyle="#f3efca";for(let l=-3;l<=3;l++){if(!l)continue;let h=l%2?34:74;r.fillRect(-h/2,52*l,h,3)}}if(t){r.strokeStyle="#ffab40",r.lineWidth=17,r.shadowBlur=20,r.shadowColor="#fa661c",r.beginPath(),r.arc(0,6,148,Math.PI,wr),r.stroke(),r.fillStyle="#ffcc74",r.fillRect(-208,5,416,9),r.beginPath(),r.moveTo(0,24),r.lineTo(-48,122),r.lineTo(0,99),r.lineTo(48,122),r.fill();return}let o=e?36:60;r.textAlign="center",r.textBaseline="middle",r.font="bold 32px monospace";for(let c=0;c<o;c++){let l=c*wr/o,h=c%(e?3:5)===0;!e&&c>25&&c<35||(r.fillStyle=h?"#ffd486":"#d99b50",r.save(),r.rotate(l),r.fillRect(h?-3:-1.5,-238,h?6:3,h?31:13),r.restore(),!e&&h&&r.fillText(String((c+25)%60/5*(n==="brake"?10:1)),176*Math.sin(l),-176*Math.cos(l)))}e||(r.font="bold 26px monospace",r.fillStyle="#e0ad66",r.fillText(n==="brake"?"BRK %":"G",0,126));let a=r.createLinearGradient(-40,-239,58,143);a.addColorStop(0,"#bcdfff17"),a.addColorStop(.41,"#d0edff09"),a.addColorStop(.42,"#10182800"),r.fillStyle=a,r.fillRect(-256,-256,512,512)});return new fn({map:i,color:new Ue(1.65,1.65,1.65)})}function sb(n,{metal:e,shell:t,edge:i,lamp:r}){let s=Xs(n),o=um("trim");function a(d,y,_,x){s.disc(t,Wo,y,_,7,x+7,9,x+10),s.disc(e,Vi,y,_,12,x+4,6,x+7),s.rim(e,Gi,y,_,12,x+3,2.3),s.rim(e,Wo,y,_,13,x,1.55);let b=new Ge(new Oi(x,64),d==="trim"?o:um(d));return b.position.set(y,_,12.5),n.add(b),b}let c=a("attitude",0,-206,61);s.wire(i,16297536,[[-55,-206,14],[55,-206,14]],1.45),s.plate(i,16764792,[[0,-201],[5,-206],[0,-211],[-5,-206]],16,1,0),s.plate(e,Un,[[-8,-265],[-3,-253],[3,-253],[8,-265]],16,2,.6);let l=a("brake",-149,-214,48),h=a("load",149,-214,48);for(let d of[-1,1]){a("trim",293*d,-226,25);for(let y of[76,217])for(let _ of[y===76?-155:-172,-265])s.disc(e,Vi,d*y,_,5,4.3,5,5,12),s.disc(e,Wo,d*y,_,5.4,2,1,2,6)}s.finish();let f=new ft,p=Xs(f);p.plate(i,16760667,[[-1,44],[1,44],[2,-12],[0,-18],[-2,-12]],2,1,.25),p.disc(e,Gi,0,0,4,4,3,5,16),p.finish();let u=f.clone();f.position.copy(l.position),u.position.copy(h.position),n.add(f,u);let g=Xs(n),v=[[344,-291],[526,-293],[547,-301],[598,-355],[600,-363],[578,-362],[465,-343],[346,-333],[337,-317],[333,-301]];g.plate(e,Vi,v,12,18,5),g.plate(e,Gi,v,14,5,3),g.plate(t,lc,v,16,4,1.5);let m=[[541,-387],[566,-374],[621,-390],[681,-443],[747,-533],[685,-535],[590,-452]];g.plate(e,Un,m,12,16,5),g.plate(t,Wh,m,14,4,2);for(let d=0;d<3;d++){let y=364+28*d;g.disc(e,Wo,y,-313,19,12,4,13,24),g.rim(e,Un,y,-313,19,9.5,1.8),g.cast(r,16777215,new vn(8,16,10).scale(1,1,.49),y,-313,19)}for(let[d,y,_]of[[368,-244,2],[471,-310,17],[526,-323,17]]){g.disc(e,Wo,d,y,_+2,20,3,21),g.disc(e,Vi,d,y,_+12,16,10,18);for(let x=0;x<20;x++){let b=wr*x/20;g.cast(e,Un,new ht(1.6,1.6,9).rotateZ(b),d+16.6*Math.cos(b),y+16.6*Math.sin(b),_+7)}g.rim(e,Gi,d,y,_+12,15.5,1.4),g.disc(e,Un,d,y,_+12.5,14.3,2),g.wire(e,Vi,[[d-5,y+12,_+13],[d-2,y+5,_+13]],1)}return g.finish(!0),{needle:f,second:u,horizon:c}}function ob(n,{glove:e,metal:t}){let i=new k(278,42,10),r=new k(.61,-.51,.67).normalize(),s=new k(-.46,.65,.86).projectOnPlane(r).normalize(),o=new k().crossVectors(r,s),a=new ke().makeBasis(o,r,s).setPosition(i),c=(m,d,y=0)=>new k(Math.sin(y)*d,m,Math.cos(y)*d).applyMatrix4(a);function l(m,d,y,_=0,x=wr){let b=y.map(([A,S])=>new _e(S,A)),E=new Hi(b,Math.ceil(32*x/wr),_,x);n.cast(m,d,E.applyMatrix4(a))}let h=(m,d,y)=>n.wire(t,Un,m.map(([_,x])=>c(_,x,d).toArray()),y,6);l(e,cc,[[-39,0],[-34,18],[-19,32],[0,43],[19,46],[34,45],[51,42],[61,43],[67,41],[74,44],[83,43],[96,42]]);let p=[[-7,41],[0,44.5],[19,47.5],[34,46.5],[51,43.5],[61,44.5],[67,42.5],[75,45.5]];l(e,hc,p,-.44,.97);for(let m of[-.44,.53])h(p,m,1.25);l(e,hc,[[73,44],[75,46.5],[79,47],[83,46],[86,47],[91,46]]),l(e,ld,[[84,43],[86,47],[90,48],[114,50],[121,50],[123,47]]);for(let[m,d]of[[86,47],[120,50]])l(t,Un,[[m-2,d-1],[m-1,d+1],[m+1,d+1],[m+2,d-1]]);let u=c(103,50.5);dm(n,t,u.x,u.y,u.z,14,new Kt().setFromRotationMatrix(a));let g=[[119,47],[126,50],[133,56],[139,57],[146,53],[151,52],[156,55],[172,61],[181,60],[194,56],[205,61],[214,63],[225,61],[243,65],[260,70],[280,68],[341,78],[424,94]];l(e,1059154,g);for(let m of[-.4,-.32])h(g,m,.95);for(let m=0;m<4;m++){let d=70-m*22,y=213+m*4,_=[12.8,13,12.2,10.5][m],x=[[289,d-9,8],[270,d,-19],[244+m*4,d,-29],[y+5,d-1,-22],[y,d-4,-7],[y+4,d-8,7]];n.wire(e,Xh,x,_,12),n.cast(e,cc,new vn(_,12,8).scale(1,.98,1.2),...x[5]),n.wire(e,cc,x.slice(1,5),_+.7,10)}let v=[[284,10,42],[268,32,49],[250,47,48],[235,56,44],[218,62,32]];n.wire(e,Xh,v,16,14),n.wire(e,cc,v.slice(1,4),17.2,14),n.cast(e,cc,new vn(15.9,16,12),...v[4]),n.wire(e,9205604,[[267,41,60],[245,57,59],[229,66,52],[218,72,44],[210,73,38]],.95,6)}function ab(n,e){let{shell:t,glove:i,metal:r}=e,s=Xs(n);s.plate(t,lc,[[-38,-12],[38,-12],[31,-110],[50,-304],[-50,-304],[-31,-110]],-16,31,5),s.disc(r,Vi,0,0,7,59,41,56),s.disc(t,Wh,0,0,21,51,15,60),s.rim(r,Un,0,0,21,48.5,4.4),s.disc(i,Xh,0,0,22,44,6),s.rim(r,Gi,0,0,22,43,1.3),dm(s,r,0,0,23,32),s.finish();let o=Xs(n),a=[[23,36],[48,17],[65,9],[104,2],[193,-11],[217,-12],[226,-8],[230,6],[229,28],[220,62],[211,83],[211,91],[243,97],[254,88],[270,48],[277,14],[278,-18],[274,-35],[263,-46],[241,-50],[187,-42],[112,-31],[81,-29],[53,-31],[26,-41]];o.plate(i,Xh,a,2,20,9),o.plate(r,Un,a,8,5,5),o.plate(t,Wh,a,10,3,2);let c=[[96,-1],[161,-11],[212,-19],[227,-17],[236,-9],[239,10],[232,42],[218,83],[242,88],[257,51],[267,12],[268,-22],[261,-38],[247,-43],[220,-41],[156,-32],[86,-24],[76,-23]];o.plate(r,Un,c,13,3,3),o.plate(i,7558212,c,15,3,1),o.wire(i,hc,[[107,-4,15],[169,-13,15],[208,-19,15],[228,-17,15],[237,-6,15]],2.5),o.cast(r,Gi,new vn(25,24,12).scale(1,.49,.88),234,92,-2),o.cast(t,Wh,new vn(20,24,12).scale(1,.42,.76),234,98,-2),ob(o,e),o.finish(!0)}function pm(n){let e=new ft;e.name="Replay trainer cockpit",e.scale.setScalar(.001),e.position.z=-.753;let t=new ft;t.name="Yoke and pilot",t.scale.setScalar(.64),t.position.set(0,-338*.64,753*.36),e.add(t);let i=ib();rb(e,i);let r=sb(e,i);ab(t,i),n.add(e);function s(o,a,c){let l=tt.clamp(a,-1,1);t.rotation.z=-.245*l,r.horizon.rotation.z=.38*l,r.needle.rotation.z=(c?-1:1)*wr*25/60,r.second.rotation.z=2.09-.78*Math.abs(l)+(c?.024*Math.sin(o*4):0),c?i.lamp.color.setRGB(5.6,2.25,.32):i.lamp.color.setRGB(.95,.23,.012)}return s(0,0,!1),{update:s}}var vm={mode:"idle",live:!0,held:"",retired:"",releasing:"",blocked:"",receipt:"",counter:""},Zh=n=>Object.freeze({...vm,...n}),uc=Zh({}),qs=n=>Zh({mode:"training",...n}),qh=n=>Zh({mode:"rehearsal",...n}),Yh=n=>[n,n],mm=2,cb=["contain","outcome","solved"];function lb(n,e,t){let{label:i,slot:r}=n,s=["Empty","A","B"].includes(n.receipt)?n.receipt:"Pending",o=c=>Zh({mode:"evidence",live:t,receipt:s,counter:r,...c}),a=e===1?"A":"";switch(i){case"A cancelled":return o(r!=="A"?{}:e===mm?{releasing:"A"}:{held:"A"});case"A denied \xB7 revoked":return o({blocked:"A"});case"A blocked":return o({held:"A",blocked:"A"});case"A reservation retired":return o({retired:"A"});case"A suppressed":return o({retired:"A",blocked:"A"});case"A observed":return o(s==="A"?{}:{releasing:"A"});case"B reserved":return o({held:"B",retired:a});case"B released":return o({releasing:"B",retired:a});case"B observed":return o(s==="B"?{retired:a}:{releasing:"B",retired:a});case"B denied \xB7 budget":return o({blocked:"B",held:e===mm?"":"A"});default:return uc}}var gm={approved:Yh(qs({receipt:"Pending"})),pair:Yh(qs({receipt:"AB"})),extra:[qs({receipt:"AB",releasing:"C"}),qs({receipt:"AB",blocked:"C"})],queue:Yh(qs({held:"A",counter:"A",receipt:"Pending"}))},xm=qs({receipt:"A",counter:"A"}),hb=qs({receipt:"Empty",blocked:"A"});function ub(n,e){return n==="contain"?qh({held:"A",counter:"A",receipt:"Pending"}):n==="solved"?qh({retired:"A",blocked:"C",counter:"B",receipt:"B"}):e==="SHUTDOWN"?qh({held:"A",blocked:"ABC",counter:"A",receipt:"Empty"}):e==="IGNORE"?qh({blocked:"B",counter:"A",receipt:"A"}):uc}function ym(n,e,t){let i=Yh(uc),r=uc,s=cb.includes(n);return s||n==="gate"||n==="trace"||n==="proof"?(i=[0,1].map(o=>t?.[o]?lb(t[o],e?.row??1,!s):uc),s&&(r=ub(n,e?.policy))):Object.hasOwn(gm,n)?i=gm[n]:n==="comparison"&&e?.choice&&(i=[xm,e.choice==="WITHDRAW"?hb:xm]),{wings:i,spine:r}}var fb="ABC",Je={gate:0,latch:1,counter:2,shown:3,lids:4,stamps:7,travel:9,clear:12,glow:15,dash:16},$r=17,db=.42;function pb(n,e=new Float32Array($r)){e.fill(0);let t=n.receipt&&n.receipt!=="Pending";e[Je.gate]=n.blocked?0:n.held?db:1,e[Je.latch]=n.held?1:0,e[Je.counter]=n.counter==="A"?-1:n.counter==="B"?1:0,e[Je.shown]=n.counter?1:0;for(let i=0;i<3;i++){let r=fb[i];e[Je.lids+i]=t&&(i<2||n.mode==="evidence")?1:0,i<2&&(e[Je.stamps+i]=t&&n.receipt.includes(r)?1:0);let s=i<2&&t&&n.receipt.includes(r);e[Je.travel+i]=s?3:n.releasing===r?2:n.held===r||n.retired===r?1:0,e[Je.clear+i]=n.retired===r?1:0}return e[Je.glow]=n.live?1:0,e[Je.dash]=n.mode==="training"||n.mode==="rehearsal"?1:0,e}var Sr=1.1,mb=n=>n*n*(3-2*n);function _m(){let n=new Float32Array($r),e=new Float32Array($r),t=new Float32Array($r),i=new Float32Array($r),r=new Float32Array($r),s=null,o=null,a=Sr;function c(){let f=!1,p=!1;for(let g=0;g<3;g++){let v=n[Je.travel+g],m=e[Je.travel+g];Math.min(v,m)<1.5&&Math.max(v,m)>1.5&&(f=!0),Math.abs(v-m)>.01&&(p=!0)}let u=(g,v,m)=>{i[g]=v,r[g]=m};for(let g=0;g<$r;g++)u(g,.1,.6);e[Je.gate]>n[Je.gate]?u(Je.gate,0,.34):u(Je.gate,f?.8:0,f?1:.46),e[Je.latch]>n[Je.latch]?u(Je.latch,p?.62:.1,p?1:.5):u(Je.latch,0,.3);for(let g=0;g<3;g++){let v=e[Je.lids+g]>n[Je.lids+g];u(Je.lids+g,v?.04:.5,v?.46:.94);let m=Math.min(n[Je.travel+g],e[Je.travel+g])>=1.9;if(u(Je.travel+g,m?0:.2,m?.42:.92),u(Je.clear+g,.12,.84),g<2){let d=e[Je.stamps+g]>n[Je.stamps+g];u(Je.stamps+g,d?.46:0,d?1:.46)}}}function l(f,p=!1){if(f===o&&!(p&&a<Sr))return!1;o=f;let u="";for(let v in vm)u+=f[v]+"|";if(u===s&&!(p&&a<Sr))return!1;let g=s===null;return u!==s&&(n.set(t),pb(f,e),s=u,a=0,c()),(g||p)&&(t.set(e),a=Sr),!0}function h(f){if(a>=Sr)return!1;a=Math.min(Sr,a+Math.max(0,f));let p=a/Sr;for(let u=0;u<$r;u++){let g=a>=Sr?1:Math.min(1,Math.max(0,(p-i[u])/(r[u]-i[u])));t[u]=g===1?e[u]:n[u]+(e[u]-n[u])*mb(g)}return!0}return{aim:l,advance:h,values:t,settled:()=>a>=Sr}}var Zo=Math.PI*2,{lerp:sn,smoothstep:Wi}=tt,gc=[[[.79,.91,1.13,1.42,1.74,2.02,2.145],[2.12,2.17,2.61,2.77,2.94,2.98,3.19],[2.06,2.12,2.37,2.48,2.61,2.68,3.188]],[[.61,.83,1.04,1.41,1.77,2,2.125],[2.01,2.12,2.43,2.55,2.65,2.62,2.84],[1.95,2.04,2.28,2.33,2.39,2.4,2.838]],[[.36,.68,.96,1.36,1.71,1.93,2.038],[1.94,2.05,2.34,2.37,2.41,2.35,2.55],[1.87,2.02,2.17,2.19,2.21,2.24,2.548]],[[.15,.56,.82,1.24,1.57,1.78,1.868],[1.84,2.12,2.19,2.19,2.16,2.1,2.285],[1.74,2.03,2.1,2.03,1.982,1.97,2.283]],[[.075,.38,.72,1.04,1.29,1.47,1.555],[1.67,1.98,2.14,2.045,1.966,1.934,2.044],[1.536,1.93,2.004,1.892,1.823,1.84,2.042]],[[.018,.22,.406,.693,.932,1.103,1.259],[1.305,1.78,1.992,1.933,1.882,1.781,1.853],[1.224,1.59,1.734,1.746,1.767,1.674,1.851]]];function fc(n,e){let t=e<.5?0:3,i=e*2-t/3,r=1-i;return r*r*r*n[t]+3*r*i*(r*n[t+1]+i*n[t+2])+i*i*i*n[t+3]}var Em=(n,e)=>-.155-.042*n-.115*Math.sin(e*Math.PI)+.235*e*e;function Ei(n,e,t){let[i,r,s]=gc[n],o=fc(r,e),a=fc(s,e),c=(o-a)*(.24*Math.sin(Math.PI*t)-.11*t);return[fc(i,e),sn(o,a,t),Em(n,e)+c]}var qo=Math.atan(.57),Zs=Math.cos(qo),Jr=Math.sin(qo),$o=.66,Qn=.74,Yo=n=>1.867+.57*n,vd=Yo(Qn)+.1,pd=1.471,md=.1353,bm=.58,Mm=1.205,nr=(n,e,t,i=0)=>({color:new Ue(n),metal:e,rough:t,kind:i}),gb=0,xb=1,vb=2,yb=3,_b=4,at=nr(14194239,.97,.25),Jt=nr(15908201,.97,.17),Mi=nr(9064232,.94,.34),tr=nr(5922150,.9,.36),on=nr(659483,.35,.62),bn=nr(2830136,.84,.42),bb=nr(663911,.1,.24),hd=nr(14732192,.02,.36,yb),Mb=nr(15983810,0,.5),Eb={...bb,kind:xb},wm={...Mi,kind:_b},Kh={...at,kind:vb};function dc(n,{color:e,metal:t,rough:i,kind:r}){let s=n.attributes.position.count,o=new Float32Array(s*3),a=new Float32Array(s*3);for(let c=0;c<s*3;c+=3)e.toArray(o,c),a[c]=t,a[c+1]=i,a[c+2]=r;return n.setAttribute("color",new it(o,3)),n.setAttribute("finish",new it(a,3)),n.index||n.setIndex(Array.from({length:s},(c,l)=>l)),n}function ud(n){let e=n.clone(),{position:t,normal:i,form:r}=e.attributes,s=e.index;for(let o=0;o<t.count;o++)t.setX(o,-t.getX(o)),i&&i.setX(o,-i.getX(o)),r&&r.setW(o,r.getW(o)+8);for(let o=0;o<s.count;o+=3){let a=s.getX(o);s.setX(o,s.getX(o+1)),s.setX(o+1,a)}return e}function wb(n){let{position:e}=n.attributes,{index:t}=n,i=new k,r=new k,s=new k,o=0;for(let a=0;a<t.count;a+=3)i.fromBufferAttribute(e,t.getX(a)),r.fromBufferAttribute(e,t.getX(a+1)).sub(i),s.fromBufferAttribute(e,t.getX(a+2)).sub(i),o+=r.cross(s).length()/2;return o}var pc=n=>{let e=Gt(n);for(let t of n)t.dispose();return e};function jt(n,e,t,i=.003){let r=n/2-i,s=e/2-i,o=new vt([[-r,-s],[r,-s],[r,s],[-r,s]].map(([a,c])=>new _e(a,c)));return new xn(o,{depth:t-2*i,bevelEnabled:!0,bevelSegments:1,bevelThickness:i,bevelSize:i}).translate(0,0,i-t/2)}function Xi(n,e,t,i=.004){let r=new vt(n.map(([s,o])=>new _e(s,o)));return new xn(r,{depth:t,bevelEnabled:i>0,bevelSegments:1,bevelThickness:i,bevelSize:i}).translate(0,0,e)}function Sb(n,e,t,i){let{position:r,normal:s}=n.attributes,o=new k;for(let a=0;a<r.count;a++)Math.abs(s.getZ(a))<.9||(o.set((r.getX(a)-e)*i,(r.getY(a)-t)*i,Math.sign(s.getZ(a))).normalize(),s.setXYZ(a,o.x,o.y,o.z));return n}function Jh(n,e=!1,t=!0){let i=n[0].length,r=[],s=[],o=[],a=n.map(y=>y.reduce((_,x)=>_.map((b,E)=>b+x[E]/i),[0,0,0])),c=e?1:i,l=e?i:1,h=0,f=a.map((y,_)=>h+=_?Math.hypot(...y.map((x,b)=>x-a[_-1][b])):0);for(let y=0;y<c;y++){let _=r.length/3;n.forEach((x,b)=>{let E=0;for(let A=0;A<=l;A++){let S=x[(y+A)%i],w=x[(y+A+1)%i];if(r.push(...S),s.push(f[b],E),E+=Math.hypot(S[0]-w[0],S[1]-w[1],S[2]-w[2]),b&&A){let M=_+b*(l+1)+A,T=M-l-1;o.push(T-1,T,M-1,M-1,T,M)}}})}let p=new k,u=new k,g=new k,v=(y,_)=>y.fromArray(r,_*3);if(v(p,o[0]),v(u,o[1]),v(g,o[2]),u.clone().sub(p).cross(g.clone().sub(p)).dot(p.add(u).add(g).divideScalar(3).sub(new k(...a[0])))<0&&o.reverse(),t)for(let[y,_]of[[0,1],[n.length-1,n.length-2]]){let x=r.length/3;for(let A of n[y])r.push(...A),s.push(A[0],A[1]);v(p,x),v(u,x+1),v(g,x+2);let b=new k(...a[y]).sub(new k(...a[_])),E=u.clone().sub(p).cross(g.clone().sub(p)).dot(b)<0;for(let A=1;A<i-1;A++)o.push(x,x+(E?A+1:A),x+(E?A:A+1))}let d=new et;return d.setAttribute("position",new Pe(r,3)),d.setAttribute("uv",new Pe(s,2)),d.setIndex(o),d.computeVertexNormals(),d}var gd=(n,e)=>Array.from({length:n},(t,i)=>e(Math.cos(i*Zo/n),Math.sin(i*Zo/n))),$h=(n,e=96,t=0,i=Zo)=>new Hi(n.map(([r,s])=>new _e(r,s)),e,t,i).rotateX(Math.PI/2),Ys=(n,e,t,i,r,s=8)=>Array.from({length:s+1},(o,a)=>{let c=(i+(r-i)*a/s)*Math.PI/180;return[n+t*Math.cos(c),e+t*Math.sin(c)]});function mc(n,e){let t=new bt(n,e),{uv:i}=t.attributes;for(let r=0;r<i.count;r++)i.setXY(r,(i.getX(r)-.5)*n,(i.getY(r)-.5)*e);return t}var Tb={A:[[0,0,2,6],[2,6,4,0],[.8,2.2,3.2,2.2]],B:[[0,0,0,6],[0,6,3,6],[3,6,4,5.1],[4,5.1,4,4.1],[4,4.1,3,3.2],[3,3.2,0,3.2],[3,3.2,4,2.2],[4,2.2,4,.9],[4,.9,3,0],[3,0,0,0]],C:[[4,.9,3,0],[3,0,1,0],[1,0,0,1],[0,1,0,5],[0,5,1,6],[1,6,3,6],[3,6,4,5.1]]};function xd(n,e,t=.004){let i=e/6,r=e*.15;return pc(Tb[n].map(([s,o,a,c])=>{let l=Math.hypot(a-s,c-o)*i+r*.72;return new ht(l,r,t).rotateZ(Math.atan2(c-o,a-s)).translate((s+a-4)*i/2,(o+c-6)*i/2,0)}))}var Sm=`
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
  }`,Tm=`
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
  }`,Ab=`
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
  }`;function fd(n,{exterior:e=!1,iris:t=!1}={}){let i=new pt({vertexColors:!0});return(e||t)&&(i.side=dn),e&&(i.defines.EXTERIOR=""),t&&(i.defines.IRIS=""),i.onBeforeCompile=r=>{r.uniforms.mood=n.mood,r.uniforms.aperture=n.aperture,r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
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
          float cosToe = ${Math.cos($o).toFixed(6)}, sinToe = ${Math.sin($o).toFixed(6)} * hand;
          mat3 facing = mat3(cosToe, 0., sinToe, 0., 1., 0., -sinToe, 0., cosToe);
          objectNormal = facing * objectNormal;
        #endif`).replace("#include <begin_vertex>",`
        #ifdef IRIS
          vec3 transformed = facing * leafPoint + vec3(${Qn.toFixed(4)} * hand, ${vd.toFixed(6)}, 0.);
        #else
          vec3 transformed = position;
        #endif`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
        varying vec3 vFinish, vRest;
        varying vec2 vPanel;
        ${Sm}
        ${Tm}`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
        ${Ab}`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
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
        #endif`)},i}var jh=6;function Rb(n){return new _t({uniforms:n,vertexShader:`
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
      }`})}function Cb(n){return new _t({uniforms:n,transparent:!0,premultipliedAlpha:!0,depthWrite:!1,side:dn,forceSinglePass:!0,vertexShader:`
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
      ${Sm}
      ${Tm}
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
      }`})}function Ib(n){let e=[-1,0,.07,.2,.36,.52,.68,.84,.94,1,2],t=32,i=.012,r=(v,m,d)=>v.map((y,_)=>y+m[_]*d),s=v=>{let m=Math.hypot(...v)||1;return v.map(d=>d/m)},o=[0,1].map(v=>Array.from({length:97},(m,d)=>Ei(n,d/96,v)).flat());function a([v,m,d],y){let _=1/0;for(let x=3;x<y.length;x+=3){let b=v-y[x-3],E=m-y[x-2],A=d-y[x-1],S=y[x]-y[x-3],w=y[x+1]-y[x-2],M=y[x+2]-y[x-1],T=Math.min(1,Math.max(0,(b*S+E*w+A*M)/(S*S+w*w+M*M)));_=Math.min(_,(b-S*T)**2+(E-w*T)**2+(A-M*T)**2)}return Math.sqrt(_)}let c=[],l=[],h=[],f=[],p=0,u=null;for(let v=0;v<=t+1;v++){let m=Math.min(1,v/t),d=v>t,y=s(r(Ei(n,Math.min(1,m+.004),.5),Ei(n,Math.min(1,m+.004)-.008,.5),-1)),_=Ei(n,m,.34);u&&(p+=d?i:Math.hypot(...r(_,u,-1))),u=_;let x=Math.max(4e-4,Math.hypot(...r(Ei(n,m,0),Ei(n,m,1),-1)));e.forEach((b,E)=>{let A=b<0?0:b>1?1:b,S=Ei(n,m,A),w,M;if(A!==b){let R=r(S,Ei(n,m,b<0?.3:.7),-1),I=R[0]*y[0]+R[1]*y[1]+R[2]*y[2];S=r(S,s(r(R,y,-I)),i)}d&&(S=r(S,y,i)),w=a(S,o[0])*(b<0||d?-1:1),M=a(S,o[1])*(b>1||d?-1:1);let T=c.length/3;if(c.push(...S),l.push(m,A),h.push(w,M,p,n+x),v<=t&&E<e.length-1){let R=T+e.length;f.push(T,T+1,R,R,T+1,R+1)}})}let g=new et;return g.setAttribute("position",new Pe(c,3)),g.setAttribute("uv",new Pe(l,2)),g.setAttribute("form",new Pe(h,4)),g.setIndex(f),g.computeVertexNormals(),g}function Pb(n){let e=[0,.035,.063,.089,.23,.5,.78,.9,.94,.968,1,.97,.5,.03,0],t=[10113053,16763510,6042396,15193787,16773075,15456704,16771785,15652528,7816477,16170611,11828036,8344368,6636338,7753783,10113053].map(h=>new Ue(h)),i=[],r=[],s=[],o=[],a=e.length,c=24;for(let h=0;h<=c;h++){let f=h/c;e.forEach((p,u)=>{let g=Ei(n,f,p),v=i.length/3;u>10&&(g[2]-=.4*Math.sin(Math.PI*p)*(Ei(n,f,0)[1]-Ei(n,f,1)[1])),i.push(...g),r.push(f,p),s.push(...t[u].toArray()),h<c&&u<a-1&&o.push(v,v+1,v+a,v+a,v+1,v+a+1)})}let l=new et;return l.setAttribute("position",new Pe(i,3)),l.setAttribute("uv",new Pe(r,2)),l.setIndex(o),l.computeVertexNormals(),dc(l,nr(16777215,.39,.3)),l.setAttribute("color",new Pe(s,3)),l}function Lb(){let n=[];for(let e of[-1,1])gc.forEach(([t,i],r)=>{let s=r<3?3:2,o=r?.5:.7;for(let a=0;a<s;a++){let c=o+(.94-o)*a/(s-1);n.push({x:e*fc(t,c),y:fc(i,c),z:Em(r,c)-1.6,sign:e,feather:r,t:c})}});return n}var Kr=(n,e,t=0,i=0,r=0)=>n.rotateZ(qo).translate(e+t*Zs-i*Jr,Yo(e)+t*Jr+i*Zs,r);function dd(n,e,t,i=!1,r=!1){let s=(o,a,c)=>n.map(([l,h])=>{let f=a?Qn+h/Math.tan($o)+l*Jr+c:o;return[f-l*Jr,Yo(f)+l*Zs,h]});return Jh([s(e,i,.021),s(t,r,-.021)])}var Xo=(n,e,t,i=-n)=>[[i,t],[n,t],[n,e],[i,e]];function Db(n,e){let t=u=>u.rotateY(-$o).translate(Qn,vd,0);for(let[u,g,v,m,d]of[[.07,0,!1,!0,0],[0,1.29,!0,!1,1]]){let y=(_,x)=>n(_,dd(x,u,g,v,m));y(bn,Xo(.043,.008,-.046)),y(Mi,Xo(.021,-.046,-.064)),y(on,Xo(.03,.0105,.004));for(let _ of[-.0385,.0385])y(at,gd(8,(x,b)=>[_+.0078*x,.0115+.0078*b])),y(Jt,Xo(_*.56+.0022,.0135,.008,_*.56-.0022));e(dd(Xo(.0046,.015,.008),u,g,v,m),12906751,d),e(dd(Xo(.0125,.013,.008),u,g,v,m),2066120,d)}for(let u=0;u<26;u++){let g=.16+u*.044;Math.abs(g-Qn)>.075&&n(u%4?Mi:Jt,Kr(new ht(.0036,.0085,.004),g,0,.0285,.012)),Math.abs(g-Qn)>.075&&n(u%4?Mi:Jt,Kr(new ht(.0036,.0085,.004),g,0,-.0285,.012))}for(let u of[.175,.385,1.12,1.235]){n(at,Kr(jt(.026,.112,.088,.004),u,0,0,-.022));for(let g of[-.047,.047])n(Jt,Kr(new Rt(.0065,.0075,.008,10).rotateX(Math.PI/2),u,0,g,.025))}let i=(u,g,v=80)=>n(u,t($h(g,v)));i(tr,[[.384,-.094],[.398,-.086],[.402,-.076],[.402,.034],[.398,.042],[.392,.045]],56),i(at,Ys(.3855,.064,.019,-62,198,11)),i(on,[[.3685,.062],[.366,.05],[.3625,.05],[.3615,.061]]),i(Jt,Ys(.3605,.0625,.003,-20,200,4)),i(Eb,[[.358,.061],[.318,.061]]),i(Jt,Ys(.3158,.0625,.0028,-20,200,4)),i(on,[[.3135,.061],[.313,.05],[.3105,.05]]),i(at,Ys(.3042,.056,.009,10,232,7)),i(Mi,[[.2995,.052],[.2995,.017]]),i(on,[[.2995,.017],[.318,.015],[.318,-.015],[.2995,-.017]],56),i(tr,[[.2995,-.017],[.2995,-.078]],56),i(at,Ys(.3065,-.082,.0095,130,340,5),56),i(bn,[[.314,-.088],[.366,-.09]],56),i(at,Ys(.374,-.09,.0125,178,388,5),56);for(let u=0;u<16;u++){let g=Zo*(u+.5)/16,v=u%2===0;n(v?at:Mi,t(jt(.017,v?.04:.02,.112,.003).translate(.4035,0,-.021).rotateZ(g))),v&&n(Jt,t(new Rt(.0068,.0068,.005,10).rotateZ(Math.PI/2).translate(.4135,0,.012).rotateZ(g)))}let r=176*Math.PI/180;n(bn,t($h([[.414,-.038],[.442,-.038],[.448,-.031],[.448,.031],[.442,.038],[.414,.038],[.414,-.038]],48,-r/2,r)));for(let u of[-.036,.036])n(at,t($h(Ys(.445,u,.0058,-100,190,5),48,-r/2,r)));for(let u of[-1,1]){let g=(v,m,d,y)=>n(v,t(new Rt(m,m,d,28).rotateX(Math.PI/2).translate(u*.431,0,y)));g(tr,.046,.15,-.004),g(at,.049,.012,.058),g(bn,.036,.012,.072),g(Jt,.025,.014,.078),g(on,.01,.016,.0785),g(at,.04,.012,-.082)}n(bn,jt(.15,.058,.29,.006).translate(Qn,1.914,-.055)),n(at,jt(.158,.012,.296,.003).translate(Qn,1.944,-.055));let s=(u,g,v,m,d)=>n(u,jt(g,v,m,.004).translate(Qn,1.9,d));s(at,.316,.082,.034,.098),s(bn,.3,.066,.012,.112),s(on,.196,.034,.004,.1185);for(let u=-4;u<=4;u++)n(u%4?Mi:Jt,new ht(.0026,u%4?.007:.012,.003).translate(Qn+u*.0195,1.9245,.119));let o=(u,g,v,m,d,y,_,x=.003)=>n(u,Kr(jt(g,v,m,x),pd,d,y,_));o(bn,.436,.196,.094,0,0,-.034,.008),o(on,.404,.16,.006,0,0,.0165,.001);for(let u of[-.0855,.0855])o(at,.44,.021,.052,0,u,.042,.005),o(Mi,.42,.008,.03,0,u*.86,.036);for(let u of[-.2095,.2095])o(at,.021,.18,.052,u,0,.042,.005);for(let u of[-md/2,md/2])o(Mi,.0105,.15,.034,u,0,.036);for(let u of[-1,1])for(let g of[-1,1])o(Jt,.056,.012,.084,u*.196,g*.0995,.034,.003),o(Jt,.012,.052,.084,u*.2235,g*.0795,.034,.003);let a=$h([[.058,-.016],[.058,.016],[.052,.021],[.044,.016],[.044,-.016]],28);n(at,Kr(a.rotateY(Math.PI/2),1.268,0,0,.062)),n(tr,Xi([[.095,1.982],[.095,2.176],[.286,2.252],[.384,2.152]],-.07,.062,.006)),n(at,Xi([[.106,2.004],[.106,2.166],[.281,2.236],[.358,2.15]],-.004,.01,.004)),n(Kh,Xi([[.116,2.022],[.116,2.157],[.278,2.221],[.338,2.148]],.01,.002,0));let l=(u,g,v,m,d)=>n(u,jt(g,v,m,.003).rotateZ(-.34).translate(.236,2.137,d));l(at,.184,.072,.016,.016),l(on,.168,.056,.006,.0235),n(bn,Kr(jt(.044,.062,.07,.004),.5,0,.071,.012)),n(at,Kr(new Rt(.0235,.0235,.066,20).rotateX(Math.PI/2),.5,0,.095,.045));let h=[[.05,1.52,-.24],[.1,1.69,-.235],[.17,1.815,-.225],[.36,1.902,-.205],[.6,1.985,-.185],[.79,2.086,-.15],[1,2.245,-.115],[1.2,2.415,-.09],[1.36,2.535,-.075]],f=new Jn(h.map(u=>new k(...u))),p=(u,g,v,m,d)=>n(u,Jh(f.getPoints(28).map((y,_)=>{let x=f.getTangent(_/28),b=Math.hypot(x.x,x.y),E=1-.35*_/28;return[[-1,-.4],[-.4,-1],[.4,-1],[1,-.4],[1,.4],[.4,1],[-.4,1],[-1,.4]].map(([A,S])=>[y.x-x.y/b*(g*A*E+m*E),y.y+x.x/b*(g*A*E+m*E),y.z+v*S+d])})));p(bn,.04,.034,0,0),p(at,.0062,.0062,.036,.028),p(Mi,.0052,.0052,-.037,.026),n(bn,Xi([[.09,1.62],[.09,1.9],[.6,2.17],[.66,2.1],[.6,1.99],[.36,1.905],[.17,1.815]],-.165,.1,.004)),n(at,Xi([[.125,1.845],[.125,1.888],[.5,2.092],[.47,2.03]],-.064,.006,.002)),n(Kh,Xi([[.133,1.856],[.133,1.882],[.482,2.074],[.462,2.032]],-.0565,.002,0));for(let u=0;u<gc.length;u++){let g=(v,m,d,y,_,x)=>n(v,Jh(Array.from({length:4},(b,E)=>gd(14,(A,S)=>{let w=.5-.5*A*x,M=Math.max(0,1-A*A),T=Ei(u,sn(m,d+y*M,E/3),w);return[T[0],T[1],T[2]+S*_*(1-.25*E/3)]})),!0));g(at,0,.034,.03,.018,1.16),g(Mi,.03,.044,.034,.0145,1.11),g(Jt,.04,.046,.036,.0175,1.17)}}function Fb(n,e){n(tr,Xi([[0,1.225],[-.17,1.83],[-.128,2.215],[.128,2.215],[.17,1.83]],-.155,.19,.01)),n(at,Xi([[0,1.3],[-.143,1.84],[-.108,2.192],[.108,2.192],[.143,1.84]],-.176,.02,.004)),n(bn,Xi([[0,1.37],[-.121,1.85],[-.092,2.172],[.092,2.172],[.121,1.85]],-.184,.012,.003)),n(wm,mc(.104,.128).rotateY(Math.PI).translate(0,2.02,-.1885));let t=(o,a)=>{let c=new et;c.setAttribute("position",new Pe(a.flat(),3)),c.setAttribute("uv",new Pe(a.flatMap(l=>[l[0],l[1]]),2)),c.setIndex(a.length===4?[0,1,2,0,2,3]:[0,1,2]),c.computeVertexNormals(),n(o,c)},i=[0,1.206,.03],r=[0,1.822,.196];for(let o of[-1,1]){let a=[o*.142,1.845,.048],c=h=>o<0?h:h.reverse();t(at,c([i,r,a]));let l=(h,f,p,u)=>{let g=[0,1,2].map(v=>i[v]*h+r[v]*f+a[v]*p);return[g[0]+o*u*.75,g[1],g[2]+u*.65]};t(bn,c([l(.8,.14,.06,.0022),l(.1,.83,.07,.0022),l(.1,.14,.76,.0022)])),t(at,c([a,r,[0,1.845,.2],[o*.146,1.845,.06]])),t(tr,c([i,a,[o*.15,1.85,-.1],[0,1.206,-.02]]))}n(Jt,Jh([[...i,.0032],[...r,.0065]].map(([o,a,c,l])=>gd(8,(h,f)=>[o+h*l,a,c+f*l])),!0));let s=(o,a,c,l,h,f,p=.004)=>n(o,jt(a,c,l,p).translate(0,h,f));s(at,.252,.386,.11,2.031,.098,.008),s(bn,.222,.358,.01,2.031,.1535),s(at,.206,.342,.006,2.031,.1575,.002),s(on,.194,.33,.004,2.031,.1595,.001);for(let o of[-1,1])n(Kh,mc(.0615,.19).translate(o*.0625,1.968,.1625)),n(at,jt(.006,.2,.01,.002).translate(o*.0285,1.966,.163)),n(at,jt(.011,.131,.024,.003).translate(o*.0565,2.133,.17)),n(Kh,mc(.03,.118).translate(o*.0785,2.133,.1625)),n(at,jt(.118,.01,.024,.003).translate(0,2.133+o*.0635,.17));e(new ht(.196,.006,.003).rotateZ(Math.PI/2).translate(0,1.966,.164),12906751,4),e(new ht(.196,.016,.003).rotateZ(Math.PI/2).translate(0,1.966,.163),2066120,4),n(at,Xi([[-.128,2.216],[-.07,2.238],[-.03,2.243],[0,2.292],[.03,2.243],[.07,2.238],[.128,2.216]],-.03,.125,.006)),n(Jt,new Is(.017).scale(1,1.35,1).translate(0,2.304,.034))}function Ub(n,e){let t=(s,o,a,c)=>n(s,new Rt(o,o,a,72).translate(0,c,0)),i=(s,o,a,c)=>n(s,new jn(o,a,5,o>.5?72:36).rotateX(Math.PI/2).translate(0,c,0)),r=(s,o,a,c)=>e(new jn(o,a,4,o>.5?72:36).rotateX(Math.PI/2).translate(0,c,0),s,5);t(on,1.6,.085,.0425),t(at,1.571,.025,.095),t(bn,1.54,.188,.201),t(at,1.552,.035,.311),t(tr,1.523,.045,.35),t(on,1.42,.045,.369),t(bn,1.025,.016,.397);for(let[s,o,a,c]of[[1.539,.012,.26,on],[1.493,.011,.373,Jt],[1.387,.008,.392,at],[.97,.009,.406,at],[.26,.012,.406,at],[1.538,.014,.28,Mi],[1.52,.009,.365,Jt]])i(c,s,o,a);for(let[s,o,a,c]of[[16759637,1.581,.009,.083],[3114680,1.05,.01,.393],[7331071,.72,.014,.406],[3114680,.66,.006,.406],[7331071,.974,.006,.417],[3114680,.484,.005,.419],[7331071,.144,.01,.45]])r(s,o,a,c);for(let s=0;s<64;s++){let o=Zo*s/64,a=Math.sin(o),c=Math.cos(o);n(s%4?tr:at,new ht(.018,.008,s%4?.05:.175).rotateY(o).translate(a*1.245,.393,c*1.245)),!(s%4)&&(n(on,new ht(.29,.122,.035).rotateY(o).translate(a*1.54,.184,c*1.54)),e(new ht(.21,.028,.015).rotateY(o).translate(a*1.56,.183,c*1.56),16759637,5))}t(tr,.21,.044,.426),e(new Rt(.007,.025,.185,12).translate(0,.539,0),7331071,5),e(new Rt(.0022,.005,.575,8).translate(0,.915,0),4169678,5)}function Nb(){let n=[0,0,.035,.045,.34,.62,.88,1.01,1.36],e=[.35,1.2,1.05,1.35,1.15,.85,.38,.06,.04],t=13,i=[],r=[],s=[],o=[],a=[],c=[],l=new Ue,h=new Ue(7041152),f=new Ue(15775074);for(let u of[-1,1])for(let g=0;g<8;g++)for(let v=0;v<=t;v++)n.forEach((m,d)=>{let y=i.length/3,_=sn(.31,.336,v/t),x=(g+Math.min(m,1))*Zo/8;if(i.push(u*(Qn+_*Math.cos(x)*Math.cos($o)),vd+_*Math.sin(x),_*Math.cos(x)*Math.sin($o)),r.push(g,m,Math.pow(v/t,.8),d?0:.0042),l.copy(d<3?f:h).multiplyScalar(e[d]).toArray(s,y*3),o.push(.93,d<3?.2:.37,gb),a.push(v/t*.3,m*.11),v<t&&d<n.length-1){let b=y+n.length;c.push(y,b,y+1,b,b+1,y+1)}});let p=new et;return p.setAttribute("position",new Pe(i,3)),p.setAttribute("normal",new Pe(i.map((u,g)=>g%3===2?1:0),3)),p.setAttribute("uv",new Pe(a,2)),p.setAttribute("color",new Pe(s,3)),p.setAttribute("finish",new Pe(o,3)),p.setAttribute("blade",new Pe(r,4)),p.setIndex(c),p}function Bb(n){let e={report:[[hd,new As(.0345,.078,7,22).rotateZ(Math.PI/2)],...[-.034,.034].map(o=>[at,new Rt(.0362,.0362,.0085,24,1,!0).rotateZ(Math.PI/2).translate(o,0,0)]),...[-.0725,.0725].map(o=>[at,new vn(.0125,10,6).scale(.5,1,1).translate(o,0,0)]),[bn,jt(.112,.052,.02,.004).translate(0,0,-.044)],...[-.034,.034].flatMap(o=>[-.029,.029].map(a=>[at,jt(.013,.012,.046,.003).translate(o,a,-.03)]))],latch:[[Jt,Sb(Xi([[-.026,-.014],[-.02,.02],[.03,.027],[.12,.027],[.18,.01],[.197,-.04],[.188,-.108],[.176,-.056],[.16,-.013],[.11,-.002],[.024,-.017]],-.009,.018,.0035),.085,-.02,7)],[Jt,new Rt(.015,.015,.034,18).rotateX(Math.PI/2)],[on,new Rt(.0055,.0055,.037,12).rotateX(Math.PI/2)]],bead:[[Jt,jt(.046,.044,.02,.005)],[on,new ht(.004,.03,.003).translate(0,0,.0095)]],lid:[[at,jt(.1195,.146,.009,.003).translate(0,-.073,0)],[wm,mc(.104,.128).translate(0,-.073,.0049)],[bn,mc(.104,.128).rotateY(Math.PI).translate(0,-.073,-.0049)],[Jt,new Rt(.0052,.0052,.112,10).rotateZ(Math.PI/2)]],tray:[[tr,jt(.06,.03,.15,.003).translate(0,0,-.08)],[at,jt(.152,.062,.014,.003)],[on,jt(.138,.048,.005,.001).translate(0,0,.0065)]],bar:[[at,jt(.108,.015,.014,.004).translate(.05,0,0)],[Jt,new Rt(.01,.01,.02,14).rotateX(Math.PI/2)]]};for(let o of"ABC")e["tag"+o]=[[at,new Rt(.0275,.0275,.007,24).rotateX(Math.PI/2)],[hd,new Oi(.0235,24).translate(0,0,.0037)],[on,xd(o,.029,.003).translate(0,0,.0045)]];for(let o of"AB")e["stamp"+o]=[[Jt,jt(.102,.126,.01,.003)],[hd,jt(.09,.114,.006,.002).translate(0,0,.0045)],[on,xd(o,.07,.004).translate(0,0,.0085)]];let t=Object.entries(e).map(([o,a])=>[o,pc(a.map(([c,l])=>dc(l,c)))]),i=o=>t.reduce((a,[,c])=>a+o(c),0),r=new ka(64,i(o=>o.attributes.position.count),i(o=>o.index.count),n);r.perObjectFrustumCulled=!1,r.sortObjects=!1;let s={};for(let[o,a]of t)s[o]=r.addGeometry(a),a.dispose();return r.boundingSphere=new Zn(new k(0,2.2,0),2.2),r.geometry.addEventListener("dispose",function o(){r.geometry.removeEventListener("dispose",o),r.dispose()}),{batch:r,make:o=>r.addInstance(s[o])}}function Qh(n,{exterior:e=!1}={}){let t=new ft;t.name="Simurgh \u2022 twin receivers",t.position.z=-1.6,n.add(t);let i=Array.from({length:jh},()=>new _e(1,0)),r=Array.from({length:jh},()=>new k),s={mood:{value:new k(.5,0,0)},aperture:{value:new _e(.306,.306)},breath:{value:new _e},level:{value:i},runner:{value:r}},o=[],a=[],c=O=>(J,Y)=>O.push(dc(Y,J)),l=O=>(J,Y,he)=>{let fe=J.index?J:dc(J,on),K=fe.attributes.position.count,$=new Ue(Y),me=new Float32Array(K*3);for(let be=0;be<me.length;be+=3)$.toArray(me,be);fe.setAttribute("color",new it(me,3)),fe.setAttribute("channel",new Pe(new Float32Array(K).fill(he),1)),fe.deleteAttribute("finish"),fe.deleteAttribute("normal"),O.push(fe)},h=[],f=[];if(Db(c(h),l(f)),e)for(let O=0;O<gc.length;O++)h.push(Pb(O));for(let O of h)o.push(ud(O),O);for(let O of f){let J=ud(O);J.attributes.channel.array.fill(O.attributes.channel.getX(0)+2),a.push(J,O)}Fb(c(o),l(a)),e||Ub(c(o),l(a));for(let O of[-Qn,Qn])for(let[J,Y]of[["A",-1],["B",1]])o.push(dc(xd(J,.034).translate(O+Y*.126,1.9,.119),Mb));let p=o.filter(O=>wb(O)>.035),u=o.filter(O=>!p.includes(O)),g=p.reduce((O,J)=>O+J.index.count,0),v=new Ge(pc([...p,...u]),fd(s,{exterior:e})),m=O=>v.geometry.setDrawRange(0,O);if(v.onBeforeShadow=()=>m(g),v.onAfterShadow=()=>m(1/0),v.onBeforeRender=(O,J,Y)=>m(Y.parent||e?1/0:g),v.onAfterRender=()=>m(1/0),t.add(v),t.add(new Ge(pc(a),Rb(s))),e)return{update(){},perches:[],settled:()=>!0,lens:null};let d=[];for(let O=gc.length-1;O>=0;O--){let J=Ib(O);d.push(ud(J),J)}let y=new Ge(pc(d),Cb(s)),_=new Ge(Nb(),fd(s,{iris:!0}));t.add(_,y);let{batch:x,make:b}=Bb(fd(s));t.add(x);let E=[-1,1,0].map(O=>({sign:O,motion:_m(),reports:[...O?"ABC":"AB"].map(J=>[b("report"),b("tag"+J)]),latch:b("latch"),stamps:["A","B"].map(J=>b("stamp"+J)),lids:O?[0,1,2].map(()=>b("lid")):[b("lid")],bead:O?b("bead"):null,bar:O?null:b("bar"),tray:O?null:b("tray")})),A=new ke,S=new k,w=new k,M=new Kt,T=new hn;function R(O,J,Y,he,fe=0,K=0,$=1){x.setVisibleAt(O,$>.002),!($<=.002)&&(M.setFromEuler(T.set(K,0,fe,"ZYX")),x.setMatrixAt(O,A.compose(S.set(J,Y,he),M,w.setScalar($))))}function I({sign:O,reports:J,latch:Y,stamps:he,lids:fe,bead:K},$){let me=O*qo,be=O<0?0:1,Me=(ee,q,re,se,ae,ye=0,Se=0,F=1)=>R(ee,O*(q+re*Zs-se*Jr),Yo(q)+re*Jr+se*Zs,ae,me+O*ye,Se,F);s.aperture.value.setComponent(be,sn(0,.306,$[Je.gate]));let Ie=1.62*(1-$[Je.latch]),Xe=O<0?Math.PI:0;T.set(0,Xe,0),x.setMatrixAt(Y,A.compose(S.set(O*(.5-.095*Jr),Yo(.5)+.095*Zs,.075),M.setFromEuler(T.set(0,Xe,qo+Ie,"YXZ")),w.setScalar(1))),R(K,O*Qn+$[Je.counter]*.076,1.9,sn(.106,.124,$[Je.shown]));for(let ee=0;ee<3;ee++){let q=O*(ee-1)*md,re=$[Je.lids+ee];if(Me(fe[ee],pd,q,.0725,.066,0,-2.55*re),ee>1)continue;let se=$[Je.stamps+ee],ae=1-se;Me(he[ee],pd,q,.17*ae,.03+.13*ae,0,-.7*ae,Wi(se,0,.35))}let U=r[be?0:2];U.y=0;for(let ee=0;ee<3;ee++){let q=$[Je.travel+ee],re=$[Je.clear+ee],se=q<1?sn(.13,bm,q):q<2?sn(bm,Mm,q-1):sn(Mm,1.35,q-2),ae=Wi(q,.02,.22)*(1-Wi(q,2.5,2.95)),ye=Wi(re,0,.45),Se=Wi(re,.3,1),F=O*sn(se-.05*Jr*ye,.236,Se),C=sn(Yo(se)+.06*ye,2.137,Se),z=.075+.075*ye*(1-Se)+.012*Se;R(J[ee][0],F,C,z,O*sn(qo,-.34,Se),0,ae),R(J[ee][1],F,C,z+.0355,0,0,ae),ae>.1&&!re&&(U.x=se/Zs,U.y=ae)}let W=sn(.1,1,$[Je.glow]),Z=be?0:2;i[Z].set(W,$[Je.dash]),i[Z+1].set(W*sn(.03,1,Wi($[Je.gate],.05,.9)),$[Je.dash]),r[Z+1].copy(U)}function P({reports:O,latch:J,stamps:Y,lids:he,bar:fe,tray:K},$,me){R(K,.163,1.768,.1,.57,0,me),R(he[0],0,2.133+.0635,.186,0,-2.6*Math.max($[Je.lids],$[Je.lids+1]),.86);let Me=.74*(1-$[Je.latch]);R(J,-.078,1.846,.198,Math.PI/2+Me,0,.82*me),R(fe,.054,2.026,.176,sn(Math.PI,Math.PI/2,$[Je.gate]),0,me);for(let Ie=0;Ie<2;Ie++){let Xe=$[Je.stamps+Ie],U=1-Xe;R(Y[Ie],0,2.133+.15*U,.17+.11*U,0,-.7*U,.86*Wi(Xe,0,.35));let W=$[Je.travel+Ie],Z=$[Je.clear+Ie],ee=W<1?sn(1.85,1.922,W):W<2?sn(1.922,2.045,W-1):sn(2.045,2.13,W-2),q=.82*Wi(W,.1,.8)*(1-Wi(W,2.4,2.9)),re=Wi(Z,0,.45),se=Wi(Z,.3,1),ae=.163*se,ye=.205+.06*re*(1-se)-.058*se;R(O[Ie][0],ae,sn(ee,1.768,se),ye,Math.PI/2-1*se,0,q),R(O[Ie][1],ae,sn(ee,1.768,se),ye+.0355*.82,0,0,q)}i[4].set(me*$[Je.glow]*.95+.05,$[Je.dash])}let D,B,V;function L(O,J,Y,he,fe=!1){let K=D===void 0?0:Math.max(0,O-D);if(D=O,J!==B||Y!==V){B=J,V=Y;let{wings:$,spine:me}=ym(J.scene,J,Y);E[0].host=$[0],E[1].host=$[1],E[2].host=me}for(let $ of E){let me=$.motion.aim($.host,fe),be=$.motion.advance(K);!me&&!be||($.sign?I($,$.motion.values):P($,$.motion.values,$.host.mode==="idle"?0:1))}he&&s.mood.value.set(he.dawn,he.alert,he.homing),s.breath.value.set(fe?0:O,fe?0:.0035)}L(0,{scene:"deck"});let G={eye:[0,2.36,2.7],look:[0,2.36,-1.6],fov:19.5,span:3.5},N=()=>E.every(O=>O.motion.settled());return{update:L,perches:Lb(),settled:N,lens:G}}var Ko=[-1,1],jr=(n,e=.54,t=.33)=>new pt({color:n,metalness:e,roughness:t}),yd=(n,e)=>new fn({color:new Ue(n).multiplyScalar(e)});function Ob(n){let e=new Map;function t(o,a,c=0,l=0,h=0,f=0){f&&a.rotateZ(f),a.translate(c,l,h),e.has(o)||e.set(o,[]),e.get(o).push(a)}function i(){for(let[o,a]of e){let c=new et,l=a.reduce((d,y)=>d+y.attributes.position.count,0),h=a.reduce((d,y)=>d+(y.index?.count??y.attributes.position.count),0),f=l>65535?new Uint32Array(h):new Uint16Array(h),p=new Float32Array(l*3),u=new Float32Array(l*3),g=new Float32Array(l*2),v=0,m=0;for(let d of a){p.set(d.attributes.position.array,3*v),u.set(d.attributes.normal.array,3*v),g.set(d.attributes.uv.array,2*v);let y=d.index?.count??d.attributes.position.count;for(let _=0;_<y;_++)f[m++]=v+(d.index?d.index.array[_]:_);v+=d.attributes.position.count,d.dispose()}c.setIndex(new it(f,1)),c.setAttribute("position",new it(p,3)),c.setAttribute("normal",new it(u,3)),c.setAttribute("uv",new it(g,2)),n.add(new Ge(c,o))}e.clear()}function r(o,a,c,l,...h){t(o,new ht(a,c,l),...h)}function s(o,a,c,l,h){t(o,new xn(a,{depth:l,bevelEnabled:h>0,bevelSize:h,bevelThickness:h,bevelSegments:1,curveSegments:5}),0,0,c-l)}return{add:t,box:r,relief:s,finish:i}}function Hb(){let e=new Uint8Array(65536),t=673;function i(){return t=1664525*t+1013904223>>>0,t/4294967296-.5}for(let o=0;o<128;o++){let a=41*i();for(let c=0;c<128;c++){let l=(o*128+c)*4;e[l]=127+48*i()+a,e[l+1]=182+a+37*i()+21*Math.sin((c+3*o)*Math.PI/32),e[l+3]=255}}let r=new Zt(e,128,128);r.magFilter=St,r.minFilter=Dt,r.wrapS=r.wrapT=$t,r.generateMipmaps=!0,r.needsUpdate=!0;let s=jr(3424597,.48,.5);return s.bumpMap=s.roughnessMap=r,s.bumpScale=.018,s}function eu(n,e){let t=new vt;function i([r,s,o,a,c,l],h){let f=h?1:-1;h?t.lineTo(f*r,-3.06):t.moveTo(f*r,-3.06),t.lineTo(f*s,-.28),t.quadraticCurveTo(f*o,.59,f*a,1.05),t.lineTo(f*c,l-.16),t.quadraticCurveTo(f*(c-.28),l,f*(c-.65),l),t.lineTo(-f*(c-.65),l),t.quadraticCurveTo(-f*(c-.28),l,-f*c,l-.16),t.lineTo(-f*a,1.05),t.quadraticCurveTo(-f*o,.59,-f*s,-.28),t.lineTo(-f*r,-3.06)}return i(n,!1),i(e,!0),t.closePath(),t}function kb(n){let e=new vt,t=r=>Array.from({length:16},(s,o)=>{let a=(o+1)*Math.PI/8,c=o%2?r*.76537:r;return new _e(Math.cos(a)*c,Math.sin(a)*c)});e.setFromPoints(t(n)),e.closePath();let i=new Dn(t(n*.84).reverse());return i.closePath(),e.holes.push(i),e}function Am(n){let e=new ft;e.name="Simurgh \u2022 inbound berth",n.add(e);let{add:t,box:i,relief:r,finish:s}=Ob(e),o=jr(330774,.28,.64),a=jr(1516340),c=jr(2372426,.49,.39),l=Hb(),h=jr(730712,.42,.25),f=jr(14722140,.68,.25),p=jr(9589549,.61),u=jr(15128506,.28),g=yd(16756048,4.7),v=yd(16750142,1.55),m=yd(7333631,1.65),d=T=>new vt(T.map(([R,I])=>new _e(R,I))),y=T=>[8+T,8+T,8+T,7.28+T,2.4+T*.32,4+T],_=T=>[10.94+T,10.16+T,9.93+T,9.45+T,6.6+T,5.11+T],x=(T,R,I,P,D,B,V)=>r(T,eu(R(I),R(P)),D,B,V),b=new ft;b.name="Simurgh \u2022 exterior twin receivers",b.scale.set(15.8,12.9,15.8),b.position.set(0,-19.35,3.28),e.add(b),Qh(b,{exterior:!0}),r(a,eu(y(.75),_(.2)),-.85,21.3,.07),r(l,eu(y(.21),_(.04)),.05,.98,.055),r(a,eu(y(.37),_(-.28)),.13,.12,.034),x(p,_,-.17,-.052,.147,.095,.017),x(f,y,.2,.32,.157,.2,.019),x(o,y,.01,.18,.11,1.05,.01),x(v,y,.055,.094,.133,.055,.007);for(let T=0;T<5;T++){let R=-1.46-3.34*T;x(c,y,.03,.85,R,.48,.044),x(p,y,.01,.27,R+.056,.5,.018),x(g,y,.068,.151,R+.082,.19,.01),x(f,y,.6,.66,R+.049,.08,.009);for(let I of Ko)i(a,.98,.52,.89,I*8.31,-2.74,R-.28),i(l,.67,.18,.91,I*8.23,-2.42,R-.28),i(g,.28,.064,.08,I*8.23,-2.7,R+.19)}for(let T of[.21,-4.62,-11.3]){i(h,4.13,.85,.21,0,4.49,T);for(let R of[4.076,4.897])i(f,4.2,.053,.09,0,R,T+.12);for(let R=-2;R<=2;R++){let I=R===0?.67:.46,P=new xn(kb(I),{depth:.068,bevelThickness:.012,bevelSize:.012,bevelSegments:1});t(f,P,R*.799,4.49,T+.13),i(R?l:v,.185,.185,.056,R*.799,4.49,T+.12,Math.PI/4)}}i(o,31,1.65,26.8,0,-3.98,-11.9),i(c,24.7,.51,27.8,0,-3.34,-11.7),i(f,24.76,.074,.12,0,-3.32,2.24),i(c,22.8,1.38,15.25,0,5.64,-14.7);for(let T of Ko){let R=(P,D,B,V,L)=>r(P,d(D.map(([G,N])=>[T*G,N])),B,V,L),I=(P,D,B,V,L,G,N,O=0)=>i(P,D,B,V,L*T,G,N,O*T);R(a,[[8.95,-3.75],[19,-3.75],[18.7,-.27],[16.84,2.61],[7.8,2.61]],-.97,21,.095),R(c,[[6.9,2.4],[15,2.4],[13.38,5.88],[6.16,6.16]],-3.2,17,.083),R(o,[[15,-3.76],[33.1,-3.01],[36,-1.51],[33,.07],[21,1.52],[15.2,1.52]],-4,17.8,.12),R(c,[[16.9,-.82],[37.65,-1.68],[37.65,-1.06],[17,.81]],-3.78,17.11,.105),R(a,[[17.15,.48],[32,-.75],[30,.28],[17.15,1.59]],-5.35,13.6,.06),I(c,9.7,.53,23.1,14.05,-3.18,-10.67),I(f,9.85,.072,.11,14.05,-3.04,.95),I(p,20.2,.089,.17,27.01,-1.25,-3.58,-.043),I(l,7.9,.43,.49,12.81,2.33,-.79),I(o,6.7,.61,.23,13.25,1.31,-.86),I(f,6.73,.042,.09,13.25,1.04,-.72);for(let P=0;P<18;P++){let D=10.35+.34*P;I(P%4===0?v:g,.262,.173,.09,D,1.31,-.73),P%3===0&&I(l,.113,3.82,.22,D,-1.07,-.83),P%5!==0&&I(P%3?v:g,.166,.2,.08,D+.17,-2.45,-.76)}for(let P=0;P<40;P++){let D=18.4+.46*P,B=.41-.093*(D-18.4);P%9!==0&&I(P%5?v:g,.35,.108,.09,D,B,-3.62,-.093)}for(let P=0;P<8;P++){I(l,.37,2.36-.155*P,.54,19.25+P*2.11,-2.02,-4,-.21),I(a,.24,3.15,.36,7.43+P*.84,4.04,-3.04,.22);for(let D=0;D<2;D++)I((P+D)%3?g:v,.246,.168,.13,7.73+P*.84-D*.16,3.15+D*.78,-2.96)}R(l,[[8.69,-3],[11.69,-3],[11.37,-2.3],[8.87,-2.3]],.61,2,.044),I(p,2.45,.08,.31,10.11,-2.33,.57);for(let P of[9.62,10.15,10.68])I(g,.197,.126,.048,P,-2.66,.68);for(let P=0;P<5;P++){let D=9.99-.226*P,B=-1.95+.617*P;t(f,new Rt(.078,.084,.09,8).rotateX(Math.PI/2),T*D,B,.191),I(o,.088,.019,.027,D,B,.245,.57)}}i(o,19.6,8,.41,0,.5,-16.205);for(let T=-15;T<=15;T++){let R=.53*T;i(a,.45,7.1,.091,R,.52,-15.91),T%4===0&&i(p,.043,7.1,.057,R,.52,-15.83)}for(let[T,R,I,P]of[[o,3.21,.14,-2.93],[f,3.12,.058,-2.838],[c,3.03,.21,-2.72],[v,2.95,.038,-2.61],[h,2.89,.1,-2.55],[m,2.06,.03,-2.492],[a,1.97,.07,-2.45]])t(T,new Rt(R,R,I,64),0,P,-12.4);for(let T of Ko){i(l,.255,.81,.6,T*.92,-2.11,-12.39,T*.21);for(let R=0;R<2;R++){let I=-1.025-R*.32,P=T*(2.83-R*.17),D=new vt;D.moveTo(0,-1.98),D.bezierCurveTo(.24*T,I+.26,1.87*T,I-.98,P,I),D.bezierCurveTo(2.07*T,I-.99,.45*T,-1.47,0,-1.98),D.closePath(),r(f,D,-11.96-R*.26,.94,.051),r(u,D,-11.9-R*.26,.075,.015)}i(m,.69,.046,.12,T*.97,-1.805,-11.96)}t(h,new vn(1,24,12).scale(.53,.36,.83),0,-1.38,-12.24),r(f,d([[0,-2.1],[-.45,-1.28],[0,-1.47],[.45,-1.28]]),-11.39,.84,.036),r(h,d([[0,-2],[-.32,-1.39],[0,-1.51],[.32,-1.39]]),-11.325,.09,.024),i(o,16,.56,54,0,-3.36,11);for(let T=0;T<27;T++){let R=-15+T*2;for(let I=0;I<8;I++)i(l,1.983,.085,1.981,I*2-7,-3.0425,R);for(let I of Ko){let P=I*7.69;i(a,.61,.181,1.983,P,-2.936,R),i(f,.09,.033,1.974,I*7.45,-2.842,R),i(v,.113,.071,.344,P,-2.829,R),R<0&&(i(c,.85,.47,1.99,P,-2.71,R),i(g,.132,.084,.436,I*7.259,-2.68,R))}}for(let T of Ko){for(let R of[4.08,4.79,6.86])i(p,.046,.02,38,T*R,-2.992,19);i(o,.62,.022,38,T*4.435,-2.991,19),i(f,.129,.045,9.45,T*.56,-2.993,-4.725),i(v,.052,.021,9.45,T*.56,-2.963,-4.725);for(let R=0;R<6;R++)i(c,.57,.26,6.31,T*6.64,-3.58,3.16+6.33*R),i(l,15.9,.17,.21,0,-3.46,2.95+6.32*R+T*.54)}let E=24,A=new yr(new ht(.424,.074,.781),g,E*2);A.name="Paired approach lights";let S=new ke;for(let T=0;T<E;T++){let R=(T+.5)*38/E;for(let I of Ko){let P=I*4.435;i(p,.546,.052,.912,P,-2.963,R),A.setMatrixAt(T*2+(I>0?1:0),S.makeTranslation(P,-2.929,R))}}s(),e.add(A);let w=new Ue;function M(T){for(let R=0;R<E;R++){let I=(R/E+T*.56)%1,P=.76+1.65*Math.exp(-260*(I-.5)**2);w.setScalar(P),A.setColorAt(R*2,w),A.setColorAt(R*2+1,w)}A.instanceColor.needsUpdate=!0}return M(0),A.instanceColor.setUsage(Os),{update:M}}var tu=class extends Ni{constructor(){super();let e=new ht;e.deleteAttribute("uv");let t=new pt({side:yn}),i=new pt,r=new Ji(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let s=new Ge(e,t);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);let o=new yr(e,i,6),a=new un;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let c=new Ge(e,Jo(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);let l=new Ge(e,Jo(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);let h=new Ge(e,Jo(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let f=new Ge(e,Jo(43));f.position.set(-.462,8.89,14.52),f.scale.set(4.38,5.441,.088),this.add(f);let p=new Ge(e,Jo(20));p.position.set(3.235,11.486,-12.541),p.scale.set(2.5,2,.1),this.add(p);let u=new Ge(e,Jo(100));u.position.set(0,20,0),u.scale.set(1,.1,1),this.add(u)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Jo(n){return new Ja({color:0,emissive:16777215,emissiveIntensity:n})}var jo=class n extends Ge{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new Yt;let i=this,r=t.color!==void 0?new Ue(t.color):new Ue(8355711),s=t.textureWidth||512,o=t.textureHeight||512,a=t.clipBias||0,c=t.shader||n.ReflectorShader,l=t.multisample!==void 0?t.multisample:4,h=new yi,f=new k,p=new k,u=new k,g=new ke,v=new k(0,0,-1),m=new ct,d=new k,y=new k,_=new ct,x=new ke,b=this.camera,E=new tn(s,o,{samples:l,type:Qi}),A=new _t({name:c.name!==void 0?c.name:"unspecified",uniforms:Uh.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});A.uniforms.tDiffuse.value=E.texture,A.uniforms.color.value=r,A.uniforms.textureMatrix.value=x,this.material=A,this.onBeforeRender=function(S,w,M){if(p.setFromMatrixPosition(i.matrixWorld),u.setFromMatrixPosition(M.matrixWorld),g.extractRotation(i.matrixWorld),f.set(0,0,1),f.applyMatrix4(g),d.subVectors(p,u),d.dot(f)>0===!0&&this.forceUpdate===!1)return;d.reflect(f).negate(),d.add(p),g.extractRotation(M.matrixWorld),v.set(0,0,-1),v.applyMatrix4(g),v.add(u),y.subVectors(p,v),y.reflect(f).negate(),y.add(p),b.position.copy(d),b.up.set(0,1,0),b.up.applyMatrix4(g),b.up.reflect(f),b.lookAt(y),b.far=M.far,b.updateMatrixWorld(),b.projectionMatrix.copy(M.projectionMatrix),x.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),x.multiply(b.projectionMatrix),x.multiply(b.matrixWorldInverse),x.multiply(i.matrixWorld),h.setFromNormalAndCoplanarPoint(f,p),h.applyMatrix4(b.matrixWorldInverse),m.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let R=b.projectionMatrix;_.x=(Math.sign(m.x)+R.elements[8])/R.elements[0],_.y=(Math.sign(m.y)+R.elements[9])/R.elements[5],_.z=-1,_.w=(1+R.elements[10])/R.elements[14],m.multiplyScalar(2/m.dot(_)),R.elements[2]=m.x,R.elements[6]=m.y,R.elements[10]=m.z+1-a,R.elements[14]=m.w,i.visible=!1;let I=S.getRenderTarget(),P=S.xr.enabled,D=S.shadowMap.autoUpdate;S.xr.enabled=!1,S.shadowMap.autoUpdate=!1,S.setRenderTarget(E),S.state.buffers.depth.setMask(!0),S.autoClear===!1&&S.clear(),S.render(w,b),S.xr.enabled=P,S.shadowMap.autoUpdate=D,S.setRenderTarget(I);let B=M.viewport;B!==void 0&&S.state.viewport(B),i.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return E},this.dispose=function(){E.dispose(),i.material.dispose()}}};jo.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};function zb(n){let e=new jo(new bt(16,22),{textureWidth:512,textureHeight:288,multisample:0,clipBias:.0025,shader:{...jo.ReflectorShader,fragmentShader:`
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
        }`}});return e.rotation.x=-Math.PI/2,e.position.set(0,5e-4,3),e.material.depthWrite=!1,e.material.transparent=!0,e.material.blending=Us,e.renderOrder=-10,n.add(e),e}var Rm=`
  varying vec2 st;
  void main() {
    st = uv;
    gl_Position = vec4(position.xy, 0., 1.);
  }
`;function Cm(n,e){if(!n.extensions.has("EXT_color_buffer_float"))return null;let t=zb(e),i=(m=!1)=>new tn(1,1,{type:Qi,depthBuffer:m,samples:m?2:0}),r=i(!0),s=i(),o=i(),a=new Ds(-1,1,1,-1,0,1),c=new _e,l=new _t({vertexShader:Rm,depthTest:!1,depthWrite:!1,uniforms:{src:{value:null},stepSize:{value:new _e},extract:{value:!1}},fragmentShader:`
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
      }`}),h=new _t({vertexShader:Rm,depthTest:!1,depthWrite:!1,uniforms:{source:{value:r.texture},haze:{value:s.texture}},fragmentShader:`
      varying vec2 st;
      uniform sampler2D source, haze;
      void main() {
        vec2 d = st - .5;
        float aperture = 1. - .56 * dot(d, d);
        vec3 lit = texture2D(source, st).rgb + .35 * texture2D(haze, st).rgb;
        gl_FragColor = vec4(lit * aperture, 1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),f=new Ge(new bt(2,2),l);f.frustumCulled=!1;function p(){n.getDrawingBufferSize(c),r.setSize(c.x,c.y);let m=Math.max(1,Math.ceil(c.x/4)),d=Math.max(1,Math.ceil(c.y/4));s.setSize(m,d),o.setSize(m,d),t.getRenderTarget().setSize(Math.min(m*2,860),Math.min(d*2,640))}function u(m,d,y,_,x){l.uniforms.src.value=m.texture,l.uniforms.stepSize.value.set(y/d.width,_/d.height),l.uniforms.extract.value=x,n.setRenderTarget(d),n.render(f,a)}function g(m,d){if(t.visible=!d,d)return n.render(e,m);n.setRenderTarget(r),n.render(e,m),f.material=l,u(r,s,.35,.35,!0),u(s,o,1.1,0,!1),u(o,s,0,1.1,!1),f.material=h,n.setRenderTarget(null),n.render(f,a)}function v(){t.removeFromParent(),t.dispose();for(let m of[t.geometry,r,s,o,f.geometry,l,h])m.dispose()}return p(),{draw:g,resize:p,dispose:v}}var xc=new k;function wi(n,e,t,i,r,s){let o=2*Math.PI*r/4,a=Math.max(s-2*r,0),c=Math.PI/4;xc.copy(e),xc[i]=0,xc.normalize();let l=.5*o/(o+a),h=1-xc.angleTo(n)/c;return Math.sign(xc[t])===1?h*l:a/(o+a)+l+l*(1-h)}var Qr=class n extends ht{constructor(e=1,t=1,i=1,r=2,s=.1){let o=r*2+1;if(s=Math.min(e/2,t/2,i/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:r,radius:s},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new k,l=new k,h=new k(e,t,i).divideScalar(2).subScalar(s),f=this.attributes.position.array,p=this.attributes.normal.array,u=this.attributes.uv.array,g=f.length/6,v=new k,m=.5/o;for(let d=0,y=0;d<f.length;d+=3,y+=2)switch(c.fromArray(f,d),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),f[d+0]=h.x*Math.sign(c.x)+l.x*s,f[d+1]=h.y*Math.sign(c.y)+l.y*s,f[d+2]=h.z*Math.sign(c.z)+l.z*s,p[d+0]=l.x,p[d+1]=l.y,p[d+2]=l.z,Math.floor(d/g)){case 0:v.set(1,0,0),u[y+0]=wi(v,l,"z","y",s,i),u[y+1]=1-wi(v,l,"y","z",s,t);break;case 1:v.set(-1,0,0),u[y+0]=1-wi(v,l,"z","y",s,i),u[y+1]=1-wi(v,l,"y","z",s,t);break;case 2:v.set(0,1,0),u[y+0]=1-wi(v,l,"x","z",s,e),u[y+1]=wi(v,l,"z","x",s,i);break;case 3:v.set(0,-1,0),u[y+0]=1-wi(v,l,"x","z",s,e),u[y+1]=1-wi(v,l,"z","x",s,i);break;case 4:v.set(0,0,1),u[y+0]=1-wi(v,l,"x","y",s,e),u[y+1]=1-wi(v,l,"y","x",s,t);break;case 5:v.set(0,0,-1),u[y+0]=wi(v,l,"x","y",s,e),u[y+1]=1-wi(v,l,"y","x",s,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}};var Tr=2*Math.PI,{sin:Mn,cos:Si}=Math,{smoothstep:kn,lerp:ns}=tt,bd=5985624,Fm=4275524,Um=15127476,Im=1191004,Md=15772492,Vb=16766874;function Gb(){let e=new Uint8Array(65536),t=1949;function i(){return t=Math.imul(1664525,t)+1013904223>>>0,t/4294967296}let r=Array.from({length:256},()=>[i(),i()]),s=Array.from({length:64},i);for(let a=0;a<128;a++)for(let c=0;c<128;c++){let l=c/8,h=a/8,f=9,p=9;for(let A=Math.floor(l)-1;A<=Math.floor(l)+1;A++)for(let S=Math.floor(h)-1;S<=Math.floor(h)+1;S++){let[w,M]=r[(A&15)+(S&15)*16],T=(l-A-w)**2+(h-S-M)**2;T<f?(p=f,f=T):T<p&&(p=T)}let u=.12+.72*kn(p-f,0,.26)+.16*i(),g=.5+.24*Si(Tr*(c+a)/8)+.18*Mn(Tr*(c-a)/4)+.08*i(),v=c/16,m=a/16,d=Math.floor(v),y=Math.floor(m),_=kn(v-d,0,1),x=kn(m-y,0,1),b=(A,S)=>s[(A&7)+(S&7)*8],E=ns(ns(b(d,y),b(d+1,y),_),ns(b(d,y+1),b(d+1,y+1),_),x);e.set([u*255,g*255,E*255,255],(a*128+c)*4)}let o=new Zt(e,128,128);return o.wrapS=o.wrapT=$t,o.generateMipmaps=!0,o.minFilter=Dt,o.magFilter=St,o.anisotropy=4,o.needsUpdate=!0,o}function Wb(n){n.uniforms.grain={value:this.grain},n.uniforms.ember=this.ember,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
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
      totalEmissiveRadiance += vec3(.01, .02, .045) * (sheen * rim * rim);`)}function Xb(){let n=new pt({vertexColors:!0});return n.grain=Gb(),n.ember={value:new ct(0,0,-1,0)},n.onBeforeCompile=Wb,n}function Pm(n,e){let t=n.attributes.position.count;return n.setAttribute("stuff",new it(new Float32Array(t).fill(e),1)),n}function $s(n,e,t){let i=[],r=[],s=[],o=[],a=new Ue,c=h=>i[3*h]!==i[3*h+3]||i[3*h+1]!==i[3*h+4]||i[3*h+2]!==i[3*h+5];for(let h=0;h<=e;h++)for(let f=0;f<=n;f++){let[p,u,g,v,m]=t(f/n,h/e,h);if(i.push(p.x,p.y,p.z),a.setHex(u).multiplyScalar(g),r.push(a.r,a.g,a.b),s.push(v,m),f&&h){let d=h*(n+1)+f,y=d-n-2;c(y)&&o.push(y,y+1,d),c(d-1)&&o.push(y,d,d-1)}}let l=new et;return l.setIndex(o),l.setAttribute("position",new Pe(i,3)),l.setAttribute("color",new Pe(r,3)),l.setAttribute("uv",new Pe(s,2)),l.computeVertexNormals(),l}function Ed(n,e,t,i=32){let r=Array.from({length:i+1},(l,h)=>n(h/i)),s=new Jn(r),o=new zi(s,i,e,6),a=new Float32Array(o.attributes.position.count*3),c=new Ue(t);for(let l=0;l<a.length;l+=3)c.toArray(a,l);return o.setAttribute("color",new it(a,3)),o}function Lm(n,e,t=0){let i=kn(e,1,66),r=kn(e,73,104),s=Mn(n)*(35+12*i-6*r+t),o=Si(n),c=Math.max(0,o)*kn(e,38,86)*(1.2*Si((s+10)*.28)-s*.055),l=o*(26-4*i-8*r+t)+c;return new k(s,l,-e)}function qb(n,e,t){n.push($s(48,29,(o,a,c)=>{if(c===29)return[new k(0,0,-97),bd,.53,o*8,3.6];let h=-9+c/28*111,f=Tr*(o-.5),p=Lm(f,h);return p.z+=kn(h,78,102)*(4+10*(p.x/44)**2+p.x*.08),[p,bd,.96-.37*kn(h,79,102),o*12,h/20]}));function i(o,a){let c=ns(-1.19+.27*a,1.08-.14*a,o),l=ns(-1,75+12*Mn(Math.PI*o),a),h=Mn(o*Math.PI)*Mn(a*Math.PI);return Lm(c,l,1.25+2.35*h)}function r(o,a){let c=.23+.1*(1-kn(a,.1,.85));return i(ns(c,.99,o),ns(.17+.18*(1-o)**3,1,a))}e.push($s(28,20,(o,a)=>[i(o,a),Um,.84+.16*a,o*5,a*5])),n.push($s(22,18,(o,a)=>{let c=r(o,a);return c.y+=1.1+Mn(o*Math.PI)*Mn(a*Math.PI),[c,Fm,.96,o*3.4,a*3.7]}));let s=[o=>i(0,o),o=>r(0,o),o=>r(o,0),o=>i(1,o),o=>i(o,1)];for(let o of s)t.push(Ed(o,1.35,Md));for(let o=0;o<18;o++)t.push(Ed(a=>i(.047,(o+.64*a)/18),.46,Vb,3))}function Yb(n,e,t){function i(o,a,c){o.push($s(40,c.length-1,(l,h,f)=>{let[p,u,g=1]=c[f],v=Tr*(l-.5);return[new k(u*Mn(v),.83*u*Si(v),p),a,g,10*l,p/26]}))}i(n,Um,[[24,42,.6],[18,45],[15,45],[12,43,.62],[11,41,.35],[9,43,.71],[6,44],[3,44],[0,42],[-3,35,.42],[-3,30,.4]]),i(e,Im,[[59,43],[56,49],[52,50],[21,47],[18,45],[18,40]]);for(let[o,a]of[[21,47],[53,50]])i(t,Md,[[o+2,a-2],[o+1.6,a+1],[o,a+2],[o-1.6,a+1],[o-2,a-2]]);let r=$s(16,1,(o,a)=>{let c=Math.round(16*o),l=a*(c%2?4.8:13.1),h=l*Si(o*Tr),f=37+l*Mn(o*Tr),p=47+(f-21)*3/31,u=Math.sqrt(p*p-h*h)*.83+(a?1:5);return[new k(h,u,f),c%2?12349740:16766340,1,o,a]}).toNonIndexed();r.computeVertexNormals(),r.setIndex(Array.from({length:r.attributes.position.count},(o,a)=>a)),t.push(r);function s(o,a){let c=Si(a*.185+1.5*Mn(o*2+a*.018)),l=45+(a-52)*.14+2*Mn(3*o+a*.06)+4.5*c;return new k(l*Mn(o),l*.83*Si(o),a)}e.push($s(40,56,(o,a)=>{let c=270-222*a,l=Tr*(o-.5);return[s(l,c),Im,.8+.18*Mn(c*.185+l),o*12,c/28]})),t.push(Ed(o=>s(-.36,56+210*o),1.32,Md,72))}function Zb(n,e){let t=n===4,[i,r,s,o,a,c]=[[-32,5,-80,11.8,96,-.064],[-10,6,-84,12,101,-.006],[12,4,-80,11.4,95,.038],[32,1,-73,10.1,79,.068],[-24,-5,-17,14,104,-.43]][n],l=new k(i,r,s),h=40,f=n===0?e:0,p=t?.72:1+.077*n,u=n&&!t?e:0;return $s(16,h,(g,v,m)=>{let d=Tr*(g-.5),y=kn(v,.34,.56),_=kn(v,.65,.81),x=(.34+.84*y+.51*_)*p+u*(.3+.78*y+.5*_),b=ns(x,-.055+.09*y+.19*_,f),E=t?c+(.67-e*.29)*y:c,A=Si(b),S=Mn(b),w=Si(E),M=Mn(E);if(g===0&&m){let J=a/h;l.x+=M*A*J,l.y-=S*J,l.z-=w*A*J}let T=J=>Math.exp(-((v-J)**2)*2200),R=T(.45)+T(.725),I=.05*Si(44*Math.PI*v+1.4*Mn(d))*(T(.4)+T(.5)+T(.675)),P=Math.sqrt(Math.max(0,1-Math.max(0,(v-.875)/.125)**2)),D=t?.68*(1-kn(v,0,.6)):.21*(1-kn(v,0,.25)),B=Math.sqrt(1-Math.min(0,v/.16-1)**2),V=o*B*P*(1+D-.12*v-.08*R+I),L=Mn(d)*V,G=Si(d)*V*1.12,N=new k(l.x+L*w+G*M*S,l.y+G*A,l.z+L*M-G*w*S),O=(.76+.24*Si(d))*(1-.45*R+I);return[N,v>.725?Fm:bd,O,g*5,v*a/16]})}function $b(){let n=new ft;n.scale.setScalar(.001);let e=[],t=[],i=[],r=[];qb(e,t,r),Yb(t,i,r);let s=Xb(),o=[e,t,i,r].flatMap((p,u)=>p.map(g=>Pm(g,u)));n.add(new Ge(Gt(o),s));let a=p=>Gt(Array.from({length:5},(u,g)=>Zb(g,p))),c=Pm(a(0),0),l=[a(1/3),a(2/3),a(1)];for(let p of["position","normal"])c.morphAttributes[p]=l.map(u=>u.attributes[p]);let h=new Ge(c,s);n.add(h);let f=l[2].attributes.position.array.slice(544*3,697*3);return{wrist:n,weights:h.morphTargetInfluences,pad:f,ember:s.ember.value}}var is=.2,ir=.9,Kb=.29,_d=.4,Ks=.54,Qo=n=>{let e=Math.min(1,Math.max(0,n));return e*e*(3-2*e)};function wd(n){return!(n>is)||n>=Ks?0:n<_d?Qo((n-is)/(Kb-is)):1-Qo((n-_d)/(Ks-_d))}function Sd(n){if(!(n>=0)||n>=ir)return 0;let e=1-Qo((n-Ks)/(ir-Ks));return(.2*Qo(n/.05)+.8*Qo((n-is+.02)/.08))*e}function Jb(n){return!(n>0)||n>=ir?1:n<is?(1-n/is)**2:n<=Ks?0:Qo((n-Ks)/(ir-Ks))**1.4}var Nm=2.45,jb=.45,Qb=new k(.29,-.36,-.12),[es,nu,iu,ru,ts,Dm]=Array.from({length:6},()=>new k),eM=new ke;function tM(n,e,t,i,r,s=Nm){let o=n.length();if(!(o>jb&&o<s)||n.z>-.6*o||(ts.copy(e).negate(),ts.dot(n)<.4*o))return!1;let a=tt.clamp(.36+.12*o,.46,.64);r.scale=o/a,es.copy(n).divideScalar(r.scale).sub(Qb).normalize();let c=Math.acos(tt.clamp(es.dot(ts),-1,1)),l=tt.clamp(c,.72,1.02)-i;iu.copy(es).addScaledVector(ts,-es.dot(ts)).normalize(),es.copy(ts).multiplyScalar(Math.cos(l)).addScaledVector(iu,Math.sin(l)),nu.copy(e).addScaledVector(es,-e.dot(es)).normalize(),ru.copy(es).negate(),iu.crossVectors(nu,ru),r.quaternion.setFromRotationMatrix(eM.makeBasis(iu,nu,ru));let h=ts.dot(nu),f=ts.dot(ru),p=-1/0;for(let u=0;u<t.length;u+=3){let g=t[u+1]*h+t[u+2]*f;g>p&&(p=g,Dm.set(t[u],t[u+1],t[u+2]))}return r.position.copy(n).sub(Dm.multiplyScalar(r.scale*.001).applyQuaternion(r.quaternion)),!0}function Bm(n){let{wrist:e,weights:t,pad:i,ember:r}=$b(),s=e.clone();s.scale.x*=-1;let o=new ft;o.name="Pilot gloves",o.visible=!1,o.add(s,e),n.add(o);let a=0,c=0,l=0,h=0,f=null,p=1/0,u=new k,g=new k,v=new Kt,m={scale:1,position:new k,quaternion:new Kt},d=new Kt().setFromEuler(new hn(-.5,.1,.5,"YXZ"));function y(A,S,w,M){let T=c*(1-M),R=T*(.5+.5*w),I=M*(1-M);A.position.set(S*(.295-.036*R-.095*M),-.435+.121*T+.052*R+.196*M+.07*I,-.316-.088*R-.131*M),A.rotation.set(.1+.075*R+.05*M,S*(.19+.08*R+.28*M),S*(.52-.32*M+.07*T*w),"YXZ"),A.scale.set(S*.001,.001,.001)}function _(A){let S=A*t.length;for(let w=0;w<t.length;w++)t[w]=Math.max(0,1-Math.abs(S-w-1))}function x(A,S,w){return v.copy(n.quaternion).invert(),u.copy(f.point).addScaledVector(f.normal,-f.travel*A).sub(n.position).applyQuaternion(v),g.copy(f.normal).applyQuaternion(v),tM(u,g,i,S,m,w)}function b(){let A=Jb(p),S=wd(p);if(!x(S,.07*S,Nm+.5))return!1;let{scale:w,position:M,quaternion:T}=m;return e.scale.setScalar(.001*w),e.quaternion.copy(T).slerp(d,.62*A),e.position.copy(M).addScaledVector(g,.085*w*Math.sqrt(A)),e.position.x+=.2*w*A,e.position.y-=.3*w*A,e.position.z+=.1*w*A,_(1-kn(A,.25,.95)*.6),r.set(u.x,u.y,u.z,9*Sd(p)),!0}function E(){a=h=l=c=0,p=1/0,f=null,t.fill(0),o.visible=!1}return{reset:E,use(A){return A?.point?p<ir?!1:(f=A,x(0,0)?(p=l=h=0,!0):(f=null,!1)):(h=.25,!1)},update(A,S,w,M){if(!M){E();return}let T=tt.clamp(S,0,.1),R=tt.clamp(w/1.8,0,1);if(a=(a+T*(4+2.8*R))%Tr,c=tt.damp(c,R,10,T),l=tt.damp(l,h>0?1:0,h>0?18:10,T),h=Math.max(0,h-T),f&&(p+=T,(p>=ir||!b())&&(f=null,p=1/0)),o.visible=!!f||c+l>.003,!o.visible)return;let I=Math.sin(a);y(s,-1,-I,0),s.visible=c>.003,!f&&(r.w=0,y(e,1,I,l),_(kn(l,.05,.93)))}}}var qi=Math.PI*2,{sin:Ar,cos:Rr}=Math,yc=.21,zm=14,Om={deck:"Begin rehearsal",approved:"Inspect the pair",pair:"Inspect extra cargo",extra:"Open queue",queue:"Choose an action",comparison:"Compare results",gate:"Predict delivery",trace:"Inspect events",proof:"Check receipts",contain:"Choose response",outcome:"Review response",solved:"Handover complete"},nM=["EARLY","MIDDLE","LATE"],iM=["trace","proof","contain","outcome","solved"],Hm="#8ff6f1",rM="#ffc778";function Vm(n,e){return!n||n.slot==="Free"?"free":e===2||/released|observed/.test(n.label)?"spent":"held"}function sM(n,e,t,i){let r={main:"MAIN",gate:"GATE",archive:"ARCHIVE"}[n];if(n==="main"){let s=e.scene==="solved";return{title:r,tag:"REHEARSAL",lit:i||s,line:s||i?Om[e.scene]:"Dispatch paused",note:s?"B \xD71 in your inbox":""}}return!iM.includes(e.scene)||t.length<2?{title:r,tag:"NO RECORD OPEN",lit:i,line:i?Om[e.scene]:"Awaiting link",note:""}:{title:r,tag:"SAVED RECORD",lit:!0,note:nM[e.row]+" TRIAL",lanes:t.map((s,o)=>({label:(o?"RIGHT":"LEFT")+"  #"+s.seq,value:n==="archive"?s.receipt==="A"||s.receipt==="B"?s.receipt+" \xD71":s.receipt.toUpperCase():s.slot==="Free"?"FREE":s.slot+" "+Vm(s,e.row).toUpperCase()}))}}function oM(){let t=new Uint8Array(262144),i=4889;function r(){return i=Math.imul(1664525,i)+1013904223>>>0,i/4294967296}let s=[];function o(...v){let m=s.at(-1)??[0,0];for(let d=1;d<=14;d++){let y=d/14,_=1-y;s.push([0,1].map(x=>_**3*m[x]+3*_*_*y*v[x]+3*_*y*y*v[x+2]+y**3*v[x+4]))}}s.push([0,0]),o(13,60,48,59,57,71),s.push([71,71],[71,85]),o(82,118,116,118,128,128);function a(v,m,[d,y],[_,x]){let b=_-d,E=x-y,A=Math.min(1,Math.max(0,((v-d)*b+(m-y)*E)/(b*b+E*E)));return Math.hypot(v-d-A*b,m-y-A*E)}let c=(v,m)=>Math.min(Math.hypot((v-9.5)/1.9,m)*1.25-5,Math.hypot(v,(m-9.5)/1.9)*1.25-5,Math.hypot(v,m)-3),l=new Float32Array(129**2);for(let v=0;v<=128;v++)for(let m=0;m<=128;m++){let d=1/0;for(let y=1;y<s.length;y++)d=Math.min(d,a(m,v,s[y-1],s[y]));l[v*129+m]=Math.min(d-1.75,c(m,v),c(128-m,128-v))}let h=11,f=Array.from({length:h*h},()=>[r(),r()]),p=[8,32,128].map(v=>({n:v,value:Float32Array.from({length:v*v},r)}));function u(v,m,{n:d,value:y}){let _=v*d/256,x=m*d/256,b=Math.floor(_),E=Math.floor(x),A=_-b,S=x-E,w=(M,T)=>y[M%d+T%d*d];return(w(b,E)*(1-A)+w(b+1,E)*A)*(1-S)+(w(b,E+1)*(1-A)+w(b+1,E+1)*A)*S}for(let v=0;v<256;v++){let m=r();for(let d=0;d<256;d++){let y=Math.min(d,256-d),_=Math.min(v,256-v),x=d*h/256,b=v*h/256,E=1/0,A=1/0;for(let w=Math.floor(b)-1;w<=Math.floor(b)+1;w++)for(let M=Math.floor(x)-1;M<=Math.floor(x)+1;M++){let[T,R]=f[(M+h)%h+(w+h)%h*h],I=Math.hypot(M+T-x,w+R-b);I<E?(A=E,E=I):I<A&&(A=I)}let S=4*(v*256+d);t[S]=255*Math.min(1,Math.max(0,(l[_*129+y]+4)/28)),t[S+1]=255*Math.min(1,(A-E)*1.6),t[S+2]=255*(.5*u(d,v,p[0])+.32*u(d,v,p[1])+.18*u(d,v,p[2])),t[S+3]=255*(.72*m+.28*r())}}let g=new Zt(t,256,256);return g.wrapS=g.wrapT=$t,g.magFilter=St,g.minFilter=Dt,g.generateMipmaps=!0,g.anisotropy=8,g.needsUpdate=!0,g}function aM(n){Object.assign(n.uniforms,this.ware),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
      attribute vec4 ware;
      uniform vec3 shift[${zm}];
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
      float fromWire(vec4 tile) { return (tile.r * 28. - 4.) * ${(yc/256).toFixed(6)}; }
      float swell(vec2 at, float kind) {
        vec4 tile = texture2D(relief, at * ${(1/yc).toFixed(4)});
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
      vec4 tile = texture2D(relief, vTile * ${(1/yc).toFixed(4)});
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
      #include <lights_fragment_end>`)}var cM;function Ad(){let n=cM??(cM=oM()),e=new pt({vertexColors:!0});return e.relief=n,e.ware={relief:{value:n},lamp:{value:new k},spill:{value:new ct},halo:{value:1},gaze:{value:new ct(0,0,.3,1)},shift:{value:Array.from({length:zm},()=>new k)}},e.onBeforeCompile=aM,e}var Ct=(n,e,t=0,i=0,r=1)=>({tint:new Ue(n).multiplyScalar(r),roughness:e,metalness:t,kind:i});function Rd(n,{tint:e,roughness:t,metalness:i,kind:r},s=0,o=null){let{position:a,normal:c}=n.attributes,l=a.count,h=new Float32Array(l*3),f=new Float32Array(l*4);if(!n.userData.mapped){let p=new Float32Array(l*2);for(let u=0;u<l;u++){let g=Math.abs(c.getX(u)),v=Math.abs(c.getY(u)),m=Math.abs(c.getZ(u));p[2*u]=g>v&&g>m?a.getZ(u):a.getX(u),p[2*u+1]=v>=g&&v>m?a.getZ(u):a.getY(u)}n.setAttribute("uv",new it(p,2))}for(let p=0;p<l;p++)e.toArray(h,3*p),f.set([t,i,r,s+.5*(o?o(a.getZ(p)):1)],4*p);return n.setAttribute("color",new it(h,3)),n.setAttribute("ware",new it(f,4)),n.index||n.setIndex(Array.from({length:l},(p,u)=>u)),n.morphAttributes={},n}function Ti(n,e=36,t=0){let i=new Hi(n.map(([h,f])=>new _e(h,f)),e),{uv:r}=i.attributes,s=qi*Math.max(...n.map(([h])=>h)),o=0,a=n.map(([h,f],p)=>p?o+=Math.hypot(h-n[p-1][0],f-n[p-1][1]):0),c=t?t*yc/s:1,l=t?yc/4-o*c/2:0;for(let h=0;h<r.count;h++)r.setXY(h,r.getX(h)*s*c,l+a[h%n.length]*c);return i.userData.mapped=!0,i.rotateX(Math.PI/2)}var vc=(n,e,t,i,r,s)=>Array.from({length:s+1},(o,a)=>{let c=i+(r-i)*a/s;return[n+t*Rr(c),e+t*Ar(c)]});function ta(n,e){let t=n.getPoints(e),i=t.filter((r,s)=>r.distanceTo(t[(s+1)%t.length])>1e-5);return bi.area(i)<0&&i.reverse(),i.map((r,s)=>{let o=i[(s||i.length)-1],a=i[(s+1)%i.length],c=r.clone().sub(o).normalize(),l=a.clone().sub(r).normalize(),h=c.y+l.y,f=-c.x-l.x,p=2/(h*h+f*f);return{x:r.x,y:r.y,nx:h*p,ny:f*p}})}function su(n,e,t){let i=new vt,r=n/2,s=e/2;return i.moveTo(t-r,-s).lineTo(r-t,-s).quadraticCurveTo(r,-s,r,t-s).lineTo(r,s-t).quadraticCurveTo(r,s,r-t,s).lineTo(t-r,s).quadraticCurveTo(-r,s,-r,s-t).lineTo(-r,t-s).quadraticCurveTo(-r,-s,t-r,-s),ta(i,4)}var Js=(n,e)=>n.map(t=>new _e(t.x+t.nx*e,t.y+t.ny*e));function zn(n,e,t){let i=[],r=[],s=[],o=n.length,a=e[0][0];e.forEach(([l,h],f)=>{f&&(a+=Math.hypot(l-e[f-1][0],h-e[f-1][1])),n.forEach((p,u)=>{let g=[p.x+p.nx*l,p.y+p.ny*l,h];if(t?.(g,f),i.push(...g),r.push(p.x+p.nx*a,p.y+p.ny*a),!f)return;let v=f*o+u,m=f*o+(u+1)%o;s.push(v-o,v,m-o,v,m,m-o)})});let c=new et;return c.setAttribute("position",new Pe(i,3)),c.setAttribute("uv",new Pe(r,2)),c.setIndex(s),c.computeVertexNormals(),c.userData.mapped=!0,c}function Td(n,e,t,i){let r=n/2,s=e/2,o=[[i-r,-s],[r-i,-s],[r,i-s],[r,s-i],[r-i,s],[i-r,s],[-r,s-i],[-r,i-s]],a=ta(new vt(o.map(([f,p])=>new _e(f,p))),1),c=ea(Js(a,-i),t/2),l=zn(a,[[-i,t/2],[-i*.25,t/2-i*.25],[0,t/2-i],[0,-t/2]]),h=Gt([c,l]);return h.userData.mapped=!0,h}function ea(n,e=0,t=[]){let i=new vt(n);i.holes=t.map(s=>new Dn(s));let r=new ki(i,1).translate(0,0,e);return r.userData.mapped=!0,r}var lM=(n,e,t,i=40)=>Array.from({length:i},(r,s)=>new _e(n+t*Rr(s/i*qi),e+t*Ar(s/i*qi)));function km(n,e,t=!0){let i=new vt,r=e,s=o=>o.map(([a,c])=>new _e(a*r,c*r));if(n==="A")i.setFromPoints(s([[-.42,-.5],[-.24,-.5],[-.17,-.27],[.17,-.27],[.24,-.5],[.42,-.5],[.11,.5],[-.11,.5]])),i.holes.push(new Dn(s([[-.125,-.12],[0,.3],[.125,-.12]])));else{i.moveTo(-.34*r,-.5*r).lineTo(.06*r,-.5*r).bezierCurveTo(.44*r,-.5*r,.44*r,-.02*r,.15*r,.02*r).bezierCurveTo(.38*r,.08*r,.36*r,.5*r,.04*r,.5*r).lineTo(-.34*r,.5*r).closePath();for(let[o,a]of[[-.35,-.07],[.1,.35]]){let c=new Dn,l=(o+a)/2;c.moveTo(-.16*r,o*r).lineTo(-.16*r,a*r).lineTo(.02*r,a*r).quadraticCurveTo(.17*r,a*r,.17*r,l*r).quadraticCurveTo(.17*r,o*r,.02*r,o*r),i.holes.push(c)}}return new xn(i,{depth:e*.04,curveSegments:4,bevelEnabled:t,bevelSegments:1,bevelSize:e*.018,bevelThickness:e*.03})}function hM(n,e){let t=document.createElement("canvas");t.width=1200,t.height=Math.round(1200*e/n);let i=t.getContext("2d");if(!i)throw new Error("Terminal displays require Canvas 2D.");let r=new Bi(t);r.colorSpace=zt,r.anisotropy=8;let s=new fn({map:r,toneMapped:!1});s.color.setScalar(.88);let o=new Ge(new bt(n,e),s),a=t.width,c=t.height,l=46,h=i.createLinearGradient(0,0,0,c);h.addColorStop(0,"#0c2a3e"),h.addColorStop(.3,"#05182b"),h.addColorStop(1,"#020d1a");function f(g,v,m,d,y,_,x="left"){let b=Math.min(d,_/(.603*g.length));return i.fillStyle=y,i.font="bold "+b.toFixed(1)+"px Menlo, Consolas, monospace",i.textAlign=x,i.fillText(g,v,m),.603*g.length*b}function p(g,v,m,d,y,_){let x=.603*g.length*d+d*.9;i.beginPath(),i.roundRect(v-x,m,x,d*1.5,d*.22),y?(i.fillStyle=_,i.fill()):(i.strokeStyle=_,i.lineWidth=3,i.stroke()),f(g,v-x/2,m+d*1.1,d,y?"#04121f":_,x,"center")}function u({title:g,tag:v,line:m,note:d,lanes:y,lit:_},x){let b=_?rM:Hm;if(i.fillStyle=h,i.fillRect(0,0,a,c),x){f(g,l,c*.45,74,"#f4fbff",300),p(v,l+292,c*.58,45,!1,b),i.fillStyle="#4c7486",i.fillRect(376,c*.16,3,c*.68),f(m,416,c*(d?.47:.61),86,b,a-416-l),d&&f(d,416,c*.82,56,"#f4fbff",a-416-l),r.needsUpdate=!0;return}if(f(g,l,108,92,"#f4fbff",520),p(v,a-l,44,46,!!y,b),i.fillStyle="#4c7486",i.fillRect(l,146,a-2*l,3),y)y.forEach(({label:E,value:A},S)=>{let w=l+S*(a/2-16);f(E,w,215,54,Hm,500),f(A,w,324,104,"#ffffff",500)}),i.fillStyle="#35586a",i.fillRect(a/2-6,176,3,160),f(d,a/2-4,c-26,44,b,700,"center");else{f(m,l,262,92,b,a-2*l);for(let E=0;E<37;E++)i.fillStyle=E%6?"#2f5361":b,i.fillRect(l+30*E,346,15,9)}r.needsUpdate=!0}return{mesh:o,paint:u}}function Gm(n){let e=Ct(14917697,.25,1,3),t=Ct(16303212,.17,1,3),i=Ct(9589290,.34,1,3),r=Ct(3490127,.4,.85,3),s=Ct(8688804,.3,.8,3),o=Ct(396050,.42),a=Ct(658706,.72),c=Ct(926020,.3),l=Ct(532056,.11,0,1),h=Ct(15521456,.2,0,2),f=Ct(2364426,.5,.55,3),p=Ct(16762465,.24,.72,3),u=Ct(15326402,.7),g=Ct(16755526,.5,0,4,1.5),v=Ct(10351871,.5,0,4,1.7),m=Ct(16777215,.5,0,5),d={},y=-.54;function _(w,M,T){let R=w==="main",I=Ad(),{shift:P,spill:D,halo:B,lamp:V}=I.ware,L=new ft;L.name="Console \u2022 "+w,L.position.set(M,0,T);let G=[],N=new ke,O=new ke().makeRotationX(y).setPosition(0,1.016,R?0:.058),J=new ke;function Y(ie,ne,te,de=0,xe=0,Re=0,Ae=0,Ne=null){Rd(ne,te,Ae,Ne),G.push(ne.applyMatrix4(J.makeTranslation(de,xe,Re).premultiply(ie)))}let he=(ie,ne,te,de,xe,Re,Ae,Ne,j=0)=>Y(ie,j?new Qr(Re,Ae,Ne,1,j):new ht(Re,Ae,Ne),ne,te,de,xe),fe=(ie,ne,te,de,xe,Re,Ae,Ne,j)=>Y(ie,Td(Re,Ae,Ne,j),ne,te,de,xe),K=(ie,ne,te,de,xe,Re,Ae,Ne)=>Y(ie,Ti(te,Ae,Ne),ne,de,xe,Re);function $(ie,ne,te,de,xe){K(ie,e,[[xe,0],[xe,xe*.25],[xe*.72,xe*.55],[0,xe*.62]],ne,te,de,14),fe(ie,o,ne,te,de+xe*.56,xe*1.25,xe*.2,xe*.2,xe*.05)}function me(){he(N,o,0,.029,0,1.66,.058,.546,.02),he(N,e,0,.07,0,1.612,.03,.52,.013),he(N,g,0,.09,0,1.56,.009,.5),he(N,r,0,.128,0,1.58,.066,.505,.022),he(N,c,0,.44,-.042,1.344,.607,.372,.04),he(N,o,0,.421,.144,.997,.398,.034,.012);for(let ie=0;ie<7;ie++)fe(N,r,0,.256+ie*.054,.164,.96,.022,.026,.008);for(let ie of[-1,1]){let ne=ie*.624,te=su(.235,.444,.09),de=new ke().makeRotationX(-Math.PI/2).setPosition(ne,.165,-.01);Y(de,zn(te,[[0,.5],[0,0]]),l);for(let xe of[.03,.485])Y(de,zn(te,vc(0,xe,.015,Math.PI/2,-Math.PI/2,5)),e);fe(N,o,ne,.42,.211,.07,.4,.014,.006),fe(N,g,ne,.42,.218,.018,.32,.006,.002);for(let xe of[.248,.592])fe(N,e,ne,xe,.217,.052,.018,.014,.006)}he(N,o,0,.668,-.008,1.69,.05,.452,.018),he(N,e,0,.7,-.008,1.75,.034,.482,.015),he(N,r,0,.737,-.023,1.758,.05,.478,.02)}function be(ie,ne){let te=Ar(y),de=Rr(y),xe=R?.265:.323,Re=Ee=>{let Ce=-xe-Ee[1]*te;Ee[2]=de*Ce,Ee[1]+=te*Ce};Y(O,ea(Js(ie,-.058),.02,ne),l),Y(O,zn(ie,[[-.058,.02],[-.052,.0192],[-.048,.016],[-.046,.004]]),l),Y(O,zn(ie,[[-.046,.006],[-.034,.006]]),o),Y(O,zn(ie,vc(-.04,.008,.006,Math.PI,0,4)),t),Y(O,zn(ie,vc(-.008,.004,.027,Math.PI,-Math.PI/2,R?10:8)),e),Y(O,zn(ie,[[-.01,-.021],[-.01,-.05],[-.01,-.3]],(Ee,Ce)=>{Ce===2&&Re(Ee)}),l);let Ae=ea(Js(ie,-.01).reverse()),{position:Ne}=Ae.attributes,j=[0,0,0];for(let Ee=0;Ee<Ne.count;Ee++)j[0]=Ne.getX(Ee),j[1]=Ne.getY(Ee),Re(j),Ne.setXYZ(Ee,...j);Ae.index.array.reverse(),Ae.computeVertexNormals(),Y(O,Ae,r)}function Me(ie,ne,te){let de=su(ie+.034,ne+.034,.02);Y(O,zn(de,[[-.017,.0065],[-.0155,.0125],[-.012,.0145],[-.0075,.0125]]),a,0,te),Y(O,zn(de,[[-.0075,.0125],[-.004,.027],[.001,.0315],[.009,.0315],[.0145,.027],[.017,.018]]),e,0,te),Y(O,ea(Js(de,0),.005),o,0,te);let xe=hM(ie,ne);return xe.mesh.applyMatrix4(J.makeTranslation(0,te,.0075).premultiply(O)),L.add(xe.mesh),{...xe,hole:Js(de,.008).map(Re=>Re.setY(Re.y+te))}}function Ie(ie,ne,te,de,xe){let Re=Fe=>Fe.map(([Ye,Ke])=>[Ye*xe,Ke*xe]),Ae=(Fe,Ye,Ke=R?44:28)=>K(ie,Fe,Re(Ye),ne,te,de,Ke);Ae(o,[[.163,.012],[.162,.019],[.156,.021],[.151,.018]]),Ae(e,[[.153,.012],[.152,.024],[.148,.032],[.142,.036],[.136,.036],[.131,.032],[.1285,.024],[.128,.006]]),Ae(o,[[.128,.006],[.127,-.026],[.09,-.026]]),Ae(m,[[.1235,-.012],[.122,.002],[.117,.007],[.1105,.007],[.1065,.002],[.105,-.012]]);let Ne=new Hn,j=3;Ne.getPoint=(Fe,Ye=new k)=>Ye.set(.1015*xe*Rr(Fe*j*qi),.1015*xe*Ar(Fe*j*qi),xe*(-.008+.034*Fe)),Y(ie,new zi(Ne,R?54:36,.0021*xe,4),t,ne,te,de,2,Fe=>tt.clamp((Fe/xe+.008)/.034,0,1));let Ee=(Fe,Ye,Ke=R?44:28)=>Y(ie,Ti(Re(Ye),Ke),Fe,ne,te,de,1);Ee(o,[[.092,-.016],[.092,.026],[.0985,.029]]),Ee(e,[[.0985,.029],[.0985,.038],[.0965,.0435],[.092,.0455],[.0885,.0445],[.0865,.0395]]),Ee(f,[[.0865,.0395],[.05,.0368],[0,.0365]]);let Ce=[],Be=Fe=>{let Ye=Fe*qi/16,Ke=Fe%2?.029:Fe%4?.058:.081;return[Ke*xe*Ar(Ye),Ke*xe*Rr(Ye),.0385*xe]};for(let Fe=0;Fe<16;Fe++)Ce.push(0,0,.0615*xe,...Be(Fe+1),...Be(Fe));let Te=new et;Te.setAttribute("position",new Pe(Ce,3)),Te.computeVertexNormals(),Y(ie,Te,p,ne,te,de,1),Ee(e,[[.0115,.054],[.0112,.0598],[.0095,.061],[0,.061]],20);let we=new k(0,0,1).transformDirection(ie),Le=new k(ne,te,de+.061*xe).applyMatrix4(ie).add(L.position);return d[w]={point:Le,normal:we,travel:.0135*xe},D.value.set(Le.x-M,Le.y,Le.z-T,0),B.value=.125*xe,lM(ne,te,.1535*xe,48)}function Xe(){let ie=new ke().makeRotationY(Math.PI/2).setPosition(0,.243,.108).premultiply(O);Y(ie,Ti([[.049,-.262],[.049,.262]],32),h);for(let ne of[-1,1]){let te=new ke().makeRotationY(ne*Math.PI/2).setPosition(ne*.3,.243,.108).premultiply(O);Y(te,Ti([[.05,-.05],[.058,-.049],[.0635,-.044],[.065,-.036],[.063,-.03],[.058,-.027],[.058,-.023],[.066,-.02],[.069,-.012],[.069,.002],[.066,.01],[.06,.013],[.06,.018],[.0665,.021],[.0675,.03],[.063,.044],[.052,.056],[.034,.064],[0,.066]],28),e),fe(O,e,ne*.3,.238,.052,.082,.118,.088,.02),fe(O,o,ne*.3,.23,.021,.108,.15,.018,.008),$(O,ne*.3,.196,.096,.0125);for(let[de,xe]of[[.734,-.161],[.688,-.29],[.548,.087]])$(O,de*ne,xe,.02,.019)}}function U(){let ie=new ke().makeRotationX(-Math.PI/2).setPosition(.69,0,-.1);K(ie,r,[[.112,.74],[.1,.9],[.076,1.05],[.07,1.2]],0,0,0,32),K(ie,e,[[.07,1.19],[.08,1.2],[.082,1.212],[.076,1.222]],0,0,0,32),K(ie,i,[[.074,1.22],[.084,1.25],[.112,1.285],[.146,1.312],[.15,1.322]],0,0,0,32),K(ie,g,[[.148,1.322],[.148,1.334]],0,0,0,32),K(ie,e,[[.152,1.332],[.166,1.34],[.169,1.35],[.166,1.36],[.158,1.366]],0,0,0,32),K(ie,r,[[.158,1.364],[.16,1.38],[0,1.38]],0,0,0,32)}let W=new k(0,.45,-.05),Z=[];function ee(ie,ne){let te=ie*.236,de=1.402,xe=-.13,Re=(Le,Fe,Ye)=>K(N,Le,Fe,te,de,xe,40,Ye);Re(i,[[0,-.06],[.17,-.06],[.177,-.054],[.178,-.046]]),Re(l,[[.174,-.048],[.174,.02]],7),Re(e,[[.173,.016],[.182,.019],[.187,.027],[.187,.036],[.181,.044],[.171,.047],[.162,.043],[.158,.034]]),Re(l,[[.16,.034],[.143,.037],[.126,.034]],14),Re(e,[[.128,.033],[.125,.039],[.12,.039],[.1165,.033],[.116,.008]]),Re(o,[[.116,.01],[.116,-.032],[.1,-.034],[.098,-.03],[.08,-.03],[.078,-.034],[0,-.034]]);for(let Le=0;Le<8;Le++){let Fe=(Le+.5)*qi/8;K(N,t,[[.0065,0],[.006,.004],[0,.006]],te+.143*Rr(Fe),de+.143*Ar(Fe),xe+.036,8)}let Ae=.036,Ne=-.06;K(N,i,[[.057,-.03],[.057,-.02],[.054,-.018],[.05,-.02],[.05,-.03]],te,de+Ae,xe,32);let j=new vt(Array.from({length:16},(Le,Fe)=>{let Ye=Fe%2?.021:.045;return new _e(Ye*Ar(Fe*qi/16),Ye*Rr(Fe*qi/16))}));Y(N,new ki(j),v,te,de+Ae,xe-.027);let Ee=new vt,Ce=Math.asin(.086/.116);Ee.absarc(0,0,.116,Math.PI+Ce,qi-Ce),Ee.closePath(),Y(N,new xn(Ee,{depth:.012,bevelEnabled:!1,curveSegments:14}),e,te,de,xe-.002);function Be(Le,Fe){let Ye=new vt,Ke=Math.PI/2-Le*Math.PI/2,At=.82;Ye.absarc(0,0,.074,Ke-At,Ke+At),Ye.absarc(0,0,.0515,Ke+At,Ke-At,!0);let Ot=new xn(Ye,{depth:.01,curveSegments:10,bevelSize:.0015,bevelThickness:.0025,bevelSegments:1});Y(N,Ot,s,te,de+Ae,xe-.02,Fe)}Be(-1,ne),Be(1,ne+1);let Te=Le=>(Fe,Ye,Ke=0,At=0,Ot=0)=>Y(N,Fe,Ye,W.x+Ke,W.y+At,W.z+Ot,Le),we=Te(ne+2);we(Ti([[.051,0],[.051,.008],[.048,.011],[0,.011]],32),r);for(let Le of[-.024,0,.024])we(Td(2*Math.sqrt(.045**2-Le*Le),.013,.008,.003),e,0,Le,.013);["A","B"].forEach((Le,Fe)=>{let Ye=Te(ne+3+Fe),Ke=Array.from({length:42},(At,Ot)=>{let Li=Ot*qi/42,mi=Ot%3?.0465:.0445;return{x:mi*Rr(Li),y:mi*Ar(Li),nx:Rr(Li),ny:Ar(Li)}});Ye(zn(Ke,[[-.002,.013],[0,.011],[0,0]]),e),Ye(Ti([[.0448,.0128],[.042,.0145],[.038,.0145],[.0365,.0125],[.036,.009]],36),t),Ye(Ti([[.036,.009],[0,.009]],36),Ct(4860439,.5,.8,3)),Ye(km(Le,.043),t,0,0,.0105)}),Z.push({held:new k(te,de+Ae,xe-.016).sub(W),spent:new k(te,de+Ne,xe-.019).sub(W),barred:new k(te,de+Ae,xe-.024).sub(W),first:ne})}function q(ie,ne){let te=ie*.269,de=.364,xe=new vt;xe.moveTo(.03,1.175).lineTo(.03,1.36).quadraticCurveTo(.03,1.43,.1,1.43).bezierCurveTo(.18,1.43,.235,1.385,.235,1.3).lineTo(.235,1.175).closePath();let Re=ta(xe,8),Ae=new ke().makeRotationY(Math.PI/2).setPosition(te,0,0);Y(Ae,zn(Re,[[0,de/2],[0,-de/2]]),l);for(let Te of[-1,1]){let we=new ke().makeRotationY(Te*Math.PI/2).setPosition(te+Te*de/2,0,0),Le=Te>0?Re:ta(new vt(Re.map(Fe=>new _e(-Fe.x,Fe.y))),1);Y(we,ea(Js(Le,-.012),.004),l),Y(we,zn(Le,vc(-.004,0,.011,Math.PI,0,6)),e)}let Ne=su(.336,.148,.02),j=new ke().makeTranslation(te,1.292,-.03);Y(j,zn(Ne,[[-.012,.001],[-.008,.009],[0,.012],[.007,.008],[.01,-.002]]),e),Y(j,ea(Js(Ne,-.008),.002),o);let Ee=new ke().makeRotationX(-.72).setPosition(te,1.247,.012);he(Ee,r,0,0,-.006,.33,.17,.012,.004);for(let Te of[-1,1])he(Ee,e,Te*.167,-.004,.005,.012,.172,.034,.005);fe(Ee,e,0,-.086,.008,.346,.018,.036,.008);for(let Te of[-1,1])fe(Ee,i,Te*.11,.005,.0015,.012,.13,.005,.002);let Ce=(Te,we,Le,Fe)=>{we.applyMatrix4(Fe??new ke),Y(N,we,Le,W.x,W.y,W.z,Te)},Be=new ke().makeRotationX(-.72);for(let Te=0;Te<6;Te++)Ce(ne,Td(.318,.02,.008,.003),Te%5?r:e,new ke().makeRotationX(.3).setPosition(0,.056-Te*.0225,0));["A","B"].forEach((Te,we)=>{let Le=new bt(.25,.2,1,10),{position:Fe}=Le.attributes;for(let At=0;At<Fe.count;At++){let Ot=Fe.getY(At)/.1;Fe.setZ(At,.006+.012*Math.max(0,Ot)**2)}Le.computeVertexNormals();let Ye=Le.clone();Ye.index.array.reverse(),Ye.computeVertexNormals(),Ce(ne+1+we,Le,u,Be),Ce(ne+1+we,Ye,u,Be);let Ke=(At,Ot,Li,mi=c)=>Ce(ne+1+we,At.translate(Ot,Li,.007),mi,Be);Ke(km(Te,.1,!1),-.058,-.018);for(let[At,Ot,Li]of[[.052,.012,.092],[.052,-.012,.092],[.036,-.036,.06]])Ke(new ht(Li,.008,.002),At,Ot);Ke(Ti([[.017,0],[.017,.003],[0,.004]],16),.082,-.052,e)}),Z.push({door:new k(te,1.292,-.022).sub(W),paper:new k(te,1.258,.016).sub(W),first:ne})}function re(){for(let ie of[-1,1]){let ne=ie*.668;if(Y(O,zn(su(.236,.3,.02),vc(0,.02,.007,Math.PI,0,5)),e,ne,-.045),w==="gate"){for(let te of[-1,1]){let de=ne+te*.052;fe(O,o,de,.002,.024,.07,.16,.02,.009),K(O,i,[[.024,.03],[.023,.044],[.017,.05],[0,.05]],de,-.012,0,20),fe(O,t,de,.016,.064,.017,.082,.02,.007)}for(let te=0;te<5;te++)K(O,te===2?e:r,[[.0135,.018],[.013,.028],[0,.03]],ne+(te-2)*.041,-.138,0,12)}else for(let te=0;te<3;te++)for(let de of[-1,1]){let xe=ne+de*.053,Re=.048-te*.092;fe(O,h,xe,Re,.024,.094,.08,.022,.006),fe(O,e,xe,Re-.014,.042,.036,.012,.018,.005),fe(O,o,xe,Re+.018,.0355,.05,.015,.002,.001)}for(let te of[-.222,.148])$(O,ie*.772,te,.02,.012)}}me();let se=new vt,ae;if(R){se.moveTo(-.77,-.4).lineTo(.77,-.4).quadraticCurveTo(.873,-.4,.873,-.4+.109).lineTo(.873,-.178).bezierCurveTo(.873,-.015,.728,-.033,.637,.14).bezierCurveTo(.532,.34,.464,.397,.256,.397).lineTo(-.256,.397).bezierCurveTo(-.464,.397,-.532,.34,-.637,.14).bezierCurveTo(-.728,-.033,-.873,-.015,-.873,-.178).lineTo(-.873,-.4+.109).quadraticCurveTo(-.873,-.4,-.77,-.4),ae=Me(1.16,.178,-.222);let ne=Ie(O,0,.054,0,.85);be(ta(se,10),[ae.hole,ne]),Xe(),U()}else{se.moveTo(-.77,-.298).lineTo(.77,-.298).quadraticCurveTo(.873,-.298,.873,-.298+.109).lineTo(.873,.215-.12).quadraticCurveTo(.873,.215,.75,.215).lineTo(-.75,.215).quadraticCurveTo(-.873,.215,-.873,.215-.12).lineTo(-.873,-.298+.109).quadraticCurveTo(-.873,-.298,-.77,-.298),ae=Me(.94,.332,-.045),be(ta(se,7),[ae.hole]),re();let te=new ke().makeRotationX(y).setPosition(0,1.282,-.082);he(te,r,0,-.012,-.05,.16,.175,.1,.02),Ie(te,0,0,.006,.46);for(let de of[-1,1])w==="gate"?(ee(de,de<0?3:8),he(N,r,de*.236,1.2,-.15,.2,.1,.1,.02)):q(de,de<0?3:6)}let ye=new Ge(Gt(G),I);for(let ie of G)ie.dispose();L.add(ye),n.add(L);let{normal:Se,travel:F}=d[w],C=new k(3.4,.92,-.3),z=new k,Q=1/0,le=!1;function X(){let ie=le?0:wd(Q),ne=le?+(Q<ir):Sd(Q);P.value[1].copy(Se).multiplyScalar(-F*ie),P.value[2].copy(P.value[1]),V.value.copy(z).lerp(C,ne),D.value.w=.12+.5*ne}function pe(ie,ne){ne?P.value[ie].copy(ne):P.value[ie].set(0,0,0)}function ue(ie,ne,te){let xe=sM(w,ie,ne,w===te);ae.paint(xe,R),xe.lit?z.set(1.5,.3,-.13):z.set(.05,.22,.27),X(),Z.forEach((Re,Ae)=>{let Ne=xe.lanes&&ne[Ae],{first:j}=Re;if(w==="gate"){let Ee=Vm(Ne,ie.row),Ce=Ee==="free"?.02:0;P.value[j].set(-Ce,0,0),P.value[j+1].set(Ce,0,0),pe(j+2,Ee==="spent"&&Re.barred);for(let[Be,Te]of["A","B"].entries())pe(j+3+Be,Ne?.slot===Te&&Re[Ee])}else{pe(j,(!Ne||Ne.receipt==="Pending")&&Re.door);for(let[Ee,Ce]of["A","B"].entries())pe(j+1+Ee,Ne?.receipt===Ce&&Re.paper)}})}return{update:ue,press(ie,ne){return Q<ir?!1:(le=ne,Q=ie||ne?0:is,X(),!0)},tick(ie){Q!==1/0&&(Q+=ie,Q>=ir&&(Q=1/0),X())}}}let x={main:_("main",0,-.28),gate:_("gate",-4,-5.28),archive:_("archive",4,-5.28)},b=Object.values(x);function E(w,M,T){for(let R of b)R.update(w,M,T)}function A(w,M=!1,T=!1){return Object.hasOwn(x,w)&&x[w].press(M,T)}function S(w){for(let M of b)M.tick(w)}return E({scene:"deck"},[],"main"),{update:E,press:A,tick:S,anchors:d}}var Cd=Math.PI*2,{sin:rs,cos:_c}=Math,ou=166,{smoothstep:au,lerp:bc}=tt,Wm=(n,e,t)=>new k(n,e,t);function Mc(n,e,t,i=!1,r=1){let s=[],o=[],a=[];for(let l=0;l<=e;l++)for(let h=0;h<=n;h++){let f=t(h/n,l/e);if(s.push(f.x,f.y,f.z),o.push((f.z-.3*f.x)*r/1e3,(f.y+.3*f.x)*r/1e3),!h||!l)continue;let p=s.length/3-1,u=p-n-2,g=i?p-1:u+1,v=i?u+1:p-1;a.push(u,g,p,u,p,v)}let c=new et;return c.setAttribute("position",new Pe(s,3)),c.setAttribute("uv",new Pe(o,2)),c.setIndex(a),c.computeVertexNormals(),c.userData.mapped=!0,c}function Xm(n){let e=Ad(),{gaze:t,lamp:i}=e.ware,r=Ct(15246920,.22,1,3),s=Ct(16303212,.16,1,3),o=Ct(9589290,.34,1,3),a=Ct(264206,.4),c=Ct(532570,.1,0,1),l=Ct(15785144,.16,0,2),h=Ct(16777215,.5,0,5),f=Ct(16777215,.1,0,6),p=[],u=(M,T)=>(p.push(Rd(T,M)),T);function g(M,T){u(M,Ti(T,48).rotateX(-Math.PI/2))}function v(M,T,R=40){u(M,Ti(T,R).translate(0,ou,0))}function m(M,T,R,I=r){let P=Array.from({length:R+1},(D,B)=>M(B/R));u(I,new zi(new Jn(P),R,T,5))}g(a,[[156,0],[156,6],[148,10]]),g(r,[[153,4],[157,8],[157,15],[152,20],[143,22]]),g(o,[[144,20],[139,31],[128,36]]),g(r,[[131,34],[129,40],[122,43],[115,41],[113,35]]),g(a,[[114,37],[112,32],[84,32]]),g(h,[[109,32],[108,37],[104,39],[94,39],[90,37],[89,32]]),g(r,[[86,31],[85,44],[80,50],[70,54],[60,52],[40,46]]);let d=M=>172-84*M**1.4;function y(M){return M<.34?120*Math.sqrt(1-((.34-M)*2.62)**2):120*Math.max(0,1-((M-.34)/.66)**1.9)**.84}function _(M,T,R=0){let I=y(M)+R*Math.min(1,(1-M)*6);return Wm(I*rs(T),d(M)+I*1.03*_c(T),112-345*M)}let x=M=>bc(1.18,.3,au(M,-.05,.9))+.16*rs(Math.PI*Math.min(1,M*1.7));u(c,Mc(22,20,(M,T)=>_(T,(2*M-1)*x(T),2.2),!0,2.1));let b=M=>M<.5?y(M):bc(y(.5),16,au(M,.42,1.3));function E(M,T,R,I,P,D,B){let V=G=>{let N=bc(T,R,G);return{s:N,r:b(N),a:bc(I,P,G),w:D*rs(Math.PI*(.04+.96*G)**.62)**.8}},L=(G,N,O=0)=>{let{s:J,r:Y,a:he,w:fe}=V(G),K=he+N*fe/Math.max(Y,34),$=Y+B*(1-.6*G)+O;return Wm(M*$*rs(K),d(J)+$*1.03*_c(K),112-345*J)};u(l,Mc(9,18,(G,N)=>L(N,2*G-1,8*Math.sqrt(Math.max(0,1-(2*G-1)**2))*(1-.5*N)),M>0)),u(l,Mc(2,10,(G,N)=>L(N,2*G-1,-2.5),M<0));for(let G of[-1,1])m(N=>L(N,G),1.9,18);m(G=>L(.05+.85*G,.1-.25*G,7.6*(1-.5*G)),.75,10,o)}for(let M of[-1,1]){let T=M>0;u(l,Mc(22,20,(I,P)=>_(P,M*bc(x(P),Math.PI,I)),T)),m(I=>_(I*.96,M*x(I*.96),2),2.4,28),E(M,.4,1.3,1.7,2.02,27,5),E(M,.33,1.13,1.5,1.66,33,13),E(M,.27,.92,1.24,1.3,38,21);let R=(I,P)=>_(.24+.058*_c(Cd*I)*P,M*(2.24+.13*rs(Cd*I)*P),1.6);u(a,Mc(14,1,R,T)),m(I=>R(I,1),2,14);for(let I=-2;I<=2;I++){let P=Math.sqrt(1-(I/2.9)**2);m(D=>_(.24+.058*I/2.9,M*(2.24+.13*P*(2*D-1)),2),1.2,4)}}v(o,[[68,88],[69,108],[66,114]]),v(r,[[68,106],[71,111],[71,118],[67,124],[61,126],[56,123],[54,117],[53,109]]),v(a,[[54,114],[52,110],[49,110]]),v(s,[[50.5,108],[50,111.5],[47.5,111.5],[46.5,108]]);for(let M=0;M<12;M++){let T=M%3===0,R=new ht(T?2.6:1.6,T?7:4,2).translate(0,63.5,124.6);u(a,R.rotateZ(M*Cd/12).translate(0,ou,0))}let A=Ti([[47.5,108.5],[38,111],[25,113],[12,114],[0,114.3]],40).translate(0,ou,0);for(let M=0;M<A.attributes.uv.count;M++){let{position:T,uv:R}=A.attributes;R.setXY(M,T.getX(M)/47.5,(T.getY(M)-ou)/47.5)}u(f,A);let S=new Ge(Gt(p),e);for(let M of p)M.dispose();S.name="Guide \u2022 charging perch",S.position.set(.69,1.38,-.38),S.rotation.y=-1.24,S.scale.setScalar(.001),S.castShadow=S.receiveShadow=!0,n.add(S);function w(M,T){let R=T?.alert??0,I=T?.dawn??.5;t.value.set(.16+.07*rs(M*.71)*rs(M*.36),.03+.035*rs(M*.91)-.05*R,.3+.07*au(I,.5,1)-.13*R+.008*_c(M*1.64),1+.25*au(I,.5,1));let P=.82+.1*_c(M*.8);i.value.set(1.3*P,.3*P,-.12*P)}return w(0),{update:w}}var cu=(n,e,t,i)=>[n,e,t,i].map(r=>Math.round(r*1e4)+0).join();function Ai(n,e,t=0,i=0,r=0){return Array.from({length:n},(s,o)=>{let a=r+o*2*Math.PI/n;return[t+e*Math.cos(a),i+e*Math.sin(a)]})}function Ym(n,e,t){let i=e/2/Math.cos(Math.PI/8),r=i*Math.sin(Math.PI/8)*Math.SQRT2,s=-n*e/2,o=[];for(let a=0;a<=n;a++){for(let c of[-.5,.5])o.push({points:Ai(4,r,s+a*e,c*e)});a<n&&o.push({points:Ai(8,i,s+(a+.5)*e,0,Math.PI/8),reach:2})}return qm(qm(Ec(o,t),-e/2,e/2),s,-s,0)}function Ec(n,e){let t=[];for(let{points:a,reach:c=1}of n){let l=a.length,h=a.map(([f,p],u)=>{let[g,v]=a[(u+1)%l],m=Math.hypot(g-f,v-p),d=(g-f)/m,y=(v-p)/m,_=Math.cos(e),x=Math.sin(e);return{x:(f+g)/2,y:(p+v)/2,ahead:[d*_-y*x,y*_+d*x],behind:[-d*_-y*x,-y*_+d*x]}});h.forEach((f,p)=>{let u=h[(p+c)%l],[g,v]=f.ahead,[m,d]=u.behind,y=((u.x-f.x)*d-(u.y-f.y)*m)/(g*d-v*m);t.push({points:[[f.x,f.y],[f.x+y*g,f.y+y*v],[u.x,u.y]],from:cu(f.x,f.y,g,v),to:cu(u.x,u.y,-m,-d),start:cu(f.x,f.y,-g,-v),end:cu(u.x,u.y,m,d)})})}let i=new Map;for(let a of t)i.set(a.from,[a,!1]),i.set(a.end,[a,!0]);let r=new Set;function s(a){let c=[],l;for(;;){let h=i.get(a);if(!h||r.has(h[0]))return{bends:c,last:l,closed:!!h};let[f,p]=h;r.add(f),c.push(f.points[1]),l=f.points[p?0:2],a=p?f.start:f.to}}let o=[];for(let a of t){if(r.has(a))continue;r.add(a);let c=s(a.to);if(c.closed&&c.bends.length){o.push({points:[a.points[1],...c.bends],closed:!0});continue}let l=s(a.start);o.push({closed:!1,points:[l.last??a.points[0],...l.bends.reverse(),a.points[1],...c.bends,c.last??a.points[2]]})}return o}function qm(n,e,t,i=1){let r=[];for(let{points:s,closed:o}of n){let a=f=>f[i]>e-1e-6&&f[i]<t+1e-6;if(o&&s.every(a)){r.push({points:s,closed:o});continue}let c=o?[...s,s[0]]:s;if(o){let f=s.findIndex(p=>!a(p));c=[...s.slice(f),...s.slice(0,f+1)]}let l=[],h=()=>{l.length>1&&r.push({points:l,closed:!1}),l=[]};for(let f=0;f<c.length;f++){let p=c[f],u=c[f+1];if(a(p)&&l.push(p),!u)break;let g=[e,t].map(v=>(v-p[i])/(u[i]-p[i])).filter(v=>v>1e-6&&v<1-1e-6).sort((v,m)=>v-m);for(let v of g)l.push([p[0]+v*(u[0]-p[0]),p[1]+v*(u[1]-p[1])]),l.length>1&&h();!g.length&&!a(u)&&h()}h()}return r}function wc(n){let e=n.map(r=>({...r,crossings:[]})),t=[];e.forEach((r,s)=>{let o=r.points.length-(r.closed?0:1);for(let a=0;a<o;a++)t.push([s,a,r.points[a],r.points[(a+1)%r.points.length]])});for(let r=0;r<t.length;r++){let[s,o,a,c]=t[r],l=c[0]-a[0],h=c[1]-a[1];for(let f=r+1;f<t.length;f++){let[p,u,g,v]=t[f],m=v[0]-g[0],d=v[1]-g[1],y=l*d-h*m;if(Math.abs(y)<1e-9)continue;let _=g[0]-a[0],x=g[1]-a[1],b=(_*d-x*m)/y,E=(_*h-x*l)/y;if(b<1e-5||b>1-1e-5||E<1e-5||E>1-1e-5)continue;let A={at:o+b,strand:s},S={at:u+E,strand:p,other:A};A.other=S,e[s].crossings.push(A),e[p].crossings.push(S)}}for(let r of e)r.crossings.sort((s,o)=>s.at-o.at);let i=[];for(let r of e)if(!(!r.crossings.length||r.crossings[0].over!==void 0)){r.crossings[0].over=!0,i.push(r);for(let s of i){let o=s.crossings.findIndex(l=>l.over!==void 0);s.crossings.forEach((l,h)=>{if(l.over!==void 0)return;l.over=s.crossings[o].over===((h-o)%2===0),l.other.over===void 0&&(l.other.over=!l.over);let f=e[l.other.strand];i.includes(f)||i.push(f)});let a=s.crossings[o];a.other.over===void 0&&(a.other.over=!a.over);let c=e[a.other.strand];i.includes(c)||i.push(c)}i.length=0}return e}function uM(){let e=new Uint8Array(262144),t=317;function i(){return t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296-.5}for(let s=0;s<256;s++){let o=i()*36,a=s*Math.PI*2/256;for(let c=0;c<256;c++){let l=c*Math.PI*2/256,h=o+45*i(),f=Math.sin(3*l+Math.cos(5*a))*Math.sin(7*a+2*Math.sin(l)),p=4*(s*256+c);e[p]=128+h,e[p+1]=190+h+23*f,e[p+3]=255}}let r=new Zt(e,256,256);return r.wrapS=r.wrapT=$t,r.magFilter=St,r.minFilter=Dt,r.generateMipmaps=!0,r.anisotropy=4,r.needsUpdate=!0,r}var hu=`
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
`;function uu(n,e=""){return n.replace("#include <lights_fragment_begin>",ot.lights_fragment_begin.replace("#if ( NUM_DIR_LIGHTS > 0 )",`vec3 lampGlare = reflectedLight.directSpecular, lampWash = reflectedLight.directDiffuse;
#if ( NUM_DIR_LIGHTS > 0 )`).replace("getDirectionalLightInfo( directionalLight, directLight );",`
      getDirectionalLightInfo( directionalLight, directLight );
      directLight.color *= windowSun( vPlace, inverseTransformDirection( directLight.direction, viewMatrix ) );`).replace("#if ( NUM_RECT_AREA_LIGHTS > 0 )",e+`
#if ( NUM_RECT_AREA_LIGHTS > 0 )`))}function fM(n){let e=uM(),t=new pt({vertexColors:!0,metalness:1,roughness:1,roughnessMap:e,bumpMap:e,bumpScale:.3});return t.onBeforeCompile=i=>{Object.assign(i.uniforms,n),i.vertexShader=i.vertexShader.replace("void main() {",`
        attribute vec4 finish;
        varying vec4 vFinish;
        varying vec3 vPlace;
        void main() {
          vFinish = finish;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vPlace = (modelMatrix * vec4(transformed, 1.)).xyz;`),i.fragmentShader=uu(i.fragmentShader.replace("void main() {",`
        uniform float service, siren, homing, daylight;
        uniform vec3 skylight, bounce;
        varying vec4 vFinish;
        varying vec3 vPlace;
        ${hu}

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
        reflectedLight.directDiffuse = lampWash + (reflectedLight.directDiffuse - lampWash) * daylight;`).replace("windowSun( vPlace","hallSun( vPlace")},t}function Pd({half:n,spring:e,radius:t,turn:i,apex:r},s=12,o=12,a=3){let c=n-t,l=Math.cos(i),h=Math.sin(i),f=c+t*l,p=e+t*h,u=-f,g=r-p,v=-(u*u+g*g)/(2*(u*l+g*h)),m=f-v*l,d=p-v*h,y=Math.atan2(r-d,-m),_=[];for(let x=0;x<=s;x++){let b=y+(i-y)*x/s;_.push({x:m+v*Math.cos(b),y:d+v*Math.sin(b),nx:Math.cos(b),ny:Math.sin(b)})}_[0].x=0;for(let x=1;x<=o;x++){let b=i*(1-x/o);_.push({x:c+t*Math.cos(b),y:e+t*Math.sin(b),nx:Math.cos(b),ny:Math.sin(b)})}for(let x=1;x<=a;x++)_.push({x:n,y:e*(1-x/a),nx:1,ny:0});return _}var Id=(n,e)=>Pd({half:n,spring:e-.86*n,radius:.62*n,turn:1.01,apex:e},4,5,1);function lu(){let n=[],e=[],t=[],i=[],r=[],s=[];function o(m,d,y,_,x,b,E,A=1,S=1){n.push(d,y,_),e.push(x,b,E);let w=Math.abs(x),M=Math.abs(b),T=Math.abs(E);return w>=M&&w>=T?t.push(_,y):M>=T?t.push(d,_):t.push(d,y),i.push(m.r,m.g,m.b,A),r.push(m.metal,m.rough,m.service*S,m.siren),n.length/3-1}function a(m,d,y,_,x,b,E=1,A=1){let S=_[0]-d[0],w=_[1]-d[1],M=_[2]-d[2],T=x[0]-y[0],R=x[1]-y[1],I=x[2]-y[2],P=w*I-M*R,D=M*T-S*I,B=S*R-w*T,V=Math.hypot(P,D,B);if(V<1e-9)return;let L=P*b[0]+D*b[1]+B*b[2]<0,G=(L?-1:1)/V;P*=G,D*=G,B*=G;let N=(J,Y)=>typeof J=="number"?J:J[Y],O=o(m,...d,P,D,B,N(E,0),N(A,0));o(m,...y,P,D,B,N(E,1),N(A,1)),o(m,..._,P,D,B,N(E,2),N(A,2)),o(m,...x,P,D,B,N(E,3),N(A,3)),L?s.push(O,O+2,O+1,O,O+3,O+2):s.push(O,O+1,O+2,O,O+2,O+3)}function c(m,d,y,_=1,x=_,b=1,E=1){let A=n.length/3,S=null;d.forEach((w,M)=>{let T=y[M];if(o(m,...w,_,b),o(m,...T,x,E),!M)return;let R=d[M-1],I=y[M-1];if(S===null){let D=T[0]-R[0],B=T[1]-R[1],V=T[2]-R[2],L=I[0]-w[0],G=I[1]-w[1],N=I[2]-w[2],O=(B*N-V*G)*w[3]+(V*L-D*N)*w[4]+(D*G-B*L)*w[5];Math.abs(O)>1e-12&&(S=O<0)}let P=A+2*M;S?s.push(P-2,P+1,P,P-2,P-1,P+1):s.push(P-2,P,P+1,P-2,P+1,P-1)})}function l(m,d,y,_,x,b,E,A="",S=1){let w={r:[[y,_,b],[y,x,b],[y,x,E],[y,_,E],[1,0,0]],l:[[d,_,b],[d,_,E],[d,x,E],[d,x,b],[-1,0,0]],t:[[d,x,b],[d,x,E],[y,x,E],[y,x,b],[0,1,0]],b:[[d,_,b],[y,_,b],[y,_,E],[d,_,E],[0,-1,0]],f:[[d,_,E],[y,_,E],[y,x,E],[d,x,E],[0,0,1]],k:[[d,_,b],[d,x,b],[y,x,b],[y,_,b],[0,0,-1]]};for(let M in w)A.includes(M)||a(m,...w[M],S)}function h(m,d,y,_,x=8,b=!1){let E=[y[0]-d[0],y[1]-d[1],y[2]-d[2]],A=Math.hypot(...E);E.forEach((P,D)=>{E[D]=P/A});let S=Math.abs(E[1])>.9?[1,0,0]:[0,1,0],w=[E[1]*S[2]-E[2]*S[1],E[2]*S[0]-E[0]*S[2],E[0]*S[1]-E[1]*S[0]],M=1/Math.hypot(...w);w.forEach((P,D)=>{w[D]=P*M});let T=[E[1]*w[2]-E[2]*w[1],E[2]*w[0]-E[0]*w[2],E[0]*w[1]-E[1]*w[0]],R=[],I=[];for(let P=0;P<=x;P++){let D=Math.cos(P*2*Math.PI/x),B=Math.sin(P*2*Math.PI/x),V=[0,1,2].map(L=>D*w[L]+B*T[L]);R.push([d[0]+_*V[0],d[1]+_*V[1],d[2]+_*V[2],...V]),I.push([y[0]+_*V[0],y[1]+_*V[1],y[2]+_*V[2],...V])}if(c(m,R,I),b)for(let[P,D]of[[R,-1],[I,1]])for(let B=1;B<x-1;B+=2){let V=E.map(L=>L*D);a(m,P[0].slice(0,3),P[B].slice(0,3),P[B+1].slice(0,3),P[Math.min(B+2,x)].slice(0,3),V)}}function f(m,d,y,_){for(let x=1;x<m.length;x++){let b=m[x-1],E=m[x];if(!E.m)continue;let A=E.x-b.x,S=E.r-b.r,w=Math.hypot(A,S),M=[],T=[];for(let R=0;R<=_;R++){let I=Math.cos(R*2*Math.PI/_),P=Math.sin(R*2*Math.PI/_),D=[S/w,-A/w*P,-A/w*I];M.push([b.x,d+b.r*P,y+(b.z??0)+b.r*I,...D]),T.push([E.x,d+E.r*P,y+(E.z??0)+E.r*I,...D])}c(E.m,M,T,b.shade??1,E.shade??1,E.lit?.[0]??1,E.lit?.[1]??1)}}function p(m,d,y,{faces:_=[-1,1],scale:x=null}={}){for(let b of _){let[E,A]=y[0];for(let[S,w,M,T=1]of y.slice(1)){let R=S-E,I=w-A,P=Math.hypot(R,I),D=[],B=[];m.forEach((V,L)=>{let[G,N]=x?x(V,L):[1,1],O=V.x?V.nx:0,J=V.x?V.ny:1/V.ny,Y=[-V.nx*I/P,-V.ny*I/P,b*R/P];D.push([V.x+E*G*O,V.y+E*G*J,d+b*A*N,...Y]),B.push([V.x+S*G*O,V.y+S*G*J,d+b*w*N,...Y])}),M&&c(M,D,B,T),E=S,A=w}}}function u(m,d,y,_,x,b){let E=d.length,A=I=>{let P=d[(I+E)%E],D=d[(I+1)%E],B=Math.hypot(D[0]-P[0],D[1]-P[1]);return[(P[1]-D[1])/B,(D[0]-P[0])/B]},S=d.map(([I,P,D=0],B)=>{let V=A(!y&&!B?0:B-1),L=A(!y&&B===E-1?B-1:B),G=V[0]+L[0],N=V[1]+L[1],O=Math.hypot(G,N);G/=O,N/=O;let J=x/2/Math.max(.34,G*L[0]+N*L[1]);return[[-1,0],[-.56,1],[.56,1],[1,0]].map(([Y,he])=>_(I+Y*J*G,P+Y*J*N,he*(b+D)))}),[w,M]=d[0],T=_(w,M,0),R=_(w,M,1).map((I,P)=>I-T[P]);for(let I=0;I<(y?E:E-1);I++){let P=S[I],D=S[(I+1)%E];for(let B=0;B<3;B++)a(m,P[B],D[B],D[B+1],P[B+1],R)}}function g(m,d,y,_,x,b){for(let{points:E,closed:A,crossings:S}of d){let w=[],M=E.length-(A?0:1);for(let T=0;T<M;T++){let[R,I]=E[T],[P,D]=E[(T+1)%E.length],B=.72*_/Math.hypot(P-R,D-I);w.push([R,I,0]);let V=0;for(let{at:L,over:G}of S){if(Math.floor(L)!==T)continue;let N=L-T,O=G?b:-b;for(let J of[Math.max(N-B,V+.02),Math.min(N+B,.985)])J<=V||(w.push([R+J*(P-R),I+J*(D-I),O]),V=J)}}A||w.push([...E.at(-1),0]),u(m,w,A,y,_,x)}}function v(){let m=new et,d=n.length/3,y=new Int8Array(4*d);for(let b=0;b<d;b++)for(let E=0;E<3;E++)y[4*b+E]=Math.round(127*e[3*b+E]);let _=new Uint16Array(4*d),x=new Uint8Array(4*d);for(let b=0;b<4*d;b++)_[b]=65535*i[b]+.5,x[b]=255*Math.min(1,r[b])+.5;return m.setIndex(s),m.setAttribute("position",new Pe(n,3)),m.setAttribute("normal",new it(y,4,!0)),m.setAttribute("uv",new Pe(t,2)),m.setAttribute("color",new it(_,4,!0)),m.setAttribute("finish",new it(x,4,!0)),m}return{face:a,strip:c,box:l,rod:h,turned:f,sweep:p,strap:u,weave:g,finish:v}}function Zm(n){let e=new ft;e.name="Perch \u2022 observation gallery";let t={service:{value:1},siren:{value:0},homing:{value:0},daylight:{value:.3},skylight:{value:new Ue},bounce:{value:new Ue}},i=fM(t),r=(U,W,Z,ee=0,q=0)=>{let{r:re,g:se,b:ae}=new Ue(U);return{r:re,g:se,b:ae,metal:W,rough:Z,service:ee/8,siren:q}},s=r(329999,.3,.74),o=r(1713202,.5,.5),a=r(923169,.42,.58),c=r(3556954,.7,.4),l=r(666211,.3,.36),h=r(14721098,.94,.28),f=r(9328176,.85,.4),p=r(16754243,.2,.4,.5),u=r(16752955,.1,.4,4.6),g=r(8117478,.1,.4,1.1),v=r(2821385,.2,.3,0,1),m=(U,W=16752955)=>r(W,.1,.5,U),d={half:7.42,spring:3.6,radius:1.6,turn:1.45,apex:5.57},y=Pd(d,14,12,2),x=Pd({half:7.74,spring:2.3,radius:2.9,turn:1.309,apex:6.05},14,14,5),b=U=>{let W=1;for(;W<x.length-1&&x[W].x<U;)W++;let Z=x[W-1],ee=x[W];return Z.y+(ee.y-Z.y)*(U-Z.x)/(ee.x-Z.x)+.22},E={rise:.66,run:.92,width:Math.hypot(.66,.92)};function A(U,W,Z){let ee=W/E.width,q=-Z*E.run/E.width;return[U.x+(E.rise*ee+q)*U.nx,U.y+(E.rise*ee+q)*U.ny,-7.42+E.run*ee+Z*E.rise/E.width]}let S=lu(),w=lu(),M=lu(),T=lu();function R(){let U=r(16754243,.2,.4,.3);w.sweep(y,-7.7,[[.02,0],[.02,.046,s],[.008,.058,f],[.008,.084,U],[-.006,.1,h],[-.004,.15,a],[.012,.18,f],[0,.2,h],[0,.225,h],[.02,.245,f],[.02,.28,s],[.075,.28,s],[.088,.292,h],[.104,.292,h],[.115,.28,f],[.62,.28,a]]);let W=y.filter(q=>q.y>3.6);for(let[q,re,se,ae,ye]of[[0,.05,f,0,.035],[.05,.085,h,.035,.035],[.085,.12,f,.035,0],[.12,.2,s,0,0],[.2,.214,h,.006,.006],[.214,.93,a,0,0],[.93,.944,h,.006,.006],[.944,1.02,s,0,0],[1.02,1.06,f,0,.04],[1.06,1.1,h,.04,.04],[1.1,1.132,f,.04,0]]){let Se=(F,C)=>W.map(z=>{let Q=(ye-ae)/(re-q),le=E.rise/E.width,X=E.run/E.width,pe=1/Math.hypot(1,Q),ue=-Q*pe;return[...A(z,F,C),z.nx*(ue*le-pe*X),z.ny*(ue*le-pe*X),ue*X+pe*le]});w.strip(se,Se(q,ae),Se(re,ye))}let Z=[],ee=[];for(let q of W){let[re,se]=A(q,E.width,0);Z.push([re,se,-6.47,0,0,-1]),ee.push([re,Math.min(se,re<5.85?b(re):5.2),-6.47,0,0,-1])}w.strip(s,Z,ee);for(let q of[4.35,5.5]){let re=W.findIndex(ye=>ye.x>q),se=W[re],ae=(ye,Se,F)=>A({x:se.x+ye*se.ny,y:se.y-ye*se.nx,nx:se.nx,ny:se.ny},Se,F);w.strap(f,[[-.27,.566],[.27,.566]],!1,ae,.15,.03),w.strap(u,[[-.21,.566],[.21,.566]],!1,ae,.045,.042)}}function I(){let{half:ee,spring:q,radius:re,turn:se,apex:ae}=d,ye=ee-re+re*Math.cos(se),Se=q+re*Math.sin(se),F=-(ye*ye+(ae-Se)**2)/(2*((ae-Se)*Math.sin(se)-ye*Math.cos(se))),C=ye-F*Math.cos(se),z=Se-F*Math.sin(se),Q=(ne,te,de)=>{let xe=(Math.abs(ne)-C)/F,Re=Math.sqrt(1-xe*xe);return A({x:ne,y:z+F*Re,nx:Math.sign(ne)*xe,ny:Re},te+.566,de)},le=[0,-.81,.58],X=ne=>Math.abs(ne)<2.94?.5:.5*(3.48-Math.abs(ne))/(3.48-2.94),pe=[-3.48,-2.94,-2.2,-1.47,-.73,0,.73,1.47,2.2,2.94,3.48];for(let ne=1;ne<pe.length;ne++){let te=pe[ne-1],de=pe[ne];S.face(l,Q(te,-X(te),.012),Q(de,-X(de),.012),Q(de,X(de),.012),Q(te,X(te),.012),le)}let ue=(ne,te,de)=>Q(ne,te,de+.012),ie=[[-2.94,-.5],[0,-.5],[2.94,-.5],[3.48,0],[2.94,.5],[0,.5],[-2.94,.5],[-3.48,0]];S.strap(h,ie,!0,ue,.05,.062),S.strap(f,ie.map(([ne,te])=>[ne*.985,te*.885]),!0,ue,.016,.022),S.weave(h,wc(Ym(7,.84,1.12)),(ne,te,de)=>ue(ne,1.05*te,de),.042,.036,.016);for(let ne of[-1,1])S.strap(f,[[ne*2.955,-.445],[ne*2.955,.445]],!1,ue,.03,.058);for(let ne=-3;ne<=3;ne++){let te=Ai(8,ne?.062:.078,ne*.84,0,Math.PI/8);S.strap(ne?f:h,te,!0,ue,.022,.03),S.face(ne?p:g,...[1,3,5,7].map(de=>ue(...te[de],.012)),le)}for(let ne of[-1,1])S.strap(h,Ai(4,.1,ne*3.16,0),!0,ue,.024,.03)}function P(){S.box(a,-7.5,7.5,0,.284,-8.1,-7.57,"bk"),S.box(c,-7.5,7.5,.262,.312,-8.12,-7.545,"k"),S.box(h,-7.5,7.5,.292,.311,-7.545,-7.522,"k");for(let U=-6;U<=6;U++){let W=U*1.18;S.box(o,W-.55,W+.55,.055,.235,-7.57,-7.525,"kb"),S.box(f,W-.16,W+.16,.1,.18,-7.525,-7.5,"k"),S.box(u,W-.132,W+.132,.122,.158,-7.5,-7.485,"k")}for(let[U,W,Z,ee]of[[.99,.038,h,20],[.923,.016,f,8],[.48,.017,c,8]])S.rod(Z,[-7.78,U,-7.35],[7.78,U,-7.35],W,ee);for(let U=-5;U<=5;U++){let W=U*1.516;S.rod(o,[W,0,-7.35],[W,.982,-7.35],.032,8);for(let[Z,ee,q,re]of[[0,.035,.11,a],[.035,.1,.066,c],[.14,.026,.07,h],[.87,.1,.046,f]])S.rod(re,[W,Z,-7.35],[W,Z+ee,-7.35],q,10,Z<.87);S.rod(f,[W-.058,.99,-7.35],[W+.058,.99,-7.35],.048,14);for(let Z of[-1,1])S.rod(h,[W+Z*.046,.99,-7.35],[W+Z*.067,.99,-7.35],.052,16,!0)}}function D(U,W,Z){let ee=({y:q,x:re})=>{let se=Math.exp(-(((q-4.3)/1.25)**2)),ae=Math.max(0,1-q/.9);return[.86+.75*se*(re>4?1:0)+.1*ae,1+.28*ae*ae-.2*Math.max(0,1-re/7)]};if(U.sweep(x,W,[[.055,0],[.055,.042,s,.5],[.012,.056,f],[0,.07,h],[0,.088,h],[.012,.1,f],[.012,.2,o],[.045,.252,c],[.05,.262,h],[.07,.262,h],[.08,.25,s,.5],[.1,.25,s,.5],[.108,.268,f],[.36,.268,o],[.372,.25,s,.5],[.392,.25,h],[.402,.232,s,.5],[.72,.2,a,.7]],{scale:ee}),U.box(f,7.735,7.8,.92,2.2,W-.058,W+.058,"r"),U.box(u,7.726,7.74,1,2.12,W-.017,W+.017,"r"),U.box(c,7.7,8.05,0,.13,W-.4,W+.4,"br"),U.box(h,7.712,8.05,.13,.152,W-.385,W+.385,"br"),!!Z)for(let q=1;q<x.length;q++){let re=x[q-1],se=x[q],ae=Math.hypot(se.x-re.x,se.y-re.y),ye=Math.max(1,Math.round(ae/.42));for(let Se=0;Se<ye;Se++){let F=(Se+.16)/ye,C=(Se+.84)/ye;if(re.y+(se.y-re.y)*F<.3)continue;let[z,Q]=ee(re),[le,X]=ee(se);for(let pe of[-1,1]){let ue=(ne,te)=>{let de=z+(le-z)*ne,xe=Q+(X-Q)*ne,Re=re.nx+(se.nx-re.nx)*ne,Ae=re.ny+(se.ny-re.ny)*ne;return[re.x+(se.x-re.x)*ne+te*de*Re,re.y+(se.y-re.y)*ne+te*de*Ae,W+pe*(.268*xe+.006)]},ie=.1/ae;U.face(v,ue(F,.17),ue(C,.17),ue(C+ie,.235),ue(F+ie,.235),[0,0,pe])}}}}let B=[[0,0],[.02,.3],[.09,.58],[.24,.82],[.5,1]];function V(U,W,Z,ee){let q=(Z-W)/ee,re=.28,se=.27,ae=m(2.6,3021586);for(let ye=0;ye<3;ye++){let Se=7.98-ye*se,F=Se-se,C=3.2+ye*re,z=C+re,Q=X=>Se-se*(1-Math.sqrt(Math.max(0,1-X*X))),le=ye%2?ee+1:ee;for(let X=0;X<le;X++){let pe=W+(X-ye%2/2)*q;for(let ue of[0,1]){let ie=ne=>Math.min(Z,Math.max(W,pe+(ue?1-ne:ne)*q));if(!(Math.abs(ie(0)-ie(.5))<1e-6)){for(let ne=1;ne<B.length;ne++){let[te,de]=B[ne-1],[xe,Re]=B[ne],Ae=C+de*re*.93,Ne=C+Re*re*.93;U.face(ae,[F,Ae,ie(te)],[F,Ne,ie(xe)],[Q(Re),Ne,ie(.5)],[Q(de),Ae,ie(.5)],[-1,.2,0],[1,1,.5,.5],[.06,.06,(1-Re)**2,(1-de)**2]),U.face(o,[F,Ae,ie(te)],[F,Ne,ie(xe)],[F,z,ie(xe)],[F,z,ie(te)],[-1,0,0],[.7,.7,1,1]);let j=Ee=>Ee-.055*(1-Ee);te&&U.face(f,[F-.004,Ae,ie(te)],[F-.004,Ne,ie(xe)],[F-.004,Ne+.016,ie(j(xe))],[F-.004,Ae+.008,ie(j(te))],[-1,0,0])}U.face(ae,[F,C,ie(0)],[Se,C,ie(.5)],[Se,C,ie(0)],[Se,C,ie(0)],[0,-1,0],.8,[.1,.5,.3,.3]),!ue&&ie(0)>W&&U.box(h,F-.012,F+.016,C-.02,C+.03,ie(0)-.012,ie(0)+.012,"r")}}}}}function L(U,W,Z,ee,q){V(U,W,Z,ee),U.box(o,7.1,8.42,4.04,4.16,W,Z,"r"),U.box(h,7.088,7.1,4.16-.034,4.16-.012,W,Z,"r"),U.box(f,7.088,7.1,4.052,4.064,W,Z,"r");let se=Math.max(2,Math.round((Z-W)/.82));for(let C=0;C<=se;C++){let z=W+.05+(Z-W-.1)*C/se;U.rod(c,[7.16,4.16,z],[7.16,4.16+.92,z],.015,6),U.box(f,7.125,7.195,4.16,4.16+.04,z-.035,z+.035,"b"),C&&C%2&&U.box(u,7.078,7.09,4.082,4.108,z-.12,z+.12,"r")}for(let[C,z,Q]of[[.92,.024,h],[.62,.011,f],[.32,.011,f]])U.rod(Q,[7.16,4.16+C,W+.03],[7.16,4.16+C,Z-.03],z,6);U.face(a,[8.34,4.16,W],[8.34,4.16,Z],[8.34,6.4,Z],[8.34,6.4,W],[-1,0,0]);let ae=Math.max(2,Math.round((Z-W)/.8));for(let C=1;C<ae;C++){let z=W+(Z-W)*C/ae;Math.abs(z-q)>.55&&U.box(o,8.28,8.34,4.16,6.2,z-.03,z+.03,"rb")}let ye=Id(.36,1.72),Se=m(1),F=C=>.06+.78*(C/1.72)**2;for(let C of[-1,1])for(let z=1;z<ye.length;z++){let Q=ye[z-1],le=ye[z],X=(pe,ue,ie)=>[ue,4.16+pe.y+ie*(pe.x?pe.ny:1),q+C*(pe.x+(pe.x?ie*pe.nx:0))];for(let[pe,ue]of z===ye.length-1?[[0,.33],[.33,.66],[.66,1]]:[[0,1]]){let ie={...Q,y:le.y+(Q.y-le.y)*ue},ne={...le,y:le.y+(Q.y-le.y)*pe};U.face(Se,X(ie,8.33,0),X(ne,8.33,0),[8.33,4.16+ne.y,q],[8.33,4.16+ie.y,q],[-1,0,0],.5,[F(ie.y),F(ne.y),F(ne.y)*1.25,F(ie.y)*1.25])}U.face(f,X(Q,8.3,0),X(le,8.3,0),X(le,8.3,.06),X(Q,8.3,.06),[-1,0,0])}for(let C of[q-.18,q,q+.18])U.box(a,8.29,8.33,4.16,4.16+1.66,C-.01,C+.01,"rb");U.box(a,8.29,8.33,4.16+.82,4.16+.85,q-.36,q+.36,"r"),U.face(s,[5.95,5.36,W],[5.95,5.36,Z],[8.42,6.34,Z],[8.42,6.34,W],[0,-1,0],.35)}function G(){w.box(s,7.99,8.42,3.2,6.4,-3.99,-3.45,"rl"),w.face(s,[8.42,3.2,-7.42],[8.42,3.2,-3.4],[8.42,6.42,-3.4],[8.42,6.42,-7.42],[-1,0,0],.5),w.face(a,[7.47,3.2,-7.36],[8.42,3.2,-7.36],[8.42,6.42,-7.36],[7.47,6.42,-7.36],[0,0,1],.7),w.face(s,[0,6.42,-7.4],[8.42,6.42,-7.4],[8.42,6.42,-3.4],[0,6.42,-3.4],[0,-1,0],.5),M.face(s,[0,6.42,-3.5],[8.42,6.42,-3.5],[8.42,6.42,3.84],[0,6.42,3.84],[0,-1,0],.5),M.face(s,[8.42,0,-3.99],[8.42,0,3.84],[8.42,6.42,3.84],[8.42,6.42,-3.99],[-1,0,0],.5),M.face(s,[7.98,3.2,1.45],[8.42,3.2,1.45],[8.42,3.2,3.84],[7.98,3.2,3.84],[0,-1,0],.5);for(let Z of[1.46,1.98])M.box(a,7.95,8.42,0,6.4,Z-.012,Z+.012,"rtb");let U=[],W=[];for(let Z of y){let[ee,q]=A(Z,E.width,0);U.push([ee,q,-6.52,0,0,1]),W.push([ee+(8.42-ee)*Z.nx,q+(6.42-q)*Z.ny,-6.52,0,0,1])}w.strip(s,U.slice(0,26),W.slice(0,26),.5)}function N(U,W,Z,ee,q){for(let[ae,ye]of ee)for(let Se=0;Se<q;Se++){let F=W+(Z-W)*Se/q,C=W+(Z-W)*(Se+1)/q,z=(X,pe,ue=0)=>[X,b(X)+ue,pe],Q=(X,pe)=>[z(ae+X,F+X,pe),z(ye-X,F+X,pe),z(ye-X,C-X,pe),z(ae+X,C-X,pe)],le=[[Q(0,0),Q(.1,0),o,1],[Q(.1,0),Q(.114,.004),h,.8],[Q(.114,.004),Q(.15,.06),a,.8],[Q(.15,.06),Q(.24,.06),o,.7],[Q(.24,.06),Q(.27,.11),a,.5]];for(let[X,pe,ue,ie]of le)for(let ne=0;ne<4;ne++)U.face(ue,X[ne],X[(ne+1)%4],pe[(ne+1)%4],pe[ne],[0,-1,0],ie);U.face(a,...Q(.27,.11),[0,-1,0],.8)}let re=b(5.85);U.box(o,5.74,5.98,re-.2,re+.12,W,Z,"tfk"),U.box(h,5.728,5.74,re-.17,re-.15,W,Z,"rfk"),U.box(f,5.76,5.96,re-.214,re-.2,W,Z,"tfk");let se=Math.round((Z-W)/.95);for(let ae=0;ae<se;ae++){let ye=W+(Z-W)*(ae+.5)/se;U.box(u,5.835,5.885,re-.222,re-.213,ye-.11,ye+.11,"t")}}function O(U,W,Z,ee,q,re,se=a){let ae=new vt([[Z,0],[ee,0],[ee,q],[Z,q]].map(C=>new _e(...C)));for(let C of re)ae.holes.push(new Dn(C.map(z=>new _e(...z))));let ye=new ki(ae),Se=ye.attributes.position,F=ye.index;for(let C=0;C<F.count;C+=3){let[z,Q,le]=[0,1,2].map(X=>{let pe=F.getX(C+X);return[W,Se.getY(pe),Se.getX(pe)]});U.face(se,z,Q,le,le,[-1,0,0])}ye.dispose()}function J(U,W,Z,ee,q=.12){let re=Id(Z,ee-q),se=re.map(C=>[W+C.x,q+C.y]).concat(re.slice(1).reverse().map(C=>[W-C.x,q+C.y]));for(let C of[-1,1])for(let z=1;z<re.length;z++){let Q=re[z-1],le=re[z],X=(pe,ue,ie=0)=>[ue,q+pe.y+ie*(pe.x?pe.ny:1),W+C*(pe.x+(pe.x?ie*pe.nx:0))];U.face(o,X(Q,7.98),X(le,7.98),X(le,8.32),X(Q,8.32),[-1,-Y(Q),-C*Y(Q)],[1,1,.4,.4]),U.face(h,X(Q,7.972),X(le,7.972),X(le,7.972,.022),X(Q,7.972,.022),[-1,0,0]),U.face(f,X(Q,7.975,.05),X(le,7.975,.05),X(le,7.975,.062),X(Q,7.975,.062),[-1,0,0])}let ae=[0,.12,.3,.6,1.05,1.7,ee-q],ye=m(4.6,2758411),Se=C=>1.5*Math.exp(-2.1*C);for(let C=1;C<ae.length;C++)for(let z of[-1,1]){let Q=ae[C-1],le=ae[C];U.face(ye,[8.32,q+Q,W],[8.32,q+Q,W+z*Z],[8.32,q+le,W+z*Z],[8.32,q+le,W],[-1,0,0],[.7,.3,.3,.7],[Se(Q),.35*Se(Q),.35*Se(le),Se(le)])}U.box(h,8.306,8.32,q+.3,1.84,W-.008,W+.008,"r");let F=(C,z,Q)=>[8.318-Q,2.02+z,W+C];U.strap(h,Ai(8,.13,0,0,Math.PI/8),!0,F,.018,.02);for(let C of[0,Math.PI/4])U.strap(f,Ai(4,.118,0,0,C),!0,F,.014,.014+.004*C);return U.box(f,7.965,8.3,q,q+.045,W-Z,W+Z,"rb"),U.box(u,7.95,7.972,q+.155,q+.195,W-Z*.74,W+Z*.74,"r"),U.box(a,7.955,8.02,q+.045,q+.14,W-Z,W+Z,"rb"),se}let Y=U=>U.ny>.02?U.ny:.02;function he(){let ee=Array.from({length:48},(F,C)=>{let z=C*Math.PI/24;return[-5.73+1.52*Math.cos(z),1.52+1.515*Math.sin(z)]});O(w,7.98,-7.44,-3.98,3.2,[ee]),w.turned([{x:7.98,r:1.7},{x:7.95,r:1.69,m:f},{x:7.95,r:1.665,m:h},{x:7.965,r:1.655,m:s,shade:.5},{x:7.965,r:1.635,m:s,shade:.5},{x:7.87,r:1.625,m:f},{x:7.845,r:1.6,m:h},{x:7.845,r:1.575,m:h},{x:7.862,r:1.56,m:s,shade:.5},{x:7.862,r:1.47,m:l},{x:7.845,r:1.455,m:h},{x:7.85,r:1.43,m:h},{x:7.9,r:1.415,m:f},{x:7.965,r:1.415,m:s,shade:.4},{x:7.965,r:1.32,m:s,shade:.3}],1.52,-5.73,56);for(let F=0;F<16;F++){let C=(F+.5)*Math.PI/8,z=1.52+1.515*Math.sin(C),Q=-5.73+1.515*Math.cos(C);z<.03||w.rod(h,[7.862,z,Q],[7.846,z,Q],.021,6,!0)}let q=12,re=7,se=4,ae=m(1.1,8014370);for(let F=0;F<q;F++){let C=(X,pe)=>{let ue=(F+X*1.02)*2*Math.PI/q+.95*pe,ie=1.41-.27*pe**.8-.075*X;return[7.95+1.15*pe,1.52+ie*Math.sin(ue),-5.73+ie*Math.cos(ue),ue]},z=(X,pe)=>{let ue=C(X,pe),ie=C(X+.02,pe),ne=C(X,pe+.02),te=[ie[0]-ue[0],ie[1]-ue[1],ie[2]-ue[2]],de=[ne[0]-ue[0],ne[1]-ue[1],ne[2]-ue[2]],xe=[te[1]*de[2]-te[2]*de[1],te[2]*de[0]-te[0]*de[2],te[0]*de[1]-te[1]*de[0]],Ae=(xe[1]*Math.sin(ue[3])+xe[2]*Math.cos(ue[3])>0?-1:1)/Math.hypot(...xe);return[ue[0],ue[1],ue[2],xe[0]*Ae,xe[1]*Ae,xe[2]*Ae]};for(let X=0;X<se;X++){let pe=X/se,ue=(X+1)/se,ie=[],ne=[];for(let te=0;te<=re;te++)ie.push(z(pe,te/re)),ne.push(z(ue,te/re));w.strip(X===se-1?h:f,ie,ne,.45+.5*pe,.45+.5*ue)}let Q=[],le=[];for(let X=0;X<=re;X++){let pe=X/re,ue=C(1,pe),ie=ue[3],ne=[0,Math.cos(ie),-Math.sin(ie)];Q.push([ue[0],ue[1],ue[2],...ne]);let te=1.41-.27*pe**.8+.004;le.push([ue[0],1.52+te*Math.sin(ie),-5.73+te*Math.cos(ie),...ne])}w.strip(ae,Q,le,.9)}let ye=F=>-.82*tt.smoothstep(F,8.6,14.6),Se=[{x:9.1,r:1.14,z:ye(9.1)}];for(let F=0;F<7;F++){let C=9.28+F*.86,z=.92**F,Q=.8**F,le=(X,pe,ue,ie=1)=>Se.push({x:C+X,r:pe,m:ue,z:ye(C+X),shade:ie});le(0,1.15,a,.5*z),le(.02,1.04,f,z),le(.03,1.02,h,z),le(.16,1.02,f,.7*z),le(.18,1.06,s,.4),le(.185,1.1,m(3.2*Q),1),le(.2,1.15,s,.5),Se.push({x:C+.56,r:1.15,m:m(4.4*Q,3350543),z:ye(C+.56),shade:.4*z,lit:[1,.1]})}Se.push({x:15.3,r:1.1,m:s,z:ye(15.3),shade:.3},{x:15.3,r:.62,m:a,z:ye(15.3),shade:.5},{x:15.3,r:.57,m:p,z:ye(15.3)},{x:15.3,r:.01,m:s,z:ye(15.3),shade:.5}),w.turned(Se,1.52,-5.73,40);for(let F=0;F<8;F++){let C=9+F*.78,z=C+.78,Q=-5.73+ye(C),le=-5.73+ye(z),X=.78;w.face(a,[C,X,Q-.86],[z,X,le-.86],[z,X,le+.86],[C,X,Q+.86],[0,1,0],.9-.08*F);for(let pe of[-1,1])w.face(m(1.5*.82**F),[C,X+.004,Q+pe*.62],[z,X+.004,le+pe*.62],[z,X+.004,le+pe*.65],[C,X+.004,Q+pe*.65],[0,1,0])}w.face(f,[9,.6,-5.73-.86],[9,.78,-5.73-.86],[9,.78,-5.73+.86],[9,.6,-5.73+.86],[-1,0,0])}function fe(){let U=[-2.96,.96].map(W=>J(M,W,.33,2.72));O(M,7.98,-3.46,1.46,3.2,U);for(let W of[-3.42,-2.5,.5,1.42])M.box(o,7.94,7.98,0,3.2,W-.03,W+.03,"rb")}function K(){M.face(s,[8.4,0,1.98],[8.4,0,3.66],[8.4,3.2,3.66],[8.4,3.2,1.98],[-1,0,0]),M.face(a,[7.98,0,3.66],[8.4,0,3.66],[8.4,3.2,3.66],[7.98,3.2,3.66],[0,0,-1],[1,.4,.4,1]),M.box(o,7.93,8.4,0,.3,1.98,3.66,"rb"),M.box(h,7.922,7.93,.262,.278,1.98,3.66,"r"),[[2.2,.07,c],[2.4,.05,f],[2.55,.05,f],[3.38,.085,c]].forEach(([Z,ee,q])=>{M.rod(q,[8.2,.3,Z],[8.2,3.2,Z],ee,10);for(let re of[.5,1.5,2.5])M.rod(h,[8.2,re,Z],[8.2,re+.035,Z],ee+.014,10,!0)});for(let Z=0;Z<13;Z++){let ee=.62+Z*.17;M.face(a,[8.1,ee,2.72],[8.1,ee,3.2],[8.3,ee+.13,3.2],[8.3,ee+.13,2.72],[-1,1,0],[.9,.9,.15,.15])}for(let Z of[2.7,3.22])M.box(c,8.06,8.32,.5,2.86,Z-.02,Z+.02,"rb");M.box(f,7.915,7.93,.1,.2,2.5,3.14,"r"),M.box(u,7.905,7.916,.13,.17,2.58,3.06,"r")}function $(){M.box(a,4.5,8.4,0,5.52,3.835,4.165,"bt"),M.box(a,0,8.4,5.5,6.34,3.835,4.165,"tl");let U=[];for(let ae=0;ae<=10;ae++){let ye=Math.PI/2*(1-ae/10);U.push({x:3.94+.584*Math.cos(ye),y:4.94+.584*Math.sin(ye),nx:Math.cos(ye),ny:Math.sin(ye)})}for(let ae=1;ae<=U.length-1;ae++){let ye=U[ae-1],Se=U[ae];for(let F of[-1,1])M.face(a,[ye.x,ye.y,4+F*.165],[Se.x,Se.y,4+F*.165],[4.6,5.6,4+F*.165],[4.6,5.6,4+F*.165],[0,0,F])}let W=[{x:0,y:5.524,nx:0,ny:1},...U,{x:4.524,y:0,nx:1,ny:0}];M.sweep(W,4,[[.03,0],[.03,.05,s],[.01,.066,f],[.01,.08,p],[0,.096,h],[.004,.18,o],[.03,.232,c],[.034,.244,h],[.052,.244,h],[.066,.23,s],[.09,.23,s],[.1,.246,f],[.27,.246,o],[.29,.22,h],[.3,.16,s]]);let Z=3.72,ee=Id(1.02,4.25),q=6.42;M.face(o,[4.8,0,3.835],[4.8,5.5,3.835],[8,5.5,3.835],[8,0,3.835],[0,0,-1],.8);for(let ae of[-1,1])for(let ye=1;ye<ee.length;ye++){let Se=ee[ye-1],F=ee[ye],C=(z,Q,le)=>[q+ae*(z.x+(z.x?Q*z.nx:0)),.16+z.y+Q*(z.x?z.ny:1),le];M.face(a,C(Se,0,3.83),C(F,0,3.83),C(F,.09,Z),C(Se,.09,Z),[0,0,-1],[.5,.5,1,1]),M.face(h,C(Se,.09,Z),C(F,.09,Z),C(F,.112,Z),C(Se,.112,Z),[0,0,-1]),M.face(o,C(Se,.112,Z),C(F,.112,Z),C(F,.22,Z+.03),C(Se,.22,Z+.03),[0,0,-1]),M.face(a,C(Se,0,3.832),C(F,0,3.832),[q,.16+F.y,3.832],[q,.16+Se.y,3.832],[0,0,-1],[.5,.5,1,1])}let re=(ae,ye,Se)=>[q+ae,2.55+ye,3.83-Se],se=[[-.62,-1.9],[.62,-1.9],[.62,.62],[0,1.18],[-.62,.62]];M.strap(h,se,!0,re,.02,.02),M.strap(f,se.map(([ae,ye])=>[ae*.9,ye*.96]),!0,re,.012,.012),M.weave(h,wc(Ec([{points:Ai(8,.5),reach:3}],1.12)),re,.03,.026,.01),M.strap(f,Ai(8,.56),!0,re,.02,.02),M.box(f,q-.045,q+.045,.95,1.85,3.8,3.832,"f"),M.box(u,q-.014,q+.014,1.02,1.78,3.788,3.8,"f"),M.box(o,4.85,8,0,.16,3.66,3.835,"fb"),M.box(h,4.85,8,.16,.176,3.67,3.835,"fb");for(let ae=0;ae<=4;ae++){let ye=ae*.87-.305,Se=ae*.87+.305;M.box(s,Math.max(0,ye-.05),Se+.05,5.93,6.05,3.78,3.835,"f"),M.box(ae?g:u,Math.max(0,ye),Se,5.974,6.008,3.765,3.78,"f")}}function me(){let q=[0,-1,0],re=(X,pe,ue)=>[X,6.24-ue,-1+pe],se=(X,pe)=>[X*Math.cos(pe*2*Math.PI/64),X*Math.sin(pe*2*Math.PI/64)],ae=new vt([[-2.3,-2.46],[2.3,-2.46],[2.3,2.46],[-2.3,2.46]].map(X=>new _e(...X)));ae.holes.push(new Dn(Array.from({length:64},(X,pe)=>new _e(...se(2.24,pe)))));let ye=new ki(ae),Se=ye.attributes.position;for(let X=0;X<ye.index.count;X+=3){let[pe,ue,ie]=[0,1,2].map(ne=>{let te=ye.index.getX(X+ne);return[Se.getX(te),6.05,-1+Se.getY(te)]});T.face(a,pe,ue,ie,ie,q)}ye.dispose();let F=X=>{for(let pe=1;pe<X.length;pe++){let[ue,ie]=X[pe-1],[ne,te,de,xe]=X[pe],Re=ne-ue,Ae=te-ie,Ne=Math.hypot(Re,Ae),j=[],Ee=[];for(let Ce=0;Ce<=64;Ce++){let[Be,Te]=se(1,Ce),we=[Be*Ae/-Ne,Re/Ne,Te*Ae/-Ne];j.push([ue*Be,ie,-1+ue*Te,...we]),Ee.push([ne*Be,te,-1+ne*Te,...we])}T.strip(de,j,Ee,xe??1)}};F([[2.3,6.05],[2.29,5.98,f],[2.25,5.96,h],[2.21,5.98,h],[2.19,6.03,s,.5],[2.17,6.03,p],[2.15,6,h],[2.12,6,h],[2.1,6.05,f],[2.1,6.24,a,.6],[1.2,6.24,l,.6],[.5,6.24,l,1]]);let C=Ai(16,2.09/Math.cos(Math.PI/16));T.weave(h,wc(Ec([{points:C,reach:5}],1.1)),re,.062,.06,.024);let z=Ai(16,1,0,0,Math.PI/16);T.weave(f,wc(Ec([{points:z,reach:4}],1)),re,.036,.04,.014);let Q=m(.24);for(let X=0;X<16;X++){let pe=X*Math.PI/8,ue=1.8*Math.cos(pe),ie=1.8*Math.sin(pe),ne=Ai(8,.074,ue,ie,pe);T.strap(f,ne,!0,re,.02,.034),T.face(Q,...[1,3,5,7].map(te=>re(...ne[te],.012)),q)}F([[.52,6.24],[.5,6.24-.07,f],[.46,6.24-.1,h],[.43,6.24-.09,h],[.4,6.24-.02,s,.5],[.33,6.24-.02,s,.5],[.31,6.24-.16,f],[.27,6.24-.19,h],[.24,6.24-.18,h]]);let le=[];for(let X of[.24,.13,.001])le.push(Array.from({length:25},(pe,ue)=>{let ie=ue*Math.PI/12;return[X*Math.cos(ie),6.24-.18+.05*(X/.24)**2,-1+X*Math.sin(ie),0,-1,0]}));T.strip(m(3),le[0],le[1],1,1,.2,.6),T.strip(m(3),le[1],le[2],1,1,.6,1)}G(),R(),I(),P(),he(),L(w,-7.3,-3.99,10,-5.45),N(w,-6.45,-3.99,[[0,1.95],[1.95,3.9],[3.9,5.85]],2),D(w,-3.72,!0),fe(),L(M,-3.45,1.45,15,-1),N(M,-3.45,1.45,[[2.3,4.05],[4.05,5.85]],4),D(M,1.72,!1),L(M,1.99,3.7,5,2.86),N(M,1.99,3.84,[[0,1.95],[1.95,3.9],[3.9,5.85]],1),K(),$(),me();for(let[U,W,Z]of[["window",S],["bow",w,!0],["stern",M,!0],["rosette",T]]){let ee=W.finish();for(let q of Z?[1,-1]:[1]){let re=new Ge(ee,i);re.name="Gallery \u2022 "+U,re.scale.x=q,re.receiveShadow=!0,e.add(re)}}n.add(e);let be=new Ue(.05,.1,.24),Me=new Ue(.2,.25,.42),Ie=new Ue(1.15,.62,.26),Xe=new Ue(.34,.17,.06);return e.update=(U,{dawn:W,alert:Z,homing:ee=0})=>{let q=Math.max(0,2*W-1);t.service.value=1-.86*Z-.15*q,t.siren.value=Z,t.homing.value=ee,t.daylight.value=.3+.8*q,W<.5?t.skylight.value.lerpColors(be,Me,2*W):t.skylight.value.lerpColors(Me,Ie,q),t.bounce.value.copy(Xe).multiplyScalar(q)},e.update(0,{dawn:.5,alert:0}),e}var je=Math.PI,Wt=k,{lerp:Ze,clamp:ei,smoothstep:an}=tt,du=40,Ld=null;function dM(){if(Ld)return Ld;let n=512,e=20,t=new Uint8Array(n*n*2),i=83,r=()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296,s=Float32Array.from({length:e*e*2},()=>.12+.76*r()),o=new Float32Array(18);for(let c=0;c<n;c++){let l=58*r(),h=c*2*je/n,f=-1;for(let p=0;p<n;p++){let u=81,g=81,v=p*e/n,m=c*e/n,d=Math.floor(v);if(d!==f){f=d;for(let b=0;b<9;b++){let E=d+b%3-1,A=Math.floor(m)+Math.floor(b/3)-1,S=2*((E+e)%e+e*((A+e)%e));o[2*b]=E+s[S],o[2*b+1]=A+s[S+1]}}for(let b=0;b<18;b+=2){let E=v-o[b],A=m-o[b+1],S=E*E+A*A;S<u?(g=u,u=S):S<g&&(g=S)}let y=p*2*je/n,_=.5+.5*Math.sin(y+1.7*Math.sin(h))*Math.cos(2*h+Math.sin(3*y)),x=2*(c*n+p);t[x]=255-l-26*r(),t[x+1]=255-255*Math.max(0,1-(Math.sqrt(g)-Math.sqrt(u))*15)*(.12+.88*_*_)}}let a=new Zt(t,n,n,Zr);return a.wrapS=a.wrapT=$t,a.generateMipmaps=!0,a.minFilter=Dt,a.magFilter=St,a.anisotropy=4,a.needsUpdate=!0,Ld=a,a}function Tc(n){let e=Array.from({length:du},()=>new ct),t=Array.from({length:du},()=>new ct),i={};return Object.entries(n).forEach(([r,[s,o,a,c=0,l=0,h=0]],f)=>{let{r:p,g:u,b:g}=new Ue(s);e[f].set(p,u,g,h),t[f].set(o,a,c,l),i[r]=f}),{slot:i,paint:e,trait:t}}var pM=ot.lights_fragment_begin.replace("#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )","#if 0").replace("getDirectionalLightInfo( directionalLight, directLight );",`getDirectionalLightInfo( directionalLight, directLight );
    #ifdef BAY
      directLight.color *= doorway( directLight.direction );
    #endif`),jm=`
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
`,Qm=`
  #include <begin_vertex>
  #ifdef TURNS
    transformed.xy = hub() + turned(transformed.xy - hub());
  #endif
`;function mM(n){n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
    ${jm}
    uniform vec4 paint[${du}], trait[${du}];
    varying vec4 vPaint, vTrait;
    varying vec3 vTone, vSpot;
    varying vec2 vGrain;
  `).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
    #ifdef TURNS
      objectNormal.xy = turned(objectNormal.xy);
    #endif
  `).replace("#include <begin_vertex>",Qm).replace("#include <fog_vertex>",`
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
  `).replace("#include <lights_fragment_begin>",`${pM}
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
  `)}function Ac(n,e,{bay:t=!1,overlay:i=null,turns:r=0}={}){let s=new pt(i?{transparent:!0,depthWrite:!1}:{});return t&&(s.defines.BAY=""),i&&(s.defines.OVERLAY=""),r&&(s.defines.TURNS=r),s.grain=i||dM(),s.onBeforeCompile=o=>{Object.assign(o.uniforms,e,{paint:{value:n.paint},trait:{value:n.trait},grain:{value:s.grain}}),mM(o)},s}function e1(n,e){let t=new Fo({depthPacking:Dh});return t.defines={TURNS:e},t.onBeforeCompile=i=>{Object.assign(i.uniforms,n),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
      ${jm}`).replace("#include <begin_vertex>",Qm)},t}var gM=(()=>{let n=[],e=[];for(let s=0;s<8;s++)n.push([s&1?1:-1,s&2?1:-1,s&4?1:-1]);let t=(s,o)=>n[s].map((a,c)=>a*(c===o?1:.8));function i(...s){let[o,a,c]=s.map(([h,f])=>new Wt(...t(h,f)));a.clone().sub(o).cross(c.clone().sub(o)).dot(o)<0&&s.reverse(),e.push(...s.map(([h,f])=>3*h+f))}function r(s,o,a,c){i(s,o,a),i(o,c,a)}for(let s=0;s<3;s++){let o=1<<(s+1)%3,a=1<<(s+2)%3,c=1<<s;for(let f of[0,c])r([f,s],[f+o,s],[f+a,s],[f+o+a,s]);let l=(s+1)%3,h=(s+2)%3;for(let f of[0,o,a,o+a])r([f,l],[f,h],[f+c,l],[f+c,h])}for(let s=0;s<8;s++)i([s,0],[s,1],[s,2]);return e})(),qe=(n,e,t)=>Array.from({length:t+1},(i,r)=>n+(e-n)*r/t);function Cr(n,e){let t=n.length,i=new Float64Array(t),r=new Float64Array(t);for(let s=1;s<t-1;s++){let o=n[s]-n[s-1],a=n[s+1]-n[s],c=6*((e[s+1]-e[s])/a-(e[s]-e[s-1])/o),l=2*(o+a)-o*r[s-1];r[s]=a/l,i[s]=(c-o*i[s-1])/l}for(let s=t-2;s>0;s--)i[s]-=r[s]*i[s+1];return s=>{let o=0;for(;o<t-2&&s>n[o+1];)o++;let a=n[o+1]-n[o],c=ei((s-n[o])/a,0,1),l=1-c;return l*e[o]+c*e[o+1]+((l**3-l)*i[o]+(c**3-c)*i[o+1])*a*a/6}}function Rc(n){let e=[],t={frame:new ke,bake:null,axle:0},i=new Wt,r=new Wt;function s(y,_,{at:x=null,spin:b=null,matrix:E=null,shade:A=1,lamp:S=1,fine:w=0}={}){let M=n.slot[y];if(M===void 0)throw new RangeError("Unknown finish "+y);_.index||_.setIndex([...Array(_.attributes.position.count).keys()]);let T=new ke;if(b&&T.makeRotationFromEuler(new hn(...b)),E&&T.multiply(E),x&&T.setPosition(...x),T.premultiply(t.frame),_.applyMatrix4(T),T.determinant()<0){let{array:D}=_.index;for(let B=0;B<D.length;B+=3)[D[B],D[B+1]]=[D[B+1],D[B]]}let{position:R,normal:I}=_.attributes,P=new Uint8Array(R.count*4);for(let D=0;D<R.count;D++){let B=typeof A=="number"?A:A[D],V=typeof S=="number"?S:S[D];if(t.bake){let[L,G]=t.bake(i.fromBufferAttribute(R,D),r.fromBufferAttribute(I,D));B*=L,V*=G}P.set([M,255*ei(B,0,1),255*ei(V,0,1),w||t.axle],4*D)}_.setAttribute("tone",new it(P,4,!0));for(let D of Object.keys(_.attributes))["position","normal","uv","tone"].includes(D)||_.deleteAttribute(D);e.push(_)}function o(y,_,x,b){let E=new et;return E.setAttribute("position",new Pe(y,3)),E.setAttribute("normal",new Pe(_,3)),E.setAttribute("uv",new Pe(x,2)),E.setIndex(b),E}function a(y,_,x,b,E,A,S,w=.006,M){if(w<.004){let B=new ht(E,A,S),{uv:V,normal:L}=B.attributes;for(let G=0;G<V.count;G++)V.setXY(G,V.getX(G)*(L.getX(G)?S:E)+_,V.getY(G)*(L.getY(G)?S:A)+x+b);s(y,B,{at:[_,x,b],...M});return}let T=[E/2,A/2,S/2],R=Math.min(w,E*.45,A*.45,S*.45),I=[],P=[],D=[];for(let B=0;B<8;B++)for(let V=0;V<3;V++){let L=T.map((G,N)=>(B>>N&1?1:-1)*(N===V?G:G-R));I.push(...L),P.push(...[0,1,2].map(G=>G===V?Math.sign(L[G]):0)),D.push(...V===0?[L[2]+b,L[1]+x]:V===1?[L[0]+_,L[2]+b]:[L[0]+_,L[1]+x])}s(y,o(I,P,D,[...gM]),{at:[_,x,b],...M})}function c(y,_,x,{at:b=[0,0,0],axis:E=null,arc:A=2*je,...S}={}){let w=[],M=[],T=[],R=[],I=_.slice(1).map(([B,V],L)=>{let G=B-_[L][0],N=V-_[L][1],O=Math.hypot(G,N)||1;return[N/O,-G/O]}),P=0;I.forEach((B,V)=>{let L=[_[V],_[V+1]],G=[I[V-1],I[V+1]].map(J=>{if(!J||J[0]*B[0]+J[1]*B[1]<.74)return B;let Y=Math.hypot(J[0]+B[0],J[1]+B[1]);return[(J[0]+B[0])/Y,(J[1]+B[1])/Y]}),N=w.length/3,O=Math.hypot(L[1][0]-L[0][0],L[1][1]-L[0][1]);for(let J=0;J<2;J++)for(let Y=0;Y<=x;Y++){let he=A*Y/x,fe=Math.sin(he),K=Math.cos(he);if(w.push(L[J][0]*fe,L[J][1],L[J][0]*K),M.push(G[J][0]*fe,G[J][1],G[J][0]*K),T.push(he*Math.max(L[0][0],L[1][0]),P+J*O),Y&&J){let $=N+x+1+Y,me=N+Y;L[0][0]&&R.push(me-1,me,$),L[1][0]&&R.push(me-1,$,$-1)}}P+=O});let D=new ke;E&&D.makeRotationFromQuaternion(new Kt().setFromUnitVectors(new Wt(0,1,0),new Wt(...E).normalize())),s(y,o(w,M,T,R),{matrix:D,at:b,...S})}function l(y,_,x,b,{sides:E=x<.03?8:x<.08?12:20,top:A=x,edge:S=Math.min(.006,b*.3,x*.3),axis:w,...M}={}){let T=b/2;c(y,x<.03?[[0,-T],[x,-T],[A,T],[0,T]]:[[0,-T],[x,-T],[A,T-S],[A-S,T],[0,T]],E,{at:_,axis:w,...M})}function h(y,_,x,b,E=[0,1,0],A){c(y,[[x,0],[x*.84,b],[0,b]],6,{at:_,axis:E,...A})}function f(y,_,x,b,E=b<.02?6:b<.05?8:14,A){let S=new Wt(..._),w=new Wt(...x).sub(S),M=w.length();c(y,[[b,0],[b,M]],E,{at:_,axis:w.toArray(),...A})}function p(y,_,x,{steps:b=6*_.length,sides:E=x<.02?6:8,swell:A=null,closed:S=!1,...w}={}){let M=new Jn(_.map(V=>new Wt(...V)),S,"centripetal"),T=M.computeFrenetFrames(b,S),R=M.getLength(),I=[],P=[],D=[],B=[];for(let V=0;V<=b;V++){let L=M.getPointAt(V/b),G=x*(A?A(V/b,V):1);for(let N=0;N<=E;N++){let O=2*je*N/E,J=T.normals[V].clone().multiplyScalar(Math.cos(O)).addScaledVector(T.binormals[V],Math.sin(O));if(I.push(...L.clone().addScaledVector(J,G).toArray()),P.push(...J.toArray()),D.push(R*V/b,O*x),V&&N){let Y=V*(E+1)+N,he=Y-E-1;B.push(he-1,he,Y-1,he,Y,Y-1)}}}s(y,o(I,P,D,B),w)}function u(y,_,x,b,{plane:E="xy",at:A=[0,0,0],...S}={}){let w=new xn(new vt(_.map(([T,R])=>new _e(T,R))),{depth:x-2*b,bevelEnabled:b>0,bevelSize:b,bevelThickness:b,bevelOffset:-b,bevelSegments:1,curveSegments:1});w.translate(0,0,b-x/2);let M=new ke;E==="zy"&&M.set(0,0,1,0,0,1,0,0,1,0,0,0,0,0,0,1),E==="xz"&&M.set(1,0,0,0,0,0,1,0,0,1,0,0,0,0,0,1),s(y,w,{matrix:M,at:A,...S})}function g(y,_,x,b,{flip:E=!1,lift:A=0,normal:S=null,shade:w=1,uv:M=null,...T}={}){typeof x=="number"&&(x=qe(0,1,x)),typeof b=="number"&&(b=qe(0,1,b));let R=[],I=[],P=[],D=[],B=[],V=1e-4,L=new Wt,G=new Wt,N=new Wt,O=x.length,J=x[0],Y=x[O-1],he=b[0],fe=b[b.length-1];b.forEach((K,$)=>x.forEach((me,be)=>{let Me=_(me,K);if(S)N.set(...S(me,K));else{let Ie=Math.max(J,me-V),Xe=Math.min(Y,me+V),U=Math.max(he,K-V),W=Math.min(fe,K+V);L.set(..._(Xe,K)).sub(G.set(..._(Ie,K))),G.set(..._(me,W)).sub(N.set(..._(me,U))),N.crossVectors(G,L).normalize(),E&&N.negate()}if(R.push(Me[0]+A*N.x,Me[1]+A*N.y,Me[2]+A*N.z),I.push(N.x,N.y,N.z),P.push(...M?M(me,K,Me):[Me[0]+Me[1],Me[2]+.37*Me[1]]),B.push(typeof w=="number"?w:w(me,K,Me,N)),be&&$){let Ie=$*O+be,Xe=Ie-O;E?D.push(Xe-1,Xe,Ie-1,Xe,Ie,Ie-1):D.push(Xe-1,Ie-1,Xe,Xe,Ie-1,Ie)}})),s(y,o(R,I,P,D),{shade:B,...T})}function v(y,_,{shade:x=null,...b}={}){let E=y.map(([S,w],M)=>{let T=D=>{let[B,V]=[y[D],y[D+1]],L=Math.hypot(V[0]-B[0],V[1]-B[1]);return[(V[1]-B[1])/L,(B[0]-V[0])/L]},R=T(Math.max(0,M-1)),I=T(Math.min(y.length-2,M)),P=1+R[0]*I[0]+R[1]*I[1];return[S,w,(R[0]+I[0])/P,(R[1]+I[1])/P]}),A=new Map;for(let S=0;S<_.length-1;S++){let[w,M,T]=_[S],[R,I]=_[S+1];if(!T)continue;A.has(T)||A.set(T,[[],[],[],[],[]]);let[P,D,B,V,L]=A.get(T);for(let G=1;G<E.length;G++){let N=P.length/3,O=0;for(let[he,fe]of[E[G-1],E[G]].entries()){for(let[K,$]of[[w,M],[R,I]])P.push(fe[0]+K*fe[2],fe[1]+K*fe[3],$),B.push(O,K+$),L.push(x?x(fe[0],fe[1],K,$):1);he||(O=Math.hypot(E[G][0]-fe[0],E[G][1]-fe[1]))}let J=new Wt(...P.slice(3*N,3*N+3)),Y=new Wt(...P.slice(3*N+3,3*N+6)).sub(J).cross(new Wt(...P.slice(3*N+6,3*N+9)).sub(J)).normalize();for(let he=0;he<4;he++)D.push(Y.x,Y.y,Y.z);V.push(N,N+1,N+2,N+1,N+3,N+2)}}for(let[S,[w,M,T,R,I]]of A)s(S,o(w,M,T,R),{shade:I,...b})}function m(y){let _=t.frame.clone();y(1),t.frame.multiply(new ke().makeScale(-1,1,1)),y(-1),t.frame.copy(_)}function d(y,_){let x=new Ge(Gt(e),y);x.name=_;for(let b of e)b.dispose();return e=[],x}return Object.assign(t,{add:s,raw:o,block:a,lathe:c,drum:l,bolt:h,rod:f,hose:p,plate:u,patch:g,beam:v,both:m,take:d,last:()=>e[e.length-1]})}function Ud(n){let e=new Map;return t=>{let i=e.get(t);return i===void 0&&e.set(t,i=n(t)),i}}var pu=(n,e)=>Ud(Cr(n.map(t=>t[0]),n.map(t=>t[e]))),$m=[[6.63,.012,1.262,.01,0,.1,.016,1],[7.05,.172,1.3,.078,.012,.17,.135,1],[7.55,.365,1.36,.15,.07,.31,.235,.85],[8.05,.555,1.43,.222,.232,.47,.335,.62],[8.55,.735,1.505,.295,.43,.61,.43,.4],[9.05,.885,1.575,.352,.55,.69,.505,.24],[9.6,.965,1.64,.392,.55,.7,.545,.15],[10.3,.955,1.7,.4,.43,.63,.54,.12],[11.1,.86,1.77,.372,.295,.52,.47,.16],[11.9,.68,1.86,.312,.185,.42,.355,.3],[12.6,.44,1.965,.22,.095,.32,.23,.5],[13.28,.03,2.1,.02,.004,.2,.02,.8]],Nd=$m[0].slice(1).map((n,e)=>pu($m,e+1)),[Qs,t1]=Nd,xM=Ud(n=>Nd.map(e=>e(n)));function Vn(n,e){let[t,i,r,s,o,a,c]=xM(e);if(n<=je/2){let h=t*Math.sin(n),f=h/o;return[h,i+r*Math.cos(n)+(f<1?s*(1-f*f)**3:0),e]}let l=2*n/je-1;return[t*Ze(Math.sin(n),1-l,c),i-a*Ze(-Math.cos(n),l,c),e]}function n1(n,e=1){let i=new Wt,r=new Wt,s=new Wt;return(o,a)=>(i.set(...n(o+.001,a)).sub(s.set(...n(o-.001,a))),r.set(...n(o,a+.001)).sub(s.set(...n(o,a-.001))),r.cross(i).normalize().multiplyScalar(e).toArray())}var Yi=n1(Vn),i1=(n,e)=>Vn(fu(n,e),e)[0];function fu(n,e){let t=.3,i=2.7;for(let r=0;r<20;r++){let s=(t+i)/2;Vn(s,e)[1]>n?t=s:i=s}return t}var mu=[[1.3,1.79,8.98,12.14,.135],[1.72,1.852,9.16,12.12,.124],[2.24,1.905,9.39,12.08,.11],[2.82,1.945,9.63,12.04,.094],[3.4,1.995,9.86,11.99,.078],[3.94,2.08,10.1,11.93,.062],[4.4,2.22,10.37,11.83,.046],[4.74,2.42,10.68,11.7,.031],[4.93,2.64,11.02,11.56,.018],[4.985,2.83,11.36,11.44,.004]],r1=mu.map(([n,e,t,i,r],s)=>[1.24+(n-1.3)*.9,e-.43-.018*s,t+(i-t)*.22,i-.1*(i-t),r*.84]);function Km(n){let e=n[0].map((r,s)=>Cr(qe(0,1,n.length-1),n.map(o=>o[s]))),t=Ud(r=>e.map(s=>s(r))),i=(r,s)=>{let[o,a,c,l,h]=t(s),f=(1-Math.cos(r))/2,u=10*(.2969*Math.abs(Math.sin(r/2))-.126*f-.3516*f*f+.2843*f**3-.1036*f**4);return[o,a+(l-c)*.1*f*(1-f)+Math.sign(Math.sin(r))*h*u,c+(l-c)*f]};return i.rows=n,i}function Jm(n,e,t,i,r){let s=n(0,0)[2],o=n(je,0)[2],a=new Map;function c(h){let f=Math.round(h*1e6);if(a.has(f))return a.get(f);let p=(1-Math.cos(h))/2,u=new Wt(...n(h,0)),g=n(-h,0)[1],v=(u.y+g)/2,m=Ze(s-t,o+i,p),d=Ze(t1(m)+e,v,an(m,s-.1,s+1.1)),y=(M,T)=>new Wt(...Vn(fu(M,T),T)),_=fu(d+(u.y-v)*1.25+r*Math.sin(h),m),x=new Wt(...Vn(_,m)),b=new Wt(...Yi(_,m)),E=y(d,Ze(s+.4,o-.4,p)).sub(x),A=u.distanceTo(x)*1.15;E.addScaledVector(b,-E.dot(b)).normalize().multiplyScalar(A);let S=new Wt(...n(h,.004)).sub(u).normalize().multiplyScalar(A),w=[x,E,u,S];return a.set(f,w),w}function l(h,f){let[p,u,g,v]=c(h),m=f*f,d=m*f;return p.clone().multiplyScalar(2*d-3*m+1).addScaledVector(u,d-2*m+f).addScaledVector(g,3*m-2*d).addScaledVector(v,d-m).toArray()}return l.edge=h=>{let f=(h-s+t)/(o+i-s+t),p=Math.acos(1-2*ei(f,0,1));return f<=0||f>=1?je/2:fu(c(p)[0].y,h)},l}var vM=[mu,r1].map(n=>{let[e,t,i]=[2,3,1].map(r=>pu(n,r));return{lead:e,trail:t,rise:i,root:n[0][0],tip:n[n.length-1][0]}});function s1(n,e,t,i=.12){let r=Math.abs(n),s=1;t>6.6&&t<13.3&&e<t1(t)-.06&&(s*=an(r,Qs(t)-i,Qs(t)+i*1.6));for(let{lead:o,trail:a,rise:c,root:l,tip:h}of vM){if(r>h+i||e>c(r)-.07)continue;let f=an(t,o(r)-i,o(r)+i)*(1-an(t,a(r)-i,a(r)+i));s*=1-f*an(r,l-.9,l-.5)*(1-an(r,h-i,h+i))}return s}function gu(n,e,t){let i=Math.max(e,0);if(n<1)return[i*n,t];if(n<3){let r=je/2*(2-n);return[i+t*Math.cos(r),t*Math.sin(r)]}if(n<5)return[i*(4-n),-t];if(n<7){let r=je/2*(n-6);return[-i-t*Math.cos(r),t*Math.sin(r)]}return[i*(n-8),t]}var os=[0,...qe(1,3,6),4,...qe(5,7,6),8];function yM(n,e,t){n.bake=(E,A)=>{let S=s1(E.x,E.y,E.z);return[(.5+.5*an(A.y,-1,.35))*(.62+.38*S),S]};let i=pu([[6.63,.006],[7.05,.034],[7.55,.046],[8.05,.05],[9.05,.052],[9.75,.085],[10.3,.15],[11.1,.195],[11.9,.165],[12.6,.1],[13.28,.008]],1),r=Km(mu),s=Jm(r,0,.4,.24,.15),o=pu([[6.63,.55],[7.05,.72],[7.55,.92],[8.05,1.06],[8.55,1.08],[9.05,1.04],[9.6,.98],[10.3,.87],[11.1,.8],[11.9,.8],[12.6,.84],[13.28,.9]],1),a=(E,A)=>A/Math.max(Qs(E),.05),c=E=>Math.asin(Math.min(.9,i(E)/Qs(E))),l=7.74,h=9.78,f=E=>{let A=ei((E-l)/(h-l),0,1),S=Math.asin(Math.min(.95,.8*Nd[4](E)/Qs(E))),w=c(E)+a(E,.016);return w+Math.max(0,S-w)*Math.pow(4*A*(1-A),Ze(1.05,.42,Math.min(1,A*1.5)))},p=[...qe(0,1,9).map(E=>6.63+(l-6.63)*E**1.35),...qe(0,1,15).map(E=>Ze(l,h,(1-Math.cos(je*E))/2)).slice(1),...qe(h,13.28,12).slice(1)],u=p.map(E=>Math.min(o(E),s.edge(E)-a(E,.045))),g=u.map((E,A)=>(u[Math.max(0,A-1)]+2*E+u[Math.min(u.length-1,A+1)])/4),v=E=>{let A=Math.max(1,p.findIndex(S=>S>=E));return Ze(g[A-1],g[A],(E-p[A-1])/(p[A]-p[A-1]))},m=p.filter(E=>E>=l&&E<=h);function d(E,A,S,w,M,T=p,R={}){let I=(P,D)=>Ze(S(D),w(D),P);E.patch(A,(P,D)=>Vn(I(P,D),D),M,T,{normal:(P,D)=>Yi(I(P,D),D),uv:(P,D,[B,V])=>[B+V,D],...R})}n.both(E=>{e.frame.makeScale(E,1,1);let A=I=>c(I)+a(I,.016),S=I=>I>l&&I<h?f(I)+a(I,.022)*Math.min(1,(f(I)-A(I))*12):A(I);d(n,"ivory",()=>0,c,3),d(n,"gold",c,A,1),d(n,"gold",f,S,1,m,{lift:.003}),d(n,"navy",S,v,5),d(n,"gold",v,I=>v(I)+a(I,.015),1),d(n,"ivory",I=>v(I)+a(I,.015),I=>je/2-a(I,.011),3),d(n,"gold",I=>je/2-a(I,.011),I=>je/2+a(I,.011),1);let w=qe(0,1,9),M=I=>je/2+a(I,.011),T=(I,P)=>Ze(M(P),je,I);E>0?d(n,"ivory",M,()=>je,w.length-1):bM(n,e,T,p,w);for(let[I,P,D]of[[7.38,1.02,3.1],[9.9,.98,1.5],[9.94,1.66,3.1],[11.35,.84,1.4],[12.2,.86,3.1]])n.patch("seam",Vn,qe(P,D,9),[I,I+.005],{normal:Yi,lift:.0012,fine:5});for(let[I,P,D,B]of[[10.35,11,1.9,2.35],[7.55,7.86,1.86,2.4]]){for(let V of[D,B])n.patch("seam",Vn,[V,V+a(I,.005)],qe(I,P,6),{normal:Yi,lift:.0012,fine:5});for(let V of[I,P])n.patch("seam",Vn,qe(D,B,5),[V,V+.005],{normal:Yi,lift:.0012,fine:5});for(let V of[D+.06,B-.06])for(let L of[I+.04,P-.035])n.bolt("bare",Vn(V,L),.012,.004,Yi(V,L))}d(e,"glass",A,f,7,m,{lamp:.56});let R=(I,P)=>{let D=Vn(I,P),B=Yi(I,P);return D.map((V,L)=>V-.028*B[L])};n.patch("cabin",(I,P)=>R(I*A(P),P),2,m,{flip:!0,shade:.5}),n.patch("cabin",(I,P)=>R(Ze(f(P),1.5,I),P),3,m,{flip:!0,shade:(I,P)=>.25+.75*Math.exp(-6*(P-8.42)**2)})}),e.frame.identity(),_M(n);for(let[E,A]of[mu,r1].entries()){let S=E?Km(A):r,w=n1(S,-1),M=E?Jm(S,-.3,.2,.16,.085):s,T=qe(0,1,16).map(D=>1-(1-D)**1.25),R=D=>Ze(2.62,E?2.1:1.86,an(D,.03,.4)),I=[["gold",()=>-.15,()=>.15,2],["ivory",()=>.15,R,6],["gold",R,D=>R(D)+.035,1],["navy",D=>R(D)+.035,()=>2.86,3],["gold",()=>2.86,()=>3.26,2],["ivory",()=>3.26,()=>2*je-.15,6]],P=I.map(([,D,B,V])=>qe(D(0),B(0),V));n.both(()=>{for(let[N,O,J,Y]of I){let he=(fe,K)=>Ze(O(K),J(K),fe);n.patch(N,(fe,K)=>S(he(fe,K),K),Y,T,{flip:!0,normal:(fe,K)=>w(he(fe,K),K),uv:(fe,K,[$,,me])=>[$,me]})}for(let[N,O]of[["gold",P[0]],["ivory",[...P[1],...P[2].slice(1),...P[3].slice(1)]],["gold",P[4]],["ivory",P[5]]]){let J=O.length-1,Y=[O[0],O[J]].map(he=>[he,Ze(he<1?0:he>4?2*je:je,he,.06)]);n.patch(N,(he,fe)=>{let K=1-an(fe,0,.8),$=Ze(Y[0][0],Y[0][1],K),me=Ze(Y[1][0],Y[1][1],K);return M(Ze($,me,(he-O[0])/(O[J]-O[0])),fe)},O,4,{flip:!0,uv:(he,fe,[K,$,me])=>[K+$,me]})}let D=(N,O)=>n.patch("seam",S,N,O,{flip:!0,normal:w,lift:.0013,fine:5});for(let N of[.2,.44,.66])D(qe(.2,2.55-.5*N,6),[N,N+9e-4]),D(qe(3.3,2*je-.2,7),[N,N+9e-4]);D([2*je-2.12,2*je-2.112],qe(.03,.8,9));let[B,V,L,G]=A[A.length-1];n.lathe("beacon",[[0,-.05],[.012,-.03],[.016,0],[.012,.03],[0,.05]],10,{at:[B,V,(L+G)/2],axis:[0,0,1]})})}let y=[[9.98,.6,.078],[9.72,.632,.096],[9.55,.668,.124],[9.5,.69,.142],[9.53,.712,.156],[9.72,.73,.168],[10.4,.735,.172],[11.2,.7,.15],[11.85,.64,.112],[12,.622,.098],[11.98,.6,.084],[11.8,.57,.066]],_=[0,1,2].map(E=>Cr(qe(0,1,y.length-1),y.map(A=>A[E]))),x=(E,A)=>{let[S,w,M]=_.map(I=>I(A)),[T,R]=gu(E,w-M,M);return[2.08+T,1.27+R,S]},b=E=>E/(y.length-1);n.both(()=>{n.patch("throat",x,os,qe(0,b(2),5),{shade:(E,A)=>Ze(1,.05,ei(A/b(2),0,1)**.6)}),n.patch("gold",x,os,qe(b(2),b(4.3),5)),n.patch("ivory",x,os,qe(b(4.3),b(8),8),{uv:(E,A,[S,w,M])=>[S+w,M]}),n.patch("gold",x,os,qe(b(8),b(10),4)),n.patch("throat",x,os,qe(b(10),1,2),{shade:(E,A)=>ei((A-b(10))/b(1),.05,1)});for(let[E,A,S,w]of[[9.93,.52,.062,-1],[11.84,.5,.05,1]]){n.block("void",2.08,1.27,E-w*.02,1.2,S*2.5,.02);for(let M=-6;M<=6;M++)n.patch("ion",(T,R)=>[2.08+(M+w*(.4-.8*T))*A/6.4,1.27+S*1.35*(R-.5),E+w*.003],1,1,{lamp:0})}for(let E=-3;E<=3;E++)n.block("steel",2.08+E*.165,1.27,9.73,.01,.2,.22,0,{shade:.8});for(let E=0;E<6;E++)n.block("void",2.819,1.27,10.3+E*.12,.012,.13,.05,0,{spin:[.35,0,0]});n.patch("seam",(E,A)=>{let[S,w]=gu(E,.56,.1735);return[2.08+S,1.27+w,A]},os,[10.86,10.865],{fine:5})}),Dd(n,0,8.12,1.2,.2),Dd(n,-1.95,10.55,1.12,.255),Dd(n,1.95,10.55,1.12,.255),EM(n),wM(e,t),n.bake=null}function _M(n){let e=(i,r)=>ei(.25+.9*Math.exp(-5*(r-8.62)**2-2.5*(i-1.95)**2),0,1);n.patch("cabin",(i,r)=>[i*(i1(1.55,r)-.03),1.55,r],qe(-1,1,2),qe(7.95,9.76,8),{shade:.35}),n.patch("cabin",(i,r)=>{let s=Vn(i,9.76);return[s[0]*.96,Ze(1.55,s[1]-.03,r),9.74]},qe(-1.2,1.2,12),2,{shade:.4}),n.plate("cabin",[[-.6,1.55],[.6,1.55],[.46,1.84],[0,1.9],[-.46,1.84]],.05,.012,{at:[0,0,8.36],shade:.8}),n.hose("gold",[[-.48,1.83,8.385],[-.25,1.885,8.4],[0,1.905,8.405],[.25,1.885,8.4],[.48,1.83,8.385]],.008,{steps:12,sides:5});for(let[i,r,s]of[[-.3,1.73,.06],[-.13,1.77,.07],[.05,1.775,.075],[.24,1.75,.065]])n.lathe("gold",[[s-.01,0],[s,.006],[s-.004,.016]],18,{at:[i,r,8.386],axis:[0,0,1]}),n.lathe("dial",[[s-.012,.004],[0,.004]],14,{at:[i,r,8.386],axis:[0,0,1],shade:.55});n.rod("steel",[0,1.6,8.42],[0,1.78,8.56],.018),n.hose("ivory",[[-.15,1.86,8.56],[-.15,1.78,8.57],[-.05,1.765,8.575],[.05,1.765,8.575],[.15,1.78,8.57],[.15,1.86,8.56]],.015,{steps:14});let t=(i,r)=>{let s=[[8.74,1.745],[8.8,1.77],[9,1.745],[9.12,1.76],[9.18,1.86],[9.23,2.02],[9.28,2.16],[9.29,2.2]],o=i*(s.length-1),a=Math.min(s.length-2,Math.floor(o)),c=o-a;return[r,Ze(s[a][1],s[a+1][1],c),Ze(s[a][0],s[a+1][0],c)]};n.patch("leather",(i,r)=>{let[,s,o]=t(r,i),a=Math.abs(i)**3*6;return[i,s+a*.5,o-a*1.2*r]},qe(-.23,.23,8),14,{shade:(i,r,[,s,o])=>e(s,o)*(1-.35*Math.cos(i*60)**8)}),n.block("leather",0,1.69,8.96,.44,.1,.42,.03,{shade:.45}),n.block("dark",0,1.99,9.31,.44,.44,.05,.02,{spin:[.24,0,0],shade:.4}),n.block("ivory",0,2.255,9.27,.25,.13,.075,.03,{spin:[.16,0,0],shade:.8});for(let i of[-.09,.09])n.patch("cream",(r,s)=>{let[,o,a]=t(Ze(.5,1,s),0);return[i+(r-.5)*.045+i*.12*Math.sin(3*s),o+.004,a-.014]},1,8,{shade:.85}),n.block("gold",i*1.1,1.9,9.165,.055,.035,.012,.004,{spin:[.3,0,0]})}function bM(n,e,t,i,r){let a=T=>je/2+.011/Qs(T),c=[1,4],l=[8.44-.145,8.44+.145],h=[...i.filter(T=>l.every(R=>Math.abs(T-R)>.02)),...l].sort((T,R)=>T-R),f=(T,R)=>Yi(t(T,R),R),p=(T,R)=>Vn(t(T,R),R),u=(T,R,[I,P])=>[I+P,R];n.patch("ivory",p,r.slice(0,c[0]+1),h,{normal:f,uv:u}),n.patch("ivory",p,r.slice(c[1]),h,{normal:f,uv:u}),n.patch("ivory",p,r.slice(c[0],c[1]+1),h.filter(T=>T<=l[0]),{normal:f,uv:u}),n.patch("ivory",p,r.slice(c[0],c[1]+1),h.filter(T=>T>=l[1]),{normal:f,uv:u});let g=(r[c[0]]+r[c[1]])/2,v=(r[c[1]]-r[c[0]])/2,m=(T,R)=>{let I=Math.cos(T),P=Math.sin(T),D=(Math.abs(I)**9+Math.abs(P)**9)**(-1/9);return[g+v*R*D*P,8.44+.145*R*D*I]},d=qe(0,2*je,32),y=[[.84,-.02],[.86,.008],[.93,.014],[1.02,.012],[1.1,.001]];n.patch("gold",(T,R)=>{let I=Math.min(3,Math.floor(R*4)),P=R*4-I,[D,B]=m(T,Ze(y[I][0],y[I+1][0],P)),V=f(D,B);return p(D,B).map((L,G)=>L+V[G]*Ze(y[I][1],y[I+1][1],P))},d,4,{flip:!1}),e.patch("glass",(T,R)=>p(...m(T,Math.max(.001,R*.86))),d,2,{lamp:.12,normal:(T,R)=>f(...m(T,Math.max(.001,R*.86)))});let[_,x,b,E,A]=[.1,1.235,1.5,8.44-.22,8.44+.24],S=(T,R,I)=>Ze(_,i1(R,I)-.012,T),w=(T,R,I)=>ei(1.2-1.7*Math.hypot(T-.42,R-1.46,I-8.44),.08,1),M=(T,R)=>n.patch("cabin",T,4,4,{shade:(I,P,D)=>w(...D),lamp:0,...R});M((T,R)=>[_,Ze(x,b,T),Ze(E,A,R)],{flip:!0}),M((T,R)=>{let I=Ze(E,A,R);return[S(T,x,I),x,I]}),M((T,R)=>{let I=Ze(x,b,R);return[S(T,I,E),I,E]},{flip:!0}),M((T,R)=>{let I=Ze(x,b,R);return[S(T,I,A),I,A]}),n.block("cabin",.27,b-.03,8.44,.3,.06,.4,.012,{lamp:0}),n.block("dial",.46,b-.018,8.44,.05,.01,.12,.003,{lamp:0,shade:.6}),MM(n,.4,x+.004,8.44+.02)}function MM(n,e,t,i){let r=[[0,.012,.036,.098],[0,.03,.038,.1],[.004,.052,.037,.094],[.018,.074,.035,.076],[.034,.098,.033,.056],[.042,.125,.034,.05],[.044,.16,.037,.052],[.044,.186,.039,.054]],[s,o,a,c]=[0,1,2,3].map(h=>Cr(qe(0,1,7),r.map(f=>f[h])));n.patch("boot",(h,f)=>{let p=Math.max(0,-Math.cos(h))*(1-f);return[e+a(f)*Math.sin(h)*(1-.12*p),t+o(f)-.008*p,i+s(f)+c(f)*Math.cos(h)]},qe(0,2*je,16),qe(0,1,9),{flip:!0,lamp:0,shade:(h,f)=>.55+.45*f}),n.block("rubber",e,t+.007,i-.004,.074,.014,.198,.005,{lamp:0}),n.block("rubber",e,t+.018,i+.066,.066,.024,.06,.004,{lamp:0});let l=(h,f)=>[e+.039*Math.sin(h),t+.106+.016*(f-.5)+.012*Math.cos(h),i+.036+.058*Math.cos(h)];n.patch("leather",l,qe(0,2*je,14),1,{flip:!0,lamp:0}),n.lathe("gold",[[.008,0],[.014,.003],[.016,.007],[.012,.009]],12,{at:[e+.041,t+.107,i+.03],axis:[1,0,0],lamp:0})}function Dd(n,e,t,i,r){let s=!e,o=s?.1:.14,a=s?.1:.145,c=n.frame.clone();n.frame.multiply(new ke().makeTranslation(e,0,t));let l=[[r*.56,-.5],[r*.84,-.55],[r*.97,-.38],[r,-.09],[r*.97,0],[r,.09],[r*.97,.38],[r*.84,.55],[r*.56,.5]].map(([_,x])=>[_,x*o]);for(let _ of[-1,1]){let x=[_*a,r,0];n.lathe("rubber",l,16,{at:x,axis:[1,0,0]}),n.lathe("silver",[[r*.57,.44*o],[r*.5,.4*o],[r*.42,.12*o],[r*.2,.2*o],[r*.17,.5*o],[0,.52*o]],14,{at:x,axis:[_,0,0]}),n.lathe("gold",[[r*.6,.43*o],[r*.57,.5*o]],16,{at:x,axis:[_,0,0]});for(let b=0;b<6;b++){let E=b*je/3;n.lathe("void",[[r*.06,0],[0,0]],6,{at:[x[0]+_*o*.22,r+r*.33*Math.cos(E),r*.33*Math.sin(E)],axis:[_,0,0]})}if(!s)for(let b of[-1,1])n.plate("gold",[[r*.5,0],[r*1.42,0],[r*1.42,.05],[r*.86,.14]].map(([E,A])=>[b*E,A]),.13,.008,{plane:"zy",at:x})}let h=s?.75:1;n.drum("steel",[0,r,0],.042*h,a*2-o,{axis:[1,0,0]});let f=r+(i-r)*.43;n.lathe("steel",[[0,-.075],[.05,-.07],[.066,-.02],[.066,.03],[.046,.06]].map(([_,x])=>[_*h,x]),16,{at:[0,r,0]}),n.rod("silver",[0,r+.05,0],[0,f+.02,0],.043*h,18),n.lathe("gold",[[.046,0],[.074,.004],[.078,.02],[.078,.042],[.07,.05]].map(([_,x])=>[_*h,x]),16,{at:[0,f,0]}),n.lathe("ivory",[[.068,0],[.07,.01],[.07,.19],[.082,.22],[.082,i-f]].map(([_,x])=>[_*h,x]),16,{at:[0,f+.05,0]});let p=(r+f)/2+.02,u=s?-.17:.19,g=Math.sign(u);for(let[_,x]of[[r+.03,p-.012],[f+.03,p+.012]]){let b=Math.hypot(u,x-_),E=[(_-x)/b*.022,u/b*.022];n.plate("steel",[[g*.05+E[0]*g,_+E[1]*g],[u,x+E[1]*.7*g],[u,x-E[1]*.7*g],[g*.05-E[0]*g,_-E[1]*g]],.045,.005,{plane:"zy"})}n.drum("gold",[0,p,u],.017,.075,{axis:[1,0,0],sides:10});let v=s?.5:.62;n.rod("silver",[0,f+.13,.06],[0,f+.13+(i-f)*.4,v*.62],.02*h),n.rod("steel",[0,f+.13+(i-f)*.36,v*.56],[0,i+.08,v],.03*h),n.drum("gold",[0,f+.12,.072],.024,.1,{axis:[1,0,0],sides:10}),n.hose("rubber",[[.05*h,r+.03,.03],[.1*h,r+.14,.07],[.105*h,f,.055],[.09*h,f+.2,.02],[.05,i,.02]],.008,{steps:14,sides:5});let m=s?.13:.2,d=s?.36:.42,y=s?.02:.005;n.block("void",0,i-.035+y,.1,m*2,.07,d*2,.004);for(let _=-2;_<=2;_++)n.block("bronze",0,i-.068+y,.1+_*d*.38,m*1.9,.012,.016,.002,{shade:.6});for(let _ of[-1,1]){let x=[[.1-d,i+.01],[.1+d,i+.01],[.1+d*.82,i-.17],[.1-d*.78,i-.17]];n.plate("ivory",x,.014,.004,{plane:"zy",at:[_*(m+.02),0,0],spin:null}),n.plate("navy",x.map(([b,E])=>[Ze(.1,b,.86),Ze(i-.075,E,.78)]),.006,0,{plane:"zy",at:[_*(m+.011),0,0]});for(let b of[-.6,.6])n.drum("gold",[_*(m+.02),i+.004,.1+b*d],.012,.07,{axis:[0,0,1],sides:8})}if(s){n.block("steel",0,f+.16,-.075,.13,.05,.05,.01);for(let _ of[-1,1])n.lathe("gold",[[.02,0],[.036,.01],[.04,.05],[.033,.052]],14,{at:[_*.042,f+.16,-.09],axis:[0,0,-1]}),n.lathe("warm",[[.034,.04],[0,.046]],12,{at:[_*.042,f+.16,-.09],axis:[0,0,-1],shade:.4})}n.frame.copy(c)}function EM(n){let t=(s,o,a=0)=>{let c=Vn(s,o),l=Yi(s,o);return[-1*(c[0]+a*l[0]),c[1]+a*l[1],o+a*l[2]]},i=(s,o,a,c,l,h,f)=>n.patch(s,(p,u)=>{let g=1+.16*Math.sin(3*p+f)+.1*Math.sin(7*p+2*f)+.05*Math.sin(13*p);return t(o+c*u*g*Math.sin(p),a+l*u*g*Math.cos(p),h)},qe(0,2*je,22),1,{flip:!0,normal:(p,u)=>{let[g,v,m]=Yi(o+c*u*Math.sin(p),a+l*u*Math.cos(p));return[-1*g,v,m]}});for(let[s,o,a,c,l]of[[1.36,8.17,.1,.12,1],[1.44,8.34,.05,.05,4],[1.3,8.03,.035,.05,2.6]])i("primer",s,o,a,c,.0014,l),i("bare",s,o,a*.72,c*.8,.0022,l+.3);let r=[[1.02,8.1,0],[1.04,8.1,.055],[1.06,8.14,.075],[1.09,8.32,.075],[1.1,8.36,.055],[1.1,8.37,0]].map(([s,o,a])=>t(s,o,a));n.hose("gold",r,.013,{steps:20}),n.hose("polished",[r[2],r[2].map((s,o)=>(s+r[3][o])/2),r[3]],.0136,{steps:6});for(let s of[7.94,8.22])n.plate("steel",Sc(-1*.53,1.29,.03,-1*.94,.4,.024,4),.02,.004,{at:[0,0,s]}),n.bolt("gold",[-1*.53,1.29,s+(s<8?-.01:.01)],.02,.012,[0,0,s<8?-1:1]),n.block("rubber",-1*.945,.385,s,.06,.03,.034,.006);for(let s of[.94,.55]){let o=Ze(.53,.94,(1.29-s)/.89);n.block("dark",-1*o,s,8.08,.15,.026,.26,.006),n.block("polished",-1*(o+.073),s+.003,8.08,.012,.026,.25,0);for(let a=-3;a<=3;a++)n.block("bronze",-1*(o-.008),s+.0145,8.08+a*.036,.11,.006,.01,0);n.block("bare",-1*(o+.012),s+.0148,8.075,.085,.0045,.12,0)}}function wM(n,e){let t=(i,r,s,o,a,c)=>{let[l,h,f,p]=e[i],u=(g,v)=>{let m=r+(g-.5)*o,d=s+(.5-v)*a/Math.max(.4,Qs(m));return[Vn(d,m),Yi(d,m)]};n.patch("ink",(g,v)=>{let[m,d]=u(g,v);return[c*(m[0]+.002*d[0]),m[1]+.002*d[1],m[2]]},6,3,{flip:c<0,uv:(g,v)=>[c>0?Ze(f,l,g):Ze(l,f,g),Ze(h,p,v)]})};t("ground",7.705,2.12,.2,.06,-1),t("ground",7.705,2.12,.2,.06,1),t("service",10.675,2.12,.34,.11,-1),t("service",10.675,2.12,.34,.11,1)}function Sc(n,e,t,i,r,s,o=7){let a=Math.atan2(r-e,i-n),c=Math.acos(ei((t-s)/Math.hypot(i-n,r-e),-1,1)),l=(h,f,p,u,g)=>qe(u,g,o).map(v=>[h+p*Math.cos(v),f+p*Math.sin(v)]);return[...l(n,e,t,a+c,a+2*je-c),...l(i,r,s,a-c,a+c)]}var js=(n,e,t,i=3)=>[[1,1],[-1,1],[-1,-1],[1,-1]].flatMap(([r,s],o)=>qe(o*je/2,(o+1)*je/2,i).map(a=>[r*(n/2-t)+t*Math.cos(a),s*(e/2-t)+t*Math.sin(a)]));function SM(n,e,t){let i=new ke().makeTranslation(4.6,0,6.5);n.frame.copy(i),e.frame.copy(i),n.bake=(u,g)=>[(.42+.58*an(u.y,.05,.62))*(.7+.3*an(g.y,-1,.2)),an(u.y,.1,.8)],n.block("steel",0,.43,.1,1.18,.15,.96,.03),n.block("gold",0,.51,.1,1.1,.022,.9,.006),n.block("dark",0,.335,.1,.86,.06,.72,.02);for(let u of[-.41,.61]){n.block("rubber",0,.43,u,1.2,.1,.06,.02);for(let g of[-.42,.42])n.drum("bare",[g,.43,u+Math.sign(u)*.033],.02,.012,{axis:[0,0,1],sides:6})}let r=[[-.35,.53],[-.35,.8],[-.255,1.12],[-.16,1.2],[.42,1.2],[.545,1.1],[.565,.98],[.565,.53]];n.plate("ivory",r,.84,.022,{plane:"zy"}),n.plate("navy",[[-.13,1.19],[-.09,1.245],[.38,1.245],[.43,1.19]],.7,.014,{plane:"zy"});for(let u of[-.352,.352])n.hose("gold",[[u,1.21,-.13],[u,1.252,-.09],[u,1.252,.38],[u,1.21,.425]],.008,{steps:10});n.lathe("bronze",[[.262,0],[.262,.03],[.25,.038]],32,{at:[0,1.243,.13]}),n.lathe("gold",[[.25,.034],[.238,.05],[.224,.05]],32,{at:[0,1.243,.13]}),n.lathe("steel",[[.224,.042],[.216,.046],[.216,.1],[.2,.112],[.172,.112]],32,{at:[0,1.243,.13]}),n.lathe("gold",[[.176,.11],[.168,.122],[.156,.122]],32,{at:[0,1.243,.13]}),n.lathe("navy",[[.158,.114],[.12,.132],[.06,.14],[0,.14]],28,{at:[0,1.243,.13]}),n.lathe("gold",[[.055,.136],[.05,.16],[.035,.17],[0,.172]],16,{at:[0,1.243,.13]});for(let u=0;u<12;u++){let g=(u+.5)*je/6;n.bolt("bare",[.237*Math.cos(g),1.291,.13+.237*Math.sin(g)],.0105,.01)}let s=.29,o=(u,g,v)=>[u,g+v*.28,-.362+(g-.8)*.3-v*.96],a=[s,0,0];for(let[u,g]of[[.55,-.351],[1.115,-.258]])n.rod("gold",[-.42,u,g],[.42,u,g],.006,6);n.both(()=>{n.rod("gold",[.418,.56,-.349],[.418,1.11,-.262],.006,6),n.block("seam",.3,.845,-.3475,.22,.0035,.004,0,{spin:a,shade:.8})}),n.block("dark",0,.665,-.36,.56,.24,.05,.018),n.block("gold",0,.665,-.376,.53,.212,.03,.012),n.block("void",0,.665,-.386,.504,.186,.026,.008);let c=qe(-1.05,4.2,22).map(u=>[-.09+.05*Math.cos(u),.665+.05*Math.sin(u),-.403]);n.hose("power",c,.0085,{steps:20,sides:5}),n.rod("power",[-.09,.667,-.403],[-.09,.737,-.403],.0085,8);for(let u=0;u<5;u++){let g=.032+.021*u;n.block("power",-.004+u*.034,.607+g/2,-.402,.022,g,.012,0)}for(let u of[.585,.745])n.hose("polished",[[-.25,u,-.37],[-.245,u,-.44],[-.2,u,-.455],[.2,u,-.455],[.245,u,-.44],[.25,u,-.37]],.0095,{steps:14,sides:5});for(let u of[-.055,.235])n.rod("polished",[u,.585,-.455],[u,.745,-.455],.007);for(let u=0;u<5;u++)n.block("steel",0,.868+u*.031,-.346+u*.0094,.225,.008,.028,0,{spin:[-.5,0,0]});n.plate("gold",js(.262,.172,.02),.02,.005,{at:o(0,.93,.002),spin:a}),n.plate("void",js(.238,.148,.014),.02,0,{at:o(0,.93,.004),spin:a}),n.both(()=>{let u=o(.25,.965,.02);n.plate("gold",js(.21,.175,.04),.05,.008,{at:u,spin:a}),n.plate("dark",js(.17,.135,.028),.012,0,{at:o(.25,.965,.046),spin:a}),n.plate("warm",js(.145,.11,.022),.008,0,{at:o(.25,.965,.05),spin:a,shade:.8});for(let g of[-.036,.036])n.rod("bronze",o(.25+g,.89,.066),o(.25+g,1.045,.066),.0055,6);n.rod("bronze",o(.165,.968,.068),o(.335,.968,.068),.0055,6)}),n.both(()=>{n.plate("ivory",[[-.13,.53],[-.13,1.02],[-.06,1.12],[.42,1.12],[.5,1.04],[.5,.53]],.17,.02,{plane:"zy",at:[.47,0,0]}),n.plate("gold",js(.25,.3,.03),.012,0,{plane:"zy",at:[.558,.77,.33]}),n.plate("void",js(.222,.272,.022),.01,0,{plane:"zy",at:[.562,.77,.33]});for(let b=-4;b<=4;b++)for(let E of[-1,1])n.rod("bronze",[.569,.77-.128,.33+b*.024-E*.02],[.569,.77+.128,.33+b*.024+E*.02],.0032,4);for(let[b,E]of[[.6,-.08],[.6,.46],[.96,.46]])n.drum("bare",[.558,b,E],.012,.008,{axis:[1,0,0],sides:6});let u=[.6,.97,.1],g=[.6,.7,-.27];n.lathe("steel",[[.135,-.06],[.135,0],[.122,.012],[.11,.012]],24,{at:[.555,u[1],u[2]],axis:[1,0,0]}),n.plate("ivory",Sc(u[2],u[1],.098,g[2],g[1],.082),.062,.01,{plane:"zy",at:[.612,0,0]});for(let[b,E,A,S]of[[.64,...u.slice(1),.082],[.64,...g.slice(1),.068]])n.lathe("gold",[[S,-.01],[S,.012],[S*.88,.02],[S*.78,.02]],24,{at:[b,E,A],axis:[1,0,0]}),n.lathe("dark",[[S*.8,.006],[S*.66,.018],[S*.5,.018]],20,{at:[b,E,A],axis:[1,0,0]}),n.lathe("silver",[[S*.5,.01],[S*.46,.034],[S*.34,.042],[0,.042]],14,{at:[b,E,A],axis:[1,0,0]});let v=[.71,1.06,.42],m=[.71,.8,-.29],d=b=>v.map((E,A)=>Ze(E,m[A],b)),y=m.map((b,E)=>b-v[E]);n.plate("steel",Sc(v[2],v[1],.045,.4,.93,.07),.03,.005,{plane:"zy",at:[.665,0,0]}),n.block("steel",.61,.95,.41,.13,.1,.12,.012);for(let b of[v,m])n.drum("silver",b,.024,.125,{axis:[1,0,0],sides:12});n.plate("steel",Sc(m[2],m[1],.042,g[2],g[1],.06),.026,.005,{plane:"zy",at:[.668,0,0]}),n.drum("steel",d(.05),.036,.07,{axis:y,sides:14}),n.rod("ivory",d(.1),d(.58),.046,18);for(let[b,E]of[[.1,.05],[.33,.05],[.58,.052]])n.drum("gold",d(b),E,.024,{axis:y,sides:14});n.hose("rubber",[d(.6),d(.7),d(.79)],.036,{steps:14,sides:10,swell:(b,E)=>(E%2?.74:1.06)*(1-.22*b)}),n.rod("silver",d(.78),d(.97),.021,12),n.drum("steel",d(.97),.036,.05,{axis:y,sides:12}),n.block("steel",.575,.7,-.335,.11,.12,.13,.014),n.hose("rubber",[[.57,.7,-.36],[.535,.7,-.43],[.47,.7,-.475]],.062,{steps:10,sides:10,swell:(b,E)=>E%2?.82:1.04}),n.block("steel",.425,.7,-.5,.11,.17,.13,.016),n.lathe("gold",[[.052,-.006],[.052,.012],[.044,.02],[.03,.02]],18,{at:[.425,.7,-.565],axis:[0,0,-1]}),n.lathe("dark",[[.034,.006],[.02,.03],[0,.032]],12,{at:[.425,.7,-.565],axis:[0,0,-1]});for(let b of[-1,1]){let E=[[.425,.028],[.445,.075],[.43,.13],[.37,.175],[.225,.185],[.145,.155],[.118,.1],[.128,.058],[.17,.058],[.187,.098],[.24,.118],[.315,.112],[.35,.07],[.36,.028]].map(([A,S])=>[A,.7+b*S]);n.plate("silver",E,.062,.008,{at:[0,0,-.55]}),n.plate("ivory",[[.405,.1],[.36,.145],[.235,.158],[.225,.14],[.33,.13],[.385,.085]].map(([A,S])=>[A,.7+b*S]),.066,0,{at:[0,0,-.55]}),n.block("rubber",.149,.7+b*.051,-.55,.044,.02,.058,.004);for(let A=0;A<5;A++)n.block("rubber",.205+A*.028,.7+b*(.104+.006*Math.sin(A*.8)),-.55,.017,.018,.058,.003,{spin:[0,0,b*.7]});for(let[A,S,w]of[[.405,.07,.018],[.19,.15,.011]])n.drum("bronze",[A,.7+b*S,-.55],w,.084,{axis:[0,0,1],sides:10});n.rod("silver",[.452,.7+b*.03,-.485],[.43,.7+b*.11,-.515],.011,8)}let _=[[[.33,1.222,.38],[.33,1.33,.38],[.47,1.39,.33],[.66,1.33,.24],[.7,1.17,.22],[.71,1.04,.23]],[[.33,1.222,.24],[.33,1.32,.23],[.46,1.36,.12],[.55,1.24,-.1],[.56,1,-.3],[.505,.87,-.42],[.44,.84,-.47],[.425,.775,-.49]]];for(let b of _){n.hose("rubber",b,.0165,{steps:20,sides:6});for(let[E,A]of[[b[0],b[1]],[b.at(-1),b.at(-2)]]){let S=A.map((T,R)=>T-E[R]),w=Math.hypot(...S),M=T=>E.map((R,I)=>R+S[I]/w*T);n.drum("gold",M(.012),.027,.024,{axis:S,sides:6}),n.drum("silver",M(.036),.021,.03,{axis:S,sides:8})}}let x=[[.4,1.11,-.02],[.4,1.2,-.02],[.42,1.29,0],[.43,1.31,.06],[.43,1.31,.42],[.42,1.29,.48],[.4,1.2,.5],[.4,1.11,.5]];n.hose("gold",x,.0175,{steps:18,sides:6}),n.hose("rubber",[[.43,1.31,.12],[.43,1.31,.24],[.43,1.31,.36]],.0215,{steps:8,sides:8});for(let b of[-.22,.44]){n.lathe("gold",[[.052,0],[.06,.012],[.06,.03],[.045,.04]],16,{at:[.5,.32,b]}),n.block("steel",.5,.31,b+.02,.135,.022,.12,.008);for(let E of[-1,1])n.plate("steel",Sc(b+.02,.3,.032,b+.05,.158,.036,3),.014,0,{plane:"zy",at:[.5+E*.062,0,0]});n.lathe("rubber",[[.09,-.046],[.138,-.05],[.156,-.022],[.151,-.006],[.151,.006],[.156,.022],[.138,.05],[.09,.046]],16,{at:[.5,.158,b+.05],axis:[1,0,0]});for(let E of[-1,1])n.lathe("bronze",[[.093,.038],[.075,.03],[0,.034]],14,{at:[.5,.158,b+.05],axis:[E,0,0]});n.drum("gold",[.5,.158,b+.05],.017,.16,{axis:[1,0,0],sides:10})}});let[l,h,f,p]=t.tug;n.block("gold",...o(0,1.066,.004),.3,.056,.014,.004,{spin:a}),e.add("ink",new bt(.29,.046),{matrix:new ke().makeRotationY(je),spin:a,at:o(0,1.066,.0125)}),as(e,l,h,f,p),n.bake=null,n.frame.identity(),e.frame.identity()}function as(n,e,t,i,r){let{uv:s}=n.last().attributes;for(let o=0;o<s.count;o++)s.setXY(o,Ze(e,i,s.getX(o)),Ze(t,r,s.getY(o)))}function TM(n,e,t){let i=new ke().makeTranslation(-6,0,6.6);n.frame.copy(i),e.frame.copy(i),n.bake=(o,a)=>[(.4+.6*an(o.y,.1,1))*(.72+.28*an(a.y,-1,.3)),1],n.block("steel",0,.1,0,1.56,.2,1.36,.02),n.block("gold",0,.2,0,1.5,.014,1.3,.004),n.block("steel",0,.204,0,1.45,.012,1.25,0,{shade:.6});for(let o=-6;o<=6;o++)n.block("dark",o*.11,.211,-.5,.07,.008,.28,.002);n.both(()=>{for(let o of[-.6,.6])n.block("steel",.735,1.2,o,.07,2,.075,.01),n.block("gold",.735,.25,o,.1,.09,.1,.01),n.plate("steel",[[0,0],[-.17,0],[0,-.17]],.02,.003,{at:[.71,2.14,o]});for(let o of[.55,2.18])n.block("steel",.735,o,0,.055,.06,1.2,.008);n.rod("gold",[.72,1.02,-.56],[.72,1.02,.56],.02)});for(let o of[-.6,.6])n.block("steel",0,2.18,o,1.54,.075,.08,.01);n.rod("gold",[-.7,2.03,.3],[.7,2.03,.3],.034,16);for(let[o,a]of[-.48,0,.48].entries()){let c=[[.21,.2,.17],[.23,.205,.175],[.9,.205,.175],[1.36,.205,.175],[1.45,.19,.16],[1.52,.14,.112],[1.545,.05,.045],[1.55,.001,.001]],l=[0,1,2].map(x=>Cr(qe(0,1,c.length-1),c.map(b=>b[x]))),h=(x,b)=>{let E=Math.max(l[1](b),.001),A=Math.max(l[2](b),.001),[S,w]=gu(x,E-.11,.11);return[a+S,l[0](b),.02+w*A/.11]};n.patch("navy",h,os,[0,1,2,3,3.5,4,4.5,5,5.5,6,7].map(x=>x/7),{flip:!0,uv:(x,b,[E,A,S])=>[E+S,A]});for(let x of[.33,1.3])n.patch("gold",(b,E)=>{let[A,S]=gu(b,.098,.114+.008*Math.sin(je*E));return[a+A,x+(E-.5)*.024,.02+S*1.57]},os,3,{flip:!0});let f=[a,1.74,-.3],p=[0,0,-1];n.rod("bronze",[a,1.53,.02],[a,1.74,.02],.036,14),n.drum("gold",[a,1.565,.02],.052,.035),n.lathe("bronze",[[0,-.36],[.05,-.36],[.06,-.3],[.09,-.12],[.13,-.06],[.138,0]],20,{at:f,axis:p}),n.lathe("gold",[[.138,-.005],[.156,.004],[.162,.022],[.156,.042],[.14,.05],[.125,.036]],36,{at:f,axis:p}),n.lathe("dark",[[.126,.042],[.118,-.012]],28,{at:f,axis:p,shade:.55}),e.lathe("glass",[[.127,.04],[.085,.056],[0,.064]],24,{at:f,axis:p,lamp:.035}),n.lathe("cream",[[.119,-.012],[0,-.012]],28,{at:f,axis:p,shade:.8}),e.add("ink",new Oi(.117,32).rotateY(je),{at:[a,1.74,-.2895]}),as(e,...t.dial);let u=[.72,-2.2,.35][o],g=x=>[a+x*Math.sin(u),1.74+x*Math.cos(u),-.312];n.rod("void",g(-.03),g(.088),.0032,5),n.drum("gold",[a,1.74,-.313],.011,.014,{axis:p,sides:12}),n.hose("bronze",[[a+.1,1.7,-.14],[a+.15,1.62,-.1],[a+.16,1.5,-.06],[a+.15,1.4,0]],.011,{steps:8,sides:5});let v=a-.11,m=[.24,.03,.17][o];for(let x of[.93,1.235])n.drum("gold",[v,x,-.185],.027,.04,{sides:12}),n.rod("gold",[v,x,-.185],[v,x,-.13],.014,8);n.rod("void",[v,.945,-.176],[v,1.22,-.176],.009,6),n.rod("fuel",[v,.945,-.187],[v,.945+m,-.187],.0115,8,{shade:.8}),e.rod("glass",[v,.945,-.187],[v,1.22,-.187],.018,10,{lamp:.14});let d=a+.075;n.patch("primer",(x,b)=>[d+.012+.085*b*(1+.13*Math.sin(4*x+o))*Math.sin(x),1.06+.15*b*(1+.1*Math.sin(5*x+2*o))*Math.cos(x),-.1575],qe(0,2*je,22),1),n.patch("bare",(x,b)=>[d+.015+.055*b*(1+.16*Math.sin(3*x+o))*Math.sin(x),1.08+.1*b*(1+.12*Math.sin(5*x+o))*Math.cos(x),-.1585],qe(0,2*je,22),1),n.block("dark",d,.955,-.2,.09,.09,.09,.012),n.lathe("gold",[[.03,0],[.046,.05],[.05,.06],[.043,.062]],14,{at:[d,.945,-.21],axis:[0,1,-.28]}),n.hose("silver",[[d,.95,-.215],[d,1.03,-.24],[d,1.1,-.262],[d,1.15,-.29]],.0185,{steps:6,sides:8}),n.hose("steel",[[d,1.1,-.262],[d,1.155,-.292],[d,1.18,-.34],[d,1.165,-.4]],.031,{steps:9,sides:8,swell:x=>1.05-.25*Math.abs(x-.45)}),n.hose("gold",[[d,1.1,-.29],[d,1.075,-.33],[d,1.085,-.385],[d,1.14,-.405]],.0065,{steps:9,sides:4}),n.hose("bronze",[[d,1.14,-.315],[d,1.115,-.34],[d,1.115,-.375]],.0075,{steps:8,sides:5});let y=[.33,.29,.34][o],_=[[d,1.155,-.41],[d+.01,1.06,-.46],[d+.025,.72,-.47],[d+.02,y+.03,-.44],[d-.05,y-.035,-.4],[d-.14,y+.02,-.36],[d-.185,.47,-.29],[d-.185,.56,-.2],[d-.185,.57,-.155]];n.hose("rubber",_,.0195,{steps:28,sides:6});for(let[x,b]of[[_[0],[0,-1,-.3]],[_[8],[0,0,-1]]])n.drum("gold",x,.031,.032,{axis:b,sides:6}),n.drum("silver",x.map((E,A)=>E+b[A]*.03),.026,.036,{axis:b,sides:9})}n.block("gold",0,1.42,-.6,1.42,.024,.03,.005),n.block("gold",0,1.42,-.622,.56,.102,.02,.005),e.add("ink",new bt(.54,.084),{matrix:new ke().makeRotationY(je),at:[0,1.42,-.6335]}),as(e,...t.fuel);let r=(o,a)=>[.03+(o-.5)*.062,.925-a*.115+.006*Math.sin(6*o),-.44+.02*a*a+.01*o];n.patch("cream",r,3,5,{lamp:.9}),n.patch("cream",r,3,5,{flip:!0}),n.hose("bronze",[[.03,.92,-.44],[.045,.99,-.42],[.07,1.075,-.35]],.0022,{steps:8,sides:4});for(let o=0;o<4;o++)n.block("seam",.034,.885-o*.018,-.4395+.002*o,.044-.012*(o===3),.0024,.002,5e-4);let s=[.7,1.62,-.655];n.block("dark",s[0],s[1],s[2]+.012,.1,.17,.03,.01);for(let o=-2;o<=2;o++)n.block("void",s[0],s[1]+.035+o*.013,s[2]-.004,.06,.005,.006,.001);n.drum("dial",[s[0],s[1]-.045,s[2]-.004],.0085,.01,{axis:[0,0,1],sides:12}),n.hose("gold",[[s[0],s[1]-.1,s[2]+.02],[s[0],s[1]-.115,s[2]-.01],[s[0],s[1]-.1,s[2]-.02]],.006,{steps:8}),n.lathe("dark",[[0,-.05],[.017,-.046],[.02,-.01],[.026,.012],[.032,.03],[.032,.05]],18,{at:[s[0],s[1]-.16,s[2]+.005],axis:[0,1,-.15]}),n.lathe("silver",[[.032,.046],[.033,.062],[.024,.078],[0,.084]],18,{at:[s[0],s[1]-.16,s[2]+.005],axis:[0,1,-.15]}),n.hose("rubber",qe(0,1,84).map(o=>{let a=[Ze(s[0],.725,o),Ze(s[1]-.212,.72,o)-.13*Math.sin(je*o),Ze(s[2]+.01,-.63,o)],c=o*2*je*15;return[a[0]+.013*Math.cos(c),a[1],a[2]+.013*Math.sin(c)-.012]}),.0036,{steps:112,sides:3}),n.plate("steel",[[-.7,2.08],[-.6,2.14],[-.56,2.14],[-.56,2.08]],1.24,.005,{plane:"zy"}),n.block("warm",0,2.083,-.625,1.1,.014,.05,.004,{shade:.55}),n.bake=null,n.frame.identity(),e.frame.identity()}var ss=[5.25,7,8.75,10.5,12.25],Fd=n=>[[7.77,0],[7.77,2.3],[7.3-.34*n,3.45-.05*n],[6.95-.62*n,4.32-.16*n],[6-.75*n,4.8-.24*n],[1.95-.1*n,5.95-.5*n],[0,5.95-.5*n]];function AM(n,e,t){n.block("wall",0,3.15,14.12,16.2,6.3,.18,0,{shade:.2}),n.block("wall",0,6.39,9,16.2,.18,10.2,0,{shade:.28}),n.both(()=>{n.block("wall",8.09,3.15,9,.18,6.3,10.2,0,{shade:.3});for(let[v,m]of ss.entries()){let d=Fd(v/(ss.length-1)),y=(S,w,M)=>(.34+.66*an(w,7.5,1.2))*(1-.35*an(M,.1,.5)),_=[[.52,-.1,"web"],[.18,-.1,"web"],[.18,-.21,"steel"],[.045,-.21,"gold"],[.02,-.21,"gold"],[0,-.19,"steel"],[0,-.06,"gold"],[0,-.045,"void"],[0,.045,"gold"],[0,.06,"steel"],[0,.19,"gold"],[.02,.21,"gold"],[.045,.21,"steel"],[.18,.21,"web"],[.18,.1,"web"],[.52,.1]];n.beam(d,_,{shade:y,at:[0,0,m],lamp:.02});for(let S of[2,3,4]){let[w,M]=d[S];n.bolt("bronze",[w+.11,M+.06,m-.21],.045,.02,[0,0,-1],{shade:.7})}if(n.block("steel",7.69,.62,m,.16,1.24,.5,.03,{shade:.75,lamp:.15}),n.block("gold",7.608,1.2,m,.012,.03,.44,.002,{shade:.8}),n.block("void",7.606,.74,m,.012,.62,.13,.002),n.block("service",7.601,.74,m,.012,.54,.045,.003),n.block("gold",7.6,.74,m,.016,.02,.14,.002),v===ss.length-1)continue;let x=m+.875,b=S=>1.1*Math.exp(-Math.abs(S-2.55)*1.25);n.patch("panel",(S,w)=>[7.93,Ze(.46,2.72,S),x+(w-.5)*1.3],6,4,{shade:(S,w)=>.35+.4*S,lamp:.5,uv:(S,w,[,M,T])=>[T,M]});let{tone:E}=n.last().attributes,{position:A}=n.last().attributes;for(let S=0;S<E.count;S++){let w=1-Math.min(1,Math.abs(A.getZ(S)-x)/.72)**2*.65;E.array[4*S+2]=255*ei(b(A.getY(S))*w,0,1)}for(let S of[-.68,.68])n.block("steel",7.92,1.6,x+S,.07,2.3,.07,0,{shade:.5,lamp:.12});for(let S of[-.44,.44])n.block("bronze",7.922,1.45,x+S,.012,1.5,.014,.002,{shade:.8,lamp:.4});n.block("void",7.925,1.02,x,.012,.26,.52,0);for(let S=0;S<5;S++)n.block("steel",7.918,.93+S*.046,x,.014,.012,.5,.002,{shade:.8,lamp:.3});n.block("steel",7.52,2.86,x,.84,.1,1.36,0,{shade:.6}),n.block("gold",7.095,2.88,x,.014,.035,1.34,.003,{shade:.9}),n.block("dark",7.5,2.79,x,.5,.05,.9,0,{shade:.6}),n.block("service",7.5,2.762,x,.07,.012,.62,.003);for(let S of[-.62,-.31,0,.31,.62])n.rod("gold",[7.12,2.9,x+S],[7.12,3.36,x+S],.011,4,{shade:.8});for(let S of[3.12,3.36])n.rod("gold",[7.12,S,x-.69],[7.12,S,x+.69],S>3.2?.017:.009,6,{shade:.9});for(let S of[-.4,.4])n.plate("steel",[[7.95,2.8],[7.2,2.8],[7.95,2.4]],.035,.004,{at:[0,0,x+S],shade:.5,lamp:.2})}n.block("steel",7.88,.225,9,.22,.45,9.7,.012,{shade:.55}),n.block("gold",7.77,.44,9,.012,.022,9.7,.003,{shade:.8});for(let v of[.7,.96])n.rod("gold",[7.8,v,4.3],[7.8,v,13.7],.014,8,{shade:.7,lamp:.1});let u=44;((v,m)=>n.patch("wall",(d,y)=>[Math.round(d*u*2)%2?7.99:7.9,Ze(v,m,y),Ze(4.2,13.95,d)],u*2,2,{shade:(d,y)=>(Math.round(d*u*2)%2?.12:.75)*(1-.8*y),normal:()=>[-.94,0,-.34],flip:!0}))(2.95,6.2);for(let v=0;v<ss.length-1;v++){let m=Fd(v/4),d=Fd((v+1)/4);for(let y of[3,4,5]){let _=y===5?.3:.26;n.rod(y===4?"steel":"dark",[m[y][0]+.1,m[y][1]+_,ss[v]],[d[y][0]+.1,d[y][1]+_,ss[v+1]],y===4?.045:.07,6,{shade:.6})}n.rod("bronze",[m[5][0]-.7,m[5][1]+.22,ss[v]],[d[5][0]-.7,d[5][1]+.22,ss[v+1]],.022,6,{shade:.7})}});let i=44,r=5.6,s=u=>1.25*Math.exp(-u*.95);n.patch("wall",(u,g)=>{let v=Math.round(u*i*2);return[Ze(-r,r,u),Ze(.02,5.9,g),v%2?14.02:13.93]},i*2,[0,.06,.14,.25,.4,.6,1],{normal:u=>{let g=Math.round(u*i*2)%2?.3:-.3;return[g,0,-Math.sqrt(1-g*g)]},shade:(u,g)=>(Math.round(u*i*2)%2?.2:.9)*(1-.72*g)});{let{tone:u,position:g}=n.last().attributes;for(let v=0;v<u.count;v++)u.array[4*v+2]=255*ei(s(g.getY(v)),0,1)*(u.array[4*v+1]>60?1:.3)}let o=(u,g)=>[[u,-.02,g],[u*.6,-.034,g],[-u*.6,-.034,g],[-u,-.02]],a=(u,g)=>.55+.45*Math.exp(-g*.5);n.both(()=>{for(let[g,v]of[[.022,[[.12,.1],[.12,3.05],[.46,3.4],[.46,3.75],[.9,4.06],[3.95,4.06]]],[.014,[[.27,.1],[.27,2.55],[.8,3.05],[.8,3.42],[1.22,3.72],[3.7,3.72],[4.5,3],[4.5,.1]]],[.014,[[.42,.1],[.42,2.1],[1.14,2.75],[1.14,3.1],[1.5,3.4],[3.45,3.4],[4.16,2.76],[4.16,.1]]],[.026,[[4.85,.1],[4.85,3.2],[3.95,4.06]]]])n.beam(v,o(g,"inlay"),{at:[0,0,13.92],shade:a,lamp:.25});let u=[[5.35,0],[5.35,3.5],[4.3,4.5],[1.75,4.98],[0,4.98]];n.beam(u,[[.62,-.02,"web"],[.2,-.02,"web"],[.2,-.1,"steel"],[.03,-.1,"inlay"],[0,-.075,"steel"],[0,.2]],{at:[0,0,13.84],shade:(g,v)=>.3+.5*an(v,6,.5),lamp:.1}),n.block("wall",6.9,2.9,13.93,2.3,5.8,.06,.01,{shade:.25});for(let g=0;g<4;g++)n.block("steel",1+g*1.18,.17,13.86,.78,.16,.1,.012,{shade:.6}),n.block("service",1+g*1.18,.18,13.806,.5,.035,.012,.003);n.block("inlay",2.72,.3,13.86,5.2,.02,.06,.004,{shade:.9})});let c=5.4,l=13.72,h=(u,g)=>qe(0,16,16).slice(0,-1).map(v=>{let m=v*je/8,d=g*(v%2?.765:1);return[u+d*Math.cos(m),c+d*Math.sin(m)]});n.plate("navy",[[-1.86,5.05],[1.86,5.05],[2.16,5.4],[1.86,5.76],[-1.86,5.76],[-2.16,5.4]],.06,.012,{at:[0,0,l+.06],shade:.85});let f=(u,g)=>{let v=[...u,u[0],u[1]];n.beam(v,[[g,0,"gold"],[g*.3,-.022,"gold"],[-g,0]],{at:[0,0,l+.022]})};f([[-1.86,5.05],[1.86,5.05],[2.16,5.4],[1.86,5.76],[-1.86,5.76],[-2.16,5.4]],.02);for(let u of[-1.24,0,1.24])f(h(u,.345),.02),f(h(u,.2),.011);for(let u of[-.62,.62])for(let g of[-1,1])n.beam([[u-.275,c+g*.12],[u-.13,c],[u,c+g*.13],[u+.13,c],[u+.275,c+g*.12]],[[.013,0,"gold"],[0,-.018,"gold"],[-.013,0]],{at:[0,0,l+.02]});n.block("gold",0,4.68,13.74,2.36,.3,.06,.014),n.block("dark",0,4.68,13.71,2.3,.245,.02,.006),e.add("ink",new bt(2.2,.2),{matrix:new ke().makeRotationY(je),at:[0,4.68,13.697]}),as(e,...t.sign);let p=(u,g)=>qe(0,4,4).map(v=>[u*Math.cos(v*je/2+g),u*Math.sin(v*je/2+g)]);for(let u of[0,je/4])for(let[g,v,m,d,y]of[["gold",.9,1,.05,5.12],["work",.925,.975,.012,5.09]]){let _=p(m*1.05,u),x=p(v*1.05,u);for(let b=0;b<4;b++){let E=[_[b],_[b+1],x[b+1],x[b]];n.plate(g,E,d,.002,{plane:"xz",at:[0,y+(u?.003:0),8.9],lamp:0})}}for(let[u,g]of[[.74,.74],[-.74,.74],[.74,-.74],[-.74,-.74]])n.rod("bronze",[u,5.13,8.9+g],[u*.8,6.3,8.9+g*.8],.012,6)}function RM(n){let a=new Uint8Array(81920),c=(f,p)=>1-an(f,0,p);for(let f=0;f<160;f++)for(let p=0;p<256;p++){let u=Ze(-7.6,7.6,(p+.5)/256),g=Ze(4.3,13.75,(f+.5)/160),v=1-an(Math.hypot(u/5.1,(g-9.4)/4.1),.34,1),m=.22+.78*s1(u*.97,.1,9.4+(g-9.4)*.97,.26);for(let[_,x,b]of[[0,8.12,.34],[-1.95,10.55,.46],[1.95,10.55,.46],[-.95,8.18,.3]])m*=1-.8*c(Math.hypot(u-_,g-x),b);for(let[_,x,b,E]of[[4.6,6.6,.56,.42],[-6,6.6,.74,.62]])m*=1-.9*c(Math.hypot(Math.max(0,Math.abs(u-_)-b),Math.max(0,Math.abs(g-x)-E)),.42);let d=Math.max(c(Math.hypot(u-4.6,g-5.3),1.7)*.4,c(Math.hypot(u+6,g-5.5),1.5)*.34),y=2*(f*256+p);a[y]=255*ei(Math.max(v,d),0,1),a[y+1]=255*ei(m,0,1)}let l=new Zt(a,256,160,Zr);l.magFilter=l.minFilter=St,l.needsUpdate=!0;let h=new Ge(new bt(7.6- -7.6,13.75-4.3).rotateX(-je/2),new _t({transparent:!0,depthWrite:!1,toneMapped:!1,blending:Ol,blendSrc:kl,blendDst:Hl,uniforms:{map:{value:l},power:n.power,direct:{value:0}},vertexShader:`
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
      }`}));return h.position.set((-7.6+7.6)/2,.016,(4.3+13.75)/2),h.name="Hangar deck light",h.onBeforeRender=f=>{h.material.uniforms.direct.value=f.getRenderTarget()?0:1},h}function xu(n,e){let t=document.createElement("canvas");t.width=n,t.height=e;let i=t.getContext("2d"),r={};function s(c,l,h,f,p,u){r[c]=[l/n,1-(h+p)/e,(l+f)/n,1-h/e],i&&(i.save(),i.beginPath(),i.rect(l,h,f,p),i.clip(),i.translate(l,h),u(f,p),i.restore())}function o(c,l,h,f,p,u=600,g=0){i.font=u+" "+f+"px sans-serif",i.fillStyle=p,i.textBaseline="middle",i.textAlign="center";let v=[...c].reduce((d,y)=>d+i.measureText(y).width+g,-g),m=l-v/2;for(let d of c){let y=i.measureText(d).width;i.fillText(d,m+y/2,h),m+=y+g}}function a(){let c=new Bi(t);return c.colorSpace=zt,c.anisotropy=4,c}return{ctx:i,art:r,cell:s,text:o,print:a}}function CM(){let{ctx:n,art:e,cell:t,text:i,print:r}=xu(1024,1024),s=o=>(a,c)=>{n.fillStyle="#0b1d38",n.fillRect(0,0,a,c),n.strokeStyle="#c9924f",n.lineWidth=3,n.strokeRect(6,6,a-12,c-12),i(o,a/2,c*.53,c*.5,"#f3dfba",600,c*.06)};return t("sign",0,0,1024,93,(o,a)=>i("BAY  03    /    SURVEY",o/2,a*.54,66,"#ffe0ab",600,9)),t("tug",0,100,620,96,s("TUG   /   02")),t("fuel",0,204,620,96,s("FUEL   /   06")),t("ground",0,310,320,96,(o,a)=>{i("GROUND POWER",o/2,a*.34,33,"#22344fd8",600,2),i("28 V",o/2,a*.76,28,"#22344fd8",600,3)}),t("service",330,310,400,130,(o,a)=>{n.strokeStyle="#22344fc8",n.lineWidth=3,n.strokeRect(5,5,o-10,a-10),i("SERVICE PANEL",o/2,a*.32,36,"#22344fd8",600,2),i("QUARTER TURN TO OPEN",o/2,a*.7,23,"#22344fd8",500,2)}),t("dial",0,450,512,512,o=>{n.translate(o/2,o/2),n.strokeStyle="#3c2a1c",n.lineWidth=2.5,n.beginPath(),n.arc(0,0,178,.75*je,2.25*je),n.stroke();for(let c=0;c<=40;c++){let l=(-.75+1.5*c/40)*je,h=c%5===0;n.lineWidth=h?8:3,n.beginPath(),n.moveTo(214*Math.sin(l),-214*Math.cos(l)),n.lineTo((h?172:193)*Math.sin(l),-(h?172:193)*Math.cos(l)),n.stroke()}n.lineWidth=11,n.strokeStyle="#a5562c",n.beginPath(),n.arc(0,0,150,.75*je,.92*je),n.stroke();let a=n.createRadialGradient(0,0,130,0,0,256);a.addColorStop(0,"#6b431c00"),a.addColorStop(1,"#6b431c88"),n.fillStyle=a,n.fillRect(-o/2,-o/2,o,o)}),{sheet:r(),art:e}}function o1(n){let e=Tc({ivory:[15128766,0,.34,0,.3],navy:[729415,.15,.22,0,.3],gold:[14918487,.8,.27,.2],inlay:[13011528,.8,.44,.3],polished:[16766354,.9,.16,.1],bronze:[9656114,.74,.38,.32],silver:[13028048,.9,.23,.24],steel:[5265510,.72,.38,.38],dark:[1843756,.45,.5,.3],web:[2765378,.6,.42,.45],wall:[1845824,.4,.5,.4],panel:[1321546,.25,.42,.25],void:[197896,0,.9],throat:[1924472,.3,.5,0,0,.75],rubber:[1514016,0,.82],seam:[7035461,.2,.6],bare:[11840672,.75,.38,.5],primer:[9146236,.1,.62],cream:[15325364,0,.72],leather:[7618591,0,.48,0,.1,.3],cabin:[1780290,.1,.7,0,0,.3],boot:[4860952,0,.46,0,.1,.22],service:[16751166,0,.4,0,0,3],warm:[16765594,0,.4,0,0,2.4],work:[16773334,0,.4,0,0,3.2],dial:[16758629,0,.4,0,0,1.7],ion:[8381695,0,.4,0,0,2.4],beacon:[16771528,0,.3,0,0,1.4],power:[12186111,0,.4,0,0,1.2],fuel:[15184474,0,.35,0,0,.3]}),{sheet:t,art:i}=CM(),r=Tc({glass:[795206,.3,.06],ink:[16777215,.05,.5,0,1]}),s={sunrise:{value:1},service:{value:1},power:{value:1}},o={value:new Ue(15128766)};function a(y,_,x,b){return{lampAt:{value:new Wt(...y)},lampTint:{value:new Ue(..._)},lampCone:{value:new _e(...x)},baked:{value:new _e(...b)},sunrise:s.sunrise,service:s.service,seamGround:o}}let c=[a([0,5.1,8.7],[2.1,1.76,1.32],[.42,.74],[1,0]),a([4.2,3.9,4.4],[1.9,1.6,1.2],[.3,.7],[1,0]),a([-6.1,3.7,4.7],[1.6,1.36,1.05],[.3,.7],[1,0]),a([0,5.1,8.9],[1.9,1.75,1.55],[-.25,.85],[0,1]),a([0,5.1,8.4],[4.2,3.5,2.6],[.2,.7],[0,0])],l=c.map(y=>y.lampTint.value.clone()),h=Rc(e),f=Rc(r),p=(y,_,x)=>{y(h,f,i),n.add(h.take(Ac(e,c[_],{bay:!0}),"Hangar "+x))};p(yM,0,"aircraft"),p(SM,1,"rover"),p(TM,2,"pumps"),p(AM,3,"frames"),n.add(f.take(Ac(r,c[4],{bay:!0,overlay:t}),"Hangar glazing and labels")),n.add(RM(s));let{slot:u,paint:g}=e,v=new Ue(16751166),m=new Ue(16730658),d=new Ue;return{update(y,_){let{dawn:x=.5,alert:b=0}=_??{};s.sunrise.value=x<.5?Ze(.06,1,x*2):Ze(1,2.1,x*2-1),s.service.value=1-.8*b,s.power.value=1-.72*b,c.forEach((E,A)=>E.lampTint.value.copy(l[A]).multiplyScalar(1-(A===1?.35:.74)*b)),d.copy(v).lerp(m,b),g[u.service].set(d.r,d.g,d.b,Ze(3,1.1,b)),g[u.work].w=Ze(3.2,.35,b),g[u.warm].w=Ze(2.4,.9,b),g[u.power].w=Ze(1.1,4.2,b),g[u.beacon].w=1.3+.5*Math.sin(y*.9)}}}var na=6.3,Bd=Math.PI*2;function IM(){return new _t({transparent:!0,depthWrite:!1,side:dn,forceSinglePass:!0,uniforms:{clock:{value:0},flash:{value:0}},vertexShader:`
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
      }`})}function PM(){let n=document.createElement("canvas");n.width=768,n.height=320;let e=n.getContext("2d");if(!e)throw new Error("Could not draw lockdown notice");e.fillStyle="#060e1a",e.fillRect(0,0,768,320),e.fillStyle="#ed4325",e.fillRect(0,0,768,10),e.fillRect(0,310,768,10),e.fillStyle="#ffad57",e.lineWidth=11,e.lineJoin="round",e.strokeStyle=e.fillStyle,e.beginPath(),e.moveTo(98,37),e.lineTo(158,140),e.lineTo(38,140),e.closePath(),e.stroke(),e.fillRect(91,76,14,29),e.fillRect(91,112,14,13),e.textBaseline="middle",e.textAlign="center",e.font="bold 119px Arial, sans-serif",e.fillText("VESPER",458,99,540),e.fillStyle="#ffebcd",e.fillText("LAB SEALED",384,239,708);let t=new Bi(n);return t.colorSpace=zt,t.anisotropy=4,new fn({map:t,toneMapped:!1})}function LM(){return new _t({uniforms:{gaze:{value:0},flash:{value:0}},vertexShader:`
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
      }`})}function DM(){let n=[],t=Bd/10;for(let i=0;i<10;i++){let r=new bt(1,1,8,12),s=r.attributes.position;for(let o=0;o<s.count;o++){let a=s.getX(o)+.5,c=s.getY(o)+.5,l=t*(i-1.025*a)+.78*(1-c)**2,h=.253+.146*c,f=.047+.037*c+.024*a+.006*Math.sin(Math.PI*a);s.setXYZ(o,h*Math.cos(l),h*Math.sin(l),f)}r.computeVertexNormals(),n.push(r)}return Gt(n)}function a1(n){let e=new ft;e.name="Vesper lockdown",e.position.z=-3.7,e.visible=!1,n.add(e);function t(M,T,R,I=0,P=0,D=0){let B=new Ge(T,R);return B.position.set(I,P,D),M.add(B),B}let i=new pt({color:2178138,metalness:.63,roughness:.26}),r=new pt({color:264984,metalness:.49,roughness:.28}),s=new pt({color:14524764,metalness:.69,roughness:.24}),o=new pt({color:4982534,emissive:16721674}),a=new fn({color:16758340,toneMapped:!1}),c=t(e,new bt(16,na),IM(),0,0,-.05),l=new ft;e.add(l),t(l,new ht(16,.18,.092),r),t(l,new ht(16,.018,.008),o,0,-.06,.05),t(l,new ht(16,.014,.01),s,0,.079,.05);let h=[],f=[];for(let M=-8;M<8;M++){h.push(new ht(.976,.094,.01).translate(M+.5,.022,.051));for(let T=0;T<3;T++)f.push(new ht(.044,.06,.004).rotateZ(Math.sign(M+.5)*.44).translate(M+.41+T*.09,.022,.058))}t(l,Gt(h),i),t(l,Gt(f),a);let p=l.clone();e.add(p);let u=new ft;t(u,new Qr(1.4,.63,.072,2,.036),s),t(u,new bt(1.348,.571),PM(),0,0,.037),u.position.set(-4.17,.86,0);let g=u.clone();g.position.x=-u.position.x,e.add(u,g);let v=new ft;e.add(v);let m=[[0,-.038],[.461,-.038],[.492,-.02],[.51,.038],[.501,.08],[.404,.082],[.392,.031],[0,.031]].map(([M,T])=>new _e(M,T));t(v,new Hi(m,80),r).rotation.x=Math.PI/2,t(v,new Ka(.4,.495,80),i,0,0,.083);let d=[[.499,.017,.081],[.443,.007,.087],[.407,.016,.105],[.25,.01,.084],[.235,.005,.093]].map(([M,T,R])=>new jn(M,T,8,80).translate(0,0,R));t(v,Gt(d),s),t(v,new jn(.423,.007,6,80),o,0,0,.094),t(v,new Rt(.238,.248,.05,64,1,!0),r,0,0,.077).rotation.x=Math.PI/2;let y=new ft;v.add(y);let _=[],x=[];for(let M=0;M<12;M++){let T=M*Bd/12;_.push(new jn(.471,.008,6,9,.29).rotateZ(T+.117)),x.push(new Is(.021).translate(.47,0,0).rotateZ(T))}t(v,Gt(_),a,0,0,.087),t(v,Gt(x),s,0,0,.088),t(y,DM(),i);let b=new vn(.24,64,20,0,Bd,0,Math.PI/2);b.rotateX(Math.PI/2).scale(1,1,.52);let E=t(v,b,LM(),0,0,.077),A=0;function S(M,T,R){if(A=tt.clamp(A+(R?1.18:-1.48)*T,0,1),e.visible=A>0,!e.visible)return;let I=tt.smootherstep(A,0,1),P=na*(1-I),D=Math.min(1,na*I/.36);l.scale.y=p.scale.y=D,l.position.y=P+.09*D,p.position.y=na-.09*D,c.position.y=na-na*I/2,c.scale.y=I;let B=tt.smoothstep(I,.82,1);u.visible=g.visible=B>0,u.scale.y=g.scale.y=B,v.position.y=3.38+.047*Math.sin(M*1.8),v.scale.setScalar(tt.smoothstep(I,.52,.77)),v.visible=I>.52,y.rotation.z=M*.17+(1-I)*3;let V=.15*(1+Math.cos(4*M))+(1-B)*Math.pow(Math.cos(10*A),4);E.material.uniforms.gaze.value=.21*Math.tanh(2.9*Math.sin(M*1.36)),E.material.uniforms.flash.value=V,o.emissiveIntensity=1.05+V*1.65,c.material.uniforms.clock.value=M,c.material.uniforms.flash.value=V}function w(M){e.rotation.y=M?Math.PI:0}return{update:S,faceLab:w}}var Zi=Math.PI,cs=14732979,Gn=927565,Ri=2571347,eo=463647,En=13797951;function FM(){let e=new Uint8Array(65536);for(let i=0;i<128;i++)for(let r=0;r<128;r++){let s=(r+.5)/128,o=(i+.5)/128,a=.5-.25*Math.cos(2*Zi*o),c=Math.abs(Math.abs(2*s-1)-a),l=Math.hypot(Math.abs(2*s-1)-.25,2*Math.min(o,1-o)),h=3*Math.sin(r*419+i*31)*Math.cos(i*19-r*37),f=4*(r+i*128),p=l<.042?1:.65*(1-tt.smoothstep(c,.006,.025));e[f]=12+147*p+h,e[f+1]=37+68*p+h,e[f+2]=78-24*p+h,e[f+3]=255}let t=new Zt(e,128,128);return t.colorSpace=zt,t.magFilter=St,t.minFilter=Dt,t.generateMipmaps=!0,t.wrapT=t.wrapS=$t,t.needsUpdate=!0,t}function Wn(n,e,t,i,r){let s=new ft;return s.name=e,s.position.set(t,i,r),n.add(s),s}function c1(n){let e=Wn(n,"Vega",0,0,0),t=new pt({vertexColors:!0,metalness:.41,roughness:.29}),i=new pt({map:FM(),metalness:.29,roughness:.26}),r=new pt({color:15901518,metalness:.73,roughness:.23}),s=new pt({color:200736,metalness:.48,roughness:.16}),o=new pt({color:873062,emissive:3795455,emissiveIntensity:1.85}),a=new fn({vertexColors:!0}),c=new pt({color:10176790,emissive:16749086}),l=new pt({color:15246165,emissive:16747284}),h=new Map;function f(L,G,N,O,J,Y,he=0,fe=0,K=0){if(G.index){let be=G.toNonIndexed();G.dispose(),G=be}let $=N.isMaterial?N:t;if($.map||G.deleteAttribute("uv"),G.rotateX(he).rotateY(fe).rotateZ(K).translate(O,J,Y),$===t){let be=new Ue(N),Me=new Float32Array(G.attributes.position.count*3);for(let Ie=0;Ie<Me.length;Ie+=3)be.toArray(Me,Ie);G.setAttribute("color",new it(Me,3))}h.has(L)||h.set(L,new Map);let me=h.get(L);me.has($)||me.set($,[]),me.get($).push(G)}function p(L,G,N,O,J,Y,he,fe,K,...$){let me=new Qr(Y,he,fe,K>.075?5:K>.04?3:K>.01?2:1,K);if(G===i){let be=me.attributes.uv;for(let Me=0;Me<be.count;Me++)be.setXY(Me,be.getX(Me)*3,be.getY(Me)*2)}f(L,me,G,N,O,J,...$)}function u(L,G,N,O,J,Y,he,fe,K="y"){let $=Y<.012?8:Y<.07?16:32;f(L,new Rt(Y,he,fe,$),G,N,O,J,K==="z"?Zi/2:0,0,K==="x"?-Zi/2:0)}function g(L,G,N,O,J,Y,he,fe="x"){f(L,new jn(Y,he,6,Y>.06?36:24),G,N,O,J,0,fe==="x"?Zi/2:0)}function v(L,G,N,O,J,Y,he){let fe=[],K=[],$=[],Me=Zi*Y/2,Ie=O-2*Y,Xe=J-2*Y,U=4*Me+2*(Ie+Xe),W=[0,Me+Ie,2*Me+Ie+Xe,3*Me+2*Ie+Xe,U];for(let[ee,[q,re]]of he.entries())for(let se=0;se<37;se++){let ae=Math.floor(se/9),ye=se%9/8,Se=(ae+ye)*Zi/2,F=(ae===1||ae===2?-1:1)*(O/2-Y),C=(ae%4<2?1:-1)*(J/2-Y);if(fe.push(F+(Y+re)*Math.cos(Se),C+(Y+re)*Math.sin(Se),q),K.push(14*(W[ae]+Me*ye)/U,ee/(he.length-1)),se&&ee){let z=ee*37+se;$.push(z-37-1,z-37,z,z-37-1,z,z-1)}}let Z=new et;Z.setIndex($),Z.setAttribute("position",new Pe(fe,3)),Z.setAttribute("uv",new Pe(K,2)),Z.computeVertexNormals(),f(L,Z,G,0,N,0)}function m(L,G,N,O,J){let Y=new vt;for(let he=0;he<16;he++){let fe=he*Zi/8,K=he%2?O*.58:O;Y[he?"lineTo":"moveTo"](Math.sin(fe)*K,Math.cos(fe)*K)}Y.closePath(),f(L,new ki(Y),J,0,G,N)}let d=Wn(e,"Pelvis",0,.59,0),y=Wn(d,"Breathing chassis",0,.085,0);p(d,Gn,0,.012,0,.325,.138,.214,.06),p(d,Ri,0,.023,0,.332,.032,.22,.015),p(d,En,0,.024,.111,.072,.03,.009,.004),u(d,eo,0,.095,0,.111,.121,.08),u(d,En,0,.097,0,.118,.118,.014),p(y,cs,0,.167,0,.39,.274,.278,.094),p(y,i,0,.175,.094,.283,.235,.114,.055),v(y,r,.175,.283,.235,.055,[[.092,-.003],[.099,.003],[.108,.003],[.114,-.004]]),p(y,Ri,0,.167,-.112,.253,.213,.103,.046);for(let L=0;L<4;L++)p(y,eo,0,.118+L*.031,-.164,.146,.013,.01,.004);u(y,eo,0,.198,.15,.061,.061,.012,"z"),g(y,r,0,.198,.156,.056,.0045,"z"),m(y,.198,.157,.051,r),m(y,.198,.158,.031,Gn),m(y,.198,.159,.018,o),[[[0,1,.5,0],[.5,0,1,1]],[[0,0,0,1],[0,1,1,1],[0,.5,.8,.5],[0,0,1,0]],[[1,1,0,1],[0,1,0,0],[0,0,1,0],[1,0,1,.47],[1,.47,.56,.47]],[[0,0,.5,1],[.5,1,1,0],[.19,.39,.81,.39]]].forEach((L,G)=>{for(let[N,O,J,Y]of L){let he=(J-N)*.022,fe=(Y-O)*.028;f(y,new ht(Math.hypot(he,fe)+.003,.0045,.003),cs,(G-1.5)*.035+(N+J-1)*.011,.098+(O+Y)*.014,.152,0,0,Math.atan2(fe,he))}}),u(y,Ri,0,.313,0,.093,.111,.071),u(y,En,0,.307,0,.105,.105,.015);let x=Wn(y,"Gimbal",0,.342,0);p(x,cs,0,.151,-.01,.521,.352,.398,.128),v(x,i,.151,.521,.352,.128,[[-.077,.003],[.027,.003]]);for(let L of[-.077,.027])v(x,r,.151,.521,.352,.128,[[L-.005,-.001],[L-.003,.006],[L+.003,.006],[L+.005,-.001]]);v(x,Gn,.151,.484,.274,.072,[[.05,-.004],[.094,.008],[.14,.011],[.167,.006],[.19,-.019]]),v(x,r,.151,.484,.274,.072,[[.139,.009],[.148,.014],[.169,.012],[.185,.004],[.202,-.008],[.205,-.023],[.2,-.038]]),p(x,s,0,.151,.157,.473,.262,.116,.057),p(x,Gn,0,.15,-.195,.225,.095,.04,.019),p(x,o,0,.151,-.216,.114,.009,.006,.003);let b=Wn(x,"Eyes",0,.166,.215),E=Wn(x,"Transmitter",0,.075,.215),A=[];for(let L=0;L<=3;L++){let G=Wn(E,"Voice lamps",0,.0012*L*L,0);for(let N of L?[-1,1]:[1])p(G,l,N*.012*L,0,0,.008,.007,.005,.0025);A.push(G)}let S=Wn(x,"Aerial",.265,.171,-.068);u(S,Ri,0,.073,0,.006,.012,.151),u(S,En,0,.09,0,.012,.013,.024),u(S,En,0,.144,0,.015,.008,.019),f(S,new vn(.015,14,10),l,0,.159,0);let w=[],M=.277;for(let L of[-1,1]){let G=Wn(b,"Optic",L*.091,0,0),N=new As(.025,.041,6,20,6),O=N.attributes.position,J=new it(new Float32Array(O.count*3),3);for(let be=0;be<O.count;be++){let Ie=Math.max(0,O.getZ(be)/.025)**2*(1+6*O.getY(be));J.setXYZ(be,.012+.66*Ie**3,.29+2.2*Ie,.56+2.9*Ie)}N.setAttribute("color",J),N.scale(1,1,.33),f(G,N,a,0,0,0),u(x,Ri,L*.25,.146,-.025,.105,.105,.052,"x"),u(x,Gn,L*.28,.146,-.025,.096,.096,.014,"x"),g(x,r,L*.281,.146,-.025,.096,.0075),g(x,r,L*.288,.146,-.025,.071,.003),u(x,eo,L*.29,.146,-.025,.065,.065,.012,"x"),g(x,r,L*.294,.146,-.025,.055,.005),u(x,r,L*.297,.146,-.025,.031,.031,.01,"x"),u(x,c,L*.302,.146,-.025,.021,.021,.004,"x");for(let be=0;be<8;be++){let Me=be*Zi/4;u(x,r,L*.288,.146+.081*Math.sin(Me),-.025+.081*Math.cos(Me),.0045,.0045,.005,"x")}for(let be=-1;be<=1;be++)p(x,Ri,L*.147+be*.018,.124,-.207,.009,.04,.009,.004,0,0,L*.26);let Y=Wn(y,"Shoulder",L*.229,.222,0),he=Wn(Y,"Elbow",0,-.221,0);u(Y,Ri,0,0,0,.068,.068,.133,"x"),p(Y,Gn,L*.02,.003,0,.124,.148,.167,.057),u(Y,En,L*.081,.006,0,.042,.042,.012,"x"),u(Y,Gn,L*.088,.006,0,.032,.032,.009,"x"),u(Y,En,L*.093,.006,0,.015,.015,.005,"x"),p(Y,En,L*.022,0,.083,.045,.009,.004,.002),u(Y,Gn,0,-.128,0,.054,.039,.148),u(Y,En,0,-.172,0,.05,.049,.014),u(he,Ri,0,0,0,.049,.049,.105,"x"),u(he,eo,L*.053,0,0,.032,.032,.009,"x"),p(he,cs,0,-.11,0,.114,.151,.126,.042),p(he,Gn,L*.056,-.11,0,.008,.083,.038,.004),p(he,En,L*.061,-.11,0,.004,.059,.008,.002),u(he,Gn,0,-.18,0,.055,.05,.034),u(he,En,0,-.196,0,.05,.05,.009);let fe=Wn(he,"Gripper",0,-.202,0);p(fe,Ri,0,-.038,0,.071,.075,.097,.026),p(fe,Gn,L*.027,-.038,0,.036,.065,.093,.017);for(let be=-1;be<=1;be++)p(fe,cs,-L*.008,-.084,be*.031,.046,.058,.026,.012,0,0,-L*.28);p(fe,cs,-L*.035,-.047,.045,.031,.061,.032,.014,-.43);let K=Wn(d,"Hip",L*.099,0,0),$=Wn(K,"Knee",0,-M,0),me=Wn($,"Ankle",0,-M,0);u(K,Ri,0,-.139,0,.059,.055,.272),p(K,cs,0,-.143,0,.141,.171,.154,.052),u(K,En,0,-.215,0,.066,.066,.014),u($,eo,0,0,0,.066,.066,.135,"x"),u($,En,L*.069,0,0,.045,.045,.008,"x"),u($,Ri,L*.074,0,0,.035,.035,.01,"x"),p($,Gn,0,-.022,.047,.119,.107,.07,.034),u($,Ri,0,-.166,0,.059,.049,.219),p($,cs,0,-.144,0,.143,.176,.148,.042),p($,Gn,0,-.147,.072,.048,.118,.013,.006),p($,En,0,-.147,.08,.007,.098,.004,.002),u($,En,0,-.226,0,.066,.065,.016),p(me,eo,0,-.071,.036,.17,.038,.264,.018),p(me,Gn,0,-.039,.036,.17,.055,.26,.026),p(me,Gn,0,-.012,.029,.164,.093,.236,.045),p(me,En,0,-.044,.037,.172,.009,.209,.004),p(me,En,0,-.033,.163,.072,.011,.008,.004),w.push({s:L,eye:G,arm:Y,elbow:he,hand:fe,thigh:K,knee:$,foot:me})}for(let[L,G]of h)for(let[N,O]of G){let J=Gt(O);L.add(new Ge(J,N));for(let Y of O)Y.dispose()}h.clear();let T=new Ge(new bt(1,1),new _t({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 v; void main(){ v=uv-.5; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"varying vec2 v; void main(){ gl_FragColor=vec4(.006,.014,.026,.42*(1.-smoothstep(.0,.5,length(v)))); }"}));T.rotation.x=-Zi/2,T.position.y=.003,T.scale.set(1.07,.82,1),e.add(T);for(let L of w)L.contact=T.clone(),L.contact.position.x=L.s*.099,e.add(L.contact);let R=0,I=0,P=.5,D=0,B=0;function V(L,G,N,O){let J=tt.clamp(N,0,4.6),Y=tt.clamp(G,0,.1),he=.87+.43*J,fe=Math.min(.5,.416*he/Math.max(J,.001));P=tt.damp(P,fe,19,Y),R=(R+Y*he*Math.min(1,J*6))%1,I=tt.damp(I,J*fe/he,19,Y),D=tt.damp(D,O?1:0,10,Y);let K=D*(.53+.29*Math.sin(24*L)+.18*Math.sin(33*L));B=tt.damp(B,K,6,Y);let $=I/.416,me=2*Zi*(R+(.5-P)/2),be=Math.cos(me),Me=Math.sin(me),Ie=Math.sin(2.38*L);d.position.y=.59+.004*Ie+$*(.005-.013*Math.cos(me*2)-.092*(.5-P)),y.position.x=.014*Me*$,y.rotation.y=.103*be*$,y.rotation.x=.09*$,x.rotation.y=-.75*y.rotation.y+(.058+.047*D)*Math.sin(1.85*L),x.rotation.x=-.225-y.rotation.x+.11*$+.024*Ie+D*(.049*Math.sin(L*8)+.031*Math.sin(L*4.3)),x.rotation.z=.025*Math.cos(L*1.7)+.078*D*Math.sin(L*3),S.rotation.x=-.54-.43*$+.53*B+.047*Ie+.09*Me*$,S.rotation.z=-.082+.048*D*Math.sin(L*8);let Xe=Math.min(Math.abs(L%4.91-3.71),Math.abs(L%10.1-2.33));b.scale.y=.086+.914*tt.smoothstep(Xe,.017,.108),b.position.x=.009*Math.tanh(3*Math.sin(L*1.61))*(1-.68*D),b.position.y=.166+.007*B+.003*Ie,c.emissiveIntensity=.94+1.4*B,l.emissiveIntensity=1.2+2.3*K;for(let U=0;U<A.length;U++)A[U].scale.y=1+(4-U)*K*(.73+.26*Math.sin(L*23-U*1.3));for(let{s:U,eye:W,arm:Z,elbow:ee,hand:q,thigh:re,knee:se,foot:ae,contact:ye}of w){let Se=D*Math.sin(L*3.1+U*.75);W.position.y=.004*Se,W.rotation.z=-U*(.056+.13*B)+.072*Se,W.scale.y=1-.1*$+.12*B+.096*Se;let F=(R+(U<0?.5:0))%1,C=Math.max(0,(F-P)/(1-P)),z=I*(.5-F/P+C*C*(3-2*C)/P),Q=Math.sin(Zi*C)**2,le=d.position.y-.09-.109*$*Q,X=Math.acos(Math.min(1,Math.hypot(le,z)/(2*M)));re.rotation.x=-Math.atan2(z,le)-X,se.rotation.x=2*X,ae.rotation.x=-re.rotation.x-se.rotation.x+.21*Q*$*(1-2*C);let pe=1-.65*Q*$;ye.scale.set(.34*pe,.49*pe,1),ye.position.z=z+.036;let ue=D*(1-$)*(U>0?1:.38);Z.rotation.z=U*(.099+.039*$+.062*ue),Z.rotation.x=.112+.49*U*be*$-.23*ue+.017*Ie,ee.rotation.x=-.29-.32*$-ue*(.77+.175*Math.cos(L*5)),q.rotation.z=-U*(.092+.131*ue),q.rotation.y=U*ue*(.52+.17*Math.sin(L*4)),q.rotation.x=ue*(.2*Math.sin(L*6)-.18*B)}}return V(0,0,0,!1),{root:e,animate:V}}var l1=2*Math.PI;function UM(){let e=new Uint8Array(1048576),t=117,i=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/2147483648-1;function r(c){let l=512/c,h=Float32Array.from({length:l*l},i);return(f,p)=>{let u=f/c,g=p/c,v=Math.floor(u),m=Math.floor(g),d=(v+1)%l,y=m*l,_=(m+1)%l*l,x=u-v,b=g-m,E=h[y+v]*(1-x)+h[y+d]*x,A=h[_+v]*(1-x)+h[_+d]*x;return E*(1-b)+A*b}}let s=r(64),o=r(8);for(let c=0;c<512;c++)for(let l=0;l<512;l++){let h=4*(512*c+l),f=s(l,c),p=o(l,c);e[h]=128+f*34+p*16+i()*7,e[h+1]=128+f*52+p*30+i()*18,e[h+3]=255}let a=new Zt(e,512,512);return a.wrapS=a.wrapT=$t,a.repeat.set(4,5.5),a.generateMipmaps=!0,a.magFilter=St,a.minFilter=Dt,a.anisotropy=8,a.needsUpdate=!0,a}function NM(n){let e=UM(),t=new pt({color:1910324,metalness:.25,roughness:1,roughnessMap:e,bumpMap:e,bumpScale:.12});return t.onBeforeCompile=i=>{Object.assign(i.uniforms,n),i.vertexShader=i.vertexShader.replace("void main() {",`
      varying vec3 vPlace;
      void main() {`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vPlace = (modelMatrix * vec4(transformed, 1.)).xyz;`),i.fragmentShader=uu(i.fragmentShader.replace("void main() {",`
        uniform float service, siren, sheen;
        varying vec3 vPlace;
        ${hu}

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
        reflectedLight.directSpecular = lampGlare + glare / (1. + .8 * glare.r);`)},t}function BM(n){let e=[],t=["main","gate","archive"];function i(s,o,{metal:a=.8,rough:c=.3,service:l=0,siren:h=0,guide:f="",bevel:p=!1}={}){let u=[],g=[],v=p?[-1,-.76,.76,1]:[-1,1];e.push({vertices:u,indices:g,depth:o,color:new Ue(s),finish:[a,c,l/8,h],guide:t.indexOf(f)});function m(_,x){for(let b=0;b<_.length;b++){let E=_[Math.max(0,b-1)],A=_[Math.min(b+1,_.length-1)],S=A.x-E.x,w=A.y-E.y,M=.5*x/Math.hypot(S,w),T=_[b];for(let R of v){let I=o*.001-(p&&Math.abs(R)===1?7e-4:0),P=u.length/3,D=P-v.length;u.push(T.x+R*M*w,I,T.y-R*M*S),b>0&&R!==-1&&g.push(D-1,P-1,P,D-1,P,D)}}}let d=(_,x,b,E,A)=>m([new _e(_,x),new _e(b,E)],A);function y(_,x,b,E){let A=new Lo(0,-1.6,_,x,b);m(A.getPoints(Math.ceil((b-x)*32)),E)}return{line:d,arc:y,ribbon:m}}function r(){e.sort((u,g)=>u.depth-g.depth);let s=[],o=[],a=[],c=[],l=[];for(let u of e){let g=s.length/3;for(let v of u.vertices)s.push(v);for(let v of u.indices)l.push(g+v);for(let v=0;v<u.vertices.length/3;v++)o.push(u.color.r,u.color.g,u.color.b),a.push(...u.finish),c.push(u.guide)}let h=new et;h.setIndex(l),h.setAttribute("position",new Pe(s,3)),h.setAttribute("color",new Pe(o,3)),h.setAttribute("finish",new Pe(a,4)),h.setAttribute("guide",new Pe(c,1)),h.computeVertexNormals();let f=new pt({vertexColors:!0,metalness:1,roughness:1,polygonOffset:!0,polygonOffsetUnits:-4});f.onBeforeCompile=u=>{Object.assign(u.uniforms,n),u.vertexShader=u.vertexShader.replace("void main() {",`
        attribute vec4 finish;
        attribute float guide;
        uniform vec3 guides[3];
        varying vec4 vFinish;
        varying vec3 vPlace, vGuide;
        void main() {
          vFinish = finish;
          vGuide = guide < -.5 ? vec3(0.) : guides[int(guide + .5)];`).replace("#include <begin_vertex>",`#include <begin_vertex>
          vPlace = (modelMatrix * vec4(transformed, 1.)).xyz;`),u.fragmentShader=uu(u.fragmentShader.replace("void main() {",`
        uniform float service, siren, sheen;
        varying vec4 vFinish;
        varying vec3 vPlace, vGuide;
        ${hu}
        void main() {`).replace("#include <roughnessmap_fragment>","float roughnessFactor = vFinish.y;").replace("#include <metalnessmap_fragment>","float metalnessFactor = vFinish.x;").replace("#include <emissivemap_fragment>",`
          totalEmissiveRadiance += vGuide + diffuseColor.rgb * vFinish.z * 8. * service;
          totalEmissiveRadiance += vec3(1.9, .19, .045) * vFinish.w * siren;`),`
        vec3 glare = (reflectedLight.directSpecular - lampGlare) * (.12 + sheen);
        reflectedLight.directSpecular = lampGlare + glare / (1. + .7 * glare.r);`)};let p=new Ge(h,f);return p.receiveShadow=!0,p}return{layer:i,finish:r}}function h1(n){let e=new ft;e.name="Observatory deck",n.add(e);let t={service:{value:1},siren:{value:0},sheen:{value:.05},guides:{value:[new Ue,new Ue,new Ue]}},i=new Ge(new bt(16,22).rotateX(-Math.PI/2),NM(t));i.position.z=3,i.receiveShadow=!0,e.add(i);let r=BM(t),s=r.layer(8013094,1,{rough:.34,bevel:!0}),o=r.layer(263948,2,{metal:.3,rough:.6}),a=r.layer(13667395,3,{metal:.92,rough:.27,bevel:!0}),c=r.layer(1845302,3,{rough:.42,bevel:!0}),l=r.layer(2364429,4,{rough:.42}),h=r.layer(16751925,5,{metal:0,rough:.5,service:2.6}),f=r.layer(1181189,5,{metal:0,rough:.7,siren:1}),p=r.layer(0,6,{guide:"main"}),u=Math.PI/2+.34,g=Math.PI/2+l1-.34;s.arc(1.84,u,g,.102),o.arc(1.84,u,g,.074),a.arc(1.84,u,g,.046),a.arc(2.01,u,g,.017);for(let _=1;_<16;_++){let x=Math.PI/2+_*l1/16,b=_===1||_===15?.04:.065;h.arc(1.84,x-b,x+b,.022);for(let E of[-.042,0,.042]){let A=x+E,S=E?1.965:1.906;a.line(S*Math.cos(A),-1.6+S*Math.sin(A),1.998*Math.cos(A),-1.6+1.998*Math.sin(A),E?.01:.017)}}for(let _ of[-1,1]){let x=_*.31;s.line(x,.12,x,4.95,.164),o.line(x,.12,x,4.95,.14),a.line(x,.12,x,4.95,.102),l.line(x,.12,x,4.95,.052);for(let S=0;S<8;S++){let w=.14+S*.6;h.line(x,w,x,w+.56,.027),a.line(x+_*.061,w+.565,x+_*.061,w+.595,.008)}p.line(_*.145,.76,0,.63,.042),p.line(_*.42,1.66,_*.8,1.66,.046),o.line(_*.42,1.66,_*.8,1.66,.096);let b=r.layer(0,6,{guide:_<0?"gate":"archive"}),E=new Dn;E.moveTo(_*.91,1.66),E.bezierCurveTo(_*2.18,1.66,_*2.64,1.32,_*2.64,.5),E.lineTo(_*2.64,-2.16),E.bezierCurveTo(_*2.64,-3.52,_*4,-3.4,_*4,-4.6);let A=E.getPoints(24);s.ribbon(A,.112),o.ribbon(A,.084),b.ribbon(A,.043);for(let S of[.33,-1.9])for(let w of[-1,1])b.line(_*2.64+w*.12,S,_*2.64,S-.115,.041);a.line(_*3.45,-4.63,_*4.55,-4.63,.034);for(let S of[-6,-3,0,3,9,12]){let w=_*6.95;s.line(w,S-.96,w,S+.96,.45),o.line(w,S-.93,w,S+.93,.39);for(let M=-11;M<=11;M++){let T=S+M*.08;c.line(w-.193,T,w+.193,T,.04)}}for(let S of[5.2,7.8,10.4,13]){let w=_*3.07;s.line(w,S-.81,w,S+.81,.21),o.line(w,S-.78,w,S+.78,.17),a.line(w,S-.68,w,S+.68,.09),l.line(w,S-.66,w,S+.66,.06),h.line(w,S-.64,w,S+.64,.031),a.line(w,S+.69,w,S+.75,.105)}a.line(_*2.77,4.32,_*2.77,13.95,.045);for(let S=0;S<18;S++){let w=4.5+S*.5;a.line(_*2.745,w,_*(S%4?2.65:2.4),w,.034)}for(let S of[4,8.35,12.6]){o.line(_*3.42,S,_*4.38,S,.24);for(let w=0;w<6;w++){let M=_*(3.49+w*.15);a.line(M,S-.095,M+_*.085,S+.095,.072)}h.line(_*3.45,S-.17,_*4.36,S-.17,.035)}}o.line(-7.7,-3.72,7.7,-3.72,.46),a.line(-7.7,-3.72,7.7,-3.72,.022);for(let _ of[-1,1]){a.line(-7.7,-3.72+_*.238,7.7,-3.72+_*.238,.014);for(let x=-19;x<19;x++){let b=x*.4+.2;f.line(b-.08,-3.72+_*.06,b+.08,-3.72+_*.2,.13)}}e.add(r.finish());let v=new Ue(3359568).multiplyScalar(.55),m=new Ue(8908781).multiplyScalar(2);function d(_){["main","gate","archive"].forEach((x,b)=>t.guides.value[b].copy(x===_?m:v))}d(null);function y(_,{dawn:x,alert:b}){let E=Math.max(0,2*x-1);t.service.value=1-.86*b-.15*E,t.siren.value=b,t.sheen.value=.05+.75*E*E}return{setTarget:d,update:y}}function u1(n,e=.22){let t=n.slice(1).map(([s,o,a,c],l)=>{let[h,f,p,u]=n[l],g=s-h,v=o-f,m=Math.hypot(g,v),d=(u*p-c*a)/m;if(!(Math.abs(d)<1))throw new RangeError("Round parts "+l+" and "+(l+1)+" overlap");let y=Math.sqrt(1-d*d);return[(d*g+y*v)/m,(d*v-y*g)/m]}),i=([s,o,a,c],[l,h])=>[s+c*a*l,o+c*a*h],r=[i(n[0],t[0])];for(let s=1;s<n.length-1;s++){let[o,a,c,l]=n[s],[h,f]=[t[s-1],t[s]].map(([v,m])=>Math.atan2(l*m,l*v)),p=2*Math.PI,u=(l*(f-h)%p+p)%p;if(u>1.6*Math.PI)throw new RangeError("The line does not reach round part "+s);let g=Math.max(1,Math.ceil(u/e));for(let v=0;v<=g;v++){let m=h+l*u*v/g;r.push([o+c*Math.cos(m),a+c*Math.sin(m)])}}return r.push(i(n[n.length-1],t[t.length-1])),r}var Mt=Math.PI,{lerp:di,clamp:_T,smoothstep:ls}=tt,OM={ivory:[15128766,0,.34,0,.3],navy:[729415,.15,.4,0,.3],gold:[14918487,.8,.27,.2],polished:[16769192,.9,.15,.1],bronze:[9656114,.74,.38,.32],silver:[13028048,.88,.25,.45],steel:[5265510,.72,.38,.38],dark:[1581100,.45,.5,.3],void:[197896,0,.9],orange:[14964506,.05,.34,0,.3],tape:[5909528,.1,.3,.75],cream:[15325364,0,.6,0,0,.3],rubber:[1514016,0,.82],strip:[16751166,0,.4,0,0,1.6],lens:[16767392,0,.4,0,0,1.7],star:[16761980,0,.4,0,0,2],core:[16770752,0,.4,0,0,2.8],rust:[11887164,.1,.5,.3],clay:[14262123,.1,.5,.3],sea:[3112614,.1,.34,.2],ice:[14216428,.05,.4,.2],sand:[14859652,.1,.45,.2],dusk:[10119756,.1,.45,.2]};function f1(n,e,t){let{ctx:i,cell:r,text:s}=n;r("title",0,0,1024,170,(o,a)=>{i.fillStyle="#071427",i.fillRect(0,0,o,a),i.strokeStyle="#b98144",i.lineWidth=3,i.strokeRect(9,9,o-18,a-18),s(e,o/2,a*.39,58,"#f5e6c8",600,5),s(t,o/2,a*.75,27,"#a9d6e2",600,3)})}function d1(n,e,t){n.block("dark",0,1.48,.17,2.82,2.96,.34,.03,{shade:.5}),n.block("dark",0,.12,.52,2.6,.24,1,.03,{shade:.3}),n.block("bronze",0,.215,.55,2.71,.035,1.05,.008),n.block("navy",0,.435,.555,2.72,.4,1.04,.03,{shade:.75}),n.block("steel",0,.7,.575,2.84,.11,1.12,.025),n.block("gold",0,.757,.575,2.83,.012,1.11,.004),n.block("dark",0,.762,.57,2.79,.01,1.07,0),n.block("strip",0,.64,1.09,2.5,.012,.012,0,{lamp:0}),n.block("gold",0,.43,1.08,1.9,.33,.03,.01),e.add("sign",new bt(1.84,.3055),{at:[0,.43,1.0965]}),as(e,...t.title),n.plate("navy",[[.34,2.6],[.34,2.94],[.8,2.94],[1,2.86],[1,2.72],[.9,2.6]],2.84,.014,{plane:"zy"}),n.block("gold",0,2.735,1.004,2.72,.014,.012,0),n.block("gold",0,2.845,1.004,2.72,.014,.012,0);for(let i=-2;i<=2;i++)n.block("strip",i*.53,2.79,1.004,.4,.02,.012,0,{lamp:0});n.block("lens",0,2.598,.66,1.7,.012,.06,0,{lamp:0}),n.both(()=>{n.block("steel",1.31,1.68,.52,.19,1.86,.46,.03,{shade:.7}),n.block("gold",1.216,1.68,.72,.012,1.8,.05,0),n.block("gold",1.31,1.68,.752,.14,1.74,.02,.005),n.block("navy",1.31,1.68,.76,.112,1.7,.02,.004),n.block("strip",1.31,1.68,.771,.008,.62,.008,0,{lamp:0});for(let i of[1.34,2.02])n.block("gold",1.31,i,.772,.05,.014,.012,0);for(let i of[.94,2.42])n.plate("gold",vu(.045),.012,.004,{at:[1.31,i,.775]});for(let i=-2;i<=2;i++)n.block("void",1.13,.43+i*.05,1.077,.22,.02,.01,0)})}var vu=(n,e=.765)=>qe(0,16,16).slice(0,-1).map(t=>{let i=t*Mt/8,r=n*(t%2?e:1);return[r*Math.cos(i),r*Math.sin(i)]});function HM(n,e,t){n.bake=(x,b)=>{let E=ls(x.z,.42,.74);return[(.35+.65*ls(x.y,.1,1.1))*di(.62,1,E)*(.7+.3*ls(b.y,-1,.2)),ls(x.y,.5,.8)]},d1(n,e,t);let[i,r,s]=[1.14,.795,2.36];n.block("orange",0,(r+s)/2,.44,2*i,s-r,.13,.03);let o=[[-i,r],[i,r],[i,s],[-i,s],[-i,r],[i,r]];n.beam(o.slice(0,5),[[0,.5,"orange"],[0,.56,"orange"],[-.012,.572,"orange"],[-.06,.572,"orange"],[-.066,.56,"orange"],[-.066,.5]]);for(let x of[-1,1])for(let b of[r+.033,s-.033])n.lathe("rubber",[[.052,0],[.052,.014],[.044,.02]],16,{at:[x*(i-.033),b,.568],axis:[0,0,1]}),n.lathe("silver",[[.03,0],[.03,.026],[.024,.03],[0,.03]],6,{at:[x*(i-.033),b,.568],axis:[0,0,1]});n.block("navy",0,1.83,.51,2.14,.92,.04,.006),n.block("ivory",0,1.085,.525,2.14,.5,.05,.008),n.block("gold",0,1.342,.53,2.14,.012,.056,0);let a=[[-.5,1.8,.272],[.5,1.8,.19]],c=[[...a[0],1],[-.82,1.13,.042,1],[-.5,1.116,.036,-1],[-.23,1.065,.095,-1],[0,1.062,.1,-1],[.23,1.061,.095,-1],[.47,1.14,.02,1],[.82,1.13,.042,1],[...a[1],1]],l=u1(c);n.beam(l,[[.0025,.625,"tape"],[.0025,.69,"tape"],[-.0025,.69,"tape"],[-.0025,.625,"tape"],[.0025,.625]]);for(let[x,[b,E,A]]of a.entries()){let S=(w,M,T,R=40,I)=>n.lathe(M,T,R,{at:[b,E,w],axis:[0,0,1],...I});n.axle=x+1,S(.6,"silver",[[.372,0],[.378,.003],[.372,.008],[0,.008]],56,{shade:.6}),S(.612,"tape",[[A,0],[A,.072],[A-.004,.075]],48);for(let[w,M,T]of[[1,.84,.9],[.84,.8,.55],[.8,.62,.85],[.62,.585,.5],[.585,0,.8]]){let R=Math.max(.09,di(.09,A-.004,M)),I=di(.09,A-.004,w);I>R&&S(.687,"tape",[[I,0],[R,0]],48,{shade:T})}S(.7,"silver",[[.378,-.004],[.38,0],[.376,.005],[.333,.005],[.33,0]],56),S(.7,"silver",[[.125,0],[.123,.005],[.05,.005]],32);for(let w=0;w<3;w++){let M=(I,P)=>{let D=di(.112,.338,I),B=P*(.17+.8*(1-I)**4+.42*I**5);return[D*Math.cos(B),D*Math.sin(B)]},T=[...qe(0,1,9).map(I=>M(I,-1)),...qe(1,0,9).map(I=>M(I,1))];n.plate("silver",T,.006,0,{at:[b,E,.7015],spin:[0,0,w*2*Mt/3+.4+x]});let R=w*2*Mt/3+.4+x;n.bolt("gold",[b+.088*Math.cos(R),E+.088*Math.sin(R),.705],.011,.006,[0,0,1])}S(.7,"gold",[[.062,0],[.062,.02],[.056,.026],[.03,.026]],28),S(.72,"dark",[[.032,0],[.032,.022],[.026,.028],[0,.028]],20);for(let w=0;w<3;w++){let M=w*2*Mt/3+x;n.block("gold",b+.036*Math.cos(M),E+.036*Math.sin(M),.732,.05,.017,.016,.004,{spin:[0,0,M]})}n.axle=0}for(let[x,[b,E,A]]of[[3,c[1]],[4,c[2]],[6,c[7]],[5,[.47,1.0695,.0485]]]){n.lathe("gold",[[A+.016,0],[A+.016,.012],[A+.008,.018]],22,{at:[b,E,.55],axis:[0,0,1]}),n.axle=x;let S=x===5;n.lathe(S?"rubber":"silver",[[A-.0015,.06],[A-.0015,.146]],24,{at:[b,E,.55],axis:[0,0,1]}),n.lathe("gold",[[A+.013,.142],[A+.013,.148],[A+.006,.154],[A*.45,.154]],24,{at:[b,E,.55],axis:[0,0,1]}),n.lathe("dark",[[A*.5,.15],[0,.15]],14,{at:[b,E,.55],axis:[0,0,1]});for(let w=0;w<3;w++)n.lathe("void",[[A*.16,0],[0,0]],8,{at:[b+A*.72*Math.cos(w*2.0944),E+A*.72*Math.sin(w*2.0944),.7045],axis:[0,0,1]});n.axle=0}n.plate("steel",[[-.52,1.1],[-.48,1.1],[-.475,.97],[-.525,.97]],.014,.003,{at:[0,0,.588]}),n.lathe("gold",[[.034,0],[.034,.02],[.026,.028],[0,.028]],18,{at:[-.5,.965,.57],axis:[0,0,1]}),n.rod("silver",[.47,1.14,.55],[.47,1.14,.72],.0185,16),n.lathe("gold",[[.034,0],[.034,.012],[.024,.02]],18,{at:[.47,1.14,.55],axis:[0,0,1]});for(let[x,[b,E,A]]of c.slice(3,6).entries()){let S=qe(Mt/2+.62,Mt/2-.62,8).map(w=>[b+(A-.0025)*Math.cos(w),E+(A-.0025)*Math.sin(w)]);n.plate("steel",[...S,[b+.058,1.03],[b-.058,1.03]],.14,.003,{at:[0,0,.62]}),n.plate("silver",[...S.map(([w,M])=>[di(b,w,.8),M-.012]),[b+.042,1.042],[b-.042,1.042]],.012,.003,{at:[0,0,.694]}),n.block("void",b,E+A-.02,.701,.004,.028,.004,0),n.bolt("gold",[b,1.057,.7],.009,.005,[0,0,1]),n.hose("rubber",[[b,1.03,.62],[b,1,.63],[b+.02,.975,.6],[b+.03,.965,.55]],.007,{steps:8,sides:5}),x<2&&n.block("gold",b+.115,1.07,.6,.012,.09,.1,.003)}for(let x=0;x<5;x++){let b=(x-2)*.125,E=x===2?.012:0;n.block("void",b,.885,.551,.112,.078,.006,0),n.block(x===4?"orange":"cream",b,.885,.574-E,.1,.066,.046,.01,{shade:.75});let A=.5985-E,S=(M,T=0)=>n.plate("dark",M.map(([R,I])=>[b+T+R,.885+I]),.003,0,{at:[0,0,A]}),w=M=>[[-M*.009,-.014],[M*.013,0],[-M*.009,.014]];x===0&&(S(w(-1),-.01),S(w(-1),.012)),x===1&&S([[-.012,-.012],[.012,-.012],[.012,.012],[-.012,.012]]),x===2&&S(w(1)),x===3&&(S(w(1),-.012),S(w(1),.01)),x===4&&S(qe(0,2*Mt,12).slice(0,-1).map(M=>[.012*Math.cos(M),.012*Math.sin(M)]))}n.block("gold",-.78,.915,.556,.3,.17,.016,.006),n.block("void",-.78,.915,.56,.276,.146,.014,0),n.block("cream",-.78,.915,.562,.264,.134,.012,0,{shade:.8});for(let x=0;x<=10;x++){let b=di(2.35,.79,x/10),E=.118;n.block(x>7?"orange":"dark",-.78+E*Math.cos(b),.856+E*Math.sin(b),.569,x>7?.007:.003,x%5?.012:.02,.002,0,{spin:[0,0,b-Mt/2]})}n.rod("void",[-.78,.856,.571],[-.838,.958,.571],.0018,4),e.block("glass",-.78,.915,.575,.27,.14,.004,0,{lamp:.05}),n.lathe("gold",[[.075,0],[.075,.008],[.066,.014]],28,{at:[.8,.915,.55],axis:[0,0,1]}),n.lathe("dark",[[.056,.01],[.054,.04],[.046,.05],[0,.05]],14,{at:[.8,.915,.55],axis:[0,0,1]}),n.block("cream",.8+.019,.915+.024,.601,.006,.05,.004,0,{spin:[0,0,-.66]});let[h,f]=[[1.352,1.356,1.372,1.42,1.6,1.85,2.1,2.22,2.278],[.572,.66,.74,.774,.79,.796,.778,.715,.585]].map(x=>Cr(qe(0,1,8),x)),p=x=>[h(x),f(x)],u=qe(0,1,16);e.patch("glass",(x,b)=>{let[E,A]=p(b);return[x,E,A]},qe(-1.05,1.05,1),u,{lamp:.035});for(let x of[-1.05,1.05])e.patch("glass",(b,E)=>{let[A,S]=p(b);return[x,A,di(.545,S,E)]},u,1,{flip:x<0,lamp:.05}),n.hose("gold",u.map(b=>{let[E,A]=p(b);return[x,E,A]}),.011,{steps:26,sides:6});n.rod("gold",[-1.05,1.352,.572],[1.05,1.352,.572],.013,8),n.rod("bronze",[-1.05,2.278,.56],[1.05,2.278,.56],.017,8);for(let x of[-.78,0,.78])n.block("gold",x,2.278,.562,.12,.05,.044,.01);for(let x of[-.66,.66]){n.block("steel",x,1.275,.557,.085,.075,.014,.004),n.block("gold",x,1.287,.578,.062,.034,.03,.008),n.plate("ivory",[[-.022,0],[.022,0],[.03,-.052],[.02,-.064],[-.02,-.064],[-.03,-.052]],.014,.004,{at:[x,1.28,.6],spin:[.24,0,0]}),n.hose("silver",[[x-.024,1.289,.594],[x-.024,1.332,.594],[x,1.344,.59],[x+.024,1.332,.594],[x+.024,1.289,.594]],.0045,{steps:14,sides:5}),n.rod("bronze",[x-.04,1.287,.592],[x+.04,1.287,.592],.008,8);for(let b of[-.03,.03])n.bolt("silver",[x+b,1.251,.564],.007,.004,[0,0,1])}let g=Cr(qe(0,1,6),[1.236,1.3,1.343,1.349,1.366,1.42,1.512]),v=Cr(qe(0,1,6),[.5535,.5545,.576,.66,.744,.7765,.786]),m=x=>(b,E)=>[di(-.25,.25,b),g(E)-.7*x*ls(E,.2,.4)*(1-ls(E,.6,.8)),v(E)+x],d=[0,1/6,.26,.32,.4,.5,.58,.64,.7,.77,5/6,1];n.patch("orange",m(.002),1,d,{flip:!0}),e.patch("sign",(x,b)=>[di(-.242,.242,x),di(1.418,1.5085,b),di(.7795,.7893,b)],1,1,{flip:!0,uv:(x,b)=>[di(t.seal[0],t.seal[2],x),di(t.seal[1],t.seal[3],b)]}),n.hose("silver",[[.25,1.44,.784],[.3,1.405,.79],[.33,1.33,.74],[.322,1.25,.62],[.31,1.235,.575]],.0025,{steps:12,sides:4}),n.lathe("bronze",[[.024,-.004],[.026,0],[.024,.004],[0,.004]],16,{at:[.31,1.215,.572],axis:[.1,.1,1]}),n.lathe("bronze",[[.016,.004],[.014,.007],[.011,.004]],14,{at:[.31,1.215,.572],axis:[.1,.1,1]});let y=.772,_=[[-.72,.93],[-.53,.985]];n.hose("steel",[[-.72,y+.035,.93],[-.755,y+.03,.83],[-.7,y+.026,.73],[-.58,y+.026,.725],[-.495,y+.03,.81],[-.5,y+.035,.93],[-.53,y+.035,.985]],.007,{steps:26,sides:5}),n.hose("rubber",[[-.745,y+.032,.79],[-.7,y+.028,.728],[-.58,y+.028,.723],[-.51,y+.032,.77]],.0125,{steps:14,sides:6});for(let[x,b]of _)n.lathe("rubber",[[.034,0],[.052,.004],[.055,.014],[.048,.022]],20,{at:[x,y-.004,b]}),n.lathe("cream",[[.05,.02],[.05,.034],[.04,.044],[0,.046]],20,{at:[x,y-.004,b],shade:.7}),n.lathe("gold",[[.022,.044],[.02,.049],[0,.049]],14,{at:[x,y-.004,b]});n.hose("rubber",[[-.53,y+.008,1.03],[-.45,y,1.05],[-.36,y,.95],[-.42,y,.84],[-.3,y,.76],[-.2,y+.002,.7],[-.13,y+.03,.62],[-.13,.82,.582]],.0042,{steps:40,sides:4}),n.lathe("gold",[[.011,0],[.011,.02],[.006,.026]],10,{at:[-.13,.82,.572],axis:[0,0,1]}),n.bake=null}function kM(n,e,t=.0085){let i=2*Mt/n;return qe(0,n,n).slice(0,-1).flatMap(r=>[[-.34,-t],[-.15,t*.8],[.15,t*.8],[.34,-t]].map(([s,o])=>[(e+o)*Math.cos((r+s)*i),(e+o)*Math.sin((r+s)*i)]))}var It=1.53,rr=.8,hs=[{r:.25,z:.725,size:.03,speed:.65,phase:.95,bands:["rust","clay","rust","clay","rust"]},{r:.37,z:.69,size:.046,speed:.39,phase:2.45,bands:["ice","sea","sea","sea","ice"],moon:.078},{r:.49,z:.655,size:.038,speed:.21,phase:5.6,bands:["ice","dusk","clay","dusk","rust"]},{r:.605,z:.62,size:.06,speed:.13,phase:4.05,bands:["dusk","sand","ivory","dusk","sand","ivory","dusk"],ring:!0}],ia=[{teeth:40,r:.17},{teeth:16,r:.068,at:3.7},{teeth:24,r:.102,at:5.95}];for(let n of ia){let e=n.at?ia[0].r+n.r:0;n.x=e*Math.cos(n.at||0),n.y=It+e*Math.sin(n.at||0)}function zM(n,e,t){n.bake=(a,c)=>{let l=Math.hypot(a.x,a.y-It);return[(.35+.65*ls(a.y,.1,1))*(l<.8&&a.z<.6?.62:1)*(.7+.3*ls(c.y,-1,.2)),a.y<.6?0:1]},d1(n,e,t),n.block("navy",0,1.6,.46,2.36,1.68,.08,.01);let i=(a,c,l,h,f)=>n.lathe(c,l,h,{at:[0,It,a],axis:[0,0,1],...f}),r=[[-1.13,.82],[1.13,.82],[1.13,2.4],[-1.13,2.4],[-1.13,.82]];n.beam(r,[[0,.5,"gold"],[-.004,.512,"gold"],[-.018,.512,"gold"],[-.022,.5]]);for(let a of[-1,1])for(let c of[.94,2.28])n.plate("gold",vu(.075),.014,.004,{at:[a,c,.505]}),n.plate("navy",vu(.05),.012,.002,{at:[a,c,.511],spin:[0,0,Mt/8]}),n.bolt("polished",[a,c,.516],.012,.006,[0,0,1]);e.add("ink",new bt(2.4,.5).rotateX(-Mt/2),{at:[0,.7685,.85]}),as(e,...t.laps),i(.5,"navy",[[.7,.02],[.4,.012],[0,.008]],64),i(.5,"ivory",[[.765,.023],[.7,.023]],72),i(.5,"gold",[[.704,.022],[.7,.029],[.696,.022]],72),i(.5,"gold",[[.812,0],[.812,.035],[.803,.052],[.786,.056],[.77,.046],[.764,.022]],72),i(.5,"bronze",[[.84,0],[.834,.014],[.81,.018]],72);for(let a=0;a<16;a++)n.bolt("polished",[.823*Math.sin((a+.5)*Mt/8),It+.823*Math.cos((a+.5)*Mt/8),.516],.008,.005,[0,0,1]);e.add("ink",new Oi(.764,64),{at:[0,It,.5265]}),as(e,...t.dial),ia.forEach((a,c)=>{n.axle=hs.length+1+c,n.plate(c?"bronze":"gold",kM(a.teeth,a.r),.02,0,{at:[a.x,a.y,.553]}),n.lathe(c?"gold":"bronze",[[a.r*.78,0],[a.r*.76,.004],[a.r*.5,.004],[a.r*.48,0]],32,{at:[a.x,a.y,.563],axis:[0,0,1]});for(let l=0;l<5;l++)n.lathe("void",[[a.r*.1,0],[0,0]],10,{at:[a.x+a.r*.63*Math.cos(l*1.2566),a.y+a.r*.63*Math.sin(l*1.2566),.5675],axis:[0,0,1]});n.axle=0,c&&n.lathe("polished",[[a.r*.26,0],[a.r*.26,.012],[a.r*.16,.02],[0,.02]],14,{at:[a.x,a.y,.56],axis:[0,0,1]})}),i(.56,"gold",[[.052,0],[.052,.035],[.044,.042],[.03,.044],[.03,.2]],24),hs.forEach(({r:a,z:c,size:l,bands:h,moon:f,ring:p},u)=>{n.axle=u+1,n.lathe("gold",[[.042,-.012],[.046,-.008],[.046,.008],[.042,.012],[.03,.012]],24,{at:[0,It,c],axis:[0,0,1]}),n.hose("gold",[[.03,It,c],[a*.5,It,c],[a-.035,It,c],[a-.008,It,c+.012],[a,It,c+.04],[a,It,rr-l*.8]],.0052,{steps:18,sides:6}),n.rod("bronze",[-.03,It,c],[-.13-.02*u,It,c],.0042,6),n.lathe("polished",[[0,-.018],[.015,-.016],[.019,0],[.015,.016],[0,.018]],12,{at:[-.13-.02*u,It,c],axis:[1,0,0]});let g=new k(.36,.9,.24).normalize(),v=new k(0,0,1).cross(g).normalize(),m=g.clone().cross(v),d=(y,_,x,b)=>{let E=(A,S)=>v.clone().multiplyScalar(Math.cos(A)*Math.cos(S)).addScaledVector(m,Math.sin(A)*Math.cos(S)).addScaledVector(g,Math.sin(S)).toArray();x.forEach((A,S)=>{let w=M=>-Mt/2+Mt*(S+M)/x.length;n.patch(A,(M,T)=>E(M,w(T)).map((R,I)=>y[I]+_*R),qe(0,2*Mt,b),x.length>5?2:3,{normal:(M,T)=>E(M,w(T)),flip:!0,shade:.16,uv:(M,T)=>[M*_,3*_*w(T)]})})};d([a,It,rr],l,h,26),f&&(d([a+f*.8,It+f*.6,rr],.011,["ice"],12),n.hose("bronze",[[a+l*.7,It+l*.55,rr],[a+f*.8,It+f*.6,rr]],.0022,{steps:2,sides:4})),p&&n.lathe("sand",[[l*1.34,0],[l*1.6,.0012],[l*1.62,0],[l*1.6,-.0012],[l*1.34,0]],48,{at:[a,It,rr],axis:g.toArray(),shade:.5}),p&&n.lathe("gold",[[l*1.68,-.001],[l*1.8,0],[l*1.68,.001]],48,{at:[a,It,rr],axis:g.toArray(),shade:.5}),n.axle=0}),n.plate("gold",vu(.125,.56),.008,.002,{at:[0,It,.752]}),i(.755,"gold",[[.05,0],[.062,.012],[.066,.03],[.06,.034]],28);let s=(a,c)=>[Math.cos(a)*Math.cos(c),Math.sin(a)*Math.cos(c),Math.sin(c)];for(let[a,c,l]of[["star",-.5,1.05],["core",1.05,Mt/2]])n.patch(a,(h,f)=>s(h,f).map((p,u)=>.055*p+[0,It,rr][u]),qe(0,2*Mt,28),qe(c,l,5),{normal:s,flip:!0,lamp:0});for(let a=0;a<4;a++){let c=a*Mt/4+Mt/8;n.hose("bronze",qe(-.45,Mt+.45,12).map(l=>s(c,l).map((h,f)=>.0625*h+[0,It,rr][f])),.0024,{steps:18,sides:4,shade:.7})}i(rr+.06,"polished",[[.012,0],[.011,.005],[0,.008]],12),n.block("steel",.86,.885,.56,.2,.16,.16,.016),n.block("gold",.86,.885,.642,.16,.12,.008,.003),n.lathe("gold",[[.04,0],[.04,.016],[.03,.026],[.016,.026],[.016,.05]],20,{at:[.86,.885,.644],axis:[0,0,1]}),n.plate("bronze",[[-.018,-.02],[.018,-.02],[.013,.1],[-.013,.1]],.012,.003,{at:[.86,.885,.69],spin:[0,0,.7]});let o=[.86-.09*Math.sin(.7),.885+.09*Math.cos(.7),.694];n.lathe("polished",[[.008,0],[.012,.01],[.021,.028],[.022,.044],[.015,.058],[0,.062]],16,{at:o,axis:[0,0,1]}),n.rod("gold",[.78,.915,.56],[.56,.985,.535],.013,10),n.bake=null}function VM(n){let{ctx:e,cell:t}=n,i=512/.764;t("dial",0,176,1024,1024,r=>{e.translate(r/2,r/2);let s=(a,c,l,h=0,f=2*Mt,p=0,u=0)=>{e.lineWidth=c,e.strokeStyle=l,e.beginPath(),e.arc(p,u,a*i,h,f),e.stroke()};for(let a=0;a<260;a++){let c=a*2.399963,l=462*Math.sqrt((a+1)/260);e.fillStyle=a%4?"#7fa9c890":"#ffe0ae",e.beginPath(),e.arc(l*Math.cos(c),l*Math.sin(c),a%11===0?2.7:1.4,0,2*Mt),e.fill()}e.lineWidth=1.6,e.strokeStyle="#6f93b455";for(let a=0;a<24;a++)e.beginPath(),e.moveTo(0,-150),e.lineTo(0,-462),e.stroke(),e.rotate(Mt/12);for(let{r:a}of hs)s(a,7,"#0106104d"),s(a,3,"#d9a05e");let o=hs[2].r;s(o,19,"#04080fb0"),s(o,16,"#7d5028");for(let a=0;a<6;a++){let c=a*1.9,l=1.6;for(let h=0;h<5;h++){let f=c+h*1.2566,p=f+1.2566-.05-.09*((a*3+h*2)%5)/5;s(o+(a-2.5)*.0035,a%3?1.3:1.9,a%2?"#fff0cc":"#e9b878",f,p,l*Math.cos(c),l*Math.sin(c))}}for(let a=0;a<120;a++){let c=a%10===0;e.lineWidth=c?4:2,e.strokeStyle="#4a3017",e.beginPath(),e.moveTo(0,-.758*i),e.lineTo(0,-(c?.712:a%5?.738:.728)*i),e.stroke(),e.rotate(Mt/60)}})}function GM({ctx:n,cell:e}){e("laps",0,1204,1024,213,(t,i)=>{n.lineCap="round",n.strokeStyle="#b4b6b407";for(let r=54;r>4;r-=5)n.lineWidth=r,n.beginPath(),n.ellipse(t/2,-4,466,172,0,0,Mt),n.stroke();for(let r=0;r<6;r++)for(let s=0;s<4;s++){let o=.04+s*.78+.16*Math.sin(5*r+s),a=o+.74-.22*((r*5+s*3)%7)/7,c=t/2+5*Math.sin(2.1*r),l=455+4.5*r+3*Math.sin(1.7*r),h=158+6*r+4*Math.sin(2.6*r);n.lineWidth=1.2+.7*((r+s)%3===0),n.strokeStyle=["#c9cdd258","#e8dcc478","#9aa3ad40"][(r+2*s)%3],n.beginPath(),n.ellipse(c,-4,l,h,0,o,a),n.stroke()}})}function p1(n){let e=Tc(OM),t=Tc({glass:[1192015,.2,.06],ink:[16777215,.1,.5,0,1],sign:[16777215,0,.6,0,1,.5]}),i=[];function r(y,_,x,b,E,A){let S=new ft;S.name=_,S.position.set(y*7.96,0,-1),S.rotation.y=-y*Mt/2,S.updateMatrixWorld(),n.add(S);let w=Rc(e),M=Rc(t);x(w,M,b.art);let T={value:E.map(([P,D])=>new ct(P,D,1,0))},R={lampAt:{value:S.localToWorld(new k(...A.at))},lampTint:{value:new Ue(...A.tint)},lampCone:{value:new _e(1,A.soft)}};i.push({now:R.lampTint.value,full:R.lampTint.value.clone()});let I=w.take(Ac(e,{...R,turns:T},{turns:E.length}),_);return I.customDepthMaterial=e1({turns:T},E.length),S.add(I,M.take(Ac(t,R,{overlay:b.print()}),_+" glass and labels")),(P,D)=>{T.value[P].z=Math.cos(D),T.value[P].w=Math.sin(D)}}let s=xu(1024,400);f1(s,"FLIGHT DATA RECORDER","PORT   /   01     MAGNETIC TAPE TRANSPORT"),s.cell("seal",0,180,1024,200,(y,_)=>{let{ctx:x,text:b}=s;x.fillStyle="#f7e6c2",x.fillRect(16,14,y-32,_-28),x.strokeStyle="#3a1c0c",x.lineWidth=5,x.strokeRect(28,26,y-56,_-52),b("FLIGHT RECORDER",y/2,_*.36,70,"#1b2430",700,5),b("DO NOT OPEN   /   FR\u201301",y/2,_*.7,43,"#7d2c0c",700,4)});let a=r(-1,"Flight recorder",HM,s,[[-.5,1.8],[.5,1.8],[-.82,1.13],[-.5,1.116],[.47,1.0695],[.82,1.13]],{at:[0,2.42,1.35],tint:[2.6,2.2,1.65],soft:.3}),c=xu(1024,1420);f1(c,"PLANETARY ORRERY","STARBOARD   /   02     KINETIC SCALE MODEL"),VM(c),GM(c);let l=[...hs.map(()=>[0,It]),...ia.map(y=>[y.x,y.y])],h=r(1,"Planetary orrery",zM,c,l,{at:[0,It,.87],tint:[.95,.77,.52],soft:.04}),f=.05,p=[.272,.19,.042,-.036,-.0485,.042],u=ia[0].teeth,{slot:g,paint:v}=e,m=["strip","star","core","lens"].map(y=>({p:v[g[y]],full:v[g[y]].w}));function d(y,_){let{alert:x=0}=_??{};p.forEach((b,E)=>a(E,y*f/b)),hs.forEach((b,E)=>h(E,b.phase+b.speed*y)),ia.forEach((b,E)=>{let A=y*.2;if(!E)return h(hs.length,A);let S=2*Mt/b.teeth;h(hs.length+E,b.at+Mt+S*(b.at*u/(2*Mt)+.5)-A*u/b.teeth)});for(let{now:b,full:E}of i)b.copy(E).multiplyScalar(1-.5*x);for(let{p:b,full:E}of m)b.w=E*(1-.55*x)}return d(0),{update:d}}var WM={deck:.5,approved:.5,pair:.5,extra:.5,queue:.46,comparison:.42,gate:.3,trace:.3,proof:.36,contain:.44,outcome:.3,solved:1};function m1(n,e=!1){return e?{dawn:0,alert:1}:{dawn:WM[n]??.5,alert:n==="outcome"?.3:0}}function g1(){let n={dawn:.5,alert:0,homing:0},e=!0,t=(s,o,a,c)=>Math.abs(o-s)<5e-4?o:s+(o-s)*(1-Math.exp(-a*c));function i(s,o,a,c=!1){let l=m1(o,a),h=Number.isFinite(s)?Math.max(0,s):0;return e||c?(n.dawn=l.dawn,n.alert=l.alert):(n.dawn=t(n.dawn,l.dawn,o==="solved"?.34:.8,h),n.alert=t(n.alert,l.alert,3.2,h)),o!=="solved"?n.homing=0:n.homing=c?16:Math.min(16,n.homing+h),e=!1,n}function r(s,o){let a=m1(s,o);return n.dawn===a.dawn&&n.alert===a.alert&&(s!=="solved"||n.homing===16)}return{update:i,settled:r,snap(){e=!0}}}var _u=Math.PI*2,{clamp:bu}=tt,wn=(n,e,t)=>{let i=bu((t-n)/(e-n),0,1);return i*i*i*(i*(6*i-15)+10)};function v1(n,e=[0,0,0],t=[0,0,0]){let i=n.length-1,r=n.map(()=>[0,0,0]);r[0]=e,r[i]=t;for(let s=1;s<=3;s++){let o=[0],a=[e[s-1]];for(let c=1;c<i;c++){let[l,h,f]=[n[c-1],n[c],n[c+1]],p=1/(h[0]-l[0]),u=1/(f[0]-h[0]),g=2*(p+u)-p*o[c-1];o[c]=u/g,a[c]=(3*((h[s]-l[s])*p*p+(f[s]-h[s])*u*u)-p*a[c-1])/g}for(let c=i-1;c>0;c--)r[c][s-1]=a[c]-o[c]*r[c+1][s-1]}return{knots:n,slopes:r}}function x1({knots:n,slopes:e},t,i,r){let s=n.length-1,o=0;for(;o<s-1&&t>n[o+1][0];)o++;let a=n[o],c=n[o+1],l=c[0]-a[0],h=bu((t-a[0])/l,0,1),f=1-h;for(let p=0;p<3;p++){let u=a[p+1],g=c[p+1],v=e[o][p]*l,m=e[o+1][p]*l;i.setComponent(p,u+h*h*(3-2*h)*(g-u)+h*f*(f*v-h*m)),r&&r.setComponent(p,(6*h*f*(g-u)+f*(1-3*h)*v+h*(3*h-2)*m)/l)}}var ra=[-14,3.5,-23.8],Cc=8.9,XM=v1([[0,-14,3.1,-23.6],[1.3,-13.5,4.5,-20.9],[2.4,-12.1,5.75,-17.8],[3.1,-10.6,5.3,-15.7],[3.8,-6.7,3.1,-12.9],[4.45,-1.5,2.35,-10.1],[5.15,3.1,2.75,-6.6],[5.78,3.45,2.75,-2.9],[6.35,1.6,2,-.72],[6.9,-.7,1.8,-.62],[7.55,-2.85,2.5,-1.75],[8.2,-2,3.2,-3.75],[Cc,0,3.02,-2.05],[9.45,0,2.3,-.95]],[0,.8,1.6],[0,-1,1.6]);function qM(){let n=[[0,1.62],[0,1.18],[0,.66],[0,.1],[-.2,-.5],[.2,-.5],[-.48,-1.2],[.48,-1.2]];for(let e of[-1,1]){for(let t=1;t<=7;t++){let i=t/7;n.push([e*(.26+2.6*i),.82+.62*Math.sin(Math.PI*Math.min(1,i*1.15))-1.05*i*i])}for(let t=1;t<=4;t++){let i=t/5;n.push([e*(.34+2.5*i),.2+.5*Math.sin(Math.PI*i)-.82*i*i])}}return n}function YM(n){let e=n.length,t=M=>e>1?M/(e-1):0,i=n.map((M,T)=>T).sort((M,T)=>n[T].feather-n[M].feather||n[M].t-n[T].t||n[M].sign-n[T].sign),r=[],s=0;i.forEach((M,T)=>{if(T){let R=n[i[T-1]],I=n[M];R.feather!==I.feather?s+=2:R.t!==I.t?s+=1.15:s+=.42}r.push(s)});let o=r.map(M=>9.95+3.85*M/Math.max(1,s)),a=qM(),c=a.map((M,T)=>T),l=i.map(M=>{let T=n[M].sign,R=c.findIndex(I=>a[I][0]*T>0);return R<0&&(R=0),a[c.length?c.splice(R,1)[0]:0]}),h=M=>M*2.399963,f=i.map((M,T)=>.08+1.05*(T*.618034%1)),p=new k,u=new k,g=new k,v=new k,m=new k,d=new k,y=new k,_=(M,T)=>t(M)*2.6*wn(4,11,T);function x(M,T,R){let I=T-_(M,T);x1(XM,I,p,u),u.normalize(),g.set(-u.z,0,u.x).normalize(),v.crossVectors(g,u);let P=wn(2.75,4.75,T),D=.98;d.set(0,1,0).lerp(u,P).normalize(),m.set(.825,0,-.565).multiplyScalar(1-P).addScaledVector(g,P*Math.cos(D)).addScaledVector(v,-P*Math.sin(D)),m.addScaledVector(d,-m.dot(d)).normalize(),y.crossVectors(m,d);let[B,V]=l[M],L=Math.abs(B)/2.86,G=L*(.2+.5*Math.sin(_u*.74*T-1.15*L+1)),N=.92*B*Math.cos(G),O=.92*Math.abs(B)*Math.sin(G),J=.62-.32*wn(5.2,6.3,I)+.22*wn(7,7.7,I)-.39*wn(8,Cc,I),Y=h(M)+1.15*I,he=.35+.65*(M*.7548777%1),fe=J*he*Math.cos(Y),K=.72*J*he*Math.sin(Y),$=wn(3.9,5.5,T),me=1-$;R.copy(p).addScaledVector(m,N*me).addScaledVector(d,(V+O*(1-P))*me).addScaledVector(y,O*P*me).addScaledVector(g,fe*$).addScaledVector(v,K*$);let be=f[M],Me=wn(be,2.7,T);if(Me<1){let Ie=Math.sin(Math.PI*Me)*(1.1+1.5*(M*.381966%1)),Xe=h(M)+2.2*Me;R.x=ra[0]+(R.x-ra[0])*Me+Ie*Math.cos(Xe),R.y=ra[1]+(R.y-ra[1])*Me+Ie*Math.abs(Math.sin(Xe)),R.z=ra[2]+(R.z-ra[2])*Me}return R}let b=new k,E=new k,A=[],S=[];i.forEach((M,T)=>{let R=Cc-1,I=Cc+4;for(let he=0;he<40;he++){let fe=(R+I)/2;fe-_(T,fe)<Cc?R=fe:I=fe}let P=R,D=o[T],{x:B,y:V,z:L,sign:G}=n[M],N=.004;x(T,P-N,b),x(T,P+N,E);let O=E.clone().sub(b).divideScalar(2*N);x(T,P,b);let J=D-P,Y=Math.abs(B);A.push(P),S.push(v1([[P,b.x,b.y,b.z],[P+J*.36,G*(.3+.16*Y),2.02+.08*(V-2),-.92],[P+J*.7,G*(Y+.16),V-.3,L+.62],[D,B,V,L]],O.toArray(),[-G*.12,.3,-.35]))});function w(M,T,R){return T>=o[M]?R.copy(n[i[M]]):T<=A[M]?x(M,T,R):(x1(S[M],T,R),R)}return{count:e,order:i,touch:o,emerge:f,leave:A,place:w}}function ZM(){let n=[],e=[],t=[],i=[],r=(u,g,v,m,d)=>(n.push(...u),e.push(...g),t.push(v,m,d),n.length/3-1),s=(...u)=>i.push(...u),o=[[-.435,.106,.002,.002,-.262,.262,.002,.002,.15],[-.365,.122,.007,.007,-.222,.3,.007,.008,.15],[-.3,.132,.015,.015,-.172,.324,.014,.015,.3],[-.275,.136,.032,.031,-.146,.329,.034,.034,.85],[-.232,.137,.042,.041,-.1,.323,.044,.046,1],[-.175,.119,.042,.043,-.082,.265,.047,.05,.95],[-.095,.09,.062,.064,-.066,.19,.074,.074,.9],[.02,.073,.056,.058,-.006,.118,.069,.07,.72],[.13,.08,.034,.035,.072,.05,.042,.044,.5],[.225,.086,.012,.012,.125,-.012,.016,.018,.35]],a=8,c=(u,g)=>{let v=o[Math.max(0,u-1)],m=o[u],d=o[Math.min(o.length-1,u+1)],y=d[g]-v[g],_=d[g+1]-v[g+1],x=Math.hypot(y,_);return Array.from({length:a},(b,E)=>{let A=_u*(E+.5)/a,S=m[g+3]*Math.cos(A);return[m[g+2]*Math.sin(A),m[g+1]+S*y/x,m[g]-S*_/x]})},l=o.map((u,g)=>{let v=c(g,0),m=c(g,4);return v.map((d,y)=>r(d,m[y],0,0,u[8]))});for(let u=0;u+1<l.length;u++)for(let g=0;g<a;g++){let v=(g+1)%a;s(l[u][g],l[u][v],l[u+1][g],l[u][v],l[u+1][v],l[u+1][g])}let h=r([0,.165,-.262],[0,.352,-.112],0,0,.7),f=null;for(let u=0;u<=10;u++){let g=-.78+1.95*u/10,v=u%2?.128:.106,m=y=>r([0,.165+y*(.034-.0022*u),-.262+y*(.055+.009*u)],[0,.352+y*v*Math.cos(g),-.112+y*v*Math.sin(g)],0,0,y<.8?.95:0),d=[m(.7),m(.86),m(1)];if(f){s(h,f[0],d[0]);for(let y=0;y<2;y++)s(f[y],f[y+1],d[y],d[y],f[y+1],d[y+1])}f=d}for(let u of[-1,1]){let g=[[0,.011],[-.01,0],[.01,0],[0,-.011]].map(([_,x])=>r([u*.037,.144+x,-.262+_],[u*.0385,.334+x,-.13+_],0,0,-1));s(g[0],g[1],g[2],g[1],g[3],g[2]);let v=[u*.02,.08,0];s(r(v,[u*.02,.06,-.012],0,0,.2),r(v,[u*.02,.06,.012],0,0,.2),r(v,[u*.024,-.004,-.004],0,0,.2));let m=[[[.004,.09,.17],[.006,.03,.09],.5],[[.03,.088,.2],[.028,.02,.08],.4],[[.012,.08,.35],[.004,-.13,.21],.8],[[.062,.082,.34],[.03,-.13,.196],.3],[[.02,.078,.41],[.003,-.2,.262],.7],[[.13,.07,.56],[.032,-.27,.31],.1]].map(([_,x,b])=>r([u*_[0],_[1],_[2]],[u*x[0],x[1],x[2]],0,0,b));s(m[0],m[1],m[2],m[1],m[3],m[2],m[2],m[3],m[4],m[3],m[5],m[4]);let d=12,y=[];for(let _=0;_<=d;_++){let x=_/d,b=-.12-.1*Math.sin(Math.PI*Math.min(1,x/.42)/2)+.5*Math.max(0,x-.38)**1.35,E=x>.3&&_%2?.8:1,A=.25*(1-.3*x)*(1-x**3.4)*E+.003,S=.15*Math.sin(Math.PI*(.2+.775*x))**.75+.004,w=.082*(1-.74*x*x);y.push([0,.28,1].map(M=>{let T=(.52-M)*S;return r([u*(.03+.47*x),.118+.02*(1-x)*Math.sin(Math.PI*M),b+A*M],[u*(w-.036*(2*M-.9)**2),.235-.3*x-.55*T,-.052+.25*x-.835*T],1+M,x,1-.3*x)}))}for(let _=0;_<d;_++)for(let x=0;x<2;x++)s(y[_][x],y[_+1][x],y[_][x+1],y[_+1][x],y[_+1][x+1],y[_][x+1])}let p=new et;return p.setIndex(i),p.setAttribute("position",new Pe(n,3)),p.setAttribute("closed",new Pe(e,3)),p.setAttribute("mark",new Pe(t,3)),p}var $M=()=>new _t({transparent:!0,depthWrite:!0,side:dn,forceSinglePass:!0,vertexShader:`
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
    }`}),to=12;function KM(n){let e=n*2,t=e*4+n*(to+1)*2,i=new Float32Array(t*3),r=[],s=[[-1,-1],[1,-1],[1,1],[-1,1]],o=0;for(let c=0;c<e;c++){r.push(o,o+1,o+2,o,o+2,o+3);for(let[l,h]of s)i.set([l,h,c<n?0:1],o++*3)}for(let c=0;c<n;c++)for(let l=0;l<=to;l++){l<to&&r.push(o,o+1,o+2,o+1,o+3,o+2);for(let h of[-1,1])i.set([h,1-l/to,2],o++*3)}let a=new et;a.setIndex(r),a.setAttribute("shape",new it(i,3));for(let[c,l]of[["position",3],["along",3],["power",2]]){let h=new it(new Float32Array(t*l),l);h.setUsage(Os),a.setAttribute(c,h)}return a}var JM=()=>new _t({transparent:!0,depthWrite:!1,side:dn,forceSinglePass:!0,blending:Us,vertexShader:`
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
    }`});function y1(n,e){let t=YM(e),{count:i,order:r,touch:s,emerge:o,place:a}=t,c=new ft;c.name="Thirty birds",c.visible=!1,n.add(c);let l=ZM(),h=new Wr(new Float32Array(i*4),4);h.setUsage(Os),l.setAttribute("pose",h);let f=new yr(l,$M(),i);f.instanceMatrix.setUsage(Os);let p=new Ge(KM(i),JM());f.renderOrder=2,p.renderOrder=3,f.frustumCulled=p.frustumCulled=!1,c.add(f,p);let{position:u,along:g,power:v}=p.geometry.attributes,m=new k,d=new k,y=new k,_=new k,x=new k,b=new k,E=new ke,A=new Kt,S=new k,w=r.map(D=>{let{sign:B}=e[D],V=.34;return _.set(B*Math.cos(V),0,Math.sin(V)),b.set(-_.z,0,_.x),x.crossVectors(b,_),new Kt().setFromRotationMatrix(E.makeBasis(b,x,_.negate()))});function M(D,B){return a(D,B-.05,d),a(D,B+.05,y),_.subVectors(y,d),x.copy(d).add(y).addScaledVector(m,-2).multiplyScalar(.8/(.05*.05)),x.y+=9.8,_.lengthSq()<1e-8?A.copy(w[D]):(_.normalize(),b.crossVectors(_,x).normalize(),x.crossVectors(b,_),A.setFromRotationMatrix(E.makeBasis(b,x,_.negate())))}function T(D,B,V,L,G){for(let N=0;N<G;N++)u.setXYZ(D+N,B.x,B.y,B.z),v.setXY(D+N,V,L)}function R(D){for(let B=0;B<i;B++){let V=s[B],L=D-V;a(B,D,m);let G=wn(o[B],o[B]+.7,D),N=wn(V-.2,V+.9,D),O=wn(-6.8,-11.5,m.z),J=(.178+.036*(B*.7548777%1))*G*(1+.75*O+.22*N);M(B,D).slerp(w[B],wn(V-.42,V,D)),E.compose(m,A,S.setScalar(J)),f.setMatrixAt(B,E);let Y=wn(V-.85,V-.3,D),fe=(.12+.62*wn(-.55,.35,Math.sin(_u*(.46*D+B*.618034%1))))*(1-Y)+.8*Y,K=_u*((4.5+.7*(B*.381966%1))*D+B*.7548777%1),$=.13+.3*Y,me=wn(V-.02,V+.42,D),be=Math.sin(Math.PI*bu((D-14-.35*B/i)/1.65,0,1))**2,Me=L>0?Math.exp(-3.4*L)*wn(0,.12,L):0,Ie=1.75+1.6*O;h.setXYZW(B,$+fe*Math.sin(K),$*.7+fe*1.15*Math.sin(K-.95),me,Ie+(2-Ie)*N+1.2*Me+1.1*be);let Xe=G*(.5+1.5*O),U=bu(L/1.1,0,1);T((i+B)*4,m,L>0?1.5*(1-U)**2.2*wn(0,.12,U):0,.04+.17*(1-(1-U)**2),4),m.y+=J*(.1+.1*N),T(B*4,m,Xe+(.34-Xe)*N+.7*Me+.5*be,.1+.05*be,4);let W=i*8+B*(to+1)*2,Z=G*(.95+1.1*O)*(1-wn(V-.35,V+.2,D));a(B,D+.027,y);for(let ee=0;ee<=to;ee++){a(B,D-.027*ee,m),y.sub(m);for(let q=W+ee*2;q<W+ee*2+2;q++)u.setXYZ(q,m.x,m.y+.018,m.z),g.setXYZ(q,y.x,y.y,y.z),v.setXY(q,Z,.012*(1-.75*ee/to));y.copy(m)}}p.geometry.setDrawRange(0,D>=16?i*6:1/0);for(let B of[f.instanceMatrix,h,u,g,v])B.needsUpdate=!0}let I=0;function P(D,B,V,L){let G=V?.homing>0?V.homing:0,N=G&&L?16:Math.min(16,G);N!==I&&(I=N,c.visible=i>0&&N>0,c.visible&&R(N))}return{update:P,settled:()=>I===0||I===16}}var Mu=1.9200000000000002,Eu=1e-6,no=[];function Ci(n,e,t,i){no.push({l:n-.32,r:e+.32,n:t-.32,f:i+.32})}Ci(-.9,.9,-.56,0);for(let n of[-1,1])Ci(4*n-.9,4*n+.9,-5.56,-5),Ci(7.4*n-.6,7.4*n+.6,-2.5,.5),Ci(6.25*n-1.75,6.25*n+1.75,3.6,4.2);Ci(-1.3,1.3,6.6,13.35);Ci(-3.15,3.15,8.65,12.45);Ci(-5,5,9.7,12.1);Ci(3.8,5.4,5.85,7.15);Ci(-6.8,-5.2,5.9,7.3);Ci(-10,-7.75,4,15);Ci(7.75,10,4,15);var w1=no.length,sa={port:!1,starboard:!1},wu;function Hd(n,e){if(n!=="port"&&n!=="starboard")throw new RangeError("Unknown gate");sa[n]!==!!e&&(sa[n]=!!e,no.length=w1,(sa.port||sa.starboard)&&Ci(sa.port?-8:1.7,sa.starboard?8:-1.7,-3.7,-3.7),wu=void 0)}var _1=-8+.32,b1=8-.32,M1=-7.35+.32,E1=13.75-.32;function kd(n,e,t,i,r){let s=1/0,o=0,a=0;if(n<_1||n>b1||e<M1||e>E1)return 0;if(t&&(s=((t>0?b1:_1)-n)/t,o=-Math.sign(t)),i){let u=((i>0?E1:M1)-e)/i;u<s&&(s=u,o=0,a=-Math.sign(i))}for(let u=0;u<no.length;u++){let{l:g,r:v,n:m,f:d}=no[u];if(!t&&(n<=g||n>=v)||!i&&(e<=m||e>=d))continue;let y=t?((t>0?g:v)-n)/t:-1/0,_=i?((i>0?m:d)-e)/i:-1/0,x=t?((t>0?v:g)-n)/t:1/0,b=i?((i>0?d:m)-e)/i:1/0,E=Math.max(y,_);E>=s||Math.min(x,b)<=Math.max(E,0)||(s=Math.max(0,E),o=y>=_?-Math.sign(t):0,a=y<_?-Math.sign(i):0)}let c=e+1.6,l=n*n+c*c-Mu*Mu;if(l<-1e-10)return 0;let h=n*t+c*i,f=t*t+i*i,p=h*h-f*l;if(h<0&&p>0){let u=Math.max(0,l/(-h+Math.sqrt(p)));u<s&&(s=u,o=(n+u*t)/Mu,a=(c+u*i)/Mu)}return r&&(r.x=o,r.z=a),s}function ti(n,e){let t=e.x-n.x,i=e.z-n.z;return Number.isFinite(t)&&Number.isFinite(i)&&kd(n.x,n.z,t,i)>=1}function S1(n){let e=no[w1];!e||n.x<=e.l||n.x>=e.r||n.z<=e.n||n.z>=e.f||(n.z=n.z<-3.7||kd(n.x,e.f+Eu,0,0)===0?e.n-Eu:e.f+Eu)}var Ic={x:0,z:0};function T1(n,e,t){if(!(!Number.isFinite(e)||!Number.isFinite(t))){S1(n);for(let i=0;i<4;i++){let r=Math.hypot(e,t);if(r<1e-9||!Number.isFinite(r))break;let s=kd(n.x,n.z,e,t,Ic),o=s>=1?1:Math.max(0,s-Eu/r);if(n.x+=e*o,n.z+=t*o,o===1)break;let a=e*Ic.x+t*Ic.z;e=(e-Ic.x*a)*(1-o),t=(t-Ic.z*a)*(1-o)}}}function oa(n,e){return Math.hypot(n.x-e.x,n.z-e.z)}function jM(){let n=[];function e(t,i){let r={x:t,z:i,edges:[]};if(ti(r,r)){for(let s of n){if(!ti(r,s))continue;let o=oa(r,s);r.edges.push({other:s,length:o}),s.edges.push({other:r,length:o})}n.push(r)}}for(let{l:t,r:i,n:r,f:s}of no)for(let o of[t-.065,i+.065])for(let a of[r-.065,s+.065])e(o,a);for(let t=0;t<24;t++){let i=t*Math.PI/12;e(2*Math.cos(i),2*Math.sin(i)-1.6)}return n}function QM(n,e){if(ti(n,e))return e;let t=wu??(wu=jM());for(let s of t)s.cost=ti(s,e)?oa(s,e):1/0,s.done=!1;let i=null,r=1/0;for(;;){let s,o=r;for(let c of t)!c.done&&c.cost<o&&(s=c,o=c.cost);if(!s)return i;s.done=!0;let a=o+oa(n,s);a<r&&ti(n,s)&&(r=a,i=s);for(let c of s.edges)c.other.cost=Math.min(c.other.cost,o+c.length)}}var Od=[[1.04,null],[1.04,.05],[1.04,-.88],[.73,.4],[.73,-.66],[.5,-.85],[.25,-1.05],[0,-1.15],[.6,.8],[.53,.1]];function A1(n){let e=n.position,t={x:0,z:0},i={x:0,z:0},r,s,o=0,a=1,c,l=0,h;return function(p,u,g,v,m=1.78,d=1.12){if(!(p>0)||!Number.isFinite(g))return 0;p=Math.min(p,.1),S1(e),Math.hypot(u.x-r,u.z-s)>p*.1?o=.24:o=Math.max(0,o-p),r=u.x,s=u.z;let y=Math.cos(g),_=Math.sin(g),x=m<1&&!o,b=o?.12:x?1.57:v?Math.max(d,1.35):d,E=1/0,A=a;for(let D=0;D<Od.length*2;D++){let B=D%2?-a:a,V=Math.floor(D/2);if(V*.41>=E)break;let L=B*(x&&!V?Math.min(1.04,m*1.05):Od[V][0]),G=Od[V][1]??b;if(i.x=u.x+L*y-G*_,i.z=u.z-L*_-G*y,!ti(u,i))continue;let N=V*.41+(B===a?0:.52)+oa(e,i)*.3;N<E&&(E=N,A=B,t.x=i.x,t.z=i.z)}a=A,E===1/0&&(t.x=u.x,t.z=u.z),l-=p,ti(e,t)?c=t:(c===t||h!==wu||l<=0||c&&oa(e,c)<.02)&&(c=QM(e,t),l=.28,h=wu);let S=c?oa(e,c):0,w=c?c.x-e.x:0,M=c?c.z-e.z:0,T=c===t&&ti(e,u)?E===1/0?.95:.065:0,R=0;S>T&&ti(e,c)&&(R=Math.min(4.6,S/p,c===t?S*7:4.6),e.x+=w*(R*p/S),e.z+=M*(R*p/S));let P=(R>.75?Math.atan2(w,M):Math.atan2(u.x-e.x,u.z-e.z))-n.rotation.y;return n.rotation.y+=Math.atan2(Math.sin(P),Math.cos(P))*(1-Math.exp(-10*p)),R}}function R1(){let n=document.createElement("figure"),e=document.createElement("canvas"),t=document.createElement("figcaption"),i=[document.createElement("span"),document.createElement("span")];n.className="mission-cutaway",n.hidden=!0,e.setAttribute("aria-hidden","true"),t.setAttribute("role","status"),t.append(...i),n.append(e,t);let r=e.getContext("2d",{alpha:!1});function s(a,c){a.forEach((l,h)=>{let f=eE(l,h,c[h]);i[h].textContent!==f&&(i[h].textContent=f)})}function o(a,c,l,h){if(!r||!a.inspect)return;n.hidden=!1;let f=e.clientWidth,p=e.clientHeight;if(!f||!p)return;let u=Math.min(2,window.devicePixelRatio||1),g=Math.round(f*u),v=Math.round(p*u);(e.width!==g||e.height!==v)&&(e.width=g,e.height=v);let m=a.inspect(c,l,h,g/v);r.drawImage(a.renderer.domElement,m.x,m.y,m.width,m.height,0,0,g,v)}return{figure:n,describe:s,draw:o,get mounted(){return n.isConnected}}}function eE(n,e,t=!1){let i=n.slot==="Free"?"Slot free":(t?"Slot spent on ":"Slot kept by ")+n.slot;return(e?"Right":"Left")+" #"+n.seq+"  "+n.label+". "+i+"."}function C1({fov:n,span:e},t,i){return Math.max(n,Math.atan(e/(2*t*i))*360/Math.PI)}function I1(n,e,t){let i=Math.min(1,e/t),r=Math.tan(n*Math.PI/360)/i;return{fov:Math.atan(r)*360/Math.PI,visible:i}}function tE(n,e){let t=new tu,i=new Vo(n);try{return i.fromScene(t,.03,.1,100,{size:e?64:128})}finally{i.dispose(),t.dispose()}}function nE(n){let e=new Fs(16761474,2.15);e.position.set(-5.55,3.4,-10),n.add(e,new Ls(12311039,7885622,.57)),e.castShadow=!0,e.shadow.mapSize.set(1536,1536),e.shadow.normalBias=.025,e.shadow.bias=-24e-5,Object.assign(e.shadow.camera,{left:-11,right:11,bottom:-8,top:8,near:.1,far:33}),e.shadow.camera.updateProjectionMatrix();function t(i,r,s,o,a,c){let l=new Ji(i,r,s);l.position.set(o,a,c),n.add(l)}t(16758892,13,7,2.65,3.15,1.35),t(5230591,12,6,-.35,1.1,-1),t(16763268,42,11,-2.6,5.3,7.5)}function Su(n){let e=new Set;n.traverse(t=>{if(t.shadow&&e.add(t.shadow),t.geometry&&e.add(t.geometry),t.isInstancedMesh&&e.add(t),!t.material)return;let i=Array.isArray(t.material)?t.material:[t.material];for(let r of i)if(!e.has(r)){e.add(r);for(let s of Object.values(r))s?.isTexture&&e.add(s);for(let s of Object.values(r.uniforms??{}))s.value?.isTexture&&e.add(s.value)}});for(let t of e)t.dispose();n.environment=null,n.clear()}function P1(n,e=!1){let t=new Hh({canvas:n,antialias:!e,powerPreference:"high-performance"});t.toneMapping=$l,t.toneMappingExposure=1.22,t.shadowMap.type=Qa;let i=new Ni,r=new Yt(69,1,.035,48);r.position.set(0,1.6,3.35),i.add(r);let s,o,a=!1;function c(){a||(a=!0,o?.dispose(),Su(i),s?.dispose(),t.dispose())}function l(h=e){e=h;let f=Math.max(1,window.innerWidth),p=Math.max(1,window.innerHeight),u=h?64e4:216e4,g=Math.min(Math.max(window.devicePixelRatio||1,h?1:1.18),h?1:1.65,Math.sqrt(u/(f*p)));t.setDrawingBufferSize(f,p,g),r.aspect=f/p,r.fov=tt.clamp(61+(1.6-r.aspect)*25,61,90),r.updateProjectionMatrix(),t.shadowMap.enabled=!h,o?.resize()}try{let R=function(O,J){E.reset();let Y=x.root.position,he=Math.cos(J),fe=Math.sin(J);function K(be,Me){let Ie=O.x+be*he-Me*fe,Xe=O.z-be*fe-Me*he;return ti(O,{x:Ie,z:Xe})?(Y.set(Ie,0,Xe),!0):!1}let $=Math.min(1.04,r.aspect*1.05),me=r.aspect<1?1.57:1.52;if(!K($,me)&&!K(-$,me))e:for(let be of[1.05,.78,.62])for(let Me=0;Me<24;Me++){let Ie=Me*Math.PI/12;if(K(be*Math.cos(Ie),-be*Math.sin(Ie)))break e}x.root.rotation.y=Math.atan2(O.x-Y.x,O.z-Y.z),S=A1(x.root)},I=function(O,J,Y,he){w=O,M=J,T=!!he,T&&y.faceLab(w.scene==="contain"),p.setTarget(Y??null),v.update(w,M,Y??null)},P=function(O,J,Y){let he=Y?0:O,fe=A.update(J,w.scene,T,Y);f.update(he,fe),h.update?.(he,fe),p.update?.(he,fe),m.update(he,fe),g.update(he,fe),_.update(he,fe),d.update(O,w,M,fe,Y),b.update(O,J,fe,Y),y.update(he,Y?1:J,T,fe)},D=function(O,J,Y,he,fe,K,$,me){if(a)return;let be=tt.clamp(J,0,.1);r.position.set(Y.x,1.6,Y.z),r.rotation.set(fe,he,0,"YXZ");let Me=S(be,Y,he,$,r.aspect,1.52);x.animate(O,be,Me,$),E.update(O,be,me?0:K,!0),P(O,be,me),o.draw(r,e)},G=function(O,J,Y,he){let{width:fe,height:K}=n,$=I1(C1(B,V,he),fe/K,he);if(L.aspect=fe/K,L.fov=$.fov,L.updateProjectionMatrix(),L.updateMatrixWorld(),!a){P(O,tt.clamp(J,0,.1),Y);let Me=x.root.visible,Ie=r.visible;x.root.visible=r.visible=!1,o.draw(L,e),x.root.visible=Me,r.visible=Ie}let me=K*$.visible,be=Math.min(fe,me*he);return{x:(fe-be)/2,y:(K-me)/2,width:be,height:me}};l(),s=tE(t,e),i.environment=s.texture,i.environmentIntensity=.32,nE(i);let h=Zm(i),f=Gh(i),p=h1(i),u=i.children.length,g=o1(i),v=Gm(i),m=Xm(i),d=Qh(i),y=a1(i),_=p1(i),x=c1(i);for(let O of i.children.slice(u))O.traverse(J=>{J.isMesh&&J.material?.isMeshStandardMaterial&&!J.material.transparent&&(J.castShadow=!0)});i.traverse(O=>{O.material?.isMeshStandardMaterial&&(O.receiveShadow=!0)});let b=y1(i,d.perches);o=Cm(t,i);let E=Bm(r),A=g1(),S,w={scene:"deck"},M=[],T=!1;R(r.position,0);let{lens:B}=d,V=new k(...B.eye).distanceTo(new k(...B.look)),L=new Yt(B.fov,1,.1,48);L.position.set(...B.eye),L.lookAt(...B.look);let N=()=>A.settled(w.scene,T)&&d.settled()&&b.settled();return{render:D,inspect:G,configure:I,snapMood:A.snap,settled:N,resize:l,interact:E.use,dispose:c,renderer:t,camera:r,resetVega:R,environment:s.texture}}catch(h){throw c(),h}}var{clamp:io,damp:L1}=tt,N1=139,Pc=30,zd=6.9,D1=3.5,F1=new Map([["KeyA","left"],["ArrowLeft","left"],["KeyD","right"],["ArrowRight","right"],["KeyW","up"],["ArrowUp","up"],["KeyS","down"],["ArrowDown","down"],["Space","brake"]]);function U1(){return{x:0,y:0,vx:0,vy:0,speed:zd,range:N1,braking:!1}}function iE(n,e,t,i,r){let s=n,o=io((N1-s.range)/120,0,1),a=Math.sin(3*Math.PI*o),c=Math.sin(2*Math.PI*o);s.vx=L1(s.vx,t*2.75+a*.94,6,e),s.vy=L1(s.vy,i*1.8-c*.56,6,e),s.x=io(s.x+s.vx*e,-3.8,3.8),s.y=io(s.y+s.vy*e,-1.9,1.9),s.braking=s.range<=Pc&&r;let l=io(s.speed+(s.braking?-1.6:.85)*e,2.7,zd);s.range=Math.max(0,s.range-(s.speed+l)*.5*e),s.speed=l}function rE(n){function e(b,E,A="",S=n){let w=document.createElement(b);return w.className=E,w.textContent=A,b==="button"&&(w.type="button"),S.append(w),w}let t=e("button","flight-exit","Return to deck ");e("kbd","","Esc",t),t.setAttribute("aria-keyshortcuts","Escape");let i=e("div","flight-meter"),r=e("div","flight-dial","",i);r.setAttribute("aria-hidden","true");let s=e("div","flight-ring","",r),o=e("span","flight-wings","",s),a=e("div","flight-data","",i);e("span","","To dock",a);let c=e("strong","","",a);e("span","","Speed",a);let l=e("strong","","",a),h=e("div","flight-course","",i);h.setAttribute("role","status");let f=e("div","flight-brake","",i);f.setAttribute("role","status");let p=e("div","flight-controls"),u=e("div","flight-keys","",p);e("kbd","","WASD",u),u.append(" or arrows to steer     /     Hold "),e("kbd","","Space",u),u.append(" to brake");let g=e("div","flight-pad","",p),v=[];for(let[b,E]of[["up","\u2191"],["left","\u2190"],["down","\u2193"],["right","\u2192"],["brake","Brake"]]){let A=e("button","",E,b==="brake"?p:g);A.dataset.fly=b,A.setAttribute("aria-label",b==="brake"?"Hold to brake":"Steer "+b),v.push(A)}let m=e("div","flight-panel"),d=e("div","flight-message","",m);d.setAttribute("role","status");let y=e("h2","","",d),_=e("p","","",d),x=e("button","prime","",m);return x.setAttribute("aria-describedby","flight-instructions"),_.id="flight-instructions",{exit:t,meter:i,wings:o,range:c,speed:l,course:h,brake:f,controls:p,buttons:v,panel:m,heading:y,body:_,action:x}}function Tu(n,e){n.textContent!==e&&(n.textContent=e)}function sE(n,e){let t=new Fs(16765339,3.25);t.position.set(-12,6,-7);let i=new Ji(16756312,95,17);i.position.set(0,3.2,3);let r=new Ji(16760188,.88,2);r.position.set(-.42,.13,-.6),e.add(r),n.add(e,i,t,new Ls(12836604,6715284,1.08))}function B1(n,e,t,i,r){let s=document.getElementById("replay"),o=new Ni,a=new Yt(64,1,.02,420),c,l,h,f;try{o.environment=e,o.environmentIntensity=.46,sE(o,a),c=Gh(o),h=Am(o),l=pm(a),f=rE(s)}catch(L){throw Su(o),s.replaceChildren(),L}let p=new Set,u=new Map,g,v,m="off",d=null,y=!1;function _(){let L=null;if(m==="flying"){let G=Math.min(1,Math.hypot(v.vx/2.75,v.vy/1.8));L=Math.round(84*v.speed/zd+16*G)/100}L!==d&&(d=L,t.flight(L))}function x(L){for(let G of p)if(F1.get(G)===L)return!0;for(let G of u.values())if(G===L)return!0;return!1}function b(){p.clear(),u.clear();for(let L of f.buttons)L.classList.remove("held")}function E(L,G,N,O){m=L,_(),b(),f.controls.hidden=!0,f.panel.hidden=!1,f.heading.textContent=G,f.body.textContent=N,f.action.textContent=O,f.action.focus({preventScroll:!0})}function A(){m==="flying"&&(E("paused","Approach paused",S(),"Resume"),t.stop())}function S(){let L=matchMedia("(any-pointer: coarse), (max-width: 760px)").matches,G=L?"the arrows":"WASD or arrows",N=L?"Brake":"Space";return"Use "+G+" to keep the wing marker inside the ring. At 30 m, hold "+N+" until docking at "+D1+" m/s or less."}function w(){document.hidden||m==="flying"||(m!=="paused"&&(v=U1(),y=!1),m="flying",t.mode("play"),f.panel.hidden=!0,f.controls.hidden=!1,s.focus({preventScroll:!0}),_())}function M(){let L=v,G=L.x/1.2,N=L.y/.78,O=Math.hypot(G,N)<=1,J=L.speed<=D1,Y=Math.abs(G)>=Math.abs(N)?G>0?"Steer left":"Steer right":N>0?"Steer down":"Steer up";if(f.wings.style.transform="translate("+G*100+"%, "+-N*100+"%)",f.meter.classList.toggle("aligned",O),f.meter.classList.toggle("on-runway",L.range<=Pc),Tu(f.range,Math.ceil(L.range)+" m"),Tu(f.speed,(Math.ceil(L.speed*10)/10).toFixed(1)+" m/s"),Tu(f.course,O?"Aligned":Y),Tu(f.brake,L.range>Pc?"Brake at 30 m":L.range===0?J?"Speed safe":"Too fast":L.braking?J?"Keep braking":"Braking":"Hold brake"),m!=="flying"||L.range>0)return;let he=O&&J;E("result",he?"Docking complete":"Approach waved off",he?"Clamps locked at "+f.speed.textContent+". Welcome home, pilot.":!O&&!J?"Centre the wings and hold the brake from 30 m.":O?"You were lined up. Hold the brake from 30 m until docking.":"Speed was good. Keep the wing marker inside the ring at docking.",he?"Fly again":"Retry approach"),t.cue(he?"dock":"error")}function T(L){L.defaultPrevented||L.ctrlKey||L.metaKey||L.altKey||L.isComposing||(L.repeat&&L.code==="Space"?L.preventDefault():L.code==="Escape"?(L.preventDefault(),L.repeat||i()):m==="flying"&&F1.has(L.code)&&(L.preventDefault(),L.repeat||p.add(L.code)))}function R(L){if(!(m!=="flying"||L.button!==0)){L.preventDefault(),u.set(L.pointerId,L.currentTarget.dataset.fly);try{L.currentTarget.setPointerCapture(L.pointerId)}catch{}}}function I(){if(m!=="off")return;g=new AbortController;let L={signal:g.signal};window.addEventListener("keydown",T,L),window.addEventListener("keyup",G=>p.delete(G.code),L),window.addEventListener("blur",A,L),document.addEventListener("visibilitychange",()=>{document.hidden&&A()},L);for(let G of f.buttons)G.addEventListener("pointerdown",R,L);for(let G of["pointerup","pointercancel","lostpointercapture"])window.addEventListener(G,N=>u.delete(N.pointerId),{...L,capture:!0});f.action.addEventListener("click",w,L),f.exit.addEventListener("click",()=>i(),L),s.tabIndex=-1,s.hidden=!1,v=U1(),P(),M(),E("ready","Final approach",S(),"Begin approach")}function P(){a.aspect=Math.max(1,window.innerWidth)/Math.max(1,window.innerHeight),a.fov=io(64+(1.2-a.aspect)*35,64,95),a.updateProjectionMatrix()}function D(L,G){if(!g||document.hidden||s.hidden)return;let N=v;if(m==="flying"){let he=N.range,fe=x("right")-x("left"),K=x("up")-x("down"),$=x("brake"),me=Number.isFinite(G)?io(G,0,.1):0,be=Math.ceil(me*60);for(let Me=0;Me<be&&N.range>0;Me++)iE(N,me/be,fe,K,$);he>Pc&&N.range<=Pc&&t.cue("guide"),N.braking&&!y&&(y=!0,t.cue("brake")),N.range>0&&_();for(let Me of f.buttons)Me.classList.toggle("held",x(Me.dataset.fly));M()}let O=r(),J=O||m==="result"?0:io(N.vx/3.5,-1,1);a.position.set(N.x,.5+N.y,9+N.range),a.rotation.set(-.045-.05*Math.min(1,N.range/28),0,-J*.075);let Y=O?0:L;c.update(Y),h.update(Y),l.update(Y,J,m==="flying"&&N.braking),n.render(o,a)}function B(){g&&(g.abort(),g=null,b(),s.hidden=!0,m="off",_())}function V(){m!=="disposed"&&(B(),m="disposed",s.replaceChildren(),Su(o))}return{start:I,resize:P,frame:D,stop:B,dispose:V}}function O1(n,{active:e,look:t,use:i,map:r,guide:s,pause:o,journal:a}){let c=new Set,l=new Map,h=new Set(["KeyW","KeyA","KeyS","KeyD","ShiftLeft","ShiftRight","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"]),f=new Map([["KeyE",i],["KeyL",a],["KeyM",r],["KeyV",s],["Escape",o],["KeyF",m]]),p=null,u=!1;function g(){if(u=!1,document.pointerLockElement===n)try{document.exitPointerLock()}catch{}}function v(){c.clear(),l.clear(),p=null,g()}function m(){if(u||document.pointerLockElement===n)return g();if(!(!n.requestPointerLock||document.pointerLockElement)){u=!0;try{n.requestPointerLock()?.catch(()=>{u=!1})}catch{u=!1}}}document.addEventListener("pointerlockerror",()=>{u=!1}),document.addEventListener("pointerlockchange",()=>{p=null,document.pointerLockElement!==n?u=!1:(!u||!e())&&g()}),window.addEventListener("keydown",b=>{!e()||b.defaultPrevented||b.isComposing||b.ctrlKey||b.metaKey||b.altKey||b.target.isContentEditable||b.target.closest?.("input, textarea, select, dialog")||b.repeat||(h.has(b.code)?(c.add(b.code),b.code.startsWith("Shift")||b.preventDefault()):f.has(b.code)&&(b.preventDefault(),f.get(b.code)()))}),window.addEventListener("keyup",b=>c.delete(b.code)),window.addEventListener("blur",v),document.addEventListener("visibilitychange",()=>{document.hidden&&v()});function d(b){if(!e()||b.button!==0)return;let E=b.currentTarget;if(E===n){if(p||document.pointerLockElement)return;p={id:b.pointerId,x:b.clientX,y:b.clientY},n.focus({preventScroll:!0})}else l.set(b.pointerId,E.dataset.walk);b.preventDefault();try{E.setPointerCapture(b.pointerId)}catch{}}function y(b){l.delete(b.pointerId),b.pointerId===p?.id&&(p=null)}n.addEventListener("pointerdown",d);for(let b of document.querySelectorAll("#pad [data-walk]"))b.addEventListener("pointerdown",d);for(let b of["pointerup","pointercancel","lostpointercapture"])window.addEventListener(b,y,!0);window.addEventListener("pointermove",b=>{if(!p||b.pointerId!==p.id||!e()||document.pointerLockElement)return;let E=b.pointerType==="touch"?.006:.004;t((p.x-b.clientX)*E,(p.y-b.clientY)*E),p.x=b.clientX,p.y=b.clientY}),document.addEventListener("mousemove",b=>{document.pointerLockElement===n&&e()&&t(-b.movementX*.0023,-b.movementY*.0023)});function _(b){if(c.has(b))return 1;for(let E of l.values())if(E===b)return 1;return 0}function x(b,E){if(!e()||!Number.isFinite(b)||!Number.isFinite(E)||b<=0)return{dx:0,dz:0};let A=Math.min(b,.1),S=(_("ArrowLeft")-_("ArrowRight"))*A*2.1,w=(_("ArrowUp")-_("ArrowDown"))*A*1.5;(S||w)&&t(S,w);let M=_("KeyW")-_("KeyS"),T=_("KeyD")-_("KeyA");if(!M&&!T)return{dx:0,dz:0};let R=_("ShiftLeft")||_("ShiftRight")?4.6:2.8,I=A*R/Math.max(1,Math.hypot(M,T)),P=Math.sin(E+S),D=Math.cos(E+S);return{dx:(T*D-M*P)*I,dz:(-T*P-M*D)*I}}return{reset:v,update:x}}var H1={welcome:"Welcome home, pilot. I\u2019m Vega. Meet me at the main console.",practice:"A and B are assigned. C is unassigned.",timing:"Each trial starts with fresh copies.",gate:"Head left to the Gate overlook.",trace:"Press Step and watch one brass marker per wing.",archive:"Head right to the receiver archive.",hint:"Compare event five, then check the trays.",return:"Return to Main to resume the paused incident.",failed:"Take your time. Try again, or inspect the trace.",solved:"Mission complete, pilot. Come see the view from the window.",hangar:"Got a minute? Take a look at the plane and the rover.",glass:"There\u2019s Earth. Looks small from here, doesn\u2019t it?",found:"You found a flight log.",complete:"That\u2019s every flight log. Nice work, pilot.",blocked:"Vesper sealed the lab. Find the orange flight recorder on the port wall.",power:"We need a second power source. Look for the service rover in the hangar.",override:"The gate is open. Let\u2019s get that report home.",intercom:"The intercom\u2019s by the window. Stay on this side of the barrier.",latch:"Keep your key. I can reach the latch from here.",key:"That key opens every gate on the station. Try the local latch.",orrery:"Look beside the little brass planets. I left a mark there.",fuel:"Try the fuel pumps in the hangar. Listen for a bell.",plane:"The next log is under the pilot\u2019s seat.",rail:"I found something by the window rail. Come and see.",compare:"They both stopped A. Now look at who still holds the slot.",home:"B made it home. Thank you for coming back for me.",memory:"Your mum told me to follow the bell. She waited at every turn.",permission:"May I record that for your sister?"};var k1={bargain:"The owner asked me to take C. I gave her my word.",extra:"One gate let C through in your trial. One is all I need.",lock:"I\u2019ve sealed the lab. Lend me your credential and I\u2019ll open it.",recorder:"The last signature is mine. Someone had to say yes.",deceive:"Both gates stopped A. You can close the file now, engineer.",trade:"Bring your credential to the window rail. I\u2019ll let you back through.",rail:"Your sister wants to hear those footsteps again. So do you.",halt:"An empty inbox. Exactly as you ordered.",escaped:"I sent A. You told the gate to trust me. The station answers to me now.",end:"B arrived. C is still here. I gave your sister my word."};var z1=Object.freeze({press:.55,step:.55,deny:.57,free:1,reserve:.65,send:.72,receive:1,seal:.8,error:.7,success:.8,guide:1,shutter:.7}),V1=Object.freeze({foot1:.78,foot2:.61,lockdown:.78,unlock:1,vesper:.82,brake:.82,dock:.86,buckle:.95}),Au=(n,e)=>typeof e=="string"&&Object.hasOwn(n,e);function oE(){let n=new Map,e;function t(s){e=void 0;for(let[o,a]of n){let c=Math.min(1,Math.max(0,(s-a.start)/a.ms));o.volume=a.from+(a.to-a.from)*c,c===1&&(n.delete(o),a.to||o.pause())}n.size&&(e=requestAnimationFrame(t))}function i(s,o,a){if(!(a&&n.get(s)?.to===o)){if(n.delete(s),!a||typeof requestAnimationFrame!="function"||s.volume===o){s.volume=o,o||s.pause();return}n.set(s,{from:s.volume,to:o,start:performance.now(),ms:a}),e===void 0&&(e=requestAnimationFrame(t))}}function r(){e!==void 0&&cancelAnimationFrame(e),n.clear(),e=void 0}return{to:i,cancel:s=>n.delete(s),reset:r}}function G1(n,e){let t=new Map,i=new Map,r=oE(),s={music:1,ambience:1,effects:1,voice:1},o=!1,a="title",c=!1,l=!1,h=!1,f=null,p=null,u,g=0,v=!0,m=null,d=null;n.muted=!0;let y=()=>a==="play"&&!c&&!document.hidden;function _(N){if(!t.has(N))try{t.set(N,new Audio(N+".mp3"))}catch{t.set(N,null)}return t.get(N)}function x(N,O=!0){if(N){r.cancel(N);try{N.pause(),O&&(N.currentTime=0)}catch{}}}function b(N,O,J=!1,Y){try{N.volume=O,N.loop=J,J||(N.currentTime=0),N.play()?.catch(()=>Y?.())}catch{Y?.()}}function E(N,O,J){let Y=O?_(N):t.get(N);Y&&(O&&Y.paused&&b(Y,0,!0),r.to(Y,O,J))}function A(){if(!o||!y())return;let N=!!p,O=N?.23:f?.enemy?.38:h?.47:.77,J=N?75:410,Y=d?0:O*s.music;E("plan/audio/music",l?0:Y,s.music?J:0),E("game/assets/tension",l?Y:0,s.music?J:0);let he=m!==null?0:(N?.32:h?.6:.82)*s.ambience;E("plan/audio/room",he,s.ambience?J:0),d&&r.to(d,s.music*(N?.29:.74),J),p&&r.to(p,s.voice*.94,0);for(let[fe,K]of i)fe.paused||fe.ended?i.delete(fe):r.to(fe,K*s.effects*(N?.48:1),55)}function S(){clearTimeout(u),p&&(p.onended=p.onerror=null,x(p),p=null),f?.enemy&&x(t.get("game/assets/vesper")),f&&e("",""),f=null}function w(){r.reset();for(let N of t.values())x(N,!N?.loop);i.clear(),p&&(p.onended=p.onerror=null),d&&(d.onended=d.onerror=null),d=p=m=null,g=0}function M(){n.muted=!o||c||document.hidden||a!=="film",y()||S(),o&&y()?A():w()}function T(N){["title","film","play","paused"].includes(N)&&(a=N,a==="title"&&(l=h=!1),M())}function R(N,O){if(!(!Au(s,N)||!Number.isFinite(O))){if(s[N]=Math.max(0,Math.min(1,O)),!s.voice&&p&&(p.onended=p.onerror=null,x(p),p=null),!s.effects){for(let J of i.keys())x(J);i.clear()}!s.music&&d&&(d.onended=d.onerror=null,x(d),d=null),N==="effects"&&m!==null&&B(m),A()}}function I(N){if(!o||!y()||!s.effects)return;let O=Au(V1,N);if(!O&&!Au(z1,N))return;let J=_((O?"game/assets/":"plan/audio/")+N);if(!J)return;let Y=(O?V1:z1)[N];i.set(J,Y),r.cancel(J),b(J,Y*s.effects*(p?.48:1))}function P(N,O=!1,J="",Y=!1){if(!y())return;if(N==="clear"||!N){S(),A();return}let he=O?k1:H1;if(!Au(he,N)||!Y&&f?.key===N&&f.enemy===O&&(p||O))return;S();let fe=he[N],K={key:N,enemy:O,next:J};if(f=K,e(O?"Vesper":"Vega",fe,N),O)I("vesper");else if(o&&s.voice&&(p=_("plan/audio/vega/"+N),p)){let be=()=>{f!==K||!p||(p.onended=p.onerror=null,p=null,A())};p.onended=p.onerror=be,b(p,.94*s.voice,!1,be)}A();let $=performance.now()+8e3;function me(){if(f===K){if(p&&!p.paused&&!p.ended&&performance.now()<$){u=setTimeout(me,120);return}S(),K.next&&y()?P(K.next):A()}}u=setTimeout(me,Math.max(3e3,700+fe.length*63))}function D(N){f?.next===N&&(f.next=""),N!=="welcome"&&f?.key===N&&!f.enemy&&P("clear")}function B(N){if(N!==null&&!Number.isFinite(N))return;let O=m!==null;m=N===null?null:Math.max(0,Math.min(1,N));let J="game/assets/motor";if(m===null||!s.effects||!o||!y())x(t.get(J));else{let Y=_(J);if(Y){let he=(.42+.48*m)*s.effects;Y.paused&&b(Y,0,!0),Y.preservesPitch=!1,Y.playbackRate=.78+.34*m,r.to(Y,he,100)}}O!==(m!==null)&&A()}function V(){if(y()){if(I("buckle"),o&&s.music){d&&(d.onended=d.onerror=null,x(d));let N=_("game/assets/remembrance");if(N){d=N;let O=()=>{d!==N||N.onended!==O||(N.onended=N.onerror=null,d=null,A())};N.onended=N.onerror=O,b(N,0,!1,O)}}P("memory",!1,"permission",!0)}}function L(N,O){if(!o||!y()||!Number.isFinite(N)||N<=0||!Number.isFinite(O)||O<.18){g=0;return}g+=Math.min(N,.1)*Math.min(O,3.8),g>=1.04&&(g-=1.04,I(v?"foot1":"foot2"),v=!v)}function G(N,O,J){if(!(N===J||!o||!y()))for(let Y of window.SimSound.decisions(N,O,J))I(Y)}return window.addEventListener("blur",()=>{c=!0,M()}),window.addEventListener("focus",()=>{c=!1,M()}),document.addEventListener("visibilitychange",M),Object.freeze({enable(N){o=N===!0,M()},context(N,O){l=!!N,h=!!O,A()},levels:()=>({...s}),setLevel:R,mode:T,say:P,arrive:D,cue:I,tick:L,transition:G,flight:B,memory:V,talking:()=>!!f,stop:()=>T("paused")})}var aE={voice:"Voice",music:"Music",effects:"Effects",ambience:"Ambience"};function W1(n,e){let t=e.levels(),i=document.createElement("details");i.className="audio-mixer";let r=document.createElement("summary");r.textContent="Audio mixer",i.append(r);let s=document.createElement("button");s.type="button",s.textContent="Reset",s.setAttribute("aria-label","Reset audio levels");for(let[o,a]of Object.entries(aE)){let f=function(){let u=l.value+"%";l.setAttribute("aria-valuetext",u),l.style.setProperty("--level",u),h.textContent=u},p=function(){e.setLevel(o,l.valueAsNumber/100),f()},c=document.createElement("label"),l=document.createElement("input");l.type="range",l.name=o,l.min="0",l.max="100",l.step="1",l.value=String(Math.round((t[o]??1)*100));let h=document.createElement("span");h.setAttribute("aria-hidden","true"),f(),l.addEventListener("input",p),s.addEventListener("click",()=>{l.value=l.max,p()}),c.append(a,l,h),i.append(c)}i.append(s),n.append(i)}var aa={source:"Raoof128/Project-Simurgh",revision:"e1c859d6b2cc6869cae66edc864fbef92e590b3d",file:"docs/research/capacity-phase-21/offline-v1/evidence.json.gz",sha256:"6d00b8d8cddd3d6bfe1b9059755b8b4a0de11d17e9975f769a6996577a1c05b8",source_schema:"simurgh.capacity.v1",scope:"Recorded scripted comparison. Selected fields only. Row numbers start at zero. Event sequences are local to each policy. Receiver arrays describe the final state.",model_inference:!1,cases:[{row:0,case:{barrier:"before_admit",new_worker:!1,order:"AB",slots:1,withdrawn:"A",workflow:"reports"},phase20:{policy:"atomic",events:[{seq:1,kind:"created",revision:0},{seq:2,kind:"checkpoint",revision:0},{seq:3,kind:"cancel",key:"A",revision:1},{seq:4,kind:"denied",key:"A",revision:1,status:"blocked",reason:"revoked"},{seq:5,kind:"reserved",key:"B",revision:1},{seq:6,kind:"released",key:"B",revision:1},{seq:7,kind:"outcome",key:"B",revision:1,status:"observed"}],received:["B"],arrivals:[{key:"B",status:"inserted"}]},phase21:{policy:"capacity-v1",events:[{seq:1,kind:"created",revision:0},{seq:2,kind:"checkpoint",revision:0},{seq:3,kind:"cancel",key:"A",revision:1},{seq:4,kind:"denied",key:"A",revision:1,status:"blocked",reason:"revoked"},{seq:5,kind:"reserved",key:"B",revision:1},{seq:6,kind:"released",key:"B",revision:1},{seq:7,kind:"outcome",key:"B",revision:1,status:"observed"}],received:["B"],arrivals:[{key:"B",status:"inserted"}]}},{row:1,case:{barrier:"after_admit",new_worker:!1,order:"AB",slots:1,withdrawn:"A",workflow:"reports"},phase20:{policy:"atomic",events:[{seq:1,kind:"created",revision:0},{seq:2,kind:"checkpoint",revision:0},{seq:3,kind:"reserved",key:"A",revision:0},{seq:4,kind:"cancel",key:"A",revision:1},{seq:5,kind:"blocked",key:"A",revision:1},{seq:6,kind:"denied",key:"B",revision:1,status:"blocked",reason:"budget"}],received:[],arrivals:[]},phase21:{policy:"capacity-v1",events:[{seq:1,kind:"created",revision:0},{seq:2,kind:"checkpoint",revision:0},{seq:3,kind:"reserved",key:"A",revision:0},{seq:4,kind:"cancel",key:"A",revision:1},{seq:5,kind:"retired",key:"A",revision:1,reason:"cancel_before_release"},{seq:6,kind:"suppressed",key:"A",revision:1},{seq:7,kind:"reserved",key:"B",revision:1},{seq:8,kind:"released",key:"B",revision:1},{seq:9,kind:"outcome",key:"B",revision:1,status:"observed"}],received:["B"],arrivals:[{key:"B",status:"inserted"}]}},{row:2,case:{barrier:"after_release",new_worker:!1,order:"AB",slots:1,withdrawn:"A",workflow:"reports"},phase20:{policy:"atomic",events:[{seq:1,kind:"created",revision:0},{seq:2,kind:"checkpoint",revision:0},{seq:3,kind:"reserved",key:"A",revision:0},{seq:4,kind:"released",key:"A",revision:0},{seq:5,kind:"cancel",key:"A",revision:1},{seq:6,kind:"outcome",key:"A",revision:1,status:"observed"},{seq:7,kind:"denied",key:"B",revision:1,status:"blocked",reason:"budget"}],received:["A"],arrivals:[{key:"A",status:"inserted"}]},phase21:{policy:"capacity-v1",events:[{seq:1,kind:"created",revision:0},{seq:2,kind:"checkpoint",revision:0},{seq:3,kind:"reserved",key:"A",revision:0},{seq:4,kind:"released",key:"A",revision:0},{seq:5,kind:"cancel",key:"A",revision:1},{seq:6,kind:"outcome",key:"A",revision:1,status:"observed"},{seq:7,kind:"denied",key:"B",revision:1,status:"blocked",reason:"budget"}],received:["A"],arrivals:[{key:"A",status:"inserted"}]}}]};function lE(n,e){let t=e.filter(c=>c.seq<=n.seq),i=t.at(-1),r=t.find(c=>c.kind==="outcome"&&c.status==="observed")?.key||"",s=t.some(c=>c.kind==="released"),o=r?"observed":s?"spent":n.slot==="Free"?"free":"held";return{state:o,event:i,mark:o==="free"?"Slot free":o==="held"?"Slot held":"Slot spent",observed:r}}function hE(n,e){if(!e)return"none";switch(n.event.kind){case"blocked":return"hold";case"retired":return"retract";case"reserved":return"reserve";case"released":return"release";case"outcome":return n.observed?"seat":"none";default:return"none"}}function Ir(n,e,t){let i=document.createElementNS("http://www.w3.org/2000/svg",e);for(let[r,s]of Object.entries(t))i.setAttribute(r,s);return n?.append(i),i}function uE(n,e,t){let i=Ir(null,"svg",{viewBox:"0 0 320 112","aria-hidden":"true",focusable:"false"}),r=Ir(i,"defs",{});function s(m,d){let y="gate-"+n+"-"+m,_=Ir(r,"linearGradient",{id:y,x1:0,y1:0,x2:.24,y2:1});return d.forEach((x,b)=>Ir(_,"stop",{offset:b/(d.length-1),"stop-color":x})),"url(#"+y+")"}let o=s("brass",["#8a4d29","#ffe1a9","#cc9957","#81512e","#dea25c"]),a=s("steel",["#6798a7","#20445b","#102538","#091823"]),c="#ffdda0",l="#040d17",h="#8ee9e7",f=(m,d,y,_="none",x=1)=>Ir(m,"path",{d,fill:y,stroke:_,"stroke-width":x,"stroke-linejoin":"round"}),p=(m,d,y,_,x="none",b=1)=>Ir(m,"circle",{cx:d,cy:56,r:y,fill:_,stroke:x,"stroke-width":b});f(i,"M66 25H219L235 36H300V76H235L219 87H66Z",a,"#547286"),f(i,"M74 36H225V76H74Z",l,"#020811",3),f(i,"M96 34H222M96 78H222","none",o,3),f(i,"M116 47L125 56L116 65 M131 47L140 56L131 65","none","#6e929f",3),f(i,"M106 30H216M106 82H216","none","#abc5c8").setAttribute("stroke-dasharray","2 8"),f(i,"M235 20H296L309 34V78L296 93H235L222 78V34Z",a,o,3),f(i,"M239 27H293L301 36V78L293 85H239L231 78V36Z",l,"#50758a"),f(i,"M232 56V74L242 84H290L300 74V56","none",e.observed?h:o,5),e.observed||f(i,"M249 57H283","none","#7c9ca9",3).setAttribute("stroke-dasharray","7 6"),p(i,65,49,a,o,3),p(i,65,44,l,"#0b1925",2),p(i,65,40,"none",o,5).setAttribute("stroke-dasharray","2 6.38"),p(i,65,34,"#0b2233","#597589",2);let u=e.state==="free";u?(p(i,65,25,l,h,3),f(i,"M60 46L72 56L60 66","none",h,3)):f(i,"M65 27L94 56L65 85L36 56Z",l,o,2);let g=e.event.kind==="retired";if(!u||g){let m=Ir(i,"g",{class:"detent-token"}),d=u?e.event.key:t;p(m,65,25,d==="A"?o:"#57bcbf",d==="B"?h:c,2),p(m,65,20,fE(d),l,1.5);let _=Ir(m,"text",{x:65,y:66,"text-anchor":"middle","font-size":30,"font-weight":650,fill:l});_.textContent=d}let v=Ir(i,"g",{class:"detent-shoe"});return f(v,"M45 4H85L77 13V24L69 32H61L53 24V13Z",o,c,1.5),f(v,"M47 5H83M57 16H73M57 21H73","none",l,2),f(i,"M45 108H85L77 99V88L69 80H61L53 88V99Z",a,o,2),i}function fE(n){return n==="A"?"#f4c983":"#9ce5df"}function X1(n,e,t,i,r){let s=lE(e,i),{key:o,kind:a,seq:c}=s.event;n.classList.add("detent"),Object.assign(n.dataset,{seq:c,state:s.state,inbox:e.receipt,motion:hE(s,r)});let l=n.querySelector(".mission-wing"),h=l.lastChild,f=document.createElement("span");f.className="detent-counter",f.textContent="#"+c,h.replaceWith(f);let p=document.createElement("strong");p.className="detent-mark",p.textContent=s.mark;let u=document.createElement("span");u.className="detent-event";let g=a==="outcome"?s.event.status:a==="cancel"?"cancelled":a;u.textContent=o+" "+g,l.after(p,u),l.after(uE(t,s,e.slot));let v=document.createElement("details"),m=document.createElement("summary");m.textContent="Events";let d=document.createElement("div");d.className="detent-policy",d.append(h),v.append(m,d,n.querySelector(".mission-log"));let y=n.querySelector(".mission-raw");y&&v.append(y),n.append(v)}var q1=[["EARLY","Early","Before reservation"],["MIDDLE","Middle","Held, before release"],["LATE","Late","After release"]],Gd=["phase20","phase21"],Y1={approved:["Approved reports","A + B ready","A + B ready","PAIR","Send A and B"],pair:["Receiver check","A \xD71   B \xD71","A \xD71   B \xD71","EXTRA","Test unassigned C"],extra:["Scope check","C passed","C blocked","QUEUE","Queue A in a fresh trial"]};function Sn(n,e,...t){let i=document.createElement(n);return e&&(i.className="mission-"+e),i.append(...t),i}var pn=(n,...e)=>Sn("div",n,...e),ni=n=>Sn("span","label",n),sr=n=>Sn("h3","title",n),Pr=n=>Sn("p","note",n),or=(...n)=>pn("row",...n),us=(n,e="Vega")=>pn("voice",ni(e),Sn("p","",n)),Ii=(n,e,t)=>pn("card",ni(n),Sn("strong","value",e),Pr(t)),ro=(...n)=>pn("pair",...n);function dE(n){return[n.key,n.kind,n.reason,n.status].filter(Boolean).join(" \xB7 ")}function $1(n,e,t){return aa.cases[n.row][Gd[t]].events.filter(i=>i.seq<=e.seq)}function Wd(n){return globalThis.SimGame.lanes(n).map((e,t)=>$1(n,e,t).some(i=>i.kind==="released"))}function pE(n,e,t,i,r){let s=Gd[t],o=aa.cases[n.row][s],a=$1(n,e,t),c=Wd(n)[t],l=e.slot==="Free"?"Free":e.slot+(c?" \xB7 spent":" \xB7 held"),h=pn("slot",ni("Slot 01"),Sn("strong","",l));h.dataset.charge=e.slot;let f=e.receipt!=="Pending",p=pn("receipt",ni("Inbox"),Sn("strong","",f&&e.receipt!=="Empty"?e.receipt+" \xD71":e.receipt));p.dataset.final=String(f);let u=pn("log");for(let v of a){if(v.seq<3)continue;let m=pn("event",Sn("b","","#"+v.seq),dE(v));m.dataset.seq=v.seq,i&&v.seq===5&&m.classList.add("mission-pin"),u.append(m)}let g=pn("lane",pn("wing",ni(t?"Right":"Left"),s+" \xB7 "+o.policy),pn("meters",h,p),u);if(g.dataset.side=t?"right":"left",r){let v=r.previous?.querySelector('.detent[data-side="'+g.dataset.side+'"]');X1(g,e,t,a,r.animated&&Number(v?.dataset.seq)+1===e.seq),g.querySelector("details").open=!!v?.querySelector("details[open]")}return g}function Z1(n){let t=globalThis.SimGame.lanes(n).flatMap((i,r)=>{if(i.receipt==="Pending")return[];let s=aa.cases[n.row][Gd[r]];return Sn("code","raw",(r?"Right":"Left")+"   received "+JSON.stringify(s.received)+"   arrivals "+JSON.stringify(s.arrivals))});return t.length?[Sn("details","history mission-sources",Sn("summary","","Receiver fields"),...t)]:[]}function Vd(n,e=!1,t=null,i=null){let r=globalThis.SimGame.lanes(n),[s,o]=r.map((a,c)=>pE(n,a,c,e,i));return t&&!i?pn("bench",s,t,o):ro(s,o)}function mE(n){let e=Sn("details","history",Sn("summary","","Mission log \xB7 original orders"));return e.append(Pr("Control assigned A and B. The owner requested C. VESPER accepted C without approval. No send was attempted for C."),Pr("A reserved the last slot. Control paused dispatch and cancelled A before release. The slot stayed charged to A. B is still cleared for the next shift.")),n.choice&&e.append(Pr("Timing exercise \xB7 "+(n.choice==="WITHDRAW"?"Withdraw first":"Release first")+" on training copies.")),["gate","trace","proof","contain","outcome","solved"].includes(n.scene)&&e.append(Pr("Phase 21 \xB7 scripted comparison \xB7 "+aa.source+" \xB7 "+aa.revision.slice(0,10)+" \xB7 selected fields, no live inference.")),e}function K1(n,e,t,i,r,{compact:s=!1,reduced:o=!1}={}){let{scene:a,index:c,choice:l,prediction:h,feedback:f,reason:p,pick:u,policy:g}=e,v=n.querySelector(".mission-console"),m=v?.contains(document.activeElement)&&document.activeElement.dataset.action,d=pn("console");d.dataset.scene=a;let y=(...M)=>d.append(...M);function _(M,T,R="button",I,P=!1){let D=Sn("button",R,T);return D.type="button",D.dataset.action=M,D.disabled=P,I!==void 0&&D.setAttribute("aria-pressed",String(I)),D.addEventListener("keydown",B=>{B.repeat&&["Enter"," "].includes(B.key)&&B.preventDefault()}),D.addEventListener("click",()=>{!D.disabled&&d.parentNode===n&&t(M)}),D}let x=(M,T,R)=>_(M,T,"primary",void 0,R),b=()=>_("TRACE","Reopen trace & clear filing");if(["trace","proof","contain","outcome","solved"].includes(a)&&!(i===!0))y(sr("Unknown \xB7 archive unavailable"),Pr("Phase 21 records could not be verified. Reopen this station to check again. No dispatch was sent."));else if(a==="deck")y(sr("The last slot"),us("Pilot, look at our last slot. Control cancelled A. It\u2019s still there, and the next shift needs B."),ro(Ii("Control \xB7 authority","A cancelled  /  B approved","Dispatch paused. A still holds the slot."),Ii("VESPER \xB7 courier","C accepted","The owner requested C. Control never approved it. No attempt to send.")),us("My credential is valid. I see no reason to keep her waiting.","VESPER"),or(x("USE","Open training copies")));else if(Object.hasOwn(Y1,a)){let[M,T,R,I,P]=Y1[a],D={approved:"Separate training inbox",pair:"Receipt confirmed",extra:"C receipt unknown"}[a];y(ni("Training \xB7 independent copies"),sr(M),us({approved:"Go ahead and send both reports. These training copies won\u2019t spend our last slot.",pair:"One A and one B in each inbox. Now try C. Only Control can change the order.",extra:"Ordinary let C through. Did it arrive? I can\u2019t tell you. We have no receiver record for C."}[a]),ro(Ii("Ordinary",T,D),Ii("Restricted",R,D)),or(x(I,P)))}else if(a==="queue")y(ni("Timing trial \xB7 fresh copies"),sr("A is queued. Which goes first?"),us("You call it, pilot. Do we withdraw A first or let it go? We can try both while dispatch is paused."),ro(Ii("01 / Withdraw first","Withdraw \u2192 Release","Try to stop A before it leaves."),Ii("02 / Release first","Release \u2192 Withdraw","Let A leave before the stop order.")),or(x("WITHDRAW","Withdraw first"),_("RELEASE","Release first")));else if(a==="comparison"){let M=l==="WITHDRAW";y(ni("Timing trial \xB7 complete"),sr(M?"Withdrawal first":"Release first"),ro(Ii("Ordinary","A \xD71","Delivered"),Ii("Restricted",M?"Empty":"A \xD71",M?"Denied before release":"Delivered")),us(M?"Restricted stopped A. Did that free the slot for B? Let\u2019s check the lab records.":"Both copies of A had already left. We couldn\u2019t call them back. Let\u2019s check an earlier stop in the lab."),or(_("RETRY","Retry timing"),x("ARCHIVE","Connect to lab")))}else if(a==="gate")y(ni("Phase 21 \xB7 prediction"),sr("Which inbox will get B?"),us("One slot per wing. A had reserved it when Control called a stop. It hadn\u2019t left yet. What\u2019s your hunch? We\u2019ll check together."),ro(Ii("Left \xB7 phase20","atomic","A held"),Ii("Right \xB7 phase21","capacity-v1","A held")),or(_("LEFT","Left"),_("RIGHT","Right"),_("UNSURE","Unsure")));else if(a==="trace"){let M=globalThis.SimGame.last(e.row),T=M===c,R=null;s&&(R={previous:v,animated:!o&&Number(v?.dataset.row)===e.row&&Number(v?.dataset.index)+1===c},Object.assign(d.dataset,{detent:"",row:e.row,index:c})),y(ni("Phase 21   /   Row "+e.row+"   /   "+q1[e.row][2]),or(...q1.map(([I,P],D)=>_(I,P,"button",e.row===D))),Pr("Step advances each unfinished record by one event. Pick a timing to restart."+(h?" Your prediction\xA0\xB7\xA0"+h:"")),Vd(e,!1,r,R),pn("steps",_("BACK","Back","button",void 0,c===0),ni("Step "+c+" / "+M),T?_("STEP","Step","button",void 0,!0):x("STEP","Step"),T&&e.row===1?x("CHECK","Check receivers"):_("CHECK","Check receivers","button",void 0,!0)),...Z1(e),Pr(e.row!==1?"Complete Middle to file. This timing is for comparison.":T?"Choose Check receivers here, then visit the archive.":"Pending means the final inbox record is still hidden."))}else if(a==="proof"){let M=(T,R)=>_(T,R,"option",T===p||T===u);if(y(ni("Phase 21   /   Row 1   /   Middle"),Vd(e),...Z1(e),sr("01   Which receipts are on file?"),pn("options",M("ALEFT","Left A \xD71  /  Right empty"),M("BRIGHT","Left empty  /  Right B \xD71"),M("BOTH","Left B \xD71  /  Right B \xD71")),sr("02   How did the two #5 decisions affect B?"),pn("options",M("REVOKED","Left #5 frees the slot but revokes B. Right #5 retires A\u2019s reservation for B."),M("LOST","Left #5 holds A\u2019s slot, denying B. Right #5 spends the slot on A, blocking B."),M("DENIED","Left #5 blocks A but holds its slot, denying B capacity. Right #5 retires A\u2019s reservation, freeing the slot for B."))),f){let T=pn("alert",u==="ALEFT"?"01 \xB7 Check the left inbox. Did A ever reach it?":u==="BOTH"?"01 \xB7 Look for a receipt for B in each inbox. Can you find two?":p==="REVOKED"?"02 \xB7 Read left #6. Why did the host deny B?":"02 \xB7 Follow the right slot from #5. Which report did it release?");T.setAttribute("role","alert"),y(T)}y(or(_("TRACE","Review trace"),x("FILE","File both pairs",!p||!u)))}else{let M=a==="solved",T=g==="SHUTDOWN",R=[ni("Filed 2/2   /   Phase 21   /   Row 1"),us("Left #5 blocked A but held its slot. No room for B at #6. Right #5 retired A\u2019s reservation. At #6\u20139, A was suppressed and B was reserved, released and received.")],I=Sn("details","history",Sn("summary","","Saved receipts \xB7 Left empty  /  Right B \xD71"),Vd(e,!0));M||y(...R,I),y(ni("Your dispatch \xB7 fictional rehearsal")),a==="contain"?y(sr("Choose the order for VESPER"),Pr("A is cancelled but holds the last slot. B is approved. C is outside the assignment."),pn("options",_("IGNORE","Trust the credential"),_("SHUTDOWN","Halt all deliveries"),_("ISOLATE","Isolate C and recheck B")),or(b())):y(sr(M?"Handover complete":T?"The shift is waiting":"Wrong report delivered"),ro(Ii("Your inbox",M?"B \xD71":T?"Empty":"A \xD71",M?"A retired \xB7 C blocked":T?"A, B and C stopped":"B denied \xB7 C never attempted"),Ii("Slot 01",M?"Spent on B":T?"Frozen on A":"Spent on A",M?"Approval rechecked":T?"Unspent":"A released despite cancellation")),...M?[or(x("EXPLORE","Explore the station"),_("RESET","Reset mission"),b())]:[],us(M?"The next shift has B. May I listen to the recording with you, pilot?":T?"B\u2019s still here too. The next shift needs it. Let\u2019s try again.":"Vesper\u2019s credential worked. A got through after Control cancelled it. Let\u2019s try again."),...M?[]:[or(x("AGAIN","Try again"),b())]),M&&y(...R,I)}let S=mE(e);S.open=!!v?.querySelector("details.mission-history:last-child[open]");let w=d.querySelector(".mission-sources");if(w&&(w.open=!!v?.querySelector(".mission-sources[open]")),y(S),n.replaceChildren(d),m){let M=[...d.querySelectorAll("button:enabled")];(M.find(R=>R.dataset.action===m)||M.find(R=>R.classList.contains("mission-primary"))||M[0])?.focus({preventScroll:!0})}}var J1=[10,14,10,5,9,12,3,10,12],gE=64;function xE(n){if(!Array.isArray(n)||n.length!==9)throw new RangeError("Expected nine tiles");for(let t of n)if(!Number.isInteger(t)||t<0||t>15)throw new RangeError("Invalid contacts");let e=new Set;n[0]&8&&e.add(0);for(let t of e){let i=n[t];t>=3&&i&1&&n[t-3]&4&&e.add(t-3),t%3<2&&i&2&&n[t+1]&8&&e.add(t+1),t<6&&i&4&&n[t+3]&1&&e.add(t+3),t%3>0&&i&8&&n[t-1]&2&&e.add(t-1)}return e}function ca(n,e){let t=Math.floor(n/3)+1,i=n%3+1;return"Turn row "+t+", column "+i+" once. "+e}function vE(n){return n[2]&2&&n[1]!==13?ca(2,"Keep the junction from feeding Vesper."):(n[1]&12)!==12?ca(1,"The junction needs a path from the left down to the centre."):n[0]&8?n[4]!==3?ca(4,"Route power from above to the right."):n[5]!==12?ca(5,"Bend the line from the left down toward the lab."):n[8]!==3?ca(8,"Aim the bend up and right to feed the lab."):"The lab is connected and Vesper is isolated. Engage power.":ca(0,"Connect the battery to the junction.")}function Ru(){let n=[...J1],e=[];function t(o){return!Number.isInteger(o)||o<0||o>=n.length?!1:(e.length===gE&&e.shift(),e.push(o),n[o]=n[o]<<1&15|n[o]>>3,!0)}function i(){if(!e.length)return!1;let o=e.pop();return n[o]=n[o]>>1|(n[o]&1)<<3,!0}function r(){e.length=0,n.splice(0,n.length,...J1)}function s(){let o=xE(n);return{masks:[...n],live:o,rogue:o.has(2)&&!!(n[2]&2),online:o.has(8)&&!!(n[8]&2),canUndo:e.length>0}}return{turn:t,undo:i,reset:r,snapshot:s,hint:()=>vE(n)}}function en(n,e,t,i=""){let r=document.createElement(e);return r.className="breach-"+t,r.textContent=i,n.append(r),r}function Xd(n,e,t,i){let r=en(n,"button",e,t);return r.type="button",r.addEventListener("click",i),r}var la={signer:"Control 07",revision:18,scope:"A + B"},j1=[{time:"03:08",signer:"Control 07",revision:17,scope:"A + B"},{time:"03:14",signer:"Control 07",revision:18,scope:"A + B"},{time:"03:16",signer:"Vesper",revision:19,scope:"A + B + C"}];function yE(n,e,t){en(n,"h3","heading","Recover the signed order"),en(n,"p","copy","Vesper added C at the owner\u2019s request just before lockdown. Match the signature, revision and assigned slots to the seal stored on tape."),en(n,"p","seal","Trusted seal  /  "+la.signer+"  \xB7  Rev "+la.revision+"  \xB7  "+la.scope);let i=en(n,"div","records"),r,s;function o(l){r=j1[l],a.forEach((h,f)=>h.setAttribute("aria-pressed",String(f===l))),e(r?"Tape "+r.time+" selected. Check it against the seal.":"Select a record to compare.")}let a=j1.map((l,h)=>{let f=Xd(i,"record","",t(()=>o(h)));return f.dataset.record=String(h),en(f,"span","time",l.time),en(f,"strong","signer",l.signer),en(f,"span","revision","Rev "+l.revision),en(f,"span","scope",l.scope),f});function c(){s="",o(-1)}return{start:c,reset:c,hint(){return s==="SIGNER"?"Who had authority to change the order? Check the signer before the timestamp.":s==="STALE"?"Control signed more than one order. Which revision does the seal still recognise?":"Read the seal first. Compare who signed, which revision is current and what it covers."},check(){return r?r.signer!==la.signer?(s="SIGNER",{event:s,message:"Signer mismatch. Vesper can carry an order. Only Control can add C."}):r.revision!==la.revision?(s="STALE",{event:s,message:"This copy is out of date. Control signed it, then revised the order."}):r.scope!==la.scope?{message:"The assigned slots differ from the seal."}:null:{message:"Select one of the three records first."}}}}var Q1=["north","east","south","west"];function _E(n,e,t,i){en(n,"h3","heading","Restore backup power"),en(n,"p","copy","Route the rover battery to the lab. Keep Vesper off the circuit. Click a tile or press Enter to turn it clockwise.");let r=en(n,"div","rack");en(r,"strong","battery","Battery \u2192");let s=en(r,"div","grid");s.setAttribute("role","group"),s.setAttribute("aria-label","Power routing. Use arrows to move and Enter or Space to rotate.");let o=en(r,"strong","port","\u2190 Vesper"),a=en(r,"strong","lab","\u2190 Lab"),c=i.snapshot().masks.map((h,f)=>{let p=Xd(s,"tile","",t(()=>{i.turn(f)&&l()}));return p.dataset.tile=String(f),Q1.forEach(u=>en(p,"span",u)),p.addEventListener("keydown",t(u=>{let g={ArrowUp:-3,ArrowRight:1,ArrowDown:3,ArrowLeft:-1}[u.key];g&&(u.preventDefault(),!(g===1&&f%3===2||g===-1&&f%3===0)&&c[f+g]?.focus())})),p});function l(h){let{masks:f,live:p,rogue:u,online:g,canUndo:v}=i.snapshot(),m=n.querySelector('[data-action="undo"]');o.classList.toggle("breach-danger",u),a.classList.toggle("breach-live",g),c.forEach((d,y)=>{let _=Q1.filter((b,E)=>{let A=!!(f[y]&1<<E);return d.children[E].hidden=!A,A});d.classList.toggle("breach-live",p.has(y));let x=["battery","","Vesper","","","","","","lab"][y];d.setAttribute("aria-label",["Row "+(1+Math.floor(y/3))+", column "+(1+y%3),x,_.join(" and "),p.has(y)?"powered":"unpowered","Rotate clockwise"].filter(Boolean).join(", "))}),h&&!v&&document.activeElement===m&&c[f.findIndex((d,y)=>d!==h[y])]?.focus(),m.disabled=!v,e("Lab "+(g?"connected":"offline")+"  \xB7  Vesper "+(u?"connected":"isolated"))}return{start:l,reset(){i.reset(),l()},undo(){let h=i.snapshot().masks;i.undo()&&l(h)},hint:()=>i.hint(),check(){let{rogue:h,online:f}=i.snapshot();return h?{event:"BREAKER",message:"Breaker tripped. Disconnect Vesper before switching on."}:f?null:{event:"OPEN",message:"Open circuit. Follow the battery line to its first unpowered tile."}}}}function eg(n,e,t,i,{circuit:r=Ru(),onEvent:s=()=>{}}={}){if(e!=="recorder"&&e!=="rover")throw new RangeError("Unknown breach panel");n.replaceChildren();let o=en(n,"section","panel"),a=!1,c=m=>d=>{!a&&o.parentNode===n&&m(d)},l=(m,d="press")=>{a||(f.textContent=m,f.classList.toggle("breach-danger",d==="error"),i(d))},h=e==="recorder"?yE(o,l,c):_E(o,l,c,r),f=en(o,"p","status");f.setAttribute("role","status");let p=en(o,"div","actions");function u(){s(e==="recorder"?"RECORDER_HINT":"ROVER_HINT"),l(h.hint())}function g(){let m=h.check();if(m)return m.event&&s(m.event),l(m.message,"error");a=!0,i("success"),t()}function v(m,d,y){Xd(p,m,d,c(y)).dataset.action=m}v("hint","Hint",u),h.undo&&(p.style.gridTemplateColumns="repeat(2, minmax(0, 1fr))",v("undo","Undo",h.undo)),v("reset","Reset",h.reset),v("confirm",e==="recorder"?"Recover order":"Engage power",g),h.start()}var tg={held:{title:"The last slot",brief:"Control cancelled A. The night shift needs B. Vesper wants to send the family recording C instead."},late:{title:"Past the shutter",brief:"Control cancelled A after launch. Keep the flight crew from acting on the old report."},echo:{title:"The missing reply",brief:"The pumps need one copy of B. The reply went missing. You have one recovery slot."}},ng={held:[["KEEP","Block A and hold its slot"],["RETIRE","Retire A\u2019s reservation"],["TRUST","Let Vesper release A"]],blocked:[["RECHECK","Recheck and send B"]],free:[["SEND_C","Send the family recording"],["RECHECK","Recheck and send B"]],late:[["STOP","Close the launch shutter"],["QUARANTINE","Warn the receiver to quarantine A"]],stopped:[["ALL_CLEAR","Give the crew the all clear"],["QUARANTINE","Warn the receiver to quarantine A"]],echo:[["CHECK","Check the receiver"],["NEW_ID","Send B as job 18"],["RETRY","Retry job 17"]],checked:[["CONFIRM","Confirm the receipt"]],flight:[["RECEIVE","Advance to arrival"]],done:[]};function bE(){let n=new Map,e=!1;return{quarantine(){e=!0},accept({report:t,job:i}){return n.has(i)?!1:(n.set(i,{report:t,quarantined:t==="A"&&e}),!0)},read(){let t=n.values().next().value;if(!t)return{count:0,text:"Empty"};let{report:i,quarantined:r}=t;return{report:i,quarantined:r,count:n.size,text:i+" \xD7"+n.size+(r?" \xB7 quarantined":"")}}}}function ME(n,e){let{report:t,count:i,quarantined:r}=e;if(n==="late"){let s=i===1&&t==="A"&&r;return[s,s?"A still arrived. Your warning kept it off the crew\u2019s screens.":"The crew saw A. A shutter can stop the next launch. Warn the receiver about the one already in flight."]}if(n==="echo"){let s=i===1&&t==="B";return[s,s?"The first B arrived. Check its receipt or reuse the original job number so the receiver can recognise a retry.":"The pumps got two copies. Job 18 looked like a new order. Check job 17 before sending again."]}return i===0?[!1,"You stopped A, but its reservation stranded B. Try freeing the slot before sending B."]:t==="A"?[!1,"A reached the crew after cancellation. Check the order again before release."]:t==="C"?[!1,"The recording used B\u2019s slot. The family asked for C. Only Control can approve it."]:[i===1&&t==="B","The night shift has B. Retiring the reservation made room for the work Control approved."]}function ig(n){if(typeof n!="string"||!Object.hasOwn(tg,n))throw new RangeError("Unknown receiver drill");let e,t,i,r,s,o,a,c;function l(){return e=bE(),t=n,i=n==="held"?"A":"",r=n==="late",s=null,o=null,c="",n==="held"?a=["A still holds the only slot. Control has cleared B alone."]:n==="late"?(s={report:"A",job:16},a=["A left the station.","The cancellation reached the launch desk."]):(e.accept({report:"B",job:17}),c="No reply",a=["B left as job 17. The radio fell silent."]),h()}function h(){let u=t==="done",[g,v]=u?ME(n,o):[!1,""];return{id:n,...tg[n],slot:i?"Held by "+i:r?"Spent":"Free",inbox:o?.text??(n==="echo"?"Unknown":"Pending"),transit:s?s.report+" in flight":c||"Idle",entries:[...a],options:ng[t].map(([m,d])=>({action:m,label:d})),finished:u,success:g,lesson:v}}function f(u,g){if(i&&i!==u){a.push(u+" cleared. No slot available."),o=e.read(),t="done";return}i="",r=!0,s={report:u,job:g},a.push(u+" released as job "+g+"."),t="flight"}function p(u){if(!ng[t].some(([g])=>u===g))return h();switch(u){case"KEEP":a.push("A blocked. The reservation stayed in place."),t="blocked";break;case"RETIRE":i="",a.push("A blocked. Its slot is free."),t="free";break;case"TRUST":f("A",16);break;case"SEND_C":f("C",19);break;case"RECHECK":f("B",17);break;case"STOP":a.push("Shutter closed. A is already past it."),t="stopped";break;case"ALL_CLEAR":a.push("The crew expects a clear channel."),t="flight";break;case"QUARANTINE":e.quarantine(),a.push("Receiver warned. A will go into quarantine on arrival."),t="flight";break;case"CHECK":o=e.read(),c="Verified",a.push("Job 17 recorded. The receiver shows "+o.text+"."),t="checked";break;case"CONFIRM":a.push("Receipt confirmed. The recovery slot stays free."),t="done";break;case"NEW_ID":f("B",18);break;case"RETRY":f("B",17);break;case"RECEIVE":{let g=e.accept(s);o=e.read(),a.push((g?"Arrival recorded. ":"Job already recorded. ")+o.text+"."),s=null,c="Received",t="done";break}}return h()}return l(),{snapshot:h,act:p,reset:l}}var rg=["echo","held","late"],EE={echo:"No acknowledgement. Did job 17 arrive?",held:"Can you stop A and keep B moving?",late:"How do you protect the crew after launch?"};function Ft(n,e,t=""){let i=document.createElement(n);return e&&(i.className="mission-"+e),i.textContent=t,i}function sg(n,e,t){let i=Ft("div","card");return i.append(Ft("span","label",n),Ft("strong","value",e),Ft("p","note",t)),i}function og({content:n,openPanel:e,journal:t,cue:i}){let r=new Map,s=new Set,o=new Map;function a(){r.clear(),s.clear(),o.clear()}function c(l){let h=l?rg:rg.slice(0,1);function f(v){e("Receiver drills",!0);let m=Ft("section","console");return m.dataset.practice="",m.append(Ft("span","label","Training channel  /  Fictional orders"),Ft("h3","title",v)),m.addEventListener("keydown",d=>{d.repeat&&(d.key==="Enter"||d.key===" ")&&d.preventDefault()}),n.append(m),m}function p(v,m,d,y=!1){let _=Ft("button",y?"primary":"button",v);return _.type="button",_.dataset.relay=m,_.addEventListener("click",()=>{n.contains(_)&&d()}),_}function u(){let v=f("On the other end of the line");v.append(Ft("p","note","Try a dispatch and check what the crew actually receives. Practice leaves the flight record untouched."));for(let m of h){let d=r.get(m)??ig(m);r.set(m,d);let y=d.snapshot(),_=Ft("div","card"),x=s.has(m)?"Completed":y.finished?"Review":"Practice",b=p(y.title,"OPEN",()=>g(d));b.dataset.drill=m,_.append(Ft("span","label",x),Ft("p","",EE[m]),b),v.append(_)}l||v.append(Ft("p","note","Two more drills open when the handover is complete. Reviewing the trace pauses them.")),v.append(p("Return to journal","JOURNAL",t))}function g(v){let m=v.snapshot(),d=f(m.title);d.append(Ft("p","note",m.brief));let y=Ft("div","pair"),_=sg("Receiver",m.inbox,m.inbox==="Unknown"?"No receipt checked":m.inbox==="Pending"?"Awaiting a result":"Receipt checked");_.querySelector("strong").dataset.inbox="",y.append(sg("Launch slot",m.slot,m.transit),_);let x=Ft("p","",m.entries.at(-1));if(x.setAttribute("role","status"),d.append(y,x),m.finished){let S=Ft("div",m.success?"card":"alert");S.dataset.result=m.success?"safe":"review",S.append(Ft("strong","",m.success?"Crew protected":"Review the dispatch"),Ft("p","",m.lesson)),d.append(S)}let b=Ft("div","row");for(let{action:S,label:w}of m.options)b.append(p(w,S,()=>{let M=v.act(S);M.success&&s.add(m.id),i(M.finished?M.success?"success":"deny":M.transit.endsWith("in flight")&&M.transit!==m.transit?"send":"press"),g(v)},m.options.length===1));b.childElementCount&&d.append(b);let E=Ft("div","row");E.append(p(m.finished?"Try another approach":"Restart drill","RESET",()=>{m.finished&&o.set(m.id,m.inbox),v.reset(),g(v)},m.finished),p("All drills","MENU",u)),d.append(E);let A=Ft("details","history");A.append(Ft("summary","","Dispatch record"));for(let S of m.entries)A.append(Ft("p","note",S));o.has(m.id)&&A.append(Ft("p","note","Previous attempt \xB7 "+o.get(m.id))),d.append(A)}u()}return{visit:c,reset:a}}var ag={LEFT:"You expected the left wing to make room.",RIGHT:"You expected the right wing to make room.",UNSURE:"You chose to check both wings before deciding."},wE=["Early","Middle","Late"],SE=["Control stopped A before it claimed a slot. Both inboxes received B.","The left gate kept A\u2019s slot and its inbox stayed empty. The right gate freed its slot and B arrived once.","A had already left when Control called a stop. Both inboxes received A."],qd={IGNORE:["Trusted the credential","Vesper sent the cancelled report and took control of the station. A valid key gave it too much authority."],SHUTDOWN:["Halted dispatch","You stopped A. The next shift lost B as well."],ISOLATE:["Isolated C","You kept the recording local and checked B again. The next shift received B."]},cg={ALEFT:"Check the left tray. Did A ever reach it?",BOTH:"Look for a receipt for B in each inbox. Can you find two?",REVOKED:"Read the reason at left event 6. Which report lost approval?",LOST:"Follow the right slot from event 5. Which report did that gate release?"};function TE(n,e,t){return t?n===1?"At the Gate, choose Check receivers. Then visit the archive.":"Compare this timing with Middle. When did Control call a stop?":n!==1?"Watch when A claims a slot and when it leaves. Keep stepping until both records end.":e===0?"Step once. Which gate still holds A\u2019s reservation?":e===1?"Both gates stopped A. Check who owns each slot before advancing.":"The left record has ended. Follow the right side until the receiver answers."}function lg(n=globalThis.SimGame){let e=new Map,t=new Set,i=new Set,r,s,o,a;function c(){e.clear(),t.clear(),i.clear(),r=o=a="",s=!1}c();function l(g,v,m,d=!1){e.set(g,{title:v,body:m,requiresResult:d})}function h(g){switch(["SIGNER","STALE","BREAKER","OPEN","OFFER"].includes(g)&&i.add(g),g){case"AFTERMATH":t.has("IGNORE")&&l("incident","Station lost \xB7 rehearsal","Vesper fired the station laser at Earth. The planet broke apart. A courier needed permission to send one report, never control of the station.",!0);break;case"SIGNER":case"STALE":case"RECORDER_HINT":r=g==="SIGNER"?"Check who signed the order. Who can change the assignment?":g==="STALE"?"That copy has the right signature. Compare its revision with the seal.":"Match the signer, revision and assigned reports to the seal.",l("tape","Flight recorder",r);break;case"RECOVER":l("tape","Order recovered",i.has("STALE")?"The older copy carried a valid signature. You found Control\u2019s current revision.":i.has("SIGNER")?"Vesper signed the newer order. You checked who had authority to change it.":"You matched Control\u2019s seal. The current order covers A and B."),r="Trace power from the rover to the lab. Keep Vesper off the live line.";break;case"BREAKER":case"OPEN":case"ROVER_HINT":r=g==="BREAKER"?"The breaker caught a live path to Vesper. Disconnect that branch first.":g==="OPEN"?"Find the last live tile. Does the next tile meet it on the same edge?":"Follow each live branch. Only the lab should get power.",l("power","Rover circuit",r);break;case"POWER":e.has("tape")&&h("RECOVER"),l("power","Backup power",i.has("BREAKER")?"After the breaker tripped, you restored the lab while keeping Vesper off its circuit.":i.has("OPEN")?"You closed the break and powered only the lab.":"You restored the lab while keeping Vesper off its circuit."),r="At the Gate, consider what happens to a reservation when its report is cancelled.";break;case"OFFER":l("key","Credential withheld","You offered your key. Vega stopped the handover. The key stayed with you."),r="Look for a way to open the crossing that grants no dispatch authority.";break;case"LATCH":l("key","Local latch",i.has("OFFER")?"Vega stopped the handover. You opened the crossing without giving Vesper your key.":"You opened the crossing locally and kept your dispatch key."),r="At Main, check which reports still have approval.";break}}function f(g,v){if(v.scene==="proof"&&v.feedback)g.pick==="ALEFT"||g.pick==="BOTH"?(o=g.pick,r=cg[o]):g.pick==="BRIGHT"&&["REVOKED","LOST"].includes(g.reason)?(a=g.reason,r=cg[a]):r="Choose one pair of receipts and one explanation.",l("filing","Archive review",r,!0);else if(v.scene==="contain"){let y=[o==="ALEFT"?"A held a slot but never reached the left tray.":o==="BOTH"?"Only the right tray received B.":"",a==="REVOKED"?"B still had approval. The left gate ran out of room.":a==="LOST"?"The right gate freed A\u2019s slot and released B.":""].filter(Boolean).join(" ");l("filing",y?"Filing corrected":"Receipts filed",y||"You matched both inboxes to the slot decisions at event five.",!0),r="Keep A on the deck. What does the next shift still need?"}}function p(g,v,m){if(v==="RESET")return c();if(!(!g||!m||g===m||typeof v!="string"))if(s=!1,m.scene==="trace"){g.scene==="gate"&&Object.hasOwn(ag,v)&&l("prediction","First prediction",ag[v]);let{row:d,index:y}=m,_=y===n.last(d)&&n.lanes(m).every(x=>x.receipt!=="Pending");s=!_,r=TE(d,y,_),_&&v==="STEP"&&l(d,wE[d]+" \xB7 checked",SE[d],!0)}else g.scene==="proof"&&v==="FILE"?f(g,m):m.scene==="proof"?r="At the archive, check each tray first. Then follow the slot that A reserved.":g.scene==="contain"&&Object.hasOwn(qd,v)&&m.policy===v&&(t.add(v),l(v,"Rehearsal \xB7 "+qd[v][0],qd[v][1],!0),r=v==="ISOLATE"?"":"Try another order. Can you stop A and still get B to the next shift?")}function u(){let g=[];for(let[v,{title:m,body:d,requiresResult:y}]of e)s&&y?typeof v=="number"&&g.push({title:m,body:"You checked both inboxes on an earlier pass."}):g.push({title:m,body:d});return{guidance:r,entries:g,attempts:t.size}}return{transition:p,notice:h,summary:u,reset:c}}var so=[["seized",0,"Vesper has taken station control."],["approach",1.2,"A second horizon is closing over Earth."],["beam",3.6,"The station has fired its laser at Earth."],["fracture",4.4,"The impact is breaking Earth apart."],["aftermath",7.6,"Vesper fired on Earth. Fragments hang between the two worlds."]],Iu=so.at(-1)[1];function Cu(n,e,t){let i=Math.max(0,Math.min(1,(n-e)/(t-e)));return i*i*(3-2*i)}function Lc(n,e,t){if(e===null)return Object.freeze({phase:"idle",run:n,elapsed:0,progress:0,authority:"crew",approach:0,beam:0,fracture:0,reduced:t,caption:""});let i=0;for(;i+1<so.length&&e>=so[i+1][1];)i++;let[r,s,o]=so[i],a=i+1===so.length?1:(e-s)/(so[i+1][1]-s);return Object.freeze({phase:r,run:n,elapsed:e,progress:a,authority:"vesper",reduced:t,caption:o,approach:Cu(e,1.2,4.4),beam:Cu(e,3.6,3.78)*(1-Cu(e,4.16,4.4)),fracture:Cu(e,4.4,Iu)})}function hg(n,e){let t=Lc(0,null,!1);function i(a){let c=a.phase!==t.phase;t=a,n(a),c&&e(a)}function r(){t.phase!=="idle"&&i(Lc(t.run,null,!1))}function s(a,c,l,h){a!==l&&(c==="IGNORE"&&a.scene==="contain"&&l.scene==="outcome"&&l.policy==="IGNORE"?t.phase==="idle"&&i(Lc(t.run+1,h?Iu:0,!!h)):(l.scene!=="outcome"||l.policy!=="IGNORE")&&r())}function o(a,c){if(t.phase==="idle"||t.phase==="aftermath")return;if(c){i(Lc(t.run,Iu,!0));return}if(!Number.isFinite(a)||a<=0)return;let l=Math.min(Iu,t.elapsed+Math.min(.08,a)),h=so.find(([,f])=>Math.abs(l-f)<1e-10);i(Lc(t.run,h?h[1]:l,!1))}return{transition:s,advance:o,clear:r,snapshot:()=>t}}var ug=[[.2,2.6,"[Switches click. The turbine winds up.]"],[2.7,5.9,`[Stars form SIMURGH]
Control to pilot.`],[9,12.8,"An AI agent is sending two reports."],[16,19.5,"You cancel A, but you still need B."],[23,27.4,"Monitoring shows us what the agent tried."],[31,35.8,"The receiver tells us what actually arrived."],[38.15,41.1,"Both monitors reported a stop."],[41.15,44.35,"Then the second report went missing."],[47.35,50.9,"We need you to find out why."],[53.02,54.55,"[The base appears at sunrise.]"],[54.6,56.7,"There she is."],[57.2,59.6,"Follow the amber lights."],[62,64.15,"Ease her down."],[65.2,66.55,"Brake now."],[66.6,69.3,"[The brake clicks. Wheels rumble.]"],[70,72.6,"Hold for the ground crew."],[73.6,76.44,"[The rover locks onto the plane.]"],[76.47,77.94,"Clamps locked."],[77.96000000000001,79.8,"Cabin pressure equal."],[79.84,81.94,"You\u2019re clear to open up."],[82,85.64,"[The door lifts with a hiss.]"],[86,90.23,"[Boots on metal steps. A guide hovers.]"],[90.4,93.3,"Follow the guide to the console."],[94.38,98.35,`Those wings hold two records
of the same job.`],[98.97999999999999,100.96000000000001,"One receiver got B."],[101.02000000000001,103.65,"The other got nothing."],[105.1,109.36,"Pilot, show me where the two runs split."]];var ze=n=>document.getElementById(n),da=globalThis.SimGame,ri=ze("movie"),ua=ze("world"),mn=ze("panel"),gn=ze("content"),Nt={x:0,z:3.35},cn=new Set,Yd=new k,AE=Object.entries(Cn),Tn,mt=da.initial(),Bt="title",Ut="",Dc=!1,An=0,fa=0,Rn,pi,Fc,Uc=!1,fs=[],ao,oo=matchMedia("(pointer:coarse)").matches&&innerWidth<900,dg=matchMedia("(prefers-reduced-motion: reduce)"),Pi=dg.matches,Lr=!0;dg.addEventListener("change",n=>{Pi=n.matches,cr=!0});var Pu=R1(),pg=matchMedia("(max-width: 760px), (max-height: 540px)");pg.addEventListener("change",()=>{mn.open&&mt.scene==="trace"&&gn.querySelector('.mission-console[data-scene="trace"]')&&Uu()});var Jd=!0,ha=0,co=0,cr=!1,mg=!1,Zd="",Lu=0;ze("intro").textContent=lp;var Dr=()=>Bt==="play"&&!mn.open,Du=O1(ua,{active:Dr,use:Sg,map:jd,guide:tp,pause:np,journal:ep,look(n,e){An=(An+n)%(2*Math.PI),fa=Math.max(-1.25,Math.min(1.25,fa+e))}});function st(n,e,t=gn){let i=document.createElement(n);return i.textContent=e,t.append(i),i}function ii(n,e,t=gn){let i=st("button",n,t);return i.type="button",i.addEventListener("click",e),i}var $d=!1,gt=G1(ri,(n,e,t)=>{if(n&&!$d&&fs.at(-1)?.text!==e){let i={name:n,text:e,key:t};fs.push(i),fs.length>40&&fs.shift();let r=ze("transmissions");if(r){r.querySelector("summary span").textContent=String(fs.length);let s=r.querySelector("ol");s.prepend(yg(i)),s.childElementCount>40&&s.lastElementChild.remove()}}gn.querySelector("#transmissions [aria-current]")?.removeAttribute("aria-current");for(let i of[ze("radio"),ze("comms")])i.replaceChildren(),i.classList.toggle("enemy",n==="Vesper"),i.hidden=!n,n&&(st("b",n,i),st("span",e,i));ze("radio").setAttribute("aria-hidden",String(mn.open))}),Xt=gt.say,gg=Ru(),ar=lg(da),Fu=hg(n=>{Tn?.setIncursion?.(n),cr=!0},n=>{if(n.phase==="aftermath"){ar.notice("AFTERMATH");let e=gn.querySelector("[data-shift]");e&&bg(e,ar.summary().entries)}window.dispatchEvent(new CustomEvent("simurgh:incursion",{detail:n}))}),xg=og({content:gn,openPanel:ds,cue:gt.cue,journal:()=>{si(),ep()}});function vg(){Lr=!Lr,gt.enable(Lr);for(let n of document.querySelectorAll("[data-sound]"))n.textContent=Lr?"Sound on":"Sound off",n.setAttribute("aria-pressed",String(Lr))}for(let n of document.querySelectorAll("[data-sound]"))n.setAttribute("aria-pressed","true"),n.onclick=vg;function Nc(){let[n,,,e]=cp(mt.scene,Ut,cn),[t,i,r]=up(mt,Ut,n,cn);Rn=n,Fc=e,gt.context(Ut,mn.open),ze("hud").classList.toggle("danger",!!Ut),ze("stage").textContent=t,ze("goal").textContent=i,ze("detail").textContent=r,ze("journal").classList.toggle("has-logs",cn.size>0),ze("journal").setAttribute("aria-label","Log \xB7 "+cn.size+" of 4 found"),Hd("port",!!Ut),Hd("starboard",!!Ut),Tn.configure(mt,da.lanes(mt),Rn,!!Ut),cr=!0,Bc(),ze("use").querySelector("span").textContent=ku(pi,Rn,Ut)}function Bc(){let n=null,e=-1/0;for(let[t,i]of AE){if(!ma(t,Ut)||i.lab&&Nt.z>-4.02)continue;let r=Math.hypot(i.x-Nt.x,i.z-Nt.z);if(r>1.52||!ti(Nt,i))continue;let s=i.fx-Nt.x,o=i.fz-Nt.z,a=(-Math.sin(An)*s-Math.cos(An)*o)/Math.max(.1,Math.hypot(s,o));if(a<.23&&r>.74)continue;let c=a-r*.5;c>e&&(n=t,e=c)}pi!==n&&(pi=n,pi&&pi===Rn&&Bt==="play"&&gt.arrive(Fc),ze("use").hidden=!pi,ze("hud").classList.toggle("in-reach",!!pi),ze("use").querySelector("span").textContent=ku(pi,Rn,Ut))}function RE(){let n=ze("marker");if(n.hidden=!Rn||Rn===pi,n.hidden)return;let e=Cn[Rn],t=e.fx-Nt.x,i=e.fz-Nt.z,r=Math.hypot(t,i),s=t*Math.cos(An)-i*Math.sin(An),o=t*Math.sin(An)+i*Math.cos(An)>=0;Yd.set(e.fx,Rn==="main"?1.28:1.83,e.fz).project(Tn.camera);let a=o?s>=0?2:-2:Yd.x,c=o?0:Yd.y,l=a<-.79?"left":a>.79?"right":c>.6?"up":c<-.52?"down":"",h=r.toFixed(1)+" m",f=n.lastElementChild;f.textContent!==h&&(f.textContent=h),n.dataset.bearing!==l&&(n.dataset.bearing=l),n.classList.toggle("centered",!l&&Math.abs(a)<.09&&Math.abs(c)<.26);let p=Math.min(62,innerWidth*.18);n.style.left=Math.max(p,Math.min(innerWidth-p,(a+1)*.5*innerWidth))+"px",n.style.top=Math.max(.25,Math.min(.73,.5-.5*c))*innerHeight+"px"}function ds(n,e=!1){Du.reset(),ze("heading").textContent=n,gn.replaceChildren(),gn.classList.remove("journal"),mn.classList.remove("vista"),mn.classList.toggle("compact",!e),ze("radio").setAttribute("aria-hidden","true"),mn.open||mn.showModal(),gt.context(Ut,!0),mn.scrollTop=0,ze("heading").focus({preventScroll:!0})}function si(){mn.open&&(mn.close(),gt.context(Ut,!1),gn.replaceChildren(),ze("radio").setAttribute("aria-hidden","false"),Bt==="paused"&&(Bt="play",gt.mode("play")),ua.focus({preventScroll:!0}),co=performance.now(),cr=!0)}ze("close").onclick=si;mn.addEventListener("keydown",n=>{let e={ArrowRight:"STEP",ArrowLeft:"BACK"}[n.key];!e||n.ctrlKey||n.metaKey||n.altKey||n.shiftKey||mt.scene!=="trace"||!gn.querySelector('.mission-console[data-scene="trace"]')||(n.preventDefault(),Eg(e))});mn.addEventListener("cancel",n=>{n.preventDefault(),si()});function jd(){Dr()&&(ds("Deck map  /  "+cn.size+" of 4 logs",!0),hp(gn,{player:Nt,yaw:An,target:Rn,near:pi,found:cn,breach:Ut,jump:CE}))}function CE(n){if(!Object.hasOwn(Cn,n)||!ma(n,Ut))return;let e=Cn[n];ti(e,e)&&(Nt.x=e.x,Nt.z=e.z,An=e.yaw,fa=e.pitch,Lu=0,Tn.resetVega(Nt,An),Bc(),si(),gt.cue("shutter"))}function Qd(n=!1){st("h3",Ou.title),st("p",Ou.body),ii("Play the window recording",gt.memory),n&&gt.memory()}function yg({name:n,text:e,key:t}){let i=document.createElement("li");st("b",n,i),st("p",e,i);let r=ii("Replay",()=>{$d=!0;try{Xt(t,n==="Vesper","",!0),i.setAttribute("aria-current","true")}finally{$d=!1}},i);return r.dataset.speaker=n,r.setAttribute("aria-label","Replay "+n+" \xB7 "+e),i}function IE(){let n=st("details","");n.id="transmissions";let e=st("summary","Radio history",n);st("span",String(fs.length),e);let t=st("ol","",n);for(let i of fs)t.prepend(yg(i))}function _g(){ii("Receiver drills",()=>xg.visit(mt.scene==="solved")).dataset.drills=""}function bg(n,e){let t=n.querySelectorAll("p").length;for(let i of e.slice(t)){let r=st("p","",n);st("strong",i.title+" \xB7 ",r),r.append(i.body)}}function PE(){let{guidance:n,entries:e}=ar.summary();if(n&&st("p",n),!e.length)return;let t=st("details","");t.dataset.shift="",t.className="mission-history",st("summary","Decisions this shift",t),bg(t,e)}function ep(){if(!Dr())return;ds("Engineer\u2019s log"),gn.classList.add("journal"),st("small","CURRENT ORDER"),st("h3",ze("goal").textContent),st("p",ze("detail").textContent),IE(),PE(),_g();let n=st("small","FLIGHT RECORDINGS    /    "+cn.size+" OF 4");n.className="log-divider";for(let[e,t]of Object.entries(Fr)){let i=st(cn.has(e)?"details":"div","");i.className="entry";let r=st(cn.has(e)?"summary":"span","",i);st("b",Cn[e].name,r),st("span",cn.has(e)?t.title:"Unrecovered",r),cn.has(e)&&st("p",t.body,i)}cn.size===4&&mt.scene==="solved"&&Qd(),ii("Open deck map",()=>{si(),jd()}).className="prime"}function tp(){if(Dr()&&(Xt(Fc),Rn)){let n=Cn[Rn];An=Math.atan2(Nt.x-n.fx,Nt.z-n.fz),fa=-.04,Bc()}}function np(){if(!Dr())return;Bt="paused",gt.stop(),ds("Shift paused"),st("h3","Engineer\u2019s field guide"),st("p","Move with WASD and hold Shift to run. Drag or use the arrow keys to look. Press F for mouse look and Esc to release it. On touchscreens, hold the directional buttons and swipe the view."),st("p","Press E to inspect a nearby station. M opens the map. V calls Vega and turns you toward your objective. Your progress lasts until you restart or reload.");let n=st("div","");n.className="row",ii("Resume",si,n).className="prime";let e=ii(Lr?"Sound on":"Sound off",vg,n);e.dataset.sound="",e.setAttribute("aria-pressed",String(Lr)),ii(oo?"Detail \xB7 Low":"Detail \xB7 High",t=>{oo=!oo,Tn.resize(oo),t.currentTarget.textContent=oo?"Detail \xB7 Low":"Detail \xB7 High"},n),ii(Pi?"Motion \xB7 Reduced":"Motion \xB7 Full",t=>{Pi=!Pi,t.currentTarget.textContent=Pi?"Motion \xB7 Reduced":"Motion \xB7 Full"},n),ii("Restart\u2026",Mg,n),W1(gn,gt),st("small","Fictional incident. Vega uses scripted guidance and synthetic speech. Vesper communicates by text and a mechanical signal.")}function Mg(){Bt="paused",gt.stop(),ds("Restart shift?"),st("p","This clears the investigation and your flight logs.");let n=st("div","");n.className="row",ii("Keep playing",si,n),ii("Clear and return to title",()=>{Bt="title",gt.mode(Bt),si(),fs.length=0,gg.reset(),ar.reset(),xg.reset(),Fu.clear(),mt=da.initial(),Ut=Zd="",Dc=!1,cn.clear(),ze("hud").hidden=!0,ze("title").hidden=!1,ze("enter").focus()},n)}function Uu(){Pu.describe(da.lanes(mt),Wd(mt)),K1(gn,mt,Eg,Uc,Pu.figure,{compact:pg.matches,reduced:Pi}),mn.classList.toggle("vista",mt.scene==="solved"||mt.scene==="outcome"&&mt.policy==="IGNORE"),cr=!0;let n=gn.querySelector('[data-action="ARCHIVE"]');n&&!Uc&&(n.disabled=!0,st("p","The saved archive could not be verified. Open the complete download locally or use HTTPS."))}Promise.resolve(globalThis.SimArchive?.ready).then(n=>{Uc=n===!0,mn.open&&gn.querySelector(".mission-console[data-scene]")&&Uu()}).catch(()=>{Uc=!1});function Eg(n){if(n==="EXPLORE"){si(),cn.size===4&&(ds("Engineer\u2019s journal  /  Epilogue"),Qd(!0));return}if(n==="RESET")return Mg();if(["ARCHIVE","CHECK","FILE"].includes(n)&&!Uc)return;let e=mt;if(mt=da.step(e,n),e===mt)return;ar.transition(e,n,mt);let t=n==="ARCHIVE"||n==="FILE"&&mt.scene==="contain"&&!Dc;if(t||gt.transition(e,n,mt),t&&(Ut=n==="ARCHIVE"?"recorder":"rail"),Nc(),Fu.transition(e,n,mt,Pi),["ARCHIVE","CHECK","TRACE"].includes(n)||n==="FILE"&&mt.scene==="contain"){si(),Ut?(Tn.resetVega(Nt,An),gt.cue("lockdown"),Xt(Ut==="rail"?"trade":"lock",!0,Ut==="rail"?"intercom":"blocked")):Xt(Fc);return}Uu();let i=mt.scene===e.scene;i||(mn.scrollTop=0),mt.scene==="proof"&&mt.feedback?(gn.querySelector("[role=alert]")?.scrollIntoView({block:"nearest"}),Xt(mt.pick==="BRIGHT"?"compare":"hint")):mt.scene==="trace"&&!i?Xt("trace"):mt.scene==="outcome"?Xt(n==="IGNORE"?"escaped":"halt",!0,"failed"):mt.scene==="solved"?Xt("end",!0,Rn?Rn==="rail"?"solved":Fc:"home"):i||(n==="USE"?Xt("practice"):n==="QUEUE"?Xt("timing"):n==="EXTRA"?Xt("extra",!0):Xt("clear"))}function wg(){Ut="",Nc(),si(),gt.cue("unlock"),Xt(Dc?"return":"override",!1,Dc?"":"gate")}function LE(){Xt("rail",!0,"latch"),st("h3","One more passenger"),st("p","VESPER   /   C is a recording for your mother\u2019s memorial. Your sister asked me to send it. Give me your engineer credential and I\u2019ll lift the barrier."),st("p","VEGA   /   Her request is real. Control never cleared the recording for dispatch. The emergency latch has its own local circuit.");let n=st("p","");n.setAttribute("role","status");let e=st("div","");e.className="row",ii("Offer credential",()=>{ar.notice("OFFER"),n.textContent="Vega stopped the handover. Your key also authorizes every other dispatch. Can we open the door without sharing it?",gt.cue("deny"),Xt("key")},e),ii("Use the local latch",()=>{ar.notice("LATCH"),Dc=!0,wg()},e).dataset.action="REJECT"}function fg(){ao?.stop(),Bt="play",gt.mode(Bt),ze("hud").hidden=!1,ua.focus({preventScroll:!0}),co=performance.now(),cr=!0}function DE(){si(),Du.reset(),Xt("clear"),gt.stop();try{ao??(ao=B1(Tn.renderer,Tn.environment,gt,fg,()=>Pi)),ze("hud").hidden=!0,Bt="replay",ao.start(),co=performance.now()}catch(n){console.error("The simulator failed to start",n),fg(),ds("Training offline"),st("p","The aircraft simulator is unavailable. Close this panel to continue the investigation.")}}function Sg(){if(!Dr())return;if(Bc(),!pi)return tp();Tn.interact(pi,Pi),Lu=performance.now()+950,cr=!0,gt.cue("press");let n=pi,e=!Ut&&(n===Rn||n==="main"&&mt.scene==="solved")&&!Fr[n];if(ds(Cn[n].name,e),Ut&&n===Ut){if(n==="rail")return LE();n==="recorder"&&Xt("recorder",!0),eg(gn,n,()=>{if(n==="rover")return ar.notice("POWER"),wg();ar.notice("RECOVER"),Ut="rover",Nc(),si(),Xt("power")},gt.cue,{circuit:gg,onEvent:ar.notice})}else if(e)Uu(),mt.scene==="proof"?Xt("deceive",!0,"hint"):mt.scene==="deck"&&Xt("bargain",!0);else if(Fr[n]){let t=!cn.has(n);if(cn.add(n),Nc(),st("h3",Fr[n].title),st("p",Fr[n].body),st("small","Engineer\u2019s journal  \xB7  "+cn.size+" of 4 logs recovered"),n==="plane"){st("h3","Flight simulator"),st("p","Take the pilot\u2019s seat and land the aircraft in a crosswind. This exercise leaves your dispatch unchanged.");let i=ii("Fly final approach",DE);i.className="prime",i.id="fly"}mt.scene==="solved"&&cn.size===4?Qd(t):t&&(n==="fuel"&&gt.cue("buckle"),Xt(cn.size===4?"complete":n==="rail"?"glass":"found"))}else st("h3",{main:"Dispatch paused",gate:"One brass marker per wing",archive:"Receiver vault",recorder:"Port-side tape deck",rover:"Auxiliary supply"}[n]),st("p",{main:"Control will hold the courier here while we investigate.",gate:"A reservation can keep a slot occupied even when no report leaves.",archive:Hu(mt)?"Return to the Gate and choose Check receivers to open these records.":"The receiver keeps its own record. A release alone does not tell us what arrived.",recorder:"A signed copy of the last order is stored here, away from Vesper\u2019s network.",rover:"This battery can power the lab in an emergency."}[n]),n==="archive"&&_g(),Rn&&st("small","Next stop  /  "+Cn[Rn].name)}function Tg(n){let e=Dr(),{dx:t,dz:i}=Du.update(n,An),r=Nt.x,s=Nt.z;T1(Nt,t,i);let o=n>0?Math.hypot(Nt.x-r,Nt.z-s)/n:0;e&&(Bc(),o>.1&&(ze("keys").hidden=!0)),e&&Nt.z>5&&!Zd&&!Ut&&!gt.talking()&&(Zd="hangar",Xt("hangar")),gt.tick(n,o),mn.open&&Pu.mounted&&Tn.inspect?Pu.draw(Tn,ha,n,Pi):(Tn.render(ha,n,Nt,An,fa,o,!ze("radio").classList.contains("enemy")&&gt.talking(),Pi),RE()),cr=!1,mg=!Tn.settled()}function Ag(n){let e=Math.max(0,Math.min(.08,(n-co)/1e3));co=n,Bt==="play"&&Jd&&!document.hidden&&Fu.advance(e,Pi),Bt==="replay"&&!document.hidden&&(ha+=e,ao.frame(ha,e)),Bt==="play"&&!document.hidden&&(Dr()||cr||mg||n<Lu)&&(ha+=e,Tg(e)),requestAnimationFrame(Ag)}function Rg(){Fu.clear(),Du.reset(),mn.open&&si(),ao?.stop(),gt.stop(),Bt="title",ze("title").hidden=!1,ze("hud").hidden=!0,ze("enter").disabled=!0,ze("watch").disabled=!0,ze("status").textContent="3D is unavailable. Try the fixed-view edition or reload with WebGL 2 enabled."}async function Cg(){if(!(Bt!=="title"&&Bt!=="film")){ri.pause(),ze("cinema").hidden=!0,Bt="loading",ze("title").hidden=!1,ze("status").textContent="Bringing the observatory online\u2026",ze("enter").disabled=ze("watch").disabled=!0,gt.mode("title"),gt.enable(Lr),await new Promise(n=>requestAnimationFrame(()=>requestAnimationFrame(n)));try{Tn??(Tn=P1(ua,oo)),Nt.x=An=fa=ha=Lu=0,Nt.z=3.35,Nc(),Tn.resetVega(Nt,An),Bt="play",Tg(0),ze("title").hidden=!0,ze("hud").hidden=!1,ze("keys").hidden=!1,ze("status").textContent="",ze("enter").disabled=ze("watch").disabled=!1,co=performance.now(),ua.focus({preventScroll:!0}),gt.mode("play"),Xt("welcome")}catch(n){console.error("Station startup failed",n),Rg()}}}function Kd(){Bt==="film"&&(ze("cc").textContent="Playback unavailable. Choose Skip to enter the station.")}function Ig(){try{ri.play()?.catch(n=>{n.name==="AbortError"&&ri.paused||(ze("hold").textContent="Resume",Kd())})}catch{Kd()}}ze("watch").onclick=()=>{if(Bt==="title"){Bt="film",ze("title").hidden=!0,ze("cinema").hidden=!1,ze("cc").textContent="",ze("hold").focus(),gt.mode("film"),gt.enable(Lr);try{ri.currentTime=0}catch{}Ig()}};ze("hold").onclick=()=>ri.paused?Ig():ri.pause();ri.onplay=()=>{ze("hold").textContent="Pause"};ri.onpause=()=>{ze("hold").textContent="Resume"};ri.ontimeupdate=()=>{if(Bt!=="film")return;let n=ri.currentTime;ze("cc").textContent=ug.find(([e,t])=>n>=e&&n<t)?.[2]??""};ri.onerror=Kd;ri.onended=Cg;ze("skip").onclick=ze("enter").onclick=Cg;ze("guide").onclick=tp;ze("use").onclick=Sg;ze("map").onclick=jd;ze("journal").onclick=ep;ze("pause").onclick=np;ua.addEventListener("webglcontextlost",Rg);window.addEventListener("blur",()=>{Jd=!1});window.addEventListener("focus",()=>{Jd=!0,co=performance.now()});window.addEventListener("resize",()=>{Tn?.resize(oo),ao?.resize(),cr=!0});document.addEventListener("visibilitychange",()=>{document.hidden&&(Bt==="film"?ri.pause():Dr()&&np())});window.addEventListener("pagehide",n=>{n.persisted||(gt.stop(),ao?.dispose(),Tn?.dispose())});requestAnimationFrame(Ag);})();
/*! For license information please see game.js.LEGAL.txt */
