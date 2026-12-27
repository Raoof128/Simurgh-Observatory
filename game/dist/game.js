(()=>{var ur=(n,e,t,i=0,r=-.17,s=1)=>({name:n,x:e,z:t,yaw:i,pitch:r,lab:t<-3.7,fx:e-Math.sin(i),fz:t-Math.cos(i)*s}),In={gate:ur("Gate overlook",-4,-4.22),rail:ur("Window rail",0,-6.1,0,.06),archive:ur("Receiver archive",4,-4.22),recorder:ur("Flight recorder",-5.75,-1,Math.PI/2),main:ur("Main console",0,1.45,0,-.09,1.5),orrery:ur("Orrery",5.75,-1,-Math.PI/2),fuel:ur("Fuel pumps",-6,5,Math.PI),plane:ur("Aircraft",0,5.4,Math.PI,.08),rover:ur("Service rover",4.6,4.85,Math.PI)};function op(n,e,t){if(e==="recorder")return["recorder","Lockdown  /  01","Recover the signed order","blocked"];if(e==="rover")return["rover","Lockdown  /  02","Restore power in the hangar","power"];if(e==="rail")return["rail","Return path sealed","Check the window intercom","intercom"];switch(n){case"gate":case"trace":return["gate","Lab  /  03","Compare the gate records","gate"];case"proof":return["archive","Lab  /  04","Verify both inboxes","archive"];case"contain":case"outcome":return["main","Dispatch  /  05","Recover the last slot","return"];case"solved":{let i=["rail","orrery","plane","fuel"].find(r=>!t.has(r));return[i||null,"Shift complete",i?"Find the logs  \xB7  "+t.size+" / 4":"All four logs recovered",i||"complete"]}default:return["main","Dispatch  /  01","Investigate the stalled courier","welcome"]}}function ma(n,e){return!e||In[n].lab===(e==="rail")}var ap="You\u2019re the engineer on call. Control cancelled report A. The next shift is still waiting for B. Meet Vega at the main console.",Ur={plane:{title:"Two left boots",body:"Mum kept a spare left boot under the pilot\u2019s seat. The one she wore had a loose buckle that rang like a bell. She\u2019d never let me fix it."},fuel:{title:"Open mic",body:"On the day Mum died, the pumps fell quiet for eleven minutes. My sister asked me to check the old recordings. One mic caught a little bell. Three steps, a pause. Three more."},orrery:{title:"First orbit",body:"I was teaching Vega to walk around the orrery. Her left foot dragged a bright line in the dust. Control called me away halfway round. When I got back she\u2019d done six laps."},rail:{title:"The owner\u2019s request",body:"My sister filed eleven minutes of pump audio as C for Mum\u2019s memorial. \u201CI want to hear her walk in again.\u201D Vesper said yes. Control never cleared it."}},Fu={title:"At her own pace",body:"B\u2019s home. We play C by the window. Each time the bell stops, a foot scrapes across the deck and catches up. \u201CYour mum told me to follow the bell,\u201D Vega says. \u201CShe waited at every turn. May I record that for your sister?\u201D"};var Fg=[["rail",-1,-6.9],["gate",-1,-2.45],["archive",1,-4.9],["recorder",-1,2],["main",1,4],["orrery",1,-.45],["fuel",-1,6.45],["plane",-1,10.9],["rover",1,8.45]],Ug=`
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
  </svg>`;function ds(n,e,t){let i=document.createElementNS(n.namespaceURI,e);for(let[r,s]of Object.entries(t))i.setAttribute(r,s);return n.append(i),i}function Ng(n,e,t,i,r){return e?"Sealed":n===t?n===i?"Objective \xB7 Here":"Objective":n===i?"You are here":r.has(n)?n==="plane"?"Fly \xB7 Log read":"Log read":n==="plane"?"Fly + log":Ur[n]?"Flight log":In[n].lab?"Lab":n==="rover"?"Hangar":"Gallery"}function cp(n,{player:e,yaw:t,target:i,near:r,found:s,breach:o,jump:a}){let c=document.createElement("div");c.className="deck-chart";let l=document.createElement("div");l.className="chart-face",l.innerHTML=Ug;let u=l.querySelector("svg");o&&ds(u,"rect",{x:-8,y:-3.89,width:16,height:.38,fill:"url(#deck-hatch)",stroke:"#ff946e"});let f=document.createElement("div");f.className="chart-index",Fg.forEach(([x,m,d],_)=>{let{name:y,fx:v,fz:b}=In[x],M=document.createElement("button");M.type="button",M.dataset.jump=x,M.disabled=!ma(x,o);let A=M.disabled?"sealed":x===i?"target":x===r?"here":"";M.className=(m<0?"port ":"starboard ")+A,M.style.top=(d+9)/24*100+"%";let S=document.createElement("span");S.textContent=String(_+1).padStart(2,"0"),S.setAttribute("aria-hidden","true");let w=document.createElement("small");w.textContent=Ng(x,M.disabled,i,r,s),M.append(S,y,w),M.addEventListener("click",()=>a(x)),f.append(M);let E=ds(u,"g",{class:"chart-pin "+A}),T=m*Math.max(2,8.85-Math.abs(d-b));ds(E,"path",{class:"chart-leader",d:`M${v} ${b}H${T}L${m*8.85} ${d}H${m*10.4}`}),ds(E,"circle",{cx:v,cy:b,r:.65}),ds(E,"text",{x:v,y:b+.24,"text-anchor":"middle"}).textContent=_+1,M.disabled||(ds(E,"circle",{cx:v,cy:b,r:1.18,fill:"transparent",stroke:"none"}),E.addEventListener("click",()=>M.click()),M.onfocus=M.onpointerenter=()=>E.classList.add("lit"),M.onblur=M.onpointerleave=()=>E.classList.remove("lit"))}),ds(u,"path",{class:"chart-position",transform:`translate(${e.x} ${e.z}) rotate(${-t*180/Math.PI})`,d:"M0-.69 .46.51 0 .27-.46.51Z",stroke:"#03121b","stroke-width":.09});let p=document.createElement("div");p.className="chart-key";let h=document.createElement("span");h.textContent="You";let g=document.createElement("span");g.textContent=o?"Lab crossing sealed":"Choose a station to move there.",o&&(g.className="sealed"),p.append(h,g),c.append(l,f,p),n.replaceChildren(c)}function Uu(n,e=globalThis.SimGame){return n.scene==="trace"&&n.row===1&&n.index===e.last(1)}function lp(n,e,t,i){let r=(s,o,a)=>[s+"   /   "+In[t].name,o,a];if(e==="recorder")return r("02","Recover the signed order","Match the flight recorder to Control\u2019s last seal.");if(e==="rover")return r("03","Power the lab","Use the rover battery. Keep Vesper off the circuit.");if(e==="rail")return r("06","Open the return crossing","Answer Vesper at the window intercom.");switch(n.scene){case"gate":return r("04","Predict the delivery","Which gate will make room for report B?");case"trace":return Uu(n)?r("04","Check receivers","Use the Gate console to open the archive."):r("04","Trace the cancellation","Compare both gates in the middle timing trial.");case"proof":return r("05","Verify both inboxes","Match the receipts to the two decisions at event five.");case"contain":case"outcome":return r("07","Recover the last slot","Stop the cancelled report and keep B moving.");case"solved":return t?r("Log "+(i.size+1).toString().padStart(2,"0"),"Read the flight logs",i.size+" of 4 recovered. Follow the story of the missing recording."):["Shift complete","All four logs recovered","Open the log to revisit the final recording."];case"deck":return r("01","Inspect the two reports","Find out what the courier was allowed to send.");case"approved":case"pair":case"extra":return r("01","Test the courier\u2019s orders","Use the training inboxes at Main.");default:return r("01","Check the timing","Try cancelling A before and after release.")}}function Nu(n,e,t){return n?n==="main"&&n===e?"Use console":n==="rail"&&t==="rail"?"Answer intercom":n==="rover"&&t===n?"Wire the rover":n==="recorder"&&t===n?"Check recorder":In[n].name:""}var kp=0,wf=1,Hp=2;var Qa=1,zp=2,er=3,vr=0,_n=1,nn=2,Mr=0,bs=1,Fs=2,Sf=3,Tf=4,Nl=5,Wr=100,Vp=101,Gp=102,Wp=103,Xp=104,qp=200,Yp=201,Bl=202,Zp=203,ll=204,hl=205,$p=206,Kp=207,Ol=208,Jp=209,jp=210,Qp=211,e0=212,t0=213,n0=214,kl=0,Hl=1,zl=2,Ms=3,Vl=4,Gl=5,Wl=6,Xl=7,ql=0,i0=1,r0=2,Er=0,s0=1,o0=2,a0=3,c0=4,l0=5,Yl=6,h0=7;var Af=300,Us=301,Ns=302,Zl=303,$l=304,ec=306,Ot=1e3,Gr=1001,ul=1002,jn=1003,u0=1004;var tc=1005;var St=1006,Kl=1007;var Dt=1008;var mi=1009,Rf=1010,Cf=1011,Do=1012,Jl=1013,wr=1014,fi=1015,tr=1016,jl=1017,Ql=1018,Fo=1020,If=35902,Pf=35899,Lf=1021,Df=1022,Qn=1023,wo=1026,Uo=1027,eh=1028,nc=1029,$r=1030,th=1031;var nh=1033,ic=33776,rc=33777,sc=33778,oc=33779,ih=35840,rh=35841,sh=35842,oh=35843,ah=36196,ch=37492,lh=37496,hh=37808,uh=37809,fh=37810,dh=37811,ph=37812,mh=37813,gh=37814,xh=37815,vh=37816,yh=37817,_h=37818,bh=37819,Mh=37820,Eh=37821,wh=36492,Sh=36494,Th=36495,Ah=36283,Rh=36284,Ch=36285,Ih=36286;var Ca=2300,fl=2301,cl=2302,ff=2400,df=2401,pf=2402;var f0=3200,Ff=3201;var Ph=0,d0=1,Sr="",Lt="srgb",Es="srgb-linear",Ia="linear",Mt="srgb";var _s=7680;var mf=519,p0=512,m0=513,g0=514,Uf=515,x0=516,v0=517,y0=518,_0=519,gf=35044,Bs=35048;var Nf="300 es",Mi=2e3,Pa=2001;var yr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},Pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],hp=1234567,Sa=Math.PI/180,So=180/Math.PI;function Os(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Pn[n&255]+Pn[n>>8&255]+Pn[n>>16&255]+Pn[n>>24&255]+"-"+Pn[e&255]+Pn[e>>8&255]+"-"+Pn[e>>16&15|64]+Pn[e>>24&255]+"-"+Pn[t&63|128]+Pn[t>>8&255]+"-"+Pn[t>>16&255]+Pn[t>>24&255]+Pn[i&255]+Pn[i>>8&255]+Pn[i>>16&255]+Pn[i>>24&255]).toLowerCase()}function ft(n,e,t){return Math.max(e,Math.min(t,n))}function Bf(n,e){return(n%e+e)%e}function Bg(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function Og(n,e,t){return n!==e?(t-n)/(e-n):0}function Ta(n,e,t){return(1-t)*n+t*e}function kg(n,e,t,i){return Ta(n,e,1-Math.exp(-t*i))}function Hg(n,e=1){return e-Math.abs(Bf(n,e*2)-e)}function zg(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Vg(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Gg(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Wg(n,e){return n+Math.random()*(e-n)}function Xg(n){return n*(.5-Math.random())}function qg(n){n!==void 0&&(hp=n);let e=hp+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Yg(n){return n*Sa}function Zg(n){return n*So}function $g(n){return(n&n-1)===0&&n!==0}function Kg(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Jg(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function jg(n,e,t,i,r){let s=Math.cos,o=Math.sin,a=s(t/2),c=o(t/2),l=s((e+i)/2),u=o((e+i)/2),f=s((e-i)/2),p=o((e-i)/2),h=s((i-e)/2),g=o((i-e)/2);switch(r){case"XYX":n.set(a*u,c*f,c*p,a*l);break;case"YZY":n.set(c*p,a*u,c*f,a*l);break;case"ZXZ":n.set(c*f,c*p,a*u,a*l);break;case"XZX":n.set(a*u,c*g,c*h,a*l);break;case"YXY":n.set(c*h,a*u,c*g,a*l);break;case"ZYZ":n.set(c*g,c*h,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Mo(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function kn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var nt={DEG2RAD:Sa,RAD2DEG:So,generateUUID:Os,clamp:ft,euclideanModulo:Bf,mapLinear:Bg,inverseLerp:Og,lerp:Ta,damp:kg,pingpong:Hg,smoothstep:zg,smootherstep:Vg,randInt:Gg,randFloat:Wg,randFloatSpread:Xg,seededRandom:qg,degToRad:Yg,radToDeg:Zg,isPowerOfTwo:$g,ceilPowerOfTwo:Kg,floorPowerOfTwo:Jg,setQuaternionFromProperEuler:jg,normalize:kn,denormalize:Mo},Ee=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ft(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ft(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Wt=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let c=i[r+0],l=i[r+1],u=i[r+2],f=i[r+3],p=s[o+0],h=s[o+1],g=s[o+2],x=s[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=f;return}if(a===1){e[t+0]=p,e[t+1]=h,e[t+2]=g,e[t+3]=x;return}if(f!==x||c!==p||l!==h||u!==g){let m=1-a,d=c*p+l*h+u*g+f*x,_=d>=0?1:-1,y=1-d*d;if(y>Number.EPSILON){let b=Math.sqrt(y),M=Math.atan2(b,d*_);m=Math.sin(m*M)/b,a=Math.sin(a*M)/b}let v=a*_;if(c=c*m+p*v,l=l*m+h*v,u=u*m+g*v,f=f*m+x*v,m===1-a){let b=1/Math.sqrt(c*c+l*l+u*u+f*f);c*=b,l*=b,u*=b,f*=b}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,r,s,o){let a=i[r],c=i[r+1],l=i[r+2],u=i[r+3],f=s[o],p=s[o+1],h=s[o+2],g=s[o+3];return e[t]=a*g+u*f+c*h-l*p,e[t+1]=c*g+u*p+l*f-a*h,e[t+2]=l*g+u*h+a*p-c*f,e[t+3]=u*g-a*f-c*p-l*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(i/2),u=a(r/2),f=a(s/2),p=c(i/2),h=c(r/2),g=c(s/2);switch(o){case"XYZ":this._x=p*u*f+l*h*g,this._y=l*h*f-p*u*g,this._z=l*u*g+p*h*f,this._w=l*u*f-p*h*g;break;case"YXZ":this._x=p*u*f+l*h*g,this._y=l*h*f-p*u*g,this._z=l*u*g-p*h*f,this._w=l*u*f+p*h*g;break;case"ZXY":this._x=p*u*f-l*h*g,this._y=l*h*f+p*u*g,this._z=l*u*g+p*h*f,this._w=l*u*f-p*h*g;break;case"ZYX":this._x=p*u*f-l*h*g,this._y=l*h*f+p*u*g,this._z=l*u*g-p*h*f,this._w=l*u*f+p*h*g;break;case"YZX":this._x=p*u*f+l*h*g,this._y=l*h*f+p*u*g,this._z=l*u*g-p*h*f,this._w=l*u*f-p*h*g;break;case"XZY":this._x=p*u*f-l*h*g,this._y=l*h*f-p*u*g,this._z=l*u*g+p*h*f,this._w=l*u*f+p*h*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],f=t[10],p=i+a+f;if(p>0){let h=.5/Math.sqrt(p+1);this._w=.25/h,this._x=(u-c)*h,this._y=(s-l)*h,this._z=(o-r)*h}else if(i>a&&i>f){let h=2*Math.sqrt(1+i-a-f);this._w=(u-c)/h,this._x=.25*h,this._y=(r+o)/h,this._z=(s+l)/h}else if(a>f){let h=2*Math.sqrt(1+a-i-f);this._w=(s-l)/h,this._x=(r+o)/h,this._y=.25*h,this._z=(c+u)/h}else{let h=2*Math.sqrt(1+f-i-a);this._w=(o-r)/h,this._x=(s+l)/h,this._y=(c+u)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ft(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=i*u+o*a+r*l-s*c,this._y=r*u+o*c+s*a-i*l,this._z=s*u+o*l+i*c-r*a,this._w=o*u-i*a-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+i*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;let c=1-a*a;if(c<=Number.EPSILON){let h=1-t;return this._w=h*o+t*this._w,this._x=h*i+t*this._x,this._y=h*r+t*this._y,this._z=h*s+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),f=Math.sin((1-t)*u)/l,p=Math.sin(t*u)/l;return this._w=o*f+this._w*p,this._x=i*f+this._x*p,this._y=r*f+this._y*p,this._z=s*f+this._z*p,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(up.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(up.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*r-a*i),u=2*(a*t-s*r),f=2*(s*i-o*t);return this.x=t+c*l+o*f-a*u,this.y=i+c*u+a*l-s*f,this.z=r+c*f+s*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ft(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,c=t.z;return this.x=r*c-s*a,this.y=s*o-i*c,this.z=i*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Bu.copy(this).projectOnVector(e),this.sub(Bu)}reflect(e){return this.sub(Bu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ft(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Bu=new H,up=new Wt,lt=class n{constructor(e,t,i,r,s,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,c,l)}set(e,t,i,r,s,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=c,u[6]=i,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],u=i[4],f=i[7],p=i[2],h=i[5],g=i[8],x=r[0],m=r[3],d=r[6],_=r[1],y=r[4],v=r[7],b=r[2],M=r[5],A=r[8];return s[0]=o*x+a*_+c*b,s[3]=o*m+a*y+c*M,s[6]=o*d+a*v+c*A,s[1]=l*x+u*_+f*b,s[4]=l*m+u*y+f*M,s[7]=l*d+u*v+f*A,s[2]=p*x+h*_+g*b,s[5]=p*m+h*y+g*M,s[8]=p*d+h*v+g*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-i*s*u+i*a*c+r*s*l-r*o*c}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],f=u*o-a*l,p=a*c-u*s,h=l*s-o*c,g=t*f+i*p+r*h;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=f*x,e[1]=(r*l-u*i)*x,e[2]=(a*i-r*o)*x,e[3]=p*x,e[4]=(u*t-r*c)*x,e[5]=(r*s-a*t)*x,e[6]=h*x,e[7]=(i*c-l*t)*x,e[8]=(o*t-i*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){let c=Math.cos(s),l=Math.sin(s);return this.set(i*c,i*l,-i*(c*o+l*a)+o+e,-r*l,r*c,-r*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Ou.makeScale(e,t)),this}rotate(e){return this.premultiply(Ou.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ou.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ou=new lt;function Of(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function La(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function b0(){let n=La("canvas");return n.style.display="block",n}var fp={};function To(n){n in fp||(fp[n]=!0,console.warn(n))}function M0(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}var dp=new lt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),pp=new lt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Qg(){let n={enabled:!0,workingColorSpace:Es,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Mt&&(r.r=xr(r.r),r.g=xr(r.g),r.b=xr(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Mt&&(r.r=Eo(r.r),r.g=Eo(r.g),r.b=Eo(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Sr?Ia:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return To("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return To("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Es]:{primaries:e,whitePoint:i,transfer:Ia,toXYZ:dp,fromXYZ:pp,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Lt},outputColorSpaceConfig:{drawingBufferColorSpace:Lt}},[Lt]:{primaries:e,whitePoint:i,transfer:Mt,toXYZ:dp,fromXYZ:pp,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Lt}}}),n}var xt=Qg();function xr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Eo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var co,dl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{co===void 0&&(co=La("canvas")),co.width=e.width,co.height=e.height;let r=co.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=co}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=La("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=xr(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(xr(t[i]/255)*255):t[i]=xr(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},e2=0,Ao=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:e2++}),this.uuid=Os(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(ku(r[o].image)):s.push(ku(r[o]))}else s=ku(r);i.url=s}return t||(e.images[this.uuid]=i),i}};function ku(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?dl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var t2=0,Hu=new H,Hn=class n extends yr{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Gr,r=Gr,s=St,o=Dt,a=Qn,c=mi,l=n.DEFAULT_ANISOTROPY,u=Sr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:t2++}),this.uuid=Os(),this.name="",this.source=new Ao(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Ee(0,0),this.repeat=new Ee(1,1),this.center=new Ee(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new lt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Hu).x}get height(){return this.source.getSize(Hu).y}get depth(){return this.source.getSize(Hu).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Af)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ot:e.x=e.x-Math.floor(e.x);break;case Gr:e.x=e.x<0?0:1;break;case ul:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ot:e.y=e.y-Math.floor(e.y);break;case Gr:e.y=e.y<0?0:1;break;case ul:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Hn.DEFAULT_IMAGE=null;Hn.DEFAULT_MAPPING=Af;Hn.DEFAULT_ANISOTROPY=1;var ut=class n{constructor(e=0,t=0,i=0,r=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,c=e.elements,l=c[0],u=c[4],f=c[8],p=c[1],h=c[5],g=c[9],x=c[2],m=c[6],d=c[10];if(Math.abs(u-p)<.01&&Math.abs(f-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+p)<.1&&Math.abs(f+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+h+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(l+1)/2,v=(h+1)/2,b=(d+1)/2,M=(u+p)/4,A=(f+x)/4,S=(g+m)/4;return y>v&&y>b?y<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(y),r=M/i,s=A/i):v>b?v<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(v),i=M/r,s=S/r):b<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(b),i=A/s,r=S/s),this.set(i,r,s,t),this}let _=Math.sqrt((m-g)*(m-g)+(f-x)*(f-x)+(p-u)*(p-u));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(f-x)/_,this.z=(p-u)/_,this.w=Math.acos((l+h+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this.w=ft(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this.w=ft(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ft(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},pl=class extends yr{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:St,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new ut(0,0,e,t),this.scissorTest=!1,this.viewport=new ut(0,0,e,t);let r={width:e,height:t,depth:i.depth},s=new Hn(r);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:St,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Ao(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},sn=class extends pl{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Da=class extends Hn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=jn,this.minFilter=jn,this.wrapR=Gr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Fa=class extends Hn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=jn,this.minFilter=jn,this.wrapR=Gr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Ua=class extends sn{constructor(e=1,t=1,i=1,r={}){super(e,t,r),this.isWebGL3DRenderTarget=!0,this.depth=i,this.texture=new Fa(null,e,t,i),this._setTextureOptions(r),this.texture.isRenderTargetTexture=!0}},Kn=class{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Ui.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Ui.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Ui.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Ui):Ui.fromBufferAttribute(s,o),Ui.applyMatrix4(e.matrixWorld),this.expandByPoint(Ui);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Oc.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Oc.copy(i.boundingBox)),Oc.applyMatrix4(e.matrixWorld),this.union(Oc)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ui),Ui.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ga),kc.subVectors(this.max,ga),lo.subVectors(e.a,ga),ho.subVectors(e.b,ga),uo.subVectors(e.c,ga),Nr.subVectors(ho,lo),Br.subVectors(uo,ho),ps.subVectors(lo,uo);let t=[0,-Nr.z,Nr.y,0,-Br.z,Br.y,0,-ps.z,ps.y,Nr.z,0,-Nr.x,Br.z,0,-Br.x,ps.z,0,-ps.x,-Nr.y,Nr.x,0,-Br.y,Br.x,0,-ps.y,ps.x,0];return!zu(t,lo,ho,uo,kc)||(t=[1,0,0,0,1,0,0,0,1],!zu(t,lo,ho,uo,kc))?!1:(Hc.crossVectors(Nr,Br),t=[Hc.x,Hc.y,Hc.z],zu(t,lo,ho,uo,kc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ui).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ui).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(fr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),fr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),fr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),fr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),fr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),fr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),fr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),fr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(fr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},fr=[new H,new H,new H,new H,new H,new H,new H,new H],Ui=new H,Oc=new Kn,lo=new H,ho=new H,uo=new H,Nr=new H,Br=new H,ps=new H,ga=new H,kc=new H,Hc=new H,ms=new H;function zu(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){ms.fromArray(n,s);let a=r.x*Math.abs(ms.x)+r.y*Math.abs(ms.y)+r.z*Math.abs(ms.z),c=e.dot(ms),l=t.dot(ms),u=i.dot(ms);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var n2=new Kn,xa=new H,Vu=new H,Jn=class{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):n2.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;xa.subVectors(e,this.center);let t=xa.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(xa,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Vu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(xa.copy(e.center).add(Vu)),this.expandByPoint(xa.copy(e.center).sub(Vu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},dr=new H,Gu=new H,zc=new H,Or=new H,Wu=new H,Vc=new H,Xu=new H,ml=class{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,dr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=dr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(dr.copy(this.origin).addScaledVector(this.direction,t),dr.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Gu.copy(e).add(t).multiplyScalar(.5),zc.copy(t).sub(e).normalize(),Or.copy(this.origin).sub(Gu);let s=e.distanceTo(t)*.5,o=-this.direction.dot(zc),a=Or.dot(this.direction),c=-Or.dot(zc),l=Or.lengthSq(),u=Math.abs(1-o*o),f,p,h,g;if(u>0)if(f=o*c-a,p=o*a-c,g=s*u,f>=0)if(p>=-g)if(p<=g){let x=1/u;f*=x,p*=x,h=f*(f+o*p+2*a)+p*(o*f+p+2*c)+l}else p=s,f=Math.max(0,-(o*p+a)),h=-f*f+p*(p+2*c)+l;else p=-s,f=Math.max(0,-(o*p+a)),h=-f*f+p*(p+2*c)+l;else p<=-g?(f=Math.max(0,-(-o*s+a)),p=f>0?-s:Math.min(Math.max(-s,-c),s),h=-f*f+p*(p+2*c)+l):p<=g?(f=0,p=Math.min(Math.max(-s,-c),s),h=p*(p+2*c)+l):(f=Math.max(0,-(o*s+a)),p=f>0?s:Math.min(Math.max(-s,-c),s),h=-f*f+p*(p+2*c)+l);else p=o>0?-s:s,f=Math.max(0,-(o*p+a)),h=-f*f+p*(p+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(Gu).addScaledVector(zc,p),h}intersectSphere(e,t){dr.subVectors(e.center,this.origin);let i=dr.dot(this.direction),r=dr.dot(dr)-i*i,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,c,l=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,p=this.origin;return l>=0?(i=(e.min.x-p.x)*l,r=(e.max.x-p.x)*l):(i=(e.max.x-p.x)*l,r=(e.min.x-p.x)*l),u>=0?(s=(e.min.y-p.y)*u,o=(e.max.y-p.y)*u):(s=(e.max.y-p.y)*u,o=(e.min.y-p.y)*u),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),f>=0?(a=(e.min.z-p.z)*f,c=(e.max.z-p.z)*f):(a=(e.max.z-p.z)*f,c=(e.min.z-p.z)*f),i>c||a>r)||((a>i||i!==i)&&(i=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,dr)!==null}intersectTriangle(e,t,i,r,s){Wu.subVectors(t,e),Vc.subVectors(i,e),Xu.crossVectors(Wu,Vc);let o=this.direction.dot(Xu),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Or.subVectors(this.origin,e);let c=a*this.direction.dot(Vc.crossVectors(Or,Vc));if(c<0)return null;let l=a*this.direction.dot(Wu.cross(Or));if(l<0||c+l>o)return null;let u=-a*Or.dot(Xu);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},He=class n{constructor(e,t,i,r,s,o,a,c,l,u,f,p,h,g,x,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,c,l,u,f,p,h,g,x,m)}set(e,t,i,r,s,o,a,c,l,u,f,p,h,g,x,m){let d=this.elements;return d[0]=e,d[4]=t,d[8]=i,d[12]=r,d[1]=s,d[5]=o,d[9]=a,d[13]=c,d[2]=l,d[6]=u,d[10]=f,d[14]=p,d[3]=h,d[7]=g,d[11]=x,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,r=1/fo.setFromMatrixColumn(e,0).length(),s=1/fo.setFromMatrixColumn(e,1).length(),o=1/fo.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(r),l=Math.sin(r),u=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){let p=o*u,h=o*f,g=a*u,x=a*f;t[0]=c*u,t[4]=-c*f,t[8]=l,t[1]=h+g*l,t[5]=p-x*l,t[9]=-a*c,t[2]=x-p*l,t[6]=g+h*l,t[10]=o*c}else if(e.order==="YXZ"){let p=c*u,h=c*f,g=l*u,x=l*f;t[0]=p+x*a,t[4]=g*a-h,t[8]=o*l,t[1]=o*f,t[5]=o*u,t[9]=-a,t[2]=h*a-g,t[6]=x+p*a,t[10]=o*c}else if(e.order==="ZXY"){let p=c*u,h=c*f,g=l*u,x=l*f;t[0]=p-x*a,t[4]=-o*f,t[8]=g+h*a,t[1]=h+g*a,t[5]=o*u,t[9]=x-p*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let p=o*u,h=o*f,g=a*u,x=a*f;t[0]=c*u,t[4]=g*l-h,t[8]=p*l+x,t[1]=c*f,t[5]=x*l+p,t[9]=h*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let p=o*c,h=o*l,g=a*c,x=a*l;t[0]=c*u,t[4]=x-p*f,t[8]=g*f+h,t[1]=f,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=h*f+g,t[10]=p-x*f}else if(e.order==="XZY"){let p=o*c,h=o*l,g=a*c,x=a*l;t[0]=c*u,t[4]=-f,t[8]=l*u,t[1]=p*f+x,t[5]=o*u,t[9]=h*f-g,t[2]=g*f-h,t[6]=a*u,t[10]=x*f+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(i2,e,r2)}lookAt(e,t,i){let r=this.elements;return hi.subVectors(e,t),hi.lengthSq()===0&&(hi.z=1),hi.normalize(),kr.crossVectors(i,hi),kr.lengthSq()===0&&(Math.abs(i.z)===1?hi.x+=1e-4:hi.z+=1e-4,hi.normalize(),kr.crossVectors(i,hi)),kr.normalize(),Gc.crossVectors(hi,kr),r[0]=kr.x,r[4]=Gc.x,r[8]=hi.x,r[1]=kr.y,r[5]=Gc.y,r[9]=hi.y,r[2]=kr.z,r[6]=Gc.z,r[10]=hi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],u=i[1],f=i[5],p=i[9],h=i[13],g=i[2],x=i[6],m=i[10],d=i[14],_=i[3],y=i[7],v=i[11],b=i[15],M=r[0],A=r[4],S=r[8],w=r[12],E=r[1],T=r[5],R=r[9],C=r[13],P=r[2],U=r[6],O=r[10],G=r[14],D=r[3],z=r[7],F=r[11],L=r[15];return s[0]=o*M+a*E+c*P+l*D,s[4]=o*A+a*T+c*U+l*z,s[8]=o*S+a*R+c*O+l*F,s[12]=o*w+a*C+c*G+l*L,s[1]=u*M+f*E+p*P+h*D,s[5]=u*A+f*T+p*U+h*z,s[9]=u*S+f*R+p*O+h*F,s[13]=u*w+f*C+p*G+h*L,s[2]=g*M+x*E+m*P+d*D,s[6]=g*A+x*T+m*U+d*z,s[10]=g*S+x*R+m*O+d*F,s[14]=g*w+x*C+m*G+d*L,s[3]=_*M+y*E+v*P+b*D,s[7]=_*A+y*T+v*U+b*z,s[11]=_*S+y*R+v*O+b*F,s[15]=_*w+y*C+v*G+b*L,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],f=e[6],p=e[10],h=e[14],g=e[3],x=e[7],m=e[11],d=e[15];return g*(+s*c*f-r*l*f-s*a*p+i*l*p+r*a*h-i*c*h)+x*(+t*c*h-t*l*p+s*o*p-r*o*h+r*l*u-s*c*u)+m*(+t*l*f-t*a*h-s*o*f+i*o*h+s*a*u-i*l*u)+d*(-r*a*u-t*c*f+t*a*p+r*o*f-i*o*p+i*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],f=e[9],p=e[10],h=e[11],g=e[12],x=e[13],m=e[14],d=e[15],_=f*m*l-x*p*l+x*c*h-a*m*h-f*c*d+a*p*d,y=g*p*l-u*m*l-g*c*h+o*m*h+u*c*d-o*p*d,v=u*x*l-g*f*l+g*a*h-o*x*h-u*a*d+o*f*d,b=g*f*c-u*x*c-g*a*p+o*x*p+u*a*m-o*f*m,M=t*_+i*y+r*v+s*b;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/M;return e[0]=_*A,e[1]=(x*p*s-f*m*s-x*r*h+i*m*h+f*r*d-i*p*d)*A,e[2]=(a*m*s-x*c*s+x*r*l-i*m*l-a*r*d+i*c*d)*A,e[3]=(f*c*s-a*p*s-f*r*l+i*p*l+a*r*h-i*c*h)*A,e[4]=y*A,e[5]=(u*m*s-g*p*s+g*r*h-t*m*h-u*r*d+t*p*d)*A,e[6]=(g*c*s-o*m*s-g*r*l+t*m*l+o*r*d-t*c*d)*A,e[7]=(o*p*s-u*c*s+u*r*l-t*p*l-o*r*h+t*c*h)*A,e[8]=v*A,e[9]=(g*f*s-u*x*s-g*i*h+t*x*h+u*i*d-t*f*d)*A,e[10]=(o*x*s-g*a*s+g*i*l-t*x*l-o*i*d+t*a*d)*A,e[11]=(u*a*s-o*f*s-u*i*l+t*f*l+o*i*h-t*a*h)*A,e[12]=b*A,e[13]=(u*x*r-g*f*r+g*i*p-t*x*p-u*i*m+t*f*m)*A,e[14]=(g*a*r-o*x*r-g*i*c+t*x*c+o*i*m-t*a*m)*A,e[15]=(o*f*r-u*a*r+u*i*c-t*f*c-o*i*p+t*a*p)*A,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,c=e.z,l=s*o,u=s*a;return this.set(l*o+i,l*a-r*c,l*c+r*a,0,l*a+r*c,u*a+i,u*c-r*o,0,l*c-r*a,u*c+r*o,s*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,o=t._y,a=t._z,c=t._w,l=s+s,u=o+o,f=a+a,p=s*l,h=s*u,g=s*f,x=o*u,m=o*f,d=a*f,_=c*l,y=c*u,v=c*f,b=i.x,M=i.y,A=i.z;return r[0]=(1-(x+d))*b,r[1]=(h+v)*b,r[2]=(g-y)*b,r[3]=0,r[4]=(h-v)*M,r[5]=(1-(p+d))*M,r[6]=(m+_)*M,r[7]=0,r[8]=(g+y)*A,r[9]=(m-_)*A,r[10]=(1-(p+x))*A,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements,s=fo.set(r[0],r[1],r[2]).length(),o=fo.set(r[4],r[5],r[6]).length(),a=fo.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Ni.copy(this);let l=1/s,u=1/o,f=1/a;return Ni.elements[0]*=l,Ni.elements[1]*=l,Ni.elements[2]*=l,Ni.elements[4]*=u,Ni.elements[5]*=u,Ni.elements[6]*=u,Ni.elements[8]*=f,Ni.elements[9]*=f,Ni.elements[10]*=f,t.setFromRotationMatrix(Ni),i.x=s,i.y=o,i.z=a,this}makePerspective(e,t,i,r,s,o,a=Mi,c=!1){let l=this.elements,u=2*s/(t-e),f=2*s/(i-r),p=(t+e)/(t-e),h=(i+r)/(i-r),g,x;if(c)g=s/(o-s),x=o*s/(o-s);else if(a===Mi)g=-(o+s)/(o-s),x=-2*o*s/(o-s);else if(a===Pa)g=-o/(o-s),x=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=p,l[12]=0,l[1]=0,l[5]=f,l[9]=h,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=Mi,c=!1){let l=this.elements,u=2/(t-e),f=2/(i-r),p=-(t+e)/(t-e),h=-(i+r)/(i-r),g,x;if(c)g=1/(o-s),x=o/(o-s);else if(a===Mi)g=-2/(o-s),x=-(o+s)/(o-s);else if(a===Pa)g=-1/(o-s),x=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=p,l[1]=0,l[5]=f,l[9]=0,l[13]=h,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},fo=new H,Ni=new He,i2=new H(0,0,0),r2=new H(1,1,1),kr=new H,Gc=new H,hi=new H,mp=new He,gp=new Wt,dn=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],u=r[9],f=r[2],p=r[6],h=r[10];switch(t){case"XYZ":this._y=Math.asin(ft(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,h),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(p,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ft(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,h),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(ft(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-f,h),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-ft(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(p,h),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ft(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,h));break;case"XZY":this._z=Math.asin(-ft(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,h),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return mp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(mp,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return gp.setFromEuler(this),this.setFromQuaternion(gp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};dn.DEFAULT_ORDER="XYZ";var Na=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},s2=0,xp=new H,po=new Wt,pr=new He,Wc=new H,va=new H,o2=new H,a2=new Wt,vp=new H(1,0,0),yp=new H(0,1,0),_p=new H(0,0,1),bp={type:"added"},c2={type:"removed"},mo={type:"childadded",child:null},qu={type:"childremoved",child:null},pn=class n extends yr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:s2++}),this.uuid=Os(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new H,t=new dn,i=new Wt,r=new H(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new He},normalMatrix:{value:new lt}}),this.matrix=new He,this.matrixWorld=new He,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Na,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return po.setFromAxisAngle(e,t),this.quaternion.multiply(po),this}rotateOnWorldAxis(e,t){return po.setFromAxisAngle(e,t),this.quaternion.premultiply(po),this}rotateX(e){return this.rotateOnAxis(vp,e)}rotateY(e){return this.rotateOnAxis(yp,e)}rotateZ(e){return this.rotateOnAxis(_p,e)}translateOnAxis(e,t){return xp.copy(e).applyQuaternion(this.quaternion),this.position.add(xp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(vp,e)}translateY(e){return this.translateOnAxis(yp,e)}translateZ(e){return this.translateOnAxis(_p,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(pr.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Wc.copy(e):Wc.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),va.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?pr.lookAt(va,Wc,this.up):pr.lookAt(Wc,va,this.up),this.quaternion.setFromRotationMatrix(pr),r&&(pr.extractRotation(r.matrixWorld),po.setFromRotationMatrix(pr),this.quaternion.premultiply(po.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(bp),mo.child=e,this.dispatchEvent(mo),mo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(c2),qu.child=e,this.dispatchEvent(qu),qu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),pr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),pr.multiply(e.parent.matrixWorld)),e.applyMatrix4(pr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(bp),mo.child=e,this.dispatchEvent(mo),mo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(va,e,o2),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(va,a2,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let f=c[l];s(e.shapes,f)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(e.materials,this.material[c]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];r.animations.push(s(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),f=o(e.shapes),p=o(e.skeletons),h=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),p.length>0&&(i.skeletons=p),h.length>0&&(i.animations=h),g.length>0&&(i.nodes=g)}return i.object=r,i;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};pn.DEFAULT_UP=new H(0,1,0);pn.DEFAULT_MATRIX_AUTO_UPDATE=!0;pn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Bi=new H,mr=new H,Yu=new H,gr=new H,go=new H,xo=new H,Mp=new H,Zu=new H,$u=new H,Ku=new H,Ju=new ut,ju=new ut,Qu=new ut,Vr=class n{constructor(e=new H,t=new H,i=new H){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Bi.subVectors(e,t),r.cross(Bi);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Bi.subVectors(r,t),mr.subVectors(i,t),Yu.subVectors(e,t);let o=Bi.dot(Bi),a=Bi.dot(mr),c=Bi.dot(Yu),l=mr.dot(mr),u=mr.dot(Yu),f=o*l-a*a;if(f===0)return s.set(0,0,0),null;let p=1/f,h=(l*c-a*u)*p,g=(o*u-a*c)*p;return s.set(1-h-g,g,h)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,gr)===null?!1:gr.x>=0&&gr.y>=0&&gr.x+gr.y<=1}static getInterpolation(e,t,i,r,s,o,a,c){return this.getBarycoord(e,t,i,r,gr)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,gr.x),c.addScaledVector(o,gr.y),c.addScaledVector(a,gr.z),c)}static getInterpolatedAttribute(e,t,i,r,s,o){return Ju.setScalar(0),ju.setScalar(0),Qu.setScalar(0),Ju.fromBufferAttribute(e,t),ju.fromBufferAttribute(e,i),Qu.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Ju,s.x),o.addScaledVector(ju,s.y),o.addScaledVector(Qu,s.z),o}static isFrontFacing(e,t,i,r){return Bi.subVectors(i,t),mr.subVectors(e,t),Bi.cross(mr).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Bi.subVectors(this.c,this.b),mr.subVectors(this.a,this.b),Bi.cross(mr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,o,a;go.subVectors(r,i),xo.subVectors(s,i),Zu.subVectors(e,i);let c=go.dot(Zu),l=xo.dot(Zu);if(c<=0&&l<=0)return t.copy(i);$u.subVectors(e,r);let u=go.dot($u),f=xo.dot($u);if(u>=0&&f<=u)return t.copy(r);let p=c*f-u*l;if(p<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(i).addScaledVector(go,o);Ku.subVectors(e,s);let h=go.dot(Ku),g=xo.dot(Ku);if(g>=0&&h<=g)return t.copy(s);let x=h*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(i).addScaledVector(xo,a);let m=u*g-h*f;if(m<=0&&f-u>=0&&h-g>=0)return Mp.subVectors(s,r),a=(f-u)/(f-u+(h-g)),t.copy(r).addScaledVector(Mp,a);let d=1/(m+x+p);return o=x*d,a=p*d,t.copy(i).addScaledVector(go,o).addScaledVector(xo,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},E0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Hr={h:0,s:0,l:0},Xc={h:0,s:0,l:0};function ef(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Ue=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Lt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,xt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=xt.workingColorSpace){return this.r=e,this.g=t,this.b=i,xt.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=xt.workingColorSpace){if(e=Bf(e,1),t=ft(t,0,1),i=ft(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=ef(o,s,e+1/3),this.g=ef(o,s,e),this.b=ef(o,s,e-1/3)}return xt.colorSpaceToWorking(this,r),this}setStyle(e,t=Lt){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Lt){let i=E0[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=xr(e.r),this.g=xr(e.g),this.b=xr(e.b),this}copyLinearToSRGB(e){return this.r=Eo(e.r),this.g=Eo(e.g),this.b=Eo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Lt){return xt.workingToColorSpace(Ln.copy(this),e),Math.round(ft(Ln.r*255,0,255))*65536+Math.round(ft(Ln.g*255,0,255))*256+Math.round(ft(Ln.b*255,0,255))}getHexString(e=Lt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=xt.workingColorSpace){xt.workingToColorSpace(Ln.copy(this),t);let i=Ln.r,r=Ln.g,s=Ln.b,o=Math.max(i,r,s),a=Math.min(i,r,s),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let f=o-a;switch(l=u<=.5?f/(o+a):f/(2-o-a),o){case i:c=(r-s)/f+(r<s?6:0);break;case r:c=(s-i)/f+2;break;case s:c=(i-r)/f+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=xt.workingColorSpace){return xt.workingToColorSpace(Ln.copy(this),t),e.r=Ln.r,e.g=Ln.g,e.b=Ln.b,e}getStyle(e=Lt){xt.workingToColorSpace(Ln.copy(this),e);let t=Ln.r,i=Ln.g,r=Ln.b;return e!==Lt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Hr),this.setHSL(Hr.h+e,Hr.s+t,Hr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Hr),e.getHSL(Xc);let i=Ta(Hr.h,Xc.h,t),r=Ta(Hr.s,Xc.s,t),s=Ta(Hr.l,Xc.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ln=new Ue;Ue.NAMES=E0;var l2=0,_r=class extends yr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:l2++}),this.uuid=Os(),this.name="",this.type="Material",this.blending=bs,this.side=vr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ll,this.blendDst=hl,this.blendEquation=Wr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ue(0,0,0),this.blendAlpha=0,this.depthFunc=Ms,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=mf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_s,this.stencilZFail=_s,this.stencilZPass=_s,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==bs&&(i.blending=this.blending),this.side!==vr&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==ll&&(i.blendSrc=this.blendSrc),this.blendDst!==hl&&(i.blendDst=this.blendDst),this.blendEquation!==Wr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ms&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==mf&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==_s&&(i.stencilFail=this.stencilFail),this.stencilZFail!==_s&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==_s&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let o=[];for(let a in s){let c=s[a];delete c.metadata,o.push(c)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},tn=class extends _r{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dn,this.combine=ql,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var en=new H,qc=new Ee,h2=0,Je=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:h2++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=gf,this.updateRanges=[],this.gpuType=fi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)qc.fromBufferAttribute(this,t),qc.applyMatrix3(e),this.setXY(t,qc.x,qc.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)en.fromBufferAttribute(this,t),en.applyMatrix3(e),this.setXYZ(t,en.x,en.y,en.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)en.fromBufferAttribute(this,t),en.applyMatrix4(e),this.setXYZ(t,en.x,en.y,en.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)en.fromBufferAttribute(this,t),en.applyNormalMatrix(e),this.setXYZ(t,en.x,en.y,en.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)en.fromBufferAttribute(this,t),en.transformDirection(e),this.setXYZ(t,en.x,en.y,en.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Mo(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=kn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Mo(t,this.array)),t}setX(e,t){return this.normalized&&(t=kn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Mo(t,this.array)),t}setY(e,t){return this.normalized&&(t=kn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Mo(t,this.array)),t}setZ(e,t){return this.normalized&&(t=kn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Mo(t,this.array)),t}setW(e,t){return this.normalized&&(t=kn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=kn(t,this.array),i=kn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=kn(t,this.array),i=kn(i,this.array),r=kn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=kn(t,this.array),i=kn(i,this.array),r=kn(r,this.array),s=kn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==gf&&(e.usage=this.usage),e}};var Ba=class extends Je{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Oa=class extends Je{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Pe=class extends Je{constructor(e,t,i){super(new Float32Array(e),t,i)}},u2=0,_i=new He,tf=new pn,vo=new H,ui=new Kn,ya=new Kn,fn=new H,$e=class n extends yr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:u2++}),this.uuid=Os(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Of(e)?Oa:Ba)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new lt().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return _i.makeRotationFromQuaternion(e),this.applyMatrix4(_i),this}rotateX(e){return _i.makeRotationX(e),this.applyMatrix4(_i),this}rotateY(e){return _i.makeRotationY(e),this.applyMatrix4(_i),this}rotateZ(e){return _i.makeRotationZ(e),this.applyMatrix4(_i),this}translate(e,t,i){return _i.makeTranslation(e,t,i),this.applyMatrix4(_i),this}scale(e,t,i){return _i.makeScale(e,t,i),this.applyMatrix4(_i),this}lookAt(e){return tf.lookAt(e),tf.updateMatrix(),this.applyMatrix4(tf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(vo).negate(),this.translate(vo.x,vo.y,vo.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Pe(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Kn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];ui.setFromBufferAttribute(s),this.morphTargetsRelative?(fn.addVectors(this.boundingBox.min,ui.min),this.boundingBox.expandByPoint(fn),fn.addVectors(this.boundingBox.max,ui.max),this.boundingBox.expandByPoint(fn)):(this.boundingBox.expandByPoint(ui.min),this.boundingBox.expandByPoint(ui.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Jn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(e){let i=this.boundingSphere.center;if(ui.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];ya.setFromBufferAttribute(a),this.morphTargetsRelative?(fn.addVectors(ui.min,ya.min),ui.expandByPoint(fn),fn.addVectors(ui.max,ya.max),ui.expandByPoint(fn)):(ui.expandByPoint(ya.min),ui.expandByPoint(ya.max))}ui.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)fn.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(fn));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)fn.fromBufferAttribute(a,l),c&&(vo.fromBufferAttribute(e,l),fn.add(vo)),r=Math.max(r,i.distanceToSquared(fn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Je(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let S=0;S<i.count;S++)a[S]=new H,c[S]=new H;let l=new H,u=new H,f=new H,p=new Ee,h=new Ee,g=new Ee,x=new H,m=new H;function d(S,w,E){l.fromBufferAttribute(i,S),u.fromBufferAttribute(i,w),f.fromBufferAttribute(i,E),p.fromBufferAttribute(s,S),h.fromBufferAttribute(s,w),g.fromBufferAttribute(s,E),u.sub(l),f.sub(l),h.sub(p),g.sub(p);let T=1/(h.x*g.y-g.x*h.y);isFinite(T)&&(x.copy(u).multiplyScalar(g.y).addScaledVector(f,-h.y).multiplyScalar(T),m.copy(f).multiplyScalar(h.x).addScaledVector(u,-g.x).multiplyScalar(T),a[S].add(x),a[w].add(x),a[E].add(x),c[S].add(m),c[w].add(m),c[E].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let S=0,w=_.length;S<w;++S){let E=_[S],T=E.start,R=E.count;for(let C=T,P=T+R;C<P;C+=3)d(e.getX(C+0),e.getX(C+1),e.getX(C+2))}let y=new H,v=new H,b=new H,M=new H;function A(S){b.fromBufferAttribute(r,S),M.copy(b);let w=a[S];y.copy(w),y.sub(b.multiplyScalar(b.dot(w))).normalize(),v.crossVectors(M,w);let T=v.dot(c[S])<0?-1:1;o.setXYZW(S,y.x,y.y,y.z,T)}for(let S=0,w=_.length;S<w;++S){let E=_[S],T=E.start,R=E.count;for(let C=T,P=T+R;C<P;C+=3)A(e.getX(C+0)),A(e.getX(C+1)),A(e.getX(C+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Je(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let p=0,h=i.count;p<h;p++)i.setXYZ(p,0,0,0);let r=new H,s=new H,o=new H,a=new H,c=new H,l=new H,u=new H,f=new H;if(e)for(let p=0,h=e.count;p<h;p+=3){let g=e.getX(p+0),x=e.getX(p+1),m=e.getX(p+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,m),a.add(u),c.add(u),l.add(u),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let p=0,h=t.count;p<h;p+=3)r.fromBufferAttribute(t,p+0),s.fromBufferAttribute(t,p+1),o.fromBufferAttribute(t,p+2),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),i.setXYZ(p+0,u.x,u.y,u.z),i.setXYZ(p+1,u.x,u.y,u.z),i.setXYZ(p+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)fn.fromBufferAttribute(e,t),fn.normalize(),e.setXYZ(t,fn.x,fn.y,fn.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,f=a.normalized,p=new l.constructor(c.length*u),h=0,g=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?h=c[x]*a.data.stride+a.offset:h=c[x]*u;for(let d=0;d<u;d++)p[g++]=l[h++]}return new Je(p,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let a in r){let c=r[a],l=e(c,i);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let c=[],l=s[a];for(let u=0,f=l.length;u<f;u++){let p=l[u],h=e(p,i);c.push(h)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let r={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let f=0,p=l.length;f<p;f++){let h=l[f];u.push(h.toJSON(e.data))}u.length>0&&(r[c]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let l in r){let u=r[l];this.setAttribute(l,u.clone(t))}let s=e.morphAttributes;for(let l in s){let u=[],f=s[l];for(let p=0,h=f.length;p<h;p++)u.push(f[p].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ep=new He,gs=new ml,Yc=new Jn,wp=new H,Zc=new H,$c=new H,Kc=new H,nf=new H,Jc=new H,Sp=new H,jc=new H,ze=class extends pn{constructor(e=new $e,t=new tn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){Jc.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let u=a[c],f=s[c];u!==0&&(nf.fromBufferAttribute(f,e),o?Jc.addScaledVector(nf,u):Jc.addScaledVector(nf.sub(t),u))}t.add(Jc)}return t}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Yc.copy(i.boundingSphere),Yc.applyMatrix4(s),gs.copy(e.ray).recast(e.near),!(Yc.containsPoint(gs.origin)===!1&&(gs.intersectSphere(Yc,wp)===null||gs.origin.distanceToSquared(wp)>(e.far-e.near)**2))&&(Ep.copy(s).invert(),gs.copy(e.ray).applyMatrix4(Ep),!(i.boundingBox!==null&&gs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,gs)))}_computeIntersections(e,t,i){let r,s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,u=s.attributes.uv1,f=s.attributes.normal,p=s.groups,h=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=p.length;g<x;g++){let m=p[g],d=o[m.materialIndex],_=Math.max(m.start,h.start),y=Math.min(a.count,Math.min(m.start+m.count,h.start+h.count));for(let v=_,b=y;v<b;v+=3){let M=a.getX(v),A=a.getX(v+1),S=a.getX(v+2);r=Qc(this,d,e,i,l,u,f,M,A,S),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,h.start),x=Math.min(a.count,h.start+h.count);for(let m=g,d=x;m<d;m+=3){let _=a.getX(m),y=a.getX(m+1),v=a.getX(m+2);r=Qc(this,o,e,i,l,u,f,_,y,v),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=p.length;g<x;g++){let m=p[g],d=o[m.materialIndex],_=Math.max(m.start,h.start),y=Math.min(c.count,Math.min(m.start+m.count,h.start+h.count));for(let v=_,b=y;v<b;v+=3){let M=v,A=v+1,S=v+2;r=Qc(this,d,e,i,l,u,f,M,A,S),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,h.start),x=Math.min(c.count,h.start+h.count);for(let m=g,d=x;m<d;m+=3){let _=m,y=m+1,v=m+2;r=Qc(this,o,e,i,l,u,f,_,y,v),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};function f2(n,e,t,i,r,s,o,a){let c;if(e.side===_n?c=i.intersectTriangle(o,s,r,!0,a):c=i.intersectTriangle(r,s,o,e.side===vr,a),c===null)return null;jc.copy(a),jc.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(jc);return l<t.near||l>t.far?null:{distance:l,point:jc.clone(),object:n}}function Qc(n,e,t,i,r,s,o,a,c,l){n.getVertexPosition(a,Zc),n.getVertexPosition(c,$c),n.getVertexPosition(l,Kc);let u=f2(n,e,t,i,Zc,$c,Kc,Sp);if(u){let f=new H;Vr.getBarycoord(Sp,Zc,$c,Kc,f),r&&(u.uv=Vr.getInterpolatedAttribute(r,a,c,l,f,new Ee)),s&&(u.uv1=Vr.getInterpolatedAttribute(s,a,c,l,f,new Ee)),o&&(u.normal=Vr.getInterpolatedAttribute(o,a,c,l,f,new H),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let p={a,b:c,c:l,normal:new H,materialIndex:0};Vr.getNormal(Zc,$c,Kc,p.normal),u.face=p,u.barycoord=f}return u}var ct=class n extends $e{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let c=[],l=[],u=[],f=[],p=0,h=0;g("z","y","x",-1,-1,i,t,e,o,s,0),g("z","y","x",1,-1,i,t,-e,o,s,1),g("x","z","y",1,1,e,i,t,r,o,2),g("x","z","y",1,-1,e,i,-t,r,o,3),g("x","y","z",1,-1,e,t,i,r,s,4),g("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(c),this.setAttribute("position",new Pe(l,3)),this.setAttribute("normal",new Pe(u,3)),this.setAttribute("uv",new Pe(f,2));function g(x,m,d,_,y,v,b,M,A,S,w){let E=v/A,T=b/S,R=v/2,C=b/2,P=M/2,U=A+1,O=S+1,G=0,D=0,z=new H;for(let F=0;F<O;F++){let L=F*T-C;for(let V=0;V<U;V++){let W=V*E-R;z[x]=W*_,z[m]=L*y,z[d]=P,l.push(z.x,z.y,z.z),z[x]=0,z[m]=0,z[d]=M>0?1:-1,u.push(z.x,z.y,z.z),f.push(V/A),f.push(1-F/S),G+=1}}for(let F=0;F<S;F++)for(let L=0;L<A;L++){let V=p+L+U*F,W=p+L+U*(F+1),ie=p+(L+1)+U*(F+1),oe=p+(L+1)+U*F;c.push(V,W,oe),c.push(W,ie,oe),D+=6}a.addGroup(h,D,w),h+=D,p+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function ks(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function Un(n){let e={};for(let t=0;t<n.length;t++){let i=ks(n[t]);for(let r in i)e[r]=i[r]}return e}function d2(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function kf(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:xt.workingColorSpace}var Lh={clone:ks,merge:Un},p2=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,m2=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,_t=class extends _r{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=p2,this.fragmentShader=m2,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ks(e.uniforms),this.uniformsGroups=d2(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},ws=class extends pn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new He,this.projectionMatrix=new He,this.projectionMatrixInverse=new He,this.coordinateSystem=Mi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},zr=new H,Tp=new Ee,Ap=new Ee,Zt=class extends ws{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=So*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Sa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return So*2*Math.atan(Math.tan(Sa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){zr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(zr.x,zr.y).multiplyScalar(-e/zr.z),zr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(zr.x,zr.y).multiplyScalar(-e/zr.z)}getViewSize(e,t){return this.getViewBounds(e,Tp,Ap),t.subVectors(Ap,Tp)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Sa*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,t-=o.offsetY*i/l,r*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},yo=-90,_o=1,gl=class extends pn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Zt(yo,_o,e,t);r.layers=this.layers,this.add(r);let s=new Zt(yo,_o,e,t);s.layers=this.layers,this.add(s);let o=new Zt(yo,_o,e,t);o.layers=this.layers,this.add(o);let a=new Zt(yo,_o,e,t);a.layers=this.layers,this.add(a);let c=new Zt(yo,_o,e,t);c.layers=this.layers,this.add(c);let l=new Zt(yo,_o,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,c]=t;for(let l of t)this.remove(l);if(e===Mi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Pa)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,c,l,u]=this.children,f=e.getRenderTarget(),p=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,o),e.setRenderTarget(i,2,r),e.render(t,a),e.setRenderTarget(i,3,r),e.render(t,c),e.setRenderTarget(i,4,r),e.render(t,l),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,r),e.render(t,u),e.setRenderTarget(f,p,h),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},ka=class extends Hn{constructor(e=[],t=Us,i,r,s,o,a,c,l,u){super(e,t,i,r,s,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},xl=class extends sn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new ka(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new ct(5,5,5),s=new _t({name:"CubemapFromEquirect",uniforms:ks(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:_n,blending:Mr});s.uniforms.tEquirect.value=t;let o=new ze(r,s),a=t.minFilter;return t.minFilter===Dt&&(t.minFilter=St),new gl(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}},dt=class extends pn{constructor(){super(),this.isGroup=!0,this.type="Group"}},g2={type:"move"},Ro=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new dt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new dt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new dt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,i),d=this._getHandJoint(l,x);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let u=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],p=u.position.distanceTo(f.position),h=.02,g=.005;l.inputState.pinching&&p>h+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&p<=h-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(g2)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new dt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}};var Oi=class extends pn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new dn,this.environmentIntensity=1,this.environmentRotation=new dn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var $t=class extends Hn{constructor(e=null,t=1,i=1,r,s,o,a,c,l=jn,u=jn,f,p){super(null,o,a,c,l,u,r,s,f,p),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Xr=class extends Je{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},bo=new He,Rp=new He,el=[],Cp=new Kn,x2=new He,_a=new ze,ba=new Jn,br=class extends ze{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Xr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,x2)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Kn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,bo),Cp.copy(e.boundingBox).applyMatrix4(bo),this.boundingBox.union(Cp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Jn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,bo),ba.copy(e.boundingSphere).applyMatrix4(bo),this.boundingSphere.union(ba)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(_a.geometry=this.geometry,_a.material=this.material,_a.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ba.copy(this.boundingSphere),ba.applyMatrix4(i),e.ray.intersectsSphere(ba)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,bo),Rp.multiplyMatrices(i,bo),_a.matrixWorld=Rp,_a.raycast(e,el);for(let o=0,a=el.length;o<a;o++){let c=el[o];c.instanceId=s,c.object=this,t.push(c)}el.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Xr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new $t(new Float32Array(r*this.count),r,this.count,eh,fi));let s=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=r*e;s[c]=a,s.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},rf=new H,v2=new H,y2=new lt,bi=class{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=rf.subVectors(i,t).cross(v2.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(rf),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||y2.getNormalMatrix(e),r=this.coplanarPoint(rf).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},xs=new Jn,_2=new Ee(.5,.5),tl=new H,qr=class{constructor(e=new bi,t=new bi,i=new bi,r=new bi,s=new bi,o=new bi){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Mi,i=!1){let r=this.planes,s=e.elements,o=s[0],a=s[1],c=s[2],l=s[3],u=s[4],f=s[5],p=s[6],h=s[7],g=s[8],x=s[9],m=s[10],d=s[11],_=s[12],y=s[13],v=s[14],b=s[15];if(r[0].setComponents(l-o,h-u,d-g,b-_).normalize(),r[1].setComponents(l+o,h+u,d+g,b+_).normalize(),r[2].setComponents(l+a,h+f,d+x,b+y).normalize(),r[3].setComponents(l-a,h-f,d-x,b-y).normalize(),i)r[4].setComponents(c,p,m,v).normalize(),r[5].setComponents(l-c,h-p,d-m,b-v).normalize();else if(r[4].setComponents(l-c,h-p,d-m,b-v).normalize(),t===Mi)r[5].setComponents(l+c,h+p,d+m,b+v).normalize();else if(t===Pa)r[5].setComponents(c,p,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),xs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),xs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(xs)}intersectsSprite(e){xs.center.set(0,0,0);let t=_2.distanceTo(e.center);return xs.radius=.7071067811865476+t,xs.applyMatrix4(e.matrixWorld),this.intersectsSphere(xs)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(tl.x=r.normal.x>0?e.max.x:e.min.x,tl.y=r.normal.y>0?e.max.y:e.min.y,tl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(tl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ji=new He,ji=new qr,vl=class n{constructor(){this.coordinateSystem=Mi}intersectsObject(e,t){if(!t.isArrayCamera||t.cameras.length===0)return!1;for(let i=0;i<t.cameras.length;i++){let r=t.cameras[i];if(Ji.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),ji.setFromProjectionMatrix(Ji,r.coordinateSystem,r.reversedDepth),ji.intersectsObject(e))return!0}return!1}intersectsSprite(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let i=0;i<t.cameras.length;i++){let r=t.cameras[i];if(Ji.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),ji.setFromProjectionMatrix(Ji,r.coordinateSystem,r.reversedDepth),ji.intersectsSprite(e))return!0}return!1}intersectsSphere(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let i=0;i<t.cameras.length;i++){let r=t.cameras[i];if(Ji.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),ji.setFromProjectionMatrix(Ji,r.coordinateSystem,r.reversedDepth),ji.intersectsSphere(e))return!0}return!1}intersectsBox(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let i=0;i<t.cameras.length;i++){let r=t.cameras[i];if(Ji.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),ji.setFromProjectionMatrix(Ji,r.coordinateSystem,r.reversedDepth),ji.intersectsBox(e))return!0}return!1}containsPoint(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let i=0;i<t.cameras.length;i++){let r=t.cameras[i];if(Ji.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),ji.setFromProjectionMatrix(Ji,r.coordinateSystem,r.reversedDepth),ji.containsPoint(e))return!0}return!1}clone(){return new n}};function sf(n,e){return n-e}function b2(n,e){return n.z-e.z}function M2(n,e){return e.z-n.z}var xf=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,i,r){let s=this.pool,o=this.list;this.index>=s.length&&s.push({start:-1,count:-1,z:-1,index:-1});let a=s[this.index];o.push(a),this.index++,a.start=e,a.count=t,a.z=i,a.index=r}reset(){this.list.length=0,this.index=0}},$n=new He,E2=new Ue(1,1,1),Ip=new qr,w2=new vl,nl=new Kn,vs=new Jn,Ma=new H,Pp=new H,S2=new H,of=new xf,Dn=new ze,il=[];function T2(n,e,t=0){let i=e.itemSize;if(n.isInterleavedBufferAttribute||n.array.constructor!==e.array.constructor){let r=n.count;for(let s=0;s<r;s++)for(let o=0;o<i;o++)e.setComponent(s+t,o,n.getComponent(s,o))}else e.array.set(n.array,t*i);e.needsUpdate=!0}function ys(n,e){if(n.constructor!==e.constructor){let t=Math.min(n.length,e.length);for(let i=0;i<t;i++)e[i]=n[i]}else{let t=Math.min(n.length,e.length);e.set(new n.constructor(n.buffer,0,t))}}var Ha=class extends ze{constructor(e,t,i=t*2,r){super(new $e,r),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=e,this._maxVertexCount=t,this._maxIndexCount=i,this._multiDrawCounts=new Int32Array(e),this._multiDrawStarts=new Int32Array(e),this._multiDrawCount=0,this._multiDrawInstances=null,this._matricesTexture=null,this._indirectTexture=null,this._colorsTexture=null,this._initMatricesTexture(),this._initIndirectTexture()}get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}_initMatricesTexture(){let e=Math.sqrt(this._maxInstanceCount*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4),i=new $t(t,e,e,Qn,fi);this._matricesTexture=i}_initIndirectTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Uint32Array(e*e),i=new $t(t,e,e,nc,wr);this._indirectTexture=i}_initColorsTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Float32Array(e*e*4).fill(1),i=new $t(t,e,e,Qn,fi);i.colorSpace=xt.workingColorSpace,this._colorsTexture=i}_initializeGeometry(e){let t=this.geometry,i=this._maxVertexCount,r=this._maxIndexCount;if(this._geometryInitialized===!1){for(let s in e.attributes){let o=e.getAttribute(s),{array:a,itemSize:c,normalized:l}=o,u=new a.constructor(i*c),f=new Je(u,c,l);t.setAttribute(s,f)}if(e.getIndex()!==null){let s=i>65535?new Uint32Array(r):new Uint16Array(r);t.setIndex(new Je(s,1))}this._geometryInitialized=!0}}_validateGeometry(e){let t=this.geometry;if(!!e.getIndex()!=!!t.getIndex())throw new Error('THREE.BatchedMesh: All geometries must consistently have "index".');for(let i in t.attributes){if(!e.hasAttribute(i))throw new Error(`THREE.BatchedMesh: Added geometry missing "${i}". All geometries must have consistent attributes.`);let r=e.getAttribute(i),s=t.getAttribute(i);if(r.itemSize!==s.itemSize||r.normalized!==s.normalized)throw new Error("THREE.BatchedMesh: All attributes must have a consistent itemSize and normalized value.")}}validateInstanceId(e){let t=this._instanceInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid instanceId ${e}. Instance is either out of range or has been deleted.`)}validateGeometryId(e){let t=this._geometryInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid geometryId ${e}. Geometry is either out of range or has been deleted.`)}setCustomSort(e){return this.customSort=e,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Kn);let e=this.boundingBox,t=this._instanceInfo;e.makeEmpty();for(let i=0,r=t.length;i<r;i++){if(t[i].active===!1)continue;let s=t[i].geometryIndex;this.getMatrixAt(i,$n),this.getBoundingBoxAt(s,nl).applyMatrix4($n),e.union(nl)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Jn);let e=this.boundingSphere,t=this._instanceInfo;e.makeEmpty();for(let i=0,r=t.length;i<r;i++){if(t[i].active===!1)continue;let s=t[i].geometryIndex;this.getMatrixAt(i,$n),this.getBoundingSphereAt(s,vs).applyMatrix4($n),e.union(vs)}}addInstance(e){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("THREE.BatchedMesh: Maximum item count reached.");let i={visible:!0,active:!0,geometryIndex:e},r=null;this._availableInstanceIds.length>0?(this._availableInstanceIds.sort(sf),r=this._availableInstanceIds.shift(),this._instanceInfo[r]=i):(r=this._instanceInfo.length,this._instanceInfo.push(i));let s=this._matricesTexture;$n.identity().toArray(s.image.data,r*16),s.needsUpdate=!0;let o=this._colorsTexture;return o&&(E2.toArray(o.image.data,r*4),o.needsUpdate=!0),this._visibilityChanged=!0,r}addGeometry(e,t=-1,i=-1){this._initializeGeometry(e),this._validateGeometry(e);let r={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},s=this._geometryInfo;r.vertexStart=this._nextVertexStart,r.reservedVertexCount=t===-1?e.getAttribute("position").count:t;let o=e.getIndex();if(o!==null&&(r.indexStart=this._nextIndexStart,r.reservedIndexCount=i===-1?o.count:i),r.indexStart!==-1&&r.indexStart+r.reservedIndexCount>this._maxIndexCount||r.vertexStart+r.reservedVertexCount>this._maxVertexCount)throw new Error("THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.");let c;return this._availableGeometryIds.length>0?(this._availableGeometryIds.sort(sf),c=this._availableGeometryIds.shift(),s[c]=r):(c=this._geometryCount,this._geometryCount++,s.push(r)),this.setGeometryAt(c,e),this._nextIndexStart=r.indexStart+r.reservedIndexCount,this._nextVertexStart=r.vertexStart+r.reservedVertexCount,c}setGeometryAt(e,t){if(e>=this._geometryCount)throw new Error("THREE.BatchedMesh: Maximum geometry count reached.");this._validateGeometry(t);let i=this.geometry,r=i.getIndex()!==null,s=i.getIndex(),o=t.getIndex(),a=this._geometryInfo[e];if(r&&o.count>a.reservedIndexCount||t.attributes.position.count>a.reservedVertexCount)throw new Error("THREE.BatchedMesh: Reserved space not large enough for provided geometry.");let c=a.vertexStart,l=a.reservedVertexCount;a.vertexCount=t.getAttribute("position").count;for(let u in i.attributes){let f=t.getAttribute(u),p=i.getAttribute(u);T2(f,p,c);let h=f.itemSize;for(let g=f.count,x=l;g<x;g++){let m=c+g;for(let d=0;d<h;d++)p.setComponent(m,d,0)}p.needsUpdate=!0,p.addUpdateRange(c*h,l*h)}if(r){let u=a.indexStart,f=a.reservedIndexCount;a.indexCount=t.getIndex().count;for(let p=0;p<o.count;p++)s.setX(u+p,c+o.getX(p));for(let p=o.count,h=f;p<h;p++)s.setX(u+p,c);s.needsUpdate=!0,s.addUpdateRange(u,a.reservedIndexCount)}return a.start=r?a.indexStart:a.vertexStart,a.count=r?a.indexCount:a.vertexCount,a.boundingBox=null,t.boundingBox!==null&&(a.boundingBox=t.boundingBox.clone()),a.boundingSphere=null,t.boundingSphere!==null&&(a.boundingSphere=t.boundingSphere.clone()),this._visibilityChanged=!0,e}deleteGeometry(e){let t=this._geometryInfo;if(e>=t.length||t[e].active===!1)return this;let i=this._instanceInfo;for(let r=0,s=i.length;r<s;r++)i[r].active&&i[r].geometryIndex===e&&this.deleteInstance(r);return t[e].active=!1,this._availableGeometryIds.push(e),this._visibilityChanged=!0,this}deleteInstance(e){return this.validateInstanceId(e),this._instanceInfo[e].active=!1,this._availableInstanceIds.push(e),this._visibilityChanged=!0,this}optimize(){let e=0,t=0,i=this._geometryInfo,r=i.map((o,a)=>a).sort((o,a)=>i[o].vertexStart-i[a].vertexStart),s=this.geometry;for(let o=0,a=i.length;o<a;o++){let c=r[o],l=i[c];if(l.active!==!1){if(s.index!==null){if(l.indexStart!==t){let{indexStart:u,vertexStart:f,reservedIndexCount:p}=l,h=s.index,g=h.array,x=e-f;for(let m=u;m<u+p;m++)g[m]=g[m]+x;h.array.copyWithin(t,u,u+p),h.addUpdateRange(t,p),l.indexStart=t}t+=l.reservedIndexCount}if(l.vertexStart!==e){let{vertexStart:u,reservedVertexCount:f}=l,p=s.attributes;for(let h in p){let g=p[h],{array:x,itemSize:m}=g;x.copyWithin(e*m,u*m,(u+f)*m),g.addUpdateRange(e*m,f*m)}l.vertexStart=e}e+=l.reservedVertexCount,l.start=s.index?l.indexStart:l.vertexStart,this._nextIndexStart=s.index?l.indexStart+l.reservedIndexCount:0,this._nextVertexStart=l.vertexStart+l.reservedVertexCount}}return this}getBoundingBoxAt(e,t){if(e>=this._geometryCount)return null;let i=this.geometry,r=this._geometryInfo[e];if(r.boundingBox===null){let s=new Kn,o=i.index,a=i.attributes.position;for(let c=r.start,l=r.start+r.count;c<l;c++){let u=c;o&&(u=o.getX(u)),s.expandByPoint(Ma.fromBufferAttribute(a,u))}r.boundingBox=s}return t.copy(r.boundingBox),t}getBoundingSphereAt(e,t){if(e>=this._geometryCount)return null;let i=this.geometry,r=this._geometryInfo[e];if(r.boundingSphere===null){let s=new Jn;this.getBoundingBoxAt(e,nl),nl.getCenter(s.center);let o=i.index,a=i.attributes.position,c=0;for(let l=r.start,u=r.start+r.count;l<u;l++){let f=l;o&&(f=o.getX(f)),Ma.fromBufferAttribute(a,f),c=Math.max(c,s.center.distanceToSquared(Ma))}s.radius=Math.sqrt(c),r.boundingSphere=s}return t.copy(r.boundingSphere),t}setMatrixAt(e,t){this.validateInstanceId(e);let i=this._matricesTexture,r=this._matricesTexture.image.data;return t.toArray(r,e*16),i.needsUpdate=!0,this}getMatrixAt(e,t){return this.validateInstanceId(e),t.fromArray(this._matricesTexture.image.data,e*16)}setColorAt(e,t){return this.validateInstanceId(e),this._colorsTexture===null&&this._initColorsTexture(),t.toArray(this._colorsTexture.image.data,e*4),this._colorsTexture.needsUpdate=!0,this}getColorAt(e,t){return this.validateInstanceId(e),t.fromArray(this._colorsTexture.image.data,e*4)}setVisibleAt(e,t){return this.validateInstanceId(e),this._instanceInfo[e].visible===t?this:(this._instanceInfo[e].visible=t,this._visibilityChanged=!0,this)}getVisibleAt(e){return this.validateInstanceId(e),this._instanceInfo[e].visible}setGeometryIdAt(e,t){return this.validateInstanceId(e),this.validateGeometryId(t),this._instanceInfo[e].geometryIndex=t,this}getGeometryIdAt(e){return this.validateInstanceId(e),this._instanceInfo[e].geometryIndex}getGeometryRangeAt(e,t={}){this.validateGeometryId(e);let i=this._geometryInfo[e];return t.vertexStart=i.vertexStart,t.vertexCount=i.vertexCount,t.reservedVertexCount=i.reservedVertexCount,t.indexStart=i.indexStart,t.indexCount=i.indexCount,t.reservedIndexCount=i.reservedIndexCount,t.start=i.start,t.count=i.count,t}setInstanceCount(e){let t=this._availableInstanceIds,i=this._instanceInfo;for(t.sort(sf);t[t.length-1]===i.length-1;)i.pop(),t.pop();if(e<i.length)throw new Error(`BatchedMesh: Instance ids outside the range ${e} are being used. Cannot shrink instance count.`);let r=new Int32Array(e),s=new Int32Array(e);ys(this._multiDrawCounts,r),ys(this._multiDrawStarts,s),this._multiDrawCounts=r,this._multiDrawStarts=s,this._maxInstanceCount=e;let o=this._indirectTexture,a=this._matricesTexture,c=this._colorsTexture;o.dispose(),this._initIndirectTexture(),ys(o.image.data,this._indirectTexture.image.data),a.dispose(),this._initMatricesTexture(),ys(a.image.data,this._matricesTexture.image.data),c&&(c.dispose(),this._initColorsTexture(),ys(c.image.data,this._colorsTexture.image.data))}setGeometrySize(e,t){let i=[...this._geometryInfo].filter(a=>a.active);if(Math.max(...i.map(a=>a.vertexStart+a.reservedVertexCount))>e)throw new Error(`BatchedMesh: Geometry vertex values are being used outside the range ${t}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...i.map(c=>c.indexStart+c.reservedIndexCount))>t)throw new Error(`BatchedMesh: Geometry index values are being used outside the range ${t}. Cannot shrink further.`);let s=this.geometry;s.dispose(),this._maxVertexCount=e,this._maxIndexCount=t,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new $e,this._initializeGeometry(s));let o=this.geometry;s.index&&ys(s.index.array,o.index.array);for(let a in s.attributes)ys(s.attributes[a].array,o.attributes[a].array)}raycast(e,t){let i=this._instanceInfo,r=this._geometryInfo,s=this.matrixWorld,o=this.geometry;Dn.material=this.material,Dn.geometry.index=o.index,Dn.geometry.attributes=o.attributes,Dn.geometry.boundingBox===null&&(Dn.geometry.boundingBox=new Kn),Dn.geometry.boundingSphere===null&&(Dn.geometry.boundingSphere=new Jn);for(let a=0,c=i.length;a<c;a++){if(!i[a].visible||!i[a].active)continue;let l=i[a].geometryIndex,u=r[l];Dn.geometry.setDrawRange(u.start,u.count),this.getMatrixAt(a,Dn.matrixWorld).premultiply(s),this.getBoundingBoxAt(l,Dn.geometry.boundingBox),this.getBoundingSphereAt(l,Dn.geometry.boundingSphere),Dn.raycast(e,il);for(let f=0,p=il.length;f<p;f++){let h=il[f];h.object=this,h.batchId=a,t.push(h)}il.length=0}Dn.material=null,Dn.geometry.index=null,Dn.geometry.attributes={},Dn.geometry.setDrawRange(0,1/0)}copy(e){return super.copy(e),this.geometry=e.geometry.clone(),this.perObjectFrustumCulled=e.perObjectFrustumCulled,this.sortObjects=e.sortObjects,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this._geometryInfo=e._geometryInfo.map(t=>({...t,boundingBox:t.boundingBox!==null?t.boundingBox.clone():null,boundingSphere:t.boundingSphere!==null?t.boundingSphere.clone():null})),this._instanceInfo=e._instanceInfo.map(t=>({...t})),this._availableInstanceIds=e._availableInstanceIds.slice(),this._availableGeometryIds=e._availableGeometryIds.slice(),this._nextIndexStart=e._nextIndexStart,this._nextVertexStart=e._nextVertexStart,this._geometryCount=e._geometryCount,this._maxInstanceCount=e._maxInstanceCount,this._maxVertexCount=e._maxVertexCount,this._maxIndexCount=e._maxIndexCount,this._geometryInitialized=e._geometryInitialized,this._multiDrawCounts=e._multiDrawCounts.slice(),this._multiDrawStarts=e._multiDrawStarts.slice(),this._indirectTexture=e._indirectTexture.clone(),this._indirectTexture.image.data=this._indirectTexture.image.data.slice(),this._matricesTexture=e._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),this._colorsTexture!==null&&(this._colorsTexture=e._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()),this}dispose(){this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null)}onBeforeRender(e,t,i,r,s){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let o=r.getIndex(),a=o===null?1:o.array.BYTES_PER_ELEMENT,c=this._instanceInfo,l=this._multiDrawStarts,u=this._multiDrawCounts,f=this._geometryInfo,p=this.perObjectFrustumCulled,h=this._indirectTexture,g=h.image.data,x=i.isArrayCamera?w2:Ip;p&&!i.isArrayCamera&&($n.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse).multiply(this.matrixWorld),Ip.setFromProjectionMatrix($n,i.coordinateSystem,i.reversedDepth));let m=0;if(this.sortObjects){$n.copy(this.matrixWorld).invert(),Ma.setFromMatrixPosition(i.matrixWorld).applyMatrix4($n),Pp.set(0,0,-1).transformDirection(i.matrixWorld).transformDirection($n);for(let y=0,v=c.length;y<v;y++)if(c[y].visible&&c[y].active){let b=c[y].geometryIndex;this.getMatrixAt(y,$n),this.getBoundingSphereAt(b,vs).applyMatrix4($n);let M=!1;if(p&&(M=!x.intersectsSphere(vs,i)),!M){let A=f[b],S=S2.subVectors(vs.center,Ma).dot(Pp);of.push(A.start,A.count,S,y)}}let d=of.list,_=this.customSort;_===null?d.sort(s.transparent?M2:b2):_.call(this,d,i);for(let y=0,v=d.length;y<v;y++){let b=d[y];l[m]=b.start*a,u[m]=b.count,g[m]=b.index,m++}of.reset()}else for(let d=0,_=c.length;d<_;d++)if(c[d].visible&&c[d].active){let y=c[d].geometryIndex,v=!1;if(p&&(this.getMatrixAt(d,$n),this.getBoundingSphereAt(y,vs).applyMatrix4($n),v=!x.intersectsSphere(vs,i)),!v){let b=f[y];l[m]=b.start*a,u[m]=b.count,g[m]=d,m++}}h.needsUpdate=!0,this._multiDrawCount=m,this._visibilityChanged=!1}onBeforeShadow(e,t,i,r,s,o){this.onBeforeRender(e,null,r,s,o)}};var di=class extends Hn{constructor(e,t,i,r,s,o,a,c,l){super(e,t,i,r,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},za=class extends Hn{constructor(e,t,i=wr,r,s,o,a=jn,c=jn,l,u=wo,f=1){if(u!==wo&&u!==Uo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:e,height:t,depth:f};super(p,r,s,o,a,c,u,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ao(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Va=class extends Hn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ss=class n extends $e{constructor(e=1,t=1,i=4,r=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:r,heightSegments:s},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),r=Math.max(3,Math.floor(r)),s=Math.max(1,Math.floor(s));let o=[],a=[],c=[],l=[],u=t/2,f=Math.PI/2*e,p=t,h=2*f+p,g=i*2+s,x=r+1,m=new H,d=new H;for(let _=0;_<=g;_++){let y=0,v=0,b=0,M=0;if(_<=i){let w=_/i,E=w*Math.PI/2;v=-u-e*Math.cos(E),b=e*Math.sin(E),M=-e*Math.cos(E),y=w*f}else if(_<=i+s){let w=(_-i)/s;v=-u+w*t,b=e,M=0,y=f+w*p}else{let w=(_-i-s)/i,E=w*Math.PI/2;v=u+e*Math.sin(E),b=e*Math.cos(E),M=e*Math.sin(E),y=f+p+w*f}let A=Math.max(0,Math.min(1,y/h)),S=0;_===0?S=.5/r:_===g&&(S=-.5/r);for(let w=0;w<=r;w++){let E=w/r,T=E*Math.PI*2,R=Math.sin(T),C=Math.cos(T);d.x=-b*C,d.y=v,d.z=b*R,a.push(d.x,d.y,d.z),m.set(-b*C,M,b*R),m.normalize(),c.push(m.x,m.y,m.z),l.push(E+S,A)}if(_>0){let w=(_-1)*x;for(let E=0;E<r;E++){let T=w+E,R=w+E+1,C=_*x+E,P=_*x+E+1;o.push(T,R,C),o.push(R,P,C)}}}this.setIndex(o),this.setAttribute("position",new Pe(a,3)),this.setAttribute("normal",new Pe(c,3)),this.setAttribute("uv",new Pe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},ki=class n extends $e{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);let s=[],o=[],a=[],c=[],l=new H,u=new Ee;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let f=0,p=3;f<=t;f++,p+=3){let h=i+f/t*r;l.x=e*Math.cos(h),l.y=e*Math.sin(h),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[p]/e+1)/2,u.y=(o[p+1]/e+1)/2,c.push(u.x,u.y)}for(let f=1;f<=t;f++)s.push(f,f+1,0);this.setIndex(s),this.setAttribute("position",new Pe(o,3)),this.setAttribute("normal",new Pe(a,3)),this.setAttribute("uv",new Pe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Et=class n extends $e{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};let l=this;r=Math.floor(r),s=Math.floor(s);let u=[],f=[],p=[],h=[],g=0,x=[],m=i/2,d=0;_(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new Pe(f,3)),this.setAttribute("normal",new Pe(p,3)),this.setAttribute("uv",new Pe(h,2));function _(){let v=new H,b=new H,M=0,A=(t-e)/i;for(let S=0;S<=s;S++){let w=[],E=S/s,T=E*(t-e)+e;for(let R=0;R<=r;R++){let C=R/r,P=C*c+a,U=Math.sin(P),O=Math.cos(P);b.x=T*U,b.y=-E*i+m,b.z=T*O,f.push(b.x,b.y,b.z),v.set(U,A,O).normalize(),p.push(v.x,v.y,v.z),h.push(C,1-E),w.push(g++)}x.push(w)}for(let S=0;S<r;S++)for(let w=0;w<s;w++){let E=x[w][S],T=x[w+1][S],R=x[w+1][S+1],C=x[w][S+1];(e>0||w!==0)&&(u.push(E,T,C),M+=3),(t>0||w!==s-1)&&(u.push(T,R,C),M+=3)}l.addGroup(d,M,0),d+=M}function y(v){let b=g,M=new Ee,A=new H,S=0,w=v===!0?e:t,E=v===!0?1:-1;for(let R=1;R<=r;R++)f.push(0,m*E,0),p.push(0,E,0),h.push(.5,.5),g++;let T=g;for(let R=0;R<=r;R++){let P=R/r*c+a,U=Math.cos(P),O=Math.sin(P);A.x=w*O,A.y=m*E,A.z=w*U,f.push(A.x,A.y,A.z),p.push(0,E,0),M.x=U*.5+.5,M.y=O*.5*E+.5,h.push(M.x,M.y),g++}for(let R=0;R<r;R++){let C=b+R,P=T+R;v===!0?u.push(P,P+1,C):u.push(P+1,P,C),S+=3}l.addGroup(d,S,v===!0?1:2),d+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var yl=class n extends $e{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};let s=[],o=[];a(r),l(i),u(),this.setAttribute("position",new Pe(s,3)),this.setAttribute("normal",new Pe(s.slice(),3)),this.setAttribute("uv",new Pe(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let y=new H,v=new H,b=new H;for(let M=0;M<t.length;M+=3)h(t[M+0],y),h(t[M+1],v),h(t[M+2],b),c(y,v,b,_)}function c(_,y,v,b){let M=b+1,A=[];for(let S=0;S<=M;S++){A[S]=[];let w=_.clone().lerp(v,S/M),E=y.clone().lerp(v,S/M),T=M-S;for(let R=0;R<=T;R++)R===0&&S===M?A[S][R]=w:A[S][R]=w.clone().lerp(E,R/T)}for(let S=0;S<M;S++)for(let w=0;w<2*(M-S)-1;w++){let E=Math.floor(w/2);w%2===0?(p(A[S][E+1]),p(A[S+1][E]),p(A[S][E])):(p(A[S][E+1]),p(A[S+1][E+1]),p(A[S+1][E]))}}function l(_){let y=new H;for(let v=0;v<s.length;v+=3)y.x=s[v+0],y.y=s[v+1],y.z=s[v+2],y.normalize().multiplyScalar(_),s[v+0]=y.x,s[v+1]=y.y,s[v+2]=y.z}function u(){let _=new H;for(let y=0;y<s.length;y+=3){_.x=s[y+0],_.y=s[y+1],_.z=s[y+2];let v=m(_)/2/Math.PI+.5,b=d(_)/Math.PI+.5;o.push(v,1-b)}g(),f()}function f(){for(let _=0;_<o.length;_+=6){let y=o[_+0],v=o[_+2],b=o[_+4],M=Math.max(y,v,b),A=Math.min(y,v,b);M>.9&&A<.1&&(y<.2&&(o[_+0]+=1),v<.2&&(o[_+2]+=1),b<.2&&(o[_+4]+=1))}}function p(_){s.push(_.x,_.y,_.z)}function h(_,y){let v=_*3;y.x=e[v+0],y.y=e[v+1],y.z=e[v+2]}function g(){let _=new H,y=new H,v=new H,b=new H,M=new Ee,A=new Ee,S=new Ee;for(let w=0,E=0;w<s.length;w+=9,E+=6){_.set(s[w+0],s[w+1],s[w+2]),y.set(s[w+3],s[w+4],s[w+5]),v.set(s[w+6],s[w+7],s[w+8]),M.set(o[E+0],o[E+1]),A.set(o[E+2],o[E+3]),S.set(o[E+4],o[E+5]),b.copy(_).add(y).add(v).divideScalar(3);let T=m(b);x(M,E+0,_,T),x(A,E+2,y,T),x(S,E+4,v,T)}}function x(_,y,v,b){b<0&&_.x===1&&(o[y]=_.x-1),v.x===0&&v.z===0&&(o[y]=b/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function d(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}};var zn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),r=0,s=i.length,o;t?o=t:o=e*i[s-1];let a=0,c=s-1,l;for(;a<=c;)if(r=Math.floor(a+(c-a)/2),l=i[r]-o,l<0)a=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,i[r]===o)return r/(s-1);let u=i[r],p=i[r+1]-u,h=(o-u)/p;return(r+h)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),c=t||(o.isVector2?new Ee:new H);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new H,r=[],s=[],o=[],a=new H,c=new He;for(let h=0;h<=e;h++){let g=h/e;r[h]=this.getTangentAt(g,new H)}s[0]=new H,o[0]=new H;let l=Number.MAX_VALUE,u=Math.abs(r[0].x),f=Math.abs(r[0].y),p=Math.abs(r[0].z);u<=l&&(l=u,i.set(1,0,0)),f<=l&&(l=f,i.set(0,1,0)),p<=l&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let h=1;h<=e;h++){if(s[h]=s[h-1].clone(),o[h]=o[h-1].clone(),a.crossVectors(r[h-1],r[h]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(ft(r[h-1].dot(r[h]),-1,1));s[h].applyMatrix4(c.makeRotationAxis(a,g))}o[h].crossVectors(r[h],s[h])}if(t===!0){let h=Math.acos(ft(s[0].dot(s[e]),-1,1));h/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(h=-h);for(let g=1;g<=e;g++)s[g].applyMatrix4(c.makeRotationAxis(r[g],h*g)),o[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Co=class extends zn{constructor(e=0,t=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new Ee){let i=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+e*s,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),p=c-this.aX,h=l-this.aY;c=p*u-h*f+this.aX,l=p*f+h*u+this.aY}return i.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Io=class extends Co{constructor(e,t,i,r,s,o){super(e,t,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Hf(){let n=0,e=0,t=0,i=0;function r(s,o,a,c){n=s,e=a,t=-3*s+3*o-2*a-c,i=2*s-2*o+a+c}return{initCatmullRom:function(s,o,a,c,l){r(o,a,l*(a-s),l*(c-o))},initNonuniformCatmullRom:function(s,o,a,c,l,u,f){let p=(o-s)/l-(a-s)/(l+u)+(a-o)/u,h=(a-o)/u-(c-o)/(u+f)+(c-a)/f;p*=u,h*=u,r(o,a,p,h)},calc:function(s){let o=s*s,a=o*s;return n+e*s+t*o+i*a}}}var rl=new H,af=new Hf,cf=new Hf,lf=new Hf,ei=class extends zn{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new H){let i=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let l,u;this.closed||a>0?l=r[(a-1)%s]:(rl.subVectors(r[0],r[1]).add(r[0]),l=rl);let f=r[a%s],p=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:(rl.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=rl),this.curveType==="centripetal"||this.curveType==="chordal"){let h=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(f),h),x=Math.pow(f.distanceToSquared(p),h),m=Math.pow(p.distanceToSquared(u),h);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),af.initNonuniformCatmullRom(l.x,f.x,p.x,u.x,g,x,m),cf.initNonuniformCatmullRom(l.y,f.y,p.y,u.y,g,x,m),lf.initNonuniformCatmullRom(l.z,f.z,p.z,u.z,g,x,m)}else this.curveType==="catmullrom"&&(af.initCatmullRom(l.x,f.x,p.x,u.x,this.tension),cf.initCatmullRom(l.y,f.y,p.y,u.y,this.tension),lf.initCatmullRom(l.z,f.z,p.z,u.z,this.tension));return i.set(af.calc(c),cf.calc(c),lf.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new H().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Lp(n,e,t,i,r){let s=(i-e)*.5,o=(r-t)*.5,a=n*n,c=n*a;return(2*t-2*i+s+o)*c+(-3*t+3*i-2*s-o)*a+s*n+t}function A2(n,e){let t=1-n;return t*t*e}function R2(n,e){return 2*(1-n)*n*e}function C2(n,e){return n*n*e}function Aa(n,e,t,i){return A2(n,e)+R2(n,t)+C2(n,i)}function I2(n,e){let t=1-n;return t*t*t*e}function P2(n,e){let t=1-n;return 3*t*t*n*e}function L2(n,e){return 3*(1-n)*n*n*e}function D2(n,e){return n*n*n*e}function Ra(n,e,t,i,r){return I2(n,e)+P2(n,t)+L2(n,i)+D2(n,r)}var Ga=class extends zn{constructor(e=new Ee,t=new Ee,i=new Ee,r=new Ee){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new Ee){let i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Ra(e,r.x,s.x,o.x,a.x),Ra(e,r.y,s.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},_l=class extends zn{constructor(e=new H,t=new H,i=new H,r=new H){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new H){let i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Ra(e,r.x,s.x,o.x,a.x),Ra(e,r.y,s.y,o.y,a.y),Ra(e,r.z,s.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Wa=class extends zn{constructor(e=new Ee,t=new Ee){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ee){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ee){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},bl=class extends zn{constructor(e=new H,t=new H){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new H){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new H){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Xa=class extends zn{constructor(e=new Ee,t=new Ee,i=new Ee){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Ee){let i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(Aa(e,r.x,s.x,o.x),Aa(e,r.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},qa=class extends zn{constructor(e=new H,t=new H,i=new H){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new H){let i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(Aa(e,r.x,s.x,o.x),Aa(e,r.y,s.y,o.y),Aa(e,r.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ts=class extends zn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ee){let i=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,c=r[o===0?o:o-1],l=r[o],u=r[o>r.length-2?r.length-1:o+1],f=r[o>r.length-3?r.length-1:o+2];return i.set(Lp(a,c.x,l.x,u.x,f.x),Lp(a,c.y,l.y,u.y,f.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new Ee().fromArray(r))}return this}},Ml=Object.freeze({__proto__:null,ArcCurve:Io,CatmullRomCurve3:ei,CubicBezierCurve:Ga,CubicBezierCurve3:_l,EllipseCurve:Co,LineCurve:Wa,LineCurve3:bl,QuadraticBezierCurve:Xa,QuadraticBezierCurve3:qa,SplineCurve:Ts}),El=class extends zn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ml[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=i){let o=r[s]-i,a=this.curves[s],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let r=0,s=this.curves;r<s.length;r++){let o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let u=c[l];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(new Ml[r.type]().fromJSON(r))}return this}},Fn=class extends El{constructor(e){super(),this.type="Path",this.currentPoint=new Ee,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Wa(this.currentPoint.clone(),new Ee(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){let s=new Xa(this.currentPoint.clone(),new Ee(e,t),new Ee(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,s,o){let a=new Ga(this.currentPoint.clone(),new Ee(e,t),new Ee(i,r),new Ee(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Ts(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,s,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,i,r,s,o),this}absarc(e,t,i,r,s,o){return this.absellipse(e,t,i,i,r,s,o),this}ellipse(e,t,i,r,s,o,a,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,i,r,s,o,a,c),this}absellipse(e,t,i,r,s,o,a,c){let l=new Co(e,t,i,r,s,o,a,c);if(this.curves.length>0){let f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},vt=class extends Fn{constructor(e){super(e),this.uuid=Os(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(new Fn().fromJSON(r))}return this}};function F2(n,e,t=2){let i=e&&e.length,r=i?e[0]*t:n.length,s=w0(n,0,r,t,!0),o=[];if(!s||s.next===s.prev)return o;let a,c,l;if(i&&(s=k2(n,e,s,t)),n.length>80*t){a=1/0,c=1/0;let u=-1/0,f=-1/0;for(let p=t;p<r;p+=t){let h=n[p],g=n[p+1];h<a&&(a=h),g<c&&(c=g),h>u&&(u=h),g>f&&(f=g)}l=Math.max(u-a,f-c),l=l!==0?32767/l:0}return Ya(s,o,t,a,c,l,0),o}function w0(n,e,t,i,r){let s;if(r===K2(n,e,t,i)>0)for(let o=e;o<t;o+=i)s=Dp(o/i|0,n[o],n[o+1],s);else for(let o=t-i;o>=e;o-=i)s=Dp(o/i|0,n[o],n[o+1],s);return s&&Po(s,s.next)&&($a(s),s=s.next),s}function As(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Po(t,t.next)||Gt(t.prev,t,t.next)===0)){if($a(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Ya(n,e,t,i,r,s,o){if(!n)return;!o&&s&&W2(n,i,r,s);let a=n;for(;n.prev!==n.next;){let c=n.prev,l=n.next;if(s?N2(n,i,r,s):U2(n)){e.push(c.i,n.i,l.i),$a(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=B2(As(n),e),Ya(n,e,t,i,r,s,2)):o===2&&O2(n,e,t,i,r,s):Ya(As(n),e,t,i,r,s,1);break}}}function U2(n){let e=n.prev,t=n,i=n.next;if(Gt(e,t,i)>=0)return!1;let r=e.x,s=t.x,o=i.x,a=e.y,c=t.y,l=i.y,u=Math.min(r,s,o),f=Math.min(a,c,l),p=Math.max(r,s,o),h=Math.max(a,c,l),g=i.next;for(;g!==e;){if(g.x>=u&&g.x<=p&&g.y>=f&&g.y<=h&&wa(r,a,s,c,o,l,g.x,g.y)&&Gt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function N2(n,e,t,i){let r=n.prev,s=n,o=n.next;if(Gt(r,s,o)>=0)return!1;let a=r.x,c=s.x,l=o.x,u=r.y,f=s.y,p=o.y,h=Math.min(a,c,l),g=Math.min(u,f,p),x=Math.max(a,c,l),m=Math.max(u,f,p),d=vf(h,g,e,t,i),_=vf(x,m,e,t,i),y=n.prevZ,v=n.nextZ;for(;y&&y.z>=d&&v&&v.z<=_;){if(y.x>=h&&y.x<=x&&y.y>=g&&y.y<=m&&y!==r&&y!==o&&wa(a,u,c,f,l,p,y.x,y.y)&&Gt(y.prev,y,y.next)>=0||(y=y.prevZ,v.x>=h&&v.x<=x&&v.y>=g&&v.y<=m&&v!==r&&v!==o&&wa(a,u,c,f,l,p,v.x,v.y)&&Gt(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;y&&y.z>=d;){if(y.x>=h&&y.x<=x&&y.y>=g&&y.y<=m&&y!==r&&y!==o&&wa(a,u,c,f,l,p,y.x,y.y)&&Gt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;v&&v.z<=_;){if(v.x>=h&&v.x<=x&&v.y>=g&&v.y<=m&&v!==r&&v!==o&&wa(a,u,c,f,l,p,v.x,v.y)&&Gt(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function B2(n,e){let t=n;do{let i=t.prev,r=t.next.next;!Po(i,r)&&T0(i,t,t.next,r)&&Za(i,r)&&Za(r,i)&&(e.push(i.i,t.i,r.i),$a(t),$a(t.next),t=n=r),t=t.next}while(t!==n);return As(t)}function O2(n,e,t,i,r,s){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Y2(o,a)){let c=A0(o,a);o=As(o,o.next),c=As(c,c.next),Ya(o,e,t,i,r,s,0),Ya(c,e,t,i,r,s,0);return}a=a.next}o=o.next}while(o!==n)}function k2(n,e,t,i){let r=[];for(let s=0,o=e.length;s<o;s++){let a=e[s]*i,c=s<o-1?e[s+1]*i:n.length,l=w0(n,a,c,i,!1);l===l.next&&(l.steiner=!0),r.push(q2(l))}r.sort(H2);for(let s=0;s<r.length;s++)t=z2(r[s],t);return t}function H2(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=i-r}return t}function z2(n,e){let t=V2(n,e);if(!t)return e;let i=A0(t,n);return As(i,i.next),As(t,t.next)}function V2(n,e){let t=e,i=n.x,r=n.y,s=-1/0,o;if(Po(n,t))return t;do{if(Po(n,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let f=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=i&&f>s&&(s=f,o=t.x<t.next.x?t:t.next,f===i))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,c=o.x,l=o.y,u=1/0;t=o;do{if(i>=t.x&&t.x>=c&&i!==t.x&&S0(r<l?i:s,r,c,l,r<l?s:i,r,t.x,t.y)){let f=Math.abs(r-t.y)/(i-t.x);Za(t,n)&&(f<u||f===u&&(t.x>o.x||t.x===o.x&&G2(o,t)))&&(o=t,u=f)}t=t.next}while(t!==a);return o}function G2(n,e){return Gt(n.prev,n,e.prev)<0&&Gt(e.next,n,n.next)<0}function W2(n,e,t,i){let r=n;do r.z===0&&(r.z=vf(r.x,r.y,e,t,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,X2(r)}function X2(n){let e,t=1;do{let i=n,r;n=null;let s=null;for(e=0;i;){e++;let o=i,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||i.z<=o.z)?(r=i,i=i.nextZ,a--):(r=o,o=o.nextZ,c--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;i=o}s.nextZ=null,t*=2}while(e>1);return n}function vf(n,e,t,i,r){return n=(n-t)*r|0,e=(e-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function q2(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function S0(n,e,t,i,r,s,o,a){return(r-o)*(e-a)>=(n-o)*(s-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(i-a)}function wa(n,e,t,i,r,s,o,a){return!(n===o&&e===a)&&S0(n,e,t,i,r,s,o,a)}function Y2(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!Z2(n,e)&&(Za(n,e)&&Za(e,n)&&$2(n,e)&&(Gt(n.prev,n,e.prev)||Gt(n,e.prev,e))||Po(n,e)&&Gt(n.prev,n,n.next)>0&&Gt(e.prev,e,e.next)>0)}function Gt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Po(n,e){return n.x===e.x&&n.y===e.y}function T0(n,e,t,i){let r=ol(Gt(n,e,t)),s=ol(Gt(n,e,i)),o=ol(Gt(t,i,n)),a=ol(Gt(t,i,e));return!!(r!==s&&o!==a||r===0&&sl(n,t,e)||s===0&&sl(n,i,e)||o===0&&sl(t,n,i)||a===0&&sl(t,e,i))}function sl(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function ol(n){return n>0?1:n<0?-1:0}function Z2(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&T0(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Za(n,e){return Gt(n.prev,n,n.next)<0?Gt(n,e,n.next)>=0&&Gt(n,n.prev,e)>=0:Gt(n,e,n.prev)<0||Gt(n,n.next,e)<0}function $2(n,e){let t=n,i=!1,r=(n.x+e.x)/2,s=(n.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function A0(n,e){let t=yf(n.i,n.x,n.y),i=yf(e.i,e.x,e.y),r=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function Dp(n,e,t,i){let r=yf(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function $a(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function yf(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function K2(n,e,t,i){let r=0;for(let s=e,o=t-i;s<t;s+=i)r+=(n[o]-n[s])*(n[s+1]+n[o+1]),o=s;return r}var _f=class{static triangulate(e,t,i=2){return F2(e,t,i)}},Ei=class n{static area(e){let t=e.length,i=0;for(let r=t-1,s=0;s<t;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],r=[],s=[];Fp(e),Up(i,e);let o=e.length;t.forEach(Fp);for(let c=0;c<t.length;c++)r.push(o),o+=t[c].length,Up(i,t[c]);let a=_f.triangulate(i,r);for(let c=0;c<a.length;c+=3)s.push(a.slice(c,c+3));return s}};function Fp(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Up(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var yn=class n extends $e{constructor(e=new vt([new Ee(.5,.5),new Ee(-.5,.5),new Ee(-.5,-.5),new Ee(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,r=[],s=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new Pe(r,3)),this.setAttribute("uv",new Pe(s,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,p=t.bevelEnabled!==void 0?t.bevelEnabled:!0,h=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:h-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,d=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:J2,y,v=!1,b,M,A,S;d&&(y=d.getSpacedPoints(u),v=!0,p=!1,b=d.computeFrenetFrames(u,!1),M=new H,A=new H,S=new H),p||(m=0,h=0,g=0,x=0);let w=a.extractPoints(l),E=w.shape,T=w.holes;if(!Ei.isClockWise(E)){E=E.reverse();for(let q=0,$=T.length;q<$;q++){let ee=T[q];Ei.isClockWise(ee)&&(T[q]=ee.reverse())}}function C(q){let ee=10000000000000001e-36,J=q[0];for(let ae=1;ae<=q.length;ae++){let se=ae%q.length,ce=q[se],ge=ce.x-J.x,Me=ce.y-J.y,N=ge*ge+Me*Me,I=Math.max(Math.abs(ce.x),Math.abs(ce.y),Math.abs(J.x),Math.abs(J.y)),X=ee*I*I;if(N<=X){q.splice(se,1),ae--;continue}J=ce}}C(E),T.forEach(C);let P=T.length,U=E;for(let q=0;q<P;q++){let $=T[q];E=E.concat($)}function O(q,$,ee){return $||console.error("THREE.ExtrudeGeometry: vec does not exist"),q.clone().addScaledVector($,ee)}let G=E.length;function D(q,$,ee){let J,ae,se,ce=q.x-$.x,ge=q.y-$.y,Me=ee.x-q.x,N=ee.y-q.y,I=ce*ce+ge*ge,X=ce*N-ge*Me;if(Math.abs(X)>Number.EPSILON){let Q=Math.sqrt(I),ue=Math.sqrt(Me*Me+N*N),Z=$.x-ge/Q,me=$.y+ce/Q,fe=ee.x-N/ue,re=ee.y+Me/ue,ne=((fe-Z)*N-(re-me)*Me)/(ce*N-ge*Me);J=Z+ce*ne-q.x,ae=me+ge*ne-q.y;let te=J*J+ae*ae;if(te<=2)return new Ee(J,ae);se=Math.sqrt(te/2)}else{let Q=!1;ce>Number.EPSILON?Me>Number.EPSILON&&(Q=!0):ce<-Number.EPSILON?Me<-Number.EPSILON&&(Q=!0):Math.sign(ge)===Math.sign(N)&&(Q=!0),Q?(J=-ge,ae=ce,se=Math.sqrt(I)):(J=ce,ae=ge,se=Math.sqrt(I/2))}return new Ee(J/se,ae/se)}let z=[];for(let q=0,$=U.length,ee=$-1,J=q+1;q<$;q++,ee++,J++)ee===$&&(ee=0),J===$&&(J=0),z[q]=D(U[q],U[ee],U[J]);let F=[],L,V=z.concat();for(let q=0,$=P;q<$;q++){let ee=T[q];L=[];for(let J=0,ae=ee.length,se=ae-1,ce=J+1;J<ae;J++,se++,ce++)se===ae&&(se=0),ce===ae&&(ce=0),L[J]=D(ee[J],ee[se],ee[ce]);F.push(L),V=V.concat(L)}let W;if(m===0)W=Ei.triangulateShape(U,T);else{let q=[],$=[];for(let ee=0;ee<m;ee++){let J=ee/m,ae=h*Math.cos(J*Math.PI/2),se=g*Math.sin(J*Math.PI/2)+x;for(let ce=0,ge=U.length;ce<ge;ce++){let Me=O(U[ce],z[ce],se);be(Me.x,Me.y,-ae),J===0&&q.push(Me)}for(let ce=0,ge=P;ce<ge;ce++){let Me=T[ce];L=F[ce];let N=[];for(let I=0,X=Me.length;I<X;I++){let Q=O(Me[I],L[I],se);be(Q.x,Q.y,-ae),J===0&&N.push(Q)}J===0&&$.push(N)}}W=Ei.triangulateShape(q,$)}let ie=W.length,oe=g+x;for(let q=0;q<G;q++){let $=p?O(E[q],V[q],oe):E[q];v?(A.copy(b.normals[0]).multiplyScalar($.x),M.copy(b.binormals[0]).multiplyScalar($.y),S.copy(y[0]).add(A).add(M),be(S.x,S.y,S.z)):be($.x,$.y,0)}for(let q=1;q<=u;q++)for(let $=0;$<G;$++){let ee=p?O(E[$],V[$],oe):E[$];v?(A.copy(b.normals[q]).multiplyScalar(ee.x),M.copy(b.binormals[q]).multiplyScalar(ee.y),S.copy(y[q]).add(A).add(M),be(S.x,S.y,S.z)):be(ee.x,ee.y,f/u*q)}for(let q=m-1;q>=0;q--){let $=q/m,ee=h*Math.cos($*Math.PI/2),J=g*Math.sin($*Math.PI/2)+x;for(let ae=0,se=U.length;ae<se;ae++){let ce=O(U[ae],z[ae],J);be(ce.x,ce.y,f+ee)}for(let ae=0,se=T.length;ae<se;ae++){let ce=T[ae];L=F[ae];for(let ge=0,Me=ce.length;ge<Me;ge++){let N=O(ce[ge],L[ge],J);v?be(N.x,N.y+y[u-1].y,y[u-1].x+ee):be(N.x,N.y,f+ee)}}}Y(),K();function Y(){let q=r.length/3;if(p){let $=0,ee=G*$;for(let J=0;J<ie;J++){let ae=W[J];_e(ae[2]+ee,ae[1]+ee,ae[0]+ee)}$=u+m*2,ee=G*$;for(let J=0;J<ie;J++){let ae=W[J];_e(ae[0]+ee,ae[1]+ee,ae[2]+ee)}}else{for(let $=0;$<ie;$++){let ee=W[$];_e(ee[2],ee[1],ee[0])}for(let $=0;$<ie;$++){let ee=W[$];_e(ee[0]+G*u,ee[1]+G*u,ee[2]+G*u)}}i.addGroup(q,r.length/3-q,0)}function K(){let q=r.length/3,$=0;pe(U,$),$+=U.length;for(let ee=0,J=T.length;ee<J;ee++){let ae=T[ee];pe(ae,$),$+=ae.length}i.addGroup(q,r.length/3-q,1)}function pe(q,$){let ee=q.length;for(;--ee>=0;){let J=ee,ae=ee-1;ae<0&&(ae=q.length-1);for(let se=0,ce=u+m*2;se<ce;se++){let ge=G*se,Me=G*(se+1),N=$+J+ge,I=$+ae+ge,X=$+ae+Me,Q=$+J+Me;Ie(N,I,X,Q)}}}function be(q,$,ee){c.push(q),c.push($),c.push(ee)}function _e(q,$,ee){Ge(q),Ge($),Ge(ee);let J=r.length/3,ae=_.generateTopUV(i,r,J-3,J-2,J-1);B(ae[0]),B(ae[1]),B(ae[2])}function Ie(q,$,ee,J){Ge(q),Ge($),Ge(J),Ge($),Ge(ee),Ge(J);let ae=r.length/3,se=_.generateSideWallUV(i,r,ae-6,ae-3,ae-2,ae-1);B(se[0]),B(se[1]),B(se[3]),B(se[1]),B(se[2]),B(se[3])}function Ge(q){r.push(c[q*3+0]),r.push(c[q*3+1]),r.push(c[q*3+2])}function B(q){s.push(q.x),s.push(q.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return j2(t,i,e)}static fromJSON(e,t){let i=[];for(let s=0,o=e.shapes.length;s<o;s++){let a=t[e.shapes[s]];i.push(a)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new Ml[r.type]().fromJSON(r)),new n(i,e.options)}},J2={generateTopUV:function(n,e,t,i,r){let s=e[t*3],o=e[t*3+1],a=e[i*3],c=e[i*3+1],l=e[r*3],u=e[r*3+1];return[new Ee(s,o),new Ee(a,c),new Ee(l,u)]},generateSideWallUV:function(n,e,t,i,r,s){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[i*3],u=e[i*3+1],f=e[i*3+2],p=e[r*3],h=e[r*3+1],g=e[r*3+2],x=e[s*3],m=e[s*3+1],d=e[s*3+2];return Math.abs(a-u)<Math.abs(o-l)?[new Ee(o,1-c),new Ee(l,1-f),new Ee(p,1-g),new Ee(x,1-d)]:[new Ee(a,1-c),new Ee(u,1-f),new Ee(h,1-g),new Ee(m,1-d)]}};function j2(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,r=n.length;i<r;i++){let s=n[i];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Hi=class n extends $e{constructor(e=[new Ee(0,-.5),new Ee(.5,0),new Ee(0,.5)],t=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:r},t=Math.floor(t),r=ft(r,0,Math.PI*2);let s=[],o=[],a=[],c=[],l=[],u=1/t,f=new H,p=new Ee,h=new H,g=new H,x=new H,m=0,d=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:m=e[_+1].x-e[_].x,d=e[_+1].y-e[_].y,h.x=d*1,h.y=-m,h.z=d*0,x.copy(h),h.normalize(),c.push(h.x,h.y,h.z);break;case e.length-1:c.push(x.x,x.y,x.z);break;default:m=e[_+1].x-e[_].x,d=e[_+1].y-e[_].y,h.x=d*1,h.y=-m,h.z=d*0,g.copy(h),h.x+=x.x,h.y+=x.y,h.z+=x.z,h.normalize(),c.push(h.x,h.y,h.z),x.copy(g)}for(let _=0;_<=t;_++){let y=i+_*u*r,v=Math.sin(y),b=Math.cos(y);for(let M=0;M<=e.length-1;M++){f.x=e[M].x*v,f.y=e[M].y,f.z=e[M].x*b,o.push(f.x,f.y,f.z),p.x=_/t,p.y=M/(e.length-1),a.push(p.x,p.y);let A=c[3*M+0]*v,S=c[3*M+1],w=c[3*M+0]*b;l.push(A,S,w)}}for(let _=0;_<t;_++)for(let y=0;y<e.length-1;y++){let v=y+_*e.length,b=v,M=v+e.length,A=v+e.length+1,S=v+1;s.push(b,M,S),s.push(A,S,M)}this.setIndex(s),this.setAttribute("position",new Pe(o,3)),this.setAttribute("uv",new Pe(a,2)),this.setAttribute("normal",new Pe(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},Rs=class n extends yl{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,r,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},bt=class n extends $e{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(i),c=Math.floor(r),l=a+1,u=c+1,f=e/a,p=t/c,h=[],g=[],x=[],m=[];for(let d=0;d<u;d++){let _=d*p-o;for(let y=0;y<l;y++){let v=y*f-s;g.push(v,-_,0),x.push(0,0,1),m.push(y/a),m.push(1-d/c)}}for(let d=0;d<c;d++)for(let _=0;_<a;_++){let y=_+l*d,v=_+l*(d+1),b=_+1+l*(d+1),M=_+1+l*d;h.push(y,v,M),h.push(v,b,M)}this.setIndex(h),this.setAttribute("position",new Pe(g,3)),this.setAttribute("normal",new Pe(x,3)),this.setAttribute("uv",new Pe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Cs=class n extends $e{constructor(e=.5,t=1,i=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:o},i=Math.max(3,i),r=Math.max(1,r);let a=[],c=[],l=[],u=[],f=e,p=(t-e)/r,h=new H,g=new Ee;for(let x=0;x<=r;x++){for(let m=0;m<=i;m++){let d=s+m/i*o;h.x=f*Math.cos(d),h.y=f*Math.sin(d),c.push(h.x,h.y,h.z),l.push(0,0,1),g.x=(h.x/t+1)/2,g.y=(h.y/t+1)/2,u.push(g.x,g.y)}f+=p}for(let x=0;x<r;x++){let m=x*(i+1);for(let d=0;d<i;d++){let _=d+m,y=_,v=_+i+1,b=_+i+2,M=_+1;a.push(y,v,M),a.push(v,b,M)}}this.setIndex(a),this.setAttribute("position",new Pe(c,3)),this.setAttribute("normal",new Pe(l,3)),this.setAttribute("uv",new Pe(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},zi=class n extends $e{constructor(e=new vt([new Ee(0,.5),new Ee(-.5,-.5),new Ee(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],r=[],s=[],o=[],a=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let u=0;u<e.length;u++)l(e[u]),this.addGroup(a,c,u),a+=c,c=0;this.setIndex(i),this.setAttribute("position",new Pe(r,3)),this.setAttribute("normal",new Pe(s,3)),this.setAttribute("uv",new Pe(o,2));function l(u){let f=r.length/3,p=u.extractPoints(t),h=p.shape,g=p.holes;Ei.isClockWise(h)===!1&&(h=h.reverse());for(let m=0,d=g.length;m<d;m++){let _=g[m];Ei.isClockWise(_)===!0&&(g[m]=_.reverse())}let x=Ei.triangulateShape(h,g);for(let m=0,d=g.length;m<d;m++){let _=g[m];h=h.concat(_)}for(let m=0,d=h.length;m<d;m++){let _=h[m];r.push(_.x,_.y,0),s.push(0,0,1),o.push(_.x,_.y)}for(let m=0,d=x.length;m<d;m++){let _=x[m],y=_[0]+f,v=_[1]+f,b=_[2]+f;i.push(y,v,b),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Q2(t,e)}static fromJSON(e,t){let i=[];for(let r=0,s=e.shapes.length;r<s;r++){let o=t[e.shapes[r]];i.push(o)}return new n(i,e.curveSegments)}};function Q2(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){let r=n[t];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e}var Qt=class n extends $e{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,u=[],f=new H,p=new H,h=[],g=[],x=[],m=[];for(let d=0;d<=i;d++){let _=[],y=d/i,v=0;d===0&&o===0?v=.5/t:d===i&&c===Math.PI&&(v=-.5/t);for(let b=0;b<=t;b++){let M=b/t;f.x=-e*Math.cos(r+M*s)*Math.sin(o+y*a),f.y=e*Math.cos(o+y*a),f.z=e*Math.sin(r+M*s)*Math.sin(o+y*a),g.push(f.x,f.y,f.z),p.copy(f).normalize(),x.push(p.x,p.y,p.z),m.push(M+v,1-y),_.push(l++)}u.push(_)}for(let d=0;d<i;d++)for(let _=0;_<t;_++){let y=u[d][_+1],v=u[d][_],b=u[d+1][_],M=u[d+1][_+1];(d!==0||o>0)&&h.push(y,v,M),(d!==i-1||c<Math.PI)&&h.push(v,b,M)}this.setIndex(h),this.setAttribute("position",new Pe(g,3)),this.setAttribute("normal",new Pe(x,3)),this.setAttribute("uv",new Pe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var mn=class n extends $e{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s},i=Math.floor(i),r=Math.floor(r);let o=[],a=[],c=[],l=[],u=new H,f=new H,p=new H;for(let h=0;h<=i;h++)for(let g=0;g<=r;g++){let x=g/r*s,m=h/i*Math.PI*2;f.x=(e+t*Math.cos(m))*Math.cos(x),f.y=(e+t*Math.cos(m))*Math.sin(x),f.z=t*Math.sin(m),a.push(f.x,f.y,f.z),u.x=e*Math.cos(x),u.y=e*Math.sin(x),p.subVectors(f,u).normalize(),c.push(p.x,p.y,p.z),l.push(g/r),l.push(h/i)}for(let h=1;h<=i;h++)for(let g=1;g<=r;g++){let x=(r+1)*h+g-1,m=(r+1)*(h-1)+g-1,d=(r+1)*(h-1)+g,_=(r+1)*h+g;o.push(x,m,_),o.push(m,d,_)}this.setIndex(o),this.setAttribute("position",new Pe(a,3)),this.setAttribute("normal",new Pe(c,3)),this.setAttribute("uv",new Pe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Vi=class n extends $e{constructor(e=new qa(new H(-1,-1,0),new H(-1,1,0),new H(1,1,0)),t=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:r,closed:s};let o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new H,c=new H,l=new Ee,u=new H,f=[],p=[],h=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new Pe(f,3)),this.setAttribute("normal",new Pe(p,3)),this.setAttribute("uv",new Pe(h,2));function x(){for(let y=0;y<t;y++)m(y);m(s===!1?t:0),_(),d()}function m(y){u=e.getPointAt(y/t,u);let v=o.normals[y],b=o.binormals[y];for(let M=0;M<=r;M++){let A=M/r*Math.PI*2,S=Math.sin(A),w=-Math.cos(A);c.x=w*v.x+S*b.x,c.y=w*v.y+S*b.y,c.z=w*v.z+S*b.z,c.normalize(),p.push(c.x,c.y,c.z),a.x=u.x+i*c.x,a.y=u.y+i*c.y,a.z=u.z+i*c.z,f.push(a.x,a.y,a.z)}}function d(){for(let y=1;y<=t;y++)for(let v=1;v<=r;v++){let b=(r+1)*(y-1)+(v-1),M=(r+1)*y+(v-1),A=(r+1)*y+v,S=(r+1)*(y-1)+v;g.push(b,M,S),g.push(M,A,S)}}function _(){for(let y=0;y<=t;y++)for(let v=0;v<=r;v++)l.x=y/t,l.y=v/r,h.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new Ml[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var rt=class extends _r{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ue(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ph,this.normalScale=new Ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Ka=class extends _r{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ph,this.normalScale=new Ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dn,this.combine=ql,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ja=class extends _r{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=f0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},wl=class extends _r{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function al(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function ex(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Is=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];e:{t:{let o;n:{i:if(!(e<r)){for(let a=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=r,r=t[++i],e<r)break t}o=t.length;break n}if(!(e>=s)){let a=t[1];e<a&&(i=2,s=a);for(let c=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(r=s,s=t[--i-1],e>=s)break t}o=i,i=0;break n}break e}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=i[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Sl=class extends Is{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ff,endingEnd:ff}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],c=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case df:s=e,a=2*t-i;break;case pf:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case df:o=e,c=2*i-t;break;case pf:o=1,c=i+r[1]-r[0];break;default:o=e-1,c=t}let l=(i-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-i),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,f=this._offsetNext,p=this._weightPrev,h=this._weightNext,g=(i-t)/(r-t),x=g*g,m=x*g,d=-p*m+2*p*x-p*g,_=(1+p)*m+(-1.5-2*p)*x+(-.5+p)*g+1,y=(-1-h)*m+(1.5+h)*x+.5*g,v=h*m-h*x;for(let b=0;b!==a;++b)s[b]=d*o[u+b]+_*o[l+b]+y*o[c+b]+v*o[f+b];return s}},Tl=class extends Is{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(i-t)/(r-t),f=1-u;for(let p=0;p!==a;++p)s[p]=o[l+p]*f+o[c+p]*u;return s}},Al=class extends Is{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},pi=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=al(t,this.TimeBufferType),this.values=al(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:al(e.times,Array),values:al(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Al(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Tl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Sl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ca:t=this.InterpolantFactoryMethodDiscrete;break;case fl:t=this.InterpolantFactoryMethodLinear;break;case cl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ca;case this.InterpolantFactoryMethodLinear:return fl;case this.InterpolantFactoryMethodSmooth:return cl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,s=0,o=r-1;for(;s!==r&&i[s]<e;)++s;for(;o!==-1&&i[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(r!==void 0&&ex(r))for(let a=0,c=r.length;a!==c;++a){let l=r[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===cl,s=e.length-1,o=1;for(let a=1;a<s;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(r)c=!0;else{let f=a*i,p=f-i,h=f+i;for(let g=0;g!==i;++g){let x=t[f+g];if(x!==t[p+g]||x!==t[h+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let f=a*i,p=o*i;for(let h=0;h!==i;++h)t[p+h]=t[f+h]}++o}}if(s>0){e[o]=e[s];for(let a=s*i,c=o*i,l=0;l!==i;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};pi.prototype.ValueTypeName="";pi.prototype.TimeBufferType=Float32Array;pi.prototype.ValueBufferType=Float32Array;pi.prototype.DefaultInterpolation=fl;var Yr=class extends pi{constructor(e,t,i){super(e,t,i)}};Yr.prototype.ValueTypeName="bool";Yr.prototype.ValueBufferType=Array;Yr.prototype.DefaultInterpolation=Ca;Yr.prototype.InterpolantFactoryMethodLinear=void 0;Yr.prototype.InterpolantFactoryMethodSmooth=void 0;var Rl=class extends pi{constructor(e,t,i,r){super(e,t,i,r)}};Rl.prototype.ValueTypeName="color";var Cl=class extends pi{constructor(e,t,i,r){super(e,t,i,r)}};Cl.prototype.ValueTypeName="number";var Il=class extends Is{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-t)/(r-t),l=e*a;for(let u=l+a;l!==u;l+=4)Wt.slerpFlat(s,0,o,l-a,o,l,c);return s}},ja=class extends pi{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new Il(this.times,this.values,this.getValueSize(),e)}};ja.prototype.ValueTypeName="quaternion";ja.prototype.InterpolantFactoryMethodSmooth=void 0;var Zr=class extends pi{constructor(e,t,i){super(e,t,i)}};Zr.prototype.ValueTypeName="string";Zr.prototype.ValueBufferType=Array;Zr.prototype.DefaultInterpolation=Ca;Zr.prototype.InterpolantFactoryMethodLinear=void 0;Zr.prototype.InterpolantFactoryMethodSmooth=void 0;var Pl=class extends pi{constructor(e,t,i,r){super(e,t,i,r)}};Pl.prototype.ValueTypeName="vector";var Ll=class{constructor(e,t,i){let r=this,s=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,f){return l.push(u,f),this},this.removeHandler=function(u){let f=l.indexOf(u);return f!==-1&&l.splice(f,2),this},this.getHandler=function(u){for(let f=0,p=l.length;f<p;f+=2){let h=l[f],g=l[f+1];if(h.global&&(h.lastIndex=0),h.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},R0=new Ll,Dl=class{constructor(e){this.manager=e!==void 0?e:R0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Dl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Lo=class extends pn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ue(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Ps=class extends Lo{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(pn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ue(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},hf=new He,Np=new H,Bp=new H,Fl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ee(512,512),this.mapType=mi,this.map=null,this.mapPass=null,this.matrix=new He,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new qr,this._frameExtents=new Ee(1,1),this._viewportCount=1,this._viewports=[new ut(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Np.setFromMatrixPosition(e.matrixWorld),t.position.copy(Np),Bp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Bp),t.updateMatrixWorld(),hf.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(hf,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(hf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Op=new He,Ea=new H,uf=new H,bf=class extends Fl{constructor(){super(new Zt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ee(4,2),this._viewportCount=6,this._viewports=[new ut(2,1,1,1),new ut(0,1,1,1),new ut(3,1,1,1),new ut(1,1,1,1),new ut(3,0,1,1),new ut(1,0,1,1)],this._cubeDirections=[new H(1,0,0),new H(-1,0,0),new H(0,0,1),new H(0,0,-1),new H(0,1,0),new H(0,-1,0)],this._cubeUps=[new H(0,1,0),new H(0,1,0),new H(0,1,0),new H(0,1,0),new H(0,0,1),new H(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,r=this.matrix,s=e.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),Ea.setFromMatrixPosition(e.matrixWorld),i.position.copy(Ea),uf.copy(i.position),uf.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(uf),i.updateMatrixWorld(),r.makeTranslation(-Ea.x,-Ea.y,-Ea.z),Op.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Op,i.coordinateSystem,i.reversedDepth)}},Qi=class extends Lo{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new bf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Ls=class extends ws{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,o=i+e,a=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Mf=class extends Fl{constructor(){super(new Ls(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ds=class extends Lo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(pn.DEFAULT_UP),this.updateMatrix(),this.target=new pn,this.shadow=new Mf}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Ul=class extends Zt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var zf="\\[\\]\\.:\\/",tx=new RegExp("["+zf+"]","g"),Vf="[^"+zf+"]",nx="[^"+zf.replace("\\.","")+"]",ix=/((?:WC+[\/:])*)/.source.replace("WC",Vf),rx=/(WCOD+)?/.source.replace("WCOD",nx),sx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Vf),ox=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Vf),ax=new RegExp("^"+ix+rx+sx+ox+"$"),cx=["material","materials","bones","map"],Ef=class{constructor(e,t,i){let r=i||Pt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Pt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(tx,"")}static parseTrackName(e){let t=ax.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);cx.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let c=i(a.children);if(c)return c}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[r];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Pt.Composite=Ef;Pt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Pt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Pt.prototype.GetterByBindingType=[Pt.prototype._getValue_direct,Pt.prototype._getValue_array,Pt.prototype._getValue_arrayElement,Pt.prototype._getValue_toArray];Pt.prototype.SetterByBindingTypeAndVersioning=[[Pt.prototype._setValue_direct,Pt.prototype._setValue_direct_setNeedsUpdate,Pt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_array,Pt.prototype._setValue_array_setNeedsUpdate,Pt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_arrayElement,Pt.prototype._setValue_arrayElement_setNeedsUpdate,Pt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_fromArray,Pt.prototype._setValue_fromArray_setNeedsUpdate,Pt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var NE=new Float32Array(1);function Gf(n,e,t,i){let r=lx(i);switch(t){case Lf:return n*e;case eh:return n*e/r.components*r.byteLength;case nc:return n*e/r.components*r.byteLength;case $r:return n*e*2/r.components*r.byteLength;case th:return n*e*2/r.components*r.byteLength;case Df:return n*e*3/r.components*r.byteLength;case Qn:return n*e*4/r.components*r.byteLength;case nh:return n*e*4/r.components*r.byteLength;case ic:case rc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case sc:case oc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case rh:case oh:return Math.max(n,16)*Math.max(e,8)/4;case ih:case sh:return Math.max(n,8)*Math.max(e,8)/2;case ah:case ch:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case lh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case hh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case uh:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case fh:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case dh:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case ph:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case mh:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case gh:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case xh:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case vh:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case yh:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case _h:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case bh:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Mh:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Eh:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case wh:case Sh:case Th:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Ah:case Rh:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Ch:case Ih:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function lx(n){switch(n){case mi:case Rf:return{byteLength:1,components:1};case Do:case Cf:case tr:return{byteLength:2,components:1};case jl:case Ql:return{byteLength:2,components:4};case wr:case Jl:case fi:return{byteLength:4,components:1};case If:case Pf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function j0(){let n=null,e=!1,t=null,i=null;function r(s,o){t(s,o),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function gx(n){let e=new WeakMap;function t(a,c){let l=a.array,u=a.usage,f=l.byteLength,p=n.createBuffer();n.bindBuffer(c,p),n.bufferData(c,l,u),a.onUploadCallback();let h;if(l instanceof Float32Array)h=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)h=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?h=n.HALF_FLOAT:h=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)h=n.SHORT;else if(l instanceof Uint32Array)h=n.UNSIGNED_INT;else if(l instanceof Int32Array)h=n.INT;else if(l instanceof Int8Array)h=n.BYTE;else if(l instanceof Uint8Array)h=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)h=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:p,type:h,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,c,l){let u=c.array,f=c.updateRanges;if(n.bindBuffer(l,a),f.length===0)n.bufferSubData(l,0,u);else{f.sort((h,g)=>h.start-g.start);let p=0;for(let h=1;h<f.length;h++){let g=f[p],x=f[h];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++p,f[p]=x)}f.length=p+1;for(let h=0,g=f.length;h<g;h++){let x=f[h];n.bufferSubData(l,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(n.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:r,remove:s,update:o}}var xx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,vx=`#ifdef USE_ALPHAHASH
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
#endif`,yx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,_x=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,bx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Mx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ex=`#ifdef USE_AOMAP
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
#endif`,wx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Sx=`#ifdef USE_BATCHING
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
#endif`,Tx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ax=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Rx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Cx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ix=`#ifdef USE_IRIDESCENCE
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
#endif`,Px=`#ifdef USE_BUMPMAP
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
#endif`,Lx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Dx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Fx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ux=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Nx=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Bx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ox=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,kx=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Hx=`#define PI 3.141592653589793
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
} // validated`,zx=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Vx=`vec3 transformedNormal = objectNormal;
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
#endif`,Gx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Wx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Xx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,qx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Yx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Zx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,$x=`#ifdef USE_ENVMAP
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
#endif`,Kx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Jx=`#ifdef USE_ENVMAP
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
#endif`,jx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Qx=`#ifdef USE_ENVMAP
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
#endif`,ev=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,tv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,nv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,iv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,rv=`#ifdef USE_GRADIENTMAP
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
}`,sv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ov=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,av=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,cv=`uniform bool receiveShadow;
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
#endif`,lv=`#ifdef USE_ENVMAP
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
#endif`,hv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,uv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,fv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,dv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,pv=`PhysicalMaterial material;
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
#endif`,mv=`struct PhysicalMaterial {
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
}`,gv=`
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
#endif`,xv=`#if defined( RE_IndirectDiffuse )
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
#endif`,vv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,yv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,_v=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Mv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ev=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,wv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Sv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Tv=`#if defined( USE_POINTS_UV )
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
#endif`,Av=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Rv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Cv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Iv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Pv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Lv=`#ifdef USE_MORPHTARGETS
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
#endif`,Dv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Uv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Nv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ov=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,kv=`#ifdef USE_NORMALMAP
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
#endif`,Hv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,zv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Vv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Gv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Wv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Xv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,qv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Yv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Zv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,$v=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Kv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Jv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,jv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ey=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ty=`float getShadowMask() {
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
}`,ny=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,iy=`#ifdef USE_SKINNING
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
#endif`,ry=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,sy=`#ifdef USE_SKINNING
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
#endif`,oy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ay=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,cy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ly=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,hy=`#ifdef USE_TRANSMISSION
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
#endif`,uy=`#ifdef USE_TRANSMISSION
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
#endif`,fy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,py=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,my=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,gy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,xy=`uniform sampler2D t2D;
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
}`,vy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yy=`#ifdef ENVMAP_TYPE_CUBE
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
}`,_y=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,by=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,My=`#include <common>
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
}`,Ey=`#if DEPTH_PACKING == 3200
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
}`,wy=`#define DISTANCE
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
}`,Sy=`#define DISTANCE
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
}`,Ty=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ay=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ry=`uniform float scale;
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
}`,Cy=`uniform vec3 diffuse;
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
}`,Iy=`#include <common>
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
}`,Py=`uniform vec3 diffuse;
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
}`,Ly=`#define LAMBERT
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
}`,Dy=`#define LAMBERT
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
}`,Fy=`#define MATCAP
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
}`,Uy=`#define MATCAP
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
}`,Ny=`#define NORMAL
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
}`,By=`#define NORMAL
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
}`,Oy=`#define PHONG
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
}`,ky=`#define PHONG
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
}`,Hy=`#define STANDARD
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
}`,zy=`#define STANDARD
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
}`,Vy=`#define TOON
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
}`,Gy=`#define TOON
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
}`,Wy=`uniform float size;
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
}`,Xy=`uniform vec3 diffuse;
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
}`,qy=`#include <common>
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
}`,Yy=`uniform vec3 color;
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
}`,Zy=`uniform float rotation;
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
}`,$y=`uniform vec3 diffuse;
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
}`,ot={alphahash_fragment:xx,alphahash_pars_fragment:vx,alphamap_fragment:yx,alphamap_pars_fragment:_x,alphatest_fragment:bx,alphatest_pars_fragment:Mx,aomap_fragment:Ex,aomap_pars_fragment:wx,batching_pars_vertex:Sx,batching_vertex:Tx,begin_vertex:Ax,beginnormal_vertex:Rx,bsdfs:Cx,iridescence_fragment:Ix,bumpmap_pars_fragment:Px,clipping_planes_fragment:Lx,clipping_planes_pars_fragment:Dx,clipping_planes_pars_vertex:Fx,clipping_planes_vertex:Ux,color_fragment:Nx,color_pars_fragment:Bx,color_pars_vertex:Ox,color_vertex:kx,common:Hx,cube_uv_reflection_fragment:zx,defaultnormal_vertex:Vx,displacementmap_pars_vertex:Gx,displacementmap_vertex:Wx,emissivemap_fragment:Xx,emissivemap_pars_fragment:qx,colorspace_fragment:Yx,colorspace_pars_fragment:Zx,envmap_fragment:$x,envmap_common_pars_fragment:Kx,envmap_pars_fragment:Jx,envmap_pars_vertex:jx,envmap_physical_pars_fragment:lv,envmap_vertex:Qx,fog_vertex:ev,fog_pars_vertex:tv,fog_fragment:nv,fog_pars_fragment:iv,gradientmap_pars_fragment:rv,lightmap_pars_fragment:sv,lights_lambert_fragment:ov,lights_lambert_pars_fragment:av,lights_pars_begin:cv,lights_toon_fragment:hv,lights_toon_pars_fragment:uv,lights_phong_fragment:fv,lights_phong_pars_fragment:dv,lights_physical_fragment:pv,lights_physical_pars_fragment:mv,lights_fragment_begin:gv,lights_fragment_maps:xv,lights_fragment_end:vv,logdepthbuf_fragment:yv,logdepthbuf_pars_fragment:_v,logdepthbuf_pars_vertex:bv,logdepthbuf_vertex:Mv,map_fragment:Ev,map_pars_fragment:wv,map_particle_fragment:Sv,map_particle_pars_fragment:Tv,metalnessmap_fragment:Av,metalnessmap_pars_fragment:Rv,morphinstance_vertex:Cv,morphcolor_vertex:Iv,morphnormal_vertex:Pv,morphtarget_pars_vertex:Lv,morphtarget_vertex:Dv,normal_fragment_begin:Fv,normal_fragment_maps:Uv,normal_pars_fragment:Nv,normal_pars_vertex:Bv,normal_vertex:Ov,normalmap_pars_fragment:kv,clearcoat_normal_fragment_begin:Hv,clearcoat_normal_fragment_maps:zv,clearcoat_pars_fragment:Vv,iridescence_pars_fragment:Gv,opaque_fragment:Wv,packing:Xv,premultiplied_alpha_fragment:qv,project_vertex:Yv,dithering_fragment:Zv,dithering_pars_fragment:$v,roughnessmap_fragment:Kv,roughnessmap_pars_fragment:Jv,shadowmap_pars_fragment:jv,shadowmap_pars_vertex:Qv,shadowmap_vertex:ey,shadowmask_pars_fragment:ty,skinbase_vertex:ny,skinning_pars_vertex:iy,skinning_vertex:ry,skinnormal_vertex:sy,specularmap_fragment:oy,specularmap_pars_fragment:ay,tonemapping_fragment:cy,tonemapping_pars_fragment:ly,transmission_fragment:hy,transmission_pars_fragment:uy,uv_pars_fragment:fy,uv_pars_vertex:dy,uv_vertex:py,worldpos_vertex:my,background_vert:gy,background_frag:xy,backgroundCube_vert:vy,backgroundCube_frag:yy,cube_vert:_y,cube_frag:by,depth_vert:My,depth_frag:Ey,distanceRGBA_vert:wy,distanceRGBA_frag:Sy,equirect_vert:Ty,equirect_frag:Ay,linedashed_vert:Ry,linedashed_frag:Cy,meshbasic_vert:Iy,meshbasic_frag:Py,meshlambert_vert:Ly,meshlambert_frag:Dy,meshmatcap_vert:Fy,meshmatcap_frag:Uy,meshnormal_vert:Ny,meshnormal_frag:By,meshphong_vert:Oy,meshphong_frag:ky,meshphysical_vert:Hy,meshphysical_frag:zy,meshtoon_vert:Vy,meshtoon_frag:Gy,points_vert:Wy,points_frag:Xy,shadow_vert:qy,shadow_frag:Yy,sprite_vert:Zy,sprite_frag:$y},Oe={common:{diffuse:{value:new Ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new lt}},envmap:{envMap:{value:null},envMapRotation:{value:new lt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new lt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new lt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new lt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new lt},normalScale:{value:new Ee(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new lt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new lt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new lt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new lt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ue(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0},uvTransform:{value:new lt}},sprite:{diffuse:{value:new Ue(16777215)},opacity:{value:1},center:{value:new Ee(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}}},nr={basic:{uniforms:Un([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.fog]),vertexShader:ot.meshbasic_vert,fragmentShader:ot.meshbasic_frag},lambert:{uniforms:Un([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new Ue(0)}}]),vertexShader:ot.meshlambert_vert,fragmentShader:ot.meshlambert_frag},phong:{uniforms:Un([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new Ue(0)},specular:{value:new Ue(1118481)},shininess:{value:30}}]),vertexShader:ot.meshphong_vert,fragmentShader:ot.meshphong_frag},standard:{uniforms:Un([Oe.common,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.roughnessmap,Oe.metalnessmap,Oe.fog,Oe.lights,{emissive:{value:new Ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag},toon:{uniforms:Un([Oe.common,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.gradientmap,Oe.fog,Oe.lights,{emissive:{value:new Ue(0)}}]),vertexShader:ot.meshtoon_vert,fragmentShader:ot.meshtoon_frag},matcap:{uniforms:Un([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,{matcap:{value:null}}]),vertexShader:ot.meshmatcap_vert,fragmentShader:ot.meshmatcap_frag},points:{uniforms:Un([Oe.points,Oe.fog]),vertexShader:ot.points_vert,fragmentShader:ot.points_frag},dashed:{uniforms:Un([Oe.common,Oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ot.linedashed_vert,fragmentShader:ot.linedashed_frag},depth:{uniforms:Un([Oe.common,Oe.displacementmap]),vertexShader:ot.depth_vert,fragmentShader:ot.depth_frag},normal:{uniforms:Un([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,{opacity:{value:1}}]),vertexShader:ot.meshnormal_vert,fragmentShader:ot.meshnormal_frag},sprite:{uniforms:Un([Oe.sprite,Oe.fog]),vertexShader:ot.sprite_vert,fragmentShader:ot.sprite_frag},background:{uniforms:{uvTransform:{value:new lt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ot.background_vert,fragmentShader:ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new lt}},vertexShader:ot.backgroundCube_vert,fragmentShader:ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ot.cube_vert,fragmentShader:ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ot.equirect_vert,fragmentShader:ot.equirect_frag},distanceRGBA:{uniforms:Un([Oe.common,Oe.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ot.distanceRGBA_vert,fragmentShader:ot.distanceRGBA_frag},shadow:{uniforms:Un([Oe.lights,Oe.fog,{color:{value:new Ue(0)},opacity:{value:1}}]),vertexShader:ot.shadow_vert,fragmentShader:ot.shadow_frag}};nr.physical={uniforms:Un([nr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new lt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new lt},clearcoatNormalScale:{value:new Ee(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new lt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new lt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new lt},sheen:{value:0},sheenColor:{value:new Ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new lt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new lt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new lt},transmissionSamplerSize:{value:new Ee},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new lt},attenuationDistance:{value:0},attenuationColor:{value:new Ue(0)},specularColor:{value:new Ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new lt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new lt},anisotropyVector:{value:new Ee},anisotropyMap:{value:null},anisotropyMapTransform:{value:new lt}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag};var Dh={r:0,b:0,g:0},Hs=new dn,Ky=new He;function Jy(n,e,t,i,r,s,o){let a=new Ue(0),c=s===!0?0:1,l,u,f=null,p=0,h=null;function g(y){let v=y.isScene===!0?y.background:null;return v&&v.isTexture&&(v=(y.backgroundBlurriness>0?t:e).get(v)),v}function x(y){let v=!1,b=g(y);b===null?d(a,c):b&&b.isColor&&(d(b,1),v=!0);let M=n.xr.getEnvironmentBlendMode();M==="additive"?i.buffers.color.setClear(0,0,0,1,o):M==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(y,v){let b=g(v);b&&(b.isCubeTexture||b.mapping===ec)?(u===void 0&&(u=new ze(new ct(1,1,1),new _t({name:"BackgroundCubeMaterial",uniforms:ks(nr.backgroundCube.uniforms),vertexShader:nr.backgroundCube.vertexShader,fragmentShader:nr.backgroundCube.fragmentShader,side:_n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(M,A,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),Hs.copy(v.backgroundRotation),Hs.x*=-1,Hs.y*=-1,Hs.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Hs.y*=-1,Hs.z*=-1),u.material.uniforms.envMap.value=b,u.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Ky.makeRotationFromEuler(Hs)),u.material.toneMapped=xt.getTransfer(b.colorSpace)!==Mt,(f!==b||p!==b.version||h!==n.toneMapping)&&(u.material.needsUpdate=!0,f=b,p=b.version,h=n.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new ze(new bt(2,2),new _t({name:"BackgroundMaterial",uniforms:ks(nr.background.uniforms),vertexShader:nr.background.vertexShader,fragmentShader:nr.background.fragmentShader,side:vr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=xt.getTransfer(b.colorSpace)!==Mt,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(f!==b||p!==b.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,f=b,p=b.version,h=n.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function d(y,v){y.getRGB(Dh,kf(n)),i.buffers.color.setClear(Dh.r,Dh.g,Dh.b,v,o)}function _(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,v=1){a.set(y),c=v,d(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,d(a,c)},render:x,addToRenderList:m,dispose:_}}function jy(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=p(null),s=r,o=!1;function a(E,T,R,C,P){let U=!1,O=f(C,R,T);s!==O&&(s=O,l(s.object)),U=h(E,C,R,P),U&&g(E,C,R,P),P!==null&&e.update(P,n.ELEMENT_ARRAY_BUFFER),(U||o)&&(o=!1,v(E,T,R,C),P!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(P).buffer))}function c(){return n.createVertexArray()}function l(E){return n.bindVertexArray(E)}function u(E){return n.deleteVertexArray(E)}function f(E,T,R){let C=R.wireframe===!0,P=i[E.id];P===void 0&&(P={},i[E.id]=P);let U=P[T.id];U===void 0&&(U={},P[T.id]=U);let O=U[C];return O===void 0&&(O=p(c()),U[C]=O),O}function p(E){let T=[],R=[],C=[];for(let P=0;P<t;P++)T[P]=0,R[P]=0,C[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:R,attributeDivisors:C,object:E,attributes:{},index:null}}function h(E,T,R,C){let P=s.attributes,U=T.attributes,O=0,G=R.getAttributes();for(let D in G)if(G[D].location>=0){let F=P[D],L=U[D];if(L===void 0&&(D==="instanceMatrix"&&E.instanceMatrix&&(L=E.instanceMatrix),D==="instanceColor"&&E.instanceColor&&(L=E.instanceColor)),F===void 0||F.attribute!==L||L&&F.data!==L.data)return!0;O++}return s.attributesNum!==O||s.index!==C}function g(E,T,R,C){let P={},U=T.attributes,O=0,G=R.getAttributes();for(let D in G)if(G[D].location>=0){let F=U[D];F===void 0&&(D==="instanceMatrix"&&E.instanceMatrix&&(F=E.instanceMatrix),D==="instanceColor"&&E.instanceColor&&(F=E.instanceColor));let L={};L.attribute=F,F&&F.data&&(L.data=F.data),P[D]=L,O++}s.attributes=P,s.attributesNum=O,s.index=C}function x(){let E=s.newAttributes;for(let T=0,R=E.length;T<R;T++)E[T]=0}function m(E){d(E,0)}function d(E,T){let R=s.newAttributes,C=s.enabledAttributes,P=s.attributeDivisors;R[E]=1,C[E]===0&&(n.enableVertexAttribArray(E),C[E]=1),P[E]!==T&&(n.vertexAttribDivisor(E,T),P[E]=T)}function _(){let E=s.newAttributes,T=s.enabledAttributes;for(let R=0,C=T.length;R<C;R++)T[R]!==E[R]&&(n.disableVertexAttribArray(R),T[R]=0)}function y(E,T,R,C,P,U,O){O===!0?n.vertexAttribIPointer(E,T,R,P,U):n.vertexAttribPointer(E,T,R,C,P,U)}function v(E,T,R,C){x();let P=C.attributes,U=R.getAttributes(),O=T.defaultAttributeValues;for(let G in U){let D=U[G];if(D.location>=0){let z=P[G];if(z===void 0&&(G==="instanceMatrix"&&E.instanceMatrix&&(z=E.instanceMatrix),G==="instanceColor"&&E.instanceColor&&(z=E.instanceColor)),z!==void 0){let F=z.normalized,L=z.itemSize,V=e.get(z);if(V===void 0)continue;let W=V.buffer,ie=V.type,oe=V.bytesPerElement,Y=ie===n.INT||ie===n.UNSIGNED_INT||z.gpuType===Jl;if(z.isInterleavedBufferAttribute){let K=z.data,pe=K.stride,be=z.offset;if(K.isInstancedInterleavedBuffer){for(let _e=0;_e<D.locationSize;_e++)d(D.location+_e,K.meshPerAttribute);E.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let _e=0;_e<D.locationSize;_e++)m(D.location+_e);n.bindBuffer(n.ARRAY_BUFFER,W);for(let _e=0;_e<D.locationSize;_e++)y(D.location+_e,L/D.locationSize,ie,F,pe*oe,(be+L/D.locationSize*_e)*oe,Y)}else{if(z.isInstancedBufferAttribute){for(let K=0;K<D.locationSize;K++)d(D.location+K,z.meshPerAttribute);E.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let K=0;K<D.locationSize;K++)m(D.location+K);n.bindBuffer(n.ARRAY_BUFFER,W);for(let K=0;K<D.locationSize;K++)y(D.location+K,L/D.locationSize,ie,F,L*oe,L/D.locationSize*K*oe,Y)}}else if(O!==void 0){let F=O[G];if(F!==void 0)switch(F.length){case 2:n.vertexAttrib2fv(D.location,F);break;case 3:n.vertexAttrib3fv(D.location,F);break;case 4:n.vertexAttrib4fv(D.location,F);break;default:n.vertexAttrib1fv(D.location,F)}}}}_()}function b(){S();for(let E in i){let T=i[E];for(let R in T){let C=T[R];for(let P in C)u(C[P].object),delete C[P];delete T[R]}delete i[E]}}function M(E){if(i[E.id]===void 0)return;let T=i[E.id];for(let R in T){let C=T[R];for(let P in C)u(C[P].object),delete C[P];delete T[R]}delete i[E.id]}function A(E){for(let T in i){let R=i[T];if(R[E.id]===void 0)continue;let C=R[E.id];for(let P in C)u(C[P].object),delete C[P];delete R[E.id]}}function S(){w(),o=!0,s!==r&&(s=r,l(s.object))}function w(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:S,resetDefaultState:w,dispose:b,releaseStatesOfGeometry:M,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:m,disableUnusedAttributes:_}}function Qy(n,e,t){let i;function r(l){i=l}function s(l,u){n.drawArrays(i,l,u),t.update(u,i,1)}function o(l,u,f){f!==0&&(n.drawArraysInstanced(i,l,u,f),t.update(u,i,f))}function a(l,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,f);let h=0;for(let g=0;g<f;g++)h+=u[g];t.update(h,i,1)}function c(l,u,f,p){if(f===0)return;let h=e.get("WEBGL_multi_draw");if(h===null)for(let g=0;g<l.length;g++)o(l[g],u[g],p[g]);else{h.multiDrawArraysInstancedWEBGL(i,l,0,u,0,p,0,f);let g=0;for(let x=0;x<f;x++)g+=u[x]*p[x];t.update(g,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function e_(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(A){return!(A!==Qn&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let S=A===tr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==mi&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==fi&&!S)}function c(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let f=t.logarithmicDepthBuffer===!0,p=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),b=g>0,M=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:p,maxTextures:h,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:v,vertexTextures:b,maxSamples:M}}function t_(n){let e=this,t=null,i=0,r=!1,s=!1,o=new bi,a=new lt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,p){let h=f.length!==0||p||i!==0||r;return r=p,i=f.length,h},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,p){t=u(f,p,0)},this.setState=function(f,p,h){let g=f.clippingPlanes,x=f.clipIntersection,m=f.clipShadows,d=n.get(f);if(!r||g===null||g.length===0||s&&!m)s?u(null):l();else{let _=s?0:i,y=_*4,v=d.clippingState||null;c.value=v,v=u(g,p,y,h);for(let b=0;b!==y;++b)v[b]=t[b];d.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(f,p,h,g){let x=f!==null?f.length:0,m=null;if(x!==0){if(m=c.value,g!==!0||m===null){let d=h+x*4,_=p.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<d)&&(m=new Float32Array(d));for(let y=0,v=h;y!==x;++y,v+=4)o.copy(f[y]).applyMatrix4(_,a),o.normal.toArray(m,v),m[v+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function n_(n){let e=new WeakMap;function t(o,a){return a===Zl?o.mapping=Us:a===$l&&(o.mapping=Ns),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Zl||a===$l)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new xl(c.height);return l.fromEquirectangularTexture(n,o),e.set(o,l),o.addEventListener("dispose",r),t(l.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}var Bo=4,C0=[.125,.215,.35,.446,.526,.582],Gs=20,Wf=new Ls,I0=new Ue,Xf=null,qf=0,Yf=0,Zf=!1,Vs=(1+Math.sqrt(5))/2,No=1/Vs,P0=[new H(-Vs,No,0),new H(Vs,No,0),new H(-No,0,Vs),new H(No,0,Vs),new H(0,Vs,-No),new H(0,Vs,No),new H(-1,1,-1),new H(1,1,-1),new H(-1,1,1),new H(1,1,1)],i_=new H,ko=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100,s={}){let{size:o=256,position:a=i_}=s;Xf=this._renderer.getRenderTarget(),qf=this._renderer.getActiveCubeFace(),Yf=this._renderer.getActiveMipmapLevel(),Zf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,r,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=F0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=D0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Xf,qf,Yf),this._renderer.xr.enabled=Zf,e.scissorTest=!1,Fh(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Us||e.mapping===Ns?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Xf=this._renderer.getRenderTarget(),qf=this._renderer.getActiveCubeFace(),Yf=this._renderer.getActiveMipmapLevel(),Zf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:St,minFilter:St,generateMipmaps:!1,type:tr,format:Qn,colorSpace:Es,depthBuffer:!1},r=L0(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=L0(e,t,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=r_(s)),this._blurMaterial=s_(s,e,t)}return r}_compileMaterial(e){let t=new ze(this._lodPlanes[0],e);this._renderer.compile(t,Wf)}_sceneToCubeUV(e,t,i,r,s){let c=new Zt(90,1,t,i),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,p=f.autoClear,h=f.toneMapping;f.getClearColor(I0),f.toneMapping=Er,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(r),f.clearDepth(),f.setRenderTarget(null));let x=new tn({name:"PMREM.Background",side:_n,depthWrite:!1,depthTest:!1}),m=new ze(new ct,x),d=!1,_=e.background;_?_.isColor&&(x.color.copy(_),e.background=null,d=!0):(x.color.copy(I0),d=!0);for(let y=0;y<6;y++){let v=y%3;v===0?(c.up.set(0,l[y],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+u[y],s.y,s.z)):v===1?(c.up.set(0,0,l[y]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+u[y],s.z)):(c.up.set(0,l[y],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+u[y]));let b=this._cubeSize;Fh(r,v*b,y>2?b:0,b,b),f.setRenderTarget(r),d&&f.render(m,c),f.render(e,c)}m.geometry.dispose(),m.material.dispose(),f.toneMapping=h,f.autoClear=p,e.background=_}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===Us||e.mapping===Ns;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=F0()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=D0());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new ze(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let c=this._cubeSize;Fh(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(o,Wf)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=P0[(r-s-1)%P0.length];this._blur(e,s-1,s,o,a)}t.autoClear=i}_blur(e,t,i,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,r,"latitudinal",s),this._halfBlur(o,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,f=new ze(this._lodPlanes[r],l),p=l.uniforms,h=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*h):2*Math.PI/(2*Gs-1),x=s/g,m=isFinite(s)?1+Math.floor(u*x):Gs;m>Gs&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Gs}`);let d=[],_=0;for(let A=0;A<Gs;++A){let S=A/x,w=Math.exp(-S*S/2);d.push(w),A===0?_+=w:A<m&&(_+=2*w)}for(let A=0;A<d.length;A++)d[A]=d[A]/_;p.envMap.value=e.texture,p.samples.value=m,p.weights.value=d,p.latitudinal.value=o==="latitudinal",a&&(p.poleAxis.value=a);let{_lodMax:y}=this;p.dTheta.value=g,p.mipInt.value=y-i;let v=this._sizeLods[r],b=3*v*(r>y-Bo?r-y+Bo:0),M=4*(this._cubeSize-v);Fh(t,b,M,3*v,2*v),c.setRenderTarget(t),c.render(f,Wf)}};function r_(n){let e=[],t=[],i=[],r=n,s=n-Bo+1+C0.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);t.push(a);let c=1/a;o>n-Bo?c=C0[o-n+Bo-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),u=-l,f=1+l,p=[u,u,f,u,f,f,u,u,f,f,u,f],h=6,g=6,x=3,m=2,d=1,_=new Float32Array(x*g*h),y=new Float32Array(m*g*h),v=new Float32Array(d*g*h);for(let M=0;M<h;M++){let A=M%3*2/3-1,S=M>2?0:-1,w=[A,S,0,A+2/3,S,0,A+2/3,S+1,0,A,S,0,A+2/3,S+1,0,A,S+1,0];_.set(w,x*g*M),y.set(p,m*g*M);let E=[M,M,M,M,M,M];v.set(E,d*g*M)}let b=new $e;b.setAttribute("position",new Je(_,x)),b.setAttribute("uv",new Je(y,m)),b.setAttribute("faceIndex",new Je(v,d)),e.push(b),r>Bo&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function L0(n,e,t){let i=new sn(n,e,t);return i.texture.mapping=ec,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Fh(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function s_(n,e,t){let i=new Float32Array(Gs),r=new H(0,1,0);return new _t({name:"SphericalGaussianBlur",defines:{n:Gs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:rd(),fragmentShader:`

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
		`,blending:Mr,depthTest:!1,depthWrite:!1})}function D0(){return new _t({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:rd(),fragmentShader:`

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
		`,blending:Mr,depthTest:!1,depthWrite:!1})}function F0(){return new _t({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:rd(),fragmentShader:`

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
	`}function o_(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===Zl||c===$l,u=c===Us||c===Ns;if(l||u){let f=e.get(a),p=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==p)return t===null&&(t=new ko(n)),f=l?t.fromEquirectangular(a,f):t.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),f.texture;if(f!==void 0)return f.texture;{let h=a.image;return l&&h&&h.height>0||u&&h&&r(h)?(t===null&&(t=new ko(n)),f=l?t.fromEquirectangular(a):t.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),a.addEventListener("dispose",s),f.texture):null}}}return a}function r(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function s(a){let c=a.target;c.removeEventListener("dispose",s);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function a_(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&To("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function c_(n,e,t,i){let r={},s=new WeakMap;function o(f){let p=f.target;p.index!==null&&e.remove(p.index);for(let g in p.attributes)e.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete r[p.id];let h=s.get(p);h&&(e.remove(h),s.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function a(f,p){return r[p.id]===!0||(p.addEventListener("dispose",o),r[p.id]=!0,t.memory.geometries++),p}function c(f){let p=f.attributes;for(let h in p)e.update(p[h],n.ARRAY_BUFFER)}function l(f){let p=[],h=f.index,g=f.attributes.position,x=0;if(h!==null){let _=h.array;x=h.version;for(let y=0,v=_.length;y<v;y+=3){let b=_[y+0],M=_[y+1],A=_[y+2];p.push(b,M,M,A,A,b)}}else if(g!==void 0){let _=g.array;x=g.version;for(let y=0,v=_.length/3-1;y<v;y+=3){let b=y+0,M=y+1,A=y+2;p.push(b,M,M,A,A,b)}}else return;let m=new(Of(p)?Oa:Ba)(p,1);m.version=x;let d=s.get(f);d&&e.remove(d),s.set(f,m)}function u(f){let p=s.get(f);if(p){let h=f.index;h!==null&&p.version<h.version&&l(f)}else l(f);return s.get(f)}return{get:a,update:c,getWireframeAttribute:u}}function l_(n,e,t){let i;function r(p){i=p}let s,o;function a(p){s=p.type,o=p.bytesPerElement}function c(p,h){n.drawElements(i,h,s,p*o),t.update(h,i,1)}function l(p,h,g){g!==0&&(n.drawElementsInstanced(i,h,s,p*o,g),t.update(h,i,g))}function u(p,h,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,s,p,0,g);let m=0;for(let d=0;d<g;d++)m+=h[d];t.update(m,i,1)}function f(p,h,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<p.length;d++)l(p[d]/o,h[d],x[d]);else{m.multiDrawElementsInstancedWEBGL(i,h,0,s,p,0,x,0,g);let d=0;for(let _=0;_<g;_++)d+=h[_]*x[_];t.update(d,i,1)}}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function h_(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function u_(n,e,t){let i=new WeakMap,r=new ut;function s(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0,p=i.get(a);if(p===void 0||p.count!==f){let w=function(){A.dispose(),i.delete(a),a.removeEventListener("dispose",w)};p!==void 0&&p.texture.dispose();let h=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],y=0;h===!0&&(y=1),g===!0&&(y=2),x===!0&&(y=3);let v=a.attributes.position.count*y,b=1;v>e.maxTextureSize&&(b=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let M=new Float32Array(v*b*4*f),A=new Da(M,v,b,f);A.type=fi,A.needsUpdate=!0;let S=y*4;for(let E=0;E<f;E++){let T=m[E],R=d[E],C=_[E],P=v*b*4*E;for(let U=0;U<T.count;U++){let O=U*S;h===!0&&(r.fromBufferAttribute(T,U),M[P+O+0]=r.x,M[P+O+1]=r.y,M[P+O+2]=r.z,M[P+O+3]=0),g===!0&&(r.fromBufferAttribute(R,U),M[P+O+4]=r.x,M[P+O+5]=r.y,M[P+O+6]=r.z,M[P+O+7]=0),x===!0&&(r.fromBufferAttribute(C,U),M[P+O+8]=r.x,M[P+O+9]=r.y,M[P+O+10]=r.z,M[P+O+11]=C.itemSize===4?r.w:1)}}p={count:f,texture:A,size:new Ee(v,b)},i.set(a,p),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let h=0;for(let x=0;x<l.length;x++)h+=l[x];let g=a.morphTargetsRelative?1:1-h;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",p.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",p.size)}return{update:s}}function f_(n,e,t,i){let r=new WeakMap;function s(c){let l=i.render.frame,u=c.geometry,f=e.get(c,u);if(r.get(f)!==l&&(e.update(f),r.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){let p=c.skeleton;r.get(p)!==l&&(p.update(),r.set(p,l))}return f}function o(){r=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:o}}var Q0=new Hn,U0=new za(1,1),em=new Da,tm=new Fa,nm=new ka,N0=[],B0=[],O0=new Float32Array(16),k0=new Float32Array(9),H0=new Float32Array(4);function Ho(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=N0[r];if(s===void 0&&(s=new Float32Array(r),N0[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function on(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function an(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Bh(n,e){let t=B0[e];t===void 0&&(t=new Int32Array(e),B0[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function d_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function p_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;n.uniform2fv(this.addr,e),an(t,e)}}function m_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(on(t,e))return;n.uniform3fv(this.addr,e),an(t,e)}}function g_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;n.uniform4fv(this.addr,e),an(t,e)}}function x_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(on(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),an(t,e)}else{if(on(t,i))return;H0.set(i),n.uniformMatrix2fv(this.addr,!1,H0),an(t,i)}}function v_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(on(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),an(t,e)}else{if(on(t,i))return;k0.set(i),n.uniformMatrix3fv(this.addr,!1,k0),an(t,i)}}function y_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(on(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),an(t,e)}else{if(on(t,i))return;O0.set(i),n.uniformMatrix4fv(this.addr,!1,O0),an(t,i)}}function __(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function b_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;n.uniform2iv(this.addr,e),an(t,e)}}function M_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(on(t,e))return;n.uniform3iv(this.addr,e),an(t,e)}}function E_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;n.uniform4iv(this.addr,e),an(t,e)}}function w_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function S_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;n.uniform2uiv(this.addr,e),an(t,e)}}function T_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(on(t,e))return;n.uniform3uiv(this.addr,e),an(t,e)}}function A_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;n.uniform4uiv(this.addr,e),an(t,e)}}function R_(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(U0.compareFunction=Uf,s=U0):s=Q0,t.setTexture2D(e||s,r)}function C_(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||tm,r)}function I_(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||nm,r)}function P_(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||em,r)}function L_(n){switch(n){case 5126:return d_;case 35664:return p_;case 35665:return m_;case 35666:return g_;case 35674:return x_;case 35675:return v_;case 35676:return y_;case 5124:case 35670:return __;case 35667:case 35671:return b_;case 35668:case 35672:return M_;case 35669:case 35673:return E_;case 5125:return w_;case 36294:return S_;case 36295:return T_;case 36296:return A_;case 35678:case 36198:case 36298:case 36306:case 35682:return R_;case 35679:case 36299:case 36307:return C_;case 35680:case 36300:case 36308:case 36293:return I_;case 36289:case 36303:case 36311:case 36292:return P_}}function D_(n,e){n.uniform1fv(this.addr,e)}function F_(n,e){let t=Ho(e,this.size,2);n.uniform2fv(this.addr,t)}function U_(n,e){let t=Ho(e,this.size,3);n.uniform3fv(this.addr,t)}function N_(n,e){let t=Ho(e,this.size,4);n.uniform4fv(this.addr,t)}function B_(n,e){let t=Ho(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function O_(n,e){let t=Ho(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function k_(n,e){let t=Ho(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function H_(n,e){n.uniform1iv(this.addr,e)}function z_(n,e){n.uniform2iv(this.addr,e)}function V_(n,e){n.uniform3iv(this.addr,e)}function G_(n,e){n.uniform4iv(this.addr,e)}function W_(n,e){n.uniform1uiv(this.addr,e)}function X_(n,e){n.uniform2uiv(this.addr,e)}function q_(n,e){n.uniform3uiv(this.addr,e)}function Y_(n,e){n.uniform4uiv(this.addr,e)}function Z_(n,e,t){let i=this.cache,r=e.length,s=Bh(t,r);on(i,s)||(n.uniform1iv(this.addr,s),an(i,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||Q0,s[o])}function $_(n,e,t){let i=this.cache,r=e.length,s=Bh(t,r);on(i,s)||(n.uniform1iv(this.addr,s),an(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||tm,s[o])}function K_(n,e,t){let i=this.cache,r=e.length,s=Bh(t,r);on(i,s)||(n.uniform1iv(this.addr,s),an(i,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||nm,s[o])}function J_(n,e,t){let i=this.cache,r=e.length,s=Bh(t,r);on(i,s)||(n.uniform1iv(this.addr,s),an(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||em,s[o])}function j_(n){switch(n){case 5126:return D_;case 35664:return F_;case 35665:return U_;case 35666:return N_;case 35674:return B_;case 35675:return O_;case 35676:return k_;case 5124:case 35670:return H_;case 35667:case 35671:return z_;case 35668:case 35672:return V_;case 35669:case 35673:return G_;case 5125:return W_;case 36294:return X_;case 36295:return q_;case 36296:return Y_;case 35678:case 36198:case 36298:case 36306:case 35682:return Z_;case 35679:case 36299:case 36307:return $_;case 35680:case 36300:case 36308:case 36293:return K_;case 36289:case 36303:case 36311:case 36292:return J_}}var Kf=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=L_(t.type)}},Jf=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=j_(t.type)}},jf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],i)}}},$f=/(\w+)(\])?(\[|\.)?/g;function z0(n,e){n.seq.push(e),n.map[e.id]=e}function Q_(n,e,t){let i=n.name,r=i.length;for($f.lastIndex=0;;){let s=$f.exec(i),o=$f.lastIndex,a=s[1],c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){z0(t,l===void 0?new Kf(a,n,e):new Jf(a,n,e));break}else{let f=t.map[a];f===void 0&&(f=new jf(a),z0(t,f)),t=f}}}var Oo=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);Q_(s,o,this)}}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&i.push(o)}return i}};function V0(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var eb=37297,tb=0;function nb(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var G0=new lt;function ib(n){xt._getMatrix(G0,xt.workingColorSpace,n);let e=`mat3( ${G0.elements.map(t=>t.toFixed(4))} )`;switch(xt.getTransfer(n)){case Ia:return[e,"LinearTransferOETF"];case Mt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function W0(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+nb(n.getShaderSource(e),a)}else return s}function rb(n,e){let t=ib(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function sb(n,e){let t;switch(e){case s0:t="Linear";break;case o0:t="Reinhard";break;case a0:t="Cineon";break;case c0:t="ACESFilmic";break;case Yl:t="AgX";break;case h0:t="Neutral";break;case l0:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Uh=new H;function ob(){xt.getLuminanceCoefficients(Uh);let n=Uh.x.toFixed(4),e=Uh.y.toFixed(4),t=Uh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ab(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ac).join(`
`)}function cb(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function lb(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),o=s.name,a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function ac(n){return n!==""}function X0(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function q0(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var hb=/^[ \t]*#include +<([\w\d./]+)>/gm;function Qf(n){return n.replace(hb,fb)}var ub=new Map;function fb(n,e){let t=ot[e];if(t===void 0){let i=ub.get(e);if(i!==void 0)t=ot[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Qf(t)}var db=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Y0(n){return n.replace(db,pb)}function pb(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Z0(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function mb(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Qa?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===zp?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===er&&(e="SHADOWMAP_TYPE_VSM"),e}function gb(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Us:case Ns:e="ENVMAP_TYPE_CUBE";break;case ec:e="ENVMAP_TYPE_CUBE_UV";break}return e}function xb(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Ns:e="ENVMAP_MODE_REFRACTION";break}return e}function vb(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case ql:e="ENVMAP_BLENDING_MULTIPLY";break;case i0:e="ENVMAP_BLENDING_MIX";break;case r0:e="ENVMAP_BLENDING_ADD";break}return e}function yb(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function _b(n,e,t,i){let r=n.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,c=mb(t),l=gb(t),u=xb(t),f=vb(t),p=yb(t),h=ab(t),g=cb(s),x=r.createProgram(),m,d,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ac).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ac).join(`
`),d.length>0&&(d+=`
`)):(m=[Z0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ac).join(`
`),d=[Z0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Er?"#define TONE_MAPPING":"",t.toneMapping!==Er?ot.tonemapping_pars_fragment:"",t.toneMapping!==Er?sb("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ot.colorspace_pars_fragment,rb("linearToOutputTexel",t.outputColorSpace),ob(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ac).join(`
`)),o=Qf(o),o=X0(o,t),o=q0(o,t),a=Qf(a),a=X0(a,t),a=q0(a,t),o=Y0(o),a=Y0(a),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",t.glslVersion===Nf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Nf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let y=_+m+o,v=_+d+a,b=V0(r,r.VERTEX_SHADER,y),M=V0(r,r.FRAGMENT_SHADER,v);r.attachShader(x,b),r.attachShader(x,M),t.index0AttributeName!==void 0?r.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function A(T){if(n.debug.checkShaderErrors){let R=r.getProgramInfoLog(x)||"",C=r.getShaderInfoLog(b)||"",P=r.getShaderInfoLog(M)||"",U=R.trim(),O=C.trim(),G=P.trim(),D=!0,z=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(D=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,x,b,M);else{let F=W0(r,b,"vertex"),L=W0(r,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+U+`
`+F+`
`+L)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(O===""||G==="")&&(z=!1);z&&(T.diagnostics={runnable:D,programLog:U,vertexShader:{log:O,prefix:m},fragmentShader:{log:G,prefix:d}})}r.deleteShader(b),r.deleteShader(M),S=new Oo(r,x),w=lb(r,x)}let S;this.getUniforms=function(){return S===void 0&&A(this),S};let w;this.getAttributes=function(){return w===void 0&&A(this),w};let E=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=r.getProgramParameter(x,eb)),E},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=tb++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=b,this.fragmentShader=M,this}var bb=0,ed=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new td(e),t.set(e,i)),i}},td=class{constructor(e){this.id=bb++,this.code=e,this.usedTimes=0}};function Mb(n,e,t,i,r,s,o){let a=new Na,c=new ed,l=new Set,u=[],f=r.logarithmicDepthBuffer,p=r.vertexTextures,h=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(w){return l.add(w),w===0?"uv":`uv${w}`}function m(w,E,T,R,C){let P=R.fog,U=C.geometry,O=w.isMeshStandardMaterial?R.environment:null,G=(w.isMeshStandardMaterial?t:e).get(w.envMap||O),D=G&&G.mapping===ec?G.image.height:null,z=g[w.type];w.precision!==null&&(h=r.getMaxPrecision(w.precision),h!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",h,"instead."));let F=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,L=F!==void 0?F.length:0,V=0;U.morphAttributes.position!==void 0&&(V=1),U.morphAttributes.normal!==void 0&&(V=2),U.morphAttributes.color!==void 0&&(V=3);let W,ie,oe,Y;if(z){let Ke=nr[z];W=Ke.vertexShader,ie=Ke.fragmentShader}else W=w.vertexShader,ie=w.fragmentShader,c.update(w),oe=c.getVertexShaderID(w),Y=c.getFragmentShaderID(w);let K=n.getRenderTarget(),pe=n.state.buffers.depth.getReversed(),be=C.isInstancedMesh===!0,_e=C.isBatchedMesh===!0,Ie=!!w.map,Ge=!!w.matcap,B=!!G,q=!!w.aoMap,$=!!w.lightMap,ee=!!w.bumpMap,J=!!w.normalMap,ae=!!w.displacementMap,se=!!w.emissiveMap,ce=!!w.metalnessMap,ge=!!w.roughnessMap,Me=w.anisotropy>0,N=w.clearcoat>0,I=w.dispersion>0,X=w.iridescence>0,Q=w.sheen>0,ue=w.transmission>0,Z=Me&&!!w.anisotropyMap,me=N&&!!w.clearcoatMap,fe=N&&!!w.clearcoatNormalMap,re=N&&!!w.clearcoatRoughnessMap,ne=X&&!!w.iridescenceMap,te=X&&!!w.iridescenceThicknessMap,de=Q&&!!w.sheenColorMap,ve=Q&&!!w.sheenRoughnessMap,Re=!!w.specularMap,Ae=!!w.specularColorMap,Ne=!!w.specularIntensityMap,j=ue&&!!w.transmissionMap,we=ue&&!!w.thicknessMap,Ce=!!w.gradientMap,Be=!!w.alphaMap,Te=w.alphaTest>0,Se=!!w.alphaHash,Le=!!w.extensions,Fe=Er;w.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(Fe=n.toneMapping);let qe={shaderID:z,shaderType:w.type,shaderName:w.name,vertexShader:W,fragmentShader:ie,defines:w.defines,customVertexShaderID:oe,customFragmentShaderID:Y,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:h,batching:_e,batchingColor:_e&&C._colorsTexture!==null,instancing:be,instancingColor:be&&C.instanceColor!==null,instancingMorph:be&&C.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:K===null?n.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:Es,alphaToCoverage:!!w.alphaToCoverage,map:Ie,matcap:Ge,envMap:B,envMapMode:B&&G.mapping,envMapCubeUVHeight:D,aoMap:q,lightMap:$,bumpMap:ee,normalMap:J,displacementMap:p&&ae,emissiveMap:se,normalMapObjectSpace:J&&w.normalMapType===d0,normalMapTangentSpace:J&&w.normalMapType===Ph,metalnessMap:ce,roughnessMap:ge,anisotropy:Me,anisotropyMap:Z,clearcoat:N,clearcoatMap:me,clearcoatNormalMap:fe,clearcoatRoughnessMap:re,dispersion:I,iridescence:X,iridescenceMap:ne,iridescenceThicknessMap:te,sheen:Q,sheenColorMap:de,sheenRoughnessMap:ve,specularMap:Re,specularColorMap:Ae,specularIntensityMap:Ne,transmission:ue,transmissionMap:j,thicknessMap:we,gradientMap:Ce,opaque:w.transparent===!1&&w.blending===bs&&w.alphaToCoverage===!1,alphaMap:Be,alphaTest:Te,alphaHash:Se,combine:w.combine,mapUv:Ie&&x(w.map.channel),aoMapUv:q&&x(w.aoMap.channel),lightMapUv:$&&x(w.lightMap.channel),bumpMapUv:ee&&x(w.bumpMap.channel),normalMapUv:J&&x(w.normalMap.channel),displacementMapUv:ae&&x(w.displacementMap.channel),emissiveMapUv:se&&x(w.emissiveMap.channel),metalnessMapUv:ce&&x(w.metalnessMap.channel),roughnessMapUv:ge&&x(w.roughnessMap.channel),anisotropyMapUv:Z&&x(w.anisotropyMap.channel),clearcoatMapUv:me&&x(w.clearcoatMap.channel),clearcoatNormalMapUv:fe&&x(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:re&&x(w.clearcoatRoughnessMap.channel),iridescenceMapUv:ne&&x(w.iridescenceMap.channel),iridescenceThicknessMapUv:te&&x(w.iridescenceThicknessMap.channel),sheenColorMapUv:de&&x(w.sheenColorMap.channel),sheenRoughnessMapUv:ve&&x(w.sheenRoughnessMap.channel),specularMapUv:Re&&x(w.specularMap.channel),specularColorMapUv:Ae&&x(w.specularColorMap.channel),specularIntensityMapUv:Ne&&x(w.specularIntensityMap.channel),transmissionMapUv:j&&x(w.transmissionMap.channel),thicknessMapUv:we&&x(w.thicknessMap.channel),alphaMapUv:Be&&x(w.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(J||Me),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!U.attributes.uv&&(Ie||Be),fog:!!P,useFog:w.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:pe,skinning:C.isSkinnedMesh===!0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:L,morphTextureStride:V,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:n.shadowMap.enabled&&T.length>0,shadowMapType:n.shadowMap.type,toneMapping:Fe,decodeVideoTexture:Ie&&w.map.isVideoTexture===!0&&xt.getTransfer(w.map.colorSpace)===Mt,decodeVideoTextureEmissive:se&&w.emissiveMap.isVideoTexture===!0&&xt.getTransfer(w.emissiveMap.colorSpace)===Mt,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===nn,flipSided:w.side===_n,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Le&&w.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Le&&w.extensions.multiDraw===!0||_e)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return qe.vertexUv1s=l.has(1),qe.vertexUv2s=l.has(2),qe.vertexUv3s=l.has(3),l.clear(),qe}function d(w){let E=[];if(w.shaderID?E.push(w.shaderID):(E.push(w.customVertexShaderID),E.push(w.customFragmentShaderID)),w.defines!==void 0)for(let T in w.defines)E.push(T),E.push(w.defines[T]);return w.isRawShaderMaterial===!1&&(_(E,w),y(E,w),E.push(n.outputColorSpace)),E.push(w.customProgramCacheKey),E.join()}function _(w,E){w.push(E.precision),w.push(E.outputColorSpace),w.push(E.envMapMode),w.push(E.envMapCubeUVHeight),w.push(E.mapUv),w.push(E.alphaMapUv),w.push(E.lightMapUv),w.push(E.aoMapUv),w.push(E.bumpMapUv),w.push(E.normalMapUv),w.push(E.displacementMapUv),w.push(E.emissiveMapUv),w.push(E.metalnessMapUv),w.push(E.roughnessMapUv),w.push(E.anisotropyMapUv),w.push(E.clearcoatMapUv),w.push(E.clearcoatNormalMapUv),w.push(E.clearcoatRoughnessMapUv),w.push(E.iridescenceMapUv),w.push(E.iridescenceThicknessMapUv),w.push(E.sheenColorMapUv),w.push(E.sheenRoughnessMapUv),w.push(E.specularMapUv),w.push(E.specularColorMapUv),w.push(E.specularIntensityMapUv),w.push(E.transmissionMapUv),w.push(E.thicknessMapUv),w.push(E.combine),w.push(E.fogExp2),w.push(E.sizeAttenuation),w.push(E.morphTargetsCount),w.push(E.morphAttributeCount),w.push(E.numDirLights),w.push(E.numPointLights),w.push(E.numSpotLights),w.push(E.numSpotLightMaps),w.push(E.numHemiLights),w.push(E.numRectAreaLights),w.push(E.numDirLightShadows),w.push(E.numPointLightShadows),w.push(E.numSpotLightShadows),w.push(E.numSpotLightShadowsWithMaps),w.push(E.numLightProbes),w.push(E.shadowMapType),w.push(E.toneMapping),w.push(E.numClippingPlanes),w.push(E.numClipIntersection),w.push(E.depthPacking)}function y(w,E){a.disableAll(),E.supportsVertexTextures&&a.enable(0),E.instancing&&a.enable(1),E.instancingColor&&a.enable(2),E.instancingMorph&&a.enable(3),E.matcap&&a.enable(4),E.envMap&&a.enable(5),E.normalMapObjectSpace&&a.enable(6),E.normalMapTangentSpace&&a.enable(7),E.clearcoat&&a.enable(8),E.iridescence&&a.enable(9),E.alphaTest&&a.enable(10),E.vertexColors&&a.enable(11),E.vertexAlphas&&a.enable(12),E.vertexUv1s&&a.enable(13),E.vertexUv2s&&a.enable(14),E.vertexUv3s&&a.enable(15),E.vertexTangents&&a.enable(16),E.anisotropy&&a.enable(17),E.alphaHash&&a.enable(18),E.batching&&a.enable(19),E.dispersion&&a.enable(20),E.batchingColor&&a.enable(21),E.gradientMap&&a.enable(22),w.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),w.push(a.mask)}function v(w){let E=g[w.type],T;if(E){let R=nr[E];T=Lh.clone(R.uniforms)}else T=w.uniforms;return T}function b(w,E){let T;for(let R=0,C=u.length;R<C;R++){let P=u[R];if(P.cacheKey===E){T=P,++T.usedTimes;break}}return T===void 0&&(T=new _b(n,E,w,s),u.push(T)),T}function M(w){if(--w.usedTimes===0){let E=u.indexOf(w);u[E]=u[u.length-1],u.pop(),w.destroy()}}function A(w){c.remove(w)}function S(){c.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:v,acquireProgram:b,releaseProgram:M,releaseShaderCache:A,programs:u,dispose:S}}function Eb(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,c){n.get(o)[a]=c}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function wb(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function $0(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function K0(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(f,p,h,g,x,m){let d=n[e];return d===void 0?(d={id:f.id,object:f,geometry:p,material:h,groupOrder:g,renderOrder:f.renderOrder,z:x,group:m},n[e]=d):(d.id=f.id,d.object=f,d.geometry=p,d.material=h,d.groupOrder=g,d.renderOrder=f.renderOrder,d.z=x,d.group=m),e++,d}function a(f,p,h,g,x,m){let d=o(f,p,h,g,x,m);h.transmission>0?i.push(d):h.transparent===!0?r.push(d):t.push(d)}function c(f,p,h,g,x,m){let d=o(f,p,h,g,x,m);h.transmission>0?i.unshift(d):h.transparent===!0?r.unshift(d):t.unshift(d)}function l(f,p){t.length>1&&t.sort(f||wb),i.length>1&&i.sort(p||$0),r.length>1&&r.sort(p||$0)}function u(){for(let f=e,p=n.length;f<p;f++){let h=n[f];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:a,unshift:c,finish:u,sort:l}}function Sb(){let n=new WeakMap;function e(i,r){let s=n.get(i),o;return s===void 0?(o=new K0,n.set(i,[o])):r>=s.length?(o=new K0,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function Tb(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new H,color:new Ue};break;case"SpotLight":t={position:new H,direction:new H,color:new Ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new H,color:new Ue,distance:0,decay:0};break;case"HemisphereLight":t={direction:new H,skyColor:new Ue,groundColor:new Ue};break;case"RectAreaLight":t={color:new Ue,position:new H,halfWidth:new H,halfHeight:new H};break}return n[e.id]=t,t}}}function Ab(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var Rb=0;function Cb(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Ib(n){let e=new Tb,t=Ab(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new H);let r=new H,s=new He,o=new He;function a(l){let u=0,f=0,p=0;for(let w=0;w<9;w++)i.probe[w].set(0,0,0);let h=0,g=0,x=0,m=0,d=0,_=0,y=0,v=0,b=0,M=0,A=0;l.sort(Cb);for(let w=0,E=l.length;w<E;w++){let T=l[w],R=T.color,C=T.intensity,P=T.distance,U=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)u+=R.r*C,f+=R.g*C,p+=R.b*C;else if(T.isLightProbe){for(let O=0;O<9;O++)i.probe[O].addScaledVector(T.sh.coefficients[O],C);A++}else if(T.isDirectionalLight){let O=e.get(T);if(O.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let G=T.shadow,D=t.get(T);D.shadowIntensity=G.intensity,D.shadowBias=G.bias,D.shadowNormalBias=G.normalBias,D.shadowRadius=G.radius,D.shadowMapSize=G.mapSize,i.directionalShadow[h]=D,i.directionalShadowMap[h]=U,i.directionalShadowMatrix[h]=T.shadow.matrix,_++}i.directional[h]=O,h++}else if(T.isSpotLight){let O=e.get(T);O.position.setFromMatrixPosition(T.matrixWorld),O.color.copy(R).multiplyScalar(C),O.distance=P,O.coneCos=Math.cos(T.angle),O.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),O.decay=T.decay,i.spot[x]=O;let G=T.shadow;if(T.map&&(i.spotLightMap[b]=T.map,b++,G.updateMatrices(T),T.castShadow&&M++),i.spotLightMatrix[x]=G.matrix,T.castShadow){let D=t.get(T);D.shadowIntensity=G.intensity,D.shadowBias=G.bias,D.shadowNormalBias=G.normalBias,D.shadowRadius=G.radius,D.shadowMapSize=G.mapSize,i.spotShadow[x]=D,i.spotShadowMap[x]=U,v++}x++}else if(T.isRectAreaLight){let O=e.get(T);O.color.copy(R).multiplyScalar(C),O.halfWidth.set(T.width*.5,0,0),O.halfHeight.set(0,T.height*.5,0),i.rectArea[m]=O,m++}else if(T.isPointLight){let O=e.get(T);if(O.color.copy(T.color).multiplyScalar(T.intensity),O.distance=T.distance,O.decay=T.decay,T.castShadow){let G=T.shadow,D=t.get(T);D.shadowIntensity=G.intensity,D.shadowBias=G.bias,D.shadowNormalBias=G.normalBias,D.shadowRadius=G.radius,D.shadowMapSize=G.mapSize,D.shadowCameraNear=G.camera.near,D.shadowCameraFar=G.camera.far,i.pointShadow[g]=D,i.pointShadowMap[g]=U,i.pointShadowMatrix[g]=T.shadow.matrix,y++}i.point[g]=O,g++}else if(T.isHemisphereLight){let O=e.get(T);O.skyColor.copy(T.color).multiplyScalar(C),O.groundColor.copy(T.groundColor).multiplyScalar(C),i.hemi[d]=O,d++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Oe.LTC_FLOAT_1,i.rectAreaLTC2=Oe.LTC_FLOAT_2):(i.rectAreaLTC1=Oe.LTC_HALF_1,i.rectAreaLTC2=Oe.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=p;let S=i.hash;(S.directionalLength!==h||S.pointLength!==g||S.spotLength!==x||S.rectAreaLength!==m||S.hemiLength!==d||S.numDirectionalShadows!==_||S.numPointShadows!==y||S.numSpotShadows!==v||S.numSpotMaps!==b||S.numLightProbes!==A)&&(i.directional.length=h,i.spot.length=x,i.rectArea.length=m,i.point.length=g,i.hemi.length=d,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=v+b-M,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=M,i.numLightProbes=A,S.directionalLength=h,S.pointLength=g,S.spotLength=x,S.rectAreaLength=m,S.hemiLength=d,S.numDirectionalShadows=_,S.numPointShadows=y,S.numSpotShadows=v,S.numSpotMaps=b,S.numLightProbes=A,i.version=Rb++)}function c(l,u){let f=0,p=0,h=0,g=0,x=0,m=u.matrixWorldInverse;for(let d=0,_=l.length;d<_;d++){let y=l[d];if(y.isDirectionalLight){let v=i.directional[f];v.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(m),f++}else if(y.isSpotLight){let v=i.spot[h];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(m),h++}else if(y.isRectAreaLight){let v=i.rectArea[g];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),o.identity(),s.copy(y.matrixWorld),s.premultiply(m),o.extractRotation(s),v.halfWidth.set(y.width*.5,0,0),v.halfHeight.set(0,y.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){let v=i.point[p];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),p++}else if(y.isHemisphereLight){let v=i.hemi[x];v.direction.setFromMatrixPosition(y.matrixWorld),v.direction.transformDirection(m),x++}}}return{setup:a,setupView:c,state:i}}function J0(n){let e=new Ib(n),t=[],i=[];function r(u){l.camera=u,t.length=0,i.length=0}function s(u){t.push(u)}function o(u){i.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}let l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function Pb(n){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new J0(n),e.set(r,[a])):s>=o.length?(a=new J0(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var Lb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Db=`uniform sampler2D shadow_pass;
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
}`;function Fb(n,e,t){let i=new qr,r=new Ee,s=new Ee,o=new ut,a=new Ja({depthPacking:Ff}),c=new wl,l={},u=t.maxTextureSize,f={[vr]:_n,[_n]:vr,[nn]:nn},p=new _t({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ee},radius:{value:4}},vertexShader:Lb,fragmentShader:Db}),h=p.clone();h.defines.HORIZONTAL_PASS=1;let g=new $e;g.setAttribute("position",new Je(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ze(g,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Qa;let d=this.type;this.render=function(M,A,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;let w=n.getRenderTarget(),E=n.getActiveCubeFace(),T=n.getActiveMipmapLevel(),R=n.state;R.setBlending(Mr),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let C=d!==er&&this.type===er,P=d===er&&this.type!==er;for(let U=0,O=M.length;U<O;U++){let G=M[U],D=G.shadow;if(D===void 0){console.warn("THREE.WebGLShadowMap:",G,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;r.copy(D.mapSize);let z=D.getFrameExtents();if(r.multiply(z),s.copy(D.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/z.x),r.x=s.x*z.x,D.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/z.y),r.y=s.y*z.y,D.mapSize.y=s.y)),D.map===null||C===!0||P===!0){let L=this.type!==er?{minFilter:jn,magFilter:jn}:{};D.map!==null&&D.map.dispose(),D.map=new sn(r.x,r.y,L),D.map.texture.name=G.name+".shadowMap",D.camera.updateProjectionMatrix()}n.setRenderTarget(D.map),n.clear();let F=D.getViewportCount();for(let L=0;L<F;L++){let V=D.getViewport(L);o.set(s.x*V.x,s.y*V.y,s.x*V.z,s.y*V.w),R.viewport(o),D.updateMatrices(G,L),i=D.getFrustum(),v(A,S,D.camera,G,this.type)}D.isPointLightShadow!==!0&&this.type===er&&_(D,S),D.needsUpdate=!1}d=this.type,m.needsUpdate=!1,n.setRenderTarget(w,E,T)};function _(M,A){let S=e.update(x);p.defines.VSM_SAMPLES!==M.blurSamples&&(p.defines.VSM_SAMPLES=M.blurSamples,h.defines.VSM_SAMPLES=M.blurSamples,p.needsUpdate=!0,h.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new sn(r.x,r.y)),p.uniforms.shadow_pass.value=M.map.texture,p.uniforms.resolution.value=M.mapSize,p.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(A,null,S,p,x,null),h.uniforms.shadow_pass.value=M.mapPass.texture,h.uniforms.resolution.value=M.mapSize,h.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(A,null,S,h,x,null)}function y(M,A,S,w){let E=null,T=S.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(T!==void 0)E=T;else if(E=S.isPointLight===!0?c:a,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let R=E.uuid,C=A.uuid,P=l[R];P===void 0&&(P={},l[R]=P);let U=P[C];U===void 0&&(U=E.clone(),P[C]=U,A.addEventListener("dispose",b)),E=U}if(E.visible=A.visible,E.wireframe=A.wireframe,w===er?E.side=A.shadowSide!==null?A.shadowSide:A.side:E.side=A.shadowSide!==null?A.shadowSide:f[A.side],E.alphaMap=A.alphaMap,E.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,E.map=A.map,E.clipShadows=A.clipShadows,E.clippingPlanes=A.clippingPlanes,E.clipIntersection=A.clipIntersection,E.displacementMap=A.displacementMap,E.displacementScale=A.displacementScale,E.displacementBias=A.displacementBias,E.wireframeLinewidth=A.wireframeLinewidth,E.linewidth=A.linewidth,S.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let R=n.properties.get(E);R.light=S}return E}function v(M,A,S,w,E){if(M.visible===!1)return;if(M.layers.test(A.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&E===er)&&(!M.frustumCulled||i.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,M.matrixWorld);let C=e.update(M),P=M.material;if(Array.isArray(P)){let U=C.groups;for(let O=0,G=U.length;O<G;O++){let D=U[O],z=P[D.materialIndex];if(z&&z.visible){let F=y(M,z,w,E);M.onBeforeShadow(n,M,A,S,C,F,D),n.renderBufferDirect(S,null,C,F,M,D),M.onAfterShadow(n,M,A,S,C,F,D)}}}else if(P.visible){let U=y(M,P,w,E);M.onBeforeShadow(n,M,A,S,C,U,null),n.renderBufferDirect(S,null,C,U,M,null),M.onAfterShadow(n,M,A,S,C,U,null)}}let R=M.children;for(let C=0,P=R.length;C<P;C++)v(R[C],A,S,w,E)}function b(M){M.target.removeEventListener("dispose",b);for(let S in l){let w=l[S],E=M.target.uuid;E in w&&(w[E].dispose(),delete w[E])}}}var Ub={[kl]:Hl,[zl]:Wl,[Vl]:Xl,[Ms]:Gl,[Hl]:kl,[Wl]:zl,[Xl]:Vl,[Gl]:Ms};function Nb(n,e){function t(){let j=!1,we=new ut,Ce=null,Be=new ut(0,0,0,0);return{setMask:function(Te){Ce!==Te&&!j&&(n.colorMask(Te,Te,Te,Te),Ce=Te)},setLocked:function(Te){j=Te},setClear:function(Te,Se,Le,Fe,qe){qe===!0&&(Te*=Fe,Se*=Fe,Le*=Fe),we.set(Te,Se,Le,Fe),Be.equals(we)===!1&&(n.clearColor(Te,Se,Le,Fe),Be.copy(we))},reset:function(){j=!1,Ce=null,Be.set(-1,0,0,0)}}}function i(){let j=!1,we=!1,Ce=null,Be=null,Te=null;return{setReversed:function(Se){if(we!==Se){let Le=e.get("EXT_clip_control");Se?Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.ZERO_TO_ONE_EXT):Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.NEGATIVE_ONE_TO_ONE_EXT),we=Se;let Fe=Te;Te=null,this.setClear(Fe)}},getReversed:function(){return we},setTest:function(Se){Se?K(n.DEPTH_TEST):pe(n.DEPTH_TEST)},setMask:function(Se){Ce!==Se&&!j&&(n.depthMask(Se),Ce=Se)},setFunc:function(Se){if(we&&(Se=Ub[Se]),Be!==Se){switch(Se){case kl:n.depthFunc(n.NEVER);break;case Hl:n.depthFunc(n.ALWAYS);break;case zl:n.depthFunc(n.LESS);break;case Ms:n.depthFunc(n.LEQUAL);break;case Vl:n.depthFunc(n.EQUAL);break;case Gl:n.depthFunc(n.GEQUAL);break;case Wl:n.depthFunc(n.GREATER);break;case Xl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Be=Se}},setLocked:function(Se){j=Se},setClear:function(Se){Te!==Se&&(we&&(Se=1-Se),n.clearDepth(Se),Te=Se)},reset:function(){j=!1,Ce=null,Be=null,Te=null,we=!1}}}function r(){let j=!1,we=null,Ce=null,Be=null,Te=null,Se=null,Le=null,Fe=null,qe=null;return{setTest:function(Ke){j||(Ke?K(n.STENCIL_TEST):pe(n.STENCIL_TEST))},setMask:function(Ke){we!==Ke&&!j&&(n.stencilMask(Ke),we=Ke)},setFunc:function(Ke,Rt,Ht){(Ce!==Ke||Be!==Rt||Te!==Ht)&&(n.stencilFunc(Ke,Rt,Ht),Ce=Ke,Be=Rt,Te=Ht)},setOp:function(Ke,Rt,Ht){(Se!==Ke||Le!==Rt||Fe!==Ht)&&(n.stencilOp(Ke,Rt,Ht),Se=Ke,Le=Rt,Fe=Ht)},setLocked:function(Ke){j=Ke},setClear:function(Ke){qe!==Ke&&(n.clearStencil(Ke),qe=Ke)},reset:function(){j=!1,we=null,Ce=null,Be=null,Te=null,Se=null,Le=null,Fe=null,qe=null}}}let s=new t,o=new i,a=new r,c=new WeakMap,l=new WeakMap,u={},f={},p=new WeakMap,h=[],g=null,x=!1,m=null,d=null,_=null,y=null,v=null,b=null,M=null,A=new Ue(0,0,0),S=0,w=!1,E=null,T=null,R=null,C=null,P=null,U=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,G=0,D=n.getParameter(n.VERSION);D.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(D)[1]),O=G>=1):D.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(D)[1]),O=G>=2);let z=null,F={},L=n.getParameter(n.SCISSOR_BOX),V=n.getParameter(n.VIEWPORT),W=new ut().fromArray(L),ie=new ut().fromArray(V);function oe(j,we,Ce,Be){let Te=new Uint8Array(4),Se=n.createTexture();n.bindTexture(j,Se),n.texParameteri(j,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(j,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Le=0;Le<Ce;Le++)j===n.TEXTURE_3D||j===n.TEXTURE_2D_ARRAY?n.texImage3D(we,0,n.RGBA,1,1,Be,0,n.RGBA,n.UNSIGNED_BYTE,Te):n.texImage2D(we+Le,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Te);return Se}let Y={};Y[n.TEXTURE_2D]=oe(n.TEXTURE_2D,n.TEXTURE_2D,1),Y[n.TEXTURE_CUBE_MAP]=oe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[n.TEXTURE_2D_ARRAY]=oe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Y[n.TEXTURE_3D]=oe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),K(n.DEPTH_TEST),o.setFunc(Ms),ee(!1),J(wf),K(n.CULL_FACE),q(Mr);function K(j){u[j]!==!0&&(n.enable(j),u[j]=!0)}function pe(j){u[j]!==!1&&(n.disable(j),u[j]=!1)}function be(j,we){return f[j]!==we?(n.bindFramebuffer(j,we),f[j]=we,j===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=we),j===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=we),!0):!1}function _e(j,we){let Ce=h,Be=!1;if(j){Ce=p.get(we),Ce===void 0&&(Ce=[],p.set(we,Ce));let Te=j.textures;if(Ce.length!==Te.length||Ce[0]!==n.COLOR_ATTACHMENT0){for(let Se=0,Le=Te.length;Se<Le;Se++)Ce[Se]=n.COLOR_ATTACHMENT0+Se;Ce.length=Te.length,Be=!0}}else Ce[0]!==n.BACK&&(Ce[0]=n.BACK,Be=!0);Be&&n.drawBuffers(Ce)}function Ie(j){return g!==j?(n.useProgram(j),g=j,!0):!1}let Ge={[Wr]:n.FUNC_ADD,[Vp]:n.FUNC_SUBTRACT,[Gp]:n.FUNC_REVERSE_SUBTRACT};Ge[Wp]=n.MIN,Ge[Xp]=n.MAX;let B={[qp]:n.ZERO,[Yp]:n.ONE,[Bl]:n.SRC_COLOR,[ll]:n.SRC_ALPHA,[jp]:n.SRC_ALPHA_SATURATE,[Ol]:n.DST_COLOR,[$p]:n.DST_ALPHA,[Zp]:n.ONE_MINUS_SRC_COLOR,[hl]:n.ONE_MINUS_SRC_ALPHA,[Jp]:n.ONE_MINUS_DST_COLOR,[Kp]:n.ONE_MINUS_DST_ALPHA,[Qp]:n.CONSTANT_COLOR,[e0]:n.ONE_MINUS_CONSTANT_COLOR,[t0]:n.CONSTANT_ALPHA,[n0]:n.ONE_MINUS_CONSTANT_ALPHA};function q(j,we,Ce,Be,Te,Se,Le,Fe,qe,Ke){if(j===Mr){x===!0&&(pe(n.BLEND),x=!1);return}if(x===!1&&(K(n.BLEND),x=!0),j!==Nl){if(j!==m||Ke!==w){if((d!==Wr||v!==Wr)&&(n.blendEquation(n.FUNC_ADD),d=Wr,v=Wr),Ke)switch(j){case bs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Fs:n.blendFunc(n.ONE,n.ONE);break;case Sf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Tf:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",j);break}else switch(j){case bs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Fs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Sf:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Tf:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",j);break}_=null,y=null,b=null,M=null,A.set(0,0,0),S=0,m=j,w=Ke}return}Te=Te||we,Se=Se||Ce,Le=Le||Be,(we!==d||Te!==v)&&(n.blendEquationSeparate(Ge[we],Ge[Te]),d=we,v=Te),(Ce!==_||Be!==y||Se!==b||Le!==M)&&(n.blendFuncSeparate(B[Ce],B[Be],B[Se],B[Le]),_=Ce,y=Be,b=Se,M=Le),(Fe.equals(A)===!1||qe!==S)&&(n.blendColor(Fe.r,Fe.g,Fe.b,qe),A.copy(Fe),S=qe),m=j,w=!1}function $(j,we){j.side===nn?pe(n.CULL_FACE):K(n.CULL_FACE);let Ce=j.side===_n;we&&(Ce=!Ce),ee(Ce),j.blending===bs&&j.transparent===!1?q(Mr):q(j.blending,j.blendEquation,j.blendSrc,j.blendDst,j.blendEquationAlpha,j.blendSrcAlpha,j.blendDstAlpha,j.blendColor,j.blendAlpha,j.premultipliedAlpha),o.setFunc(j.depthFunc),o.setTest(j.depthTest),o.setMask(j.depthWrite),s.setMask(j.colorWrite);let Be=j.stencilWrite;a.setTest(Be),Be&&(a.setMask(j.stencilWriteMask),a.setFunc(j.stencilFunc,j.stencilRef,j.stencilFuncMask),a.setOp(j.stencilFail,j.stencilZFail,j.stencilZPass)),se(j.polygonOffset,j.polygonOffsetFactor,j.polygonOffsetUnits),j.alphaToCoverage===!0?K(n.SAMPLE_ALPHA_TO_COVERAGE):pe(n.SAMPLE_ALPHA_TO_COVERAGE)}function ee(j){E!==j&&(j?n.frontFace(n.CW):n.frontFace(n.CCW),E=j)}function J(j){j!==kp?(K(n.CULL_FACE),j!==T&&(j===wf?n.cullFace(n.BACK):j===Hp?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):pe(n.CULL_FACE),T=j}function ae(j){j!==R&&(O&&n.lineWidth(j),R=j)}function se(j,we,Ce){j?(K(n.POLYGON_OFFSET_FILL),(C!==we||P!==Ce)&&(n.polygonOffset(we,Ce),C=we,P=Ce)):pe(n.POLYGON_OFFSET_FILL)}function ce(j){j?K(n.SCISSOR_TEST):pe(n.SCISSOR_TEST)}function ge(j){j===void 0&&(j=n.TEXTURE0+U-1),z!==j&&(n.activeTexture(j),z=j)}function Me(j,we,Ce){Ce===void 0&&(z===null?Ce=n.TEXTURE0+U-1:Ce=z);let Be=F[Ce];Be===void 0&&(Be={type:void 0,texture:void 0},F[Ce]=Be),(Be.type!==j||Be.texture!==we)&&(z!==Ce&&(n.activeTexture(Ce),z=Ce),n.bindTexture(j,we||Y[j]),Be.type=j,Be.texture=we)}function N(){let j=F[z];j!==void 0&&j.type!==void 0&&(n.bindTexture(j.type,null),j.type=void 0,j.texture=void 0)}function I(){try{n.compressedTexImage2D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function X(){try{n.compressedTexImage3D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Q(){try{n.texSubImage2D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function ue(){try{n.texSubImage3D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function Z(){try{n.compressedTexSubImage2D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function me(){try{n.compressedTexSubImage3D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function fe(){try{n.texStorage2D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function re(){try{n.texStorage3D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function ne(){try{n.texImage2D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function te(){try{n.texImage3D(...arguments)}catch(j){console.error("THREE.WebGLState:",j)}}function de(j){W.equals(j)===!1&&(n.scissor(j.x,j.y,j.z,j.w),W.copy(j))}function ve(j){ie.equals(j)===!1&&(n.viewport(j.x,j.y,j.z,j.w),ie.copy(j))}function Re(j,we){let Ce=l.get(we);Ce===void 0&&(Ce=new WeakMap,l.set(we,Ce));let Be=Ce.get(j);Be===void 0&&(Be=n.getUniformBlockIndex(we,j.name),Ce.set(j,Be))}function Ae(j,we){let Be=l.get(we).get(j);c.get(we)!==Be&&(n.uniformBlockBinding(we,Be,j.__bindingPointIndex),c.set(we,Be))}function Ne(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},z=null,F={},f={},p=new WeakMap,h=[],g=null,x=!1,m=null,d=null,_=null,y=null,v=null,b=null,M=null,A=new Ue(0,0,0),S=0,w=!1,E=null,T=null,R=null,C=null,P=null,W.set(0,0,n.canvas.width,n.canvas.height),ie.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:K,disable:pe,bindFramebuffer:be,drawBuffers:_e,useProgram:Ie,setBlending:q,setMaterial:$,setFlipSided:ee,setCullFace:J,setLineWidth:ae,setPolygonOffset:se,setScissorTest:ce,activeTexture:ge,bindTexture:Me,unbindTexture:N,compressedTexImage2D:I,compressedTexImage3D:X,texImage2D:ne,texImage3D:te,updateUBOMapping:Re,uniformBlockBinding:Ae,texStorage2D:fe,texStorage3D:re,texSubImage2D:Q,texSubImage3D:ue,compressedTexSubImage2D:Z,compressedTexSubImage3D:me,scissor:de,viewport:ve,reset:Ne}}function Bb(n,e,t,i,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ee,u=new WeakMap,f,p=new WeakMap,h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(N,I){return h?new OffscreenCanvas(N,I):La("canvas")}function x(N,I,X){let Q=1,ue=Me(N);if((ue.width>X||ue.height>X)&&(Q=X/Math.max(ue.width,ue.height)),Q<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let Z=Math.floor(Q*ue.width),me=Math.floor(Q*ue.height);f===void 0&&(f=g(Z,me));let fe=I?g(Z,me):f;return fe.width=Z,fe.height=me,fe.getContext("2d").drawImage(N,0,0,Z,me),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ue.width+"x"+ue.height+") to ("+Z+"x"+me+")."),fe}else return"data"in N&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ue.width+"x"+ue.height+")."),N;return N}function m(N){return N.generateMipmaps}function d(N){n.generateMipmap(N)}function _(N){return N.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?n.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(N,I,X,Q,ue=!1){if(N!==null){if(n[N]!==void 0)return n[N];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let Z=I;if(I===n.RED&&(X===n.FLOAT&&(Z=n.R32F),X===n.HALF_FLOAT&&(Z=n.R16F),X===n.UNSIGNED_BYTE&&(Z=n.R8)),I===n.RED_INTEGER&&(X===n.UNSIGNED_BYTE&&(Z=n.R8UI),X===n.UNSIGNED_SHORT&&(Z=n.R16UI),X===n.UNSIGNED_INT&&(Z=n.R32UI),X===n.BYTE&&(Z=n.R8I),X===n.SHORT&&(Z=n.R16I),X===n.INT&&(Z=n.R32I)),I===n.RG&&(X===n.FLOAT&&(Z=n.RG32F),X===n.HALF_FLOAT&&(Z=n.RG16F),X===n.UNSIGNED_BYTE&&(Z=n.RG8)),I===n.RG_INTEGER&&(X===n.UNSIGNED_BYTE&&(Z=n.RG8UI),X===n.UNSIGNED_SHORT&&(Z=n.RG16UI),X===n.UNSIGNED_INT&&(Z=n.RG32UI),X===n.BYTE&&(Z=n.RG8I),X===n.SHORT&&(Z=n.RG16I),X===n.INT&&(Z=n.RG32I)),I===n.RGB_INTEGER&&(X===n.UNSIGNED_BYTE&&(Z=n.RGB8UI),X===n.UNSIGNED_SHORT&&(Z=n.RGB16UI),X===n.UNSIGNED_INT&&(Z=n.RGB32UI),X===n.BYTE&&(Z=n.RGB8I),X===n.SHORT&&(Z=n.RGB16I),X===n.INT&&(Z=n.RGB32I)),I===n.RGBA_INTEGER&&(X===n.UNSIGNED_BYTE&&(Z=n.RGBA8UI),X===n.UNSIGNED_SHORT&&(Z=n.RGBA16UI),X===n.UNSIGNED_INT&&(Z=n.RGBA32UI),X===n.BYTE&&(Z=n.RGBA8I),X===n.SHORT&&(Z=n.RGBA16I),X===n.INT&&(Z=n.RGBA32I)),I===n.RGB&&(X===n.UNSIGNED_INT_5_9_9_9_REV&&(Z=n.RGB9_E5),X===n.UNSIGNED_INT_10F_11F_11F_REV&&(Z=n.R11F_G11F_B10F)),I===n.RGBA){let me=ue?Ia:xt.getTransfer(Q);X===n.FLOAT&&(Z=n.RGBA32F),X===n.HALF_FLOAT&&(Z=n.RGBA16F),X===n.UNSIGNED_BYTE&&(Z=me===Mt?n.SRGB8_ALPHA8:n.RGBA8),X===n.UNSIGNED_SHORT_4_4_4_4&&(Z=n.RGBA4),X===n.UNSIGNED_SHORT_5_5_5_1&&(Z=n.RGB5_A1)}return(Z===n.R16F||Z===n.R32F||Z===n.RG16F||Z===n.RG32F||Z===n.RGBA16F||Z===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function v(N,I){let X;return N?I===null||I===wr||I===Fo?X=n.DEPTH24_STENCIL8:I===fi?X=n.DEPTH32F_STENCIL8:I===Do&&(X=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):I===null||I===wr||I===Fo?X=n.DEPTH_COMPONENT24:I===fi?X=n.DEPTH_COMPONENT32F:I===Do&&(X=n.DEPTH_COMPONENT16),X}function b(N,I){return m(N)===!0||N.isFramebufferTexture&&N.minFilter!==jn&&N.minFilter!==St?Math.log2(Math.max(I.width,I.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?I.mipmaps.length:1}function M(N){let I=N.target;I.removeEventListener("dispose",M),S(I),I.isVideoTexture&&u.delete(I)}function A(N){let I=N.target;I.removeEventListener("dispose",A),E(I)}function S(N){let I=i.get(N);if(I.__webglInit===void 0)return;let X=N.source,Q=p.get(X);if(Q){let ue=Q[I.__cacheKey];ue.usedTimes--,ue.usedTimes===0&&w(N),Object.keys(Q).length===0&&p.delete(X)}i.remove(N)}function w(N){let I=i.get(N);n.deleteTexture(I.__webglTexture);let X=N.source,Q=p.get(X);delete Q[I.__cacheKey],o.memory.textures--}function E(N){let I=i.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),i.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(I.__webglFramebuffer[Q]))for(let ue=0;ue<I.__webglFramebuffer[Q].length;ue++)n.deleteFramebuffer(I.__webglFramebuffer[Q][ue]);else n.deleteFramebuffer(I.__webglFramebuffer[Q]);I.__webglDepthbuffer&&n.deleteRenderbuffer(I.__webglDepthbuffer[Q])}else{if(Array.isArray(I.__webglFramebuffer))for(let Q=0;Q<I.__webglFramebuffer.length;Q++)n.deleteFramebuffer(I.__webglFramebuffer[Q]);else n.deleteFramebuffer(I.__webglFramebuffer);if(I.__webglDepthbuffer&&n.deleteRenderbuffer(I.__webglDepthbuffer),I.__webglMultisampledFramebuffer&&n.deleteFramebuffer(I.__webglMultisampledFramebuffer),I.__webglColorRenderbuffer)for(let Q=0;Q<I.__webglColorRenderbuffer.length;Q++)I.__webglColorRenderbuffer[Q]&&n.deleteRenderbuffer(I.__webglColorRenderbuffer[Q]);I.__webglDepthRenderbuffer&&n.deleteRenderbuffer(I.__webglDepthRenderbuffer)}let X=N.textures;for(let Q=0,ue=X.length;Q<ue;Q++){let Z=i.get(X[Q]);Z.__webglTexture&&(n.deleteTexture(Z.__webglTexture),o.memory.textures--),i.remove(X[Q])}i.remove(N)}let T=0;function R(){T=0}function C(){let N=T;return N>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+r.maxTextures),T+=1,N}function P(N){let I=[];return I.push(N.wrapS),I.push(N.wrapT),I.push(N.wrapR||0),I.push(N.magFilter),I.push(N.minFilter),I.push(N.anisotropy),I.push(N.internalFormat),I.push(N.format),I.push(N.type),I.push(N.generateMipmaps),I.push(N.premultiplyAlpha),I.push(N.flipY),I.push(N.unpackAlignment),I.push(N.colorSpace),I.join()}function U(N,I){let X=i.get(N);if(N.isVideoTexture&&ce(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&X.__version!==N.version){let Q=N.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(X,N,I);return}}else N.isExternalTexture&&(X.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,X.__webglTexture,n.TEXTURE0+I)}function O(N,I){let X=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&X.__version!==N.version){Y(X,N,I);return}t.bindTexture(n.TEXTURE_2D_ARRAY,X.__webglTexture,n.TEXTURE0+I)}function G(N,I){let X=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&X.__version!==N.version){Y(X,N,I);return}t.bindTexture(n.TEXTURE_3D,X.__webglTexture,n.TEXTURE0+I)}function D(N,I){let X=i.get(N);if(N.version>0&&X.__version!==N.version){K(X,N,I);return}t.bindTexture(n.TEXTURE_CUBE_MAP,X.__webglTexture,n.TEXTURE0+I)}let z={[Ot]:n.REPEAT,[Gr]:n.CLAMP_TO_EDGE,[ul]:n.MIRRORED_REPEAT},F={[jn]:n.NEAREST,[u0]:n.NEAREST_MIPMAP_NEAREST,[tc]:n.NEAREST_MIPMAP_LINEAR,[St]:n.LINEAR,[Kl]:n.LINEAR_MIPMAP_NEAREST,[Dt]:n.LINEAR_MIPMAP_LINEAR},L={[p0]:n.NEVER,[_0]:n.ALWAYS,[m0]:n.LESS,[Uf]:n.LEQUAL,[g0]:n.EQUAL,[y0]:n.GEQUAL,[x0]:n.GREATER,[v0]:n.NOTEQUAL};function V(N,I){if(I.type===fi&&e.has("OES_texture_float_linear")===!1&&(I.magFilter===St||I.magFilter===Kl||I.magFilter===tc||I.magFilter===Dt||I.minFilter===St||I.minFilter===Kl||I.minFilter===tc||I.minFilter===Dt)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(N,n.TEXTURE_WRAP_S,z[I.wrapS]),n.texParameteri(N,n.TEXTURE_WRAP_T,z[I.wrapT]),(N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY)&&n.texParameteri(N,n.TEXTURE_WRAP_R,z[I.wrapR]),n.texParameteri(N,n.TEXTURE_MAG_FILTER,F[I.magFilter]),n.texParameteri(N,n.TEXTURE_MIN_FILTER,F[I.minFilter]),I.compareFunction&&(n.texParameteri(N,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(N,n.TEXTURE_COMPARE_FUNC,L[I.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(I.magFilter===jn||I.minFilter!==tc&&I.minFilter!==Dt||I.type===fi&&e.has("OES_texture_float_linear")===!1)return;if(I.anisotropy>1||i.get(I).__currentAnisotropy){let X=e.get("EXT_texture_filter_anisotropic");n.texParameterf(N,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(I.anisotropy,r.getMaxAnisotropy())),i.get(I).__currentAnisotropy=I.anisotropy}}}function W(N,I){let X=!1;N.__webglInit===void 0&&(N.__webglInit=!0,I.addEventListener("dispose",M));let Q=I.source,ue=p.get(Q);ue===void 0&&(ue={},p.set(Q,ue));let Z=P(I);if(Z!==N.__cacheKey){ue[Z]===void 0&&(ue[Z]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,X=!0),ue[Z].usedTimes++;let me=ue[N.__cacheKey];me!==void 0&&(ue[N.__cacheKey].usedTimes--,me.usedTimes===0&&w(I)),N.__cacheKey=Z,N.__webglTexture=ue[Z].texture}return X}function ie(N,I,X){return Math.floor(Math.floor(N/X)/I)}function oe(N,I,X,Q){let Z=N.updateRanges;if(Z.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,I.width,I.height,X,Q,I.data);else{Z.sort((te,de)=>te.start-de.start);let me=0;for(let te=1;te<Z.length;te++){let de=Z[me],ve=Z[te],Re=de.start+de.count,Ae=ie(ve.start,I.width,4),Ne=ie(de.start,I.width,4);ve.start<=Re+1&&Ae===Ne&&ie(ve.start+ve.count-1,I.width,4)===Ae?de.count=Math.max(de.count,ve.start+ve.count-de.start):(++me,Z[me]=ve)}Z.length=me+1;let fe=n.getParameter(n.UNPACK_ROW_LENGTH),re=n.getParameter(n.UNPACK_SKIP_PIXELS),ne=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,I.width);for(let te=0,de=Z.length;te<de;te++){let ve=Z[te],Re=Math.floor(ve.start/4),Ae=Math.ceil(ve.count/4),Ne=Re%I.width,j=Math.floor(Re/I.width),we=Ae,Ce=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ne),n.pixelStorei(n.UNPACK_SKIP_ROWS,j),t.texSubImage2D(n.TEXTURE_2D,0,Ne,j,we,Ce,X,Q,I.data)}N.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,fe),n.pixelStorei(n.UNPACK_SKIP_PIXELS,re),n.pixelStorei(n.UNPACK_SKIP_ROWS,ne)}}function Y(N,I,X){let Q=n.TEXTURE_2D;(I.isDataArrayTexture||I.isCompressedArrayTexture)&&(Q=n.TEXTURE_2D_ARRAY),I.isData3DTexture&&(Q=n.TEXTURE_3D);let ue=W(N,I),Z=I.source;t.bindTexture(Q,N.__webglTexture,n.TEXTURE0+X);let me=i.get(Z);if(Z.version!==me.__version||ue===!0){t.activeTexture(n.TEXTURE0+X);let fe=xt.getPrimaries(xt.workingColorSpace),re=I.colorSpace===Sr?null:xt.getPrimaries(I.colorSpace),ne=I.colorSpace===Sr||fe===re?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,I.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,I.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ne);let te=x(I.image,!1,r.maxTextureSize);te=ge(I,te);let de=s.convert(I.format,I.colorSpace),ve=s.convert(I.type),Re=y(I.internalFormat,de,ve,I.colorSpace,I.isVideoTexture);V(Q,I);let Ae,Ne=I.mipmaps,j=I.isVideoTexture!==!0,we=me.__version===void 0||ue===!0,Ce=Z.dataReady,Be=b(I,te);if(I.isDepthTexture)Re=v(I.format===Uo,I.type),we&&(j?t.texStorage2D(n.TEXTURE_2D,1,Re,te.width,te.height):t.texImage2D(n.TEXTURE_2D,0,Re,te.width,te.height,0,de,ve,null));else if(I.isDataTexture)if(Ne.length>0){j&&we&&t.texStorage2D(n.TEXTURE_2D,Be,Re,Ne[0].width,Ne[0].height);for(let Te=0,Se=Ne.length;Te<Se;Te++)Ae=Ne[Te],j?Ce&&t.texSubImage2D(n.TEXTURE_2D,Te,0,0,Ae.width,Ae.height,de,ve,Ae.data):t.texImage2D(n.TEXTURE_2D,Te,Re,Ae.width,Ae.height,0,de,ve,Ae.data);I.generateMipmaps=!1}else j?(we&&t.texStorage2D(n.TEXTURE_2D,Be,Re,te.width,te.height),Ce&&oe(I,te,de,ve)):t.texImage2D(n.TEXTURE_2D,0,Re,te.width,te.height,0,de,ve,te.data);else if(I.isCompressedTexture)if(I.isCompressedArrayTexture){j&&we&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Be,Re,Ne[0].width,Ne[0].height,te.depth);for(let Te=0,Se=Ne.length;Te<Se;Te++)if(Ae=Ne[Te],I.format!==Qn)if(de!==null)if(j){if(Ce)if(I.layerUpdates.size>0){let Le=Gf(Ae.width,Ae.height,I.format,I.type);for(let Fe of I.layerUpdates){let qe=Ae.data.subarray(Fe*Le/Ae.data.BYTES_PER_ELEMENT,(Fe+1)*Le/Ae.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Te,0,0,Fe,Ae.width,Ae.height,1,de,qe)}I.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Te,0,0,0,Ae.width,Ae.height,te.depth,de,Ae.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Te,Re,Ae.width,Ae.height,te.depth,0,Ae.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else j?Ce&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,Te,0,0,0,Ae.width,Ae.height,te.depth,de,ve,Ae.data):t.texImage3D(n.TEXTURE_2D_ARRAY,Te,Re,Ae.width,Ae.height,te.depth,0,de,ve,Ae.data)}else{j&&we&&t.texStorage2D(n.TEXTURE_2D,Be,Re,Ne[0].width,Ne[0].height);for(let Te=0,Se=Ne.length;Te<Se;Te++)Ae=Ne[Te],I.format!==Qn?de!==null?j?Ce&&t.compressedTexSubImage2D(n.TEXTURE_2D,Te,0,0,Ae.width,Ae.height,de,Ae.data):t.compressedTexImage2D(n.TEXTURE_2D,Te,Re,Ae.width,Ae.height,0,Ae.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):j?Ce&&t.texSubImage2D(n.TEXTURE_2D,Te,0,0,Ae.width,Ae.height,de,ve,Ae.data):t.texImage2D(n.TEXTURE_2D,Te,Re,Ae.width,Ae.height,0,de,ve,Ae.data)}else if(I.isDataArrayTexture)if(j){if(we&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Be,Re,te.width,te.height,te.depth),Ce)if(I.layerUpdates.size>0){let Te=Gf(te.width,te.height,I.format,I.type);for(let Se of I.layerUpdates){let Le=te.data.subarray(Se*Te/te.data.BYTES_PER_ELEMENT,(Se+1)*Te/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Se,te.width,te.height,1,de,ve,Le)}I.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,de,ve,te.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Re,te.width,te.height,te.depth,0,de,ve,te.data);else if(I.isData3DTexture)j?(we&&t.texStorage3D(n.TEXTURE_3D,Be,Re,te.width,te.height,te.depth),Ce&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,de,ve,te.data)):t.texImage3D(n.TEXTURE_3D,0,Re,te.width,te.height,te.depth,0,de,ve,te.data);else if(I.isFramebufferTexture){if(we)if(j)t.texStorage2D(n.TEXTURE_2D,Be,Re,te.width,te.height);else{let Te=te.width,Se=te.height;for(let Le=0;Le<Be;Le++)t.texImage2D(n.TEXTURE_2D,Le,Re,Te,Se,0,de,ve,null),Te>>=1,Se>>=1}}else if(Ne.length>0){if(j&&we){let Te=Me(Ne[0]);t.texStorage2D(n.TEXTURE_2D,Be,Re,Te.width,Te.height)}for(let Te=0,Se=Ne.length;Te<Se;Te++)Ae=Ne[Te],j?Ce&&t.texSubImage2D(n.TEXTURE_2D,Te,0,0,de,ve,Ae):t.texImage2D(n.TEXTURE_2D,Te,Re,de,ve,Ae);I.generateMipmaps=!1}else if(j){if(we){let Te=Me(te);t.texStorage2D(n.TEXTURE_2D,Be,Re,Te.width,Te.height)}Ce&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,de,ve,te)}else t.texImage2D(n.TEXTURE_2D,0,Re,de,ve,te);m(I)&&d(Q),me.__version=Z.version,I.onUpdate&&I.onUpdate(I)}N.__version=I.version}function K(N,I,X){if(I.image.length!==6)return;let Q=W(N,I),ue=I.source;t.bindTexture(n.TEXTURE_CUBE_MAP,N.__webglTexture,n.TEXTURE0+X);let Z=i.get(ue);if(ue.version!==Z.__version||Q===!0){t.activeTexture(n.TEXTURE0+X);let me=xt.getPrimaries(xt.workingColorSpace),fe=I.colorSpace===Sr?null:xt.getPrimaries(I.colorSpace),re=I.colorSpace===Sr||me===fe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,I.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,I.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,re);let ne=I.isCompressedTexture||I.image[0].isCompressedTexture,te=I.image[0]&&I.image[0].isDataTexture,de=[];for(let Se=0;Se<6;Se++)!ne&&!te?de[Se]=x(I.image[Se],!0,r.maxCubemapSize):de[Se]=te?I.image[Se].image:I.image[Se],de[Se]=ge(I,de[Se]);let ve=de[0],Re=s.convert(I.format,I.colorSpace),Ae=s.convert(I.type),Ne=y(I.internalFormat,Re,Ae,I.colorSpace),j=I.isVideoTexture!==!0,we=Z.__version===void 0||Q===!0,Ce=ue.dataReady,Be=b(I,ve);V(n.TEXTURE_CUBE_MAP,I);let Te;if(ne){j&&we&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Be,Ne,ve.width,ve.height);for(let Se=0;Se<6;Se++){Te=de[Se].mipmaps;for(let Le=0;Le<Te.length;Le++){let Fe=Te[Le];I.format!==Qn?Re!==null?j?Ce&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Le,0,0,Fe.width,Fe.height,Re,Fe.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Le,Ne,Fe.width,Fe.height,0,Fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):j?Ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Le,0,0,Fe.width,Fe.height,Re,Ae,Fe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Le,Ne,Fe.width,Fe.height,0,Re,Ae,Fe.data)}}}else{if(Te=I.mipmaps,j&&we){Te.length>0&&Be++;let Se=Me(de[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Be,Ne,Se.width,Se.height)}for(let Se=0;Se<6;Se++)if(te){j?Ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,de[Se].width,de[Se].height,Re,Ae,de[Se].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,Ne,de[Se].width,de[Se].height,0,Re,Ae,de[Se].data);for(let Le=0;Le<Te.length;Le++){let qe=Te[Le].image[Se].image;j?Ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Le+1,0,0,qe.width,qe.height,Re,Ae,qe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Le+1,Ne,qe.width,qe.height,0,Re,Ae,qe.data)}}else{j?Ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,Re,Ae,de[Se]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,Ne,Re,Ae,de[Se]);for(let Le=0;Le<Te.length;Le++){let Fe=Te[Le];j?Ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Le+1,0,0,Re,Ae,Fe.image[Se]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Le+1,Ne,Re,Ae,Fe.image[Se])}}}m(I)&&d(n.TEXTURE_CUBE_MAP),Z.__version=ue.version,I.onUpdate&&I.onUpdate(I)}N.__version=I.version}function pe(N,I,X,Q,ue,Z){let me=s.convert(X.format,X.colorSpace),fe=s.convert(X.type),re=y(X.internalFormat,me,fe,X.colorSpace),ne=i.get(I),te=i.get(X);if(te.__renderTarget=I,!ne.__hasExternalTextures){let de=Math.max(1,I.width>>Z),ve=Math.max(1,I.height>>Z);ue===n.TEXTURE_3D||ue===n.TEXTURE_2D_ARRAY?t.texImage3D(ue,Z,re,de,ve,I.depth,0,me,fe,null):t.texImage2D(ue,Z,re,de,ve,0,me,fe,null)}t.bindFramebuffer(n.FRAMEBUFFER,N),se(I)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Q,ue,te.__webglTexture,0,ae(I)):(ue===n.TEXTURE_2D||ue>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ue<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Q,ue,te.__webglTexture,Z),t.bindFramebuffer(n.FRAMEBUFFER,null)}function be(N,I,X){if(n.bindRenderbuffer(n.RENDERBUFFER,N),I.depthBuffer){let Q=I.depthTexture,ue=Q&&Q.isDepthTexture?Q.type:null,Z=v(I.stencilBuffer,ue),me=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,fe=ae(I);se(I)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,fe,Z,I.width,I.height):X?n.renderbufferStorageMultisample(n.RENDERBUFFER,fe,Z,I.width,I.height):n.renderbufferStorage(n.RENDERBUFFER,Z,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,me,n.RENDERBUFFER,N)}else{let Q=I.textures;for(let ue=0;ue<Q.length;ue++){let Z=Q[ue],me=s.convert(Z.format,Z.colorSpace),fe=s.convert(Z.type),re=y(Z.internalFormat,me,fe,Z.colorSpace),ne=ae(I);X&&se(I)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,ne,re,I.width,I.height):se(I)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ne,re,I.width,I.height):n.renderbufferStorage(n.RENDERBUFFER,re,I.width,I.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function _e(N,I){if(I&&I.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,N),!(I.depthTexture&&I.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Q=i.get(I.depthTexture);Q.__renderTarget=I,(!Q.__webglTexture||I.depthTexture.image.width!==I.width||I.depthTexture.image.height!==I.height)&&(I.depthTexture.image.width=I.width,I.depthTexture.image.height=I.height,I.depthTexture.needsUpdate=!0),U(I.depthTexture,0);let ue=Q.__webglTexture,Z=ae(I);if(I.depthTexture.format===wo)se(I)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ue,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ue,0);else if(I.depthTexture.format===Uo)se(I)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ue,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ue,0);else throw new Error("Unknown depthTexture format")}function Ie(N){let I=i.get(N),X=N.isWebGLCubeRenderTarget===!0;if(I.__boundDepthTexture!==N.depthTexture){let Q=N.depthTexture;if(I.__depthDisposeCallback&&I.__depthDisposeCallback(),Q){let ue=()=>{delete I.__boundDepthTexture,delete I.__depthDisposeCallback,Q.removeEventListener("dispose",ue)};Q.addEventListener("dispose",ue),I.__depthDisposeCallback=ue}I.__boundDepthTexture=Q}if(N.depthTexture&&!I.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");let Q=N.texture.mipmaps;Q&&Q.length>0?_e(I.__webglFramebuffer[0],N):_e(I.__webglFramebuffer,N)}else if(X){I.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(t.bindFramebuffer(n.FRAMEBUFFER,I.__webglFramebuffer[Q]),I.__webglDepthbuffer[Q]===void 0)I.__webglDepthbuffer[Q]=n.createRenderbuffer(),be(I.__webglDepthbuffer[Q],N,!1);else{let ue=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Z=I.__webglDepthbuffer[Q];n.bindRenderbuffer(n.RENDERBUFFER,Z),n.framebufferRenderbuffer(n.FRAMEBUFFER,ue,n.RENDERBUFFER,Z)}}else{let Q=N.texture.mipmaps;if(Q&&Q.length>0?t.bindFramebuffer(n.FRAMEBUFFER,I.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,I.__webglFramebuffer),I.__webglDepthbuffer===void 0)I.__webglDepthbuffer=n.createRenderbuffer(),be(I.__webglDepthbuffer,N,!1);else{let ue=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Z=I.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Z),n.framebufferRenderbuffer(n.FRAMEBUFFER,ue,n.RENDERBUFFER,Z)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ge(N,I,X){let Q=i.get(N);I!==void 0&&pe(Q.__webglFramebuffer,N,N.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),X!==void 0&&Ie(N)}function B(N){let I=N.texture,X=i.get(N),Q=i.get(I);N.addEventListener("dispose",A);let ue=N.textures,Z=N.isWebGLCubeRenderTarget===!0,me=ue.length>1;if(me||(Q.__webglTexture===void 0&&(Q.__webglTexture=n.createTexture()),Q.__version=I.version,o.memory.textures++),Z){X.__webglFramebuffer=[];for(let fe=0;fe<6;fe++)if(I.mipmaps&&I.mipmaps.length>0){X.__webglFramebuffer[fe]=[];for(let re=0;re<I.mipmaps.length;re++)X.__webglFramebuffer[fe][re]=n.createFramebuffer()}else X.__webglFramebuffer[fe]=n.createFramebuffer()}else{if(I.mipmaps&&I.mipmaps.length>0){X.__webglFramebuffer=[];for(let fe=0;fe<I.mipmaps.length;fe++)X.__webglFramebuffer[fe]=n.createFramebuffer()}else X.__webglFramebuffer=n.createFramebuffer();if(me)for(let fe=0,re=ue.length;fe<re;fe++){let ne=i.get(ue[fe]);ne.__webglTexture===void 0&&(ne.__webglTexture=n.createTexture(),o.memory.textures++)}if(N.samples>0&&se(N)===!1){X.__webglMultisampledFramebuffer=n.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let fe=0;fe<ue.length;fe++){let re=ue[fe];X.__webglColorRenderbuffer[fe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,X.__webglColorRenderbuffer[fe]);let ne=s.convert(re.format,re.colorSpace),te=s.convert(re.type),de=y(re.internalFormat,ne,te,re.colorSpace,N.isXRRenderTarget===!0),ve=ae(N);n.renderbufferStorageMultisample(n.RENDERBUFFER,ve,de,N.width,N.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.RENDERBUFFER,X.__webglColorRenderbuffer[fe])}n.bindRenderbuffer(n.RENDERBUFFER,null),N.depthBuffer&&(X.__webglDepthRenderbuffer=n.createRenderbuffer(),be(X.__webglDepthRenderbuffer,N,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Z){t.bindTexture(n.TEXTURE_CUBE_MAP,Q.__webglTexture),V(n.TEXTURE_CUBE_MAP,I);for(let fe=0;fe<6;fe++)if(I.mipmaps&&I.mipmaps.length>0)for(let re=0;re<I.mipmaps.length;re++)pe(X.__webglFramebuffer[fe][re],N,I,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,re);else pe(X.__webglFramebuffer[fe],N,I,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0);m(I)&&d(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(me){for(let fe=0,re=ue.length;fe<re;fe++){let ne=ue[fe],te=i.get(ne),de=n.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(de=N.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(de,te.__webglTexture),V(de,ne),pe(X.__webglFramebuffer,N,ne,n.COLOR_ATTACHMENT0+fe,de,0),m(ne)&&d(de)}t.unbindTexture()}else{let fe=n.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(fe=N.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(fe,Q.__webglTexture),V(fe,I),I.mipmaps&&I.mipmaps.length>0)for(let re=0;re<I.mipmaps.length;re++)pe(X.__webglFramebuffer[re],N,I,n.COLOR_ATTACHMENT0,fe,re);else pe(X.__webglFramebuffer,N,I,n.COLOR_ATTACHMENT0,fe,0);m(I)&&d(fe),t.unbindTexture()}N.depthBuffer&&Ie(N)}function q(N){let I=N.textures;for(let X=0,Q=I.length;X<Q;X++){let ue=I[X];if(m(ue)){let Z=_(N),me=i.get(ue).__webglTexture;t.bindTexture(Z,me),d(Z),t.unbindTexture()}}}let $=[],ee=[];function J(N){if(N.samples>0){if(se(N)===!1){let I=N.textures,X=N.width,Q=N.height,ue=n.COLOR_BUFFER_BIT,Z=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,me=i.get(N),fe=I.length>1;if(fe)for(let ne=0;ne<I.length;ne++)t.bindFramebuffer(n.FRAMEBUFFER,me.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ne,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,me.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ne,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,me.__webglMultisampledFramebuffer);let re=N.texture.mipmaps;re&&re.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,me.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,me.__webglFramebuffer);for(let ne=0;ne<I.length;ne++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(ue|=n.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(ue|=n.STENCIL_BUFFER_BIT)),fe){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,me.__webglColorRenderbuffer[ne]);let te=i.get(I[ne]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,te,0)}n.blitFramebuffer(0,0,X,Q,0,0,X,Q,ue,n.NEAREST),c===!0&&($.length=0,ee.length=0,$.push(n.COLOR_ATTACHMENT0+ne),N.depthBuffer&&N.resolveDepthBuffer===!1&&($.push(Z),ee.push(Z),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,ee)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,$))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),fe)for(let ne=0;ne<I.length;ne++){t.bindFramebuffer(n.FRAMEBUFFER,me.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ne,n.RENDERBUFFER,me.__webglColorRenderbuffer[ne]);let te=i.get(I[ne]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,me.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ne,n.TEXTURE_2D,te,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,me.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&c){let I=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[I])}}}function ae(N){return Math.min(r.maxSamples,N.samples)}function se(N){let I=i.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&I.__useRenderToTexture!==!1}function ce(N){let I=o.render.frame;u.get(N)!==I&&(u.set(N,I),N.update())}function ge(N,I){let X=N.colorSpace,Q=N.format,ue=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||X!==Es&&X!==Sr&&(xt.getTransfer(X)===Mt?(Q!==Qn||ue!==mi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),I}function Me(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(l.width=N.naturalWidth||N.width,l.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(l.width=N.displayWidth,l.height=N.displayHeight):(l.width=N.width,l.height=N.height),l}this.allocateTextureUnit=C,this.resetTextureUnits=R,this.setTexture2D=U,this.setTexture2DArray=O,this.setTexture3D=G,this.setTextureCube=D,this.rebindTextures=Ge,this.setupRenderTarget=B,this.updateRenderTargetMipmap=q,this.updateMultisampleRenderTarget=J,this.setupDepthRenderbuffer=Ie,this.setupFrameBufferTexture=pe,this.useMultisampledRTT=se}function Ob(n,e){function t(i,r=Sr){let s,o=xt.getTransfer(r);if(i===mi)return n.UNSIGNED_BYTE;if(i===jl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ql)return n.UNSIGNED_SHORT_5_5_5_1;if(i===If)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Pf)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Rf)return n.BYTE;if(i===Cf)return n.SHORT;if(i===Do)return n.UNSIGNED_SHORT;if(i===Jl)return n.INT;if(i===wr)return n.UNSIGNED_INT;if(i===fi)return n.FLOAT;if(i===tr)return n.HALF_FLOAT;if(i===Lf)return n.ALPHA;if(i===Df)return n.RGB;if(i===Qn)return n.RGBA;if(i===wo)return n.DEPTH_COMPONENT;if(i===Uo)return n.DEPTH_STENCIL;if(i===eh)return n.RED;if(i===nc)return n.RED_INTEGER;if(i===$r)return n.RG;if(i===th)return n.RG_INTEGER;if(i===nh)return n.RGBA_INTEGER;if(i===ic||i===rc||i===sc||i===oc)if(o===Mt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===ic)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===rc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===sc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===oc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===ic)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===rc)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===sc)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===oc)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ih||i===rh||i===sh||i===oh)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===ih)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===rh)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===sh)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===oh)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ah||i===ch||i===lh)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===ah||i===ch)return o===Mt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===lh)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===hh||i===uh||i===fh||i===dh||i===ph||i===mh||i===gh||i===xh||i===vh||i===yh||i===_h||i===bh||i===Mh||i===Eh)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===hh)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===uh)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===fh)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===dh)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ph)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===mh)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===gh)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===xh)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===vh)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===yh)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===_h)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===bh)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Mh)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Eh)return o===Mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===wh||i===Sh||i===Th)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===wh)return o===Mt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Sh)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Th)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ah||i===Rh||i===Ch||i===Ih)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Ah)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Rh)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ch)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ih)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Fo?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var kb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Hb=`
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

}`,nd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Va(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new _t({vertexShader:kb,fragmentShader:Hb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ze(new bt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},id=class extends yr{constructor(e,t){super();let i=this,r=null,s=1,o=null,a="local-floor",c=1,l=null,u=null,f=null,p=null,h=null,g=null,x=typeof XRWebGLBinding<"u",m=new nd,d={},_=t.getContextAttributes(),y=null,v=null,b=[],M=[],A=new Ee,S=null,w=new Zt;w.viewport=new ut;let E=new Zt;E.viewport=new ut;let T=[w,E],R=new Ul,C=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let K=b[Y];return K===void 0&&(K=new Ro,b[Y]=K),K.getTargetRaySpace()},this.getControllerGrip=function(Y){let K=b[Y];return K===void 0&&(K=new Ro,b[Y]=K),K.getGripSpace()},this.getHand=function(Y){let K=b[Y];return K===void 0&&(K=new Ro,b[Y]=K),K.getHandSpace()};function U(Y){let K=M.indexOf(Y.inputSource);if(K===-1)return;let pe=b[K];pe!==void 0&&(pe.update(Y.inputSource,Y.frame,l||o),pe.dispatchEvent({type:Y.type,data:Y.inputSource}))}function O(){r.removeEventListener("select",U),r.removeEventListener("selectstart",U),r.removeEventListener("selectend",U),r.removeEventListener("squeeze",U),r.removeEventListener("squeezestart",U),r.removeEventListener("squeezeend",U),r.removeEventListener("end",O),r.removeEventListener("inputsourceschange",G);for(let Y=0;Y<b.length;Y++){let K=M[Y];K!==null&&(M[Y]=null,b[Y].disconnect(K))}C=null,P=null,m.reset();for(let Y in d)delete d[Y];e.setRenderTarget(y),h=null,p=null,f=null,r=null,v=null,oe.stop(),i.isPresenting=!1,e.setPixelRatio(S),e.setSize(A.width,A.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){s=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return p!==null?p:h},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(r,t)),f},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(Y){if(r=Y,r!==null){if(y=e.getRenderTarget(),r.addEventListener("select",U),r.addEventListener("selectstart",U),r.addEventListener("selectend",U),r.addEventListener("squeeze",U),r.addEventListener("squeezestart",U),r.addEventListener("squeezeend",U),r.addEventListener("end",O),r.addEventListener("inputsourceschange",G),_.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(A),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let pe=null,be=null,_e=null;_.depth&&(_e=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,pe=_.stencil?Uo:wo,be=_.stencil?Fo:wr);let Ie={colorFormat:t.RGBA8,depthFormat:_e,scaleFactor:s};f=this.getBinding(),p=f.createProjectionLayer(Ie),r.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),v=new sn(p.textureWidth,p.textureHeight,{format:Qn,type:mi,depthTexture:new za(p.textureWidth,p.textureHeight,be,void 0,void 0,void 0,void 0,void 0,void 0,pe),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{let pe={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:s};h=new XRWebGLLayer(r,t,pe),r.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),v=new sn(h.framebufferWidth,h.framebufferHeight,{format:Qn,type:mi,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),oe.setContext(r),oe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function G(Y){for(let K=0;K<Y.removed.length;K++){let pe=Y.removed[K],be=M.indexOf(pe);be>=0&&(M[be]=null,b[be].disconnect(pe))}for(let K=0;K<Y.added.length;K++){let pe=Y.added[K],be=M.indexOf(pe);if(be===-1){for(let Ie=0;Ie<b.length;Ie++)if(Ie>=M.length){M.push(pe),be=Ie;break}else if(M[Ie]===null){M[Ie]=pe,be=Ie;break}if(be===-1)break}let _e=b[be];_e&&_e.connect(pe)}}let D=new H,z=new H;function F(Y,K,pe){D.setFromMatrixPosition(K.matrixWorld),z.setFromMatrixPosition(pe.matrixWorld);let be=D.distanceTo(z),_e=K.projectionMatrix.elements,Ie=pe.projectionMatrix.elements,Ge=_e[14]/(_e[10]-1),B=_e[14]/(_e[10]+1),q=(_e[9]+1)/_e[5],$=(_e[9]-1)/_e[5],ee=(_e[8]-1)/_e[0],J=(Ie[8]+1)/Ie[0],ae=Ge*ee,se=Ge*J,ce=be/(-ee+J),ge=ce*-ee;if(K.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(ge),Y.translateZ(ce),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),_e[10]===-1)Y.projectionMatrix.copy(K.projectionMatrix),Y.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{let Me=Ge+ce,N=B+ce,I=ae-ge,X=se+(be-ge),Q=q*B/N*Me,ue=$*B/N*Me;Y.projectionMatrix.makePerspective(I,X,Q,ue,Me,N),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function L(Y,K){K===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(K.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(r===null)return;let K=Y.near,pe=Y.far;m.texture!==null&&(m.depthNear>0&&(K=m.depthNear),m.depthFar>0&&(pe=m.depthFar)),R.near=E.near=w.near=K,R.far=E.far=w.far=pe,(C!==R.near||P!==R.far)&&(r.updateRenderState({depthNear:R.near,depthFar:R.far}),C=R.near,P=R.far),R.layers.mask=Y.layers.mask|6,w.layers.mask=R.layers.mask&3,E.layers.mask=R.layers.mask&5;let be=Y.parent,_e=R.cameras;L(R,be);for(let Ie=0;Ie<_e.length;Ie++)L(_e[Ie],be);_e.length===2?F(R,w,E):R.projectionMatrix.copy(w.projectionMatrix),V(Y,R,be)};function V(Y,K,pe){pe===null?Y.matrix.copy(K.matrixWorld):(Y.matrix.copy(pe.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(K.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(K.projectionMatrix),Y.projectionMatrixInverse.copy(K.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=So*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(p===null&&h===null))return c},this.setFoveation=function(Y){c=Y,p!==null&&(p.fixedFoveation=Y),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(R)},this.getCameraTexture=function(Y){return d[Y]};let W=null;function ie(Y,K){if(u=K.getViewerPose(l||o),g=K,u!==null){let pe=u.views;h!==null&&(e.setRenderTargetFramebuffer(v,h.framebuffer),e.setRenderTarget(v));let be=!1;pe.length!==R.cameras.length&&(R.cameras.length=0,be=!0);for(let B=0;B<pe.length;B++){let q=pe[B],$=null;if(h!==null)$=h.getViewport(q);else{let J=f.getViewSubImage(p,q);$=J.viewport,B===0&&(e.setRenderTargetTextures(v,J.colorTexture,J.depthStencilTexture),e.setRenderTarget(v))}let ee=T[B];ee===void 0&&(ee=new Zt,ee.layers.enable(B),ee.viewport=new ut,T[B]=ee),ee.matrix.fromArray(q.transform.matrix),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.projectionMatrix.fromArray(q.projectionMatrix),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert(),ee.viewport.set($.x,$.y,$.width,$.height),B===0&&(R.matrix.copy(ee.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),be===!0&&R.cameras.push(ee)}let _e=r.enabledFeatures;if(_e&&_e.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){f=i.getBinding();let B=f.getDepthInformation(pe[0]);B&&B.isValid&&B.texture&&m.init(B,r.renderState)}if(_e&&_e.includes("camera-access")&&x){e.state.unbindTexture(),f=i.getBinding();for(let B=0;B<pe.length;B++){let q=pe[B].camera;if(q){let $=d[q];$||($=new Va,d[q]=$);let ee=f.getCameraImage(q);$.sourceTexture=ee}}}}for(let pe=0;pe<b.length;pe++){let be=M[pe],_e=b[pe];be!==null&&_e!==void 0&&_e.update(be,K,l||o)}W&&W(Y,K),K.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:K}),g=null}let oe=new j0;oe.setAnimationLoop(ie),this.setAnimationLoop=function(Y){W=Y},this.dispose=function(){}}},zs=new dn,zb=new He;function Vb(n,e){function t(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function i(m,d){d.color.getRGB(m.fogColor.value,kf(n)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function r(m,d,_,y,v){d.isMeshBasicMaterial||d.isMeshLambertMaterial?s(m,d):d.isMeshToonMaterial?(s(m,d),f(m,d)):d.isMeshPhongMaterial?(s(m,d),u(m,d)):d.isMeshStandardMaterial?(s(m,d),p(m,d),d.isMeshPhysicalMaterial&&h(m,d,v)):d.isMeshMatcapMaterial?(s(m,d),g(m,d)):d.isMeshDepthMaterial?s(m,d):d.isMeshDistanceMaterial?(s(m,d),x(m,d)):d.isMeshNormalMaterial?s(m,d):d.isLineBasicMaterial?(o(m,d),d.isLineDashedMaterial&&a(m,d)):d.isPointsMaterial?c(m,d,_,y):d.isSpriteMaterial?l(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,t(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===_n&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,t(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===_n&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,t(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,t(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let _=e.get(d),y=_.envMap,v=_.envMapRotation;y&&(m.envMap.value=y,zs.copy(v),zs.x*=-1,zs.y*=-1,zs.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(zs.y*=-1,zs.z*=-1),m.envMapRotation.value.setFromMatrix4(zb.makeRotationFromEuler(zs)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,m.aoMapTransform))}function o(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform))}function a(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function c(m,d,_,y){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*_,m.scale.value=y*.5,d.map&&(m.map.value=d.map,t(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function l(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function u(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function f(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function p(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function h(m,d,_){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===_n&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function x(m,d){let _=e.get(d).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function Gb(n,e,t,i){let r={},s={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,y){let v=y.program;i.uniformBlockBinding(_,v)}function l(_,y){let v=r[_.id];v===void 0&&(g(_),v=u(_),r[_.id]=v,_.addEventListener("dispose",m));let b=y.program;i.updateUBOMapping(_,b);let M=e.render.frame;s[_.id]!==M&&(p(_),s[_.id]=M)}function u(_){let y=f();_.__bindingPointIndex=y;let v=n.createBuffer(),b=_.__size,M=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,b,M),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,v),v}function f(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(_){let y=r[_.id],v=_.uniforms,b=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let M=0,A=v.length;M<A;M++){let S=Array.isArray(v[M])?v[M]:[v[M]];for(let w=0,E=S.length;w<E;w++){let T=S[w];if(h(T,M,w,b)===!0){let R=T.__offset,C=Array.isArray(T.value)?T.value:[T.value],P=0;for(let U=0;U<C.length;U++){let O=C[U],G=x(O);typeof O=="number"||typeof O=="boolean"?(T.__data[0]=O,n.bufferSubData(n.UNIFORM_BUFFER,R+P,T.__data)):O.isMatrix3?(T.__data[0]=O.elements[0],T.__data[1]=O.elements[1],T.__data[2]=O.elements[2],T.__data[3]=0,T.__data[4]=O.elements[3],T.__data[5]=O.elements[4],T.__data[6]=O.elements[5],T.__data[7]=0,T.__data[8]=O.elements[6],T.__data[9]=O.elements[7],T.__data[10]=O.elements[8],T.__data[11]=0):(O.toArray(T.__data,P),P+=G.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,R,T.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(_,y,v,b){let M=_.value,A=y+"_"+v;if(b[A]===void 0)return typeof M=="number"||typeof M=="boolean"?b[A]=M:b[A]=M.clone(),!0;{let S=b[A];if(typeof M=="number"||typeof M=="boolean"){if(S!==M)return b[A]=M,!0}else if(S.equals(M)===!1)return S.copy(M),!0}return!1}function g(_){let y=_.uniforms,v=0,b=16;for(let A=0,S=y.length;A<S;A++){let w=Array.isArray(y[A])?y[A]:[y[A]];for(let E=0,T=w.length;E<T;E++){let R=w[E],C=Array.isArray(R.value)?R.value:[R.value];for(let P=0,U=C.length;P<U;P++){let O=C[P],G=x(O),D=v%b,z=D%G.boundary,F=D+z;v+=z,F!==0&&b-F<G.storage&&(v+=b-F),R.__data=new Float32Array(G.storage/Float32Array.BYTES_PER_ELEMENT),R.__offset=v,v+=G.storage}}}let M=v%b;return M>0&&(v+=b-M),_.__size=v,_.__cache={},this}function x(_){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=48,y.storage=48):_.isMatrix4?(y.boundary=64,y.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),y}function m(_){let y=_.target;y.removeEventListener("dispose",m);let v=o.indexOf(y.__bindingPointIndex);o.splice(v,1),n.deleteBuffer(r[y.id]),delete r[y.id],delete s[y.id]}function d(){for(let _ in r)n.deleteBuffer(r[_]);o=[],r={},s={}}return{bind:c,update:l,dispose:d}}var Nh=class{constructor(e={}){let{canvas:t=b0(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:p=!1}=e;this.isWebGLRenderer=!0;let h;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=i.getContextAttributes().alpha}else h=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,d=null,_=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Er,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,b=!1;this._outputColorSpace=Lt;let M=0,A=0,S=null,w=-1,E=null,T=new ut,R=new ut,C=null,P=new Ue(0),U=0,O=t.width,G=t.height,D=1,z=null,F=null,L=new ut(0,0,O,G),V=new ut(0,0,O,G),W=!1,ie=new qr,oe=!1,Y=!1,K=new He,pe=new H,be=new ut,_e={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ie=!1;function Ge(){return S===null?D:1}let B=i;function q(k,le){return t.getContext(k,le)}try{let k={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",Ce,!1),t.addEventListener("webglcontextrestored",Be,!1),t.addEventListener("webglcontextcreationerror",Te,!1),B===null){let le="webgl2";if(B=q(le,k),B===null)throw q(le)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(k){throw console.error("THREE.WebGLRenderer: "+k.message),k}let $,ee,J,ae,se,ce,ge,Me,N,I,X,Q,ue,Z,me,fe,re,ne,te,de,ve,Re,Ae,Ne;function j(){$=new a_(B),$.init(),Re=new Ob(B,$),ee=new e_(B,$,e,Re),J=new Nb(B,$),ee.reversedDepthBuffer&&p&&J.buffers.depth.setReversed(!0),ae=new h_(B),se=new Eb,ce=new Bb(B,$,J,se,ee,Re,ae),ge=new n_(v),Me=new o_(v),N=new gx(B),Ae=new jy(B,N),I=new c_(B,N,ae,Ae),X=new f_(B,I,N,ae),te=new u_(B,ee,ce),fe=new t_(se),Q=new Mb(v,ge,Me,$,ee,Ae,fe),ue=new Vb(v,se),Z=new Sb,me=new Pb($),ne=new Jy(v,ge,Me,J,X,h,c),re=new Fb(v,X,ee),Ne=new Gb(B,ae,ee,J),de=new Qy(B,$,ae),ve=new l_(B,$,ae),ae.programs=Q.programs,v.capabilities=ee,v.extensions=$,v.properties=se,v.renderLists=Z,v.shadowMap=re,v.state=J,v.info=ae}j();let we=new id(v,B);this.xr=we,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let k=$.get("WEBGL_lose_context");k&&k.loseContext()},this.forceContextRestore=function(){let k=$.get("WEBGL_lose_context");k&&k.restoreContext()},this.getPixelRatio=function(){return D},this.setPixelRatio=function(k){k!==void 0&&(D=k,this.setSize(O,G,!1))},this.getSize=function(k){return k.set(O,G)},this.setSize=function(k,le,xe=!0){if(we.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=k,G=le,t.width=Math.floor(k*D),t.height=Math.floor(le*D),xe===!0&&(t.style.width=k+"px",t.style.height=le+"px"),this.setViewport(0,0,k,le)},this.getDrawingBufferSize=function(k){return k.set(O*D,G*D).floor()},this.setDrawingBufferSize=function(k,le,xe){O=k,G=le,D=xe,t.width=Math.floor(k*xe),t.height=Math.floor(le*xe),this.setViewport(0,0,k,le)},this.getCurrentViewport=function(k){return k.copy(T)},this.getViewport=function(k){return k.copy(L)},this.setViewport=function(k,le,xe,ye){k.isVector4?L.set(k.x,k.y,k.z,k.w):L.set(k,le,xe,ye),J.viewport(T.copy(L).multiplyScalar(D).round())},this.getScissor=function(k){return k.copy(V)},this.setScissor=function(k,le,xe,ye){k.isVector4?V.set(k.x,k.y,k.z,k.w):V.set(k,le,xe,ye),J.scissor(R.copy(V).multiplyScalar(D).round())},this.getScissorTest=function(){return W},this.setScissorTest=function(k){J.setScissorTest(W=k)},this.setOpaqueSort=function(k){z=k},this.setTransparentSort=function(k){F=k},this.getClearColor=function(k){return k.copy(ne.getClearColor())},this.setClearColor=function(){ne.setClearColor(...arguments)},this.getClearAlpha=function(){return ne.getClearAlpha()},this.setClearAlpha=function(){ne.setClearAlpha(...arguments)},this.clear=function(k=!0,le=!0,xe=!0){let ye=0;if(k){let he=!1;if(S!==null){let De=S.texture.format;he=De===nh||De===th||De===nc}if(he){let De=S.texture.type,ke=De===mi||De===wr||De===Do||De===Fo||De===jl||De===Ql,Xe=ne.getClearColor(),We=ne.getClearAlpha(),tt=Xe.r,it=Xe.g,Ze=Xe.b;ke?(g[0]=tt,g[1]=it,g[2]=Ze,g[3]=We,B.clearBufferuiv(B.COLOR,0,g)):(x[0]=tt,x[1]=it,x[2]=Ze,x[3]=We,B.clearBufferiv(B.COLOR,0,x))}else ye|=B.COLOR_BUFFER_BIT}le&&(ye|=B.DEPTH_BUFFER_BIT),xe&&(ye|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear(ye)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ce,!1),t.removeEventListener("webglcontextrestored",Be,!1),t.removeEventListener("webglcontextcreationerror",Te,!1),ne.dispose(),Z.dispose(),me.dispose(),se.dispose(),ge.dispose(),Me.dispose(),X.dispose(),Ae.dispose(),Ne.dispose(),Q.dispose(),we.dispose(),we.removeEventListener("sessionstart",Ht),we.removeEventListener("sessionend",Fi),xi.stop()};function Ce(k){k.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function Be(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let k=ae.autoReset,le=re.enabled,xe=re.autoUpdate,ye=re.needsUpdate,he=re.type;j(),ae.autoReset=k,re.enabled=le,re.autoUpdate=xe,re.needsUpdate=ye,re.type=he}function Te(k){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",k.statusMessage)}function Se(k){let le=k.target;le.removeEventListener("dispose",Se),Le(le)}function Le(k){Fe(k),se.remove(k)}function Fe(k){let le=se.get(k).programs;le!==void 0&&(le.forEach(function(xe){Q.releaseProgram(xe)}),k.isShaderMaterial&&Q.releaseShaderCache(k))}this.renderBufferDirect=function(k,le,xe,ye,he,De){le===null&&(le=_e);let ke=he.isMesh&&he.matrixWorld.determinant()<0,Xe=Rg(k,le,xe,ye,he);J.setMaterial(ye,ke);let We=xe.index,tt=1;if(ye.wireframe===!0){if(We=I.getWireframeAttribute(xe),We===void 0)return;tt=2}let it=xe.drawRange,Ze=xe.attributes.position,pt=it.start*tt,wt=(it.start+it.count)*tt;De!==null&&(pt=Math.max(pt,De.start*tt),wt=Math.min(wt,(De.start+De.count)*tt)),We!==null?(pt=Math.max(pt,0),wt=Math.min(wt,We.count)):Ze!=null&&(pt=Math.max(pt,0),wt=Math.min(wt,Ze.count));let Yt=wt-pt;if(Yt<0||Yt===1/0)return;Ae.setup(he,ye,Xe,xe,We);let It,Tt=de;if(We!==null&&(It=N.get(We),Tt=ve,Tt.setIndex(It)),he.isMesh)ye.wireframe===!0?(J.setLineWidth(ye.wireframeLinewidth*Ge()),Tt.setMode(B.LINES)):Tt.setMode(B.TRIANGLES);else if(he.isLine){let et=ye.linewidth;et===void 0&&(et=1),J.setLineWidth(et*Ge()),he.isLineSegments?Tt.setMode(B.LINES):he.isLineLoop?Tt.setMode(B.LINE_LOOP):Tt.setMode(B.LINE_STRIP)}else he.isPoints?Tt.setMode(B.POINTS):he.isSprite&&Tt.setMode(B.TRIANGLES);if(he.isBatchedMesh)if(he._multiDrawInstances!==null)To("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Tt.renderMultiDrawInstances(he._multiDrawStarts,he._multiDrawCounts,he._multiDrawCount,he._multiDrawInstances);else if($.get("WEBGL_multi_draw"))Tt.renderMultiDraw(he._multiDrawStarts,he._multiDrawCounts,he._multiDrawCount);else{let et=he._multiDrawStarts,zt=he._multiDrawCounts,yt=he._multiDrawCount,ci=We?N.get(We).bytesPerElement:1,ao=se.get(ye).currentProgram.getUniforms();for(let li=0;li<yt;li++)ao.setValue(B,"_gl_DrawID",li),Tt.render(et[li]/ci,zt[li])}else if(he.isInstancedMesh)Tt.renderInstances(pt,Yt,he.count);else if(xe.isInstancedBufferGeometry){let et=xe._maxInstanceCount!==void 0?xe._maxInstanceCount:1/0,zt=Math.min(xe.instanceCount,et);Tt.renderInstances(pt,Yt,zt)}else Tt.render(pt,Yt)};function qe(k,le,xe){k.transparent===!0&&k.side===nn&&k.forceSinglePass===!1?(k.side=_n,k.needsUpdate=!0,Bc(k,le,xe),k.side=vr,k.needsUpdate=!0,Bc(k,le,xe),k.side=nn):Bc(k,le,xe)}this.compile=function(k,le,xe=null){xe===null&&(xe=k),d=me.get(xe),d.init(le),y.push(d),xe.traverseVisible(function(he){he.isLight&&he.layers.test(le.layers)&&(d.pushLight(he),he.castShadow&&d.pushShadow(he))}),k!==xe&&k.traverseVisible(function(he){he.isLight&&he.layers.test(le.layers)&&(d.pushLight(he),he.castShadow&&d.pushShadow(he))}),d.setupLights();let ye=new Set;return k.traverse(function(he){if(!(he.isMesh||he.isPoints||he.isLine||he.isSprite))return;let De=he.material;if(De)if(Array.isArray(De))for(let ke=0;ke<De.length;ke++){let Xe=De[ke];qe(Xe,xe,he),ye.add(Xe)}else qe(De,xe,he),ye.add(De)}),d=y.pop(),ye},this.compileAsync=function(k,le,xe=null){let ye=this.compile(k,le,xe);return new Promise(he=>{function De(){if(ye.forEach(function(ke){se.get(ke).currentProgram.isReady()&&ye.delete(ke)}),ye.size===0){he(k);return}setTimeout(De,10)}$.get("KHR_parallel_shader_compile")!==null?De():setTimeout(De,10)})};let Ke=null;function Rt(k){Ke&&Ke(k)}function Ht(){xi.stop()}function Fi(){xi.start()}let xi=new j0;xi.setAnimationLoop(Rt),typeof self<"u"&&xi.setContext(self),this.setAnimationLoop=function(k){Ke=k,we.setAnimationLoop(k),k===null?xi.stop():xi.start()},we.addEventListener("sessionstart",Ht),we.addEventListener("sessionend",Fi),this.render=function(k,le){if(le!==void 0&&le.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),le.parent===null&&le.matrixWorldAutoUpdate===!0&&le.updateMatrixWorld(),we.enabled===!0&&we.isPresenting===!0&&(we.cameraAutoUpdate===!0&&we.updateCamera(le),le=we.getCamera()),k.isScene===!0&&k.onBeforeRender(v,k,le,S),d=me.get(k,y.length),d.init(le),y.push(d),K.multiplyMatrices(le.projectionMatrix,le.matrixWorldInverse),ie.setFromProjectionMatrix(K,Mi,le.reversedDepth),Y=this.localClippingEnabled,oe=fe.init(this.clippingPlanes,Y),m=Z.get(k,_.length),m.init(),_.push(m),we.enabled===!0&&we.isPresenting===!0){let De=v.xr.getDepthSensingMesh();De!==null&&Lu(De,le,-1/0,v.sortObjects)}Lu(k,le,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(z,F),Ie=we.enabled===!1||we.isPresenting===!1||we.hasDepthSensing()===!1,Ie&&ne.addToRenderList(m,k),this.info.render.frame++,oe===!0&&fe.beginShadows();let xe=d.state.shadowsArray;re.render(xe,k,le),oe===!0&&fe.endShadows(),this.info.autoReset===!0&&this.info.reset();let ye=m.opaque,he=m.transmissive;if(d.setupLights(),le.isArrayCamera){let De=le.cameras;if(he.length>0)for(let ke=0,Xe=De.length;ke<Xe;ke++){let We=De[ke];np(ye,he,k,We)}Ie&&ne.render(k);for(let ke=0,Xe=De.length;ke<Xe;ke++){let We=De[ke];tp(m,k,We,We.viewport)}}else he.length>0&&np(ye,he,k,le),Ie&&ne.render(k),tp(m,k,le);S!==null&&A===0&&(ce.updateMultisampleRenderTarget(S),ce.updateRenderTargetMipmap(S)),k.isScene===!0&&k.onAfterRender(v,k,le),Ae.resetDefaultState(),w=-1,E=null,y.pop(),y.length>0?(d=y[y.length-1],oe===!0&&fe.setGlobalState(v.clippingPlanes,d.state.camera)):d=null,_.pop(),_.length>0?m=_[_.length-1]:m=null};function Lu(k,le,xe,ye){if(k.visible===!1)return;if(k.layers.test(le.layers)){if(k.isGroup)xe=k.renderOrder;else if(k.isLOD)k.autoUpdate===!0&&k.update(le);else if(k.isLight)d.pushLight(k),k.castShadow&&d.pushShadow(k);else if(k.isSprite){if(!k.frustumCulled||ie.intersectsSprite(k)){ye&&be.setFromMatrixPosition(k.matrixWorld).applyMatrix4(K);let ke=X.update(k),Xe=k.material;Xe.visible&&m.push(k,ke,Xe,xe,be.z,null)}}else if((k.isMesh||k.isLine||k.isPoints)&&(!k.frustumCulled||ie.intersectsObject(k))){let ke=X.update(k),Xe=k.material;if(ye&&(k.boundingSphere!==void 0?(k.boundingSphere===null&&k.computeBoundingSphere(),be.copy(k.boundingSphere.center)):(ke.boundingSphere===null&&ke.computeBoundingSphere(),be.copy(ke.boundingSphere.center)),be.applyMatrix4(k.matrixWorld).applyMatrix4(K)),Array.isArray(Xe)){let We=ke.groups;for(let tt=0,it=We.length;tt<it;tt++){let Ze=We[tt],pt=Xe[Ze.materialIndex];pt&&pt.visible&&m.push(k,ke,pt,xe,be.z,Ze)}}else Xe.visible&&m.push(k,ke,Xe,xe,be.z,null)}}let De=k.children;for(let ke=0,Xe=De.length;ke<Xe;ke++)Lu(De[ke],le,xe,ye)}function tp(k,le,xe,ye){let he=k.opaque,De=k.transmissive,ke=k.transparent;d.setupLightsView(xe),oe===!0&&fe.setGlobalState(v.clippingPlanes,xe),ye&&J.viewport(T.copy(ye)),he.length>0&&Nc(he,le,xe),De.length>0&&Nc(De,le,xe),ke.length>0&&Nc(ke,le,xe),J.buffers.depth.setTest(!0),J.buffers.depth.setMask(!0),J.buffers.color.setMask(!0),J.setPolygonOffset(!1)}function np(k,le,xe,ye){if((xe.isScene===!0?xe.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[ye.id]===void 0&&(d.state.transmissionRenderTarget[ye.id]=new sn(1,1,{generateMipmaps:!0,type:$.has("EXT_color_buffer_half_float")||$.has("EXT_color_buffer_float")?tr:mi,minFilter:Dt,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:xt.workingColorSpace}));let De=d.state.transmissionRenderTarget[ye.id],ke=ye.viewport||T;De.setSize(ke.z*v.transmissionResolutionScale,ke.w*v.transmissionResolutionScale);let Xe=v.getRenderTarget(),We=v.getActiveCubeFace(),tt=v.getActiveMipmapLevel();v.setRenderTarget(De),v.getClearColor(P),U=v.getClearAlpha(),U<1&&v.setClearColor(16777215,.5),v.clear(),Ie&&ne.render(xe);let it=v.toneMapping;v.toneMapping=Er;let Ze=ye.viewport;if(ye.viewport!==void 0&&(ye.viewport=void 0),d.setupLightsView(ye),oe===!0&&fe.setGlobalState(v.clippingPlanes,ye),Nc(k,xe,ye),ce.updateMultisampleRenderTarget(De),ce.updateRenderTargetMipmap(De),$.has("WEBGL_multisampled_render_to_texture")===!1){let pt=!1;for(let wt=0,Yt=le.length;wt<Yt;wt++){let It=le[wt],Tt=It.object,et=It.geometry,zt=It.material,yt=It.group;if(zt.side===nn&&Tt.layers.test(ye.layers)){let ci=zt.side;zt.side=_n,zt.needsUpdate=!0,ip(Tt,xe,ye,et,zt,yt),zt.side=ci,zt.needsUpdate=!0,pt=!0}}pt===!0&&(ce.updateMultisampleRenderTarget(De),ce.updateRenderTargetMipmap(De))}v.setRenderTarget(Xe,We,tt),v.setClearColor(P,U),Ze!==void 0&&(ye.viewport=Ze),v.toneMapping=it}function Nc(k,le,xe){let ye=le.isScene===!0?le.overrideMaterial:null;for(let he=0,De=k.length;he<De;he++){let ke=k[he],Xe=ke.object,We=ke.geometry,tt=ke.group,it=ke.material;it.allowOverride===!0&&ye!==null&&(it=ye),Xe.layers.test(xe.layers)&&ip(Xe,le,xe,We,it,tt)}}function ip(k,le,xe,ye,he,De){k.onBeforeRender(v,le,xe,ye,he,De),k.modelViewMatrix.multiplyMatrices(xe.matrixWorldInverse,k.matrixWorld),k.normalMatrix.getNormalMatrix(k.modelViewMatrix),he.onBeforeRender(v,le,xe,ye,k,De),he.transparent===!0&&he.side===nn&&he.forceSinglePass===!1?(he.side=_n,he.needsUpdate=!0,v.renderBufferDirect(xe,le,ye,he,k,De),he.side=vr,he.needsUpdate=!0,v.renderBufferDirect(xe,le,ye,he,k,De),he.side=nn):v.renderBufferDirect(xe,le,ye,he,k,De),k.onAfterRender(v,le,xe,ye,he,De)}function Bc(k,le,xe){le.isScene!==!0&&(le=_e);let ye=se.get(k),he=d.state.lights,De=d.state.shadowsArray,ke=he.state.version,Xe=Q.getParameters(k,he.state,De,le,xe),We=Q.getProgramCacheKey(Xe),tt=ye.programs;ye.environment=k.isMeshStandardMaterial?le.environment:null,ye.fog=le.fog,ye.envMap=(k.isMeshStandardMaterial?Me:ge).get(k.envMap||ye.environment),ye.envMapRotation=ye.environment!==null&&k.envMap===null?le.environmentRotation:k.envMapRotation,tt===void 0&&(k.addEventListener("dispose",Se),tt=new Map,ye.programs=tt);let it=tt.get(We);if(it!==void 0){if(ye.currentProgram===it&&ye.lightsStateVersion===ke)return sp(k,Xe),it}else Xe.uniforms=Q.getUniforms(k),k.onBeforeCompile(Xe,v),it=Q.acquireProgram(Xe,We),tt.set(We,it),ye.uniforms=Xe.uniforms;let Ze=ye.uniforms;return(!k.isShaderMaterial&&!k.isRawShaderMaterial||k.clipping===!0)&&(Ze.clippingPlanes=fe.uniform),sp(k,Xe),ye.needsLights=Ig(k),ye.lightsStateVersion=ke,ye.needsLights&&(Ze.ambientLightColor.value=he.state.ambient,Ze.lightProbe.value=he.state.probe,Ze.directionalLights.value=he.state.directional,Ze.directionalLightShadows.value=he.state.directionalShadow,Ze.spotLights.value=he.state.spot,Ze.spotLightShadows.value=he.state.spotShadow,Ze.rectAreaLights.value=he.state.rectArea,Ze.ltc_1.value=he.state.rectAreaLTC1,Ze.ltc_2.value=he.state.rectAreaLTC2,Ze.pointLights.value=he.state.point,Ze.pointLightShadows.value=he.state.pointShadow,Ze.hemisphereLights.value=he.state.hemi,Ze.directionalShadowMap.value=he.state.directionalShadowMap,Ze.directionalShadowMatrix.value=he.state.directionalShadowMatrix,Ze.spotShadowMap.value=he.state.spotShadowMap,Ze.spotLightMatrix.value=he.state.spotLightMatrix,Ze.spotLightMap.value=he.state.spotLightMap,Ze.pointShadowMap.value=he.state.pointShadowMap,Ze.pointShadowMatrix.value=he.state.pointShadowMatrix),ye.currentProgram=it,ye.uniformsList=null,it}function rp(k){if(k.uniformsList===null){let le=k.currentProgram.getUniforms();k.uniformsList=Oo.seqWithValue(le.seq,k.uniforms)}return k.uniformsList}function sp(k,le){let xe=se.get(k);xe.outputColorSpace=le.outputColorSpace,xe.batching=le.batching,xe.batchingColor=le.batchingColor,xe.instancing=le.instancing,xe.instancingColor=le.instancingColor,xe.instancingMorph=le.instancingMorph,xe.skinning=le.skinning,xe.morphTargets=le.morphTargets,xe.morphNormals=le.morphNormals,xe.morphColors=le.morphColors,xe.morphTargetsCount=le.morphTargetsCount,xe.numClippingPlanes=le.numClippingPlanes,xe.numIntersection=le.numClipIntersection,xe.vertexAlphas=le.vertexAlphas,xe.vertexTangents=le.vertexTangents,xe.toneMapping=le.toneMapping}function Rg(k,le,xe,ye,he){le.isScene!==!0&&(le=_e),ce.resetTextureUnits();let De=le.fog,ke=ye.isMeshStandardMaterial?le.environment:null,Xe=S===null?v.outputColorSpace:S.isXRRenderTarget===!0?S.texture.colorSpace:Es,We=(ye.isMeshStandardMaterial?Me:ge).get(ye.envMap||ke),tt=ye.vertexColors===!0&&!!xe.attributes.color&&xe.attributes.color.itemSize===4,it=!!xe.attributes.tangent&&(!!ye.normalMap||ye.anisotropy>0),Ze=!!xe.morphAttributes.position,pt=!!xe.morphAttributes.normal,wt=!!xe.morphAttributes.color,Yt=Er;ye.toneMapped&&(S===null||S.isXRRenderTarget===!0)&&(Yt=v.toneMapping);let It=xe.morphAttributes.position||xe.morphAttributes.normal||xe.morphAttributes.color,Tt=It!==void 0?It.length:0,et=se.get(ye),zt=d.state.lights;if(oe===!0&&(Y===!0||k!==E)){let On=k===E&&ye.id===w;fe.setState(ye,k,On)}let yt=!1;ye.version===et.__version?(et.needsLights&&et.lightsStateVersion!==zt.state.version||et.outputColorSpace!==Xe||he.isBatchedMesh&&et.batching===!1||!he.isBatchedMesh&&et.batching===!0||he.isBatchedMesh&&et.batchingColor===!0&&he.colorTexture===null||he.isBatchedMesh&&et.batchingColor===!1&&he.colorTexture!==null||he.isInstancedMesh&&et.instancing===!1||!he.isInstancedMesh&&et.instancing===!0||he.isSkinnedMesh&&et.skinning===!1||!he.isSkinnedMesh&&et.skinning===!0||he.isInstancedMesh&&et.instancingColor===!0&&he.instanceColor===null||he.isInstancedMesh&&et.instancingColor===!1&&he.instanceColor!==null||he.isInstancedMesh&&et.instancingMorph===!0&&he.morphTexture===null||he.isInstancedMesh&&et.instancingMorph===!1&&he.morphTexture!==null||et.envMap!==We||ye.fog===!0&&et.fog!==De||et.numClippingPlanes!==void 0&&(et.numClippingPlanes!==fe.numPlanes||et.numIntersection!==fe.numIntersection)||et.vertexAlphas!==tt||et.vertexTangents!==it||et.morphTargets!==Ze||et.morphNormals!==pt||et.morphColors!==wt||et.toneMapping!==Yt||et.morphTargetsCount!==Tt)&&(yt=!0):(yt=!0,et.__version=ye.version);let ci=et.currentProgram;yt===!0&&(ci=Bc(ye,le,he));let ao=!1,li=!1,pa=!1,Vt=ci.getUniforms(),vi=et.uniforms;if(J.useProgram(ci.program)&&(ao=!0,li=!0,pa=!0),ye.id!==w&&(w=ye.id,li=!0),ao||E!==k){J.buffers.depth.getReversed()&&k.reversedDepth!==!0&&(k._reversedDepth=!0,k.updateProjectionMatrix()),Vt.setValue(B,"projectionMatrix",k.projectionMatrix),Vt.setValue(B,"viewMatrix",k.matrixWorldInverse);let Zn=Vt.map.cameraPosition;Zn!==void 0&&Zn.setValue(B,pe.setFromMatrixPosition(k.matrixWorld)),ee.logarithmicDepthBuffer&&Vt.setValue(B,"logDepthBufFC",2/(Math.log(k.far+1)/Math.LN2)),(ye.isMeshPhongMaterial||ye.isMeshToonMaterial||ye.isMeshLambertMaterial||ye.isMeshBasicMaterial||ye.isMeshStandardMaterial||ye.isShaderMaterial)&&Vt.setValue(B,"isOrthographic",k.isOrthographicCamera===!0),E!==k&&(E=k,li=!0,pa=!0)}if(he.isSkinnedMesh){Vt.setOptional(B,he,"bindMatrix"),Vt.setOptional(B,he,"bindMatrixInverse");let On=he.skeleton;On&&(On.boneTexture===null&&On.computeBoneTexture(),Vt.setValue(B,"boneTexture",On.boneTexture,ce))}he.isBatchedMesh&&(Vt.setOptional(B,he,"batchingTexture"),Vt.setValue(B,"batchingTexture",he._matricesTexture,ce),Vt.setOptional(B,he,"batchingIdTexture"),Vt.setValue(B,"batchingIdTexture",he._indirectTexture,ce),Vt.setOptional(B,he,"batchingColorTexture"),he._colorsTexture!==null&&Vt.setValue(B,"batchingColorTexture",he._colorsTexture,ce));let yi=xe.morphAttributes;if((yi.position!==void 0||yi.normal!==void 0||yi.color!==void 0)&&te.update(he,xe,ci),(li||et.receiveShadow!==he.receiveShadow)&&(et.receiveShadow=he.receiveShadow,Vt.setValue(B,"receiveShadow",he.receiveShadow)),ye.isMeshGouraudMaterial&&ye.envMap!==null&&(vi.envMap.value=We,vi.flipEnvMap.value=We.isCubeTexture&&We.isRenderTargetTexture===!1?-1:1),ye.isMeshStandardMaterial&&ye.envMap===null&&le.environment!==null&&(vi.envMapIntensity.value=le.environmentIntensity),li&&(Vt.setValue(B,"toneMappingExposure",v.toneMappingExposure),et.needsLights&&Cg(vi,pa),De&&ye.fog===!0&&ue.refreshFogUniforms(vi,De),ue.refreshMaterialUniforms(vi,ye,D,G,d.state.transmissionRenderTarget[k.id]),Oo.upload(B,rp(et),vi,ce)),ye.isShaderMaterial&&ye.uniformsNeedUpdate===!0&&(Oo.upload(B,rp(et),vi,ce),ye.uniformsNeedUpdate=!1),ye.isSpriteMaterial&&Vt.setValue(B,"center",he.center),Vt.setValue(B,"modelViewMatrix",he.modelViewMatrix),Vt.setValue(B,"normalMatrix",he.normalMatrix),Vt.setValue(B,"modelMatrix",he.matrixWorld),ye.isShaderMaterial||ye.isRawShaderMaterial){let On=ye.uniformsGroups;for(let Zn=0,Du=On.length;Zn<Du;Zn++){let fs=On[Zn];Ne.update(fs,ci),Ne.bind(fs,ci)}}return ci}function Cg(k,le){k.ambientLightColor.needsUpdate=le,k.lightProbe.needsUpdate=le,k.directionalLights.needsUpdate=le,k.directionalLightShadows.needsUpdate=le,k.pointLights.needsUpdate=le,k.pointLightShadows.needsUpdate=le,k.spotLights.needsUpdate=le,k.spotLightShadows.needsUpdate=le,k.rectAreaLights.needsUpdate=le,k.hemisphereLights.needsUpdate=le}function Ig(k){return k.isMeshLambertMaterial||k.isMeshToonMaterial||k.isMeshPhongMaterial||k.isMeshStandardMaterial||k.isShadowMaterial||k.isShaderMaterial&&k.lights===!0}this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return S},this.setRenderTargetTextures=function(k,le,xe){let ye=se.get(k);ye.__autoAllocateDepthBuffer=k.resolveDepthBuffer===!1,ye.__autoAllocateDepthBuffer===!1&&(ye.__useRenderToTexture=!1),se.get(k.texture).__webglTexture=le,se.get(k.depthTexture).__webglTexture=ye.__autoAllocateDepthBuffer?void 0:xe,ye.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(k,le){let xe=se.get(k);xe.__webglFramebuffer=le,xe.__useDefaultFramebuffer=le===void 0};let Pg=B.createFramebuffer();this.setRenderTarget=function(k,le=0,xe=0){S=k,M=le,A=xe;let ye=!0,he=null,De=!1,ke=!1;if(k){let We=se.get(k);if(We.__useDefaultFramebuffer!==void 0)J.bindFramebuffer(B.FRAMEBUFFER,null),ye=!1;else if(We.__webglFramebuffer===void 0)ce.setupRenderTarget(k);else if(We.__hasExternalTextures)ce.rebindTextures(k,se.get(k.texture).__webglTexture,se.get(k.depthTexture).__webglTexture);else if(k.depthBuffer){let Ze=k.depthTexture;if(We.__boundDepthTexture!==Ze){if(Ze!==null&&se.has(Ze)&&(k.width!==Ze.image.width||k.height!==Ze.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ce.setupDepthRenderbuffer(k)}}let tt=k.texture;(tt.isData3DTexture||tt.isDataArrayTexture||tt.isCompressedArrayTexture)&&(ke=!0);let it=se.get(k).__webglFramebuffer;k.isWebGLCubeRenderTarget?(Array.isArray(it[le])?he=it[le][xe]:he=it[le],De=!0):k.samples>0&&ce.useMultisampledRTT(k)===!1?he=se.get(k).__webglMultisampledFramebuffer:Array.isArray(it)?he=it[xe]:he=it,T.copy(k.viewport),R.copy(k.scissor),C=k.scissorTest}else T.copy(L).multiplyScalar(D).floor(),R.copy(V).multiplyScalar(D).floor(),C=W;if(xe!==0&&(he=Pg),J.bindFramebuffer(B.FRAMEBUFFER,he)&&ye&&J.drawBuffers(k,he),J.viewport(T),J.scissor(R),J.setScissorTest(C),De){let We=se.get(k.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+le,We.__webglTexture,xe)}else if(ke){let We=le;for(let tt=0;tt<k.textures.length;tt++){let it=se.get(k.textures[tt]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+tt,it.__webglTexture,xe,We)}}else if(k!==null&&xe!==0){let We=se.get(k.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,We.__webglTexture,xe)}w=-1},this.readRenderTargetPixels=function(k,le,xe,ye,he,De,ke,Xe=0){if(!(k&&k.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let We=se.get(k).__webglFramebuffer;if(k.isWebGLCubeRenderTarget&&ke!==void 0&&(We=We[ke]),We){J.bindFramebuffer(B.FRAMEBUFFER,We);try{let tt=k.textures[Xe],it=tt.format,Ze=tt.type;if(!ee.textureFormatReadable(it)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ee.textureTypeReadable(Ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}le>=0&&le<=k.width-ye&&xe>=0&&xe<=k.height-he&&(k.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Xe),B.readPixels(le,xe,ye,he,Re.convert(it),Re.convert(Ze),De))}finally{let tt=S!==null?se.get(S).__webglFramebuffer:null;J.bindFramebuffer(B.FRAMEBUFFER,tt)}}},this.readRenderTargetPixelsAsync=async function(k,le,xe,ye,he,De,ke,Xe=0){if(!(k&&k.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let We=se.get(k).__webglFramebuffer;if(k.isWebGLCubeRenderTarget&&ke!==void 0&&(We=We[ke]),We)if(le>=0&&le<=k.width-ye&&xe>=0&&xe<=k.height-he){J.bindFramebuffer(B.FRAMEBUFFER,We);let tt=k.textures[Xe],it=tt.format,Ze=tt.type;if(!ee.textureFormatReadable(it))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ee.textureTypeReadable(Ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let pt=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,pt),B.bufferData(B.PIXEL_PACK_BUFFER,De.byteLength,B.STREAM_READ),k.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Xe),B.readPixels(le,xe,ye,he,Re.convert(it),Re.convert(Ze),0);let wt=S!==null?se.get(S).__webglFramebuffer:null;J.bindFramebuffer(B.FRAMEBUFFER,wt);let Yt=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await M0(B,Yt,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,pt),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,De),B.deleteBuffer(pt),B.deleteSync(Yt),De}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(k,le=null,xe=0){let ye=Math.pow(2,-xe),he=Math.floor(k.image.width*ye),De=Math.floor(k.image.height*ye),ke=le!==null?le.x:0,Xe=le!==null?le.y:0;ce.setTexture2D(k,0),B.copyTexSubImage2D(B.TEXTURE_2D,xe,0,0,ke,Xe,he,De),J.unbindTexture()};let Lg=B.createFramebuffer(),Dg=B.createFramebuffer();this.copyTextureToTexture=function(k,le,xe=null,ye=null,he=0,De=null){De===null&&(he!==0?(To("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),De=he,he=0):De=0);let ke,Xe,We,tt,it,Ze,pt,wt,Yt,It=k.isCompressedTexture?k.mipmaps[De]:k.image;if(xe!==null)ke=xe.max.x-xe.min.x,Xe=xe.max.y-xe.min.y,We=xe.isBox3?xe.max.z-xe.min.z:1,tt=xe.min.x,it=xe.min.y,Ze=xe.isBox3?xe.min.z:0;else{let yi=Math.pow(2,-he);ke=Math.floor(It.width*yi),Xe=Math.floor(It.height*yi),k.isDataArrayTexture?We=It.depth:k.isData3DTexture?We=Math.floor(It.depth*yi):We=1,tt=0,it=0,Ze=0}ye!==null?(pt=ye.x,wt=ye.y,Yt=ye.z):(pt=0,wt=0,Yt=0);let Tt=Re.convert(le.format),et=Re.convert(le.type),zt;le.isData3DTexture?(ce.setTexture3D(le,0),zt=B.TEXTURE_3D):le.isDataArrayTexture||le.isCompressedArrayTexture?(ce.setTexture2DArray(le,0),zt=B.TEXTURE_2D_ARRAY):(ce.setTexture2D(le,0),zt=B.TEXTURE_2D),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,le.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,le.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,le.unpackAlignment);let yt=B.getParameter(B.UNPACK_ROW_LENGTH),ci=B.getParameter(B.UNPACK_IMAGE_HEIGHT),ao=B.getParameter(B.UNPACK_SKIP_PIXELS),li=B.getParameter(B.UNPACK_SKIP_ROWS),pa=B.getParameter(B.UNPACK_SKIP_IMAGES);B.pixelStorei(B.UNPACK_ROW_LENGTH,It.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,It.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,tt),B.pixelStorei(B.UNPACK_SKIP_ROWS,it),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Ze);let Vt=k.isDataArrayTexture||k.isData3DTexture,vi=le.isDataArrayTexture||le.isData3DTexture;if(k.isDepthTexture){let yi=se.get(k),On=se.get(le),Zn=se.get(yi.__renderTarget),Du=se.get(On.__renderTarget);J.bindFramebuffer(B.READ_FRAMEBUFFER,Zn.__webglFramebuffer),J.bindFramebuffer(B.DRAW_FRAMEBUFFER,Du.__webglFramebuffer);for(let fs=0;fs<We;fs++)Vt&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,se.get(k).__webglTexture,he,Ze+fs),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,se.get(le).__webglTexture,De,Yt+fs)),B.blitFramebuffer(tt,it,ke,Xe,pt,wt,ke,Xe,B.DEPTH_BUFFER_BIT,B.NEAREST);J.bindFramebuffer(B.READ_FRAMEBUFFER,null),J.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(he!==0||k.isRenderTargetTexture||se.has(k)){let yi=se.get(k),On=se.get(le);J.bindFramebuffer(B.READ_FRAMEBUFFER,Lg),J.bindFramebuffer(B.DRAW_FRAMEBUFFER,Dg);for(let Zn=0;Zn<We;Zn++)Vt?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,yi.__webglTexture,he,Ze+Zn):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,yi.__webglTexture,he),vi?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,On.__webglTexture,De,Yt+Zn):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,On.__webglTexture,De),he!==0?B.blitFramebuffer(tt,it,ke,Xe,pt,wt,ke,Xe,B.COLOR_BUFFER_BIT,B.NEAREST):vi?B.copyTexSubImage3D(zt,De,pt,wt,Yt+Zn,tt,it,ke,Xe):B.copyTexSubImage2D(zt,De,pt,wt,tt,it,ke,Xe);J.bindFramebuffer(B.READ_FRAMEBUFFER,null),J.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else vi?k.isDataTexture||k.isData3DTexture?B.texSubImage3D(zt,De,pt,wt,Yt,ke,Xe,We,Tt,et,It.data):le.isCompressedArrayTexture?B.compressedTexSubImage3D(zt,De,pt,wt,Yt,ke,Xe,We,Tt,It.data):B.texSubImage3D(zt,De,pt,wt,Yt,ke,Xe,We,Tt,et,It):k.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,De,pt,wt,ke,Xe,Tt,et,It.data):k.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,De,pt,wt,It.width,It.height,Tt,It.data):B.texSubImage2D(B.TEXTURE_2D,De,pt,wt,ke,Xe,Tt,et,It);B.pixelStorei(B.UNPACK_ROW_LENGTH,yt),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,ci),B.pixelStorei(B.UNPACK_SKIP_PIXELS,ao),B.pixelStorei(B.UNPACK_SKIP_ROWS,li),B.pixelStorei(B.UNPACK_SKIP_IMAGES,pa),De===0&&le.generateMipmaps&&B.generateMipmap(zt),J.unbindTexture()},this.initRenderTarget=function(k){se.get(k).__webglFramebuffer===void 0&&ce.setupRenderTarget(k)},this.initTexture=function(k){k.isCubeTexture?ce.setTextureCube(k,0):k.isData3DTexture?ce.setTexture3D(k,0):k.isDataArrayTexture||k.isCompressedArrayTexture?ce.setTexture2DArray(k,0):ce.setTexture2D(k,0),J.unbindTexture()},this.resetState=function(){M=0,A=0,S=null,J.reset(),Ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Mi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=xt._getDrawingBufferColorSpace(e),t.unpackColorSpace=xt._getUnpackColorSpace()}};var sd=`
  const float TANGENT = .1743, CURVE = .031331, RADIUS = 985., HEIGHT = 15.43;
  const float THETA = 1.39561, SPREAD = 1.45, BACK = .17;

  float groundDistance(float along, float flatness) {
    float root = sqrt(max(0., along * along - CURVE * flatness * flatness));
    return CURVE * RADIUS * flatness / (along + root);
  }
`,rm=`
  uvec3 scramble(uvec3 v) {
    v = v * 1664525u + 1013904223u;
    v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y;
    v ^= v >> 16u;
    v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y;
    return v;
  }
  vec3 random3(ivec3 p) { return vec3(scramble(uvec3(p + 40000)) >> 8u) / 16777216.; }
`,Wb=`
  uniform float layer;
  ${rm}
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
`,sm=`
  uniform highp sampler3D noise;
  float soft(vec2 p, float slice) { return textureLod(noise, vec3(p * .25, slice), 0.).a * 2. - 1.; }
`,om=`
  const vec2 REACH = vec2(380., 260.), CORNER = vec2(-190., -70.);
`,Xb=`
  uniform vec2 size;
  ${sm}
  ${om}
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
`,am=`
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
`,qb=`
  uniform sampler2D weather;
  uniform highp sampler3D noise;
  ${sd}
  ${am}
  ${om}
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
`,Yb=`
  ${sd}
  ${am}
  ${rm}
  ${sm}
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
`,Zb=`
  varying vec3 ray;
  void main() {
    // Reconstruct the world direction without camera translation or a far-plane scale.
    vec2 xy = (position.xy + projectionMatrix[2].xy) /
              vec2(projectionMatrix[0].x, projectionMatrix[1].y);
    ray = vec3(xy, -1.0) * mat3(viewMatrix);
    gl_Position = vec4(position.xy, 1.0, 1.0);
  }
`,$b=`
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
`,Kb="void main() { gl_Position = vec4(position.xy, 0., 1.); }";function Jb(n,e,t){let i=new Oi,r=new ws,s=new ze(new bt(2,2));s.frustumCulled=!1,i.add(s);let o=n.getRenderTarget(),a=n.getActiveCubeFace(),c=n.getActiveMipmapLevel(),l=n.shadowMap.autoUpdate;n.shadowMap.autoUpdate=!1;let u=[s.geometry],f={depthBuffer:!1,type:mi},p={...f,minFilter:Dt,magFilter:St};function h(R,C,P={}){let U=new _t({vertexShader:Kb,fragmentShader:R,uniforms:C,defines:P,depthTest:!1,depthWrite:!1});return u.push(U),U}function g(R,C,P=!0,U=0){s.material=C,R.texture.generateMipmaps=P&&R.texture.minFilter===Dt,n.setRenderTarget(R,U),n.render(i,r)}let x=64,m=x.toFixed(1),d={value:0},_=new Ua(x,x,x,p);_.texture.wrapS=_.texture.wrapT=_.texture.wrapR=Ot;let y=h(Wb,{layer:d},{SIZE:m});for(let R=0;R<x;R++)d.value=R,g(_,y,R===x-1,R);let v={value:_.texture},b=new sn(1024,704,f);g(b,h(Xb,{noise:v,size:{value:new Ee(1024,704)}})),u.push(_,b);let M=e*2,A=Math.round(e*1.17),S=new sn(M,A,p),w=new sn(M,A,{...p,format:$r});g(w,h(Yb,{noise:v,extent:{value:e}}));let E=h(qb,{noise:v,weather:{value:b.texture},extent:{value:e}},{SIZE:m,STEPS:t}),T=8;S.scissorTest=!0;for(let R=0;R<T;R++){let C=Math.floor(A*R/T);S.scissor.set(0,C,M,Math.floor(A*(R+1)/T)-C),g(S,E,R===T-1),n.getContext().flush()}n.setRenderTarget(o,a,c),n.shadowMap.autoUpdate=l;for(let R of u)R.dispose();return{clouds:S,surface:w,extent:e,users:0}}var kh=new WeakMap;function jb(n){let e=kh.get(n);!e||--e.users>0||(e.clouds.dispose(),e.surface.dispose(),kh.delete(n))}function im(n,e=new H){return e.set(-.555,.049+.3*(n-.5),-1).normalize()}var Oh=[[9,28],[-18,82],[-28,32],[24,47],[-25,60]];function Qb(n,e=new H){let i=Math.floor(n/9.5),r=n-i*9.5,s=nt.smoothstep(r,2,3.3)*(1-nt.smoothstep(r,3.3,6.6)),[o,a]=Oh[(i*2%Oh.length+Oh.length)%Oh.length];return e.set(o,a,s)}function Hh(n){let e=im(.5),t={clouds:{value:null},surface:{value:null},seconds:{value:0},night:{value:0},turn:{value:0},sun:{value:e},strike:{value:new H}},i=new _t({uniforms:t,vertexShader:Zb,fragmentShader:$b,depthWrite:!1}),r=new ze(new bt(2,2),i);r.name="Orbital sunrise",r.frustumCulled=!1,r.renderOrder=1e3;let s=new Ee,o;r.onBeforeRender=c=>{c.getDrawingBufferSize(s);let l=s.x*s.y>7e5?1120:704,u=kh.get(c);if(!(o===c&&u?.extent>=l&&t.clouds.value===u.clouds.texture&&t.surface.value===u.surface.texture)){if(!u||u.extent<l){let f=Jb(c,l,l>704?96:64);u&&(u.clouds.dispose(),u.surface.dispose(),f.users=u.users),kh.set(c,u=f)}o||u.users++,o=c,t.clouds.value=u.clouds.texture,t.surface.value=u.surface.texture}},i.addEventListener("dispose",()=>{o&&jb(o),o=null}),n.add(r);function a(c,l){let u=Number.isFinite(l?.dawn)?nt.clamp(l.dawn,0,1):.5;Number.isFinite(c)&&(t.seconds.value=c,t.turn.value=.2*Math.sin(c*.0024),Qb(c,t.strike.value)),t.night.value=1-nt.smoothstep(u,.08,.4),im(u,e)}return{update:a,sun:e}}function Ft(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},o={},a=n[0].morphTargetsRelative,c=new $e,l=0;for(let u=0;u<n.length;++u){let f=n[u],p=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let h in f.attributes){if(!i.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+h+'" attribute exists among all geometries, or in none of them.'),null;s[h]===void 0&&(s[h]=[]),s[h].push(f.attributes[h]),p++}if(p!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let h in f.morphAttributes){if(!r.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[h]===void 0&&(o[h]=[]),o[h].push(f.morphAttributes[h])}if(e){let h;if(t)h=f.index.count;else if(f.attributes.position!==void 0)h=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,h,u),l+=h}}if(t){let u=0,f=[];for(let p=0;p<n.length;++p){let h=n[p].index;for(let g=0;g<h.count;++g)f.push(h.getX(g)+u);u+=n[p].attributes.position.count}c.setIndex(f)}for(let u in s){let f=cm(s[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,f)}for(let u in o){let f=o[u][0].length;if(f===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let p=0;p<f;++p){let h=[];for(let x=0;x<o[u].length;++x)h.push(o[u][x][p]);let g=cm(h);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(g)}}return c}function cm(n){let e,t,i,r=-1,s=0;for(let l=0;l<n.length;++l){let u=n[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*t}let o=new e(s),a=new Je(o,t,i),c=0;for(let l=0;l<n.length;++l){let u=n[l];if(u.isInterleavedBufferAttribute){let f=c/t;for(let p=0,h=u.count;p<h;p++)for(let g=0;g<t;g++){let x=u.getComponent(p,g);a.setComponent(p+f,g,x)}}else o.set(u.array,c);c+=u.count*t}return r!==void 0&&(a.gpuType=r),a}var Tr=Math.PI*2,zo=461329,lc=1579814,od=662328,zh=1127786,Nn=15115087,Wi=16764291,Gi=9391138,cc=4275002,Vh=2301730,hc=15125937;function Ws(n){let e=new Map;function t(c,l,u,f=0,p=0,h=0){let g=u.index?u.toNonIndexed():u;g.translate(f,p,h);let x=g.attributes.position,m=new Ue(l),d=new Float32Array(x.count*3),_=new Float32Array(x.count*2);for(let y=0;y<x.count;y++)m.toArray(d,3*y),_[y*2]=(x.getX(y)+x.getZ(y)*.38)/95,_[y*2+1]=(x.getY(y)+x.getZ(y)*.19)/95;g.setAttribute("color",new Je(d,3)),g.setAttribute("uv",new Je(_,2)),e.has(c)||e.set(c,[]),e.get(c).push(g)}function i(c,l,u,f,p,h){let g=new vt(u.map(([x,m])=>new Ee(x,m)));t(c,l,new yn(g,{depth:p,bevelEnabled:h>0,bevelSegments:3,bevelThickness:h,bevelSize:h}),0,0,f-p-h)}function r(c,l,u,f,p=8){let h=new ei(u.map(g=>new H(...g)));t(c,l,new Vi(h,(u.length-1)*5,f,p))}function s(c,l,u,f,p,h,g,x=h,m=40){let d=new Et(h,x,g,m).rotateX(Math.PI/2);t(c,l,d,u,f,p-g/2)}function o(c,l,u,f,p,h,g){t(c,l,new mn(h,g,8,h>25?56:28),u,f,p)}function a(c=!1){for(let[l,u]of e){let f=Ft(u),p=new ze(f,l);if(n.add(p),c){let h=p.clone();h.scale.x=-1,n.add(h)}}e.clear()}return{cast:t,plate:i,wire:r,disc:s,rim:o,finish:a}}function hm(n,e){let t=document.createElement("canvas");t.width=t.height=n;let i=t.getContext("2d");if(!i)throw new Error("Cockpit instruments require Canvas 2D.");e(i);let r=new di(t);return r.colorSpace=Lt,r.anisotropy=4,r}function e3(){let n=hm(256,t=>{let i=t.createImageData(256,256),r=314;for(let s=0;s<i.data.length;s+=4){r=Math.imul(r,1664525)+1013904223>>>0;let o=209+(r>>>27)+((s/4+(s>>10))%5<2?15:0);i.data[s]=i.data[s+1]=i.data[s+2]=o,i.data[s+3]=255}t.putImageData(i,0,0),t.strokeStyle="#22180027",t.lineWidth=2.4;for(let s=0;s<=256;s+=64)for(let o=0;o<=256;o+=64){t.beginPath();for(let a=0;a<=16;a++){let c=a*Tr/16,l=a%2?22:32;t.lineTo(s+Math.cos(c)*l,o+Math.sin(c)*l)}t.stroke()}});n.wrapS=n.wrapT=Ot;let e=(t,i,r)=>new rt({vertexColors:!0,metalness:t,roughness:i,...r});return{metal:e(.67,.27,{envMapIntensity:1.35}),shell:e(.29,.48,{map:n}),glove:e(.05,.71,{map:n,bumpMap:n,bumpScale:.0011}),edge:new tn({vertexColors:!0,color:new Ue(1.6,1.6,1.6)}),lamp:new tn({vertexColors:!0})}}function um(n,e,t,i,r,s,o){for(let a=0;a<2;a++){let c=[];for(let u=0;u<8;u++){let f=u*Tr/8,p=f+(a?1:-1)*Tr/16,h=s*(u%2?.74:1),g=[h*Math.cos(f),h*Math.sin(f),0],x=[s*.29*Math.cos(p),s*.29*Math.sin(p),.4];c.push(0,0,s*.26,...a?g:x,...a?x:g)}let l=new $e;l.setAttribute("position",new Pe(c,3)),l.computeVertexNormals(),o&&l.applyQuaternion(o),n.cast(e,a?Wi:Nn,l,t,i,r)}}function t3(n,{metal:e,shell:t,edge:i}){let r=Ws(n),s=x=>[...x.slice(1).reverse().map(([m,d])=>[-m,d]),...x],o=x=>new Ts(s(x).map(([m,d])=>new Ee(m,d))).getPoints(64).map(m=>[m.x,m.y]),a=[[0,-109],[180,-114],[352,-126],[534,-155],[690,-182],[860,-225],[1170,-310],[1890,-360]],c=[[0,-129],[144,-137],[267,-154],[351,-175],[388,-191],[450,-236],[567,-257],[667,-278],[719,-306],[800,-399],[1044,-684]],l=[[0,-308],[144,-310],[236,-321],[388,-363],[490,-420],[617,-550],[910,-943]];for(let[x,m,d,_]of[[a,-27,od,7],[c,-15,hc,7]]){let y=o(x);r.plate(t,d,[...y,[-y[0][0],-1500],[y[0][0],-1500]],m,16,_)}let u=o(c).map(([x,m])=>[x*.944,m-12]);r.plate(t,lc,[...u,[980,-1300],[-980,-1300]],0,21,5);let f=o(l).map(([x,m])=>[x*.94,m-3]);r.plate(t,395535,[...f,[840,-1250],[-840,-1250]],6,10,3);for(let[x,m,d,_,y,v]of[[a,0,-22,10,zo,t],[a,4,-14,2.7,Wi,e],[a,6,-12,.95,9951231,i],[a,-5,-13,2.3,Gi,e],[c,3,-9,3.4,Nn,e],[c,5,-7,1.25,Wi,e],[l,4,6,4,lc,e],[l,0,9,1.1,Gi,e]])r.wire(v,y,s(x).map(([b,M])=>[b,M+m,d]),_);r.wire(e,Nn,s(c).map(([x,m])=>[.944*x,m-12,2]),2.4),r.finish();let p=Ws(n),h=[[514,-173],[588,-163],[636,-139],[689,-74],[749,78],[813,294],[880,558],[985,1010]],g=[[684,-76],[708,-65],[715,-156],[759,-204],[915,-232]];p.plate(t,od,[[480,-162],[595,-162],[644,-141],[694,-71],[726,-73],[734,-160],[775,-206],[860,-224],[802,-242],[539,-194]],-21,18,4);for(let[x,m,d,_,y]of[[24,-29,25,lc,t],[15,-14,13,Gi,e],[10,-8,8,hc,t],[1,-5,3,Wi,e],[0,-2,1,10344186,i],[20,-4,2,Nn,e],[39,-9,4,Gi,e]])p.wire(y,_,h.map(([v,b],M)=>[v+x*Math.min(1,M/3),b,m-(M===0?32:0)]),d);p.wire(e,Gi,g.map(([x,m])=>[x+18,m,-17]),12),p.wire(e,Wi,g.map(([x,m])=>[x+16,m,-6]),3),p.wire(e,Nn,[[555,-165,-9],[633,-184,-9],[690,-194,-9],[684,-151,-9],[693,-99,-9]],2.6),p.disc(e,Nn,702,-71,0,4,8,5,12),p.finish(!0)}function lm(n){let e=n==="attitude",t=n==="trim",i=hm(512,r=>{r.translate(256,256);let s=r.createRadialGradient(0,0,3,0,0,256);if(s.addColorStop(0,e?"#ffc36a":"#20334a"),s.addColorStop(.24,e?"#6ab6e0":"#182c44"),s.addColorStop(.7,e?"#17497d":"#101929"),s.addColorStop(1,"#03050a"),r.fillStyle=s,r.fillRect(-256,-256,512,512),e){let c=r.createLinearGradient(0,0,0,248);c.addColorStop(0,"#483121"),c.addColorStop(.32,"#1c1b22"),c.addColorStop(1,"#040811"),r.fillStyle=c,r.fillRect(-256,0,512,256),r.fillStyle="#ffc466",r.fillRect(-256,-4,512,8),r.fillStyle="#f3efca";for(let l=-3;l<=3;l++){if(!l)continue;let u=l%2?34:74;r.fillRect(-u/2,52*l,u,3)}}if(t){r.strokeStyle="#ffab40",r.lineWidth=17,r.shadowBlur=20,r.shadowColor="#fa661c",r.beginPath(),r.arc(0,6,148,Math.PI,Tr),r.stroke(),r.fillStyle="#ffcc74",r.fillRect(-208,5,416,9),r.beginPath(),r.moveTo(0,24),r.lineTo(-48,122),r.lineTo(0,99),r.lineTo(48,122),r.fill();return}let o=e?36:60;r.textAlign="center",r.textBaseline="middle",r.font="bold 32px monospace";for(let c=0;c<o;c++){let l=c*Tr/o,u=c%(e?3:5)===0;!e&&c>25&&c<35||(r.fillStyle=u?"#ffd486":"#d99b50",r.save(),r.rotate(l),r.fillRect(u?-3:-1.5,-238,u?6:3,u?31:13),r.restore(),!e&&u&&r.fillText(String((c+25)%60/5*(n==="brake"?10:1)),176*Math.sin(l),-176*Math.cos(l)))}e||(r.font="bold 26px monospace",r.fillStyle="#e0ad66",r.fillText(n==="brake"?"BRK %":"G",0,126));let a=r.createLinearGradient(-40,-239,58,143);a.addColorStop(0,"#bcdfff17"),a.addColorStop(.41,"#d0edff09"),a.addColorStop(.42,"#10182800"),r.fillStyle=a,r.fillRect(-256,-256,512,512)});return new tn({map:i,color:new Ue(1.65,1.65,1.65)})}function n3(n,{metal:e,shell:t,edge:i,lamp:r}){let s=Ws(n),o=lm("trim");function a(d,_,y,v){s.disc(t,zo,_,y,7,v+7,9,v+10),s.disc(e,Gi,_,y,12,v+4,6,v+7),s.rim(e,Wi,_,y,12,v+3,2.3),s.rim(e,zo,_,y,13,v,1.55);let b=new ze(new ki(v,64),d==="trim"?o:lm(d));return b.position.set(_,y,12.5),n.add(b),b}let c=a("attitude",0,-206,61);s.wire(i,16297536,[[-55,-206,14],[55,-206,14]],1.45),s.plate(i,16764792,[[0,-201],[5,-206],[0,-211],[-5,-206]],16,1,0),s.plate(e,Nn,[[-8,-265],[-3,-253],[3,-253],[8,-265]],16,2,.6);let l=a("brake",-149,-214,48),u=a("load",149,-214,48);for(let d of[-1,1]){a("trim",293*d,-226,25);for(let _ of[76,217])for(let y of[_===76?-155:-172,-265])s.disc(e,Gi,d*_,y,5,4.3,5,5,12),s.disc(e,zo,d*_,y,5.4,2,1,2,6)}s.finish();let f=new dt,p=Ws(f);p.plate(i,16760667,[[-1,44],[1,44],[2,-12],[0,-18],[-2,-12]],2,1,.25),p.disc(e,Wi,0,0,4,4,3,5,16),p.finish();let h=f.clone();f.position.copy(l.position),h.position.copy(u.position),n.add(f,h);let g=Ws(n),x=[[344,-291],[526,-293],[547,-301],[598,-355],[600,-363],[578,-362],[465,-343],[346,-333],[337,-317],[333,-301]];g.plate(e,Gi,x,12,18,5),g.plate(e,Wi,x,14,5,3),g.plate(t,lc,x,16,4,1.5);let m=[[541,-387],[566,-374],[621,-390],[681,-443],[747,-533],[685,-535],[590,-452]];g.plate(e,Nn,m,12,16,5),g.plate(t,zh,m,14,4,2);for(let d=0;d<3;d++){let _=364+28*d;g.disc(e,zo,_,-313,19,12,4,13,24),g.rim(e,Nn,_,-313,19,9.5,1.8),g.cast(r,16777215,new Qt(8,16,10).scale(1,1,.49),_,-313,19)}for(let[d,_,y]of[[368,-244,2],[471,-310,17],[526,-323,17]]){g.disc(e,zo,d,_,y+2,20,3,21),g.disc(e,Gi,d,_,y+12,16,10,18);for(let v=0;v<20;v++){let b=Tr*v/20;g.cast(e,Nn,new ct(1.6,1.6,9).rotateZ(b),d+16.6*Math.cos(b),_+16.6*Math.sin(b),y+7)}g.rim(e,Wi,d,_,y+12,15.5,1.4),g.disc(e,Nn,d,_,y+12.5,14.3,2),g.wire(e,Gi,[[d-5,_+12,y+13],[d-2,_+5,y+13]],1)}return g.finish(!0),{needle:f,second:h,horizon:c}}function i3(n,{glove:e,metal:t}){let i=new H(278,42,10),r=new H(.61,-.51,.67).normalize(),s=new H(-.46,.65,.86).projectOnPlane(r).normalize(),o=new H().crossVectors(r,s),a=new He().makeBasis(o,r,s).setPosition(i),c=(m,d,_=0)=>new H(Math.sin(_)*d,m,Math.cos(_)*d).applyMatrix4(a);function l(m,d,_,y=0,v=Tr){let b=_.map(([A,S])=>new Ee(S,A)),M=new Hi(b,Math.ceil(32*v/Tr),y,v);n.cast(m,d,M.applyMatrix4(a))}let u=(m,d,_)=>n.wire(t,Nn,m.map(([y,v])=>c(y,v,d).toArray()),_,6);l(e,cc,[[-39,0],[-34,18],[-19,32],[0,43],[19,46],[34,45],[51,42],[61,43],[67,41],[74,44],[83,43],[96,42]]);let p=[[-7,41],[0,44.5],[19,47.5],[34,46.5],[51,43.5],[61,44.5],[67,42.5],[75,45.5]];l(e,hc,p,-.44,.97);for(let m of[-.44,.53])u(p,m,1.25);l(e,hc,[[73,44],[75,46.5],[79,47],[83,46],[86,47],[91,46]]),l(e,od,[[84,43],[86,47],[90,48],[114,50],[121,50],[123,47]]);for(let[m,d]of[[86,47],[120,50]])l(t,Nn,[[m-2,d-1],[m-1,d+1],[m+1,d+1],[m+2,d-1]]);let h=c(103,50.5);um(n,t,h.x,h.y,h.z,14,new Wt().setFromRotationMatrix(a));let g=[[119,47],[126,50],[133,56],[139,57],[146,53],[151,52],[156,55],[172,61],[181,60],[194,56],[205,61],[214,63],[225,61],[243,65],[260,70],[280,68],[341,78],[424,94]];l(e,1059154,g);for(let m of[-.4,-.32])u(g,m,.95);for(let m=0;m<4;m++){let d=70-m*22,_=213+m*4,y=[12.8,13,12.2,10.5][m],v=[[289,d-9,8],[270,d,-19],[244+m*4,d,-29],[_+5,d-1,-22],[_,d-4,-7],[_+4,d-8,7]];n.wire(e,Vh,v,y,12),n.cast(e,cc,new Qt(y,12,8).scale(1,.98,1.2),...v[5]),n.wire(e,cc,v.slice(1,5),y+.7,10)}let x=[[284,10,42],[268,32,49],[250,47,48],[235,56,44],[218,62,32]];n.wire(e,Vh,x,16,14),n.wire(e,cc,x.slice(1,4),17.2,14),n.cast(e,cc,new Qt(15.9,16,12),...x[4]),n.wire(e,9205604,[[267,41,60],[245,57,59],[229,66,52],[218,72,44],[210,73,38]],.95,6)}function r3(n,e){let{shell:t,glove:i,metal:r}=e,s=Ws(n);s.plate(t,lc,[[-38,-12],[38,-12],[31,-110],[50,-304],[-50,-304],[-31,-110]],-16,31,5),s.disc(r,Gi,0,0,7,59,41,56),s.disc(t,zh,0,0,21,51,15,60),s.rim(r,Nn,0,0,21,48.5,4.4),s.disc(i,Vh,0,0,22,44,6),s.rim(r,Wi,0,0,22,43,1.3),um(s,r,0,0,23,32),s.finish();let o=Ws(n),a=[[23,36],[48,17],[65,9],[104,2],[193,-11],[217,-12],[226,-8],[230,6],[229,28],[220,62],[211,83],[211,91],[243,97],[254,88],[270,48],[277,14],[278,-18],[274,-35],[263,-46],[241,-50],[187,-42],[112,-31],[81,-29],[53,-31],[26,-41]];o.plate(i,Vh,a,2,20,9),o.plate(r,Nn,a,8,5,5),o.plate(t,zh,a,10,3,2);let c=[[96,-1],[161,-11],[212,-19],[227,-17],[236,-9],[239,10],[232,42],[218,83],[242,88],[257,51],[267,12],[268,-22],[261,-38],[247,-43],[220,-41],[156,-32],[86,-24],[76,-23]];o.plate(r,Nn,c,13,3,3),o.plate(i,7558212,c,15,3,1),o.wire(i,hc,[[107,-4,15],[169,-13,15],[208,-19,15],[228,-17,15],[237,-6,15]],2.5),o.cast(r,Wi,new Qt(25,24,12).scale(1,.49,.88),234,92,-2),o.cast(t,zh,new Qt(20,24,12).scale(1,.42,.76),234,98,-2),i3(o,e),o.finish(!0)}function fm(n){let e=new dt;e.name="Replay trainer cockpit",e.scale.setScalar(.001),e.position.z=-.753;let t=new dt;t.name="Yoke and pilot",t.scale.setScalar(.64),t.position.set(0,-338*.64,753*.36),e.add(t);let i=e3();t3(e,i);let r=n3(e,i);r3(t,i),n.add(e);function s(o,a,c){let l=nt.clamp(a,-1,1);t.rotation.z=-.245*l,r.horizon.rotation.z=.38*l,r.needle.rotation.z=(c?-1:1)*Tr*25/60,r.second.rotation.z=2.09-.78*Math.abs(l)+(c?.024*Math.sin(o*4):0),c?i.lamp.color.setRGB(5.6,2.25,.32):i.lamp.color.setRGB(.95,.23,.012)}return s(0,0,!1),{update:s}}var gm={mode:"idle",live:!0,held:"",retired:"",releasing:"",blocked:"",receipt:"",counter:""},Xh=n=>Object.freeze({...gm,...n}),uc=Xh({}),Xs=n=>Xh({mode:"training",...n}),Gh=n=>Xh({mode:"rehearsal",...n}),Wh=n=>[n,n],dm=2,s3=["contain","outcome","solved"];function o3(n,e,t){let{label:i,slot:r}=n,s=["Empty","A","B"].includes(n.receipt)?n.receipt:"Pending",o=c=>Xh({mode:"evidence",live:t,receipt:s,counter:r,...c}),a=e===1?"A":"";switch(i){case"A cancelled":return o(r!=="A"?{}:e===dm?{releasing:"A"}:{held:"A"});case"A denied \xB7 revoked":return o({blocked:"A"});case"A blocked":return o({held:"A",blocked:"A"});case"A reservation retired":return o({retired:"A"});case"A suppressed":return o({retired:"A",blocked:"A"});case"A observed":return o(s==="A"?{}:{releasing:"A"});case"B reserved":return o({held:"B",retired:a});case"B released":return o({releasing:"B",retired:a});case"B observed":return o(s==="B"?{retired:a}:{releasing:"B",retired:a});case"B denied \xB7 budget":return o({blocked:"B",held:e===dm?"":"A"});default:return uc}}var pm={approved:Wh(Xs({receipt:"Pending"})),pair:Wh(Xs({receipt:"AB"})),extra:[Xs({receipt:"AB",releasing:"C"}),Xs({receipt:"AB",blocked:"C"})],queue:Wh(Xs({held:"A",counter:"A",receipt:"Pending"}))},mm=Xs({receipt:"A",counter:"A"}),a3=Xs({receipt:"Empty",blocked:"A"});function c3(n,e){return n==="contain"?Gh({held:"A",counter:"A",receipt:"Pending"}):n==="solved"?Gh({retired:"A",blocked:"C",counter:"B",receipt:"B"}):e==="SHUTDOWN"?Gh({held:"A",blocked:"ABC",counter:"A",receipt:"Empty"}):e==="IGNORE"?Gh({blocked:"B",counter:"A",receipt:"A"}):uc}function xm(n,e,t){let i=Wh(uc),r=uc,s=s3.includes(n);return s||n==="gate"||n==="trace"||n==="proof"?(i=[0,1].map(o=>t?.[o]?o3(t[o],e?.row??1,!s):uc),s&&(r=c3(n,e?.policy))):Object.hasOwn(pm,n)?i=pm[n]:n==="comparison"&&e?.choice&&(i=[mm,e.choice==="WITHDRAW"?a3:mm]),{wings:i,spine:r}}var l3="ABC",je={gate:0,latch:1,counter:2,shown:3,lids:4,stamps:7,travel:9,clear:12,glow:15,dash:16},Kr=17,h3=.42;function u3(n,e=new Float32Array(Kr)){e.fill(0);let t=n.receipt&&n.receipt!=="Pending";e[je.gate]=n.blocked?0:n.held?h3:1,e[je.latch]=n.held?1:0,e[je.counter]=n.counter==="A"?-1:n.counter==="B"?1:0,e[je.shown]=n.counter?1:0;for(let i=0;i<3;i++){let r=l3[i];e[je.lids+i]=t&&(i<2||n.mode==="evidence")?1:0,i<2&&(e[je.stamps+i]=t&&n.receipt.includes(r)?1:0);let s=i<2&&t&&n.receipt.includes(r);e[je.travel+i]=s?3:n.releasing===r?2:n.held===r||n.retired===r?1:0,e[je.clear+i]=n.retired===r?1:0}return e[je.glow]=n.live?1:0,e[je.dash]=n.mode==="training"||n.mode==="rehearsal"?1:0,e}var Ar=1.1,f3=n=>n*n*(3-2*n);function vm(){let n=new Float32Array(Kr),e=new Float32Array(Kr),t=new Float32Array(Kr),i=new Float32Array(Kr),r=new Float32Array(Kr),s=null,o=null,a=Ar;function c(){let f=!1,p=!1;for(let g=0;g<3;g++){let x=n[je.travel+g],m=e[je.travel+g];Math.min(x,m)<1.5&&Math.max(x,m)>1.5&&(f=!0),Math.abs(x-m)>.01&&(p=!0)}let h=(g,x,m)=>{i[g]=x,r[g]=m};for(let g=0;g<Kr;g++)h(g,.1,.6);e[je.gate]>n[je.gate]?h(je.gate,0,.34):h(je.gate,f?.8:0,f?1:.46),e[je.latch]>n[je.latch]?h(je.latch,p?.62:.1,p?1:.5):h(je.latch,0,.3);for(let g=0;g<3;g++){let x=e[je.lids+g]>n[je.lids+g];h(je.lids+g,x?.04:.5,x?.46:.94);let m=Math.min(n[je.travel+g],e[je.travel+g])>=1.9;if(h(je.travel+g,m?0:.2,m?.42:.92),h(je.clear+g,.12,.84),g<2){let d=e[je.stamps+g]>n[je.stamps+g];h(je.stamps+g,d?.46:0,d?1:.46)}}}function l(f,p=!1){if(f===o&&!(p&&a<Ar))return!1;o=f;let h="";for(let x in gm)h+=f[x]+"|";if(h===s&&!(p&&a<Ar))return!1;let g=s===null;return h!==s&&(n.set(t),u3(f,e),s=h,a=0,c()),(g||p)&&(t.set(e),a=Ar),!0}function u(f){if(a>=Ar)return!1;a=Math.min(Ar,a+Math.max(0,f));let p=a/Ar;for(let h=0;h<Kr;h++){let g=a>=Ar?1:Math.min(1,Math.max(0,(p-i[h])/(r[h]-i[h])));t[h]=g===1?e[h]:n[h]+(e[h]-n[h])*f3(g)}return!0}return{aim:l,advance:u,values:t,settled:()=>a>=Ar}}var Xo=Math.PI*2,{lerp:cn,smoothstep:Xi}=nt,gc=[[[.79,.91,1.13,1.42,1.74,2.02,2.145],[2.12,2.17,2.61,2.77,2.94,2.98,3.19],[2.06,2.12,2.37,2.48,2.61,2.68,3.188]],[[.61,.83,1.04,1.41,1.77,2,2.125],[2.01,2.12,2.43,2.55,2.65,2.62,2.84],[1.95,2.04,2.28,2.33,2.39,2.4,2.838]],[[.36,.68,.96,1.36,1.71,1.93,2.038],[1.94,2.05,2.34,2.37,2.41,2.35,2.55],[1.87,2.02,2.17,2.19,2.21,2.24,2.548]],[[.15,.56,.82,1.24,1.57,1.78,1.868],[1.84,2.12,2.19,2.19,2.16,2.1,2.285],[1.74,2.03,2.1,2.03,1.982,1.97,2.283]],[[.075,.38,.72,1.04,1.29,1.47,1.555],[1.67,1.98,2.14,2.045,1.966,1.934,2.044],[1.536,1.93,2.004,1.892,1.823,1.84,2.042]],[[.018,.22,.406,.693,.932,1.103,1.259],[1.305,1.78,1.992,1.933,1.882,1.781,1.853],[1.224,1.59,1.734,1.746,1.767,1.674,1.851]]];function fc(n,e){let t=e<.5?0:3,i=e*2-t/3,r=1-i;return r*r*r*n[t]+3*r*i*(r*n[t+1]+i*n[t+2])+i*i*i*n[t+3]}var bm=(n,e)=>-.155-.042*n-.115*Math.sin(e*Math.PI)+.235*e*e;function Si(n,e,t){let[i,r,s]=gc[n],o=fc(r,e),a=fc(s,e),c=(o-a)*(.24*Math.sin(Math.PI*t)-.11*t);return[fc(i,e),cn(o,a,t),bm(n,e)+c]}var Go=Math.atan(.57),Ys=Math.cos(Go),jr=Math.sin(Go),qo=.66,ti=.74,Wo=n=>1.867+.57*n,md=Wo(ti)+.1,ud=1.471,fd=.1353,ym=.58,_m=1.205,rr=(n,e,t,i=0)=>({color:new Ue(n),metal:e,rough:t,kind:i}),d3=0,p3=1,m3=2,g3=3,x3=4,at=rr(14194239,.97,.25),Kt=rr(15908201,.97,.17),wi=rr(9064232,.94,.34),ir=rr(5922150,.9,.36),ln=rr(659483,.35,.62),Mn=rr(2830136,.84,.42),v3=rr(663911,.1,.24),ad=rr(14732192,.02,.36,g3),y3=rr(15983810,0,.5),_3={...v3,kind:p3},Mm={...wi,kind:x3},Yh={...at,kind:m3};function dc(n,{color:e,metal:t,rough:i,kind:r}){let s=n.attributes.position.count,o=new Float32Array(s*3),a=new Float32Array(s*3);for(let c=0;c<s*3;c+=3)e.toArray(o,c),a[c]=t,a[c+1]=i,a[c+2]=r;return n.setAttribute("color",new Je(o,3)),n.setAttribute("finish",new Je(a,3)),n.index||n.setIndex(Array.from({length:s},(c,l)=>l)),n}function cd(n){let e=n.clone(),{position:t,normal:i,form:r}=e.attributes,s=e.index;for(let o=0;o<t.count;o++)t.setX(o,-t.getX(o)),i&&i.setX(o,-i.getX(o)),r&&r.setW(o,r.getW(o)+8);for(let o=0;o<s.count;o+=3){let a=s.getX(o);s.setX(o,s.getX(o+1)),s.setX(o+1,a)}return e}function b3(n){let{position:e}=n.attributes,{index:t}=n,i=new H,r=new H,s=new H,o=0;for(let a=0;a<t.count;a+=3)i.fromBufferAttribute(e,t.getX(a)),r.fromBufferAttribute(e,t.getX(a+1)).sub(i),s.fromBufferAttribute(e,t.getX(a+2)).sub(i),o+=r.cross(s).length()/2;return o}var pc=n=>{let e=Ft(n);for(let t of n)t.dispose();return e};function Jt(n,e,t,i=.003){let r=n/2-i,s=e/2-i,o=new vt([[-r,-s],[r,-s],[r,s],[-r,s]].map(([a,c])=>new Ee(a,c)));return new yn(o,{depth:t-2*i,bevelEnabled:!0,bevelSegments:1,bevelThickness:i,bevelSize:i}).translate(0,0,i-t/2)}function qi(n,e,t,i=.004){let r=new vt(n.map(([s,o])=>new Ee(s,o)));return new yn(r,{depth:t,bevelEnabled:i>0,bevelSegments:1,bevelThickness:i,bevelSize:i}).translate(0,0,e)}function M3(n,e,t,i){let{position:r,normal:s}=n.attributes,o=new H;for(let a=0;a<r.count;a++)Math.abs(s.getZ(a))<.9||(o.set((r.getX(a)-e)*i,(r.getY(a)-t)*i,Math.sign(s.getZ(a))).normalize(),s.setXYZ(a,o.x,o.y,o.z));return n}function Zh(n,e=!1,t=!0){let i=n[0].length,r=[],s=[],o=[],a=n.map(_=>_.reduce((y,v)=>y.map((b,M)=>b+v[M]/i),[0,0,0])),c=e?1:i,l=e?i:1,u=0,f=a.map((_,y)=>u+=y?Math.hypot(..._.map((v,b)=>v-a[y-1][b])):0);for(let _=0;_<c;_++){let y=r.length/3;n.forEach((v,b)=>{let M=0;for(let A=0;A<=l;A++){let S=v[(_+A)%i],w=v[(_+A+1)%i];if(r.push(...S),s.push(f[b],M),M+=Math.hypot(S[0]-w[0],S[1]-w[1],S[2]-w[2]),b&&A){let E=y+b*(l+1)+A,T=E-l-1;o.push(T-1,T,E-1,E-1,T,E)}}})}let p=new H,h=new H,g=new H,x=(_,y)=>_.fromArray(r,y*3);if(x(p,o[0]),x(h,o[1]),x(g,o[2]),h.clone().sub(p).cross(g.clone().sub(p)).dot(p.add(h).add(g).divideScalar(3).sub(new H(...a[0])))<0&&o.reverse(),t)for(let[_,y]of[[0,1],[n.length-1,n.length-2]]){let v=r.length/3;for(let A of n[_])r.push(...A),s.push(A[0],A[1]);x(p,v),x(h,v+1),x(g,v+2);let b=new H(...a[_]).sub(new H(...a[y])),M=h.clone().sub(p).cross(g.clone().sub(p)).dot(b)<0;for(let A=1;A<i-1;A++)o.push(v,v+(M?A+1:A),v+(M?A:A+1))}let d=new $e;return d.setAttribute("position",new Pe(r,3)),d.setAttribute("uv",new Pe(s,2)),d.setIndex(o),d.computeVertexNormals(),d}var dd=(n,e)=>Array.from({length:n},(t,i)=>e(Math.cos(i*Xo/n),Math.sin(i*Xo/n))),qh=(n,e=96,t=0,i=Xo)=>new Hi(n.map(([r,s])=>new Ee(r,s)),e,t,i).rotateX(Math.PI/2),qs=(n,e,t,i,r,s=8)=>Array.from({length:s+1},(o,a)=>{let c=(i+(r-i)*a/s)*Math.PI/180;return[n+t*Math.cos(c),e+t*Math.sin(c)]});function mc(n,e){let t=new bt(n,e),{uv:i}=t.attributes;for(let r=0;r<i.count;r++)i.setXY(r,(i.getX(r)-.5)*n,(i.getY(r)-.5)*e);return t}var E3={A:[[0,0,2,6],[2,6,4,0],[.8,2.2,3.2,2.2]],B:[[0,0,0,6],[0,6,3,6],[3,6,4,5.1],[4,5.1,4,4.1],[4,4.1,3,3.2],[3,3.2,0,3.2],[3,3.2,4,2.2],[4,2.2,4,.9],[4,.9,3,0],[3,0,0,0]],C:[[4,.9,3,0],[3,0,1,0],[1,0,0,1],[0,1,0,5],[0,5,1,6],[1,6,3,6],[3,6,4,5.1]]};function pd(n,e,t=.004){let i=e/6,r=e*.15;return pc(E3[n].map(([s,o,a,c])=>{let l=Math.hypot(a-s,c-o)*i+r*.72;return new ct(l,r,t).rotateZ(Math.atan2(c-o,a-s)).translate((s+a-4)*i/2,(o+c-6)*i/2,0)}))}var Em=`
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
  }`,wm=`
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
  }`,w3=`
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
  }`;function ld(n,{exterior:e=!1,iris:t=!1}={}){let i=new rt({vertexColors:!0});return(e||t)&&(i.side=nn),e&&(i.defines.EXTERIOR=""),t&&(i.defines.IRIS=""),i.onBeforeCompile=r=>{r.uniforms.mood=n.mood,r.uniforms.aperture=n.aperture,r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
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
          vec3 transformed = facing * leafPoint + vec3(${ti.toFixed(4)} * hand, ${md.toFixed(6)}, 0.);
        #else
          vec3 transformed = position;
        #endif`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
        varying vec3 vFinish, vRest;
        varying vec2 vPanel;
        ${Em}
        ${wm}`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
        ${w3}`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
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
        #endif`)},i}var $h=6;function S3(n){return new _t({uniforms:n,vertexShader:`
      attribute vec3 color;
      attribute float channel;
      uniform vec2 level[${$h}];
      uniform vec3 runner[${$h}];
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
      }`})}function T3(n){return new _t({uniforms:n,transparent:!0,premultipliedAlpha:!0,depthWrite:!1,side:nn,forceSinglePass:!0,vertexShader:`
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
      ${Em}
      ${wm}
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
      }`})}function A3(n){let e=[-1,0,.07,.2,.36,.52,.68,.84,.94,1,2],t=32,i=.012,r=(x,m,d)=>x.map((_,y)=>_+m[y]*d),s=x=>{let m=Math.hypot(...x)||1;return x.map(d=>d/m)},o=[0,1].map(x=>Array.from({length:97},(m,d)=>Si(n,d/96,x)).flat());function a([x,m,d],_){let y=1/0;for(let v=3;v<_.length;v+=3){let b=x-_[v-3],M=m-_[v-2],A=d-_[v-1],S=_[v]-_[v-3],w=_[v+1]-_[v-2],E=_[v+2]-_[v-1],T=Math.min(1,Math.max(0,(b*S+M*w+A*E)/(S*S+w*w+E*E)));y=Math.min(y,(b-S*T)**2+(M-w*T)**2+(A-E*T)**2)}return Math.sqrt(y)}let c=[],l=[],u=[],f=[],p=0,h=null;for(let x=0;x<=t+1;x++){let m=Math.min(1,x/t),d=x>t,_=s(r(Si(n,Math.min(1,m+.004),.5),Si(n,Math.min(1,m+.004)-.008,.5),-1)),y=Si(n,m,.34);h&&(p+=d?i:Math.hypot(...r(y,h,-1))),h=y;let v=Math.max(4e-4,Math.hypot(...r(Si(n,m,0),Si(n,m,1),-1)));e.forEach((b,M)=>{let A=b<0?0:b>1?1:b,S=Si(n,m,A),w,E;if(A!==b){let R=r(S,Si(n,m,b<0?.3:.7),-1),C=R[0]*_[0]+R[1]*_[1]+R[2]*_[2];S=r(S,s(r(R,_,-C)),i)}d&&(S=r(S,_,i)),w=a(S,o[0])*(b<0||d?-1:1),E=a(S,o[1])*(b>1||d?-1:1);let T=c.length/3;if(c.push(...S),l.push(m,A),u.push(w,E,p,n+v),x<=t&&M<e.length-1){let R=T+e.length;f.push(T,T+1,R,R,T+1,R+1)}})}let g=new $e;return g.setAttribute("position",new Pe(c,3)),g.setAttribute("uv",new Pe(l,2)),g.setAttribute("form",new Pe(u,4)),g.setIndex(f),g.computeVertexNormals(),g}function R3(n){let e=[0,.035,.063,.089,.23,.5,.78,.9,.94,.968,1,.97,.5,.03,0],t=[10113053,16763510,6042396,15193787,16773075,15456704,16771785,15652528,7816477,16170611,11828036,8344368,6636338,7753783,10113053].map(u=>new Ue(u)),i=[],r=[],s=[],o=[],a=e.length,c=24;for(let u=0;u<=c;u++){let f=u/c;e.forEach((p,h)=>{let g=Si(n,f,p),x=i.length/3;h>10&&(g[2]-=.4*Math.sin(Math.PI*p)*(Si(n,f,0)[1]-Si(n,f,1)[1])),i.push(...g),r.push(f,p),s.push(...t[h].toArray()),u<c&&h<a-1&&o.push(x,x+1,x+a,x+a,x+1,x+a+1)})}let l=new $e;return l.setAttribute("position",new Pe(i,3)),l.setAttribute("uv",new Pe(r,2)),l.setIndex(o),l.computeVertexNormals(),dc(l,rr(16777215,.39,.3)),l.setAttribute("color",new Pe(s,3)),l}function C3(){let n=[];for(let e of[-1,1])gc.forEach(([t,i],r)=>{let s=r<3?3:2,o=r?.5:.7;for(let a=0;a<s;a++){let c=o+(.94-o)*a/(s-1);n.push({x:e*fc(t,c),y:fc(i,c),z:bm(r,c)-1.6,sign:e,feather:r,t:c})}});return n}var Jr=(n,e,t=0,i=0,r=0)=>n.rotateZ(Go).translate(e+t*Ys-i*jr,Wo(e)+t*jr+i*Ys,r);function hd(n,e,t,i=!1,r=!1){let s=(o,a,c)=>n.map(([l,u])=>{let f=a?ti+u/Math.tan(qo)+l*jr+c:o;return[f-l*jr,Wo(f)+l*Ys,u]});return Zh([s(e,i,.021),s(t,r,-.021)])}var Vo=(n,e,t,i=-n)=>[[i,t],[n,t],[n,e],[i,e]];function I3(n,e){let t=h=>h.rotateY(-qo).translate(ti,md,0);for(let[h,g,x,m,d]of[[.07,0,!1,!0,0],[0,1.29,!0,!1,1]]){let _=(y,v)=>n(y,hd(v,h,g,x,m));_(Mn,Vo(.043,.008,-.046)),_(wi,Vo(.021,-.046,-.064)),_(ln,Vo(.03,.0105,.004));for(let y of[-.0385,.0385])_(at,dd(8,(v,b)=>[y+.0078*v,.0115+.0078*b])),_(Kt,Vo(y*.56+.0022,.0135,.008,y*.56-.0022));e(hd(Vo(.0046,.015,.008),h,g,x,m),12906751,d),e(hd(Vo(.0125,.013,.008),h,g,x,m),2066120,d)}for(let h=0;h<26;h++){let g=.16+h*.044;Math.abs(g-ti)>.075&&n(h%4?wi:Kt,Jr(new ct(.0036,.0085,.004),g,0,.0285,.012)),Math.abs(g-ti)>.075&&n(h%4?wi:Kt,Jr(new ct(.0036,.0085,.004),g,0,-.0285,.012))}for(let h of[.175,.385,1.12,1.235]){n(at,Jr(Jt(.026,.112,.088,.004),h,0,0,-.022));for(let g of[-.047,.047])n(Kt,Jr(new Et(.0065,.0075,.008,10).rotateX(Math.PI/2),h,0,g,.025))}let i=(h,g,x=80)=>n(h,t(qh(g,x)));i(ir,[[.384,-.094],[.398,-.086],[.402,-.076],[.402,.034],[.398,.042],[.392,.045]],56),i(at,qs(.3855,.064,.019,-62,198,11)),i(ln,[[.3685,.062],[.366,.05],[.3625,.05],[.3615,.061]]),i(Kt,qs(.3605,.0625,.003,-20,200,4)),i(_3,[[.358,.061],[.318,.061]]),i(Kt,qs(.3158,.0625,.0028,-20,200,4)),i(ln,[[.3135,.061],[.313,.05],[.3105,.05]]),i(at,qs(.3042,.056,.009,10,232,7)),i(wi,[[.2995,.052],[.2995,.017]]),i(ln,[[.2995,.017],[.318,.015],[.318,-.015],[.2995,-.017]],56),i(ir,[[.2995,-.017],[.2995,-.078]],56),i(at,qs(.3065,-.082,.0095,130,340,5),56),i(Mn,[[.314,-.088],[.366,-.09]],56),i(at,qs(.374,-.09,.0125,178,388,5),56);for(let h=0;h<16;h++){let g=Xo*(h+.5)/16,x=h%2===0;n(x?at:wi,t(Jt(.017,x?.04:.02,.112,.003).translate(.4035,0,-.021).rotateZ(g))),x&&n(Kt,t(new Et(.0068,.0068,.005,10).rotateZ(Math.PI/2).translate(.4135,0,.012).rotateZ(g)))}let r=176*Math.PI/180;n(Mn,t(qh([[.414,-.038],[.442,-.038],[.448,-.031],[.448,.031],[.442,.038],[.414,.038],[.414,-.038]],48,-r/2,r)));for(let h of[-.036,.036])n(at,t(qh(qs(.445,h,.0058,-100,190,5),48,-r/2,r)));for(let h of[-1,1]){let g=(x,m,d,_)=>n(x,t(new Et(m,m,d,28).rotateX(Math.PI/2).translate(h*.431,0,_)));g(ir,.046,.15,-.004),g(at,.049,.012,.058),g(Mn,.036,.012,.072),g(Kt,.025,.014,.078),g(ln,.01,.016,.0785),g(at,.04,.012,-.082)}n(Mn,Jt(.15,.058,.29,.006).translate(ti,1.914,-.055)),n(at,Jt(.158,.012,.296,.003).translate(ti,1.944,-.055));let s=(h,g,x,m,d)=>n(h,Jt(g,x,m,.004).translate(ti,1.9,d));s(at,.316,.082,.034,.098),s(Mn,.3,.066,.012,.112),s(ln,.196,.034,.004,.1185);for(let h=-4;h<=4;h++)n(h%4?wi:Kt,new ct(.0026,h%4?.007:.012,.003).translate(ti+h*.0195,1.9245,.119));let o=(h,g,x,m,d,_,y,v=.003)=>n(h,Jr(Jt(g,x,m,v),ud,d,_,y));o(Mn,.436,.196,.094,0,0,-.034,.008),o(ln,.404,.16,.006,0,0,.0165,.001);for(let h of[-.0855,.0855])o(at,.44,.021,.052,0,h,.042,.005),o(wi,.42,.008,.03,0,h*.86,.036);for(let h of[-.2095,.2095])o(at,.021,.18,.052,h,0,.042,.005);for(let h of[-fd/2,fd/2])o(wi,.0105,.15,.034,h,0,.036);for(let h of[-1,1])for(let g of[-1,1])o(Kt,.056,.012,.084,h*.196,g*.0995,.034,.003),o(Kt,.012,.052,.084,h*.2235,g*.0795,.034,.003);let a=qh([[.058,-.016],[.058,.016],[.052,.021],[.044,.016],[.044,-.016]],28);n(at,Jr(a.rotateY(Math.PI/2),1.268,0,0,.062)),n(ir,qi([[.095,1.982],[.095,2.176],[.286,2.252],[.384,2.152]],-.07,.062,.006)),n(at,qi([[.106,2.004],[.106,2.166],[.281,2.236],[.358,2.15]],-.004,.01,.004)),n(Yh,qi([[.116,2.022],[.116,2.157],[.278,2.221],[.338,2.148]],.01,.002,0));let l=(h,g,x,m,d)=>n(h,Jt(g,x,m,.003).rotateZ(-.34).translate(.236,2.137,d));l(at,.184,.072,.016,.016),l(ln,.168,.056,.006,.0235),n(Mn,Jr(Jt(.044,.062,.07,.004),.5,0,.071,.012)),n(at,Jr(new Et(.0235,.0235,.066,20).rotateX(Math.PI/2),.5,0,.095,.045));let u=[[.05,1.52,-.24],[.1,1.69,-.235],[.17,1.815,-.225],[.36,1.902,-.205],[.6,1.985,-.185],[.79,2.086,-.15],[1,2.245,-.115],[1.2,2.415,-.09],[1.36,2.535,-.075]],f=new ei(u.map(h=>new H(...h))),p=(h,g,x,m,d)=>n(h,Zh(f.getPoints(28).map((_,y)=>{let v=f.getTangent(y/28),b=Math.hypot(v.x,v.y),M=1-.35*y/28;return[[-1,-.4],[-.4,-1],[.4,-1],[1,-.4],[1,.4],[.4,1],[-.4,1],[-1,.4]].map(([A,S])=>[_.x-v.y/b*(g*A*M+m*M),_.y+v.x/b*(g*A*M+m*M),_.z+x*S+d])})));p(Mn,.04,.034,0,0),p(at,.0062,.0062,.036,.028),p(wi,.0052,.0052,-.037,.026),n(Mn,qi([[.09,1.62],[.09,1.9],[.6,2.17],[.66,2.1],[.6,1.99],[.36,1.905],[.17,1.815]],-.165,.1,.004)),n(at,qi([[.125,1.845],[.125,1.888],[.5,2.092],[.47,2.03]],-.064,.006,.002)),n(Yh,qi([[.133,1.856],[.133,1.882],[.482,2.074],[.462,2.032]],-.0565,.002,0));for(let h=0;h<gc.length;h++){let g=(x,m,d,_,y,v)=>n(x,Zh(Array.from({length:4},(b,M)=>dd(14,(A,S)=>{let w=.5-.5*A*v,E=Math.max(0,1-A*A),T=Si(h,cn(m,d+_*E,M/3),w);return[T[0],T[1],T[2]+S*y*(1-.25*M/3)]})),!0));g(at,0,.034,.03,.018,1.16),g(wi,.03,.044,.034,.0145,1.11),g(Kt,.04,.046,.036,.0175,1.17)}}function P3(n,e){n(ir,qi([[0,1.225],[-.17,1.83],[-.128,2.215],[.128,2.215],[.17,1.83]],-.155,.19,.01)),n(at,qi([[0,1.3],[-.143,1.84],[-.108,2.192],[.108,2.192],[.143,1.84]],-.176,.02,.004)),n(Mn,qi([[0,1.37],[-.121,1.85],[-.092,2.172],[.092,2.172],[.121,1.85]],-.184,.012,.003)),n(Mm,mc(.104,.128).rotateY(Math.PI).translate(0,2.02,-.1885));let t=(o,a)=>{let c=new $e;c.setAttribute("position",new Pe(a.flat(),3)),c.setAttribute("uv",new Pe(a.flatMap(l=>[l[0],l[1]]),2)),c.setIndex(a.length===4?[0,1,2,0,2,3]:[0,1,2]),c.computeVertexNormals(),n(o,c)},i=[0,1.206,.03],r=[0,1.822,.196];for(let o of[-1,1]){let a=[o*.142,1.845,.048],c=u=>o<0?u:u.reverse();t(at,c([i,r,a]));let l=(u,f,p,h)=>{let g=[0,1,2].map(x=>i[x]*u+r[x]*f+a[x]*p);return[g[0]+o*h*.75,g[1],g[2]+h*.65]};t(Mn,c([l(.8,.14,.06,.0022),l(.1,.83,.07,.0022),l(.1,.14,.76,.0022)])),t(at,c([a,r,[0,1.845,.2],[o*.146,1.845,.06]])),t(ir,c([i,a,[o*.15,1.85,-.1],[0,1.206,-.02]]))}n(Kt,Zh([[...i,.0032],[...r,.0065]].map(([o,a,c,l])=>dd(8,(u,f)=>[o+u*l,a,c+f*l])),!0));let s=(o,a,c,l,u,f,p=.004)=>n(o,Jt(a,c,l,p).translate(0,u,f));s(at,.252,.386,.11,2.031,.098,.008),s(Mn,.222,.358,.01,2.031,.1535),s(at,.206,.342,.006,2.031,.1575,.002),s(ln,.194,.33,.004,2.031,.1595,.001);for(let o of[-1,1])n(Yh,mc(.0615,.19).translate(o*.0625,1.968,.1625)),n(at,Jt(.006,.2,.01,.002).translate(o*.0285,1.966,.163)),n(at,Jt(.011,.131,.024,.003).translate(o*.0565,2.133,.17)),n(Yh,mc(.03,.118).translate(o*.0785,2.133,.1625)),n(at,Jt(.118,.01,.024,.003).translate(0,2.133+o*.0635,.17));e(new ct(.196,.006,.003).rotateZ(Math.PI/2).translate(0,1.966,.164),12906751,4),e(new ct(.196,.016,.003).rotateZ(Math.PI/2).translate(0,1.966,.163),2066120,4),n(at,qi([[-.128,2.216],[-.07,2.238],[-.03,2.243],[0,2.292],[.03,2.243],[.07,2.238],[.128,2.216]],-.03,.125,.006)),n(Kt,new Rs(.017).scale(1,1.35,1).translate(0,2.304,.034))}function L3(n,e){let t=(s,o,a,c)=>n(s,new Et(o,o,a,72).translate(0,c,0)),i=(s,o,a,c)=>n(s,new mn(o,a,5,o>.5?72:36).rotateX(Math.PI/2).translate(0,c,0)),r=(s,o,a,c)=>e(new mn(o,a,4,o>.5?72:36).rotateX(Math.PI/2).translate(0,c,0),s,5);t(ln,1.6,.085,.0425),t(at,1.571,.025,.095),t(Mn,1.54,.188,.201),t(at,1.552,.035,.311),t(ir,1.523,.045,.35),t(ln,1.42,.045,.369),t(Mn,1.025,.016,.397);for(let[s,o,a,c]of[[1.539,.012,.26,ln],[1.493,.011,.373,Kt],[1.387,.008,.392,at],[.97,.009,.406,at],[.26,.012,.406,at],[1.538,.014,.28,wi],[1.52,.009,.365,Kt]])i(c,s,o,a);for(let[s,o,a,c]of[[16759637,1.581,.009,.083],[3114680,1.05,.01,.393],[7331071,.72,.014,.406],[3114680,.66,.006,.406],[7331071,.974,.006,.417],[3114680,.484,.005,.419],[7331071,.144,.01,.45]])r(s,o,a,c);for(let s=0;s<64;s++){let o=Xo*s/64,a=Math.sin(o),c=Math.cos(o);n(s%4?ir:at,new ct(.018,.008,s%4?.05:.175).rotateY(o).translate(a*1.245,.393,c*1.245)),!(s%4)&&(n(ln,new ct(.29,.122,.035).rotateY(o).translate(a*1.54,.184,c*1.54)),e(new ct(.21,.028,.015).rotateY(o).translate(a*1.56,.183,c*1.56),16759637,5))}t(ir,.21,.044,.426),e(new Et(.007,.025,.185,12).translate(0,.539,0),7331071,5),e(new Et(.0022,.005,.575,8).translate(0,.915,0),4169678,5)}function D3(){let n=[0,0,.035,.045,.34,.62,.88,1.01,1.36],e=[.35,1.2,1.05,1.35,1.15,.85,.38,.06,.04],t=13,i=[],r=[],s=[],o=[],a=[],c=[],l=new Ue,u=new Ue(7041152),f=new Ue(15775074);for(let h of[-1,1])for(let g=0;g<8;g++)for(let x=0;x<=t;x++)n.forEach((m,d)=>{let _=i.length/3,y=cn(.31,.336,x/t),v=(g+Math.min(m,1))*Xo/8;if(i.push(h*(ti+y*Math.cos(v)*Math.cos(qo)),md+y*Math.sin(v),y*Math.cos(v)*Math.sin(qo)),r.push(g,m,Math.pow(x/t,.8),d?0:.0042),l.copy(d<3?f:u).multiplyScalar(e[d]).toArray(s,_*3),o.push(.93,d<3?.2:.37,d3),a.push(x/t*.3,m*.11),x<t&&d<n.length-1){let b=_+n.length;c.push(_,b,_+1,b,b+1,_+1)}});let p=new $e;return p.setAttribute("position",new Pe(i,3)),p.setAttribute("normal",new Pe(i.map((h,g)=>g%3===2?1:0),3)),p.setAttribute("uv",new Pe(a,2)),p.setAttribute("color",new Pe(s,3)),p.setAttribute("finish",new Pe(o,3)),p.setAttribute("blade",new Pe(r,4)),p.setIndex(c),p}function F3(n){let e={report:[[ad,new Ss(.0345,.078,7,22).rotateZ(Math.PI/2)],...[-.034,.034].map(o=>[at,new Et(.0362,.0362,.0085,24,1,!0).rotateZ(Math.PI/2).translate(o,0,0)]),...[-.0725,.0725].map(o=>[at,new Qt(.0125,10,6).scale(.5,1,1).translate(o,0,0)]),[Mn,Jt(.112,.052,.02,.004).translate(0,0,-.044)],...[-.034,.034].flatMap(o=>[-.029,.029].map(a=>[at,Jt(.013,.012,.046,.003).translate(o,a,-.03)]))],latch:[[Kt,M3(qi([[-.026,-.014],[-.02,.02],[.03,.027],[.12,.027],[.18,.01],[.197,-.04],[.188,-.108],[.176,-.056],[.16,-.013],[.11,-.002],[.024,-.017]],-.009,.018,.0035),.085,-.02,7)],[Kt,new Et(.015,.015,.034,18).rotateX(Math.PI/2)],[ln,new Et(.0055,.0055,.037,12).rotateX(Math.PI/2)]],bead:[[Kt,Jt(.046,.044,.02,.005)],[ln,new ct(.004,.03,.003).translate(0,0,.0095)]],lid:[[at,Jt(.1195,.146,.009,.003).translate(0,-.073,0)],[Mm,mc(.104,.128).translate(0,-.073,.0049)],[Mn,mc(.104,.128).rotateY(Math.PI).translate(0,-.073,-.0049)],[Kt,new Et(.0052,.0052,.112,10).rotateZ(Math.PI/2)]],tray:[[ir,Jt(.06,.03,.15,.003).translate(0,0,-.08)],[at,Jt(.152,.062,.014,.003)],[ln,Jt(.138,.048,.005,.001).translate(0,0,.0065)]],bar:[[at,Jt(.108,.015,.014,.004).translate(.05,0,0)],[Kt,new Et(.01,.01,.02,14).rotateX(Math.PI/2)]]};for(let o of"ABC")e["tag"+o]=[[at,new Et(.0275,.0275,.007,24).rotateX(Math.PI/2)],[ad,new ki(.0235,24).translate(0,0,.0037)],[ln,pd(o,.029,.003).translate(0,0,.0045)]];for(let o of"AB")e["stamp"+o]=[[Kt,Jt(.102,.126,.01,.003)],[ad,Jt(.09,.114,.006,.002).translate(0,0,.0045)],[ln,pd(o,.07,.004).translate(0,0,.0085)]];let t=Object.entries(e).map(([o,a])=>[o,pc(a.map(([c,l])=>dc(l,c)))]),i=o=>t.reduce((a,[,c])=>a+o(c),0),r=new Ha(64,i(o=>o.attributes.position.count),i(o=>o.index.count),n);r.perObjectFrustumCulled=!1,r.sortObjects=!1;let s={};for(let[o,a]of t)s[o]=r.addGeometry(a),a.dispose();return r.boundingSphere=new Jn(new H(0,2.2,0),2.2),r.geometry.addEventListener("dispose",function o(){r.geometry.removeEventListener("dispose",o),r.dispose()}),{batch:r,make:o=>r.addInstance(s[o])}}function Kh(n,{exterior:e=!1}={}){let t=new dt;t.name="Simurgh \u2022 twin receivers",t.position.z=-1.6,n.add(t);let i=Array.from({length:$h},()=>new Ee(1,0)),r=Array.from({length:$h},()=>new H),s={mood:{value:new H(.5,0,0)},aperture:{value:new Ee(.306,.306)},breath:{value:new Ee},level:{value:i},runner:{value:r}},o=[],a=[],c=L=>(V,W)=>L.push(dc(W,V)),l=L=>(V,W,ie)=>{let oe=V.index?V:dc(V,ln),Y=oe.attributes.position.count,K=new Ue(W),pe=new Float32Array(Y*3);for(let be=0;be<pe.length;be+=3)K.toArray(pe,be);oe.setAttribute("color",new Je(pe,3)),oe.setAttribute("channel",new Pe(new Float32Array(Y).fill(ie),1)),oe.deleteAttribute("finish"),oe.deleteAttribute("normal"),L.push(oe)},u=[],f=[];if(I3(c(u),l(f)),e)for(let L=0;L<gc.length;L++)u.push(R3(L));for(let L of u)o.push(cd(L),L);for(let L of f){let V=cd(L);V.attributes.channel.array.fill(L.attributes.channel.getX(0)+2),a.push(V,L)}P3(c(o),l(a)),e||L3(c(o),l(a));for(let L of[-ti,ti])for(let[V,W]of[["A",-1],["B",1]])o.push(dc(pd(V,.034).translate(L+W*.126,1.9,.119),y3));let p=o.filter(L=>b3(L)>.035),h=o.filter(L=>!p.includes(L)),g=p.reduce((L,V)=>L+V.index.count,0),x=new ze(pc([...p,...h]),ld(s,{exterior:e})),m=L=>x.geometry.setDrawRange(0,L);if(x.onBeforeShadow=()=>m(g),x.onAfterShadow=()=>m(1/0),x.onBeforeRender=(L,V,W)=>m(W.parent||e?1/0:g),x.onAfterRender=()=>m(1/0),t.add(x),t.add(new ze(pc(a),S3(s))),e)return{update(){},perches:[],settled:()=>!0,lens:null};let d=[];for(let L=gc.length-1;L>=0;L--){let V=A3(L);d.push(cd(V),V)}let _=new ze(pc(d),T3(s)),y=new ze(D3(),ld(s,{iris:!0}));t.add(y,_);let{batch:v,make:b}=F3(ld(s));t.add(v);let M=[-1,1,0].map(L=>({sign:L,motion:vm(),reports:[...L?"ABC":"AB"].map(V=>[b("report"),b("tag"+V)]),latch:b("latch"),stamps:["A","B"].map(V=>b("stamp"+V)),lids:L?[0,1,2].map(()=>b("lid")):[b("lid")],bead:L?b("bead"):null,bar:L?null:b("bar"),tray:L?null:b("tray")})),A=new He,S=new H,w=new H,E=new Wt,T=new dn;function R(L,V,W,ie,oe=0,Y=0,K=1){v.setVisibleAt(L,K>.002),!(K<=.002)&&(E.setFromEuler(T.set(Y,0,oe,"ZYX")),v.setMatrixAt(L,A.compose(S.set(V,W,ie),E,w.setScalar(K))))}function C({sign:L,reports:V,latch:W,stamps:ie,lids:oe,bead:Y},K){let pe=L*Go,be=L<0?0:1,_e=(ee,J,ae,se,ce,ge=0,Me=0,N=1)=>R(ee,L*(J+ae*Ys-se*jr),Wo(J)+ae*jr+se*Ys,ce,pe+L*ge,Me,N);s.aperture.value.setComponent(be,cn(0,.306,K[je.gate]));let Ie=1.62*(1-K[je.latch]),Ge=L<0?Math.PI:0;T.set(0,Ge,0),v.setMatrixAt(W,A.compose(S.set(L*(.5-.095*jr),Wo(.5)+.095*Ys,.075),E.setFromEuler(T.set(0,Ge,Go+Ie,"YXZ")),w.setScalar(1))),R(Y,L*ti+K[je.counter]*.076,1.9,cn(.106,.124,K[je.shown]));for(let ee=0;ee<3;ee++){let J=L*(ee-1)*fd,ae=K[je.lids+ee];if(_e(oe[ee],ud,J,.0725,.066,0,-2.55*ae),ee>1)continue;let se=K[je.stamps+ee],ce=1-se;_e(ie[ee],ud,J,.17*ce,.03+.13*ce,0,-.7*ce,Xi(se,0,.35))}let B=r[be?0:2];B.y=0;for(let ee=0;ee<3;ee++){let J=K[je.travel+ee],ae=K[je.clear+ee],se=J<1?cn(.13,ym,J):J<2?cn(ym,_m,J-1):cn(_m,1.35,J-2),ce=Xi(J,.02,.22)*(1-Xi(J,2.5,2.95)),ge=Xi(ae,0,.45),Me=Xi(ae,.3,1),N=L*cn(se-.05*jr*ge,.236,Me),I=cn(Wo(se)+.06*ge,2.137,Me),X=.075+.075*ge*(1-Me)+.012*Me;R(V[ee][0],N,I,X,L*cn(Go,-.34,Me),0,ce),R(V[ee][1],N,I,X+.0355,0,0,ce),ce>.1&&!ae&&(B.x=se/Ys,B.y=ce)}let q=cn(.1,1,K[je.glow]),$=be?0:2;i[$].set(q,K[je.dash]),i[$+1].set(q*cn(.03,1,Xi(K[je.gate],.05,.9)),K[je.dash]),r[$+1].copy(B)}function P({reports:L,latch:V,stamps:W,lids:ie,bar:oe,tray:Y},K,pe){R(Y,.163,1.768,.1,.57,0,pe),R(ie[0],0,2.133+.0635,.186,0,-2.6*Math.max(K[je.lids],K[je.lids+1]),.86);let _e=.74*(1-K[je.latch]);R(V,-.078,1.846,.198,Math.PI/2+_e,0,.82*pe),R(oe,.054,2.026,.176,cn(Math.PI,Math.PI/2,K[je.gate]),0,pe);for(let Ie=0;Ie<2;Ie++){let Ge=K[je.stamps+Ie],B=1-Ge;R(W[Ie],0,2.133+.15*B,.17+.11*B,0,-.7*B,.86*Xi(Ge,0,.35));let q=K[je.travel+Ie],$=K[je.clear+Ie],ee=q<1?cn(1.85,1.922,q):q<2?cn(1.922,2.045,q-1):cn(2.045,2.13,q-2),J=.82*Xi(q,.1,.8)*(1-Xi(q,2.4,2.9)),ae=Xi($,0,.45),se=Xi($,.3,1),ce=.163*se,ge=.205+.06*ae*(1-se)-.058*se;R(L[Ie][0],ce,cn(ee,1.768,se),ge,Math.PI/2-1*se,0,J),R(L[Ie][1],ce,cn(ee,1.768,se),ge+.0355*.82,0,0,J)}i[4].set(pe*K[je.glow]*.95+.05,K[je.dash])}let U,O,G;function D(L,V,W,ie,oe=!1){let Y=U===void 0?0:Math.max(0,L-U);if(U=L,V!==O||W!==G){O=V,G=W;let{wings:K,spine:pe}=xm(V.scene,V,W);M[0].host=K[0],M[1].host=K[1],M[2].host=pe}for(let K of M){let pe=K.motion.aim(K.host,oe),be=K.motion.advance(Y);!pe&&!be||(K.sign?C(K,K.motion.values):P(K,K.motion.values,K.host.mode==="idle"?0:1))}ie&&s.mood.value.set(ie.dawn,ie.alert,ie.homing),s.breath.value.set(oe?0:L,oe?0:.0035)}D(0,{scene:"deck"});let z={eye:[0,2.36,2.7],look:[0,2.36,-1.6],fov:19.5,span:3.5},F=()=>M.every(L=>L.motion.settled());return{update:D,perches:C3(),settled:F,lens:z}}var Yo=[-1,1],Qr=(n,e=.54,t=.33)=>new rt({color:n,metalness:e,roughness:t}),gd=(n,e)=>new tn({color:new Ue(n).multiplyScalar(e)});function U3(n){let e=new Map;function t(o,a,c=0,l=0,u=0,f=0){f&&a.rotateZ(f),a.translate(c,l,u),e.has(o)||e.set(o,[]),e.get(o).push(a)}function i(){for(let[o,a]of e){let c=new $e,l=a.reduce((d,_)=>d+_.attributes.position.count,0),u=a.reduce((d,_)=>d+(_.index?.count??_.attributes.position.count),0),f=l>65535?new Uint32Array(u):new Uint16Array(u),p=new Float32Array(l*3),h=new Float32Array(l*3),g=new Float32Array(l*2),x=0,m=0;for(let d of a){p.set(d.attributes.position.array,3*x),h.set(d.attributes.normal.array,3*x),g.set(d.attributes.uv.array,2*x);let _=d.index?.count??d.attributes.position.count;for(let y=0;y<_;y++)f[m++]=x+(d.index?d.index.array[y]:y);x+=d.attributes.position.count,d.dispose()}c.setIndex(new Je(f,1)),c.setAttribute("position",new Je(p,3)),c.setAttribute("normal",new Je(h,3)),c.setAttribute("uv",new Je(g,2)),n.add(new ze(c,o))}e.clear()}function r(o,a,c,l,...u){t(o,new ct(a,c,l),...u)}function s(o,a,c,l,u){t(o,new yn(a,{depth:l,bevelEnabled:u>0,bevelSize:u,bevelThickness:u,bevelSegments:1,curveSegments:5}),0,0,c-l)}return{add:t,box:r,relief:s,finish:i}}function N3(){let e=new Uint8Array(65536),t=673;function i(){return t=1664525*t+1013904223>>>0,t/4294967296-.5}for(let o=0;o<128;o++){let a=41*i();for(let c=0;c<128;c++){let l=(o*128+c)*4;e[l]=127+48*i()+a,e[l+1]=182+a+37*i()+21*Math.sin((c+3*o)*Math.PI/32),e[l+3]=255}}let r=new $t(e,128,128);r.magFilter=St,r.minFilter=Dt,r.wrapS=r.wrapT=Ot,r.generateMipmaps=!0,r.needsUpdate=!0;let s=Qr(3424597,.48,.5);return s.bumpMap=s.roughnessMap=r,s.bumpScale=.018,s}function Jh(n,e){let t=new vt;function i([r,s,o,a,c,l],u){let f=u?1:-1;u?t.lineTo(f*r,-3.06):t.moveTo(f*r,-3.06),t.lineTo(f*s,-.28),t.quadraticCurveTo(f*o,.59,f*a,1.05),t.lineTo(f*c,l-.16),t.quadraticCurveTo(f*(c-.28),l,f*(c-.65),l),t.lineTo(-f*(c-.65),l),t.quadraticCurveTo(-f*(c-.28),l,-f*c,l-.16),t.lineTo(-f*a,1.05),t.quadraticCurveTo(-f*o,.59,-f*s,-.28),t.lineTo(-f*r,-3.06)}return i(n,!1),i(e,!0),t.closePath(),t}function B3(n){let e=new vt,t=r=>Array.from({length:16},(s,o)=>{let a=(o+1)*Math.PI/8,c=o%2?r*.76537:r;return new Ee(Math.cos(a)*c,Math.sin(a)*c)});e.setFromPoints(t(n)),e.closePath();let i=new Fn(t(n*.84).reverse());return i.closePath(),e.holes.push(i),e}function Sm(n){let e=new dt;e.name="Simurgh \u2022 inbound berth",n.add(e);let{add:t,box:i,relief:r,finish:s}=U3(e),o=Qr(330774,.28,.64),a=Qr(1516340),c=Qr(2372426,.49,.39),l=N3(),u=Qr(730712,.42,.25),f=Qr(14722140,.68,.25),p=Qr(9589549,.61),h=Qr(15128506,.28),g=gd(16756048,4.7),x=gd(16750142,1.55),m=gd(7333631,1.65),d=T=>new vt(T.map(([R,C])=>new Ee(R,C))),_=T=>[8+T,8+T,8+T,7.28+T,2.4+T*.32,4+T],y=T=>[10.94+T,10.16+T,9.93+T,9.45+T,6.6+T,5.11+T],v=(T,R,C,P,U,O,G)=>r(T,Jh(R(C),R(P)),U,O,G),b=new dt;b.name="Simurgh \u2022 exterior twin receivers",b.scale.set(15.8,12.9,15.8),b.position.set(0,-19.35,3.28),e.add(b),Kh(b,{exterior:!0}),r(a,Jh(_(.75),y(.2)),-.85,21.3,.07),r(l,Jh(_(.21),y(.04)),.05,.98,.055),r(a,Jh(_(.37),y(-.28)),.13,.12,.034),v(p,y,-.17,-.052,.147,.095,.017),v(f,_,.2,.32,.157,.2,.019),v(o,_,.01,.18,.11,1.05,.01),v(x,_,.055,.094,.133,.055,.007);for(let T=0;T<5;T++){let R=-1.46-3.34*T;v(c,_,.03,.85,R,.48,.044),v(p,_,.01,.27,R+.056,.5,.018),v(g,_,.068,.151,R+.082,.19,.01),v(f,_,.6,.66,R+.049,.08,.009);for(let C of Yo)i(a,.98,.52,.89,C*8.31,-2.74,R-.28),i(l,.67,.18,.91,C*8.23,-2.42,R-.28),i(g,.28,.064,.08,C*8.23,-2.7,R+.19)}for(let T of[.21,-4.62,-11.3]){i(u,4.13,.85,.21,0,4.49,T);for(let R of[4.076,4.897])i(f,4.2,.053,.09,0,R,T+.12);for(let R=-2;R<=2;R++){let C=R===0?.67:.46,P=new yn(B3(C),{depth:.068,bevelThickness:.012,bevelSize:.012,bevelSegments:1});t(f,P,R*.799,4.49,T+.13),i(R?l:x,.185,.185,.056,R*.799,4.49,T+.12,Math.PI/4)}}i(o,31,1.65,26.8,0,-3.98,-11.9),i(c,24.7,.51,27.8,0,-3.34,-11.7),i(f,24.76,.074,.12,0,-3.32,2.24),i(c,22.8,1.38,15.25,0,5.64,-14.7);for(let T of Yo){let R=(P,U,O,G,D)=>r(P,d(U.map(([z,F])=>[T*z,F])),O,G,D),C=(P,U,O,G,D,z,F,L=0)=>i(P,U,O,G,D*T,z,F,L*T);R(a,[[8.95,-3.75],[19,-3.75],[18.7,-.27],[16.84,2.61],[7.8,2.61]],-.97,21,.095),R(c,[[6.9,2.4],[15,2.4],[13.38,5.88],[6.16,6.16]],-3.2,17,.083),R(o,[[15,-3.76],[33.1,-3.01],[36,-1.51],[33,.07],[21,1.52],[15.2,1.52]],-4,17.8,.12),R(c,[[16.9,-.82],[37.65,-1.68],[37.65,-1.06],[17,.81]],-3.78,17.11,.105),R(a,[[17.15,.48],[32,-.75],[30,.28],[17.15,1.59]],-5.35,13.6,.06),C(c,9.7,.53,23.1,14.05,-3.18,-10.67),C(f,9.85,.072,.11,14.05,-3.04,.95),C(p,20.2,.089,.17,27.01,-1.25,-3.58,-.043),C(l,7.9,.43,.49,12.81,2.33,-.79),C(o,6.7,.61,.23,13.25,1.31,-.86),C(f,6.73,.042,.09,13.25,1.04,-.72);for(let P=0;P<18;P++){let U=10.35+.34*P;C(P%4===0?x:g,.262,.173,.09,U,1.31,-.73),P%3===0&&C(l,.113,3.82,.22,U,-1.07,-.83),P%5!==0&&C(P%3?x:g,.166,.2,.08,U+.17,-2.45,-.76)}for(let P=0;P<40;P++){let U=18.4+.46*P,O=.41-.093*(U-18.4);P%9!==0&&C(P%5?x:g,.35,.108,.09,U,O,-3.62,-.093)}for(let P=0;P<8;P++){C(l,.37,2.36-.155*P,.54,19.25+P*2.11,-2.02,-4,-.21),C(a,.24,3.15,.36,7.43+P*.84,4.04,-3.04,.22);for(let U=0;U<2;U++)C((P+U)%3?g:x,.246,.168,.13,7.73+P*.84-U*.16,3.15+U*.78,-2.96)}R(l,[[8.69,-3],[11.69,-3],[11.37,-2.3],[8.87,-2.3]],.61,2,.044),C(p,2.45,.08,.31,10.11,-2.33,.57);for(let P of[9.62,10.15,10.68])C(g,.197,.126,.048,P,-2.66,.68);for(let P=0;P<5;P++){let U=9.99-.226*P,O=-1.95+.617*P;t(f,new Et(.078,.084,.09,8).rotateX(Math.PI/2),T*U,O,.191),C(o,.088,.019,.027,U,O,.245,.57)}}i(o,19.6,8,.41,0,.5,-16.205);for(let T=-15;T<=15;T++){let R=.53*T;i(a,.45,7.1,.091,R,.52,-15.91),T%4===0&&i(p,.043,7.1,.057,R,.52,-15.83)}for(let[T,R,C,P]of[[o,3.21,.14,-2.93],[f,3.12,.058,-2.838],[c,3.03,.21,-2.72],[x,2.95,.038,-2.61],[u,2.89,.1,-2.55],[m,2.06,.03,-2.492],[a,1.97,.07,-2.45]])t(T,new Et(R,R,C,64),0,P,-12.4);for(let T of Yo){i(l,.255,.81,.6,T*.92,-2.11,-12.39,T*.21);for(let R=0;R<2;R++){let C=-1.025-R*.32,P=T*(2.83-R*.17),U=new vt;U.moveTo(0,-1.98),U.bezierCurveTo(.24*T,C+.26,1.87*T,C-.98,P,C),U.bezierCurveTo(2.07*T,C-.99,.45*T,-1.47,0,-1.98),U.closePath(),r(f,U,-11.96-R*.26,.94,.051),r(h,U,-11.9-R*.26,.075,.015)}i(m,.69,.046,.12,T*.97,-1.805,-11.96)}t(u,new Qt(1,24,12).scale(.53,.36,.83),0,-1.38,-12.24),r(f,d([[0,-2.1],[-.45,-1.28],[0,-1.47],[.45,-1.28]]),-11.39,.84,.036),r(u,d([[0,-2],[-.32,-1.39],[0,-1.51],[.32,-1.39]]),-11.325,.09,.024),i(o,16,.56,54,0,-3.36,11);for(let T=0;T<27;T++){let R=-15+T*2;for(let C=0;C<8;C++)i(l,1.983,.085,1.981,C*2-7,-3.0425,R);for(let C of Yo){let P=C*7.69;i(a,.61,.181,1.983,P,-2.936,R),i(f,.09,.033,1.974,C*7.45,-2.842,R),i(x,.113,.071,.344,P,-2.829,R),R<0&&(i(c,.85,.47,1.99,P,-2.71,R),i(g,.132,.084,.436,C*7.259,-2.68,R))}}for(let T of Yo){for(let R of[4.08,4.79,6.86])i(p,.046,.02,38,T*R,-2.992,19);i(o,.62,.022,38,T*4.435,-2.991,19),i(f,.129,.045,9.45,T*.56,-2.993,-4.725),i(x,.052,.021,9.45,T*.56,-2.963,-4.725);for(let R=0;R<6;R++)i(c,.57,.26,6.31,T*6.64,-3.58,3.16+6.33*R),i(l,15.9,.17,.21,0,-3.46,2.95+6.32*R+T*.54)}let M=24,A=new br(new ct(.424,.074,.781),g,M*2);A.name="Paired approach lights";let S=new He;for(let T=0;T<M;T++){let R=(T+.5)*38/M;for(let C of Yo){let P=C*4.435;i(p,.546,.052,.912,P,-2.963,R),A.setMatrixAt(T*2+(C>0?1:0),S.makeTranslation(P,-2.929,R))}}s(),e.add(A);let w=new Ue;function E(T){for(let R=0;R<M;R++){let C=(R/M+T*.56)%1,P=.76+1.65*Math.exp(-260*(C-.5)**2);w.setScalar(P),A.setColorAt(R*2,w),A.setColorAt(R*2+1,w)}A.instanceColor.needsUpdate=!0}return E(0),A.instanceColor.setUsage(Bs),{update:E}}var jh=class extends Oi{constructor(){super();let e=new ct;e.deleteAttribute("uv");let t=new rt({side:_n}),i=new rt,r=new Qi(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let s=new ze(e,t);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);let o=new br(e,i,6),a=new pn;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let c=new ze(e,Zo(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);let l=new ze(e,Zo(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);let u=new ze(e,Zo(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);let f=new ze(e,Zo(43));f.position.set(-.462,8.89,14.52),f.scale.set(4.38,5.441,.088),this.add(f);let p=new ze(e,Zo(20));p.position.set(3.235,11.486,-12.541),p.scale.set(2.5,2,.1),this.add(p);let h=new ze(e,Zo(100));h.position.set(0,20,0),h.scale.set(1,.1,1),this.add(h)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Zo(n){return new Ka({color:0,emissive:16777215,emissiveIntensity:n})}var $o=class n extends ze{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new Zt;let i=this,r=t.color!==void 0?new Ue(t.color):new Ue(8355711),s=t.textureWidth||512,o=t.textureHeight||512,a=t.clipBias||0,c=t.shader||n.ReflectorShader,l=t.multisample!==void 0?t.multisample:4,u=new bi,f=new H,p=new H,h=new H,g=new He,x=new H(0,0,-1),m=new ut,d=new H,_=new H,y=new ut,v=new He,b=this.camera,M=new sn(s,o,{samples:l,type:tr}),A=new _t({name:c.name!==void 0?c.name:"unspecified",uniforms:Lh.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});A.uniforms.tDiffuse.value=M.texture,A.uniforms.color.value=r,A.uniforms.textureMatrix.value=v,this.material=A,this.onBeforeRender=function(S,w,E){if(p.setFromMatrixPosition(i.matrixWorld),h.setFromMatrixPosition(E.matrixWorld),g.extractRotation(i.matrixWorld),f.set(0,0,1),f.applyMatrix4(g),d.subVectors(p,h),d.dot(f)>0===!0&&this.forceUpdate===!1)return;d.reflect(f).negate(),d.add(p),g.extractRotation(E.matrixWorld),x.set(0,0,-1),x.applyMatrix4(g),x.add(h),_.subVectors(p,x),_.reflect(f).negate(),_.add(p),b.position.copy(d),b.up.set(0,1,0),b.up.applyMatrix4(g),b.up.reflect(f),b.lookAt(_),b.far=E.far,b.updateMatrixWorld(),b.projectionMatrix.copy(E.projectionMatrix),v.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),v.multiply(b.projectionMatrix),v.multiply(b.matrixWorldInverse),v.multiply(i.matrixWorld),u.setFromNormalAndCoplanarPoint(f,p),u.applyMatrix4(b.matrixWorldInverse),m.set(u.normal.x,u.normal.y,u.normal.z,u.constant);let R=b.projectionMatrix;y.x=(Math.sign(m.x)+R.elements[8])/R.elements[0],y.y=(Math.sign(m.y)+R.elements[9])/R.elements[5],y.z=-1,y.w=(1+R.elements[10])/R.elements[14],m.multiplyScalar(2/m.dot(y)),R.elements[2]=m.x,R.elements[6]=m.y,R.elements[10]=m.z+1-a,R.elements[14]=m.w,i.visible=!1;let C=S.getRenderTarget(),P=S.xr.enabled,U=S.shadowMap.autoUpdate;S.xr.enabled=!1,S.shadowMap.autoUpdate=!1,S.setRenderTarget(M),S.state.buffers.depth.setMask(!0),S.autoClear===!1&&S.clear(),S.render(w,b),S.xr.enabled=P,S.shadowMap.autoUpdate=U,S.setRenderTarget(C);let O=E.viewport;O!==void 0&&S.state.viewport(O),i.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return M},this.dispose=function(){M.dispose(),i.material.dispose()}}};$o.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};function O3(n){let e=new $o(new bt(16,22),{textureWidth:512,textureHeight:288,multisample:0,clipBias:.0025,shader:{...$o.ReflectorShader,fragmentShader:`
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
        }`}});return e.rotation.x=-Math.PI/2,e.position.set(0,5e-4,3),e.material.depthWrite=!1,e.material.transparent=!0,e.material.blending=Fs,e.renderOrder=-10,n.add(e),e}var Tm=`
  varying vec2 st;
  void main() {
    st = uv;
    gl_Position = vec4(position.xy, 0., 1.);
  }
`;function Am(n,e){if(!n.extensions.has("EXT_color_buffer_float"))return null;let t=O3(e),i=(m=!1)=>new sn(1,1,{type:tr,depthBuffer:m,samples:m?2:0}),r=i(!0),s=i(),o=i(),a=new Ls(-1,1,1,-1,0,1),c=new Ee,l=new _t({vertexShader:Tm,depthTest:!1,depthWrite:!1,uniforms:{src:{value:null},stepSize:{value:new Ee},extract:{value:!1}},fragmentShader:`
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
      }`}),u=new _t({vertexShader:Tm,depthTest:!1,depthWrite:!1,uniforms:{source:{value:r.texture},haze:{value:s.texture}},fragmentShader:`
      varying vec2 st;
      uniform sampler2D source, haze;
      void main() {
        vec2 d = st - .5;
        float aperture = 1. - .56 * dot(d, d);
        vec3 lit = texture2D(source, st).rgb + .35 * texture2D(haze, st).rgb;
        gl_FragColor = vec4(lit * aperture, 1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),f=new ze(new bt(2,2),l);f.frustumCulled=!1;function p(){n.getDrawingBufferSize(c),r.setSize(c.x,c.y);let m=Math.max(1,Math.ceil(c.x/4)),d=Math.max(1,Math.ceil(c.y/4));s.setSize(m,d),o.setSize(m,d),t.getRenderTarget().setSize(Math.min(m*2,860),Math.min(d*2,640))}function h(m,d,_,y,v){l.uniforms.src.value=m.texture,l.uniforms.stepSize.value.set(_/d.width,y/d.height),l.uniforms.extract.value=v,n.setRenderTarget(d),n.render(f,a)}function g(m,d){if(t.visible=!d,d)return n.render(e,m);n.setRenderTarget(r),n.render(e,m),f.material=l,h(r,s,.35,.35,!0),h(s,o,1.1,0,!1),h(o,s,0,1.1,!1),f.material=u,n.setRenderTarget(null),n.render(f,a)}function x(){t.removeFromParent(),t.dispose();for(let m of[t.geometry,r,s,o,f.geometry,l,u])m.dispose()}return p(),{draw:g,resize:p,dispose:x}}var xc=new H;function Ti(n,e,t,i,r,s){let o=2*Math.PI*r/4,a=Math.max(s-2*r,0),c=Math.PI/4;xc.copy(e),xc[i]=0,xc.normalize();let l=.5*o/(o+a),u=1-xc.angleTo(n)/c;return Math.sign(xc[t])===1?u*l:a/(o+a)+l+l*(1-u)}var sr=class n extends ct{constructor(e=1,t=1,i=1,r=2,s=.1){let o=r*2+1;if(s=Math.min(e/2,t/2,i/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:r,radius:s},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new H,l=new H,u=new H(e,t,i).divideScalar(2).subScalar(s),f=this.attributes.position.array,p=this.attributes.normal.array,h=this.attributes.uv.array,g=f.length/6,x=new H,m=.5/o;for(let d=0,_=0;d<f.length;d+=3,_+=2)switch(c.fromArray(f,d),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),f[d+0]=u.x*Math.sign(c.x)+l.x*s,f[d+1]=u.y*Math.sign(c.y)+l.y*s,f[d+2]=u.z*Math.sign(c.z)+l.z*s,p[d+0]=l.x,p[d+1]=l.y,p[d+2]=l.z,Math.floor(d/g)){case 0:x.set(1,0,0),h[_+0]=Ti(x,l,"z","y",s,i),h[_+1]=1-Ti(x,l,"y","z",s,t);break;case 1:x.set(-1,0,0),h[_+0]=1-Ti(x,l,"z","y",s,i),h[_+1]=1-Ti(x,l,"y","z",s,t);break;case 2:x.set(0,1,0),h[_+0]=1-Ti(x,l,"x","z",s,e),h[_+1]=Ti(x,l,"z","x",s,i);break;case 3:x.set(0,-1,0),h[_+0]=1-Ti(x,l,"x","z",s,e),h[_+1]=1-Ti(x,l,"z","x",s,i);break;case 4:x.set(0,0,1),h[_+0]=1-Ti(x,l,"x","y",s,e),h[_+1]=1-Ti(x,l,"y","x",s,t);break;case 5:x.set(0,0,-1),h[_+0]=Ti(x,l,"x","y",s,e),h[_+1]=1-Ti(x,l,"y","x",s,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}};var Rr=2*Math.PI,{sin:En,cos:Ai}=Math,{smoothstep:Vn,lerp:ns}=nt,vd=5985624,Lm=4275524,Dm=15127476,Rm=1191004,yd=15772492,k3=16766874;function H3(){let e=new Uint8Array(65536),t=1949;function i(){return t=Math.imul(1664525,t)+1013904223>>>0,t/4294967296}let r=Array.from({length:256},()=>[i(),i()]),s=Array.from({length:64},i);for(let a=0;a<128;a++)for(let c=0;c<128;c++){let l=c/8,u=a/8,f=9,p=9;for(let A=Math.floor(l)-1;A<=Math.floor(l)+1;A++)for(let S=Math.floor(u)-1;S<=Math.floor(u)+1;S++){let[w,E]=r[(A&15)+(S&15)*16],T=(l-A-w)**2+(u-S-E)**2;T<f?(p=f,f=T):T<p&&(p=T)}let h=.12+.72*Vn(p-f,0,.26)+.16*i(),g=.5+.24*Ai(Rr*(c+a)/8)+.18*En(Rr*(c-a)/4)+.08*i(),x=c/16,m=a/16,d=Math.floor(x),_=Math.floor(m),y=Vn(x-d,0,1),v=Vn(m-_,0,1),b=(A,S)=>s[(A&7)+(S&7)*8],M=ns(ns(b(d,_),b(d+1,_),y),ns(b(d,_+1),b(d+1,_+1),y),v);e.set([h*255,g*255,M*255,255],(a*128+c)*4)}let o=new $t(e,128,128);return o.wrapS=o.wrapT=Ot,o.generateMipmaps=!0,o.minFilter=Dt,o.magFilter=St,o.anisotropy=4,o.needsUpdate=!0,o}function z3(n){n.uniforms.grain={value:this.grain},n.uniforms.ember=this.ember,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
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
      totalEmissiveRadiance += vec3(.01, .02, .045) * (sheen * rim * rim);`)}function V3(){let n=new rt({vertexColors:!0});return n.grain=H3(),n.ember={value:new ut(0,0,-1,0)},n.onBeforeCompile=z3,n}function Cm(n,e){let t=n.attributes.position.count;return n.setAttribute("stuff",new Je(new Float32Array(t).fill(e),1)),n}function Zs(n,e,t){let i=[],r=[],s=[],o=[],a=new Ue,c=u=>i[3*u]!==i[3*u+3]||i[3*u+1]!==i[3*u+4]||i[3*u+2]!==i[3*u+5];for(let u=0;u<=e;u++)for(let f=0;f<=n;f++){let[p,h,g,x,m]=t(f/n,u/e,u);if(i.push(p.x,p.y,p.z),a.setHex(h).multiplyScalar(g),r.push(a.r,a.g,a.b),s.push(x,m),f&&u){let d=u*(n+1)+f,_=d-n-2;c(_)&&o.push(_,_+1,d),c(d-1)&&o.push(_,d,d-1)}}let l=new $e;return l.setIndex(o),l.setAttribute("position",new Pe(i,3)),l.setAttribute("color",new Pe(r,3)),l.setAttribute("uv",new Pe(s,2)),l.computeVertexNormals(),l}function _d(n,e,t,i=32){let r=Array.from({length:i+1},(l,u)=>n(u/i)),s=new ei(r),o=new Vi(s,i,e,6),a=new Float32Array(o.attributes.position.count*3),c=new Ue(t);for(let l=0;l<a.length;l+=3)c.toArray(a,l);return o.setAttribute("color",new Je(a,3)),o}function Im(n,e,t=0){let i=Vn(e,1,66),r=Vn(e,73,104),s=En(n)*(35+12*i-6*r+t),o=Ai(n),c=Math.max(0,o)*Vn(e,38,86)*(1.2*Ai((s+10)*.28)-s*.055),l=o*(26-4*i-8*r+t)+c;return new H(s,l,-e)}function G3(n,e,t){n.push(Zs(48,29,(o,a,c)=>{if(c===29)return[new H(0,0,-97),vd,.53,o*8,3.6];let u=-9+c/28*111,f=Rr*(o-.5),p=Im(f,u);return p.z+=Vn(u,78,102)*(4+10*(p.x/44)**2+p.x*.08),[p,vd,.96-.37*Vn(u,79,102),o*12,u/20]}));function i(o,a){let c=ns(-1.19+.27*a,1.08-.14*a,o),l=ns(-1,75+12*En(Math.PI*o),a),u=En(o*Math.PI)*En(a*Math.PI);return Im(c,l,1.25+2.35*u)}function r(o,a){let c=.23+.1*(1-Vn(a,.1,.85));return i(ns(c,.99,o),ns(.17+.18*(1-o)**3,1,a))}e.push(Zs(28,20,(o,a)=>[i(o,a),Dm,.84+.16*a,o*5,a*5])),n.push(Zs(22,18,(o,a)=>{let c=r(o,a);return c.y+=1.1+En(o*Math.PI)*En(a*Math.PI),[c,Lm,.96,o*3.4,a*3.7]}));let s=[o=>i(0,o),o=>r(0,o),o=>r(o,0),o=>i(1,o),o=>i(o,1)];for(let o of s)t.push(_d(o,1.35,yd));for(let o=0;o<18;o++)t.push(_d(a=>i(.047,(o+.64*a)/18),.46,k3,3))}function W3(n,e,t){function i(o,a,c){o.push(Zs(40,c.length-1,(l,u,f)=>{let[p,h,g=1]=c[f],x=Rr*(l-.5);return[new H(h*En(x),.83*h*Ai(x),p),a,g,10*l,p/26]}))}i(n,Dm,[[24,42,.6],[18,45],[15,45],[12,43,.62],[11,41,.35],[9,43,.71],[6,44],[3,44],[0,42],[-3,35,.42],[-3,30,.4]]),i(e,Rm,[[59,43],[56,49],[52,50],[21,47],[18,45],[18,40]]);for(let[o,a]of[[21,47],[53,50]])i(t,yd,[[o+2,a-2],[o+1.6,a+1],[o,a+2],[o-1.6,a+1],[o-2,a-2]]);let r=Zs(16,1,(o,a)=>{let c=Math.round(16*o),l=a*(c%2?4.8:13.1),u=l*Ai(o*Rr),f=37+l*En(o*Rr),p=47+(f-21)*3/31,h=Math.sqrt(p*p-u*u)*.83+(a?1:5);return[new H(u,h,f),c%2?12349740:16766340,1,o,a]}).toNonIndexed();r.computeVertexNormals(),r.setIndex(Array.from({length:r.attributes.position.count},(o,a)=>a)),t.push(r);function s(o,a){let c=Ai(a*.185+1.5*En(o*2+a*.018)),l=45+(a-52)*.14+2*En(3*o+a*.06)+4.5*c;return new H(l*En(o),l*.83*Ai(o),a)}e.push(Zs(40,56,(o,a)=>{let c=270-222*a,l=Rr*(o-.5);return[s(l,c),Rm,.8+.18*En(c*.185+l),o*12,c/28]})),t.push(_d(o=>s(-.36,56+210*o),1.32,yd,72))}function X3(n,e){let t=n===4,[i,r,s,o,a,c]=[[-32,5,-80,11.8,96,-.064],[-10,6,-84,12,101,-.006],[12,4,-80,11.4,95,.038],[32,1,-73,10.1,79,.068],[-24,-5,-17,14,104,-.43]][n],l=new H(i,r,s),u=40,f=n===0?e:0,p=t?.72:1+.077*n,h=n&&!t?e:0;return Zs(16,u,(g,x,m)=>{let d=Rr*(g-.5),_=Vn(x,.34,.56),y=Vn(x,.65,.81),v=(.34+.84*_+.51*y)*p+h*(.3+.78*_+.5*y),b=ns(v,-.055+.09*_+.19*y,f),M=t?c+(.67-e*.29)*_:c,A=Ai(b),S=En(b),w=Ai(M),E=En(M);if(g===0&&m){let V=a/u;l.x+=E*A*V,l.y-=S*V,l.z-=w*A*V}let T=V=>Math.exp(-((x-V)**2)*2200),R=T(.45)+T(.725),C=.05*Ai(44*Math.PI*x+1.4*En(d))*(T(.4)+T(.5)+T(.675)),P=Math.sqrt(Math.max(0,1-Math.max(0,(x-.875)/.125)**2)),U=t?.68*(1-Vn(x,0,.6)):.21*(1-Vn(x,0,.25)),O=Math.sqrt(1-Math.min(0,x/.16-1)**2),G=o*O*P*(1+U-.12*x-.08*R+C),D=En(d)*G,z=Ai(d)*G*1.12,F=new H(l.x+D*w+z*E*S,l.y+z*A,l.z+D*E-z*w*S),L=(.76+.24*Ai(d))*(1-.45*R+C);return[F,x>.725?Lm:vd,L,g*5,x*a/16]})}function q3(){let n=new dt;n.scale.setScalar(.001);let e=[],t=[],i=[],r=[];G3(e,t,r),W3(t,i,r);let s=V3(),o=[e,t,i,r].flatMap((p,h)=>p.map(g=>Cm(g,h)));n.add(new ze(Ft(o),s));let a=p=>Ft(Array.from({length:5},(h,g)=>X3(g,p))),c=Cm(a(0),0),l=[a(1/3),a(2/3),a(1)];for(let p of["position","normal"])c.morphAttributes[p]=l.map(h=>h.attributes[p]);let u=new ze(c,s);n.add(u);let f=l[2].attributes.position.array.slice(544*3,697*3);return{wrist:n,weights:u.morphTargetInfluences,pad:f,ember:s.ember.value}}var is=.2,or=.9,Y3=.29,xd=.4,$s=.54,Ko=n=>{let e=Math.min(1,Math.max(0,n));return e*e*(3-2*e)};function bd(n){return!(n>is)||n>=$s?0:n<xd?Ko((n-is)/(Y3-is)):1-Ko((n-xd)/($s-xd))}function Md(n){if(!(n>=0)||n>=or)return 0;let e=1-Ko((n-$s)/(or-$s));return(.2*Ko(n/.05)+.8*Ko((n-is+.02)/.08))*e}function Z3(n){return!(n>0)||n>=or?1:n<is?(1-n/is)**2:n<=$s?0:Ko((n-$s)/(or-$s))**1.4}var Fm=2.45,$3=.45,K3=new H(.29,-.36,-.12),[es,Qh,eu,tu,ts,Pm]=Array.from({length:6},()=>new H),J3=new He;function j3(n,e,t,i,r,s=Fm){let o=n.length();if(!(o>$3&&o<s)||n.z>-.6*o||(ts.copy(e).negate(),ts.dot(n)<.4*o))return!1;let a=nt.clamp(.36+.12*o,.46,.64);r.scale=o/a,es.copy(n).divideScalar(r.scale).sub(K3).normalize();let c=Math.acos(nt.clamp(es.dot(ts),-1,1)),l=nt.clamp(c,.72,1.02)-i;eu.copy(es).addScaledVector(ts,-es.dot(ts)).normalize(),es.copy(ts).multiplyScalar(Math.cos(l)).addScaledVector(eu,Math.sin(l)),Qh.copy(e).addScaledVector(es,-e.dot(es)).normalize(),tu.copy(es).negate(),eu.crossVectors(Qh,tu),r.quaternion.setFromRotationMatrix(J3.makeBasis(eu,Qh,tu));let u=ts.dot(Qh),f=ts.dot(tu),p=-1/0;for(let h=0;h<t.length;h+=3){let g=t[h+1]*u+t[h+2]*f;g>p&&(p=g,Pm.set(t[h],t[h+1],t[h+2]))}return r.position.copy(n).sub(Pm.multiplyScalar(r.scale*.001).applyQuaternion(r.quaternion)),!0}function Um(n){let{wrist:e,weights:t,pad:i,ember:r}=q3(),s=e.clone();s.scale.x*=-1;let o=new dt;o.name="Pilot gloves",o.visible=!1,o.add(s,e),n.add(o);let a=0,c=0,l=0,u=0,f=null,p=1/0,h=new H,g=new H,x=new Wt,m={scale:1,position:new H,quaternion:new Wt},d=new Wt().setFromEuler(new dn(-.5,.1,.5,"YXZ"));function _(A,S,w,E){let T=c*(1-E),R=T*(.5+.5*w),C=E*(1-E);A.position.set(S*(.295-.036*R-.095*E),-.435+.121*T+.052*R+.196*E+.07*C,-.316-.088*R-.131*E),A.rotation.set(.1+.075*R+.05*E,S*(.19+.08*R+.28*E),S*(.52-.32*E+.07*T*w),"YXZ"),A.scale.set(S*.001,.001,.001)}function y(A){let S=A*t.length;for(let w=0;w<t.length;w++)t[w]=Math.max(0,1-Math.abs(S-w-1))}function v(A,S,w){return x.copy(n.quaternion).invert(),h.copy(f.point).addScaledVector(f.normal,-f.travel*A).sub(n.position).applyQuaternion(x),g.copy(f.normal).applyQuaternion(x),j3(h,g,i,S,m,w)}function b(){let A=Z3(p),S=bd(p);if(!v(S,.07*S,Fm+.5))return!1;let{scale:w,position:E,quaternion:T}=m;return e.scale.setScalar(.001*w),e.quaternion.copy(T).slerp(d,.62*A),e.position.copy(E).addScaledVector(g,.085*w*Math.sqrt(A)),e.position.x+=.2*w*A,e.position.y-=.3*w*A,e.position.z+=.1*w*A,y(1-Vn(A,.25,.95)*.6),r.set(h.x,h.y,h.z,9*Md(p)),!0}function M(){a=u=l=c=0,p=1/0,f=null,t.fill(0),o.visible=!1}return{reset:M,use(A){return A?.point?p<or?!1:(f=A,v(0,0)?(p=l=u=0,!0):(f=null,!1)):(u=.25,!1)},update(A,S,w,E){if(!E){M();return}let T=nt.clamp(S,0,.1),R=nt.clamp(w/1.8,0,1);if(a=(a+T*(4+2.8*R))%Rr,c=nt.damp(c,R,10,T),l=nt.damp(l,u>0?1:0,u>0?18:10,T),u=Math.max(0,u-T),f&&(p+=T,(p>=or||!b())&&(f=null,p=1/0)),o.visible=!!f||c+l>.003,!o.visible)return;let C=Math.sin(a);_(s,-1,-C,0),s.visible=c>.003,!f&&(r.w=0,_(e,1,C,l),y(Vn(l,.05,.93)))}}}var Yi=Math.PI*2,{sin:Cr,cos:Ir}=Math,yc=.21,km=14,Nm={deck:"Begin rehearsal",approved:"Inspect the pair",pair:"Inspect extra cargo",extra:"Open queue",queue:"Choose an action",comparison:"Compare results",gate:"Predict delivery",trace:"Inspect events",proof:"Check receipts",contain:"Choose response",outcome:"Review response",solved:"Handover complete"},Q3=["EARLY","MIDDLE","LATE"],eM=["trace","proof","contain","outcome","solved"],Bm="#8ff6f1",tM="#ffc778";function Hm(n,e){return!n||n.slot==="Free"?"free":e===2||/released|observed/.test(n.label)?"spent":"held"}function nM(n,e,t,i){let r={main:"MAIN",gate:"GATE",archive:"ARCHIVE"}[n];if(n==="main"){let s=e.scene==="solved";return{title:r,tag:"REHEARSAL",lit:i||s,line:s||i?Nm[e.scene]:"Dispatch paused",note:s?"B \xD71 in your inbox":""}}return!eM.includes(e.scene)||t.length<2?{title:r,tag:"NO RECORD OPEN",lit:i,line:i?Nm[e.scene]:"Awaiting link",note:""}:{title:r,tag:"SAVED RECORD",lit:!0,note:Q3[e.row]+" TRIAL",lanes:t.map((s,o)=>({label:(o?"RIGHT":"LEFT")+"  #"+s.seq,value:n==="archive"?s.receipt==="A"||s.receipt==="B"?s.receipt+" \xD71":s.receipt.toUpperCase():s.slot==="Free"?"FREE":s.slot+" "+Hm(s,e.row).toUpperCase()}))}}function iM(){let t=new Uint8Array(262144),i=4889;function r(){return i=Math.imul(1664525,i)+1013904223>>>0,i/4294967296}let s=[];function o(...x){let m=s.at(-1)??[0,0];for(let d=1;d<=14;d++){let _=d/14,y=1-_;s.push([0,1].map(v=>y**3*m[v]+3*y*y*_*x[v]+3*y*_*_*x[v+2]+_**3*x[v+4]))}}s.push([0,0]),o(13,60,48,59,57,71),s.push([71,71],[71,85]),o(82,118,116,118,128,128);function a(x,m,[d,_],[y,v]){let b=y-d,M=v-_,A=Math.min(1,Math.max(0,((x-d)*b+(m-_)*M)/(b*b+M*M)));return Math.hypot(x-d-A*b,m-_-A*M)}let c=(x,m)=>Math.min(Math.hypot((x-9.5)/1.9,m)*1.25-5,Math.hypot(x,(m-9.5)/1.9)*1.25-5,Math.hypot(x,m)-3),l=new Float32Array(129**2);for(let x=0;x<=128;x++)for(let m=0;m<=128;m++){let d=1/0;for(let _=1;_<s.length;_++)d=Math.min(d,a(m,x,s[_-1],s[_]));l[x*129+m]=Math.min(d-1.75,c(m,x),c(128-m,128-x))}let u=11,f=Array.from({length:u*u},()=>[r(),r()]),p=[8,32,128].map(x=>({n:x,value:Float32Array.from({length:x*x},r)}));function h(x,m,{n:d,value:_}){let y=x*d/256,v=m*d/256,b=Math.floor(y),M=Math.floor(v),A=y-b,S=v-M,w=(E,T)=>_[E%d+T%d*d];return(w(b,M)*(1-A)+w(b+1,M)*A)*(1-S)+(w(b,M+1)*(1-A)+w(b+1,M+1)*A)*S}for(let x=0;x<256;x++){let m=r();for(let d=0;d<256;d++){let _=Math.min(d,256-d),y=Math.min(x,256-x),v=d*u/256,b=x*u/256,M=1/0,A=1/0;for(let w=Math.floor(b)-1;w<=Math.floor(b)+1;w++)for(let E=Math.floor(v)-1;E<=Math.floor(v)+1;E++){let[T,R]=f[(E+u)%u+(w+u)%u*u],C=Math.hypot(E+T-v,w+R-b);C<M?(A=M,M=C):C<A&&(A=C)}let S=4*(x*256+d);t[S]=255*Math.min(1,Math.max(0,(l[y*129+_]+4)/28)),t[S+1]=255*Math.min(1,(A-M)*1.6),t[S+2]=255*(.5*h(d,x,p[0])+.32*h(d,x,p[1])+.18*h(d,x,p[2])),t[S+3]=255*(.72*m+.28*r())}}let g=new $t(t,256,256);return g.wrapS=g.wrapT=Ot,g.magFilter=St,g.minFilter=Dt,g.generateMipmaps=!0,g.anisotropy=8,g.needsUpdate=!0,g}function rM(n){Object.assign(n.uniforms,this.ware),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
      attribute vec4 ware;
      uniform vec3 shift[${km}];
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
      #include <lights_fragment_end>`)}var sM;function wd(){let n=sM??(sM=iM()),e=new rt({vertexColors:!0});return e.relief=n,e.ware={relief:{value:n},lamp:{value:new H},spill:{value:new ut},halo:{value:1},gaze:{value:new ut(0,0,.3,1)},shift:{value:Array.from({length:km},()=>new H)}},e.onBeforeCompile=rM,e}var Ct=(n,e,t=0,i=0,r=1)=>({tint:new Ue(n).multiplyScalar(r),roughness:e,metalness:t,kind:i});function Sd(n,{tint:e,roughness:t,metalness:i,kind:r},s=0,o=null){let{position:a,normal:c}=n.attributes,l=a.count,u=new Float32Array(l*3),f=new Float32Array(l*4);if(!n.userData.mapped){let p=new Float32Array(l*2);for(let h=0;h<l;h++){let g=Math.abs(c.getX(h)),x=Math.abs(c.getY(h)),m=Math.abs(c.getZ(h));p[2*h]=g>x&&g>m?a.getZ(h):a.getX(h),p[2*h+1]=x>=g&&x>m?a.getZ(h):a.getY(h)}n.setAttribute("uv",new Je(p,2))}for(let p=0;p<l;p++)e.toArray(u,3*p),f.set([t,i,r,s+.5*(o?o(a.getZ(p)):1)],4*p);return n.setAttribute("color",new Je(u,3)),n.setAttribute("ware",new Je(f,4)),n.index||n.setIndex(Array.from({length:l},(p,h)=>h)),n.morphAttributes={},n}function Ri(n,e=36,t=0){let i=new Hi(n.map(([u,f])=>new Ee(u,f)),e),{uv:r}=i.attributes,s=Yi*Math.max(...n.map(([u])=>u)),o=0,a=n.map(([u,f],p)=>p?o+=Math.hypot(u-n[p-1][0],f-n[p-1][1]):0),c=t?t*yc/s:1,l=t?yc/4-o*c/2:0;for(let u=0;u<r.count;u++)r.setXY(u,r.getX(u)*s*c,l+a[u%n.length]*c);return i.userData.mapped=!0,i.rotateX(Math.PI/2)}var vc=(n,e,t,i,r,s)=>Array.from({length:s+1},(o,a)=>{let c=i+(r-i)*a/s;return[n+t*Ir(c),e+t*Cr(c)]});function jo(n,e){let t=n.getPoints(e),i=t.filter((r,s)=>r.distanceTo(t[(s+1)%t.length])>1e-5);return Ei.area(i)<0&&i.reverse(),i.map((r,s)=>{let o=i[(s||i.length)-1],a=i[(s+1)%i.length],c=r.clone().sub(o).normalize(),l=a.clone().sub(r).normalize(),u=c.y+l.y,f=-c.x-l.x,p=2/(u*u+f*f);return{x:r.x,y:r.y,nx:u*p,ny:f*p}})}function nu(n,e,t){let i=new vt,r=n/2,s=e/2;return i.moveTo(t-r,-s).lineTo(r-t,-s).quadraticCurveTo(r,-s,r,t-s).lineTo(r,s-t).quadraticCurveTo(r,s,r-t,s).lineTo(t-r,s).quadraticCurveTo(-r,s,-r,s-t).lineTo(-r,t-s).quadraticCurveTo(-r,-s,t-r,-s),jo(i,4)}var Ks=(n,e)=>n.map(t=>new Ee(t.x+t.nx*e,t.y+t.ny*e));function Gn(n,e,t){let i=[],r=[],s=[],o=n.length,a=e[0][0];e.forEach(([l,u],f)=>{f&&(a+=Math.hypot(l-e[f-1][0],u-e[f-1][1])),n.forEach((p,h)=>{let g=[p.x+p.nx*l,p.y+p.ny*l,u];if(t?.(g,f),i.push(...g),r.push(p.x+p.nx*a,p.y+p.ny*a),!f)return;let x=f*o+h,m=f*o+(h+1)%o;s.push(x-o,x,m-o,x,m,m-o)})});let c=new $e;return c.setAttribute("position",new Pe(i,3)),c.setAttribute("uv",new Pe(r,2)),c.setIndex(s),c.computeVertexNormals(),c.userData.mapped=!0,c}function Ed(n,e,t,i){let r=n/2,s=e/2,o=[[i-r,-s],[r-i,-s],[r,i-s],[r,s-i],[r-i,s],[i-r,s],[-r,s-i],[-r,i-s]],a=jo(new vt(o.map(([f,p])=>new Ee(f,p))),1),c=Jo(Ks(a,-i),t/2),l=Gn(a,[[-i,t/2],[-i*.25,t/2-i*.25],[0,t/2-i],[0,-t/2]]),u=Ft([c,l]);return u.userData.mapped=!0,u}function Jo(n,e=0,t=[]){let i=new vt(n);i.holes=t.map(s=>new Fn(s));let r=new zi(i,1).translate(0,0,e);return r.userData.mapped=!0,r}var oM=(n,e,t,i=40)=>Array.from({length:i},(r,s)=>new Ee(n+t*Ir(s/i*Yi),e+t*Cr(s/i*Yi)));function Om(n,e,t=!0){let i=new vt,r=e,s=o=>o.map(([a,c])=>new Ee(a*r,c*r));if(n==="A")i.setFromPoints(s([[-.42,-.5],[-.24,-.5],[-.17,-.27],[.17,-.27],[.24,-.5],[.42,-.5],[.11,.5],[-.11,.5]])),i.holes.push(new Fn(s([[-.125,-.12],[0,.3],[.125,-.12]])));else{i.moveTo(-.34*r,-.5*r).lineTo(.06*r,-.5*r).bezierCurveTo(.44*r,-.5*r,.44*r,-.02*r,.15*r,.02*r).bezierCurveTo(.38*r,.08*r,.36*r,.5*r,.04*r,.5*r).lineTo(-.34*r,.5*r).closePath();for(let[o,a]of[[-.35,-.07],[.1,.35]]){let c=new Fn,l=(o+a)/2;c.moveTo(-.16*r,o*r).lineTo(-.16*r,a*r).lineTo(.02*r,a*r).quadraticCurveTo(.17*r,a*r,.17*r,l*r).quadraticCurveTo(.17*r,o*r,.02*r,o*r),i.holes.push(c)}}return new yn(i,{depth:e*.04,curveSegments:4,bevelEnabled:t,bevelSegments:1,bevelSize:e*.018,bevelThickness:e*.03})}function aM(n,e){let t=document.createElement("canvas");t.width=1200,t.height=Math.round(1200*e/n);let i=t.getContext("2d");if(!i)throw new Error("Terminal displays require Canvas 2D.");let r=new di(t);r.colorSpace=Lt,r.anisotropy=8;let s=new tn({map:r,toneMapped:!1});s.color.setScalar(.88);let o=new ze(new bt(n,e),s),a=t.width,c=t.height,l=46,u=i.createLinearGradient(0,0,0,c);u.addColorStop(0,"#0c2a3e"),u.addColorStop(.3,"#05182b"),u.addColorStop(1,"#020d1a");function f(g,x,m,d,_,y,v="left"){let b=Math.min(d,y/(.603*g.length));return i.fillStyle=_,i.font="bold "+b.toFixed(1)+"px Menlo, Consolas, monospace",i.textAlign=v,i.fillText(g,x,m),.603*g.length*b}function p(g,x,m,d,_,y){let v=.603*g.length*d+d*.9;i.beginPath(),i.roundRect(x-v,m,v,d*1.5,d*.22),_?(i.fillStyle=y,i.fill()):(i.strokeStyle=y,i.lineWidth=3,i.stroke()),f(g,x-v/2,m+d*1.1,d,_?"#04121f":y,v,"center")}function h({title:g,tag:x,line:m,note:d,lanes:_,lit:y},v){let b=y?tM:Bm;if(i.fillStyle=u,i.fillRect(0,0,a,c),v){f(g,l,c*.45,74,"#f4fbff",300),p(x,l+292,c*.58,45,!1,b),i.fillStyle="#4c7486",i.fillRect(376,c*.16,3,c*.68),f(m,416,c*(d?.47:.61),86,b,a-416-l),d&&f(d,416,c*.82,56,"#f4fbff",a-416-l),r.needsUpdate=!0;return}if(f(g,l,108,92,"#f4fbff",520),p(x,a-l,44,46,!!_,b),i.fillStyle="#4c7486",i.fillRect(l,146,a-2*l,3),_)_.forEach(({label:M,value:A},S)=>{let w=l+S*(a/2-16);f(M,w,215,54,Bm,500),f(A,w,324,104,"#ffffff",500)}),i.fillStyle="#35586a",i.fillRect(a/2-6,176,3,160),f(d,a/2-4,c-26,44,b,700,"center");else{f(m,l,262,92,b,a-2*l);for(let M=0;M<37;M++)i.fillStyle=M%6?"#2f5361":b,i.fillRect(l+30*M,346,15,9)}r.needsUpdate=!0}return{mesh:o,paint:h}}function zm(n){let e=Ct(14917697,.25,1,3),t=Ct(16303212,.17,1,3),i=Ct(9589290,.34,1,3),r=Ct(3490127,.4,.85,3),s=Ct(8688804,.3,.8,3),o=Ct(396050,.42),a=Ct(658706,.72),c=Ct(926020,.3),l=Ct(532056,.11,0,1),u=Ct(15521456,.2,0,2),f=Ct(2364426,.5,.55,3),p=Ct(16762465,.24,.72,3),h=Ct(15326402,.7),g=Ct(16755526,.5,0,4,1.5),x=Ct(10351871,.5,0,4,1.7),m=Ct(16777215,.5,0,5),d={},_=-.54;function y(w,E,T){let R=w==="main",C=wd(),{shift:P,spill:U,halo:O,lamp:G}=C.ware,D=new dt;D.name="Console \u2022 "+w,D.position.set(E,0,T);let z=[],F=new He,L=new He().makeRotationX(_).setPosition(0,1.016,R?0:.058),V=new He;function W(re,ne,te,de=0,ve=0,Re=0,Ae=0,Ne=null){Sd(ne,te,Ae,Ne),z.push(ne.applyMatrix4(V.makeTranslation(de,ve,Re).premultiply(re)))}let ie=(re,ne,te,de,ve,Re,Ae,Ne,j=0)=>W(re,j?new sr(Re,Ae,Ne,1,j):new ct(Re,Ae,Ne),ne,te,de,ve),oe=(re,ne,te,de,ve,Re,Ae,Ne,j)=>W(re,Ed(Re,Ae,Ne,j),ne,te,de,ve),Y=(re,ne,te,de,ve,Re,Ae,Ne)=>W(re,Ri(te,Ae,Ne),ne,de,ve,Re);function K(re,ne,te,de,ve){Y(re,e,[[ve,0],[ve,ve*.25],[ve*.72,ve*.55],[0,ve*.62]],ne,te,de,14),oe(re,o,ne,te,de+ve*.56,ve*1.25,ve*.2,ve*.2,ve*.05)}function pe(){ie(F,o,0,.029,0,1.66,.058,.546,.02),ie(F,e,0,.07,0,1.612,.03,.52,.013),ie(F,g,0,.09,0,1.56,.009,.5),ie(F,r,0,.128,0,1.58,.066,.505,.022),ie(F,c,0,.44,-.042,1.344,.607,.372,.04),ie(F,o,0,.421,.144,.997,.398,.034,.012);for(let re=0;re<7;re++)oe(F,r,0,.256+re*.054,.164,.96,.022,.026,.008);for(let re of[-1,1]){let ne=re*.624,te=nu(.235,.444,.09),de=new He().makeRotationX(-Math.PI/2).setPosition(ne,.165,-.01);W(de,Gn(te,[[0,.5],[0,0]]),l);for(let ve of[.03,.485])W(de,Gn(te,vc(0,ve,.015,Math.PI/2,-Math.PI/2,5)),e);oe(F,o,ne,.42,.211,.07,.4,.014,.006),oe(F,g,ne,.42,.218,.018,.32,.006,.002);for(let ve of[.248,.592])oe(F,e,ne,ve,.217,.052,.018,.014,.006)}ie(F,o,0,.668,-.008,1.69,.05,.452,.018),ie(F,e,0,.7,-.008,1.75,.034,.482,.015),ie(F,r,0,.737,-.023,1.758,.05,.478,.02)}function be(re,ne){let te=Cr(_),de=Ir(_),ve=R?.265:.323,Re=we=>{let Ce=-ve-we[1]*te;we[2]=de*Ce,we[1]+=te*Ce};W(L,Jo(Ks(re,-.058),.02,ne),l),W(L,Gn(re,[[-.058,.02],[-.052,.0192],[-.048,.016],[-.046,.004]]),l),W(L,Gn(re,[[-.046,.006],[-.034,.006]]),o),W(L,Gn(re,vc(-.04,.008,.006,Math.PI,0,4)),t),W(L,Gn(re,vc(-.008,.004,.027,Math.PI,-Math.PI/2,R?10:8)),e),W(L,Gn(re,[[-.01,-.021],[-.01,-.05],[-.01,-.3]],(we,Ce)=>{Ce===2&&Re(we)}),l);let Ae=Jo(Ks(re,-.01).reverse()),{position:Ne}=Ae.attributes,j=[0,0,0];for(let we=0;we<Ne.count;we++)j[0]=Ne.getX(we),j[1]=Ne.getY(we),Re(j),Ne.setXYZ(we,...j);Ae.index.array.reverse(),Ae.computeVertexNormals(),W(L,Ae,r)}function _e(re,ne,te){let de=nu(re+.034,ne+.034,.02);W(L,Gn(de,[[-.017,.0065],[-.0155,.0125],[-.012,.0145],[-.0075,.0125]]),a,0,te),W(L,Gn(de,[[-.0075,.0125],[-.004,.027],[.001,.0315],[.009,.0315],[.0145,.027],[.017,.018]]),e,0,te),W(L,Jo(Ks(de,0),.005),o,0,te);let ve=aM(re,ne);return ve.mesh.applyMatrix4(V.makeTranslation(0,te,.0075).premultiply(L)),D.add(ve.mesh),{...ve,hole:Ks(de,.008).map(Re=>Re.setY(Re.y+te))}}function Ie(re,ne,te,de,ve){let Re=Fe=>Fe.map(([qe,Ke])=>[qe*ve,Ke*ve]),Ae=(Fe,qe,Ke=R?44:28)=>Y(re,Fe,Re(qe),ne,te,de,Ke);Ae(o,[[.163,.012],[.162,.019],[.156,.021],[.151,.018]]),Ae(e,[[.153,.012],[.152,.024],[.148,.032],[.142,.036],[.136,.036],[.131,.032],[.1285,.024],[.128,.006]]),Ae(o,[[.128,.006],[.127,-.026],[.09,-.026]]),Ae(m,[[.1235,-.012],[.122,.002],[.117,.007],[.1105,.007],[.1065,.002],[.105,-.012]]);let Ne=new zn,j=3;Ne.getPoint=(Fe,qe=new H)=>qe.set(.1015*ve*Ir(Fe*j*Yi),.1015*ve*Cr(Fe*j*Yi),ve*(-.008+.034*Fe)),W(re,new Vi(Ne,R?54:36,.0021*ve,4),t,ne,te,de,2,Fe=>nt.clamp((Fe/ve+.008)/.034,0,1));let we=(Fe,qe,Ke=R?44:28)=>W(re,Ri(Re(qe),Ke),Fe,ne,te,de,1);we(o,[[.092,-.016],[.092,.026],[.0985,.029]]),we(e,[[.0985,.029],[.0985,.038],[.0965,.0435],[.092,.0455],[.0885,.0445],[.0865,.0395]]),we(f,[[.0865,.0395],[.05,.0368],[0,.0365]]);let Ce=[],Be=Fe=>{let qe=Fe*Yi/16,Ke=Fe%2?.029:Fe%4?.058:.081;return[Ke*ve*Cr(qe),Ke*ve*Ir(qe),.0385*ve]};for(let Fe=0;Fe<16;Fe++)Ce.push(0,0,.0615*ve,...Be(Fe+1),...Be(Fe));let Te=new $e;Te.setAttribute("position",new Pe(Ce,3)),Te.computeVertexNormals(),W(re,Te,p,ne,te,de,1),we(e,[[.0115,.054],[.0112,.0598],[.0095,.061],[0,.061]],20);let Se=new H(0,0,1).transformDirection(re),Le=new H(ne,te,de+.061*ve).applyMatrix4(re).add(D.position);return d[w]={point:Le,normal:Se,travel:.0135*ve},U.value.set(Le.x-E,Le.y,Le.z-T,0),O.value=.125*ve,oM(ne,te,.1535*ve,48)}function Ge(){let re=new He().makeRotationY(Math.PI/2).setPosition(0,.243,.108).premultiply(L);W(re,Ri([[.049,-.262],[.049,.262]],32),u);for(let ne of[-1,1]){let te=new He().makeRotationY(ne*Math.PI/2).setPosition(ne*.3,.243,.108).premultiply(L);W(te,Ri([[.05,-.05],[.058,-.049],[.0635,-.044],[.065,-.036],[.063,-.03],[.058,-.027],[.058,-.023],[.066,-.02],[.069,-.012],[.069,.002],[.066,.01],[.06,.013],[.06,.018],[.0665,.021],[.0675,.03],[.063,.044],[.052,.056],[.034,.064],[0,.066]],28),e),oe(L,e,ne*.3,.238,.052,.082,.118,.088,.02),oe(L,o,ne*.3,.23,.021,.108,.15,.018,.008),K(L,ne*.3,.196,.096,.0125);for(let[de,ve]of[[.734,-.161],[.688,-.29],[.548,.087]])K(L,de*ne,ve,.02,.019)}}function B(){let re=new He().makeRotationX(-Math.PI/2).setPosition(.69,0,-.1);Y(re,r,[[.112,.74],[.1,.9],[.076,1.05],[.07,1.2]],0,0,0,32),Y(re,e,[[.07,1.19],[.08,1.2],[.082,1.212],[.076,1.222]],0,0,0,32),Y(re,i,[[.074,1.22],[.084,1.25],[.112,1.285],[.146,1.312],[.15,1.322]],0,0,0,32),Y(re,g,[[.148,1.322],[.148,1.334]],0,0,0,32),Y(re,e,[[.152,1.332],[.166,1.34],[.169,1.35],[.166,1.36],[.158,1.366]],0,0,0,32),Y(re,r,[[.158,1.364],[.16,1.38],[0,1.38]],0,0,0,32)}let q=new H(0,.45,-.05),$=[];function ee(re,ne){let te=re*.236,de=1.402,ve=-.13,Re=(Le,Fe,qe)=>Y(F,Le,Fe,te,de,ve,40,qe);Re(i,[[0,-.06],[.17,-.06],[.177,-.054],[.178,-.046]]),Re(l,[[.174,-.048],[.174,.02]],7),Re(e,[[.173,.016],[.182,.019],[.187,.027],[.187,.036],[.181,.044],[.171,.047],[.162,.043],[.158,.034]]),Re(l,[[.16,.034],[.143,.037],[.126,.034]],14),Re(e,[[.128,.033],[.125,.039],[.12,.039],[.1165,.033],[.116,.008]]),Re(o,[[.116,.01],[.116,-.032],[.1,-.034],[.098,-.03],[.08,-.03],[.078,-.034],[0,-.034]]);for(let Le=0;Le<8;Le++){let Fe=(Le+.5)*Yi/8;Y(F,t,[[.0065,0],[.006,.004],[0,.006]],te+.143*Ir(Fe),de+.143*Cr(Fe),ve+.036,8)}let Ae=.036,Ne=-.06;Y(F,i,[[.057,-.03],[.057,-.02],[.054,-.018],[.05,-.02],[.05,-.03]],te,de+Ae,ve,32);let j=new vt(Array.from({length:16},(Le,Fe)=>{let qe=Fe%2?.021:.045;return new Ee(qe*Cr(Fe*Yi/16),qe*Ir(Fe*Yi/16))}));W(F,new zi(j),x,te,de+Ae,ve-.027);let we=new vt,Ce=Math.asin(.086/.116);we.absarc(0,0,.116,Math.PI+Ce,Yi-Ce),we.closePath(),W(F,new yn(we,{depth:.012,bevelEnabled:!1,curveSegments:14}),e,te,de,ve-.002);function Be(Le,Fe){let qe=new vt,Ke=Math.PI/2-Le*Math.PI/2,Rt=.82;qe.absarc(0,0,.074,Ke-Rt,Ke+Rt),qe.absarc(0,0,.0515,Ke+Rt,Ke-Rt,!0);let Ht=new yn(qe,{depth:.01,curveSegments:10,bevelSize:.0015,bevelThickness:.0025,bevelSegments:1});W(F,Ht,s,te,de+Ae,ve-.02,Fe)}Be(-1,ne),Be(1,ne+1);let Te=Le=>(Fe,qe,Ke=0,Rt=0,Ht=0)=>W(F,Fe,qe,q.x+Ke,q.y+Rt,q.z+Ht,Le),Se=Te(ne+2);Se(Ri([[.051,0],[.051,.008],[.048,.011],[0,.011]],32),r);for(let Le of[-.024,0,.024])Se(Ed(2*Math.sqrt(.045**2-Le*Le),.013,.008,.003),e,0,Le,.013);["A","B"].forEach((Le,Fe)=>{let qe=Te(ne+3+Fe),Ke=Array.from({length:42},(Rt,Ht)=>{let Fi=Ht*Yi/42,xi=Ht%3?.0465:.0445;return{x:xi*Ir(Fi),y:xi*Cr(Fi),nx:Ir(Fi),ny:Cr(Fi)}});qe(Gn(Ke,[[-.002,.013],[0,.011],[0,0]]),e),qe(Ri([[.0448,.0128],[.042,.0145],[.038,.0145],[.0365,.0125],[.036,.009]],36),t),qe(Ri([[.036,.009],[0,.009]],36),Ct(4860439,.5,.8,3)),qe(Om(Le,.043),t,0,0,.0105)}),$.push({held:new H(te,de+Ae,ve-.016).sub(q),spent:new H(te,de+Ne,ve-.019).sub(q),barred:new H(te,de+Ae,ve-.024).sub(q),first:ne})}function J(re,ne){let te=re*.269,de=.364,ve=new vt;ve.moveTo(.03,1.175).lineTo(.03,1.36).quadraticCurveTo(.03,1.43,.1,1.43).bezierCurveTo(.18,1.43,.235,1.385,.235,1.3).lineTo(.235,1.175).closePath();let Re=jo(ve,8),Ae=new He().makeRotationY(Math.PI/2).setPosition(te,0,0);W(Ae,Gn(Re,[[0,de/2],[0,-de/2]]),l);for(let Te of[-1,1]){let Se=new He().makeRotationY(Te*Math.PI/2).setPosition(te+Te*de/2,0,0),Le=Te>0?Re:jo(new vt(Re.map(Fe=>new Ee(-Fe.x,Fe.y))),1);W(Se,Jo(Ks(Le,-.012),.004),l),W(Se,Gn(Le,vc(-.004,0,.011,Math.PI,0,6)),e)}let Ne=nu(.336,.148,.02),j=new He().makeTranslation(te,1.292,-.03);W(j,Gn(Ne,[[-.012,.001],[-.008,.009],[0,.012],[.007,.008],[.01,-.002]]),e),W(j,Jo(Ks(Ne,-.008),.002),o);let we=new He().makeRotationX(-.72).setPosition(te,1.247,.012);ie(we,r,0,0,-.006,.33,.17,.012,.004);for(let Te of[-1,1])ie(we,e,Te*.167,-.004,.005,.012,.172,.034,.005);oe(we,e,0,-.086,.008,.346,.018,.036,.008);for(let Te of[-1,1])oe(we,i,Te*.11,.005,.0015,.012,.13,.005,.002);let Ce=(Te,Se,Le,Fe)=>{Se.applyMatrix4(Fe??new He),W(F,Se,Le,q.x,q.y,q.z,Te)},Be=new He().makeRotationX(-.72);for(let Te=0;Te<6;Te++)Ce(ne,Ed(.318,.02,.008,.003),Te%5?r:e,new He().makeRotationX(.3).setPosition(0,.056-Te*.0225,0));["A","B"].forEach((Te,Se)=>{let Le=new bt(.25,.2,1,10),{position:Fe}=Le.attributes;for(let Rt=0;Rt<Fe.count;Rt++){let Ht=Fe.getY(Rt)/.1;Fe.setZ(Rt,.006+.012*Math.max(0,Ht)**2)}Le.computeVertexNormals();let qe=Le.clone();qe.index.array.reverse(),qe.computeVertexNormals(),Ce(ne+1+Se,Le,h,Be),Ce(ne+1+Se,qe,h,Be);let Ke=(Rt,Ht,Fi,xi=c)=>Ce(ne+1+Se,Rt.translate(Ht,Fi,.007),xi,Be);Ke(Om(Te,.1,!1),-.058,-.018);for(let[Rt,Ht,Fi]of[[.052,.012,.092],[.052,-.012,.092],[.036,-.036,.06]])Ke(new ct(Fi,.008,.002),Rt,Ht);Ke(Ri([[.017,0],[.017,.003],[0,.004]],16),.082,-.052,e)}),$.push({door:new H(te,1.292,-.022).sub(q),paper:new H(te,1.258,.016).sub(q),first:ne})}function ae(){for(let re of[-1,1]){let ne=re*.668;if(W(L,Gn(nu(.236,.3,.02),vc(0,.02,.007,Math.PI,0,5)),e,ne,-.045),w==="gate"){for(let te of[-1,1]){let de=ne+te*.052;oe(L,o,de,.002,.024,.07,.16,.02,.009),Y(L,i,[[.024,.03],[.023,.044],[.017,.05],[0,.05]],de,-.012,0,20),oe(L,t,de,.016,.064,.017,.082,.02,.007)}for(let te=0;te<5;te++)Y(L,te===2?e:r,[[.0135,.018],[.013,.028],[0,.03]],ne+(te-2)*.041,-.138,0,12)}else for(let te=0;te<3;te++)for(let de of[-1,1]){let ve=ne+de*.053,Re=.048-te*.092;oe(L,u,ve,Re,.024,.094,.08,.022,.006),oe(L,e,ve,Re-.014,.042,.036,.012,.018,.005),oe(L,o,ve,Re+.018,.0355,.05,.015,.002,.001)}for(let te of[-.222,.148])K(L,re*.772,te,.02,.012)}}pe();let se=new vt,ce;if(R){se.moveTo(-.77,-.4).lineTo(.77,-.4).quadraticCurveTo(.873,-.4,.873,-.4+.109).lineTo(.873,-.178).bezierCurveTo(.873,-.015,.728,-.033,.637,.14).bezierCurveTo(.532,.34,.464,.397,.256,.397).lineTo(-.256,.397).bezierCurveTo(-.464,.397,-.532,.34,-.637,.14).bezierCurveTo(-.728,-.033,-.873,-.015,-.873,-.178).lineTo(-.873,-.4+.109).quadraticCurveTo(-.873,-.4,-.77,-.4),ce=_e(1.16,.178,-.222);let ne=Ie(L,0,.054,0,.85);be(jo(se,10),[ce.hole,ne]),Ge(),B()}else{se.moveTo(-.77,-.298).lineTo(.77,-.298).quadraticCurveTo(.873,-.298,.873,-.298+.109).lineTo(.873,.215-.12).quadraticCurveTo(.873,.215,.75,.215).lineTo(-.75,.215).quadraticCurveTo(-.873,.215,-.873,.215-.12).lineTo(-.873,-.298+.109).quadraticCurveTo(-.873,-.298,-.77,-.298),ce=_e(.94,.332,-.045),be(jo(se,7),[ce.hole]),ae();let te=new He().makeRotationX(_).setPosition(0,1.282,-.082);ie(te,r,0,-.012,-.05,.16,.175,.1,.02),Ie(te,0,0,.006,.46);for(let de of[-1,1])w==="gate"?(ee(de,de<0?3:8),ie(F,r,de*.236,1.2,-.15,.2,.1,.1,.02)):J(de,de<0?3:6)}let ge=new ze(Ft(z),C);for(let re of z)re.dispose();D.add(ge),n.add(D);let{normal:Me,travel:N}=d[w],I=new H(3.4,.92,-.3),X=new H,Q=1/0,ue=!1;function Z(){let re=ue?0:bd(Q),ne=ue?+(Q<or):Md(Q);P.value[1].copy(Me).multiplyScalar(-N*re),P.value[2].copy(P.value[1]),G.value.copy(X).lerp(I,ne),U.value.w=.12+.5*ne}function me(re,ne){ne?P.value[re].copy(ne):P.value[re].set(0,0,0)}function fe(re,ne,te){let ve=nM(w,re,ne,w===te);ce.paint(ve,R),ve.lit?X.set(1.5,.3,-.13):X.set(.05,.22,.27),Z(),$.forEach((Re,Ae)=>{let Ne=ve.lanes&&ne[Ae],{first:j}=Re;if(w==="gate"){let we=Hm(Ne,re.row),Ce=we==="free"?.02:0;P.value[j].set(-Ce,0,0),P.value[j+1].set(Ce,0,0),me(j+2,we==="spent"&&Re.barred);for(let[Be,Te]of["A","B"].entries())me(j+3+Be,Ne?.slot===Te&&Re[we])}else{me(j,(!Ne||Ne.receipt==="Pending")&&Re.door);for(let[we,Ce]of["A","B"].entries())me(j+1+we,Ne?.receipt===Ce&&Re.paper)}})}return{update:fe,press(re,ne){return Q<or?!1:(ue=ne,Q=re||ne?0:is,Z(),!0)},tick(re){Q!==1/0&&(Q+=re,Q>=or&&(Q=1/0),Z())}}}let v={main:y("main",0,-.28),gate:y("gate",-4,-5.28),archive:y("archive",4,-5.28)},b=Object.values(v);function M(w,E,T){for(let R of b)R.update(w,E,T)}function A(w,E=!1,T=!1){return Object.hasOwn(v,w)&&v[w].press(E,T)}function S(w){for(let E of b)E.tick(w)}return M({scene:"deck"},[],"main"),{update:M,press:A,tick:S,anchors:d}}var Td=Math.PI*2,{sin:rs,cos:_c}=Math,iu=166,{smoothstep:ru,lerp:bc}=nt,Vm=(n,e,t)=>new H(n,e,t);function Mc(n,e,t,i=!1,r=1){let s=[],o=[],a=[];for(let l=0;l<=e;l++)for(let u=0;u<=n;u++){let f=t(u/n,l/e);if(s.push(f.x,f.y,f.z),o.push((f.z-.3*f.x)*r/1e3,(f.y+.3*f.x)*r/1e3),!u||!l)continue;let p=s.length/3-1,h=p-n-2,g=i?p-1:h+1,x=i?h+1:p-1;a.push(h,g,p,h,p,x)}let c=new $e;return c.setAttribute("position",new Pe(s,3)),c.setAttribute("uv",new Pe(o,2)),c.setIndex(a),c.computeVertexNormals(),c.userData.mapped=!0,c}function Gm(n){let e=wd(),{gaze:t,lamp:i}=e.ware,r=Ct(15246920,.22,1,3),s=Ct(16303212,.16,1,3),o=Ct(9589290,.34,1,3),a=Ct(264206,.4),c=Ct(532570,.1,0,1),l=Ct(15785144,.16,0,2),u=Ct(16777215,.5,0,5),f=Ct(16777215,.1,0,6),p=[],h=(E,T)=>(p.push(Sd(T,E)),T);function g(E,T){h(E,Ri(T,48).rotateX(-Math.PI/2))}function x(E,T,R=40){h(E,Ri(T,R).translate(0,iu,0))}function m(E,T,R,C=r){let P=Array.from({length:R+1},(U,O)=>E(O/R));h(C,new Vi(new ei(P),R,T,5))}g(a,[[156,0],[156,6],[148,10]]),g(r,[[153,4],[157,8],[157,15],[152,20],[143,22]]),g(o,[[144,20],[139,31],[128,36]]),g(r,[[131,34],[129,40],[122,43],[115,41],[113,35]]),g(a,[[114,37],[112,32],[84,32]]),g(u,[[109,32],[108,37],[104,39],[94,39],[90,37],[89,32]]),g(r,[[86,31],[85,44],[80,50],[70,54],[60,52],[40,46]]);let d=E=>172-84*E**1.4;function _(E){return E<.34?120*Math.sqrt(1-((.34-E)*2.62)**2):120*Math.max(0,1-((E-.34)/.66)**1.9)**.84}function y(E,T,R=0){let C=_(E)+R*Math.min(1,(1-E)*6);return Vm(C*rs(T),d(E)+C*1.03*_c(T),112-345*E)}let v=E=>bc(1.18,.3,ru(E,-.05,.9))+.16*rs(Math.PI*Math.min(1,E*1.7));h(c,Mc(22,20,(E,T)=>y(T,(2*E-1)*v(T),2.2),!0,2.1));let b=E=>E<.5?_(E):bc(_(.5),16,ru(E,.42,1.3));function M(E,T,R,C,P,U,O){let G=z=>{let F=bc(T,R,z);return{s:F,r:b(F),a:bc(C,P,z),w:U*rs(Math.PI*(.04+.96*z)**.62)**.8}},D=(z,F,L=0)=>{let{s:V,r:W,a:ie,w:oe}=G(z),Y=ie+F*oe/Math.max(W,34),K=W+O*(1-.6*z)+L;return Vm(E*K*rs(Y),d(V)+K*1.03*_c(Y),112-345*V)};h(l,Mc(9,18,(z,F)=>D(F,2*z-1,8*Math.sqrt(Math.max(0,1-(2*z-1)**2))*(1-.5*F)),E>0)),h(l,Mc(2,10,(z,F)=>D(F,2*z-1,-2.5),E<0));for(let z of[-1,1])m(F=>D(F,z),1.9,18);m(z=>D(.05+.85*z,.1-.25*z,7.6*(1-.5*z)),.75,10,o)}for(let E of[-1,1]){let T=E>0;h(l,Mc(22,20,(C,P)=>y(P,E*bc(v(P),Math.PI,C)),T)),m(C=>y(C*.96,E*v(C*.96),2),2.4,28),M(E,.4,1.3,1.7,2.02,27,5),M(E,.33,1.13,1.5,1.66,33,13),M(E,.27,.92,1.24,1.3,38,21);let R=(C,P)=>y(.24+.058*_c(Td*C)*P,E*(2.24+.13*rs(Td*C)*P),1.6);h(a,Mc(14,1,R,T)),m(C=>R(C,1),2,14);for(let C=-2;C<=2;C++){let P=Math.sqrt(1-(C/2.9)**2);m(U=>y(.24+.058*C/2.9,E*(2.24+.13*P*(2*U-1)),2),1.2,4)}}x(o,[[68,88],[69,108],[66,114]]),x(r,[[68,106],[71,111],[71,118],[67,124],[61,126],[56,123],[54,117],[53,109]]),x(a,[[54,114],[52,110],[49,110]]),x(s,[[50.5,108],[50,111.5],[47.5,111.5],[46.5,108]]);for(let E=0;E<12;E++){let T=E%3===0,R=new ct(T?2.6:1.6,T?7:4,2).translate(0,63.5,124.6);h(a,R.rotateZ(E*Td/12).translate(0,iu,0))}let A=Ri([[47.5,108.5],[38,111],[25,113],[12,114],[0,114.3]],40).translate(0,iu,0);for(let E=0;E<A.attributes.uv.count;E++){let{position:T,uv:R}=A.attributes;R.setXY(E,T.getX(E)/47.5,(T.getY(E)-iu)/47.5)}h(f,A);let S=new ze(Ft(p),e);for(let E of p)E.dispose();S.name="Guide \u2022 charging perch",S.position.set(.69,1.38,-.38),S.rotation.y=-1.24,S.scale.setScalar(.001),S.castShadow=S.receiveShadow=!0,n.add(S);function w(E,T){let R=T?.alert??0,C=T?.dawn??.5;t.value.set(.16+.07*rs(E*.71)*rs(E*.36),.03+.035*rs(E*.91)-.05*R,.3+.07*ru(C,.5,1)-.13*R+.008*_c(E*1.64),1+.25*ru(C,.5,1));let P=.82+.1*_c(E*.8);i.value.set(1.3*P,.3*P,-.12*P)}return w(0),{update:w}}var su=(n,e,t,i)=>[n,e,t,i].map(r=>Math.round(r*1e4)+0).join();function Ci(n,e,t=0,i=0,r=0){return Array.from({length:n},(s,o)=>{let a=r+o*2*Math.PI/n;return[t+e*Math.cos(a),i+e*Math.sin(a)]})}function Xm(n,e,t){let i=e/2/Math.cos(Math.PI/8),r=i*Math.sin(Math.PI/8)*Math.SQRT2,s=-n*e/2,o=[];for(let a=0;a<=n;a++){for(let c of[-.5,.5])o.push({points:Ci(4,r,s+a*e,c*e)});a<n&&o.push({points:Ci(8,i,s+(a+.5)*e,0,Math.PI/8),reach:2})}return Wm(Wm(Ec(o,t),-e/2,e/2),s,-s,0)}function Ec(n,e){let t=[];for(let{points:a,reach:c=1}of n){let l=a.length,u=a.map(([f,p],h)=>{let[g,x]=a[(h+1)%l],m=Math.hypot(g-f,x-p),d=(g-f)/m,_=(x-p)/m,y=Math.cos(e),v=Math.sin(e);return{x:(f+g)/2,y:(p+x)/2,ahead:[d*y-_*v,_*y+d*v],behind:[-d*y-_*v,-_*y+d*v]}});u.forEach((f,p)=>{let h=u[(p+c)%l],[g,x]=f.ahead,[m,d]=h.behind,_=((h.x-f.x)*d-(h.y-f.y)*m)/(g*d-x*m);t.push({points:[[f.x,f.y],[f.x+_*g,f.y+_*x],[h.x,h.y]],from:su(f.x,f.y,g,x),to:su(h.x,h.y,-m,-d),start:su(f.x,f.y,-g,-x),end:su(h.x,h.y,m,d)})})}let i=new Map;for(let a of t)i.set(a.from,[a,!1]),i.set(a.end,[a,!0]);let r=new Set;function s(a){let c=[],l;for(;;){let u=i.get(a);if(!u||r.has(u[0]))return{bends:c,last:l,closed:!!u};let[f,p]=u;r.add(f),c.push(f.points[1]),l=f.points[p?0:2],a=p?f.start:f.to}}let o=[];for(let a of t){if(r.has(a))continue;r.add(a);let c=s(a.to);if(c.closed&&c.bends.length){o.push({points:[a.points[1],...c.bends],closed:!0});continue}let l=s(a.start);o.push({closed:!1,points:[l.last??a.points[0],...l.bends.reverse(),a.points[1],...c.bends,c.last??a.points[2]]})}return o}function Wm(n,e,t,i=1){let r=[];for(let{points:s,closed:o}of n){let a=f=>f[i]>e-1e-6&&f[i]<t+1e-6;if(o&&s.every(a)){r.push({points:s,closed:o});continue}let c=o?[...s,s[0]]:s;if(o){let f=s.findIndex(p=>!a(p));c=[...s.slice(f),...s.slice(0,f+1)]}let l=[],u=()=>{l.length>1&&r.push({points:l,closed:!1}),l=[]};for(let f=0;f<c.length;f++){let p=c[f],h=c[f+1];if(a(p)&&l.push(p),!h)break;let g=[e,t].map(x=>(x-p[i])/(h[i]-p[i])).filter(x=>x>1e-6&&x<1-1e-6).sort((x,m)=>x-m);for(let x of g)l.push([p[0]+x*(h[0]-p[0]),p[1]+x*(h[1]-p[1])]),l.length>1&&u();!g.length&&!a(h)&&u()}u()}return r}function wc(n){let e=n.map(r=>({...r,crossings:[]})),t=[];e.forEach((r,s)=>{let o=r.points.length-(r.closed?0:1);for(let a=0;a<o;a++)t.push([s,a,r.points[a],r.points[(a+1)%r.points.length]])});for(let r=0;r<t.length;r++){let[s,o,a,c]=t[r],l=c[0]-a[0],u=c[1]-a[1];for(let f=r+1;f<t.length;f++){let[p,h,g,x]=t[f],m=x[0]-g[0],d=x[1]-g[1],_=l*d-u*m;if(Math.abs(_)<1e-9)continue;let y=g[0]-a[0],v=g[1]-a[1],b=(y*d-v*m)/_,M=(y*u-v*l)/_;if(b<1e-5||b>1-1e-5||M<1e-5||M>1-1e-5)continue;let A={at:o+b,strand:s},S={at:h+M,strand:p,other:A};A.other=S,e[s].crossings.push(A),e[p].crossings.push(S)}}for(let r of e)r.crossings.sort((s,o)=>s.at-o.at);let i=[];for(let r of e)if(!(!r.crossings.length||r.crossings[0].over!==void 0)){r.crossings[0].over=!0,i.push(r);for(let s of i){let o=s.crossings.findIndex(l=>l.over!==void 0);s.crossings.forEach((l,u)=>{if(l.over!==void 0)return;l.over=s.crossings[o].over===((u-o)%2===0),l.other.over===void 0&&(l.other.over=!l.over);let f=e[l.other.strand];i.includes(f)||i.push(f)});let a=s.crossings[o];a.other.over===void 0&&(a.other.over=!a.over);let c=e[a.other.strand];i.includes(c)||i.push(c)}i.length=0}return e}function cM(){let e=new Uint8Array(262144),t=317;function i(){return t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296-.5}for(let s=0;s<256;s++){let o=i()*36,a=s*Math.PI*2/256;for(let c=0;c<256;c++){let l=c*Math.PI*2/256,u=o+45*i(),f=Math.sin(3*l+Math.cos(5*a))*Math.sin(7*a+2*Math.sin(l)),p=4*(s*256+c);e[p]=128+u,e[p+1]=190+u+23*f,e[p+3]=255}}let r=new $t(e,256,256);return r.wrapS=r.wrapT=Ot,r.magFilter=St,r.minFilter=Dt,r.generateMipmaps=!0,r.anisotropy=4,r.needsUpdate=!0,r}var au=`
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
`;function cu(n,e=""){return n.replace("#include <lights_fragment_begin>",ot.lights_fragment_begin.replace("#if ( NUM_DIR_LIGHTS > 0 )",`vec3 lampGlare = reflectedLight.directSpecular, lampWash = reflectedLight.directDiffuse;
#if ( NUM_DIR_LIGHTS > 0 )`).replace("getDirectionalLightInfo( directionalLight, directLight );",`
      getDirectionalLightInfo( directionalLight, directLight );
      directLight.color *= windowSun( vPlace, inverseTransformDirection( directLight.direction, viewMatrix ) );`).replace("#if ( NUM_RECT_AREA_LIGHTS > 0 )",e+`
#if ( NUM_RECT_AREA_LIGHTS > 0 )`))}function lM(n){let e=cM(),t=new rt({vertexColors:!0,metalness:1,roughness:1,roughnessMap:e,bumpMap:e,bumpScale:.3});return t.onBeforeCompile=i=>{Object.assign(i.uniforms,n),i.vertexShader=i.vertexShader.replace("void main() {",`
        attribute vec4 finish;
        varying vec4 vFinish;
        varying vec3 vPlace;
        void main() {
          vFinish = finish;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vPlace = (modelMatrix * vec4(transformed, 1.)).xyz;`),i.fragmentShader=cu(i.fragmentShader.replace("void main() {",`
        uniform float service, siren, homing, daylight;
        uniform vec3 skylight, bounce;
        varying vec4 vFinish;
        varying vec3 vPlace;
        ${au}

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
        reflectedLight.directDiffuse = lampWash + (reflectedLight.directDiffuse - lampWash) * daylight;`).replace("windowSun( vPlace","hallSun( vPlace")},t}function Rd({half:n,spring:e,radius:t,turn:i,apex:r},s=12,o=12,a=3){let c=n-t,l=Math.cos(i),u=Math.sin(i),f=c+t*l,p=e+t*u,h=-f,g=r-p,x=-(h*h+g*g)/(2*(h*l+g*u)),m=f-x*l,d=p-x*u,_=Math.atan2(r-d,-m),y=[];for(let v=0;v<=s;v++){let b=_+(i-_)*v/s;y.push({x:m+x*Math.cos(b),y:d+x*Math.sin(b),nx:Math.cos(b),ny:Math.sin(b)})}y[0].x=0;for(let v=1;v<=o;v++){let b=i*(1-v/o);y.push({x:c+t*Math.cos(b),y:e+t*Math.sin(b),nx:Math.cos(b),ny:Math.sin(b)})}for(let v=1;v<=a;v++)y.push({x:n,y:e*(1-v/a),nx:1,ny:0});return y}var Ad=(n,e)=>Rd({half:n,spring:e-.86*n,radius:.62*n,turn:1.01,apex:e},4,5,1);function ou(){let n=[],e=[],t=[],i=[],r=[],s=[];function o(m,d,_,y,v,b,M,A=1,S=1){n.push(d,_,y),e.push(v,b,M);let w=Math.abs(v),E=Math.abs(b),T=Math.abs(M);return w>=E&&w>=T?t.push(y,_):E>=T?t.push(d,y):t.push(d,_),i.push(m.r,m.g,m.b,A),r.push(m.metal,m.rough,m.service*S,m.siren),n.length/3-1}function a(m,d,_,y,v,b,M=1,A=1){let S=y[0]-d[0],w=y[1]-d[1],E=y[2]-d[2],T=v[0]-_[0],R=v[1]-_[1],C=v[2]-_[2],P=w*C-E*R,U=E*T-S*C,O=S*R-w*T,G=Math.hypot(P,U,O);if(G<1e-9)return;let D=P*b[0]+U*b[1]+O*b[2]<0,z=(D?-1:1)/G;P*=z,U*=z,O*=z;let F=(V,W)=>typeof V=="number"?V:V[W],L=o(m,...d,P,U,O,F(M,0),F(A,0));o(m,..._,P,U,O,F(M,1),F(A,1)),o(m,...y,P,U,O,F(M,2),F(A,2)),o(m,...v,P,U,O,F(M,3),F(A,3)),D?s.push(L,L+2,L+1,L,L+3,L+2):s.push(L,L+1,L+2,L,L+2,L+3)}function c(m,d,_,y=1,v=y,b=1,M=1){let A=n.length/3,S=null;d.forEach((w,E)=>{let T=_[E];if(o(m,...w,y,b),o(m,...T,v,M),!E)return;let R=d[E-1],C=_[E-1];if(S===null){let U=T[0]-R[0],O=T[1]-R[1],G=T[2]-R[2],D=C[0]-w[0],z=C[1]-w[1],F=C[2]-w[2],L=(O*F-G*z)*w[3]+(G*D-U*F)*w[4]+(U*z-O*D)*w[5];Math.abs(L)>1e-12&&(S=L<0)}let P=A+2*E;S?s.push(P-2,P+1,P,P-2,P-1,P+1):s.push(P-2,P,P+1,P-2,P+1,P-1)})}function l(m,d,_,y,v,b,M,A="",S=1){let w={r:[[_,y,b],[_,v,b],[_,v,M],[_,y,M],[1,0,0]],l:[[d,y,b],[d,y,M],[d,v,M],[d,v,b],[-1,0,0]],t:[[d,v,b],[d,v,M],[_,v,M],[_,v,b],[0,1,0]],b:[[d,y,b],[_,y,b],[_,y,M],[d,y,M],[0,-1,0]],f:[[d,y,M],[_,y,M],[_,v,M],[d,v,M],[0,0,1]],k:[[d,y,b],[d,v,b],[_,v,b],[_,y,b],[0,0,-1]]};for(let E in w)A.includes(E)||a(m,...w[E],S)}function u(m,d,_,y,v=8,b=!1){let M=[_[0]-d[0],_[1]-d[1],_[2]-d[2]],A=Math.hypot(...M);M.forEach((P,U)=>{M[U]=P/A});let S=Math.abs(M[1])>.9?[1,0,0]:[0,1,0],w=[M[1]*S[2]-M[2]*S[1],M[2]*S[0]-M[0]*S[2],M[0]*S[1]-M[1]*S[0]],E=1/Math.hypot(...w);w.forEach((P,U)=>{w[U]=P*E});let T=[M[1]*w[2]-M[2]*w[1],M[2]*w[0]-M[0]*w[2],M[0]*w[1]-M[1]*w[0]],R=[],C=[];for(let P=0;P<=v;P++){let U=Math.cos(P*2*Math.PI/v),O=Math.sin(P*2*Math.PI/v),G=[0,1,2].map(D=>U*w[D]+O*T[D]);R.push([d[0]+y*G[0],d[1]+y*G[1],d[2]+y*G[2],...G]),C.push([_[0]+y*G[0],_[1]+y*G[1],_[2]+y*G[2],...G])}if(c(m,R,C),b)for(let[P,U]of[[R,-1],[C,1]])for(let O=1;O<v-1;O+=2){let G=M.map(D=>D*U);a(m,P[0].slice(0,3),P[O].slice(0,3),P[O+1].slice(0,3),P[Math.min(O+2,v)].slice(0,3),G)}}function f(m,d,_,y){for(let v=1;v<m.length;v++){let b=m[v-1],M=m[v];if(!M.m)continue;let A=M.x-b.x,S=M.r-b.r,w=Math.hypot(A,S),E=[],T=[];for(let R=0;R<=y;R++){let C=Math.cos(R*2*Math.PI/y),P=Math.sin(R*2*Math.PI/y),U=[S/w,-A/w*P,-A/w*C];E.push([b.x,d+b.r*P,_+(b.z??0)+b.r*C,...U]),T.push([M.x,d+M.r*P,_+(M.z??0)+M.r*C,...U])}c(M.m,E,T,b.shade??1,M.shade??1,M.lit?.[0]??1,M.lit?.[1]??1)}}function p(m,d,_,{faces:y=[-1,1],scale:v=null}={}){for(let b of y){let[M,A]=_[0];for(let[S,w,E,T=1]of _.slice(1)){let R=S-M,C=w-A,P=Math.hypot(R,C),U=[],O=[];m.forEach((G,D)=>{let[z,F]=v?v(G,D):[1,1],L=G.x?G.nx:0,V=G.x?G.ny:1/G.ny,W=[-G.nx*C/P,-G.ny*C/P,b*R/P];U.push([G.x+M*z*L,G.y+M*z*V,d+b*A*F,...W]),O.push([G.x+S*z*L,G.y+S*z*V,d+b*w*F,...W])}),E&&c(E,U,O,T),M=S,A=w}}}function h(m,d,_,y,v,b){let M=d.length,A=C=>{let P=d[(C+M)%M],U=d[(C+1)%M],O=Math.hypot(U[0]-P[0],U[1]-P[1]);return[(P[1]-U[1])/O,(U[0]-P[0])/O]},S=d.map(([C,P,U=0],O)=>{let G=A(!_&&!O?0:O-1),D=A(!_&&O===M-1?O-1:O),z=G[0]+D[0],F=G[1]+D[1],L=Math.hypot(z,F);z/=L,F/=L;let V=v/2/Math.max(.34,z*D[0]+F*D[1]);return[[-1,0],[-.56,1],[.56,1],[1,0]].map(([W,ie])=>y(C+W*V*z,P+W*V*F,ie*(b+U)))}),[w,E]=d[0],T=y(w,E,0),R=y(w,E,1).map((C,P)=>C-T[P]);for(let C=0;C<(_?M:M-1);C++){let P=S[C],U=S[(C+1)%M];for(let O=0;O<3;O++)a(m,P[O],U[O],U[O+1],P[O+1],R)}}function g(m,d,_,y,v,b){for(let{points:M,closed:A,crossings:S}of d){let w=[],E=M.length-(A?0:1);for(let T=0;T<E;T++){let[R,C]=M[T],[P,U]=M[(T+1)%M.length],O=.72*y/Math.hypot(P-R,U-C);w.push([R,C,0]);let G=0;for(let{at:D,over:z}of S){if(Math.floor(D)!==T)continue;let F=D-T,L=z?b:-b;for(let V of[Math.max(F-O,G+.02),Math.min(F+O,.985)])V<=G||(w.push([R+V*(P-R),C+V*(U-C),L]),G=V)}}A||w.push([...M.at(-1),0]),h(m,w,A,_,y,v)}}function x(){let m=new $e,d=n.length/3,_=new Int8Array(4*d);for(let b=0;b<d;b++)for(let M=0;M<3;M++)_[4*b+M]=Math.round(127*e[3*b+M]);let y=new Uint16Array(4*d),v=new Uint8Array(4*d);for(let b=0;b<4*d;b++)y[b]=65535*i[b]+.5,v[b]=255*Math.min(1,r[b])+.5;return m.setIndex(s),m.setAttribute("position",new Pe(n,3)),m.setAttribute("normal",new Je(_,4,!0)),m.setAttribute("uv",new Pe(t,2)),m.setAttribute("color",new Je(y,4,!0)),m.setAttribute("finish",new Je(v,4,!0)),m}return{face:a,strip:c,box:l,rod:u,turned:f,sweep:p,strap:h,weave:g,finish:x}}function qm(n){let e=new dt;e.name="Perch \u2022 observation gallery";let t={service:{value:1},siren:{value:0},homing:{value:0},daylight:{value:.3},skylight:{value:new Ue},bounce:{value:new Ue}},i=lM(t),r=(B,q,$,ee=0,J=0)=>{let{r:ae,g:se,b:ce}=new Ue(B);return{r:ae,g:se,b:ce,metal:q,rough:$,service:ee/8,siren:J}},s=r(329999,.3,.74),o=r(1713202,.5,.5),a=r(923169,.42,.58),c=r(3556954,.7,.4),l=r(666211,.3,.36),u=r(14721098,.94,.28),f=r(9328176,.85,.4),p=r(16754243,.2,.4,.5),h=r(16752955,.1,.4,4.6),g=r(8117478,.1,.4,1.1),x=r(2821385,.2,.3,0,1),m=(B,q=16752955)=>r(q,.1,.5,B),d={half:7.42,spring:3.6,radius:1.6,turn:1.45,apex:5.57},_=Rd(d,14,12,2),v=Rd({half:7.74,spring:2.3,radius:2.9,turn:1.309,apex:6.05},14,14,5),b=B=>{let q=1;for(;q<v.length-1&&v[q].x<B;)q++;let $=v[q-1],ee=v[q];return $.y+(ee.y-$.y)*(B-$.x)/(ee.x-$.x)+.22},M={rise:.66,run:.92,width:Math.hypot(.66,.92)};function A(B,q,$){let ee=q/M.width,J=-$*M.run/M.width;return[B.x+(M.rise*ee+J)*B.nx,B.y+(M.rise*ee+J)*B.ny,-7.42+M.run*ee+$*M.rise/M.width]}let S=ou(),w=ou(),E=ou(),T=ou();function R(){let B=r(16754243,.2,.4,.3);w.sweep(_,-7.7,[[.02,0],[.02,.046,s],[.008,.058,f],[.008,.084,B],[-.006,.1,u],[-.004,.15,a],[.012,.18,f],[0,.2,u],[0,.225,u],[.02,.245,f],[.02,.28,s],[.075,.28,s],[.088,.292,u],[.104,.292,u],[.115,.28,f],[.62,.28,a]]);let q=_.filter(J=>J.y>3.6);for(let[J,ae,se,ce,ge]of[[0,.05,f,0,.035],[.05,.085,u,.035,.035],[.085,.12,f,.035,0],[.12,.2,s,0,0],[.2,.214,u,.006,.006],[.214,.93,a,0,0],[.93,.944,u,.006,.006],[.944,1.02,s,0,0],[1.02,1.06,f,0,.04],[1.06,1.1,u,.04,.04],[1.1,1.132,f,.04,0]]){let Me=(N,I)=>q.map(X=>{let Q=(ge-ce)/(ae-J),ue=M.rise/M.width,Z=M.run/M.width,me=1/Math.hypot(1,Q),fe=-Q*me;return[...A(X,N,I),X.nx*(fe*ue-me*Z),X.ny*(fe*ue-me*Z),fe*Z+me*ue]});w.strip(se,Me(J,ce),Me(ae,ge))}let $=[],ee=[];for(let J of q){let[ae,se]=A(J,M.width,0);$.push([ae,se,-6.47,0,0,-1]),ee.push([ae,Math.min(se,ae<5.85?b(ae):5.2),-6.47,0,0,-1])}w.strip(s,$,ee);for(let J of[4.35,5.5]){let ae=q.findIndex(ge=>ge.x>J),se=q[ae],ce=(ge,Me,N)=>A({x:se.x+ge*se.ny,y:se.y-ge*se.nx,nx:se.nx,ny:se.ny},Me,N);w.strap(f,[[-.27,.566],[.27,.566]],!1,ce,.15,.03),w.strap(h,[[-.21,.566],[.21,.566]],!1,ce,.045,.042)}}function C(){let{half:ee,spring:J,radius:ae,turn:se,apex:ce}=d,ge=ee-ae+ae*Math.cos(se),Me=J+ae*Math.sin(se),N=-(ge*ge+(ce-Me)**2)/(2*((ce-Me)*Math.sin(se)-ge*Math.cos(se))),I=ge-N*Math.cos(se),X=Me-N*Math.sin(se),Q=(ne,te,de)=>{let ve=(Math.abs(ne)-I)/N,Re=Math.sqrt(1-ve*ve);return A({x:ne,y:X+N*Re,nx:Math.sign(ne)*ve,ny:Re},te+.566,de)},ue=[0,-.81,.58],Z=ne=>Math.abs(ne)<2.94?.5:.5*(3.48-Math.abs(ne))/(3.48-2.94),me=[-3.48,-2.94,-2.2,-1.47,-.73,0,.73,1.47,2.2,2.94,3.48];for(let ne=1;ne<me.length;ne++){let te=me[ne-1],de=me[ne];S.face(l,Q(te,-Z(te),.012),Q(de,-Z(de),.012),Q(de,Z(de),.012),Q(te,Z(te),.012),ue)}let fe=(ne,te,de)=>Q(ne,te,de+.012),re=[[-2.94,-.5],[0,-.5],[2.94,-.5],[3.48,0],[2.94,.5],[0,.5],[-2.94,.5],[-3.48,0]];S.strap(u,re,!0,fe,.05,.062),S.strap(f,re.map(([ne,te])=>[ne*.985,te*.885]),!0,fe,.016,.022),S.weave(u,wc(Xm(7,.84,1.12)),(ne,te,de)=>fe(ne,1.05*te,de),.042,.036,.016);for(let ne of[-1,1])S.strap(f,[[ne*2.955,-.445],[ne*2.955,.445]],!1,fe,.03,.058);for(let ne=-3;ne<=3;ne++){let te=Ci(8,ne?.062:.078,ne*.84,0,Math.PI/8);S.strap(ne?f:u,te,!0,fe,.022,.03),S.face(ne?p:g,...[1,3,5,7].map(de=>fe(...te[de],.012)),ue)}for(let ne of[-1,1])S.strap(u,Ci(4,.1,ne*3.16,0),!0,fe,.024,.03)}function P(){S.box(a,-7.5,7.5,0,.284,-8.1,-7.57,"bk"),S.box(c,-7.5,7.5,.262,.312,-8.12,-7.545,"k"),S.box(u,-7.5,7.5,.292,.311,-7.545,-7.522,"k");for(let B=-6;B<=6;B++){let q=B*1.18;S.box(o,q-.55,q+.55,.055,.235,-7.57,-7.525,"kb"),S.box(f,q-.16,q+.16,.1,.18,-7.525,-7.5,"k"),S.box(h,q-.132,q+.132,.122,.158,-7.5,-7.485,"k")}for(let[B,q,$,ee]of[[.99,.038,u,20],[.923,.016,f,8],[.48,.017,c,8]])S.rod($,[-7.78,B,-7.35],[7.78,B,-7.35],q,ee);for(let B=-5;B<=5;B++){let q=B*1.516;S.rod(o,[q,0,-7.35],[q,.982,-7.35],.032,8);for(let[$,ee,J,ae]of[[0,.035,.11,a],[.035,.1,.066,c],[.14,.026,.07,u],[.87,.1,.046,f]])S.rod(ae,[q,$,-7.35],[q,$+ee,-7.35],J,10,$<.87);S.rod(f,[q-.058,.99,-7.35],[q+.058,.99,-7.35],.048,14);for(let $ of[-1,1])S.rod(u,[q+$*.046,.99,-7.35],[q+$*.067,.99,-7.35],.052,16,!0)}}function U(B,q,$){let ee=({y:J,x:ae})=>{let se=Math.exp(-(((J-4.3)/1.25)**2)),ce=Math.max(0,1-J/.9);return[.86+.75*se*(ae>4?1:0)+.1*ce,1+.28*ce*ce-.2*Math.max(0,1-ae/7)]};if(B.sweep(v,q,[[.055,0],[.055,.042,s,.5],[.012,.056,f],[0,.07,u],[0,.088,u],[.012,.1,f],[.012,.2,o],[.045,.252,c],[.05,.262,u],[.07,.262,u],[.08,.25,s,.5],[.1,.25,s,.5],[.108,.268,f],[.36,.268,o],[.372,.25,s,.5],[.392,.25,u],[.402,.232,s,.5],[.72,.2,a,.7]],{scale:ee}),B.box(f,7.735,7.8,.92,2.2,q-.058,q+.058,"r"),B.box(h,7.726,7.74,1,2.12,q-.017,q+.017,"r"),B.box(c,7.7,8.05,0,.13,q-.4,q+.4,"br"),B.box(u,7.712,8.05,.13,.152,q-.385,q+.385,"br"),!!$)for(let J=1;J<v.length;J++){let ae=v[J-1],se=v[J],ce=Math.hypot(se.x-ae.x,se.y-ae.y),ge=Math.max(1,Math.round(ce/.42));for(let Me=0;Me<ge;Me++){let N=(Me+.16)/ge,I=(Me+.84)/ge;if(ae.y+(se.y-ae.y)*N<.3)continue;let[X,Q]=ee(ae),[ue,Z]=ee(se);for(let me of[-1,1]){let fe=(ne,te)=>{let de=X+(ue-X)*ne,ve=Q+(Z-Q)*ne,Re=ae.nx+(se.nx-ae.nx)*ne,Ae=ae.ny+(se.ny-ae.ny)*ne;return[ae.x+(se.x-ae.x)*ne+te*de*Re,ae.y+(se.y-ae.y)*ne+te*de*Ae,q+me*(.268*ve+.006)]},re=.1/ce;B.face(x,fe(N,.17),fe(I,.17),fe(I+re,.235),fe(N+re,.235),[0,0,me])}}}}let O=[[0,0],[.02,.3],[.09,.58],[.24,.82],[.5,1]];function G(B,q,$,ee){let J=($-q)/ee,ae=.28,se=.27,ce=m(2.6,3021586);for(let ge=0;ge<3;ge++){let Me=7.98-ge*se,N=Me-se,I=3.2+ge*ae,X=I+ae,Q=Z=>Me-se*(1-Math.sqrt(Math.max(0,1-Z*Z))),ue=ge%2?ee+1:ee;for(let Z=0;Z<ue;Z++){let me=q+(Z-ge%2/2)*J;for(let fe of[0,1]){let re=ne=>Math.min($,Math.max(q,me+(fe?1-ne:ne)*J));if(!(Math.abs(re(0)-re(.5))<1e-6)){for(let ne=1;ne<O.length;ne++){let[te,de]=O[ne-1],[ve,Re]=O[ne],Ae=I+de*ae*.93,Ne=I+Re*ae*.93;B.face(ce,[N,Ae,re(te)],[N,Ne,re(ve)],[Q(Re),Ne,re(.5)],[Q(de),Ae,re(.5)],[-1,.2,0],[1,1,.5,.5],[.06,.06,(1-Re)**2,(1-de)**2]),B.face(o,[N,Ae,re(te)],[N,Ne,re(ve)],[N,X,re(ve)],[N,X,re(te)],[-1,0,0],[.7,.7,1,1]);let j=we=>we-.055*(1-we);te&&B.face(f,[N-.004,Ae,re(te)],[N-.004,Ne,re(ve)],[N-.004,Ne+.016,re(j(ve))],[N-.004,Ae+.008,re(j(te))],[-1,0,0])}B.face(ce,[N,I,re(0)],[Me,I,re(.5)],[Me,I,re(0)],[Me,I,re(0)],[0,-1,0],.8,[.1,.5,.3,.3]),!fe&&re(0)>q&&B.box(u,N-.012,N+.016,I-.02,I+.03,re(0)-.012,re(0)+.012,"r")}}}}}function D(B,q,$,ee,J){G(B,q,$,ee),B.box(o,7.1,8.42,4.04,4.16,q,$,"r"),B.box(u,7.088,7.1,4.16-.034,4.16-.012,q,$,"r"),B.box(f,7.088,7.1,4.052,4.064,q,$,"r");let se=Math.max(2,Math.round(($-q)/.82));for(let I=0;I<=se;I++){let X=q+.05+($-q-.1)*I/se;B.rod(c,[7.16,4.16,X],[7.16,4.16+.92,X],.015,6),B.box(f,7.125,7.195,4.16,4.16+.04,X-.035,X+.035,"b"),I&&I%2&&B.box(h,7.078,7.09,4.082,4.108,X-.12,X+.12,"r")}for(let[I,X,Q]of[[.92,.024,u],[.62,.011,f],[.32,.011,f]])B.rod(Q,[7.16,4.16+I,q+.03],[7.16,4.16+I,$-.03],X,6);B.face(a,[8.34,4.16,q],[8.34,4.16,$],[8.34,6.4,$],[8.34,6.4,q],[-1,0,0]);let ce=Math.max(2,Math.round(($-q)/.8));for(let I=1;I<ce;I++){let X=q+($-q)*I/ce;Math.abs(X-J)>.55&&B.box(o,8.28,8.34,4.16,6.2,X-.03,X+.03,"rb")}let ge=Ad(.36,1.72),Me=m(1),N=I=>.06+.78*(I/1.72)**2;for(let I of[-1,1])for(let X=1;X<ge.length;X++){let Q=ge[X-1],ue=ge[X],Z=(me,fe,re)=>[fe,4.16+me.y+re*(me.x?me.ny:1),J+I*(me.x+(me.x?re*me.nx:0))];for(let[me,fe]of X===ge.length-1?[[0,.33],[.33,.66],[.66,1]]:[[0,1]]){let re={...Q,y:ue.y+(Q.y-ue.y)*fe},ne={...ue,y:ue.y+(Q.y-ue.y)*me};B.face(Me,Z(re,8.33,0),Z(ne,8.33,0),[8.33,4.16+ne.y,J],[8.33,4.16+re.y,J],[-1,0,0],.5,[N(re.y),N(ne.y),N(ne.y)*1.25,N(re.y)*1.25])}B.face(f,Z(Q,8.3,0),Z(ue,8.3,0),Z(ue,8.3,.06),Z(Q,8.3,.06),[-1,0,0])}for(let I of[J-.18,J,J+.18])B.box(a,8.29,8.33,4.16,4.16+1.66,I-.01,I+.01,"rb");B.box(a,8.29,8.33,4.16+.82,4.16+.85,J-.36,J+.36,"r"),B.face(s,[5.95,5.36,q],[5.95,5.36,$],[8.42,6.34,$],[8.42,6.34,q],[0,-1,0],.35)}function z(){w.box(s,7.99,8.42,3.2,6.4,-3.99,-3.45,"rl"),w.face(s,[8.42,3.2,-7.42],[8.42,3.2,-3.4],[8.42,6.42,-3.4],[8.42,6.42,-7.42],[-1,0,0],.5),w.face(a,[7.47,3.2,-7.36],[8.42,3.2,-7.36],[8.42,6.42,-7.36],[7.47,6.42,-7.36],[0,0,1],.7),w.face(s,[0,6.42,-7.4],[8.42,6.42,-7.4],[8.42,6.42,-3.4],[0,6.42,-3.4],[0,-1,0],.5),E.face(s,[0,6.42,-3.5],[8.42,6.42,-3.5],[8.42,6.42,3.84],[0,6.42,3.84],[0,-1,0],.5),E.face(s,[8.42,0,-3.99],[8.42,0,3.84],[8.42,6.42,3.84],[8.42,6.42,-3.99],[-1,0,0],.5),E.face(s,[7.98,3.2,1.45],[8.42,3.2,1.45],[8.42,3.2,3.84],[7.98,3.2,3.84],[0,-1,0],.5);for(let $ of[1.46,1.98])E.box(a,7.95,8.42,0,6.4,$-.012,$+.012,"rtb");let B=[],q=[];for(let $ of _){let[ee,J]=A($,M.width,0);B.push([ee,J,-6.52,0,0,1]),q.push([ee+(8.42-ee)*$.nx,J+(6.42-J)*$.ny,-6.52,0,0,1])}w.strip(s,B.slice(0,26),q.slice(0,26),.5)}function F(B,q,$,ee,J){for(let[ce,ge]of ee)for(let Me=0;Me<J;Me++){let N=q+($-q)*Me/J,I=q+($-q)*(Me+1)/J,X=(Z,me,fe=0)=>[Z,b(Z)+fe,me],Q=(Z,me)=>[X(ce+Z,N+Z,me),X(ge-Z,N+Z,me),X(ge-Z,I-Z,me),X(ce+Z,I-Z,me)],ue=[[Q(0,0),Q(.1,0),o,1],[Q(.1,0),Q(.114,.004),u,.8],[Q(.114,.004),Q(.15,.06),a,.8],[Q(.15,.06),Q(.24,.06),o,.7],[Q(.24,.06),Q(.27,.11),a,.5]];for(let[Z,me,fe,re]of ue)for(let ne=0;ne<4;ne++)B.face(fe,Z[ne],Z[(ne+1)%4],me[(ne+1)%4],me[ne],[0,-1,0],re);B.face(a,...Q(.27,.11),[0,-1,0],.8)}let ae=b(5.85);B.box(o,5.74,5.98,ae-.2,ae+.12,q,$,"tfk"),B.box(u,5.728,5.74,ae-.17,ae-.15,q,$,"rfk"),B.box(f,5.76,5.96,ae-.214,ae-.2,q,$,"tfk");let se=Math.round(($-q)/.95);for(let ce=0;ce<se;ce++){let ge=q+($-q)*(ce+.5)/se;B.box(h,5.835,5.885,ae-.222,ae-.213,ge-.11,ge+.11,"t")}}function L(B,q,$,ee,J,ae,se=a){let ce=new vt([[$,0],[ee,0],[ee,J],[$,J]].map(I=>new Ee(...I)));for(let I of ae)ce.holes.push(new Fn(I.map(X=>new Ee(...X))));let ge=new zi(ce),Me=ge.attributes.position,N=ge.index;for(let I=0;I<N.count;I+=3){let[X,Q,ue]=[0,1,2].map(Z=>{let me=N.getX(I+Z);return[q,Me.getY(me),Me.getX(me)]});B.face(se,X,Q,ue,ue,[-1,0,0])}ge.dispose()}function V(B,q,$,ee,J=.12){let ae=Ad($,ee-J),se=ae.map(I=>[q+I.x,J+I.y]).concat(ae.slice(1).reverse().map(I=>[q-I.x,J+I.y]));for(let I of[-1,1])for(let X=1;X<ae.length;X++){let Q=ae[X-1],ue=ae[X],Z=(me,fe,re=0)=>[fe,J+me.y+re*(me.x?me.ny:1),q+I*(me.x+(me.x?re*me.nx:0))];B.face(o,Z(Q,7.98),Z(ue,7.98),Z(ue,8.32),Z(Q,8.32),[-1,-W(Q),-I*W(Q)],[1,1,.4,.4]),B.face(u,Z(Q,7.972),Z(ue,7.972),Z(ue,7.972,.022),Z(Q,7.972,.022),[-1,0,0]),B.face(f,Z(Q,7.975,.05),Z(ue,7.975,.05),Z(ue,7.975,.062),Z(Q,7.975,.062),[-1,0,0])}let ce=[0,.12,.3,.6,1.05,1.7,ee-J],ge=m(4.6,2758411),Me=I=>1.5*Math.exp(-2.1*I);for(let I=1;I<ce.length;I++)for(let X of[-1,1]){let Q=ce[I-1],ue=ce[I];B.face(ge,[8.32,J+Q,q],[8.32,J+Q,q+X*$],[8.32,J+ue,q+X*$],[8.32,J+ue,q],[-1,0,0],[.7,.3,.3,.7],[Me(Q),.35*Me(Q),.35*Me(ue),Me(ue)])}B.box(u,8.306,8.32,J+.3,1.84,q-.008,q+.008,"r");let N=(I,X,Q)=>[8.318-Q,2.02+X,q+I];B.strap(u,Ci(8,.13,0,0,Math.PI/8),!0,N,.018,.02);for(let I of[0,Math.PI/4])B.strap(f,Ci(4,.118,0,0,I),!0,N,.014,.014+.004*I);return B.box(f,7.965,8.3,J,J+.045,q-$,q+$,"rb"),B.box(h,7.95,7.972,J+.155,J+.195,q-$*.74,q+$*.74,"r"),B.box(a,7.955,8.02,J+.045,J+.14,q-$,q+$,"rb"),se}let W=B=>B.ny>.02?B.ny:.02;function ie(){let ee=Array.from({length:48},(N,I)=>{let X=I*Math.PI/24;return[-5.73+1.52*Math.cos(X),1.52+1.515*Math.sin(X)]});L(w,7.98,-7.44,-3.98,3.2,[ee]),w.turned([{x:7.98,r:1.7},{x:7.95,r:1.69,m:f},{x:7.95,r:1.665,m:u},{x:7.965,r:1.655,m:s,shade:.5},{x:7.965,r:1.635,m:s,shade:.5},{x:7.87,r:1.625,m:f},{x:7.845,r:1.6,m:u},{x:7.845,r:1.575,m:u},{x:7.862,r:1.56,m:s,shade:.5},{x:7.862,r:1.47,m:l},{x:7.845,r:1.455,m:u},{x:7.85,r:1.43,m:u},{x:7.9,r:1.415,m:f},{x:7.965,r:1.415,m:s,shade:.4},{x:7.965,r:1.32,m:s,shade:.3}],1.52,-5.73,56);for(let N=0;N<16;N++){let I=(N+.5)*Math.PI/8,X=1.52+1.515*Math.sin(I),Q=-5.73+1.515*Math.cos(I);X<.03||w.rod(u,[7.862,X,Q],[7.846,X,Q],.021,6,!0)}let J=12,ae=7,se=4,ce=m(1.1,8014370);for(let N=0;N<J;N++){let I=(Z,me)=>{let fe=(N+Z*1.02)*2*Math.PI/J+.95*me,re=1.41-.27*me**.8-.075*Z;return[7.95+1.15*me,1.52+re*Math.sin(fe),-5.73+re*Math.cos(fe),fe]},X=(Z,me)=>{let fe=I(Z,me),re=I(Z+.02,me),ne=I(Z,me+.02),te=[re[0]-fe[0],re[1]-fe[1],re[2]-fe[2]],de=[ne[0]-fe[0],ne[1]-fe[1],ne[2]-fe[2]],ve=[te[1]*de[2]-te[2]*de[1],te[2]*de[0]-te[0]*de[2],te[0]*de[1]-te[1]*de[0]],Ae=(ve[1]*Math.sin(fe[3])+ve[2]*Math.cos(fe[3])>0?-1:1)/Math.hypot(...ve);return[fe[0],fe[1],fe[2],ve[0]*Ae,ve[1]*Ae,ve[2]*Ae]};for(let Z=0;Z<se;Z++){let me=Z/se,fe=(Z+1)/se,re=[],ne=[];for(let te=0;te<=ae;te++)re.push(X(me,te/ae)),ne.push(X(fe,te/ae));w.strip(Z===se-1?u:f,re,ne,.45+.5*me,.45+.5*fe)}let Q=[],ue=[];for(let Z=0;Z<=ae;Z++){let me=Z/ae,fe=I(1,me),re=fe[3],ne=[0,Math.cos(re),-Math.sin(re)];Q.push([fe[0],fe[1],fe[2],...ne]);let te=1.41-.27*me**.8+.004;ue.push([fe[0],1.52+te*Math.sin(re),-5.73+te*Math.cos(re),...ne])}w.strip(ce,Q,ue,.9)}let ge=N=>-.82*nt.smoothstep(N,8.6,14.6),Me=[{x:9.1,r:1.14,z:ge(9.1)}];for(let N=0;N<7;N++){let I=9.28+N*.86,X=.92**N,Q=.8**N,ue=(Z,me,fe,re=1)=>Me.push({x:I+Z,r:me,m:fe,z:ge(I+Z),shade:re});ue(0,1.15,a,.5*X),ue(.02,1.04,f,X),ue(.03,1.02,u,X),ue(.16,1.02,f,.7*X),ue(.18,1.06,s,.4),ue(.185,1.1,m(3.2*Q),1),ue(.2,1.15,s,.5),Me.push({x:I+.56,r:1.15,m:m(4.4*Q,3350543),z:ge(I+.56),shade:.4*X,lit:[1,.1]})}Me.push({x:15.3,r:1.1,m:s,z:ge(15.3),shade:.3},{x:15.3,r:.62,m:a,z:ge(15.3),shade:.5},{x:15.3,r:.57,m:p,z:ge(15.3)},{x:15.3,r:.01,m:s,z:ge(15.3),shade:.5}),w.turned(Me,1.52,-5.73,40);for(let N=0;N<8;N++){let I=9+N*.78,X=I+.78,Q=-5.73+ge(I),ue=-5.73+ge(X),Z=.78;w.face(a,[I,Z,Q-.86],[X,Z,ue-.86],[X,Z,ue+.86],[I,Z,Q+.86],[0,1,0],.9-.08*N);for(let me of[-1,1])w.face(m(1.5*.82**N),[I,Z+.004,Q+me*.62],[X,Z+.004,ue+me*.62],[X,Z+.004,ue+me*.65],[I,Z+.004,Q+me*.65],[0,1,0])}w.face(f,[9,.6,-5.73-.86],[9,.78,-5.73-.86],[9,.78,-5.73+.86],[9,.6,-5.73+.86],[-1,0,0])}function oe(){let B=[-2.96,.96].map(q=>V(E,q,.33,2.72));L(E,7.98,-3.46,1.46,3.2,B);for(let q of[-3.42,-2.5,.5,1.42])E.box(o,7.94,7.98,0,3.2,q-.03,q+.03,"rb")}function Y(){E.face(s,[8.4,0,1.98],[8.4,0,3.66],[8.4,3.2,3.66],[8.4,3.2,1.98],[-1,0,0]),E.face(a,[7.98,0,3.66],[8.4,0,3.66],[8.4,3.2,3.66],[7.98,3.2,3.66],[0,0,-1],[1,.4,.4,1]),E.box(o,7.93,8.4,0,.3,1.98,3.66,"rb"),E.box(u,7.922,7.93,.262,.278,1.98,3.66,"r"),[[2.2,.07,c],[2.4,.05,f],[2.55,.05,f],[3.38,.085,c]].forEach(([$,ee,J])=>{E.rod(J,[8.2,.3,$],[8.2,3.2,$],ee,10);for(let ae of[.5,1.5,2.5])E.rod(u,[8.2,ae,$],[8.2,ae+.035,$],ee+.014,10,!0)});for(let $=0;$<13;$++){let ee=.62+$*.17;E.face(a,[8.1,ee,2.72],[8.1,ee,3.2],[8.3,ee+.13,3.2],[8.3,ee+.13,2.72],[-1,1,0],[.9,.9,.15,.15])}for(let $ of[2.7,3.22])E.box(c,8.06,8.32,.5,2.86,$-.02,$+.02,"rb");E.box(f,7.915,7.93,.1,.2,2.5,3.14,"r"),E.box(h,7.905,7.916,.13,.17,2.58,3.06,"r")}function K(){E.box(a,4.5,8.4,0,5.52,3.835,4.165,"bt"),E.box(a,0,8.4,5.5,6.34,3.835,4.165,"tl");let B=[];for(let ce=0;ce<=10;ce++){let ge=Math.PI/2*(1-ce/10);B.push({x:3.94+.584*Math.cos(ge),y:4.94+.584*Math.sin(ge),nx:Math.cos(ge),ny:Math.sin(ge)})}for(let ce=1;ce<=B.length-1;ce++){let ge=B[ce-1],Me=B[ce];for(let N of[-1,1])E.face(a,[ge.x,ge.y,4+N*.165],[Me.x,Me.y,4+N*.165],[4.6,5.6,4+N*.165],[4.6,5.6,4+N*.165],[0,0,N])}let q=[{x:0,y:5.524,nx:0,ny:1},...B,{x:4.524,y:0,nx:1,ny:0}];E.sweep(q,4,[[.03,0],[.03,.05,s],[.01,.066,f],[.01,.08,p],[0,.096,u],[.004,.18,o],[.03,.232,c],[.034,.244,u],[.052,.244,u],[.066,.23,s],[.09,.23,s],[.1,.246,f],[.27,.246,o],[.29,.22,u],[.3,.16,s]]);let $=3.72,ee=Ad(1.02,4.25),J=6.42;E.face(o,[4.8,0,3.835],[4.8,5.5,3.835],[8,5.5,3.835],[8,0,3.835],[0,0,-1],.8);for(let ce of[-1,1])for(let ge=1;ge<ee.length;ge++){let Me=ee[ge-1],N=ee[ge],I=(X,Q,ue)=>[J+ce*(X.x+(X.x?Q*X.nx:0)),.16+X.y+Q*(X.x?X.ny:1),ue];E.face(a,I(Me,0,3.83),I(N,0,3.83),I(N,.09,$),I(Me,.09,$),[0,0,-1],[.5,.5,1,1]),E.face(u,I(Me,.09,$),I(N,.09,$),I(N,.112,$),I(Me,.112,$),[0,0,-1]),E.face(o,I(Me,.112,$),I(N,.112,$),I(N,.22,$+.03),I(Me,.22,$+.03),[0,0,-1]),E.face(a,I(Me,0,3.832),I(N,0,3.832),[J,.16+N.y,3.832],[J,.16+Me.y,3.832],[0,0,-1],[.5,.5,1,1])}let ae=(ce,ge,Me)=>[J+ce,2.55+ge,3.83-Me],se=[[-.62,-1.9],[.62,-1.9],[.62,.62],[0,1.18],[-.62,.62]];E.strap(u,se,!0,ae,.02,.02),E.strap(f,se.map(([ce,ge])=>[ce*.9,ge*.96]),!0,ae,.012,.012),E.weave(u,wc(Ec([{points:Ci(8,.5),reach:3}],1.12)),ae,.03,.026,.01),E.strap(f,Ci(8,.56),!0,ae,.02,.02),E.box(f,J-.045,J+.045,.95,1.85,3.8,3.832,"f"),E.box(h,J-.014,J+.014,1.02,1.78,3.788,3.8,"f"),E.box(o,4.85,8,0,.16,3.66,3.835,"fb"),E.box(u,4.85,8,.16,.176,3.67,3.835,"fb");for(let ce=0;ce<=4;ce++){let ge=ce*.87-.305,Me=ce*.87+.305;E.box(s,Math.max(0,ge-.05),Me+.05,5.93,6.05,3.78,3.835,"f"),E.box(ce?g:h,Math.max(0,ge),Me,5.974,6.008,3.765,3.78,"f")}}function pe(){let J=[0,-1,0],ae=(Z,me,fe)=>[Z,6.24-fe,-1+me],se=(Z,me)=>[Z*Math.cos(me*2*Math.PI/64),Z*Math.sin(me*2*Math.PI/64)],ce=new vt([[-2.3,-2.46],[2.3,-2.46],[2.3,2.46],[-2.3,2.46]].map(Z=>new Ee(...Z)));ce.holes.push(new Fn(Array.from({length:64},(Z,me)=>new Ee(...se(2.24,me)))));let ge=new zi(ce),Me=ge.attributes.position;for(let Z=0;Z<ge.index.count;Z+=3){let[me,fe,re]=[0,1,2].map(ne=>{let te=ge.index.getX(Z+ne);return[Me.getX(te),6.05,-1+Me.getY(te)]});T.face(a,me,fe,re,re,J)}ge.dispose();let N=Z=>{for(let me=1;me<Z.length;me++){let[fe,re]=Z[me-1],[ne,te,de,ve]=Z[me],Re=ne-fe,Ae=te-re,Ne=Math.hypot(Re,Ae),j=[],we=[];for(let Ce=0;Ce<=64;Ce++){let[Be,Te]=se(1,Ce),Se=[Be*Ae/-Ne,Re/Ne,Te*Ae/-Ne];j.push([fe*Be,re,-1+fe*Te,...Se]),we.push([ne*Be,te,-1+ne*Te,...Se])}T.strip(de,j,we,ve??1)}};N([[2.3,6.05],[2.29,5.98,f],[2.25,5.96,u],[2.21,5.98,u],[2.19,6.03,s,.5],[2.17,6.03,p],[2.15,6,u],[2.12,6,u],[2.1,6.05,f],[2.1,6.24,a,.6],[1.2,6.24,l,.6],[.5,6.24,l,1]]);let I=Ci(16,2.09/Math.cos(Math.PI/16));T.weave(u,wc(Ec([{points:I,reach:5}],1.1)),ae,.062,.06,.024);let X=Ci(16,1,0,0,Math.PI/16);T.weave(f,wc(Ec([{points:X,reach:4}],1)),ae,.036,.04,.014);let Q=m(.24);for(let Z=0;Z<16;Z++){let me=Z*Math.PI/8,fe=1.8*Math.cos(me),re=1.8*Math.sin(me),ne=Ci(8,.074,fe,re,me);T.strap(f,ne,!0,ae,.02,.034),T.face(Q,...[1,3,5,7].map(te=>ae(...ne[te],.012)),J)}N([[.52,6.24],[.5,6.24-.07,f],[.46,6.24-.1,u],[.43,6.24-.09,u],[.4,6.24-.02,s,.5],[.33,6.24-.02,s,.5],[.31,6.24-.16,f],[.27,6.24-.19,u],[.24,6.24-.18,u]]);let ue=[];for(let Z of[.24,.13,.001])ue.push(Array.from({length:25},(me,fe)=>{let re=fe*Math.PI/12;return[Z*Math.cos(re),6.24-.18+.05*(Z/.24)**2,-1+Z*Math.sin(re),0,-1,0]}));T.strip(m(3),ue[0],ue[1],1,1,.2,.6),T.strip(m(3),ue[1],ue[2],1,1,.6,1)}z(),R(),C(),P(),ie(),D(w,-7.3,-3.99,10,-5.45),F(w,-6.45,-3.99,[[0,1.95],[1.95,3.9],[3.9,5.85]],2),U(w,-3.72,!0),oe(),D(E,-3.45,1.45,15,-1),F(E,-3.45,1.45,[[2.3,4.05],[4.05,5.85]],4),U(E,1.72,!1),D(E,1.99,3.7,5,2.86),F(E,1.99,3.84,[[0,1.95],[1.95,3.9],[3.9,5.85]],1),Y(),K(),pe();for(let[B,q,$]of[["window",S],["bow",w,!0],["stern",E,!0],["rosette",T]]){let ee=q.finish();for(let J of $?[1,-1]:[1]){let ae=new ze(ee,i);ae.name="Gallery \u2022 "+B,ae.scale.x=J,ae.receiveShadow=!0,e.add(ae)}}n.add(e);let be=new Ue(.05,.1,.24),_e=new Ue(.2,.25,.42),Ie=new Ue(1.15,.62,.26),Ge=new Ue(.34,.17,.06);return e.update=(B,{dawn:q,alert:$,homing:ee=0})=>{let J=Math.max(0,2*q-1);t.service.value=1-.86*$-.15*J,t.siren.value=$,t.homing.value=ee,t.daylight.value=.3+.8*J,q<.5?t.skylight.value.lerpColors(be,_e,2*q):t.skylight.value.lerpColors(_e,Ie,J),t.bounce.value.copy(Ge).multiplyScalar(J)},e.update(0,{dawn:.5,alert:0}),e}var Qe=Math.PI,Xt=H,{lerp:Ye,clamp:ni,smoothstep:hn}=nt,hu=40,Cd=null;function hM(){if(Cd)return Cd;let n=512,e=20,t=new Uint8Array(n*n*2),i=83,r=()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296,s=Float32Array.from({length:e*e*2},()=>.12+.76*r());for(let a=0;a<n;a++){let c=58*r(),l=a*2*Qe/n;for(let u=0;u<n;u++){let f=81,p=81,h=u*e/n,g=a*e/n;for(let _=Math.floor(h)-1;_<=Math.floor(h)+1;_++)for(let y=Math.floor(g)-1;y<=Math.floor(g)+1;y++){let v=2*((_+e)%e+e*((y+e)%e)),b=h-_-s[v],M=g-y-s[v+1],A=b*b+M*M;A<f?(p=f,f=A):A<p&&(p=A)}let x=u*2*Qe/n,m=.5+.5*Math.sin(x+1.7*Math.sin(l))*Math.cos(2*l+Math.sin(3*x)),d=2*(a*n+u);t[d]=255-c-26*r(),t[d+1]=255-255*Math.max(0,1-(Math.sqrt(p)-Math.sqrt(f))*15)*(.12+.88*m*m)}}let o=new $t(t,n,n,$r);return o.wrapS=o.wrapT=Ot,o.generateMipmaps=!0,o.minFilter=Dt,o.magFilter=St,o.anisotropy=4,o.needsUpdate=!0,Cd=o,o}function Ym(n){let e=Array.from({length:hu},()=>new ut),t=Array.from({length:hu},()=>new ut),i={};return Object.entries(n).forEach(([r,[s,o,a,c=0,l=0,u=0]],f)=>{let{r:p,g:h,b:g}=new Ue(s);e[f].set(p,h,g,u),t[f].set(o,a,c,l),i[r]=f}),{slot:i,paint:e,trait:t}}var uM=ot.lights_fragment_begin.replace("#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )","#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct ) && !defined( BAY )").replace("getDirectionalLightInfo( directionalLight, directLight );",`getDirectionalLightInfo( directionalLight, directLight );
    #ifdef BAY
      directLight.color *= doorway( directLight.direction );
    #endif`),fM=`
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
`,dM=`
  #include <begin_vertex>
  #ifdef TURNS
    transformed.xy = hub() + turned(transformed.xy - hub());
  #endif
`;function pM(n){n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
    ${fM}
    uniform vec4 paint[${hu}], trait[${hu}];
    varying vec4 vPaint, vTrait;
    varying vec3 vTone, vSpot;
    varying vec2 vGrain;
  `).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
    #ifdef TURNS
      objectNormal.xy = turned(objectNormal.xy);
    #endif
  `).replace("#include <begin_vertex>",dM).replace("#include <fog_vertex>",`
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
  `).replace("#include <lights_fragment_begin>",`${uM}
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
  `)}function Zm(n,e,{bay:t=!1,overlay:i=null,turns:r=0}={}){let s=new rt(i?{transparent:!0,depthWrite:!1}:{});return t&&(s.defines.BAY=""),i&&(s.defines.OVERLAY=""),r&&(s.defines.TURNS=r),s.grain=i||hM(),s.onBeforeCompile=o=>{Object.assign(o.uniforms,e,{paint:{value:n.paint},trait:{value:n.trait},grain:{value:s.grain}}),pM(o)},s}var mM=(()=>{let n=[],e=[];for(let s=0;s<8;s++)n.push([s&1?1:-1,s&2?1:-1,s&4?1:-1]);let t=(s,o)=>n[s].map((a,c)=>a*(c===o?1:.8));function i(...s){let[o,a,c]=s.map(([u,f])=>new Xt(...t(u,f)));a.clone().sub(o).cross(c.clone().sub(o)).dot(o)<0&&s.reverse(),e.push(...s.map(([u,f])=>3*u+f))}function r(s,o,a,c){i(s,o,a),i(o,c,a)}for(let s=0;s<3;s++){let o=1<<(s+1)%3,a=1<<(s+2)%3,c=1<<s;for(let f of[0,c])r([f,s],[f+o,s],[f+a,s],[f+o+a,s]);let l=(s+1)%3,u=(s+2)%3;for(let f of[0,o,a,o+a])r([f,l],[f,u],[f+c,l],[f+c,u])}for(let s=0;s<8;s++)i([s,0],[s,1],[s,2]);return e})(),ht=(n,e,t)=>Array.from({length:t+1},(i,r)=>n+(e-n)*r/t);function Qo(n,e){let t=n.length,i=new Float64Array(t),r=new Float64Array(t);for(let s=1;s<t-1;s++){let o=n[s]-n[s-1],a=n[s+1]-n[s],c=6*((e[s+1]-e[s])/a-(e[s]-e[s-1])/o),l=2*(o+a)-o*r[s-1];r[s]=a/l,i[s]=(c-o*i[s-1])/l}for(let s=t-2;s>0;s--)i[s]-=r[s]*i[s+1];return s=>{let o=0;for(;o<t-2&&s>n[o+1];)o++;let a=n[o+1]-n[o],c=ni((s-n[o])/a,0,1),l=1-c;return l*e[o]+c*e[o+1]+((l**3-l)*i[o]+(c**3-c)*i[o+1])*a*a/6}}function $m(n){let e=[],t={frame:new He,bake:null,axle:0},i=new Xt,r=new Xt;function s(_,y,{at:v=null,spin:b=null,matrix:M=null,shade:A=1,lamp:S=1,fine:w=0}={}){let E=n.slot[_];if(E===void 0)throw new RangeError("Unknown finish "+_);y.index||y.setIndex([...Array(y.attributes.position.count).keys()]);let T=new He;if(b&&T.makeRotationFromEuler(new dn(...b)),M&&T.multiply(M),v&&T.setPosition(...v),T.premultiply(t.frame),y.applyMatrix4(T),T.determinant()<0){let{array:U}=y.index;for(let O=0;O<U.length;O+=3)[U[O],U[O+1]]=[U[O+1],U[O]]}let{position:R,normal:C}=y.attributes,P=new Uint8Array(R.count*4);for(let U=0;U<R.count;U++){let O=typeof A=="number"?A:A[U],G=typeof S=="number"?S:S[U];if(t.bake){let[D,z]=t.bake(i.fromBufferAttribute(R,U),r.fromBufferAttribute(C,U));O*=D,G*=z}P.set([E,255*ni(O,0,1),255*ni(G,0,1),w||t.axle],4*U)}y.setAttribute("tone",new Je(P,4,!0));for(let U of Object.keys(y.attributes))["position","normal","uv","tone"].includes(U)||y.deleteAttribute(U);e.push(y)}function o(_,y,v,b){let M=new $e;return M.setAttribute("position",new Pe(_,3)),M.setAttribute("normal",new Pe(y,3)),M.setAttribute("uv",new Pe(v,2)),M.setIndex(b),M}function a(_,y,v,b,M,A,S,w=.006,E){if(w<.004){let O=new ct(M,A,S),{uv:G,normal:D}=O.attributes;for(let z=0;z<G.count;z++)G.setXY(z,G.getX(z)*(D.getX(z)?S:M)+y,G.getY(z)*(D.getY(z)?S:A)+v+b);s(_,O,{at:[y,v,b],...E});return}let T=[M/2,A/2,S/2],R=Math.min(w,M*.45,A*.45,S*.45),C=[],P=[],U=[];for(let O=0;O<8;O++)for(let G=0;G<3;G++){let D=T.map((z,F)=>(O>>F&1?1:-1)*(F===G?z:z-R));C.push(...D),P.push(...[0,1,2].map(z=>z===G?Math.sign(D[z]):0)),U.push(...G===0?[D[2]+b,D[1]+v]:G===1?[D[0]+y,D[2]+b]:[D[0]+y,D[1]+v])}s(_,o(C,P,U,[...mM]),{at:[y,v,b],...E})}function c(_,y,v,{at:b=[0,0,0],axis:M=null,arc:A=2*Qe,...S}={}){let w=[],E=[],T=[],R=[],C=y.slice(1).map(([O,G],D)=>{let z=O-y[D][0],F=G-y[D][1],L=Math.hypot(z,F)||1;return[F/L,-z/L]}),P=0;C.forEach((O,G)=>{let D=[y[G],y[G+1]],z=[C[G-1],C[G+1]].map(V=>{if(!V||V[0]*O[0]+V[1]*O[1]<.74)return O;let W=Math.hypot(V[0]+O[0],V[1]+O[1]);return[(V[0]+O[0])/W,(V[1]+O[1])/W]}),F=w.length/3,L=Math.hypot(D[1][0]-D[0][0],D[1][1]-D[0][1]);for(let V=0;V<2;V++)for(let W=0;W<=v;W++){let ie=A*W/v,oe=Math.sin(ie),Y=Math.cos(ie);if(w.push(D[V][0]*oe,D[V][1],D[V][0]*Y),E.push(z[V][0]*oe,z[V][1],z[V][0]*Y),T.push(ie*Math.max(D[0][0],D[1][0]),P+V*L),W&&V){let K=F+v+1+W,pe=F+W;D[0][0]&&R.push(pe-1,pe,K),D[1][0]&&R.push(pe-1,K,K-1)}}P+=L});let U=new He;M&&U.makeRotationFromQuaternion(new Wt().setFromUnitVectors(new Xt(0,1,0),new Xt(...M).normalize())),s(_,o(w,E,T,R),{matrix:U,at:b,...S})}function l(_,y,v,b,{sides:M=v<.03?8:v<.08?12:20,top:A=v,edge:S=Math.min(.006,b*.3,v*.3),axis:w,...E}={}){let T=b/2;c(_,v<.03?[[0,-T],[v,-T],[A,T],[0,T]]:[[0,-T],[v,-T],[A,T-S],[A-S,T],[0,T]],M,{at:y,axis:w,...E})}function u(_,y,v,b,M=[0,1,0],A){c(_,[[v,0],[v*.84,b],[0,b]],6,{at:y,axis:M,...A})}function f(_,y,v,b,M=b<.02?6:b<.05?8:14,A){let S=new Xt(...y),w=new Xt(...v).sub(S),E=w.length();c(_,[[b,0],[b,E]],M,{at:y,axis:w.toArray(),...A})}function p(_,y,v,{steps:b=6*y.length,sides:M=v<.02?6:8,swell:A=null,closed:S=!1,...w}={}){let E=new ei(y.map(G=>new Xt(...G)),S,"centripetal"),T=E.computeFrenetFrames(b,S),R=E.getLength(),C=[],P=[],U=[],O=[];for(let G=0;G<=b;G++){let D=E.getPointAt(G/b),z=v*(A?A(G/b,G):1);for(let F=0;F<=M;F++){let L=2*Qe*F/M,V=T.normals[G].clone().multiplyScalar(Math.cos(L)).addScaledVector(T.binormals[G],Math.sin(L));if(C.push(...D.clone().addScaledVector(V,z).toArray()),P.push(...V.toArray()),U.push(R*G/b,L*v),G&&F){let W=G*(M+1)+F,ie=W-M-1;O.push(ie-1,ie,W-1,ie,W,W-1)}}}s(_,o(C,P,U,O),w)}function h(_,y,v,b,{plane:M="xy",at:A=[0,0,0],...S}={}){let w=new yn(new vt(y.map(([T,R])=>new Ee(T,R))),{depth:v-2*b,bevelEnabled:b>0,bevelSize:b,bevelThickness:b,bevelOffset:-b,bevelSegments:1,curveSegments:1});w.translate(0,0,b-v/2);let E=new He;M==="zy"&&E.set(0,0,1,0,0,1,0,0,1,0,0,0,0,0,0,1),M==="xz"&&E.set(1,0,0,0,0,0,1,0,0,1,0,0,0,0,0,1),s(_,w,{matrix:E,at:A,...S})}function g(_,y,v,b,{flip:M=!1,lift:A=0,normal:S=null,shade:w=1,uv:E=null,...T}={}){typeof v=="number"&&(v=ht(0,1,v)),typeof b=="number"&&(b=ht(0,1,b));let R=[],C=[],P=[],U=[],O=[],G=1e-4,D=new Xt,z=new Xt,F=new Xt,L=v.length,V=v[0],W=v[L-1],ie=b[0],oe=b[b.length-1];b.forEach((Y,K)=>v.forEach((pe,be)=>{let _e=y(pe,Y);if(S)F.set(...S(pe,Y));else{let Ie=Math.max(V,pe-G),Ge=Math.min(W,pe+G),B=Math.max(ie,Y-G),q=Math.min(oe,Y+G);D.set(...y(Ge,Y)).sub(z.set(...y(Ie,Y))),z.set(...y(pe,q)).sub(F.set(...y(pe,B))),F.crossVectors(z,D).normalize(),M&&F.negate()}if(R.push(_e[0]+A*F.x,_e[1]+A*F.y,_e[2]+A*F.z),C.push(F.x,F.y,F.z),P.push(...E?E(pe,Y,_e):[_e[0]+_e[1],_e[2]+.37*_e[1]]),O.push(typeof w=="number"?w:w(pe,Y,_e,F)),be&&K){let Ie=K*L+be,Ge=Ie-L;M?U.push(Ge-1,Ge,Ie-1,Ge,Ie,Ie-1):U.push(Ge-1,Ie-1,Ge,Ge,Ie-1,Ie)}})),s(_,o(R,C,P,U),{shade:O,...T})}function x(_,y,{shade:v=null,...b}={}){let M=_.map(([S,w],E)=>{let T=U=>{let[O,G]=[_[U],_[U+1]],D=Math.hypot(G[0]-O[0],G[1]-O[1]);return[(G[1]-O[1])/D,(O[0]-G[0])/D]},R=T(Math.max(0,E-1)),C=T(Math.min(_.length-2,E)),P=1+R[0]*C[0]+R[1]*C[1];return[S,w,(R[0]+C[0])/P,(R[1]+C[1])/P]}),A=new Map;for(let S=0;S<y.length-1;S++){let[w,E,T]=y[S],[R,C]=y[S+1];if(!T)continue;A.has(T)||A.set(T,[[],[],[],[],[]]);let[P,U,O,G,D]=A.get(T);for(let z=1;z<M.length;z++){let F=P.length/3,L=0;for(let[ie,oe]of[M[z-1],M[z]].entries()){for(let[Y,K]of[[w,E],[R,C]])P.push(oe[0]+Y*oe[2],oe[1]+Y*oe[3],K),O.push(L,Y+K),D.push(v?v(oe[0],oe[1],Y,K):1);ie||(L=Math.hypot(M[z][0]-oe[0],M[z][1]-oe[1]))}let V=new Xt(...P.slice(3*F,3*F+3)),W=new Xt(...P.slice(3*F+3,3*F+6)).sub(V).cross(new Xt(...P.slice(3*F+6,3*F+9)).sub(V)).normalize();for(let ie=0;ie<4;ie++)U.push(W.x,W.y,W.z);G.push(F,F+1,F+2,F+1,F+3,F+2)}}for(let[S,[w,E,T,R,C]]of A)s(S,o(w,E,T,R),{shade:C,...b})}function m(_){let y=t.frame.clone();_(1),t.frame.multiply(new He().makeScale(-1,1,1)),_(-1),t.frame.copy(y)}function d(_,y){let v=new ze(Ft(e),_);v.name=y;for(let b of e)b.dispose();return e=[],v}return Object.assign(t,{add:s,raw:o,block:a,lathe:c,drum:l,bolt:u,rod:f,hose:p,plate:h,patch:g,beam:x,both:m,take:d,last:()=>e[e.length-1]})}var Ld=(n,e)=>Qo(n.map(t=>t[0]),n.map(t=>t[e])),Km=[[6.63,.012,1.262,.01,0,.1,.016,1],[7.05,.172,1.3,.078,.012,.17,.135,1],[7.55,.365,1.36,.15,.07,.31,.235,.85],[8.05,.555,1.43,.222,.232,.47,.335,.62],[8.55,.735,1.505,.295,.43,.61,.43,.4],[9.05,.885,1.575,.352,.55,.69,.505,.24],[9.6,.965,1.64,.392,.55,.7,.545,.15],[10.3,.955,1.7,.4,.43,.63,.54,.12],[11.1,.86,1.77,.372,.295,.52,.47,.16],[11.9,.68,1.86,.312,.185,.42,.355,.3],[12.6,.44,1.965,.22,.095,.32,.23,.5],[13.28,.03,2.1,.02,.004,.2,.02,.8]],Dd=Km[0].slice(1).map((n,e)=>Ld(Km,e+1)),[js,Qm]=Dd;function Wn(n,e){let[t,i,r,s,o,a,c]=Dd.map(u=>u(e));if(n<=Qe/2){let u=t*Math.sin(n),f=u/o;return[u,i+r*Math.cos(n)+(f<1?s*(1-f*f)**3:0),e]}let l=2*n/Qe-1;return[t*Ye(Math.sin(n),1-l,c),i-a*Ye(-Math.cos(n),l,c),e]}function e1(n,e=1){let i=new Xt,r=new Xt,s=new Xt;return(o,a)=>(i.set(...n(o+.001,a)).sub(s.set(...n(o-.001,a))),r.set(...n(o,a+.001)).sub(s.set(...n(o,a-.001))),r.cross(i).normalize().multiplyScalar(e).toArray())}var Zi=e1(Wn),t1=(n,e)=>Wn(lu(n,e),e)[0];function lu(n,e){let t=.3,i=2.7;for(let r=0;r<26;r++){let s=(t+i)/2;Wn(s,e)[1]>n?t=s:i=s}return t}var uu=[[1.3,1.79,8.98,12.14,.135],[1.72,1.852,9.16,12.12,.124],[2.24,1.905,9.39,12.08,.11],[2.82,1.945,9.63,12.04,.094],[3.4,1.995,9.86,11.99,.078],[3.94,2.08,10.1,11.93,.062],[4.4,2.22,10.37,11.83,.046],[4.74,2.42,10.68,11.7,.031],[4.93,2.64,11.02,11.56,.018],[4.985,2.83,11.36,11.44,.004]],n1=uu.map(([n,e,t,i,r],s)=>[1.24+(n-1.3)*.9,e-.43-.018*s,t+(i-t)*.22,i-.1*(i-t),r*.84]);function Jm(n){let e=n[0].map((i,r)=>Qo(ht(0,1,n.length-1),n.map(s=>s[r]))),t=(i,r)=>{let[s,o,a,c,l]=e.map(h=>h(r)),u=(1-Math.cos(i))/2,p=10*(.2969*Math.abs(Math.sin(i/2))-.126*u-.3516*u*u+.2843*u**3-.1036*u**4);return[s,o+(c-a)*.1*u*(1-u)+Math.sign(Math.sin(i))*l*p,a+(c-a)*u]};return t.rows=n,t}function jm(n,e,t,i,r){let s=n(0,0)[2],o=n(Qe,0)[2],a=new Map;function c(u){let f=Math.round(u*1e6);if(a.has(f))return a.get(f);let p=(1-Math.cos(u))/2,h=new Xt(...n(u,0)),g=n(-u,0)[1],x=(h.y+g)/2,m=Ye(s-t,o+i,p),d=Ye(Qm(m)+e,x,hn(m,s-.1,s+1.1)),_=(E,T)=>new Xt(...Wn(lu(E,T),T)),y=lu(d+(h.y-x)*1.25+r*Math.sin(u),m),v=new Xt(...Wn(y,m)),b=new Xt(...Zi(y,m)),M=_(d,Ye(s+.4,o-.4,p)).sub(v),A=h.distanceTo(v)*1.15;M.addScaledVector(b,-M.dot(b)).normalize().multiplyScalar(A);let S=new Xt(...n(u,.004)).sub(h).normalize().multiplyScalar(A),w=[v,M,h,S];return a.set(f,w),w}function l(u,f){let[p,h,g,x]=c(u),m=f*f,d=m*f;return p.clone().multiplyScalar(2*d-3*m+1).addScaledVector(h,d-2*m+f).addScaledVector(g,3*m-2*d).addScaledVector(x,d-m).toArray()}return l.edge=u=>{let f=(u-s+t)/(o+i-s+t),p=Math.acos(1-2*ni(f,0,1));return f<=0||f>=1?Qe/2:lu(c(p)[0].y,u)},l}var gM=[uu,n1].map(n=>{let[e,t,i]=[2,3,1].map(r=>Qo(n.map(s=>s[0]),n.map(s=>s[r])));return{lead:e,trail:t,rise:i,root:n[0][0],tip:n[n.length-1][0]}});function i1(n,e,t,i=.12){let r=Math.abs(n),s=1;t>6.6&&t<13.3&&e<Qm(t)-.06&&(s*=hn(r,js(t)-i,js(t)+i*1.6));for(let{lead:o,trail:a,rise:c,root:l,tip:u}of gM){if(r>u+i||e>c(r)-.07)continue;let f=hn(t,o(r)-i,o(r)+i)*(1-hn(t,a(r)-i,a(r)+i));s*=1-f*hn(r,l-.9,l-.5)*(1-hn(r,u-i,u+i))}return s}function fu(n,e,t){let i=Math.max(e,0);if(n<1)return[i*n,t];if(n<3){let r=Qe/2*(2-n);return[i+t*Math.cos(r),t*Math.sin(r)]}if(n<5)return[i*(4-n),-t];if(n<7){let r=Qe/2*(n-6);return[-i-t*Math.cos(r),t*Math.sin(r)]}return[i*(n-8),t]}var os=[0,...ht(1,3,6),4,...ht(5,7,6),8];function xM(n,e,t){n.bake=(M,A)=>{let S=i1(M.x,M.y,M.z);return[(.5+.5*hn(A.y,-1,.35))*(.62+.38*S),S]};let i=Ld([[6.63,.006],[7.05,.034],[7.55,.046],[8.05,.05],[9.05,.052],[9.75,.085],[10.3,.15],[11.1,.195],[11.9,.165],[12.6,.1],[13.28,.008]],1),r=Jm(uu),s=jm(r,0,.4,.24,.15),o=Ld([[6.63,.55],[7.05,.72],[7.55,.92],[8.05,1.06],[8.55,1.08],[9.05,1.04],[9.6,.98],[10.3,.87],[11.1,.8],[11.9,.8],[12.6,.84],[13.28,.9]],1),a=(M,A)=>A/Math.max(js(M),.05),c=M=>Math.asin(Math.min(.9,i(M)/js(M))),l=7.74,u=9.78,f=M=>{let A=ni((M-l)/(u-l),0,1),S=Math.asin(Math.min(.95,.8*Dd[4](M)/js(M))),w=c(M)+a(M,.016);return w+Math.max(0,S-w)*Math.pow(4*A*(1-A),Ye(1.05,.42,Math.min(1,A*1.5)))},p=[...ht(0,1,9).map(M=>6.63+(l-6.63)*M**1.35),...ht(0,1,15).map(M=>Ye(l,u,(1-Math.cos(Qe*M))/2)).slice(1),...ht(u,13.28,12).slice(1)],h=p.map(M=>Math.min(o(M),s.edge(M)-a(M,.045))),g=h.map((M,A)=>(h[Math.max(0,A-1)]+2*M+h[Math.min(h.length-1,A+1)])/4),x=M=>{let A=Math.max(1,p.findIndex(S=>S>=M));return Ye(g[A-1],g[A],(M-p[A-1])/(p[A]-p[A-1]))},m=p.filter(M=>M>=l&&M<=u);function d(M,A,S,w,E,T=p,R={}){let C=(P,U)=>Ye(S(U),w(U),P);M.patch(A,(P,U)=>Wn(C(P,U),U),E,T,{normal:(P,U)=>Zi(C(P,U),U),uv:(P,U,[O,G])=>[O+G,U],...R})}n.both(M=>{e.frame.makeScale(M,1,1);let A=C=>c(C)+a(C,.016),S=C=>C>l&&C<u?f(C)+a(C,.022)*Math.min(1,(f(C)-A(C))*12):A(C);d(n,"ivory",()=>0,c,3),d(n,"gold",c,A,1),d(n,"gold",f,S,1,m,{lift:.003}),d(n,"navy",S,x,5),d(n,"gold",x,C=>x(C)+a(C,.015),1),d(n,"ivory",C=>x(C)+a(C,.015),C=>Qe/2-a(C,.011),3),d(n,"gold",C=>Qe/2-a(C,.011),C=>Qe/2+a(C,.011),1);let w=ht(0,1,9),E=C=>Qe/2+a(C,.011),T=(C,P)=>Ye(E(P),Qe,C);M>0?d(n,"ivory",E,()=>Qe,w.length-1):yM(n,e,T,p,w);for(let[C,P,U]of[[7.38,1.02,3.1],[9.9,.98,1.5],[9.94,1.66,3.1],[11.35,.84,1.4],[12.2,.86,3.1]])n.patch("seam",Wn,ht(P,U,14),[C,C+.005],{normal:Zi,lift:.0012,fine:5});for(let[C,P,U,O]of[[10.35,11,1.9,2.35],[7.55,7.86,1.86,2.4]]){for(let G of[U,O])n.patch("seam",Wn,[G,G+a(C,.005)],ht(C,P,6),{normal:Zi,lift:.0012,fine:5});for(let G of[C,P])n.patch("seam",Wn,ht(U,O,5),[G,G+.005],{normal:Zi,lift:.0012,fine:5});for(let G of[U+.06,O-.06])for(let D of[C+.04,P-.035])n.bolt("bare",Wn(G,D),.012,.004,Zi(G,D))}d(e,"glass",A,f,7,m,{lamp:.56});let R=(C,P)=>{let U=Wn(C,P),O=Zi(C,P);return U.map((G,D)=>G-.028*O[D])};n.patch("cabin",(C,P)=>R(C*A(P),P),2,m,{flip:!0,shade:.5}),n.patch("cabin",(C,P)=>R(Ye(f(P),1.5,C),P),3,m,{flip:!0,shade:(C,P)=>.25+.75*Math.exp(-6*(P-8.42)**2)})}),e.frame.identity(),vM(n);for(let[M,A]of[uu,n1].entries()){let S=M?Jm(A):r,w=e1(S,-1),E=M?jm(S,-.3,.2,.16,.085):s,T=ht(0,1,16).map(U=>1-(1-U)**1.25),R=U=>Ye(2.62,M?2.1:1.86,hn(U,.03,.4)),C=[["gold",()=>-.15,()=>.15,2],["ivory",()=>.15,R,6],["gold",R,U=>R(U)+.035,1],["navy",U=>R(U)+.035,()=>2.86,3],["gold",()=>2.86,()=>3.26,2],["ivory",()=>3.26,()=>2*Qe-.15,6]],P=C.map(([,U,O,G])=>ht(U(0),O(0),G));n.both(()=>{for(let[F,L,V,W]of C){let ie=(oe,Y)=>Ye(L(Y),V(Y),oe);n.patch(F,(oe,Y)=>S(ie(oe,Y),Y),W,T,{flip:!0,normal:(oe,Y)=>w(ie(oe,Y),Y),uv:(oe,Y,[K,,pe])=>[K,pe]})}for(let[F,L]of[["gold",P[0]],["ivory",[...P[1],...P[2].slice(1),...P[3].slice(1)]],["gold",P[4]],["ivory",P[5]]]){let V=L.length-1,W=[L[0],L[V]].map(ie=>[ie,Ye(ie<1?0:ie>4?2*Qe:Qe,ie,.06)]);n.patch(F,(ie,oe)=>{let Y=1-hn(oe,0,.8),K=Ye(W[0][0],W[0][1],Y),pe=Ye(W[1][0],W[1][1],Y);return E(Ye(K,pe,(ie-L[0])/(L[V]-L[0])),oe)},L,4,{flip:!0,uv:(ie,oe,[Y,K,pe])=>[Y+K,pe]})}let U=(F,L)=>n.patch("seam",S,F,L,{flip:!0,normal:w,lift:.0013,fine:5});for(let F of[.2,.44,.66])U(ht(.2,2.55-.5*F,6),[F,F+9e-4]),U(ht(3.3,2*Qe-.2,7),[F,F+9e-4]);U([2*Qe-2.12,2*Qe-2.112],ht(.03,.8,9));let[O,G,D,z]=A[A.length-1];n.lathe("beacon",[[0,-.05],[.012,-.03],[.016,0],[.012,.03],[0,.05]],10,{at:[O,G,(D+z)/2],axis:[0,0,1]})})}let _=[[9.98,.6,.078],[9.72,.632,.096],[9.55,.668,.124],[9.5,.69,.142],[9.53,.712,.156],[9.72,.73,.168],[10.4,.735,.172],[11.2,.7,.15],[11.85,.64,.112],[12,.622,.098],[11.98,.6,.084],[11.8,.57,.066]],y=[0,1,2].map(M=>Qo(ht(0,1,_.length-1),_.map(A=>A[M]))),v=(M,A)=>{let[S,w,E]=y.map(C=>C(A)),[T,R]=fu(M,w-E,E);return[2.08+T,1.27+R,S]},b=M=>M/(_.length-1);n.both(()=>{n.patch("throat",v,os,ht(0,b(2),5),{shade:(M,A)=>Ye(1,.05,ni(A/b(2),0,1)**.6)}),n.patch("gold",v,os,ht(b(2),b(4.3),5)),n.patch("ivory",v,os,ht(b(4.3),b(8),8),{uv:(M,A,[S,w,E])=>[S+w,E]}),n.patch("gold",v,os,ht(b(8),b(10),4)),n.patch("throat",v,os,ht(b(10),1,2),{shade:(M,A)=>ni((A-b(10))/b(1),.05,1)});for(let[M,A,S,w]of[[9.93,.52,.062,-1],[11.84,.5,.05,1]]){n.block("void",2.08,1.27,M-w*.02,1.2,S*2.5,.02);for(let E=-6;E<=6;E++)n.patch("ion",(T,R)=>[2.08+(E+w*(.4-.8*T))*A/6.4,1.27+S*1.35*(R-.5),M+w*.003],1,1,{lamp:0})}for(let M=-3;M<=3;M++)n.block("steel",2.08+M*.165,1.27,9.73,.01,.2,.22,0,{shade:.8});for(let M=0;M<6;M++)n.block("void",2.819,1.27,10.3+M*.12,.012,.13,.05,0,{spin:[.35,0,0]});n.patch("seam",(M,A)=>{let[S,w]=fu(M,.56,.1735);return[2.08+S,1.27+w,A]},os,[10.86,10.865],{fine:5})}),Id(n,0,8.12,1.2,.2),Id(n,-1.95,10.55,1.12,.255),Id(n,1.95,10.55,1.12,.255),bM(n),MM(e,t),n.bake=null}function vM(n){let e=(i,r)=>ni(.25+.9*Math.exp(-5*(r-8.62)**2-2.5*(i-1.95)**2),0,1);n.patch("cabin",(i,r)=>[i*(t1(1.55,r)-.03),1.55,r],ht(-1,1,2),ht(7.95,9.76,8),{shade:.35}),n.patch("cabin",(i,r)=>{let s=Wn(i,9.76);return[s[0]*.96,Ye(1.55,s[1]-.03,r),9.74]},ht(-1.2,1.2,12),2,{shade:.4}),n.plate("cabin",[[-.6,1.55],[.6,1.55],[.46,1.84],[0,1.9],[-.46,1.84]],.05,.012,{at:[0,0,8.36],shade:.8}),n.hose("gold",[[-.48,1.83,8.385],[-.25,1.885,8.4],[0,1.905,8.405],[.25,1.885,8.4],[.48,1.83,8.385]],.008,{steps:12,sides:5});for(let[i,r,s]of[[-.3,1.73,.06],[-.13,1.77,.07],[.05,1.775,.075],[.24,1.75,.065]])n.lathe("gold",[[s-.01,0],[s,.006],[s-.004,.016]],18,{at:[i,r,8.386],axis:[0,0,1]}),n.lathe("dial",[[s-.012,.004],[0,.004]],14,{at:[i,r,8.386],axis:[0,0,1],shade:.55});n.rod("steel",[0,1.6,8.42],[0,1.78,8.56],.018),n.hose("ivory",[[-.15,1.86,8.56],[-.15,1.78,8.57],[-.05,1.765,8.575],[.05,1.765,8.575],[.15,1.78,8.57],[.15,1.86,8.56]],.015,{steps:14});let t=(i,r)=>{let s=[[8.74,1.745],[8.8,1.77],[9,1.745],[9.12,1.76],[9.18,1.86],[9.23,2.02],[9.28,2.16],[9.29,2.2]],o=i*(s.length-1),a=Math.min(s.length-2,Math.floor(o)),c=o-a;return[r,Ye(s[a][1],s[a+1][1],c),Ye(s[a][0],s[a+1][0],c)]};n.patch("leather",(i,r)=>{let[,s,o]=t(r,i),a=Math.abs(i)**3*6;return[i,s+a*.5,o-a*1.2*r]},ht(-.23,.23,8),14,{shade:(i,r,[,s,o])=>e(s,o)*(1-.35*Math.cos(i*60)**8)}),n.block("leather",0,1.69,8.96,.44,.1,.42,.03,{shade:.45}),n.block("dark",0,1.99,9.31,.44,.44,.05,.02,{spin:[.24,0,0],shade:.4}),n.block("ivory",0,2.255,9.27,.25,.13,.075,.03,{spin:[.16,0,0],shade:.8});for(let i of[-.09,.09])n.patch("cream",(r,s)=>{let[,o,a]=t(Ye(.5,1,s),0);return[i+(r-.5)*.045+i*.12*Math.sin(3*s),o+.004,a-.014]},1,8,{shade:.85}),n.block("gold",i*1.1,1.9,9.165,.055,.035,.012,.004,{spin:[.3,0,0]})}function yM(n,e,t,i,r){let a=T=>Qe/2+.011/js(T),c=[1,4],l=[8.44-.145,8.44+.145],u=[...i.filter(T=>l.every(R=>Math.abs(T-R)>.02)),...l].sort((T,R)=>T-R),f=(T,R)=>Zi(t(T,R),R),p=(T,R)=>Wn(t(T,R),R),h=(T,R,[C,P])=>[C+P,R];n.patch("ivory",p,r.slice(0,c[0]+1),u,{normal:f,uv:h}),n.patch("ivory",p,r.slice(c[1]),u,{normal:f,uv:h}),n.patch("ivory",p,r.slice(c[0],c[1]+1),u.filter(T=>T<=l[0]),{normal:f,uv:h}),n.patch("ivory",p,r.slice(c[0],c[1]+1),u.filter(T=>T>=l[1]),{normal:f,uv:h});let g=(r[c[0]]+r[c[1]])/2,x=(r[c[1]]-r[c[0]])/2,m=(T,R)=>{let C=Math.cos(T),P=Math.sin(T),U=(Math.abs(C)**9+Math.abs(P)**9)**(-1/9);return[g+x*R*U*P,8.44+.145*R*U*C]},d=ht(0,2*Qe,32),_=[[.84,-.02],[.86,.008],[.93,.014],[1.02,.012],[1.1,.001]];n.patch("gold",(T,R)=>{let C=Math.min(3,Math.floor(R*4)),P=R*4-C,[U,O]=m(T,Ye(_[C][0],_[C+1][0],P)),G=f(U,O);return p(U,O).map((D,z)=>D+G[z]*Ye(_[C][1],_[C+1][1],P))},d,4,{flip:!1}),e.patch("glass",(T,R)=>p(...m(T,Math.max(.001,R*.86))),d,2,{lamp:.12,normal:(T,R)=>f(...m(T,Math.max(.001,R*.86)))});let[y,v,b,M,A]=[.1,1.235,1.5,8.44-.22,8.44+.24],S=(T,R,C)=>Ye(y,t1(R,C)-.012,T),w=(T,R,C)=>ni(1.2-1.7*Math.hypot(T-.42,R-1.46,C-8.44),.08,1),E=(T,R)=>n.patch("cabin",T,4,4,{shade:(C,P,U)=>w(...U),lamp:0,...R});E((T,R)=>[y,Ye(v,b,T),Ye(M,A,R)],{flip:!0}),E((T,R)=>{let C=Ye(M,A,R);return[S(T,v,C),v,C]}),E((T,R)=>{let C=Ye(v,b,R);return[S(T,C,M),C,M]},{flip:!0}),E((T,R)=>{let C=Ye(v,b,R);return[S(T,C,A),C,A]}),n.block("cabin",.27,b-.03,8.44,.3,.06,.4,.012,{lamp:0}),n.block("dial",.46,b-.018,8.44,.05,.01,.12,.003,{lamp:0,shade:.6}),_M(n,.4,v+.004,8.44+.02)}function _M(n,e,t,i){let r=[[0,.012,.036,.098],[0,.03,.038,.1],[.004,.052,.037,.094],[.018,.074,.035,.076],[.034,.098,.033,.056],[.042,.125,.034,.05],[.044,.16,.037,.052],[.044,.186,.039,.054]],[s,o,a,c]=[0,1,2,3].map(u=>Qo(ht(0,1,7),r.map(f=>f[u])));n.patch("boot",(u,f)=>{let p=Math.max(0,-Math.cos(u))*(1-f);return[e+a(f)*Math.sin(u)*(1-.12*p),t+o(f)-.008*p,i+s(f)+c(f)*Math.cos(u)]},ht(0,2*Qe,16),ht(0,1,9),{flip:!0,lamp:0,shade:(u,f)=>.55+.45*f}),n.block("rubber",e,t+.007,i-.004,.074,.014,.198,.005,{lamp:0}),n.block("rubber",e,t+.018,i+.066,.066,.024,.06,.004,{lamp:0});let l=(u,f)=>[e+.039*Math.sin(u),t+.106+.016*(f-.5)+.012*Math.cos(u),i+.036+.058*Math.cos(u)];n.patch("leather",l,ht(0,2*Qe,14),1,{flip:!0,lamp:0}),n.lathe("gold",[[.008,0],[.014,.003],[.016,.007],[.012,.009]],12,{at:[e+.041,t+.107,i+.03],axis:[1,0,0],lamp:0})}function Id(n,e,t,i,r){let s=!e,o=s?.1:.14,a=s?.1:.145,c=n.frame.clone();n.frame.multiply(new He().makeTranslation(e,0,t));let l=[[r*.56,-.5],[r*.84,-.55],[r*.97,-.38],[r,-.09],[r*.97,0],[r,.09],[r*.97,.38],[r*.84,.55],[r*.56,.5]].map(([y,v])=>[y,v*o]);for(let y of[-1,1]){let v=[y*a,r,0];n.lathe("rubber",l,18,{at:v,axis:[1,0,0]}),n.lathe("silver",[[r*.57,.44*o],[r*.5,.4*o],[r*.42,.12*o],[r*.2,.2*o],[r*.17,.5*o],[0,.52*o]],14,{at:v,axis:[y,0,0]}),n.lathe("gold",[[r*.6,.43*o],[r*.57,.5*o]],16,{at:v,axis:[y,0,0]});for(let b=0;b<6;b++){let M=b*Qe/3;n.lathe("void",[[r*.06,0],[0,0]],6,{at:[v[0]+y*o*.22,r+r*.33*Math.cos(M),r*.33*Math.sin(M)],axis:[y,0,0]})}if(!s)for(let b of[-1,1])n.plate("gold",[[r*.5,0],[r*1.42,0],[r*1.42,.05],[r*.86,.14]].map(([M,A])=>[b*M,A]),.13,.008,{plane:"zy",at:v})}let u=s?.75:1;n.drum("steel",[0,r,0],.042*u,a*2-o,{axis:[1,0,0]});let f=r+(i-r)*.43;n.lathe("steel",[[0,-.075],[.05,-.07],[.066,-.02],[.066,.03],[.046,.06]].map(([y,v])=>[y*u,v]),16,{at:[0,r,0]}),n.rod("silver",[0,r+.05,0],[0,f+.02,0],.043*u,18),n.lathe("gold",[[.046,0],[.074,.004],[.078,.02],[.078,.042],[.07,.05]].map(([y,v])=>[y*u,v]),16,{at:[0,f,0]}),n.lathe("ivory",[[.068,0],[.07,.01],[.07,.19],[.082,.22],[.082,i-f]].map(([y,v])=>[y*u,v]),16,{at:[0,f+.05,0]});let p=(r+f)/2+.02,h=s?-.17:.19,g=Math.sign(h);for(let[y,v]of[[r+.03,p-.012],[f+.03,p+.012]]){let b=Math.hypot(h,v-y),M=[(y-v)/b*.022,h/b*.022];n.plate("steel",[[g*.05+M[0]*g,y+M[1]*g],[h,v+M[1]*.7*g],[h,v-M[1]*.7*g],[g*.05-M[0]*g,y-M[1]*g]],.045,.005,{plane:"zy"})}n.drum("gold",[0,p,h],.017,.075,{axis:[1,0,0],sides:10});let x=s?.5:.62;n.rod("silver",[0,f+.13,.06],[0,f+.13+(i-f)*.4,x*.62],.02*u),n.rod("steel",[0,f+.13+(i-f)*.36,x*.56],[0,i+.08,x],.03*u),n.drum("gold",[0,f+.12,.072],.024,.1,{axis:[1,0,0],sides:10}),n.hose("rubber",[[.05*u,r+.03,.03],[.1*u,r+.14,.07],[.105*u,f,.055],[.09*u,f+.2,.02],[.05,i,.02]],.008,{steps:14,sides:5});let m=s?.13:.2,d=s?.36:.42,_=s?.02:.005;n.block("void",0,i-.035+_,.1,m*2,.07,d*2,.004);for(let y=-2;y<=2;y++)n.block("bronze",0,i-.068+_,.1+y*d*.38,m*1.9,.012,.016,.002,{shade:.6});for(let y of[-1,1]){let v=[[.1-d,i+.01],[.1+d,i+.01],[.1+d*.82,i-.17],[.1-d*.78,i-.17]];n.plate("ivory",v,.014,.004,{plane:"zy",at:[y*(m+.02),0,0],spin:null}),n.plate("navy",v.map(([b,M])=>[Ye(.1,b,.86),Ye(i-.075,M,.78)]),.006,0,{plane:"zy",at:[y*(m+.011),0,0]});for(let b of[-.6,.6])n.drum("gold",[y*(m+.02),i+.004,.1+b*d],.012,.07,{axis:[0,0,1],sides:8})}if(s){n.block("steel",0,f+.16,-.075,.13,.05,.05,.01);for(let y of[-1,1])n.lathe("gold",[[.02,0],[.036,.01],[.04,.05],[.033,.052]],14,{at:[y*.042,f+.16,-.09],axis:[0,0,-1]}),n.lathe("warm",[[.034,.04],[0,.046]],12,{at:[y*.042,f+.16,-.09],axis:[0,0,-1],shade:.4})}n.frame.copy(c)}function bM(n){let t=(s,o,a=0)=>{let c=Wn(s,o),l=Zi(s,o);return[-1*(c[0]+a*l[0]),c[1]+a*l[1],o+a*l[2]]},i=(s,o,a,c,l,u,f)=>n.patch(s,(p,h)=>{let g=1+.16*Math.sin(3*p+f)+.1*Math.sin(7*p+2*f)+.05*Math.sin(13*p);return t(o+c*h*g*Math.sin(p),a+l*h*g*Math.cos(p),u)},ht(0,2*Qe,22),1,{flip:!0,normal:(p,h)=>{let[g,x,m]=Zi(o+c*h*Math.sin(p),a+l*h*Math.cos(p));return[-1*g,x,m]}});for(let[s,o,a,c,l]of[[1.36,8.17,.1,.12,1],[1.44,8.34,.05,.05,4],[1.3,8.03,.035,.05,2.6]])i("primer",s,o,a,c,.0014,l),i("bare",s,o,a*.72,c*.8,.0022,l+.3);let r=[[1.02,8.1,0],[1.04,8.1,.055],[1.06,8.14,.075],[1.09,8.32,.075],[1.1,8.36,.055],[1.1,8.37,0]].map(([s,o,a])=>t(s,o,a));n.hose("gold",r,.013,{steps:20}),n.hose("polished",[r[2],r[2].map((s,o)=>(s+r[3][o])/2),r[3]],.0136,{steps:6});for(let s of[7.94,8.22])n.plate("steel",Sc(-1*.53,1.29,.03,-1*.94,.4,.024,4),.02,.004,{at:[0,0,s]}),n.bolt("gold",[-1*.53,1.29,s+(s<8?-.01:.01)],.02,.012,[0,0,s<8?-1:1]),n.block("rubber",-1*.945,.385,s,.06,.03,.034,.006);for(let s of[.94,.55]){let o=Ye(.53,.94,(1.29-s)/.89);n.block("dark",-1*o,s,8.08,.15,.026,.26,.006),n.block("polished",-1*(o+.073),s+.003,8.08,.012,.026,.25,0);for(let a=-3;a<=3;a++)n.block("bronze",-1*(o-.008),s+.0145,8.08+a*.036,.11,.006,.01,0);n.block("bare",-1*(o+.012),s+.0148,8.075,.085,.0045,.12,0)}}function MM(n,e){let t=(i,r,s,o,a,c)=>{let[l,u,f,p]=e[i],h=(g,x)=>{let m=r+(g-.5)*o,d=s+(.5-x)*a/Math.max(.4,js(m));return[Wn(d,m),Zi(d,m)]};n.patch("ink",(g,x)=>{let[m,d]=h(g,x);return[c*(m[0]+.002*d[0]),m[1]+.002*d[1],m[2]]},6,3,{flip:c<0,uv:(g,x)=>[c>0?Ye(f,l,g):Ye(l,f,g),Ye(u,p,x)]})};t("ground",7.705,2.12,.2,.06,-1),t("ground",7.705,2.12,.2,.06,1),t("service",10.675,2.12,.34,.11,-1),t("service",10.675,2.12,.34,.11,1)}function Sc(n,e,t,i,r,s,o=7){let a=Math.atan2(r-e,i-n),c=Math.acos(ni((t-s)/Math.hypot(i-n,r-e),-1,1)),l=(u,f,p,h,g)=>ht(h,g,o).map(x=>[u+p*Math.cos(x),f+p*Math.sin(x)]);return[...l(n,e,t,a+c,a+2*Qe-c),...l(i,r,s,a-c,a+c)]}var Js=(n,e,t,i=3)=>[[1,1],[-1,1],[-1,-1],[1,-1]].flatMap(([r,s],o)=>ht(o*Qe/2,(o+1)*Qe/2,i).map(a=>[r*(n/2-t)+t*Math.cos(a),s*(e/2-t)+t*Math.sin(a)]));function EM(n,e,t){let i=new He().makeTranslation(4.6,0,6.5);n.frame.copy(i),e.frame.copy(i),n.bake=(h,g)=>[(.42+.58*hn(h.y,.05,.62))*(.7+.3*hn(g.y,-1,.2)),hn(h.y,.1,.8)],n.block("steel",0,.43,.1,1.18,.15,.96,.03),n.block("gold",0,.51,.1,1.1,.022,.9,.006),n.block("dark",0,.335,.1,.86,.06,.72,.02);for(let h of[-.41,.61]){n.block("rubber",0,.43,h,1.2,.1,.06,.02);for(let g of[-.42,.42])n.drum("bare",[g,.43,h+Math.sign(h)*.033],.02,.012,{axis:[0,0,1],sides:6})}let r=[[-.35,.53],[-.35,.8],[-.255,1.12],[-.16,1.2],[.42,1.2],[.545,1.1],[.565,.98],[.565,.53]];n.plate("ivory",r,.84,.022,{plane:"zy"}),n.plate("navy",[[-.13,1.19],[-.09,1.245],[.38,1.245],[.43,1.19]],.7,.014,{plane:"zy"});for(let h of[-.352,.352])n.hose("gold",[[h,1.21,-.13],[h,1.252,-.09],[h,1.252,.38],[h,1.21,.425]],.008,{steps:10});n.lathe("bronze",[[.262,0],[.262,.03],[.25,.038]],32,{at:[0,1.243,.13]}),n.lathe("gold",[[.25,.034],[.238,.05],[.224,.05]],32,{at:[0,1.243,.13]}),n.lathe("steel",[[.224,.042],[.216,.046],[.216,.1],[.2,.112],[.172,.112]],32,{at:[0,1.243,.13]}),n.lathe("gold",[[.176,.11],[.168,.122],[.156,.122]],32,{at:[0,1.243,.13]}),n.lathe("navy",[[.158,.114],[.12,.132],[.06,.14],[0,.14]],28,{at:[0,1.243,.13]}),n.lathe("gold",[[.055,.136],[.05,.16],[.035,.17],[0,.172]],16,{at:[0,1.243,.13]});for(let h=0;h<12;h++){let g=(h+.5)*Qe/6;n.bolt("bare",[.237*Math.cos(g),1.291,.13+.237*Math.sin(g)],.0105,.01)}let s=.29,o=(h,g,x)=>[h,g+x*.28,-.362+(g-.8)*.3-x*.96],a=[s,0,0];for(let[h,g]of[[.55,-.351],[1.115,-.258]])n.rod("gold",[-.42,h,g],[.42,h,g],.006,6);n.both(()=>{n.rod("gold",[.418,.56,-.349],[.418,1.11,-.262],.006,6),n.block("seam",.3,.845,-.3475,.22,.0035,.004,0,{spin:a,shade:.8})}),n.block("dark",0,.665,-.36,.56,.24,.05,.018),n.block("gold",0,.665,-.376,.53,.212,.03,.012),n.block("void",0,.665,-.386,.504,.186,.026,.008);let c=ht(-1.05,4.2,22).map(h=>[-.09+.05*Math.cos(h),.665+.05*Math.sin(h),-.403]);n.hose("power",c,.0085,{steps:20,sides:5}),n.rod("power",[-.09,.667,-.403],[-.09,.737,-.403],.0085,8);for(let h=0;h<5;h++){let g=.032+.021*h;n.block("power",-.004+h*.034,.607+g/2,-.402,.022,g,.012,0)}for(let h of[.585,.745])n.hose("polished",[[-.25,h,-.37],[-.245,h,-.44],[-.2,h,-.455],[.2,h,-.455],[.245,h,-.44],[.25,h,-.37]],.0095,{steps:14,sides:5});for(let h of[-.055,.235])n.rod("polished",[h,.585,-.455],[h,.745,-.455],.007);for(let h=0;h<5;h++)n.block("steel",0,.868+h*.031,-.346+h*.0094,.225,.008,.028,0,{spin:[-.5,0,0]});n.plate("gold",Js(.262,.172,.02),.02,.005,{at:o(0,.93,.002),spin:a}),n.plate("void",Js(.238,.148,.014),.02,0,{at:o(0,.93,.004),spin:a}),n.both(()=>{let h=o(.25,.965,.02);n.plate("gold",Js(.21,.175,.04),.05,.008,{at:h,spin:a}),n.plate("dark",Js(.17,.135,.028),.012,0,{at:o(.25,.965,.046),spin:a}),n.plate("warm",Js(.145,.11,.022),.008,0,{at:o(.25,.965,.05),spin:a,shade:.8});for(let g of[-.036,.036])n.rod("bronze",o(.25+g,.89,.066),o(.25+g,1.045,.066),.0055,6);n.rod("bronze",o(.165,.968,.068),o(.335,.968,.068),.0055,6)}),n.both(()=>{n.plate("ivory",[[-.13,.53],[-.13,1.02],[-.06,1.12],[.42,1.12],[.5,1.04],[.5,.53]],.17,.02,{plane:"zy",at:[.47,0,0]}),n.plate("gold",Js(.25,.3,.03),.012,0,{plane:"zy",at:[.558,.77,.33]}),n.plate("void",Js(.222,.272,.022),.01,0,{plane:"zy",at:[.562,.77,.33]});for(let b=-4;b<=4;b++)for(let M of[-1,1])n.rod("bronze",[.569,.77-.128,.33+b*.024-M*.02],[.569,.77+.128,.33+b*.024+M*.02],.0032,4);for(let[b,M]of[[.6,-.08],[.6,.46],[.96,.46]])n.drum("bare",[.558,b,M],.012,.008,{axis:[1,0,0],sides:6});let h=[.6,.97,.1],g=[.6,.7,-.27];n.lathe("steel",[[.135,-.06],[.135,0],[.122,.012],[.11,.012]],24,{at:[.555,h[1],h[2]],axis:[1,0,0]}),n.plate("ivory",Sc(h[2],h[1],.098,g[2],g[1],.082),.062,.01,{plane:"zy",at:[.612,0,0]});for(let[b,M,A,S]of[[.64,...h.slice(1),.082],[.64,...g.slice(1),.068]])n.lathe("gold",[[S,-.01],[S,.012],[S*.88,.02],[S*.78,.02]],24,{at:[b,M,A],axis:[1,0,0]}),n.lathe("dark",[[S*.8,.006],[S*.66,.018],[S*.5,.018]],20,{at:[b,M,A],axis:[1,0,0]}),n.lathe("silver",[[S*.5,.01],[S*.46,.034],[S*.34,.042],[0,.042]],14,{at:[b,M,A],axis:[1,0,0]});let x=[.71,1.06,.42],m=[.71,.8,-.29],d=b=>x.map((M,A)=>Ye(M,m[A],b)),_=m.map((b,M)=>b-x[M]);n.plate("steel",Sc(x[2],x[1],.045,.4,.93,.07),.03,.005,{plane:"zy",at:[.665,0,0]}),n.block("steel",.61,.95,.41,.13,.1,.12,.012);for(let b of[x,m])n.drum("silver",b,.024,.125,{axis:[1,0,0],sides:12});n.plate("steel",Sc(m[2],m[1],.042,g[2],g[1],.06),.026,.005,{plane:"zy",at:[.668,0,0]}),n.drum("steel",d(.05),.036,.07,{axis:_,sides:14}),n.rod("ivory",d(.1),d(.58),.046,18);for(let[b,M]of[[.1,.05],[.33,.05],[.58,.052]])n.drum("gold",d(b),M,.024,{axis:_,sides:14});n.hose("rubber",[d(.6),d(.7),d(.79)],.036,{steps:14,sides:10,swell:(b,M)=>(M%2?.74:1.06)*(1-.22*b)}),n.rod("silver",d(.78),d(.97),.021,12),n.drum("steel",d(.97),.036,.05,{axis:_,sides:12}),n.block("steel",.575,.7,-.335,.11,.12,.13,.014),n.hose("rubber",[[.57,.7,-.36],[.535,.7,-.43],[.47,.7,-.475]],.062,{steps:10,sides:10,swell:(b,M)=>M%2?.82:1.04}),n.block("steel",.425,.7,-.5,.11,.17,.13,.016),n.lathe("gold",[[.052,-.006],[.052,.012],[.044,.02],[.03,.02]],18,{at:[.425,.7,-.565],axis:[0,0,-1]}),n.lathe("dark",[[.034,.006],[.02,.03],[0,.032]],12,{at:[.425,.7,-.565],axis:[0,0,-1]});for(let b of[-1,1]){let M=[[.425,.028],[.445,.075],[.43,.13],[.37,.175],[.225,.185],[.145,.155],[.118,.1],[.128,.058],[.17,.058],[.187,.098],[.24,.118],[.315,.112],[.35,.07],[.36,.028]].map(([A,S])=>[A,.7+b*S]);n.plate("silver",M,.062,.008,{at:[0,0,-.55]}),n.plate("ivory",[[.405,.1],[.36,.145],[.235,.158],[.225,.14],[.33,.13],[.385,.085]].map(([A,S])=>[A,.7+b*S]),.066,0,{at:[0,0,-.55]}),n.block("rubber",.149,.7+b*.051,-.55,.044,.02,.058,.004);for(let A=0;A<5;A++)n.block("rubber",.205+A*.028,.7+b*(.104+.006*Math.sin(A*.8)),-.55,.017,.018,.058,.003,{spin:[0,0,b*.7]});for(let[A,S,w]of[[.405,.07,.018],[.19,.15,.011]])n.drum("bronze",[A,.7+b*S,-.55],w,.084,{axis:[0,0,1],sides:10});n.rod("silver",[.452,.7+b*.03,-.485],[.43,.7+b*.11,-.515],.011,8)}let y=[[[.33,1.222,.38],[.33,1.33,.38],[.47,1.39,.33],[.66,1.33,.24],[.7,1.17,.22],[.71,1.04,.23]],[[.33,1.222,.24],[.33,1.32,.23],[.46,1.36,.12],[.55,1.24,-.1],[.56,1,-.3],[.505,.87,-.42],[.44,.84,-.47],[.425,.775,-.49]]];for(let b of y){n.hose("rubber",b,.0165,{steps:20,sides:6});for(let[M,A]of[[b[0],b[1]],[b.at(-1),b.at(-2)]]){let S=A.map((T,R)=>T-M[R]),w=Math.hypot(...S),E=T=>M.map((R,C)=>R+S[C]/w*T);n.drum("gold",E(.012),.027,.024,{axis:S,sides:6}),n.drum("silver",E(.036),.021,.03,{axis:S,sides:8})}}let v=[[.4,1.11,-.02],[.4,1.2,-.02],[.42,1.29,0],[.43,1.31,.06],[.43,1.31,.42],[.42,1.29,.48],[.4,1.2,.5],[.4,1.11,.5]];n.hose("gold",v,.0175,{steps:18,sides:6}),n.hose("rubber",[[.43,1.31,.12],[.43,1.31,.24],[.43,1.31,.36]],.0215,{steps:8,sides:8});for(let b of[-.22,.44]){n.lathe("gold",[[.052,0],[.06,.012],[.06,.03],[.045,.04]],16,{at:[.5,.32,b]}),n.block("steel",.5,.31,b+.02,.135,.022,.12,.008);for(let M of[-1,1])n.plate("steel",Sc(b+.02,.3,.032,b+.05,.158,.036,3),.014,0,{plane:"zy",at:[.5+M*.062,0,0]});n.lathe("rubber",[[.09,-.046],[.138,-.05],[.156,-.022],[.151,-.006],[.151,.006],[.156,.022],[.138,.05],[.09,.046]],16,{at:[.5,.158,b+.05],axis:[1,0,0]});for(let M of[-1,1])n.lathe("bronze",[[.093,.038],[.075,.03],[0,.034]],14,{at:[.5,.158,b+.05],axis:[M,0,0]});n.drum("gold",[.5,.158,b+.05],.017,.16,{axis:[1,0,0],sides:10})}});let[l,u,f,p]=t.tug;n.block("gold",...o(0,1.066,.004),.3,.056,.014,.004,{spin:a}),e.add("ink",new bt(.29,.046),{matrix:new He().makeRotationY(Qe),spin:a,at:o(0,1.066,.0125)}),du(e,l,u,f,p),n.bake=null,n.frame.identity(),e.frame.identity()}function du(n,e,t,i,r){let{uv:s}=n.last().attributes;for(let o=0;o<s.count;o++)s.setXY(o,Ye(e,i,s.getX(o)),Ye(t,r,s.getY(o)))}function wM(n,e,t){let i=new He().makeTranslation(-6,0,6.6);n.frame.copy(i),e.frame.copy(i),n.bake=(o,a)=>[(.4+.6*hn(o.y,.1,1))*(.72+.28*hn(a.y,-1,.3)),1],n.block("steel",0,.1,0,1.56,.2,1.36,.02),n.block("gold",0,.2,0,1.5,.014,1.3,.004),n.block("steel",0,.204,0,1.45,.012,1.25,0,{shade:.6});for(let o=-6;o<=6;o++)n.block("dark",o*.11,.211,-.5,.07,.008,.28,.002);n.both(()=>{for(let o of[-.6,.6])n.block("steel",.735,1.2,o,.07,2,.075,.01),n.block("gold",.735,.25,o,.1,.09,.1,.01),n.plate("steel",[[0,0],[-.17,0],[0,-.17]],.02,.003,{at:[.71,2.14,o]});for(let o of[.55,2.18])n.block("steel",.735,o,0,.055,.06,1.2,.008);n.rod("gold",[.72,1.02,-.56],[.72,1.02,.56],.02)});for(let o of[-.6,.6])n.block("steel",0,2.18,o,1.54,.075,.08,.01);n.rod("gold",[-.7,2.03,.3],[.7,2.03,.3],.034,16);for(let[o,a]of[-.48,0,.48].entries()){let c=[[.21,.2,.17],[.23,.205,.175],[.9,.205,.175],[1.36,.205,.175],[1.45,.19,.16],[1.52,.14,.112],[1.545,.05,.045],[1.55,.001,.001]],l=[0,1,2].map(v=>Qo(ht(0,1,c.length-1),c.map(b=>b[v]))),u=(v,b)=>{let M=Math.max(l[1](b),.001),A=Math.max(l[2](b),.001),[S,w]=fu(v,M-.11,.11);return[a+S,l[0](b),.02+w*A/.11]};n.patch("navy",u,os,[0,1,2,3,3.5,4,4.5,5,5.5,6,7].map(v=>v/7),{flip:!0,uv:(v,b,[M,A,S])=>[M+S,A]});for(let v of[.33,1.3])n.patch("gold",(b,M)=>{let[A,S]=fu(b,.098,.114+.008*Math.sin(Qe*M));return[a+A,v+(M-.5)*.024,.02+S*1.57]},os,3,{flip:!0});let f=[a,1.74,-.3],p=[0,0,-1];n.rod("bronze",[a,1.53,.02],[a,1.74,.02],.036,14),n.drum("gold",[a,1.565,.02],.052,.035),n.lathe("bronze",[[0,-.36],[.05,-.36],[.06,-.3],[.09,-.12],[.13,-.06],[.138,0]],20,{at:f,axis:p}),n.lathe("gold",[[.138,-.005],[.156,.004],[.162,.022],[.156,.042],[.14,.05],[.125,.036]],36,{at:f,axis:p}),n.lathe("dark",[[.126,.042],[.118,-.012]],28,{at:f,axis:p,shade:.55}),e.lathe("glass",[[.127,.04],[.085,.056],[0,.064]],24,{at:f,axis:p,lamp:.035}),n.lathe("cream",[[.119,-.012],[0,-.012]],28,{at:f,axis:p,shade:.8}),e.add("ink",new ki(.117,32).rotateY(Qe),{at:[a,1.74,-.2895]}),du(e,...t.dial);let h=[.72,-2.2,.35][o],g=v=>[a+v*Math.sin(h),1.74+v*Math.cos(h),-.312];n.rod("void",g(-.03),g(.088),.0032,5),n.drum("gold",[a,1.74,-.313],.011,.014,{axis:p,sides:12}),n.hose("bronze",[[a+.1,1.7,-.14],[a+.15,1.62,-.1],[a+.16,1.5,-.06],[a+.15,1.4,0]],.011,{steps:8,sides:5});let x=a-.11,m=[.24,.03,.17][o];for(let v of[.93,1.235])n.drum("gold",[x,v,-.185],.027,.04,{sides:12}),n.rod("gold",[x,v,-.185],[x,v,-.13],.014,8);n.rod("void",[x,.945,-.176],[x,1.22,-.176],.009,6),n.rod("fuel",[x,.945,-.187],[x,.945+m,-.187],.0115,8,{shade:.8}),e.rod("glass",[x,.945,-.187],[x,1.22,-.187],.018,10,{lamp:.14});let d=a+.075;n.patch("primer",(v,b)=>[d+.012+.085*b*(1+.13*Math.sin(4*v+o))*Math.sin(v),1.06+.15*b*(1+.1*Math.sin(5*v+2*o))*Math.cos(v),-.1575],ht(0,2*Qe,22),1),n.patch("bare",(v,b)=>[d+.015+.055*b*(1+.16*Math.sin(3*v+o))*Math.sin(v),1.08+.1*b*(1+.12*Math.sin(5*v+o))*Math.cos(v),-.1585],ht(0,2*Qe,22),1),n.block("dark",d,.955,-.2,.09,.09,.09,.012),n.lathe("gold",[[.03,0],[.046,.05],[.05,.06],[.043,.062]],14,{at:[d,.945,-.21],axis:[0,1,-.28]}),n.hose("silver",[[d,.95,-.215],[d,1.03,-.24],[d,1.1,-.262],[d,1.15,-.29]],.0185,{steps:6,sides:8}),n.hose("steel",[[d,1.1,-.262],[d,1.155,-.292],[d,1.18,-.34],[d,1.165,-.4]],.031,{steps:9,sides:8,swell:v=>1.05-.25*Math.abs(v-.45)}),n.hose("gold",[[d,1.1,-.29],[d,1.075,-.33],[d,1.085,-.385],[d,1.14,-.405]],.0065,{steps:9,sides:4}),n.hose("bronze",[[d,1.14,-.315],[d,1.115,-.34],[d,1.115,-.375]],.0075,{steps:8,sides:5});let _=[.33,.29,.34][o],y=[[d,1.155,-.41],[d+.01,1.06,-.46],[d+.025,.72,-.47],[d+.02,_+.03,-.44],[d-.05,_-.035,-.4],[d-.14,_+.02,-.36],[d-.185,.47,-.29],[d-.185,.56,-.2],[d-.185,.57,-.155]];n.hose("rubber",y,.0195,{steps:28,sides:6});for(let[v,b]of[[y[0],[0,-1,-.3]],[y[8],[0,0,-1]]])n.drum("gold",v,.031,.032,{axis:b,sides:6}),n.drum("silver",v.map((M,A)=>M+b[A]*.03),.026,.036,{axis:b,sides:9})}n.block("gold",0,1.42,-.6,1.42,.024,.03,.005),n.block("gold",0,1.42,-.622,.56,.102,.02,.005),e.add("ink",new bt(.54,.084),{matrix:new He().makeRotationY(Qe),at:[0,1.42,-.6335]}),du(e,...t.fuel);let r=(o,a)=>[.03+(o-.5)*.062,.925-a*.115+.006*Math.sin(6*o),-.44+.02*a*a+.01*o];n.patch("cream",r,3,5,{lamp:.9}),n.patch("cream",r,3,5,{flip:!0}),n.hose("bronze",[[.03,.92,-.44],[.045,.99,-.42],[.07,1.075,-.35]],.0022,{steps:8,sides:4});for(let o=0;o<4;o++)n.block("seam",.034,.885-o*.018,-.4395+.002*o,.044-.012*(o===3),.0024,.002,5e-4);let s=[.7,1.62,-.655];n.block("dark",s[0],s[1],s[2]+.012,.1,.17,.03,.01);for(let o=-2;o<=2;o++)n.block("void",s[0],s[1]+.035+o*.013,s[2]-.004,.06,.005,.006,.001);n.drum("dial",[s[0],s[1]-.045,s[2]-.004],.0085,.01,{axis:[0,0,1],sides:12}),n.hose("gold",[[s[0],s[1]-.1,s[2]+.02],[s[0],s[1]-.115,s[2]-.01],[s[0],s[1]-.1,s[2]-.02]],.006,{steps:8}),n.lathe("dark",[[0,-.05],[.017,-.046],[.02,-.01],[.026,.012],[.032,.03],[.032,.05]],18,{at:[s[0],s[1]-.16,s[2]+.005],axis:[0,1,-.15]}),n.lathe("silver",[[.032,.046],[.033,.062],[.024,.078],[0,.084]],18,{at:[s[0],s[1]-.16,s[2]+.005],axis:[0,1,-.15]}),n.hose("rubber",ht(0,1,84).map(o=>{let a=[Ye(s[0],.725,o),Ye(s[1]-.212,.72,o)-.13*Math.sin(Qe*o),Ye(s[2]+.01,-.63,o)],c=o*2*Qe*15;return[a[0]+.013*Math.cos(c),a[1],a[2]+.013*Math.sin(c)-.012]}),.0036,{steps:112,sides:3}),n.plate("steel",[[-.7,2.08],[-.6,2.14],[-.56,2.14],[-.56,2.08]],1.24,.005,{plane:"zy"}),n.block("warm",0,2.083,-.625,1.1,.014,.05,.004,{shade:.55}),n.bake=null,n.frame.identity(),e.frame.identity()}var ss=[5.25,7,8.75,10.5,12.25],Pd=n=>[[7.77,0],[7.77,2.3],[7.3-.34*n,3.45-.05*n],[6.95-.62*n,4.32-.16*n],[6-.75*n,4.8-.24*n],[1.95-.1*n,5.95-.5*n],[0,5.95-.5*n]];function SM(n,e,t){n.block("wall",0,3.15,14.12,16.2,6.3,.18,0,{shade:.2}),n.block("wall",0,6.39,9,16.2,.18,10.2,0,{shade:.28}),n.both(()=>{n.block("wall",8.09,3.15,9,.18,6.3,10.2,0,{shade:.3});for(let[x,m]of ss.entries()){let d=Pd(x/(ss.length-1)),_=(S,w,E)=>(.34+.66*hn(w,7.5,1.2))*(1-.35*hn(E,.1,.5)),y=[[.52,-.1,"web"],[.18,-.1,"web"],[.18,-.21,"steel"],[.045,-.21,"gold"],[.02,-.21,"gold"],[0,-.19,"steel"],[0,-.06,"gold"],[0,-.045,"void"],[0,.045,"gold"],[0,.06,"steel"],[0,.19,"gold"],[.02,.21,"gold"],[.045,.21,"steel"],[.18,.21,"web"],[.18,.1,"web"],[.52,.1]];n.beam(d,y,{shade:_,at:[0,0,m],lamp:.02});for(let S of[2,3,4]){let[w,E]=d[S];n.bolt("bronze",[w+.11,E+.06,m-.21],.045,.02,[0,0,-1],{shade:.7})}if(n.block("steel",7.69,.62,m,.16,1.24,.5,.03,{shade:.75,lamp:.15}),n.block("gold",7.608,1.2,m,.012,.03,.44,.002,{shade:.8}),n.block("void",7.606,.74,m,.012,.62,.13,.002),n.block("service",7.601,.74,m,.012,.54,.045,.003),n.block("gold",7.6,.74,m,.016,.02,.14,.002),x===ss.length-1)continue;let v=m+.875,b=S=>1.1*Math.exp(-Math.abs(S-2.55)*1.25);n.patch("panel",(S,w)=>[7.93,Ye(.46,2.72,S),v+(w-.5)*1.3],6,4,{shade:(S,w)=>.35+.4*S,lamp:.5,uv:(S,w,[,E,T])=>[T,E]});let{tone:M}=n.last().attributes,{position:A}=n.last().attributes;for(let S=0;S<M.count;S++){let w=1-Math.min(1,Math.abs(A.getZ(S)-v)/.72)**2*.65;M.array[4*S+2]=255*ni(b(A.getY(S))*w,0,1)}for(let S of[-.68,.68])n.block("steel",7.92,1.6,v+S,.07,2.3,.07,0,{shade:.5,lamp:.12});for(let S of[-.44,.44])n.block("bronze",7.922,1.45,v+S,.012,1.5,.014,.002,{shade:.8,lamp:.4});n.block("void",7.925,1.02,v,.012,.26,.52,0);for(let S=0;S<5;S++)n.block("steel",7.918,.93+S*.046,v,.014,.012,.5,.002,{shade:.8,lamp:.3});n.block("steel",7.52,2.86,v,.84,.1,1.36,0,{shade:.6}),n.block("gold",7.095,2.88,v,.014,.035,1.34,.003,{shade:.9}),n.block("dark",7.5,2.79,v,.5,.05,.9,0,{shade:.6}),n.block("service",7.5,2.762,v,.07,.012,.62,.003);for(let S of[-.62,-.31,0,.31,.62])n.rod("gold",[7.12,2.9,v+S],[7.12,3.36,v+S],.011,4,{shade:.8});for(let S of[3.12,3.36])n.rod("gold",[7.12,S,v-.69],[7.12,S,v+.69],S>3.2?.017:.009,6,{shade:.9});for(let S of[-.4,.4])n.plate("steel",[[7.95,2.8],[7.2,2.8],[7.95,2.4]],.035,.004,{at:[0,0,v+S],shade:.5,lamp:.2})}n.block("steel",7.88,.225,9,.22,.45,9.7,.012,{shade:.55}),n.block("gold",7.77,.44,9,.012,.022,9.7,.003,{shade:.8});for(let x of[.7,.96])n.rod("gold",[7.8,x,4.3],[7.8,x,13.7],.014,8,{shade:.7,lamp:.1});let h=44;((x,m)=>n.patch("wall",(d,_)=>[Math.round(d*h*2)%2?7.99:7.9,Ye(x,m,_),Ye(4.2,13.95,d)],h*2,2,{shade:(d,_)=>(Math.round(d*h*2)%2?.12:.75)*(1-.8*_),normal:()=>[-.94,0,-.34],flip:!0}))(2.95,6.2);for(let x=0;x<ss.length-1;x++){let m=Pd(x/4),d=Pd((x+1)/4);for(let _ of[3,4,5]){let y=_===5?.3:.26;n.rod(_===4?"steel":"dark",[m[_][0]+.1,m[_][1]+y,ss[x]],[d[_][0]+.1,d[_][1]+y,ss[x+1]],_===4?.045:.07,6,{shade:.6})}n.rod("bronze",[m[5][0]-.7,m[5][1]+.22,ss[x]],[d[5][0]-.7,d[5][1]+.22,ss[x+1]],.022,6,{shade:.7})}});let i=44,r=5.6,s=h=>1.25*Math.exp(-h*.95);n.patch("wall",(h,g)=>{let x=Math.round(h*i*2);return[Ye(-r,r,h),Ye(.02,5.9,g),x%2?14.02:13.93]},i*2,[0,.06,.14,.25,.4,.6,1],{normal:h=>{let g=Math.round(h*i*2)%2?.3:-.3;return[g,0,-Math.sqrt(1-g*g)]},shade:(h,g)=>(Math.round(h*i*2)%2?.2:.9)*(1-.72*g)});{let{tone:h,position:g}=n.last().attributes;for(let x=0;x<h.count;x++)h.array[4*x+2]=255*ni(s(g.getY(x)),0,1)*(h.array[4*x+1]>60?1:.3)}let o=(h,g)=>[[h,-.02,g],[h*.6,-.034,g],[-h*.6,-.034,g],[-h,-.02]],a=(h,g)=>.55+.45*Math.exp(-g*.5);n.both(()=>{for(let[g,x]of[[.022,[[.12,.1],[.12,3.05],[.46,3.4],[.46,3.75],[.9,4.06],[3.95,4.06]]],[.014,[[.27,.1],[.27,2.55],[.8,3.05],[.8,3.42],[1.22,3.72],[3.7,3.72],[4.5,3],[4.5,.1]]],[.014,[[.42,.1],[.42,2.1],[1.14,2.75],[1.14,3.1],[1.5,3.4],[3.45,3.4],[4.16,2.76],[4.16,.1]]],[.026,[[4.85,.1],[4.85,3.2],[3.95,4.06]]]])n.beam(x,o(g,"inlay"),{at:[0,0,13.92],shade:a,lamp:.25});let h=[[5.35,0],[5.35,3.5],[4.3,4.5],[1.75,4.98],[0,4.98]];n.beam(h,[[.62,-.02,"web"],[.2,-.02,"web"],[.2,-.1,"steel"],[.03,-.1,"inlay"],[0,-.075,"steel"],[0,.2]],{at:[0,0,13.84],shade:(g,x)=>.3+.5*hn(x,6,.5),lamp:.1}),n.block("wall",6.9,2.9,13.93,2.3,5.8,.06,.01,{shade:.25});for(let g=0;g<4;g++)n.block("steel",1+g*1.18,.17,13.86,.78,.16,.1,.012,{shade:.6}),n.block("service",1+g*1.18,.18,13.806,.5,.035,.012,.003);n.block("inlay",2.72,.3,13.86,5.2,.02,.06,.004,{shade:.9})});let c=5.4,l=13.72,u=(h,g)=>ht(0,16,16).slice(0,-1).map(x=>{let m=x*Qe/8,d=g*(x%2?.765:1);return[h+d*Math.cos(m),c+d*Math.sin(m)]});n.plate("navy",[[-1.86,5.05],[1.86,5.05],[2.16,5.4],[1.86,5.76],[-1.86,5.76],[-2.16,5.4]],.06,.012,{at:[0,0,l+.06],shade:.85});let f=(h,g)=>{let x=[...h,h[0],h[1]];n.beam(x,[[g,0,"gold"],[g*.3,-.022,"gold"],[-g,0]],{at:[0,0,l+.022]})};f([[-1.86,5.05],[1.86,5.05],[2.16,5.4],[1.86,5.76],[-1.86,5.76],[-2.16,5.4]],.02);for(let h of[-1.24,0,1.24])f(u(h,.345),.02),f(u(h,.2),.011);for(let h of[-.62,.62])for(let g of[-1,1])n.beam([[h-.275,c+g*.12],[h-.13,c],[h,c+g*.13],[h+.13,c],[h+.275,c+g*.12]],[[.013,0,"gold"],[0,-.018,"gold"],[-.013,0]],{at:[0,0,l+.02]});n.block("gold",0,4.68,13.74,2.36,.3,.06,.014),n.block("dark",0,4.68,13.71,2.3,.245,.02,.006),e.add("ink",new bt(2.2,.2),{matrix:new He().makeRotationY(Qe),at:[0,4.68,13.697]}),du(e,...t.sign);let p=(h,g)=>ht(0,4,4).map(x=>[h*Math.cos(x*Qe/2+g),h*Math.sin(x*Qe/2+g)]);for(let h of[0,Qe/4])for(let[g,x,m,d,_]of[["gold",.9,1,.05,5.12],["work",.925,.975,.012,5.09]]){let y=p(m*1.05,h),v=p(x*1.05,h);for(let b=0;b<4;b++){let M=[y[b],y[b+1],v[b+1],v[b]];n.plate(g,M,d,.002,{plane:"xz",at:[0,_+(h?.003:0),8.9],lamp:0})}}for(let[h,g]of[[.74,.74],[-.74,.74],[.74,-.74],[-.74,-.74]])n.rod("bronze",[h,5.13,8.9+g],[h*.8,6.3,8.9+g*.8],.012,6)}function TM(n){let a=new Uint8Array(196608),c=(f,p)=>1-hn(f,0,p);for(let f=0;f<256;f++)for(let p=0;p<384;p++){let h=Ye(-7.6,7.6,(p+.5)/384),g=Ye(4.3,13.75,(f+.5)/256),x=1-hn(Math.hypot(h/5.1,(g-9.4)/4.1),.34,1),m=.22+.78*i1(h*.97,.1,9.4+(g-9.4)*.97,.26);for(let[y,v,b]of[[0,8.12,.34],[-1.95,10.55,.46],[1.95,10.55,.46],[-.95,8.18,.3]])m*=1-.8*c(Math.hypot(h-y,g-v),b);for(let[y,v,b,M]of[[4.6,6.6,.56,.42],[-6,6.6,.74,.62]])m*=1-.9*c(Math.hypot(Math.max(0,Math.abs(h-y)-b),Math.max(0,Math.abs(g-v)-M)),.42);let d=Math.max(c(Math.hypot(h-4.6,g-5.3),1.7)*.4,c(Math.hypot(h+6,g-5.5),1.5)*.34),_=2*(f*384+p);a[_]=255*ni(Math.max(x,d),0,1),a[_+1]=255*ni(m,0,1)}let l=new $t(a,384,256,$r);l.magFilter=l.minFilter=St,l.needsUpdate=!0;let u=new ze(new bt(7.6- -7.6,13.75-4.3).rotateX(-Qe/2),new _t({transparent:!0,depthWrite:!1,toneMapped:!1,blending:Nl,blendSrc:Ol,blendDst:Bl,uniforms:{map:{value:l},power:n.power},vertexShader:`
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
      }`}));return u.position.set((-7.6+7.6)/2,.016,(4.3+13.75)/2),u.name="Hangar deck light",u}function AM(){let n=document.createElement("canvas");n.width=n.height=1024;let e=n.getContext("2d"),t={};function i(a,c,l,u,f,p){t[a]=[c/1024,1-(l+f)/1024,(c+u)/1024,1-l/1024],e&&(e.save(),e.beginPath(),e.rect(c,l,u,f),e.clip(),e.translate(c,l),p(u,f),e.restore())}function r(a,c,l,u,f,p=600,h=0){e.font=p+" "+u+"px sans-serif",e.fillStyle=f,e.textBaseline="middle",e.textAlign="center";let g=[...a].reduce((m,d)=>m+e.measureText(d).width+h,-h),x=c-g/2;for(let m of a){let d=e.measureText(m).width;e.fillText(m,x+d/2,l),x+=d+h}}let s=a=>(c,l)=>{e.fillStyle="#0b1d38",e.fillRect(0,0,c,l),e.strokeStyle="#c9924f",e.lineWidth=3,e.strokeRect(6,6,c-12,l-12),r(a,c/2,l*.53,l*.5,"#f3dfba",600,l*.06)};i("sign",0,0,1024,93,(a,c)=>r("BAY  03    /    SURVEY",a/2,c*.54,66,"#ffe0ab",600,9)),i("tug",0,100,620,96,s("TUG   /   02")),i("fuel",0,204,620,96,s("FUEL   /   06")),i("ground",0,310,320,96,(a,c)=>{r("GROUND POWER",a/2,c*.34,33,"#22344fd8",600,2),r("28 V",a/2,c*.76,28,"#22344fd8",600,3)}),i("service",330,310,400,130,(a,c)=>{e.strokeStyle="#22344fc8",e.lineWidth=3,e.strokeRect(5,5,a-10,c-10),r("SERVICE PANEL",a/2,c*.32,36,"#22344fd8",600,2),r("QUARTER TURN TO OPEN",a/2,c*.7,23,"#22344fd8",500,2)}),i("dial",0,450,512,512,a=>{e.translate(a/2,a/2),e.strokeStyle="#3c2a1c",e.lineWidth=2.5,e.beginPath(),e.arc(0,0,178,.75*Qe,2.25*Qe),e.stroke();for(let l=0;l<=40;l++){let u=(-.75+1.5*l/40)*Qe,f=l%5===0;e.lineWidth=f?8:3,e.beginPath(),e.moveTo(214*Math.sin(u),-214*Math.cos(u)),e.lineTo((f?172:193)*Math.sin(u),-(f?172:193)*Math.cos(u)),e.stroke()}e.lineWidth=11,e.strokeStyle="#a5562c",e.beginPath(),e.arc(0,0,150,.75*Qe,.92*Qe),e.stroke();let c=e.createRadialGradient(0,0,130,0,0,256);c.addColorStop(0,"#6b431c00"),c.addColorStop(1,"#6b431c88"),e.fillStyle=c,e.fillRect(-a/2,-a/2,a,a)});let o=new di(n);return o.colorSpace=Lt,o.anisotropy=4,{sheet:o,art:t}}function r1(n){let e=Ym({ivory:[15128766,0,.34,0,.3],navy:[729415,.15,.22,0,.3],gold:[14918487,.8,.27,.2],inlay:[13011528,.8,.44,.3],polished:[16766354,.9,.16,.1],bronze:[9656114,.74,.38,.32],silver:[13028048,.9,.23,.24],steel:[5265510,.72,.38,.38],dark:[1843756,.45,.5,.3],web:[2765378,.6,.42,.45],wall:[1845824,.4,.5,.4],panel:[1321546,.25,.42,.25],void:[197896,0,.9],throat:[1924472,.3,.5,0,0,.75],rubber:[1514016,0,.82],seam:[7035461,.2,.6],bare:[11840672,.75,.38,.5],primer:[9146236,.1,.62],cream:[15325364,0,.72],leather:[7618591,0,.48,0,.1,.3],cabin:[1780290,.1,.7,0,0,.3],boot:[4860952,0,.46,0,.1,.22],service:[16751166,0,.4,0,0,3],warm:[16765594,0,.4,0,0,2.4],work:[16773334,0,.4,0,0,3.2],dial:[16758629,0,.4,0,0,1.7],ion:[8381695,0,.4,0,0,2.4],beacon:[16771528,0,.3,0,0,1.4],power:[12186111,0,.4,0,0,1.2],fuel:[15184474,0,.35,0,0,.3]}),{sheet:t,art:i}=AM(),r=Ym({glass:[795206,.3,.06],ink:[16777215,.05,.5,0,1]}),s={sunrise:{value:1},service:{value:1},power:{value:1}},o={value:new Ue(15128766)};function a(_,y,v,b){return{lampAt:{value:new Xt(..._)},lampTint:{value:new Ue(...y)},lampCone:{value:new Ee(...v)},baked:{value:new Ee(...b)},sunrise:s.sunrise,service:s.service,seamGround:o}}let c=[a([0,5.1,8.7],[2.1,1.76,1.32],[.42,.74],[1,0]),a([4.2,3.9,4.4],[1.9,1.6,1.2],[.3,.7],[1,0]),a([-6.1,3.7,4.7],[1.6,1.36,1.05],[.3,.7],[1,0]),a([0,5.1,8.9],[1.9,1.75,1.55],[-.25,.85],[0,1]),a([0,5.1,8.4],[4.2,3.5,2.6],[.2,.7],[0,0])],l=c.map(_=>_.lampTint.value.clone()),u=$m(e),f=$m(r),p=(_,y,v)=>{_(u,f,i),n.add(u.take(Zm(e,c[y],{bay:!0}),"Hangar "+v))};p(xM,0,"aircraft"),p(EM,1,"rover"),p(wM,2,"pumps"),p(SM,3,"frames"),n.add(f.take(Zm(r,c[4],{bay:!0,overlay:t}),"Hangar glazing and labels")),n.add(TM(s));let{slot:h,paint:g}=e,x=new Ue(16751166),m=new Ue(16730658),d=new Ue;return{update(_,y){let{dawn:v=.5,alert:b=0}=y??{};s.sunrise.value=v<.5?Ye(.06,1,v*2):Ye(1,2.1,v*2-1),s.service.value=1-.8*b,s.power.value=1-.72*b,c.forEach((M,A)=>M.lampTint.value.copy(l[A]).multiplyScalar(1-(A===1?.35:.74)*b)),d.copy(x).lerp(m,b),g[h.service].set(d.r,d.g,d.b,Ye(3,1.1,b)),g[h.work].w=Ye(3.2,.35,b),g[h.warm].w=Ye(2.4,.9,b),g[h.power].w=Ye(1.1,4.2,b),g[h.beacon].w=1.3+.5*Math.sin(_*.9)}}}var ea=6.3,Fd=Math.PI*2;function RM(){return new _t({transparent:!0,depthWrite:!1,side:nn,forceSinglePass:!0,uniforms:{clock:{value:0},flash:{value:0}},vertexShader:`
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
      }`})}function CM(){let n=document.createElement("canvas");n.width=768,n.height=320;let e=n.getContext("2d");if(!e)throw new Error("Could not draw lockdown notice");e.fillStyle="#060e1a",e.fillRect(0,0,768,320),e.fillStyle="#ed4325",e.fillRect(0,0,768,10),e.fillRect(0,310,768,10),e.fillStyle="#ffad57",e.lineWidth=11,e.lineJoin="round",e.strokeStyle=e.fillStyle,e.beginPath(),e.moveTo(98,37),e.lineTo(158,140),e.lineTo(38,140),e.closePath(),e.stroke(),e.fillRect(91,76,14,29),e.fillRect(91,112,14,13),e.textBaseline="middle",e.textAlign="center",e.font="bold 119px Arial, sans-serif",e.fillText("VESPER",458,99,540),e.fillStyle="#ffebcd",e.fillText("LAB SEALED",384,239,708);let t=new di(n);return t.colorSpace=Lt,t.anisotropy=4,new tn({map:t,toneMapped:!1})}function IM(){return new _t({uniforms:{gaze:{value:0},flash:{value:0}},vertexShader:`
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
      }`})}function PM(){let n=[],t=Fd/10;for(let i=0;i<10;i++){let r=new bt(1,1,8,12),s=r.attributes.position;for(let o=0;o<s.count;o++){let a=s.getX(o)+.5,c=s.getY(o)+.5,l=t*(i-1.025*a)+.78*(1-c)**2,u=.253+.146*c,f=.047+.037*c+.024*a+.006*Math.sin(Math.PI*a);s.setXYZ(o,u*Math.cos(l),u*Math.sin(l),f)}r.computeVertexNormals(),n.push(r)}return Ft(n)}function s1(n){let e=new dt;e.name="Vesper lockdown",e.position.z=-3.7,e.visible=!1,n.add(e);function t(E,T,R,C=0,P=0,U=0){let O=new ze(T,R);return O.position.set(C,P,U),E.add(O),O}let i=new rt({color:2178138,metalness:.63,roughness:.26}),r=new rt({color:264984,metalness:.49,roughness:.28}),s=new rt({color:14524764,metalness:.69,roughness:.24}),o=new rt({color:4982534,emissive:16721674}),a=new tn({color:16758340,toneMapped:!1}),c=t(e,new bt(16,ea),RM(),0,0,-.05),l=new dt;e.add(l),t(l,new ct(16,.18,.092),r),t(l,new ct(16,.018,.008),o,0,-.06,.05),t(l,new ct(16,.014,.01),s,0,.079,.05);let u=[],f=[];for(let E=-8;E<8;E++){u.push(new ct(.976,.094,.01).translate(E+.5,.022,.051));for(let T=0;T<3;T++)f.push(new ct(.044,.06,.004).rotateZ(Math.sign(E+.5)*.44).translate(E+.41+T*.09,.022,.058))}t(l,Ft(u),i),t(l,Ft(f),a);let p=l.clone();e.add(p);let h=new dt;t(h,new sr(1.4,.63,.072,2,.036),s),t(h,new bt(1.348,.571),CM(),0,0,.037),h.position.set(-4.17,.86,0);let g=h.clone();g.position.x=-h.position.x,e.add(h,g);let x=new dt;e.add(x);let m=[[0,-.038],[.461,-.038],[.492,-.02],[.51,.038],[.501,.08],[.404,.082],[.392,.031],[0,.031]].map(([E,T])=>new Ee(E,T));t(x,new Hi(m,80),r).rotation.x=Math.PI/2,t(x,new Cs(.4,.495,80),i,0,0,.083);let d=[[.499,.017,.081],[.443,.007,.087],[.407,.016,.105],[.25,.01,.084],[.235,.005,.093]].map(([E,T,R])=>new mn(E,T,8,80).translate(0,0,R));t(x,Ft(d),s),t(x,new mn(.423,.007,6,80),o,0,0,.094),t(x,new Et(.238,.248,.05,64,1,!0),r,0,0,.077).rotation.x=Math.PI/2;let _=new dt;x.add(_);let y=[],v=[];for(let E=0;E<12;E++){let T=E*Fd/12;y.push(new mn(.471,.008,6,9,.29).rotateZ(T+.117)),v.push(new Rs(.021).translate(.47,0,0).rotateZ(T))}t(x,Ft(y),a,0,0,.087),t(x,Ft(v),s,0,0,.088),t(_,PM(),i);let b=new Qt(.24,64,20,0,Fd,0,Math.PI/2);b.rotateX(Math.PI/2).scale(1,1,.52);let M=t(x,b,IM(),0,0,.077),A=0;function S(E,T,R){if(A=nt.clamp(A+(R?1.18:-1.48)*T,0,1),e.visible=A>0,!e.visible)return;let C=nt.smootherstep(A,0,1),P=ea*(1-C),U=Math.min(1,ea*C/.36);l.scale.y=p.scale.y=U,l.position.y=P+.09*U,p.position.y=ea-.09*U,c.position.y=ea-ea*C/2,c.scale.y=C;let O=nt.smoothstep(C,.82,1);h.visible=g.visible=O>0,h.scale.y=g.scale.y=O,x.position.y=3.38+.047*Math.sin(E*1.8),x.scale.setScalar(nt.smoothstep(C,.52,.77)),x.visible=C>.52,_.rotation.z=E*.17+(1-C)*3;let G=.15*(1+Math.cos(4*E))+(1-O)*Math.pow(Math.cos(10*A),4);M.material.uniforms.gaze.value=.21*Math.tanh(2.9*Math.sin(E*1.36)),M.material.uniforms.flash.value=G,o.emissiveIntensity=1.05+G*1.65,c.material.uniforms.clock.value=E,c.material.uniforms.flash.value=G}function w(E){e.rotation.y=E?Math.PI:0}return{update:S,faceLab:w}}var $i=Math.PI,as=14732979,Xn=927565,Ii=2571347,Qs=463647,wn=13797951;function LM(){let e=new Uint8Array(65536);for(let i=0;i<128;i++)for(let r=0;r<128;r++){let s=(r+.5)/128,o=(i+.5)/128,a=.5-.25*Math.cos(2*$i*o),c=Math.abs(Math.abs(2*s-1)-a),l=Math.hypot(Math.abs(2*s-1)-.25,2*Math.min(o,1-o)),u=3*Math.sin(r*419+i*31)*Math.cos(i*19-r*37),f=4*(r+i*128),p=l<.042?1:.65*(1-nt.smoothstep(c,.006,.025));e[f]=12+147*p+u,e[f+1]=37+68*p+u,e[f+2]=78-24*p+u,e[f+3]=255}let t=new $t(e,128,128);return t.colorSpace=Lt,t.magFilter=St,t.minFilter=Dt,t.generateMipmaps=!0,t.wrapT=t.wrapS=Ot,t.needsUpdate=!0,t}function qn(n,e,t,i,r){let s=new dt;return s.name=e,s.position.set(t,i,r),n.add(s),s}function o1(n){let e=qn(n,"Vega",0,0,0),t=new rt({vertexColors:!0,metalness:.41,roughness:.29}),i=new rt({map:LM(),metalness:.29,roughness:.26}),r=new rt({color:15901518,metalness:.73,roughness:.23}),s=new rt({color:200736,metalness:.48,roughness:.16}),o=new rt({color:873062,emissive:3795455,emissiveIntensity:1.85}),a=new tn({vertexColors:!0}),c=new rt({color:10176790,emissive:16749086}),l=new rt({color:15246165,emissive:16747284}),u=new Map;function f(D,z,F,L,V,W,ie=0,oe=0,Y=0){if(z.index){let be=z.toNonIndexed();z.dispose(),z=be}let K=F.isMaterial?F:t;if(K.map||z.deleteAttribute("uv"),z.rotateX(ie).rotateY(oe).rotateZ(Y).translate(L,V,W),K===t){let be=new Ue(F),_e=new Float32Array(z.attributes.position.count*3);for(let Ie=0;Ie<_e.length;Ie+=3)be.toArray(_e,Ie);z.setAttribute("color",new Je(_e,3))}u.has(D)||u.set(D,new Map);let pe=u.get(D);pe.has(K)||pe.set(K,[]),pe.get(K).push(z)}function p(D,z,F,L,V,W,ie,oe,Y,...K){let pe=new sr(W,ie,oe,Y>.075?5:Y>.04?3:Y>.01?2:1,Y);if(z===i){let be=pe.attributes.uv;for(let _e=0;_e<be.count;_e++)be.setXY(_e,be.getX(_e)*3,be.getY(_e)*2)}f(D,pe,z,F,L,V,...K)}function h(D,z,F,L,V,W,ie,oe,Y="y"){let K=W<.012?8:W<.07?16:32;f(D,new Et(W,ie,oe,K),z,F,L,V,Y==="z"?$i/2:0,0,Y==="x"?-$i/2:0)}function g(D,z,F,L,V,W,ie,oe="x"){f(D,new mn(W,ie,6,W>.06?36:24),z,F,L,V,0,oe==="x"?$i/2:0)}function x(D,z,F,L,V,W,ie){let oe=[],Y=[],K=[],_e=$i*W/2,Ie=L-2*W,Ge=V-2*W,B=4*_e+2*(Ie+Ge),q=[0,_e+Ie,2*_e+Ie+Ge,3*_e+2*Ie+Ge,B];for(let[ee,[J,ae]]of ie.entries())for(let se=0;se<37;se++){let ce=Math.floor(se/9),ge=se%9/8,Me=(ce+ge)*$i/2,N=(ce===1||ce===2?-1:1)*(L/2-W),I=(ce%4<2?1:-1)*(V/2-W);if(oe.push(N+(W+ae)*Math.cos(Me),I+(W+ae)*Math.sin(Me),J),Y.push(14*(q[ce]+_e*ge)/B,ee/(ie.length-1)),se&&ee){let X=ee*37+se;K.push(X-37-1,X-37,X,X-37-1,X,X-1)}}let $=new $e;$.setIndex(K),$.setAttribute("position",new Pe(oe,3)),$.setAttribute("uv",new Pe(Y,2)),$.computeVertexNormals(),f(D,$,z,0,F,0)}function m(D,z,F,L,V){let W=new vt;for(let ie=0;ie<16;ie++){let oe=ie*$i/8,Y=ie%2?L*.58:L;W[ie?"lineTo":"moveTo"](Math.sin(oe)*Y,Math.cos(oe)*Y)}W.closePath(),f(D,new zi(W),V,0,z,F)}let d=qn(e,"Pelvis",0,.59,0),_=qn(d,"Breathing chassis",0,.085,0);p(d,Xn,0,.012,0,.325,.138,.214,.06),p(d,Ii,0,.023,0,.332,.032,.22,.015),p(d,wn,0,.024,.111,.072,.03,.009,.004),h(d,Qs,0,.095,0,.111,.121,.08),h(d,wn,0,.097,0,.118,.118,.014),p(_,as,0,.167,0,.39,.274,.278,.094),p(_,i,0,.175,.094,.283,.235,.114,.055),x(_,r,.175,.283,.235,.055,[[.092,-.003],[.099,.003],[.108,.003],[.114,-.004]]),p(_,Ii,0,.167,-.112,.253,.213,.103,.046);for(let D=0;D<4;D++)p(_,Qs,0,.118+D*.031,-.164,.146,.013,.01,.004);h(_,Qs,0,.198,.15,.061,.061,.012,"z"),g(_,r,0,.198,.156,.056,.0045,"z"),m(_,.198,.157,.051,r),m(_,.198,.158,.031,Xn),m(_,.198,.159,.018,o),[[[0,1,.5,0],[.5,0,1,1]],[[0,0,0,1],[0,1,1,1],[0,.5,.8,.5],[0,0,1,0]],[[1,1,0,1],[0,1,0,0],[0,0,1,0],[1,0,1,.47],[1,.47,.56,.47]],[[0,0,.5,1],[.5,1,1,0],[.19,.39,.81,.39]]].forEach((D,z)=>{for(let[F,L,V,W]of D){let ie=(V-F)*.022,oe=(W-L)*.028;f(_,new ct(Math.hypot(ie,oe)+.003,.0045,.003),as,(z-1.5)*.035+(F+V-1)*.011,.098+(L+W)*.014,.152,0,0,Math.atan2(oe,ie))}}),h(_,Ii,0,.313,0,.093,.111,.071),h(_,wn,0,.307,0,.105,.105,.015);let v=qn(_,"Gimbal",0,.342,0);p(v,as,0,.151,-.01,.521,.352,.398,.128),x(v,i,.151,.521,.352,.128,[[-.077,.003],[.027,.003]]);for(let D of[-.077,.027])x(v,r,.151,.521,.352,.128,[[D-.005,-.001],[D-.003,.006],[D+.003,.006],[D+.005,-.001]]);x(v,Xn,.151,.484,.274,.072,[[.05,-.004],[.094,.008],[.14,.011],[.167,.006],[.19,-.019]]),x(v,r,.151,.484,.274,.072,[[.139,.009],[.148,.014],[.169,.012],[.185,.004],[.202,-.008],[.205,-.023],[.2,-.038]]),p(v,s,0,.151,.157,.473,.262,.116,.057),p(v,Xn,0,.15,-.195,.225,.095,.04,.019),p(v,o,0,.151,-.216,.114,.009,.006,.003);let b=qn(v,"Eyes",0,.166,.215),M=qn(v,"Transmitter",0,.075,.215),A=[];for(let D=0;D<=3;D++){let z=qn(M,"Voice lamps",0,.0012*D*D,0);for(let F of D?[-1,1]:[1])p(z,l,F*.012*D,0,0,.008,.007,.005,.0025);A.push(z)}let S=qn(v,"Aerial",.265,.171,-.068);h(S,Ii,0,.073,0,.006,.012,.151),h(S,wn,0,.09,0,.012,.013,.024),h(S,wn,0,.144,0,.015,.008,.019),f(S,new Qt(.015,14,10),l,0,.159,0);let w=[],E=.277;for(let D of[-1,1]){let z=qn(b,"Optic",D*.091,0,0),F=new Ss(.025,.041,6,20,6),L=F.attributes.position,V=new Je(new Float32Array(L.count*3),3);for(let be=0;be<L.count;be++){let Ie=Math.max(0,L.getZ(be)/.025)**2*(1+6*L.getY(be));V.setXYZ(be,.012+.66*Ie**3,.29+2.2*Ie,.56+2.9*Ie)}F.setAttribute("color",V),F.scale(1,1,.33),f(z,F,a,0,0,0),h(v,Ii,D*.25,.146,-.025,.105,.105,.052,"x"),h(v,Xn,D*.28,.146,-.025,.096,.096,.014,"x"),g(v,r,D*.281,.146,-.025,.096,.0075),g(v,r,D*.288,.146,-.025,.071,.003),h(v,Qs,D*.29,.146,-.025,.065,.065,.012,"x"),g(v,r,D*.294,.146,-.025,.055,.005),h(v,r,D*.297,.146,-.025,.031,.031,.01,"x"),h(v,c,D*.302,.146,-.025,.021,.021,.004,"x");for(let be=0;be<8;be++){let _e=be*$i/4;h(v,r,D*.288,.146+.081*Math.sin(_e),-.025+.081*Math.cos(_e),.0045,.0045,.005,"x")}for(let be=-1;be<=1;be++)p(v,Ii,D*.147+be*.018,.124,-.207,.009,.04,.009,.004,0,0,D*.26);let W=qn(_,"Shoulder",D*.229,.222,0),ie=qn(W,"Elbow",0,-.221,0);h(W,Ii,0,0,0,.068,.068,.133,"x"),p(W,Xn,D*.02,.003,0,.124,.148,.167,.057),h(W,wn,D*.081,.006,0,.042,.042,.012,"x"),h(W,Xn,D*.088,.006,0,.032,.032,.009,"x"),h(W,wn,D*.093,.006,0,.015,.015,.005,"x"),p(W,wn,D*.022,0,.083,.045,.009,.004,.002),h(W,Xn,0,-.128,0,.054,.039,.148),h(W,wn,0,-.172,0,.05,.049,.014),h(ie,Ii,0,0,0,.049,.049,.105,"x"),h(ie,Qs,D*.053,0,0,.032,.032,.009,"x"),p(ie,as,0,-.11,0,.114,.151,.126,.042),p(ie,Xn,D*.056,-.11,0,.008,.083,.038,.004),p(ie,wn,D*.061,-.11,0,.004,.059,.008,.002),h(ie,Xn,0,-.18,0,.055,.05,.034),h(ie,wn,0,-.196,0,.05,.05,.009);let oe=qn(ie,"Gripper",0,-.202,0);p(oe,Ii,0,-.038,0,.071,.075,.097,.026),p(oe,Xn,D*.027,-.038,0,.036,.065,.093,.017);for(let be=-1;be<=1;be++)p(oe,as,-D*.008,-.084,be*.031,.046,.058,.026,.012,0,0,-D*.28);p(oe,as,-D*.035,-.047,.045,.031,.061,.032,.014,-.43);let Y=qn(d,"Hip",D*.099,0,0),K=qn(Y,"Knee",0,-E,0),pe=qn(K,"Ankle",0,-E,0);h(Y,Ii,0,-.139,0,.059,.055,.272),p(Y,as,0,-.143,0,.141,.171,.154,.052),h(Y,wn,0,-.215,0,.066,.066,.014),h(K,Qs,0,0,0,.066,.066,.135,"x"),h(K,wn,D*.069,0,0,.045,.045,.008,"x"),h(K,Ii,D*.074,0,0,.035,.035,.01,"x"),p(K,Xn,0,-.022,.047,.119,.107,.07,.034),h(K,Ii,0,-.166,0,.059,.049,.219),p(K,as,0,-.144,0,.143,.176,.148,.042),p(K,Xn,0,-.147,.072,.048,.118,.013,.006),p(K,wn,0,-.147,.08,.007,.098,.004,.002),h(K,wn,0,-.226,0,.066,.065,.016),p(pe,Qs,0,-.071,.036,.17,.038,.264,.018),p(pe,Xn,0,-.039,.036,.17,.055,.26,.026),p(pe,Xn,0,-.012,.029,.164,.093,.236,.045),p(pe,wn,0,-.044,.037,.172,.009,.209,.004),p(pe,wn,0,-.033,.163,.072,.011,.008,.004),w.push({s:D,eye:z,arm:W,elbow:ie,hand:oe,thigh:Y,knee:K,foot:pe})}for(let[D,z]of u)for(let[F,L]of z){let V=Ft(L);D.add(new ze(V,F));for(let W of L)W.dispose()}u.clear();let T=new ze(new bt(1,1),new _t({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 v; void main(){ v=uv-.5; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"varying vec2 v; void main(){ gl_FragColor=vec4(.006,.014,.026,.42*(1.-smoothstep(.0,.5,length(v)))); }"}));T.rotation.x=-$i/2,T.position.y=.003,T.scale.set(1.07,.82,1),e.add(T);for(let D of w)D.contact=T.clone(),D.contact.position.x=D.s*.099,e.add(D.contact);let R=0,C=0,P=.5,U=0,O=0;function G(D,z,F,L){let V=nt.clamp(F,0,4.6),W=nt.clamp(z,0,.1),ie=.87+.43*V,oe=Math.min(.5,.416*ie/Math.max(V,.001));P=nt.damp(P,oe,19,W),R=(R+W*ie*Math.min(1,V*6))%1,C=nt.damp(C,V*oe/ie,19,W),U=nt.damp(U,L?1:0,10,W);let Y=U*(.53+.29*Math.sin(24*D)+.18*Math.sin(33*D));O=nt.damp(O,Y,6,W);let K=C/.416,pe=2*$i*(R+(.5-P)/2),be=Math.cos(pe),_e=Math.sin(pe),Ie=Math.sin(2.38*D);d.position.y=.59+.004*Ie+K*(.005-.013*Math.cos(pe*2)-.092*(.5-P)),_.position.x=.014*_e*K,_.rotation.y=.103*be*K,_.rotation.x=.09*K,v.rotation.y=-.75*_.rotation.y+(.058+.047*U)*Math.sin(1.85*D),v.rotation.x=-.225-_.rotation.x+.11*K+.024*Ie+U*(.049*Math.sin(D*8)+.031*Math.sin(D*4.3)),v.rotation.z=.025*Math.cos(D*1.7)+.078*U*Math.sin(D*3),S.rotation.x=-.54-.43*K+.53*O+.047*Ie+.09*_e*K,S.rotation.z=-.082+.048*U*Math.sin(D*8);let Ge=Math.min(Math.abs(D%4.91-3.71),Math.abs(D%10.1-2.33));b.scale.y=.086+.914*nt.smoothstep(Ge,.017,.108),b.position.x=.009*Math.tanh(3*Math.sin(D*1.61))*(1-.68*U),b.position.y=.166+.007*O+.003*Ie,c.emissiveIntensity=.94+1.4*O,l.emissiveIntensity=1.2+2.3*Y;for(let B=0;B<A.length;B++)A[B].scale.y=1+(4-B)*Y*(.73+.26*Math.sin(D*23-B*1.3));for(let{s:B,eye:q,arm:$,elbow:ee,hand:J,thigh:ae,knee:se,foot:ce,contact:ge}of w){let Me=U*Math.sin(D*3.1+B*.75);q.position.y=.004*Me,q.rotation.z=-B*(.056+.13*O)+.072*Me,q.scale.y=1-.1*K+.12*O+.096*Me;let N=(R+(B<0?.5:0))%1,I=Math.max(0,(N-P)/(1-P)),X=C*(.5-N/P+I*I*(3-2*I)/P),Q=Math.sin($i*I)**2,ue=d.position.y-.09-.109*K*Q,Z=Math.acos(Math.min(1,Math.hypot(ue,X)/(2*E)));ae.rotation.x=-Math.atan2(X,ue)-Z,se.rotation.x=2*Z,ce.rotation.x=-ae.rotation.x-se.rotation.x+.21*Q*K*(1-2*I);let me=1-.65*Q*K;ge.scale.set(.34*me,.49*me,1),ge.position.z=X+.036;let fe=U*(1-K)*(B>0?1:.38);$.rotation.z=B*(.099+.039*K+.062*fe),$.rotation.x=.112+.49*B*be*K-.23*fe+.017*Ie,ee.rotation.x=-.29-.32*K-fe*(.77+.175*Math.cos(D*5)),J.rotation.z=-B*(.092+.131*fe),J.rotation.y=B*fe*(.52+.17*Math.sin(D*4)),J.rotation.x=fe*(.2*Math.sin(D*6)-.18*O)}}return G(0,0,0,!1),{root:e,animate:G}}var a1=2*Math.PI;function DM(){let e=new Uint8Array(1048576),t=117,i=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/2147483648-1;function r(c){let l=512/c,u=Float32Array.from({length:l*l},i);return(f,p)=>{let h=f/c,g=p/c,x=Math.floor(h),m=Math.floor(g),d=(x+1)%l,_=m*l,y=(m+1)%l*l,v=h-x,b=g-m,M=u[_+x]*(1-v)+u[_+d]*v,A=u[y+x]*(1-v)+u[y+d]*v;return M*(1-b)+A*b}}let s=r(64),o=r(8);for(let c=0;c<512;c++)for(let l=0;l<512;l++){let u=4*(512*c+l),f=s(l,c),p=o(l,c);e[u]=128+f*34+p*16+i()*7,e[u+1]=128+f*52+p*30+i()*18,e[u+3]=255}let a=new $t(e,512,512);return a.wrapS=a.wrapT=Ot,a.repeat.set(4,5.5),a.generateMipmaps=!0,a.magFilter=St,a.minFilter=Dt,a.anisotropy=8,a.needsUpdate=!0,a}function FM(n){let e=DM(),t=new rt({color:1910324,metalness:.25,roughness:1,roughnessMap:e,bumpMap:e,bumpScale:.12});return t.onBeforeCompile=i=>{Object.assign(i.uniforms,n),i.vertexShader=i.vertexShader.replace("void main() {",`
      varying vec3 vPlace;
      void main() {`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vPlace = (modelMatrix * vec4(transformed, 1.)).xyz;`),i.fragmentShader=cu(i.fragmentShader.replace("void main() {",`
        uniform float service, siren, sheen;
        varying vec3 vPlace;
        ${au}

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
        reflectedLight.directSpecular = lampGlare + glare / (1. + .8 * glare.r);`)},t}function UM(n){let e=[],t=["main","gate","archive"];function i(s,o,{metal:a=.8,rough:c=.3,service:l=0,siren:u=0,guide:f="",bevel:p=!1}={}){let h=[],g=[],x=p?[-1,-.76,.76,1]:[-1,1];e.push({vertices:h,indices:g,depth:o,color:new Ue(s),finish:[a,c,l/8,u],guide:t.indexOf(f)});function m(y,v){for(let b=0;b<y.length;b++){let M=y[Math.max(0,b-1)],A=y[Math.min(b+1,y.length-1)],S=A.x-M.x,w=A.y-M.y,E=.5*v/Math.hypot(S,w),T=y[b];for(let R of x){let C=o*.001-(p&&Math.abs(R)===1?7e-4:0),P=h.length/3,U=P-x.length;h.push(T.x+R*E*w,C,T.y-R*E*S),b>0&&R!==-1&&g.push(U-1,P-1,P,U-1,P,U)}}}let d=(y,v,b,M,A)=>m([new Ee(y,v),new Ee(b,M)],A);function _(y,v,b,M){let A=new Io(0,-1.6,y,v,b);m(A.getPoints(Math.ceil((b-v)*32)),M)}return{line:d,arc:_,ribbon:m}}function r(){e.sort((h,g)=>h.depth-g.depth);let s=[],o=[],a=[],c=[],l=[];for(let h of e){let g=s.length/3;for(let x of h.vertices)s.push(x);for(let x of h.indices)l.push(g+x);for(let x=0;x<h.vertices.length/3;x++)o.push(h.color.r,h.color.g,h.color.b),a.push(...h.finish),c.push(h.guide)}let u=new $e;u.setIndex(l),u.setAttribute("position",new Pe(s,3)),u.setAttribute("color",new Pe(o,3)),u.setAttribute("finish",new Pe(a,4)),u.setAttribute("guide",new Pe(c,1)),u.computeVertexNormals();let f=new rt({vertexColors:!0,metalness:1,roughness:1,polygonOffset:!0,polygonOffsetUnits:-4});f.onBeforeCompile=h=>{Object.assign(h.uniforms,n),h.vertexShader=h.vertexShader.replace("void main() {",`
        attribute vec4 finish;
        attribute float guide;
        uniform vec3 guides[3];
        varying vec4 vFinish;
        varying vec3 vPlace, vGuide;
        void main() {
          vFinish = finish;
          vGuide = guide < -.5 ? vec3(0.) : guides[int(guide + .5)];`).replace("#include <begin_vertex>",`#include <begin_vertex>
          vPlace = (modelMatrix * vec4(transformed, 1.)).xyz;`),h.fragmentShader=cu(h.fragmentShader.replace("void main() {",`
        uniform float service, siren, sheen;
        varying vec4 vFinish;
        varying vec3 vPlace, vGuide;
        ${au}
        void main() {`).replace("#include <roughnessmap_fragment>","float roughnessFactor = vFinish.y;").replace("#include <metalnessmap_fragment>","float metalnessFactor = vFinish.x;").replace("#include <emissivemap_fragment>",`
          totalEmissiveRadiance += vGuide + diffuseColor.rgb * vFinish.z * 8. * service;
          totalEmissiveRadiance += vec3(1.9, .19, .045) * vFinish.w * siren;`),`
        vec3 glare = (reflectedLight.directSpecular - lampGlare) * (.12 + sheen);
        reflectedLight.directSpecular = lampGlare + glare / (1. + .7 * glare.r);`)};let p=new ze(u,f);return p.receiveShadow=!0,p}return{layer:i,finish:r}}function c1(n){let e=new dt;e.name="Observatory deck",n.add(e);let t={service:{value:1},siren:{value:0},sheen:{value:.05},guides:{value:[new Ue,new Ue,new Ue]}},i=new ze(new bt(16,22).rotateX(-Math.PI/2),FM(t));i.position.z=3,i.receiveShadow=!0,e.add(i);let r=UM(t),s=r.layer(8013094,1,{rough:.34,bevel:!0}),o=r.layer(263948,2,{metal:.3,rough:.6}),a=r.layer(13667395,3,{metal:.92,rough:.27,bevel:!0}),c=r.layer(1845302,3,{rough:.42,bevel:!0}),l=r.layer(2364429,4,{rough:.42}),u=r.layer(16751925,5,{metal:0,rough:.5,service:2.6}),f=r.layer(1181189,5,{metal:0,rough:.7,siren:1}),p=r.layer(0,6,{guide:"main"}),h=Math.PI/2+.34,g=Math.PI/2+a1-.34;s.arc(1.84,h,g,.102),o.arc(1.84,h,g,.074),a.arc(1.84,h,g,.046),a.arc(2.01,h,g,.017);for(let y=1;y<16;y++){let v=Math.PI/2+y*a1/16,b=y===1||y===15?.04:.065;u.arc(1.84,v-b,v+b,.022);for(let M of[-.042,0,.042]){let A=v+M,S=M?1.965:1.906;a.line(S*Math.cos(A),-1.6+S*Math.sin(A),1.998*Math.cos(A),-1.6+1.998*Math.sin(A),M?.01:.017)}}for(let y of[-1,1]){let v=y*.31;s.line(v,.12,v,4.95,.164),o.line(v,.12,v,4.95,.14),a.line(v,.12,v,4.95,.102),l.line(v,.12,v,4.95,.052);for(let S=0;S<8;S++){let w=.14+S*.6;u.line(v,w,v,w+.56,.027),a.line(v+y*.061,w+.565,v+y*.061,w+.595,.008)}p.line(y*.145,.76,0,.63,.042),p.line(y*.42,1.66,y*.8,1.66,.046),o.line(y*.42,1.66,y*.8,1.66,.096);let b=r.layer(0,6,{guide:y<0?"gate":"archive"}),M=new Fn;M.moveTo(y*.91,1.66),M.bezierCurveTo(y*2.18,1.66,y*2.64,1.32,y*2.64,.5),M.lineTo(y*2.64,-2.16),M.bezierCurveTo(y*2.64,-3.52,y*4,-3.4,y*4,-4.6);let A=M.getPoints(24);s.ribbon(A,.112),o.ribbon(A,.084),b.ribbon(A,.043);for(let S of[.33,-1.9])for(let w of[-1,1])b.line(y*2.64+w*.12,S,y*2.64,S-.115,.041);a.line(y*3.45,-4.63,y*4.55,-4.63,.034);for(let S of[-6,-3,0,3,9,12]){let w=y*6.95;s.line(w,S-.96,w,S+.96,.45),o.line(w,S-.93,w,S+.93,.39);for(let E=-11;E<=11;E++){let T=S+E*.08;c.line(w-.193,T,w+.193,T,.04)}}for(let S of[5.2,7.8,10.4,13]){let w=y*3.07;s.line(w,S-.81,w,S+.81,.21),o.line(w,S-.78,w,S+.78,.17),a.line(w,S-.68,w,S+.68,.09),l.line(w,S-.66,w,S+.66,.06),u.line(w,S-.64,w,S+.64,.031),a.line(w,S+.69,w,S+.75,.105)}a.line(y*2.77,4.32,y*2.77,13.95,.045);for(let S=0;S<18;S++){let w=4.5+S*.5;a.line(y*2.745,w,y*(S%4?2.65:2.4),w,.034)}for(let S of[4,8.35,12.6]){o.line(y*3.42,S,y*4.38,S,.24);for(let w=0;w<6;w++){let E=y*(3.49+w*.15);a.line(E,S-.095,E+y*.085,S+.095,.072)}u.line(y*3.45,S-.17,y*4.36,S-.17,.035)}}o.line(-7.7,-3.72,7.7,-3.72,.46),a.line(-7.7,-3.72,7.7,-3.72,.022);for(let y of[-1,1]){a.line(-7.7,-3.72+y*.238,7.7,-3.72+y*.238,.014);for(let v=-19;v<19;v++){let b=v*.4+.2;f.line(b-.08,-3.72+y*.06,b+.08,-3.72+y*.2,.13)}}e.add(r.finish());let x=new Ue(3359568).multiplyScalar(.55),m=new Ue(8908781).multiplyScalar(2);function d(y){["main","gate","archive"].forEach((v,b)=>t.guides.value[b].copy(v===y?m:x))}d(null);function _(y,{dawn:v,alert:b}){let M=Math.max(0,2*v-1);t.service.value=1-.86*b-.15*M,t.siren.value=b,t.sheen.value=.05+.75*M*M}return{setTarget:d,update:_}}var Bn=Math.PI,pu=3424336,Ki=1058889,Sn=396825,l1=15784635,At=15904087,Yn=9982242,Tc=12173001;function mu(n,e,t){let i=document.createElement("canvas");i.width=n,i.height=e;let r=i.getContext("2d");if(!r)return null;t(r);let s=new di(i);return s.colorSpace=Lt,s.anisotropy=4,s}function NM(n){let e=n.createRadialGradient(128,128,12,128,128,167);e.addColorStop(0,"#203e68"),e.addColorStop(1,"#08172e"),n.fillStyle=e,n.fillRect(0,0,256,256),n.translate(128,128),n.strokeStyle="#ae7741",n.lineWidth=1.9;for(let t=0;t<4;t++)n.beginPath(),n.moveTo(0,-128),n.bezierCurveTo(8,-88,40,-74,65,-71),n.lineTo(71,-65),n.bezierCurveTo(74,-40,88,-8,128,0),n.stroke(),n.beginPath(),n.ellipse(0,-118,3.5,9,0,0,2*Bn),n.stroke(),n.rotate(Bn/2)}function BM(n){n.translate(512,512);let e=n.createRadialGradient(0,0,52,0,0,505);e.addColorStop(0,"#804321"),e.addColorStop(.27,"#183753"),e.addColorStop(.86,"#040e1b"),e.addColorStop(1,"#255079"),n.fillStyle=e,n.fillRect(-512,-512,1024,1024),n.strokeStyle="#477299",n.lineWidth=1.2;for(let t=1;t<=8;t++)n.beginPath(),n.arc(0,0,t*55,0,2*Bn),n.stroke();for(let t=0;t<24;t++)n.beginPath(),n.moveTo(0,-76),n.lineTo(0,-441),n.stroke(),n.rotate(Bn/12);for(let t=0;t<315;t++){let i=t*2.399963,r=440*Math.sqrt((t+1)/315),s=t%13===0?3:1.4;n.fillStyle=t%4?"#abd6ed":"#ffd997",n.beginPath(),n.arc(r*Math.cos(i),r*Math.sin(i),s,0,2*Bn),n.fill()}}function h1(n){let e=new rt({vertexColors:!0,metalness:.38,roughness:.32}),t=new rt({vertexColors:!0,metalness:.65,roughness:.23}),i=mu(256,256,NM);i&&(i.wrapS=i.wrapT=Ot,i.repeat.set(7,5));let r=new rt({map:i,color:i?16777215:Ki,metalness:.32,roughness:.25}),s=new rt({color:16733708,emissive:16724992,emissiveIntensity:.26,roughness:.31,metalness:.21}),o=new rt({color:11944454,emissive:16725760,emissiveIntensity:2,roughness:.17}),a=new rt({color:4759499,emissive:3525119,emissiveIntensity:1.5}),c=new rt({color:16759393,emissive:16745998,emissiveIntensity:2.6}),l=[],u=new Map,f;function p(R,C,P,U,O,G=0,D=0){let z=R.index?R.toNonIndexed():R;z!==R&&R.dispose(),z.rotateX(G).rotateZ(D).translate(P,U,O);let F=C===At||C===Yn||C===Tc,L=C.isMaterial?C:F?t:e;if(L.vertexColors){let V=new Ue(C),W=new Float32Array(z.attributes.position.count*3);for(let ie=0;ie<W.length;ie+=3)V.toArray(W,ie);z.setAttribute("color",new Je(W,3))}u.has(L)||u.set(L,[]),u.get(L).push(z)}function h(R,C,P,U,O,G,D,z=0,F=0){p(z?new sr(O,G,D,1,z):new ct(O,G,D),R,C,P,U,0,F)}function g(R,C,P,U,O,G){p(new Et(O,O,G,O>.2?64:O<.04?12:32),R,C,P,U,Bn/2)}function x(R,C,P,U,O,G){p(new mn(O,G,6,O>.25?80:32),R,C,P,U)}function m(R,C,P,U){let O=[];for(let z=0;z<=16;z++){let F=z*Bn/8,L=U*(z%2?.25:z%4?.73:1);O.push([L*Math.cos(F),L*Math.sin(F),0])}let G=[];for(let z=0;z<16;z++)G.push(0,0,U*.25,...O[z],...O[z+1]);let D=new $e;D.setAttribute("position",new Pe(G,3)),D.setAttribute("uv",new Je(new Float32Array(G.length/3*2),2)),D.computeVertexNormals(),p(D,At,R,C,P)}function d(R,C,P,U,O,G,D,z=!1){let F=Math.round(1024*O/U),L=mu(1024,F,V=>{V.fillStyle=z?"#ffe8b9":"#061221",V.fillRect(0,0,1024,F),V.strokeStyle=z?"#7f4217":"#bf873e",V.lineWidth=3,V.strokeRect(8,8,1008,F-16),V.fillStyle=z?"#152432":"#f5ead4",V.font="bold "+Math.round(F*.42)+"px sans-serif",V.fillText(G,38,F*.49,948),V.fillStyle=z?"#8b3011":"#92f3ed",V.font="bold "+Math.round(F*.23)+"px monospace",V.fillText(D,40,F*.83,944)});L&&p(new bt(U,O),new tn({map:L,toneMapped:!1}),R,C,P)}function _(R,C,P){f=new dt,f.name=C,f.rotation.y=-R*Bn/2,f.position.set(R*7.96,0,-1),n.add(f),h(Sn,0,1.48,.17,2.82,2.96,.34,.13),h(Ki,0,1.76,.32,2.68,2.26,.21,.1),h(Sn,0,1.69,.411,2.48,1.98,.08,.04),p(new bt(2.42,1.92),r,0,1.73,.453),h(Sn,0,.12,.53,2.68,.24,1.04,.065),h(Yn,0,.191,.545,2.71,.074,1.048,.025),h(Ki,0,.43,.56,2.73,.466,1.04,.07),h(pu,0,.71,.58,2.85,.13,1.116,.04),h(At,0,.719,1.141,2.77,.038,.018),h(c,0,.657,1.119,2.58,.011,.012),h(At,0,.43,1.08,1.94,.38,.06,.026),d(0,.43,1.113,1.83,.303,C,P),h(Ki,0,2.805,.51,2.83,.23,.94,.075),h(Yn,0,2.82,.976,2.69,.12,.029,.012),h(Sn,0,2.82,.989,2.62,.08,.019),h(At,0,2.728,.965,2.68,.021,.028);for(let U=-2;U<=2;U++)h(c,U*.522,2.82,1,.403,.023,.013);for(let U of[-1,1]){let O=1.305*U;h(pu,O,1.73,.505,.196,1.936,.48,.052),h(At,O,1.73,.735,.148,1.914,.053,.026),h(Ki,O,1.73,.756,.117,1.893,.033,.016),h(Yn,O,1.73,.776,.047,1.39,.018),h(c,O,1.73,.787,.013,1.272,.01),h(At,1.203*U,1.73,.49,.032,1.932,.07),h(Sn,U*1.154,.43,1.075,.235,.285,.023);for(let G=-2;G<=2;G++)h(pu,U*1.154,.43+G*.05,1.097,.211,.02,.03);for(let G of[.919,2.541])g(Sn,O,G,.778,.097,.042),x(At,O,G,.8,.089,.01),m(O,G,.801,.074)}}function y(){for(let[R,C]of u){f.add(new ze(Ft(C),R));for(let P of C)P.dispose()}u.clear()}_(-1,"FLIGHT DATA RECORDER","PORT   /   01     MAGNETIC TAPE TRANSPORT"),h(Yn,0,1.987,.493,2.308,1.17,.08,.039),h(Ki,0,1.987,.524,2.262,1.122,.066,.032),d(0,2.448,.561,1.035,.138,"PORT   /   01","MAGNETIC TAPE TRANSPORT");let v=1.935,b=1.496;for(let R of[-1,1]){let C=R*.637,P=R<0?.328:.245;g(Sn,C,v,.589,.431,.068),x(Yn,C,v,.624,.418,.012),g(6500384,C,v,.674,P,.104);for(let oe=P-.014;oe>.126;oe-=.027)x(3742742,C,v,.726,oe,.003);x(At,C,v,.756,.389,.022),x(Tc,C,v,.762,.353,.009);for(let oe=0;oe<6;oe++){let Y=oe*Bn/3+R*.28,K=-Math.sin(Y),pe=Math.cos(Y);h(At,C+.24*K,v+.24*pe,.75,.066,.296,.03,.012,Y),h(Ki,C+.24*K,v+.24*pe,.765,.038,.214,.009,0,Y),g(l1,C+.389*K,v+.389*pe,.778,.012,.009)}g(Yn,C,v,.754,.119,.063),g(Ki,C,v,.795,.098,.026),x(At,C,v,.807,.086,.009),m(C,v,.81,.071);let U=.365,O=.054,G=U-Math.abs(C),D=b-v,z=Math.atan2(D,G)+Math.acos((P-O)/Math.hypot(G,D)),F=C+R*P*Math.cos(z),L=v+P*Math.sin(z),V=R*(U+O*Math.cos(z)),W=b+O*Math.sin(z);h(9848106,(F+V)/2,(L+W)/2,.674,Math.hypot(F-V,L-W),.009,.088,0,Math.atan2(W-L,V-F)),g(Tc,R*U,b,.647,O,.18);let ie=Bn/2+z;p(new Et(O+.004,O+.004,.088,12,1,!0,R<0?-ie:0,ie),9848106,R*U,b,.674,Bn/2),g(At,R*U,b,.743,.061,.018),g(Sn,R*U,b,.755,.024,.009);for(let oe=0;oe<4;oe++)h(oe===3?c:a,R*(.91+oe*.052),1.513,.563,.033,.062,.018)}h(9848106,0,b-.058,.674,.73,.009,.088),h(Sn,0,1.512,.67,.39,.139,.227,.02),h(At,0,1.512,.788,.29,.063,.021),h(Sn,0,1.512,.799,.237,.029,.01),g(Sn,0,v,.657,.195,.203),g(Yn,0,v,.768,.184,.083),x(At,0,v,.801,.172,.019),g(o,0,v,.865,.143,.142);for(let R of[.829,.877,.925])x(At,0,v,R,.144,.008);p(new Qt(.138,32,18).scale(1,1,.61),o,0,v,.932),x(c,0,v,.999,.084,.01),g(c,0,v,1.012,.042,.014),h(Sn,-.21,.807,.785,1.68,.064,.613,.025),h(s,-.21,1.114,.784,1.59,.555,.55,.052);for(let R of[-1,1]){let C=-.21+R*.622;h(Yn,C,1.114,.784,.107,.568,.564,.02),h(l1,C,1.114,1.068,.074,.519,.017);for(let P of[.903,1.324])g(Sn,C,P,1.079,.026,.015),g(At,C,P,1.089,.018,.012),h(Sn,C,P,1.096,.023,.005,.004,0,R*.68);h(Yn,-.21,1.114+R*.202,1.053,1.073,.024,.026,.01)}h(Sn,-.21,1.113,1.06,1.068,.315,.021,.01),d(-.21,1.113,1.073,1.019,.288,"FLIGHT RECORDER","DO NOT OPEN   /   FR\u201301",!0),h(Yn,.899,.802,.712,.438,.054,.462,.02),h(Ki,.899,1.101,.712,.405,.572,.436,.035),g(Sn,.899,1.197,.948,.137,.04),x(At,.899,1.197,.976,.115,.014);for(let R=-2;R<=2;R++)h(R===2?c:a,.899+R*.053,.925,.939,.032,.068,.02);for(let R of[-.039,.039])for(let C of[-.039,.039])g(Tc,.899+R,1.197+C,.98,.015,.028);y(),_(1,"PLANETARY ORRERY","STARBOARD   /   02     KINETIC SCALE MODEL");let M=1.727;g(Sn,0,M,.467,.931,.032);let A=mu(1024,1024,BM),S=new rt({map:A,metalness:.18,roughness:.38,color:A?13886719:Ki});p(new ki(.912,96),S,0,M,.485),x(Yn,0,M,.488,.911,.028),x(At,0,M,.509,.919,.01),x(At,0,M,.493,.821,.009),x(a,0,M,.488,.807,.003);for(let R=0;R<60;R++){let C=R*Bn/30,P=-.857*Math.sin(C),U=M+.857*Math.cos(C);R%15===0?m(P,U,.488,.032):h(R%5?Tc:At,P,U,.493,.009,R%5?.026:.053,.013,0,C)}for(let R of[-1,1]){let C=R*1.109;h(Yn,C,M,.497,.088,1.691,.091,.028),h(At,C,M,.541,.031,1.598,.016);for(let P of[M-.768,M+.768])g(Yn,C,P,.573,.081,.098),g(Ki,C,P,.629,.065,.025),x(At,C,P,.643,.06,.007),m(C,P,.643,.049)}g(Yn,0,M,.531,.174,.09),x(At,0,M,.567,.167,.014),g(pu,0,M,.644,.093,.147);for(let R=0;R<16;R++){let C=R*Bn/8;h(At,-.143*Math.sin(C),M+.143*Math.cos(C),.607,.015,.074,.067,0,C)}x(At,0,M,.641,.16,.009),p(new Qt(.133,36,24),c,0,M,.8);let w=mu(256,128,R=>{for(let C=0;C<128;C++){let P=.8+.13*Math.cos(.32*C)+.07*Math.sin(C*1.12);R.fillStyle="hsl(0 0% "+Math.round(100*P)+"%)",R.beginPath(),R.moveTo(0,135);for(let U=0;U<=256;U+=2){let O=U*Bn/128;R.lineTo(U,C+Math.sin(C*Bn/128)*(4*Math.sin(2*O)+2*Math.cos(5*O+C*.1)))}R.lineTo(256,135),R.fill()}});function E(R,C,P,U,O,G,D){let z=new mn(1,.006/R,6,120);z.scale(R,C,R),p(z,At,0,M,.8,P);let F=new ze(new Qt(U,32,20),new rt({color:O,map:w,metalness:.19,roughness:.22}));if(U>.08){let L=new ze(new Cs(U*1.24,U*1.57,64),new rt({color:At,metalness:.56,roughness:.29,side:nn}));L.rotation.x=Bn/2,F.add(L);let V=new ze(new mn(U*1.69,.003,6,64),L.material);L.add(V),F.rotation.set(-.36,0,0,"ZXY")}f.add(F),l.push({planet:F,a:R,yRadius:C*Math.cos(P),depth:C*Math.sin(P),speed:G,phase:D,ringed:U>.08})}E(.315,.269,.33,.043,15631189,.65,.5),E(.528,.426,-.352,.062,5753832,.39,2.61),E(.77,.59,.257,.088,15840876,.21,4.16),E(1.012,.763,-.23,.057,12314592,.13,5.95),y();function T(R){for(let C of l){let P=C.phase+C.speed*R,U=Math.sin(P),O=Math.cos(P);C.planet.position.set(C.a*O,M+C.yRadius*U,.8+C.depth*U),C.ringed&&(C.planet.rotation.z=Math.atan2(C.a*U,C.yRadius*O)),C.planet.rotation.y=P*.65}o.emissiveIntensity=2.15+.42*Math.sin(R*2.2)}return T(0),{update:T}}var OM={deck:.5,approved:.5,pair:.5,extra:.5,queue:.46,comparison:.42,gate:.3,trace:.3,proof:.36,contain:.44,outcome:.3,solved:1};function u1(n,e=!1){return e?{dawn:0,alert:1}:{dawn:OM[n]??.5,alert:n==="outcome"?.3:0}}function f1(){let n={dawn:.5,alert:0,homing:0},e=!0,t=(s,o,a,c)=>Math.abs(o-s)<5e-4?o:s+(o-s)*(1-Math.exp(-a*c));function i(s,o,a,c=!1){let l=u1(o,a),u=Number.isFinite(s)?Math.max(0,s):0;return e||c?(n.dawn=l.dawn,n.alert=l.alert):(n.dawn=t(n.dawn,l.dawn,o==="solved"?.34:.8,u),n.alert=t(n.alert,l.alert,3.2,u)),o!=="solved"?n.homing=0:n.homing=c?16:Math.min(16,n.homing+u),e=!1,n}function r(s,o){let a=u1(s,o);return n.dawn===a.dawn&&n.alert===a.alert&&(s!=="solved"||n.homing===16)}return{update:i,settled:r,snap(){e=!0}}}var ra=Math.PI*2,{clamp:xu}=nt,jt=(n,e,t)=>{let i=xu((t-n)/(e-n),0,1);return i*i*i*(i*(6*i-15)+10)};function Ud(n,e=[0,0,0],t=[0,0,0]){let i=n.length-1,r=n.map(()=>[0,0,0]);r[0]=e,r[i]=t;for(let s=1;s<=3;s++){let o=[0],a=[e[s-1]];for(let c=1;c<i;c++){let[l,u,f]=[n[c-1],n[c],n[c+1]],p=1/(u[0]-l[0]),h=1/(f[0]-u[0]),g=2*(p+h)-p*o[c-1];o[c]=h/g,a[c]=(3*((u[s]-l[s])*p*p+(f[s]-u[s])*h*h)-p*a[c-1])/g}for(let c=i-1;c>0;c--)r[c][s-1]=a[c]-o[c]*r[c+1][s-1]}return{knots:n,slopes:r}}function d1({knots:n,slopes:e},t,i,r){let s=n.length-1,o=0;for(;o<s-1&&t>n[o+1][0];)o++;let a=n[o],c=n[o+1],l=c[0]-a[0],u=xu((t-a[0])/l,0,1),f=1-u;for(let p=0;p<3;p++){let h=a[p+1],g=c[p+1],x=e[o][p]*l,m=e[o+1][p]*l;i.setComponent(p,h+u*u*(3-2*u)*(g-h)+u*f*(f*x-u*m)),r&&r.setComponent(p,(6*u*f*(g-h)+f*(1-3*u)*x+u*(3*u-2)*m)/l)}}var ta=[-14,3.5,-23.8],na=8.4,p1=9.75,kM=Ud([[0,-14,3.1,-23.6],[1.3,-13.5,4.5,-20.9],[2.4,-12.1,5.75,-17.8],[3.1,-10.6,5.3,-15.7],[3.8,-6.7,3.1,-12.9],[4.45,-1.5,2.35,-10.1],[5.15,3.1,2.75,-6.6],[5.78,3.45,2.75,-2.9],[6.35,1.6,2,-.72],[6.9,-.7,1.8,-.62],[7.5,-2.85,2.4,-1.75],[7.97,-1.95,2.45,-3.8],[na,-.1,1.85,-3.75],[8.8,.1,1.7,-2.9]],[0,.8,1.6],[0,0,1.6]);function Ac(n,e,t,i){let r=Math.max(0,e),s=2.7*(1.12-.24*e),o=.16+3.25*r**1.6,a=t/Math.hypot(s,o);return i.set(n*(.3+2.7*e*(1.12-.12*e)+a*o),1.64+.16*e+1.25*r**2.6-a*s,-3+.5*e)}function HM(n,e,t){let{x:i,y:r,z:s}=t,o=(1-e)**2,a=2*e*(1-e),c=e*e;return t.set(o*i+a*(.7*i+n*.09)+c*n*.3,o*r+a*(.35*r+1.24)+c*1.9,o*s+a*(.7*s-.87)-c*2.9)}function zM(){let n=[[0,1.62],[0,1.18],[0,.66],[0,.1],[-.2,-.5],[.2,-.5],[-.48,-1.2],[.48,-1.2]];for(let e of[-1,1]){for(let t=1;t<=7;t++){let i=t/7;n.push([e*(.26+2.6*i),.82+.62*Math.sin(Math.PI*Math.min(1,i*1.15))-1.05*i*i])}for(let t=1;t<=4;t++){let i=t/5;n.push([e*(.34+2.5*i),.2+.5*Math.sin(Math.PI*i)-.82*i*i])}}return n}function VM(n){let e=n.length,t=L=>e>1?L/(e-1):0,i=n.map((L,V)=>V).sort((L,V)=>n[V].feather-n[L].feather||n[L].t-n[V].t||n[L].sign-n[V].sign),r=[],s=0;i.forEach((L,V)=>{if(V){let W=n[i[V-1]],ie=n[L];W.feather!==ie.feather?s+=2:W.t!==ie.t?s+=1.15:s+=.42}r.push(s)});let o=r.map(L=>11+2.9*L/Math.max(1,s)),a=zM(),c=a.map((L,V)=>V),l=i.map(L=>{let V=n[L].sign,W=c.findIndex(ie=>a[ie][0]*V>0);return W<0&&(W=0),a[c.length?c.splice(W,1)[0]:0]}),u=L=>L*2.399963,f=i.map((L,V)=>.08+1.05*(V*.618034%1)),p=new H,h=new H,g=new H,x=new H,m=new H,d=new H,_=new H,y=(L,V)=>(1-t(L))*.85*jt(3.9,7,V);function v(L,V,W){let ie=V-y(L,V);d1(kM,ie,p,h),h.normalize(),g.set(-h.z,0,h.x).normalize(),x.crossVectors(g,h);let oe=jt(2.75,4.75,V),Y=.98;d.set(0,1,0).lerp(h,oe).normalize(),m.set(.825,0,-.565).multiplyScalar(1-oe).addScaledVector(g,oe*Math.cos(Y)).addScaledVector(x,-oe*Math.sin(Y)),m.addScaledVector(d,-m.dot(d)).normalize(),_.crossVectors(m,d);let[K,pe]=l[L],be=Math.abs(K)/2.86,_e=be*(.2+.5*Math.sin(ra*.74*V-1.15*be+1)),Ie=.92*K*Math.cos(_e),Ge=.92*Math.abs(K)*Math.sin(_e),B=.62-.3*jt(5.2,6.3,ie)+.2*jt(7,7.6,ie)-.36*jt(7.7,na,ie),q=u(L)+1.5*ie,$=.35+.65*(L*.7548777%1),ee=.1*Math.sin(ra*(1.05*ie+L*.381966%1))*(1-jt(7.7,na,ie)),J=B*$*Math.cos(q),ae=.72*B*$*Math.sin(q)+ee,se=jt(3.9,5.5,V),ce=1-se;W.copy(p).addScaledVector(m,Ie*ce).addScaledVector(d,(pe+Ge*(1-oe))*ce).addScaledVector(_,Ge*oe*ce).addScaledVector(g,J*se).addScaledVector(x,ae*se);let ge=f[L],Me=jt(ge,2.7,V);if(Me<1){let N=Math.sin(Math.PI*Me)*(1.1+1.5*(L*.381966%1)),I=u(L)+2.2*Me;W.x=ta[0]+(W.x-ta[0])*Me+N*Math.cos(I),W.y=ta[1]+(W.y-ta[1])*Me+N*Math.abs(Math.sin(I)),W.z=ta[2]+(W.z-ta[2])*Me}return W}let b=new H,M=new H,A=new H,S={[-1]:0,1:0},w=[],E=[],T=[],R=[],C=[],P=[],U=.022,O=i.map(L=>S[n[L].sign]++);i.forEach((L,V)=>{let W=na-1,ie=na+4;for(let se=0;se<40;se++){let ce=(W+ie)/2;ce-y(V,ce)<na?W=ce:ie=ce}let oe=W,Y=o[V],{x:K,y:pe,z:be,sign:_e}=n[L],Ie=(O[V]+.7)/S[_e],Ge=(O[V]%2?-.075:.075)*Ie,B=Math.max(oe+.5,p1-.35*Ie),q=Y-.85-.4*Ie;w.push({sign:_e,w:Ie,aside:Ge,there:B}),E.push(oe),T.push(B),R.push(q);let $=.004,ee=se=>Ac(_e,Ie*se,Ge*se,A).toArray();v(V,oe-$,b),v(V,oe+$,M);let J=M.clone().sub(b).divideScalar(2*$).toArray();v(V,oe,b),Ac(_e,Ie+U,Ge,M);let ae=M.sub(Ac(_e,Ie,Ge,A)).toArray();C.push(Ud([[oe,...b.toArray()],[oe+.42*(B-oe),...ee(.4)],[oe+.7*(B-oe),...ee(.78)],[B,...ee(1)]],J,ae)),Ac(_e,Ie+U*(q-B),Ge,A),P.push(Ud([[q,...A.toArray()],[q+.58*(Y-q),K-_e*.3,pe-.12,be-.5],[Y,K,pe,be]],ae,[_e*.42,.3,.3]))});let G=(L,V)=>jt(T[L]-.5,T[L],V)*(1-jt(R[L],R[L]+.45,V));function D(L,V,W){let{w:ie}=w[L];return W.y+=.15*ie*ie*Math.sin(ra*.6*(V-p1)-1.2*ie)*G(L,V),W}function z(L,V,W,ie){let{sign:oe,w:Y,aside:K,there:pe}=w[L];return Ac(oe,Y+U*Math.max(0,V-pe),K,ie),HM(oe,W,D(L,V,ie))}function F(L,V,W){return V>=o[L]?W.copy(n[i[L]]):V<=E[L]?v(L,V,W):V>=T[L]&&V<=R[L]?z(L,V,0,W):(d1(V<T[L]?C[L]:P[L],V,W),D(L,V,W))}return{count:e,order:i,touch:o,emerge:f,leave:E,arrive:T,part:R,place:F,hold:G,plume:z}}var m1=.18,ia=[.352,-.112];function GM(){let n=[],e=[],t=[],i=[],r=(h,[g,x,m],d,_,y)=>(n.push(...h),e.push(g,x,m-m1*x),t.push(d,_,y),n.length/3-1),s=(...h)=>i.push(...h),o=[[-.435,.106,.002,.002,-.262,.262,.002,.002,.15],[-.365,.122,.007,.007,-.222,.3,.007,.008,.15],[-.3,.132,.015,.015,-.172,.324,.014,.015,.3],[-.275,.136,.032,.031,-.146,.329,.034,.034,.85],[-.232,.137,.042,.041,-.1,.323,.044,.046,1],[-.175,.119,.042,.043,-.082,.265,.047,.05,.95],[-.095,.09,.062,.064,-.066,.19,.074,.074,.9],[.02,.073,.056,.058,-.006,.118,.069,.07,.72],[.13,.08,.034,.035,.072,.05,.042,.044,.5],[.225,.086,.012,.012,.125,-.012,.016,.018,.35]],a=8,c=(h,g)=>{let x=o[Math.max(0,h-1)],m=o[h],d=o[Math.min(o.length-1,h+1)],_=d[g]-x[g],y=d[g+1]-x[g+1],v=Math.hypot(_,y);return Array.from({length:a},(b,M)=>{let A=ra*(M+.5)/a,S=m[g+3]*Math.cos(A);return[m[g+2]*Math.sin(A),m[g+1]+S*_/v,m[g]-S*y/v]})},l=o.map((h,g)=>{let x=c(g,0),m=c(g,4);return x.map((d,_)=>r(d,m[_],0,g<5?1:g===5?.3:0,h[8]))});for(let h=0;h+1<l.length;h++)for(let g=0;g<a;g++){let x=(g+1)%a;s(l[h][g],l[h][x],l[h+1][g],l[h][x],l[h+1][x],l[h+1][g])}let u=r([0,.165,-.262],[0,ia[0],ia[1]],0,1,.7),f=null;for(let h=0;h<=10;h++){let g=h%2?.128:.106,x=d=>r([0,.165+d*(.034-.0022*h),-.262+d*(.055+.009*h)],[0,ia[0]+d*(.05-.0052*h),ia[1]+d*(.045+.0085*h)],-d*g,1+h/10,d<.8?.95:0),m=[x(.7),x(.86),x(1)];if(f){s(u,f[0],m[0]);for(let d=0;d<2;d++)s(f[d],f[d+1],m[d],m[d],f[d+1],m[d+1])}f=m}for(let h of[-1,1]){let g=[[0,.011],[-.01,0],[.01,0],[0,-.011]].map(([y,v])=>r([h*.037,.144+v,-.262+y],[h*.0385,.334+v,-.13+y],0,1,-1));s(g[0],g[1],g[2],g[1],g[3],g[2]);let x=[h*.02,.08,0];s(r(x,[h*.02,.06,-.012],0,0,.2),r(x,[h*.02,.06,.012],0,0,.2),r(x,[h*.024,-.004,-.004],0,0,.2));let m=[[[.004,.09,.17],[.006,.03,.09],.5],[[.03,.088,.2],[.028,.02,.08],.4],[[.012,.08,.35],[.004,-.13,.21],.8],[[.062,.082,.34],[.03,-.13,.196],.3],[[.02,.078,.41],[.003,-.2,.262],.7],[[.13,.07,.56],[.032,-.27,.31],.1]].map(([y,v,b])=>r([h*y[0],y[1],y[2]],[h*v[0],v[1],v[2]],0,0,b));s(m[0],m[1],m[2],m[1],m[3],m[2],m[2],m[3],m[4],m[3],m[5],m[4]);let d=12,_=[];for(let y=0;y<=d;y++){let v=y/d,b=-.12-.1*Math.sin(Math.PI*Math.min(1,v/.42)/2)+.5*Math.max(0,v-.38)**1.35,M=v>.3&&y%2?.8:1,A=.25*(1-.3*v)*(1-v**3.4)*M+.003,S=.15*Math.sin(Math.PI*(.2+.775*v))**.75+.004,w=.082*(1-.74*v*v);_.push([0,.28,1].map(E=>{let T=(.52-E)*S;return r([h*(.03+.47*v),.118+.02*(1-v)*Math.sin(Math.PI*E),b+A*E],[h*(w-.036*(2*E-.9)**2),.235-.3*v-.55*T,-.052+.25*v-.835*T],1+E,v,1-.3*v)}))}for(let y=0;y<d;y++)for(let v=0;v<2;v++)s(_[y][v],_[y+1][v],_[y][v+1],_[y+1][v],_[y+1][v+1],_[y][v+1])}let p=new $e;return p.setIndex(i),p.setAttribute("position",new Pe(n,3)),p.setAttribute("closed",new Pe(e,3)),p.setAttribute("mark",new Pe(t,3)),p}var WM=()=>new _t({transparent:!0,depthWrite:!0,side:nn,forceSinglePass:!0,vertexShader:`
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
        vec2 fan = vec2(${ia[0]}, ${ia[1]}) - mark.x * vec2(cos(a), sin(a));
        still.yz = mix(still.yz, vec2(fan.x, fan.y - ${m1} * fan.x), crest);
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
      color += vec3(1.,.5,.11) * (1.05 * rim + .7 * shine * (.3 + tone));
      color = leaf.z < -.5 ? vec3(.004,.005,.012) : color * glow;
      gl_FragColor = vec4(color, 1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`}),cs=12;function XM(n){let e=n*2,t=e*4+n*(cs+1)*2,i=new Float32Array(t*3),r=[],s=[[-1,-1],[1,-1],[1,1],[-1,1]],o=0;for(let c=0;c<e;c++){r.push(o,o+1,o+2,o,o+2,o+3);for(let[l,u]of s)i.set([l,u,c<n?0:1],o++*3)}for(let c=0;c<n;c++)for(let l=0;l<=cs;l++){l<cs&&r.push(o,o+1,o+2,o+1,o+3,o+2);for(let u of[-1,1])i.set([u,1-l/cs,2],o++*3)}let a=new $e;a.setIndex(r),a.setAttribute("shape",new Je(i,3));for(let[c,l]of[["position",3],["along",3],["power",2]]){let u=new Je(new Float32Array(t*l),l);u.setUsage(Bs),a.setAttribute(c,u)}return a}var qM=()=>new _t({transparent:!0,depthWrite:!1,side:nn,forceSinglePass:!0,blending:Fs,vertexShader:`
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
    }`});function g1(n,e){let t=VM(e),{count:i,order:r,touch:s,emerge:o,place:a,hold:c,plume:l,arrive:u}=t,f=new dt;f.name="Thirty birds",f.visible=!1,n.add(f);let p=GM(),h=new Xr(new Float32Array(i*4),4);h.setUsage(Bs),p.setAttribute("pose",h);let g=new br(p,WM(),i);g.instanceMatrix.setUsage(Bs);let x=new ze(XM(i),qM());g.renderOrder=2,x.renderOrder=3,g.frustumCulled=x.frustumCulled=!1,f.add(g,x);let{position:m,along:d,power:_}=x.geometry.attributes,y=new H,v=new H,b=new H,M=new H,A=new H,S=new H,w=new He,E=new Wt,T=new H,R=r.map(z=>{let{sign:F}=e[z],L=.34;return M.set(F*Math.cos(L),0,Math.sin(L)),S.set(-M.z,0,M.x),A.crossVectors(S,M),new Wt().setFromRotationMatrix(w.makeBasis(S,A,M.negate()))}),C=r.map((z,F)=>{let{sign:L}=e[z];return M.subVectors(l(F,u[F],0,b),l(F,u[F],.05,v)).normalize(),A.set(-M.y*L,M.x*L,0).multiplyScalar(.55),A.z+=.84,S.crossVectors(M,A).normalize(),A.crossVectors(S,M),new Wt().setFromRotationMatrix(w.makeBasis(S,A,M.negate()))});function P(z,F){return a(z,F-.05,v),a(z,F+.05,b),M.subVectors(b,v),A.copy(v).add(b).addScaledVector(y,-2).multiplyScalar(.8/(.05*.05)),A.y+=9.8,M.lengthSq()<1e-8?E.copy(R[z]):(M.normalize(),S.crossVectors(M,A).normalize(),A.crossVectors(S,M),E.setFromRotationMatrix(w.makeBasis(S,A,M.negate())))}function U(z,F,L,V,W){for(let ie=0;ie<W;ie++)m.setXYZ(z+ie,F.x,F.y,F.z),_.setXY(z+ie,L,V)}function O(z){for(let F=0;F<i;F++){let L=s[F],V=z-L;a(F,z,y);let W=jt(o[F],o[F]+.7,z),ie=jt(L-.2,L+.9,z),oe=jt(-6.8,-11.5,y.z),Y=c(F,z),K=(.184+.03*(F*.7548777%1))*W*(1+.75*oe+.2*Y);P(F,z).slerp(C[F],Y).slerp(R[F],jt(L-.42,L,z)),w.compose(y,E,T.setScalar(K)),g.setMatrixAt(F,w);let pe=jt(L-.85,L-.3,z),_e=(.12+.62*jt(-.55,.35,Math.sin(ra*(.46*z+F*.618034%1))))*(1-pe)+.8*pe,Ie=ra*((4.5+.7*(F*.381966%1))*z+F*.7548777%1),Ge=.13+.3*pe,B=jt(L-.02,L+.42,z),q=Math.sin(Math.PI*xu((z-14-.35*F/i)/1.65,0,1))**2,$=V>0?Math.exp(-3.4*V)*jt(0,.12,V):0,ee=1.7+2.2*oe+.1*Y,J=jt(.38,.72,V)*(1-jt(.95,1.6,V));h.setXYZW(F,Ge+_e*Math.sin(Ie),Ge*.7+_e*1.15*Math.sin(Ie-.95),e[r[F]].sign*(B+J),ee+(1.3-ee)*ie+.9*$+.9*q);let ae=W*(.42+1.58*oe),se=xu(V/.6,0,1);U((i+F)*4,y,V>0?.8*(1-se)**3*jt(0,.15,se):0,.03+.08*(1-(1-se)**2),4),y.y+=K*(.1+.1*ie),U(F*4,y,ae+(.26-ae)*ie+.7*$+.5*q,.1+.05*q,4);let ce=i*8+F*(cs+1)*2,ge=W*(.95+1.1*oe+.75*Y)*(1-jt(L-.35,L+.2,z)),Me=.009+.012*oe;a(F,z+Me,b);for(let N=0;N<=cs;N++){a(F,z-Me*N,y),Y>0&&y.lerp(l(F,z,.52*N/cs,v),Y),b.sub(y);let I=ge*(1-Y*(1-Math.sin(Math.PI*N/cs)));for(let X=ce+N*2;X<ce+N*2+2;X++)m.setXYZ(X,y.x,y.y+.018,y.z),d.setXYZ(X,b.x,b.y,b.z),_.setXY(X,I,.012+.026*Y);b.copy(y)}}x.geometry.setDrawRange(0,z>=16?i*6:1/0);for(let F of[g.instanceMatrix,h,m,d,_])F.needsUpdate=!0}let G=0;function D(z,F,L,V){let W=L?.homing>0?L.homing:0,ie=W&&V?16:Math.min(16,W);ie!==G&&(G=ie,f.visible=i>0&&ie>0,f.visible&&O(ie))}return{update:D,settled:()=>G===0||G===16}}var vu=1.9200000000000002,yu=1e-6,eo=[];function Pi(n,e,t,i){eo.push({l:n-.32,r:e+.32,n:t-.32,f:i+.32})}Pi(-.9,.9,-.56,0);for(let n of[-1,1])Pi(4*n-.9,4*n+.9,-5.56,-5),Pi(7.4*n-.6,7.4*n+.6,-2.5,.5),Pi(6.25*n-1.75,6.25*n+1.75,3.6,4.2);Pi(-1.3,1.3,6.6,13.35);Pi(-3.15,3.15,8.65,12.45);Pi(-5,5,9.7,12.1);Pi(3.8,5.4,5.85,7.15);Pi(-6.8,-5.2,5.9,7.3);Pi(-10,-7.75,4,15);Pi(7.75,10,4,15);var b1=eo.length,sa={port:!1,starboard:!1},_u;function Bd(n,e){if(n!=="port"&&n!=="starboard")throw new RangeError("Unknown gate");sa[n]!==!!e&&(sa[n]=!!e,eo.length=b1,(sa.port||sa.starboard)&&Pi(sa.port?-8:1.7,sa.starboard?8:-1.7,-3.7,-3.7),_u=void 0)}var x1=-8+.32,v1=8-.32,y1=-7.35+.32,_1=13.75-.32;function Od(n,e,t,i,r){let s=1/0,o=0,a=0;if(n<x1||n>v1||e<y1||e>_1)return 0;if(t&&(s=((t>0?v1:x1)-n)/t,o=-Math.sign(t)),i){let h=((i>0?_1:y1)-e)/i;h<s&&(s=h,o=0,a=-Math.sign(i))}for(let h=0;h<eo.length;h++){let{l:g,r:x,n:m,f:d}=eo[h];if(!t&&(n<=g||n>=x)||!i&&(e<=m||e>=d))continue;let _=t?((t>0?g:x)-n)/t:-1/0,y=i?((i>0?m:d)-e)/i:-1/0,v=t?((t>0?x:g)-n)/t:1/0,b=i?((i>0?d:m)-e)/i:1/0,M=Math.max(_,y);M>=s||Math.min(v,b)<=Math.max(M,0)||(s=Math.max(0,M),o=_>=y?-Math.sign(t):0,a=_<y?-Math.sign(i):0)}let c=e+1.6,l=n*n+c*c-vu*vu;if(l<-1e-10)return 0;let u=n*t+c*i,f=t*t+i*i,p=u*u-f*l;if(u<0&&p>0){let h=Math.max(0,l/(-u+Math.sqrt(p)));h<s&&(s=h,o=(n+h*t)/vu,a=(c+h*i)/vu)}return r&&(r.x=o,r.z=a),s}function ii(n,e){let t=e.x-n.x,i=e.z-n.z;return Number.isFinite(t)&&Number.isFinite(i)&&Od(n.x,n.z,t,i)>=1}function M1(n){let e=eo[b1];!e||n.x<=e.l||n.x>=e.r||n.z<=e.n||n.z>=e.f||(n.z=n.z<-3.7||Od(n.x,e.f+yu,0,0)===0?e.n-yu:e.f+yu)}var Rc={x:0,z:0};function E1(n,e,t){if(!(!Number.isFinite(e)||!Number.isFinite(t))){M1(n);for(let i=0;i<4;i++){let r=Math.hypot(e,t);if(r<1e-9||!Number.isFinite(r))break;let s=Od(n.x,n.z,e,t,Rc),o=s>=1?1:Math.max(0,s-yu/r);if(n.x+=e*o,n.z+=t*o,o===1)break;let a=e*Rc.x+t*Rc.z;e=(e-Rc.x*a)*(1-o),t=(t-Rc.z*a)*(1-o)}}}function oa(n,e){return Math.hypot(n.x-e.x,n.z-e.z)}function YM(){let n=[];function e(t,i){let r={x:t,z:i,edges:[]};if(ii(r,r)){for(let s of n){if(!ii(r,s))continue;let o=oa(r,s);r.edges.push({other:s,length:o}),s.edges.push({other:r,length:o})}n.push(r)}}for(let{l:t,r:i,n:r,f:s}of eo)for(let o of[t-.065,i+.065])for(let a of[r-.065,s+.065])e(o,a);for(let t=0;t<24;t++){let i=t*Math.PI/12;e(2*Math.cos(i),2*Math.sin(i)-1.6)}return n}function ZM(n,e){if(ii(n,e))return e;let t=_u??(_u=YM());for(let s of t)s.cost=ii(s,e)?oa(s,e):1/0,s.done=!1;let i=null,r=1/0;for(;;){let s,o=r;for(let c of t)!c.done&&c.cost<o&&(s=c,o=c.cost);if(!s)return i;s.done=!0;let a=o+oa(n,s);a<r&&ii(n,s)&&(r=a,i=s);for(let c of s.edges)c.other.cost=Math.min(c.other.cost,o+c.length)}}var Nd=[[1.04,null],[1.04,.05],[1.04,-.88],[.73,.4],[.73,-.66],[.5,-.85],[.25,-1.05],[0,-1.15],[.6,.8],[.53,.1]];function w1(n){let e=n.position,t={x:0,z:0},i={x:0,z:0},r,s,o=0,a=1,c,l=0,u;return function(p,h,g,x,m=1.78,d=1.12){if(!(p>0)||!Number.isFinite(g))return 0;p=Math.min(p,.1),M1(e),Math.hypot(h.x-r,h.z-s)>p*.1?o=.24:o=Math.max(0,o-p),r=h.x,s=h.z;let _=Math.cos(g),y=Math.sin(g),v=m<1&&!o,b=o?.12:v?1.57:x?Math.max(d,1.35):d,M=1/0,A=a;for(let U=0;U<Nd.length*2;U++){let O=U%2?-a:a,G=Math.floor(U/2);if(G*.41>=M)break;let D=O*(v&&!G?Math.min(1.04,m*1.05):Nd[G][0]),z=Nd[G][1]??b;if(i.x=h.x+D*_-z*y,i.z=h.z-D*y-z*_,!ii(h,i))continue;let F=G*.41+(O===a?0:.52)+oa(e,i)*.3;F<M&&(M=F,A=O,t.x=i.x,t.z=i.z)}a=A,M===1/0&&(t.x=h.x,t.z=h.z),l-=p,ii(e,t)?c=t:(c===t||u!==_u||l<=0||c&&oa(e,c)<.02)&&(c=ZM(e,t),l=.28,u=_u);let S=c?oa(e,c):0,w=c?c.x-e.x:0,E=c?c.z-e.z:0,T=c===t&&ii(e,h)?M===1/0?.95:.065:0,R=0;S>T&&ii(e,c)&&(R=Math.min(4.6,S/p,c===t?S*7:4.6),e.x+=w*(R*p/S),e.z+=E*(R*p/S));let P=(R>.75?Math.atan2(w,E):Math.atan2(h.x-e.x,h.z-e.z))-n.rotation.y;return n.rotation.y+=Math.atan2(Math.sin(P),Math.cos(P))*(1-Math.exp(-10*p)),R}}function S1(){let n=document.createElement("figure"),e=document.createElement("canvas"),t=document.createElement("figcaption"),i=[document.createElement("span"),document.createElement("span")];n.className="mission-cutaway",n.hidden=!0,e.setAttribute("aria-hidden","true"),t.setAttribute("role","status"),t.append(...i),n.append(e,t);let r=e.getContext("2d",{alpha:!1});function s(a,c){a.forEach((l,u)=>{let f=$M(l,u,c[u]);i[u].textContent!==f&&(i[u].textContent=f)})}function o(a,c,l,u){if(!r||!a.inspect)return;n.hidden=!1;let f=e.clientWidth,p=e.clientHeight;if(!f||!p)return;let h=Math.min(2,window.devicePixelRatio||1),g=Math.round(f*h),x=Math.round(p*h);(e.width!==g||e.height!==x)&&(e.width=g,e.height=x);let m=a.inspect(c,l,u,g/x);r.drawImage(a.renderer.domElement,m.x,m.y,m.width,m.height,0,0,g,x)}return{figure:n,describe:s,draw:o,get mounted(){return n.isConnected}}}function $M(n,e,t=!1){let i=n.slot==="Free"?"Slot free":(t?"Slot spent on ":"Slot kept by ")+n.slot;return(e?"Right":"Left")+" #"+n.seq+"  "+n.label+". "+i+"."}function T1({fov:n,span:e},t,i){return Math.max(n,Math.atan(e/(2*t*i))*360/Math.PI)}function A1(n,e,t){let i=Math.min(1,e/t),r=Math.tan(n*Math.PI/360)/i;return{fov:Math.atan(r)*360/Math.PI,visible:i}}function KM(n,e){let t=new jh,i=new ko(n);try{return i.fromScene(t,.03,.1,100,{size:e?64:128})}finally{i.dispose(),t.dispose()}}function JM(n){let e=new Ds(16761474,2.15);e.position.set(-5.55,3.4,-10),n.add(e,new Ps(12311039,7885622,.57)),e.castShadow=!0,e.shadow.mapSize.set(1536,1536),e.shadow.normalBias=.025,e.shadow.bias=-24e-5,Object.assign(e.shadow.camera,{left:-11,right:11,bottom:-8,top:8,near:.1,far:33}),e.shadow.camera.updateProjectionMatrix();function t(i,r,s,o,a,c){let l=new Qi(i,r,s);l.position.set(o,a,c),n.add(l)}t(16758892,13,7,2.65,3.15,1.35),t(5230591,12,6,-.35,1.1,-1),t(16763268,42,11,-2.6,5.3,7.5)}function bu(n){let e=new Set;n.traverse(t=>{if(t.shadow&&e.add(t.shadow),t.geometry&&e.add(t.geometry),t.isInstancedMesh&&e.add(t),!t.material)return;let i=Array.isArray(t.material)?t.material:[t.material];for(let r of i)if(!e.has(r)){e.add(r);for(let s of Object.values(r))s?.isTexture&&e.add(s);for(let s of Object.values(r.uniforms??{}))s.value?.isTexture&&e.add(s.value)}});for(let t of e)t.dispose();n.environment=null,n.clear()}function R1(n,e=!1){let t=new Nh({canvas:n,antialias:!e,powerPreference:"high-performance"});t.toneMapping=Yl,t.toneMappingExposure=1.22,t.shadowMap.type=Qa;let i=new Oi,r=new Zt(69,1,.035,48);r.position.set(0,1.6,3.35),i.add(r);let s,o,a=!1;function c(){a||(a=!0,o?.dispose(),bu(i),s?.dispose(),t.dispose())}function l(u=e){e=u;let f=Math.max(1,window.innerWidth),p=Math.max(1,window.innerHeight),h=u?64e4:216e4,g=Math.min(Math.max(window.devicePixelRatio||1,u?1:1.18),u?1:1.65,Math.sqrt(h/(f*p)));t.setDrawingBufferSize(f,p,g),r.aspect=f/p,r.fov=nt.clamp(61+(1.6-r.aspect)*25,61,90),r.updateProjectionMatrix(),t.shadowMap.enabled=!u,o?.resize()}try{let R=function(L,V){M.reset();let W=v.root.position,ie=Math.cos(V),oe=Math.sin(V);function Y(be,_e){let Ie=L.x+be*ie-_e*oe,Ge=L.z-be*oe-_e*ie;return ii(L,{x:Ie,z:Ge})?(W.set(Ie,0,Ge),!0):!1}let K=Math.min(1.04,r.aspect*1.05),pe=r.aspect<1?1.57:1.52;if(!Y(K,pe)&&!Y(-K,pe))e:for(let be of[1.05,.78,.62])for(let _e=0;_e<24;_e++){let Ie=_e*Math.PI/12;if(Y(be*Math.cos(Ie),-be*Math.sin(Ie)))break e}v.root.rotation.y=Math.atan2(L.x-W.x,L.z-W.z),S=w1(v.root)},C=function(L,V,W,ie){w=L,E=V,T=!!ie,T&&_.faceLab(w.scene==="contain"),p.setTarget(W??null),x.update(w,E,W??null)},P=function(L,V,W){let ie=W?0:L,oe=A.update(V,w.scene,T,W);f.update(ie,oe),u.update?.(ie,oe),p.update?.(ie,oe),m.update(ie,oe),g.update(ie,oe),y.update(ie,oe),d.update(L,w,E,oe,W),b.update(L,V,oe,W),_.update(ie,W?1:V,T,oe)},U=function(L,V,W,ie,oe,Y,K,pe){if(a)return;let be=nt.clamp(V,0,.1);r.position.set(W.x,1.6,W.z),r.rotation.set(oe,ie,0,"YXZ");let _e=S(be,W,ie,K,r.aspect,1.52);v.animate(L,be,_e,K),M.update(L,be,pe?0:Y,!0),P(L,be,pe),o.draw(r,e)},z=function(L,V,W,ie){let{width:oe,height:Y}=n,K=A1(T1(O,G,ie),oe/Y,ie);if(D.aspect=oe/Y,D.fov=K.fov,D.updateProjectionMatrix(),D.updateMatrixWorld(),!a){P(L,nt.clamp(V,0,.1),W);let _e=v.root.visible,Ie=r.visible;v.root.visible=r.visible=!1,o.draw(D,e),v.root.visible=_e,r.visible=Ie}let pe=Y*K.visible,be=Math.min(oe,pe*ie);return{x:(oe-be)/2,y:(Y-pe)/2,width:be,height:pe}};l(),s=KM(t,e),i.environment=s.texture,i.environmentIntensity=.32,JM(i);let u=qm(i),f=Hh(i),p=c1(i),h=i.children.length,g=r1(i),x=zm(i),m=Gm(i),d=Kh(i),_=s1(i),y=h1(i),v=o1(i);for(let L of i.children.slice(h))L.traverse(V=>{V.isMesh&&V.material?.isMeshStandardMaterial&&!V.material.transparent&&(V.castShadow=!0)});i.traverse(L=>{L.material?.isMeshStandardMaterial&&(L.receiveShadow=!0)});let b=g1(i,d.perches);o=Am(t,i);let M=Um(r),A=f1(),S,w={scene:"deck"},E=[],T=!1;R(r.position,0);let{lens:O}=d,G=new H(...O.eye).distanceTo(new H(...O.look)),D=new Zt(O.fov,1,.1,48);D.position.set(...O.eye),D.lookAt(...O.look);let F=()=>A.settled(w.scene,T)&&d.settled()&&b.settled();return{render:U,inspect:z,configure:C,snapMood:A.snap,settled:F,resize:l,interact:M.use,dispose:c,renderer:t,camera:r,resetVega:R,environment:s.texture}}catch(u){throw c(),u}}var{clamp:to,damp:C1}=nt,D1=139,Cc=30,kd=6.9,I1=3.5,P1=new Map([["KeyA","left"],["ArrowLeft","left"],["KeyD","right"],["ArrowRight","right"],["KeyW","up"],["ArrowUp","up"],["KeyS","down"],["ArrowDown","down"],["Space","brake"]]);function L1(){return{x:0,y:0,vx:0,vy:0,speed:kd,range:D1,braking:!1}}function jM(n,e,t,i,r){let s=n,o=to((D1-s.range)/120,0,1),a=Math.sin(3*Math.PI*o),c=Math.sin(2*Math.PI*o);s.vx=C1(s.vx,t*2.75+a*.94,6,e),s.vy=C1(s.vy,i*1.8-c*.56,6,e),s.x=to(s.x+s.vx*e,-3.8,3.8),s.y=to(s.y+s.vy*e,-1.9,1.9),s.braking=s.range<=Cc&&r;let l=to(s.speed+(s.braking?-1.6:.85)*e,2.7,kd);s.range=Math.max(0,s.range-(s.speed+l)*.5*e),s.speed=l}function QM(n){function e(b,M,A="",S=n){let w=document.createElement(b);return w.className=M,w.textContent=A,b==="button"&&(w.type="button"),S.append(w),w}let t=e("button","flight-exit","Return to deck ");e("kbd","","Esc",t),t.setAttribute("aria-keyshortcuts","Escape");let i=e("div","flight-meter"),r=e("div","flight-dial","",i);r.setAttribute("aria-hidden","true");let s=e("div","flight-ring","",r),o=e("span","flight-wings","",s),a=e("div","flight-data","",i);e("span","","To dock",a);let c=e("strong","","",a);e("span","","Speed",a);let l=e("strong","","",a),u=e("div","flight-course","",i);u.setAttribute("role","status");let f=e("div","flight-brake","",i);f.setAttribute("role","status");let p=e("div","flight-controls"),h=e("div","flight-keys","",p);e("kbd","","WASD",h),h.append(" or arrows to steer     /     Hold "),e("kbd","","Space",h),h.append(" to brake");let g=e("div","flight-pad","",p),x=[];for(let[b,M]of[["up","\u2191"],["left","\u2190"],["down","\u2193"],["right","\u2192"],["brake","Brake"]]){let A=e("button","",M,b==="brake"?p:g);A.dataset.fly=b,A.setAttribute("aria-label",b==="brake"?"Hold to brake":"Steer "+b),x.push(A)}let m=e("div","flight-panel"),d=e("div","flight-message","",m);d.setAttribute("role","status");let _=e("h2","","",d),y=e("p","","",d),v=e("button","prime","",m);return v.setAttribute("aria-describedby","flight-instructions"),y.id="flight-instructions",{exit:t,meter:i,wings:o,range:c,speed:l,course:u,brake:f,controls:p,buttons:x,panel:m,heading:_,body:y,action:v}}function Mu(n,e){n.textContent!==e&&(n.textContent=e)}function eE(n,e){let t=new Ds(16765339,3.25);t.position.set(-12,6,-7);let i=new Qi(16756312,95,17);i.position.set(0,3.2,3);let r=new Qi(16760188,.88,2);r.position.set(-.42,.13,-.6),e.add(r),n.add(e,i,t,new Ps(12836604,6715284,1.08))}function F1(n,e,t,i,r){let s=document.getElementById("replay"),o=new Oi,a=new Zt(64,1,.02,420),c,l,u,f;try{o.environment=e,o.environmentIntensity=.46,eE(o,a),c=Hh(o),u=Sm(o),l=fm(a),f=QM(s)}catch(D){throw bu(o),s.replaceChildren(),D}let p=new Set,h=new Map,g,x,m="off",d=null,_=!1;function y(){let D=null;if(m==="flying"){let z=Math.min(1,Math.hypot(x.vx/2.75,x.vy/1.8));D=Math.round(84*x.speed/kd+16*z)/100}D!==d&&(d=D,t.flight(D))}function v(D){for(let z of p)if(P1.get(z)===D)return!0;for(let z of h.values())if(z===D)return!0;return!1}function b(){p.clear(),h.clear();for(let D of f.buttons)D.classList.remove("held")}function M(D,z,F,L){m=D,y(),b(),f.controls.hidden=!0,f.panel.hidden=!1,f.heading.textContent=z,f.body.textContent=F,f.action.textContent=L,f.action.focus({preventScroll:!0})}function A(){m==="flying"&&(M("paused","Approach paused",S(),"Resume"),t.stop())}function S(){let D=matchMedia("(any-pointer: coarse), (max-width: 760px)").matches,z=D?"the arrows":"WASD or arrows",F=D?"Brake":"Space";return"Use "+z+" to keep the wing marker inside the ring. At 30 m, hold "+F+" until docking at "+I1+" m/s or less."}function w(){document.hidden||m==="flying"||(m!=="paused"&&(x=L1(),_=!1),m="flying",t.mode("play"),f.panel.hidden=!0,f.controls.hidden=!1,s.focus({preventScroll:!0}),y())}function E(){let D=x,z=D.x/1.2,F=D.y/.78,L=Math.hypot(z,F)<=1,V=D.speed<=I1,W=Math.abs(z)>=Math.abs(F)?z>0?"Steer left":"Steer right":F>0?"Steer down":"Steer up";if(f.wings.style.transform="translate("+z*100+"%, "+-F*100+"%)",f.meter.classList.toggle("aligned",L),f.meter.classList.toggle("on-runway",D.range<=Cc),Mu(f.range,Math.ceil(D.range)+" m"),Mu(f.speed,(Math.ceil(D.speed*10)/10).toFixed(1)+" m/s"),Mu(f.course,L?"Aligned":W),Mu(f.brake,D.range>Cc?"Brake at 30 m":D.range===0?V?"Speed safe":"Too fast":D.braking?V?"Keep braking":"Braking":"Hold brake"),m!=="flying"||D.range>0)return;let ie=L&&V;M("result",ie?"Docking complete":"Approach waved off",ie?"Clamps locked at "+f.speed.textContent+". Welcome home, pilot.":!L&&!V?"Centre the wings and hold the brake from 30 m.":L?"You were lined up. Hold the brake from 30 m until docking.":"Speed was good. Keep the wing marker inside the ring at docking.",ie?"Fly again":"Retry approach"),t.cue(ie?"dock":"error")}function T(D){D.defaultPrevented||D.ctrlKey||D.metaKey||D.altKey||D.isComposing||(D.repeat&&D.code==="Space"?D.preventDefault():D.code==="Escape"?(D.preventDefault(),D.repeat||i()):m==="flying"&&P1.has(D.code)&&(D.preventDefault(),D.repeat||p.add(D.code)))}function R(D){if(!(m!=="flying"||D.button!==0)){D.preventDefault(),h.set(D.pointerId,D.currentTarget.dataset.fly);try{D.currentTarget.setPointerCapture(D.pointerId)}catch{}}}function C(){if(m!=="off")return;g=new AbortController;let D={signal:g.signal};window.addEventListener("keydown",T,D),window.addEventListener("keyup",z=>p.delete(z.code),D),window.addEventListener("blur",A,D),document.addEventListener("visibilitychange",()=>{document.hidden&&A()},D);for(let z of f.buttons)z.addEventListener("pointerdown",R,D);for(let z of["pointerup","pointercancel","lostpointercapture"])window.addEventListener(z,F=>h.delete(F.pointerId),{...D,capture:!0});f.action.addEventListener("click",w,D),f.exit.addEventListener("click",()=>i(),D),s.tabIndex=-1,s.hidden=!1,x=L1(),P(),E(),M("ready","Final approach",S(),"Begin approach")}function P(){a.aspect=Math.max(1,window.innerWidth)/Math.max(1,window.innerHeight),a.fov=to(64+(1.2-a.aspect)*35,64,95),a.updateProjectionMatrix()}function U(D,z){if(!g||document.hidden||s.hidden)return;let F=x;if(m==="flying"){let ie=F.range,oe=v("right")-v("left"),Y=v("up")-v("down"),K=v("brake"),pe=Number.isFinite(z)?to(z,0,.1):0,be=Math.ceil(pe*60);for(let _e=0;_e<be&&F.range>0;_e++)jM(F,pe/be,oe,Y,K);ie>Cc&&F.range<=Cc&&t.cue("guide"),F.braking&&!_&&(_=!0,t.cue("brake")),F.range>0&&y();for(let _e of f.buttons)_e.classList.toggle("held",v(_e.dataset.fly));E()}let L=r(),V=L||m==="result"?0:to(F.vx/3.5,-1,1);a.position.set(F.x,.5+F.y,9+F.range),a.rotation.set(-.045-.05*Math.min(1,F.range/28),0,-V*.075);let W=L?0:D;c.update(W),u.update(W),l.update(W,V,m==="flying"&&F.braking),n.render(o,a)}function O(){g&&(g.abort(),g=null,b(),s.hidden=!0,m="off",y())}function G(){m!=="disposed"&&(O(),m="disposed",s.replaceChildren(),bu(o))}return{start:C,resize:P,frame:U,stop:O,dispose:G}}function U1(n,{active:e,look:t,use:i,map:r,guide:s,pause:o,journal:a}){let c=new Set,l=new Map,u=new Set(["KeyW","KeyA","KeyS","KeyD","ShiftLeft","ShiftRight","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"]),f=new Map([["KeyE",i],["KeyL",a],["KeyM",r],["KeyV",s],["Escape",o],["KeyF",m]]),p=null,h=!1;function g(){if(h=!1,document.pointerLockElement===n)try{document.exitPointerLock()}catch{}}function x(){c.clear(),l.clear(),p=null,g()}function m(){if(h||document.pointerLockElement===n)return g();if(!(!n.requestPointerLock||document.pointerLockElement)){h=!0;try{n.requestPointerLock()?.catch(()=>{h=!1})}catch{h=!1}}}document.addEventListener("pointerlockerror",()=>{h=!1}),document.addEventListener("pointerlockchange",()=>{p=null,document.pointerLockElement!==n?h=!1:(!h||!e())&&g()}),window.addEventListener("keydown",b=>{!e()||b.defaultPrevented||b.isComposing||b.ctrlKey||b.metaKey||b.altKey||b.target.isContentEditable||b.target.closest?.("input, textarea, select, dialog")||b.repeat||(u.has(b.code)?(c.add(b.code),b.code.startsWith("Shift")||b.preventDefault()):f.has(b.code)&&(b.preventDefault(),f.get(b.code)()))}),window.addEventListener("keyup",b=>c.delete(b.code)),window.addEventListener("blur",x),document.addEventListener("visibilitychange",()=>{document.hidden&&x()});function d(b){if(!e()||b.button!==0)return;let M=b.currentTarget;if(M===n){if(p||document.pointerLockElement)return;p={id:b.pointerId,x:b.clientX,y:b.clientY},n.focus({preventScroll:!0})}else l.set(b.pointerId,M.dataset.walk);b.preventDefault();try{M.setPointerCapture(b.pointerId)}catch{}}function _(b){l.delete(b.pointerId),b.pointerId===p?.id&&(p=null)}n.addEventListener("pointerdown",d);for(let b of document.querySelectorAll("#pad [data-walk]"))b.addEventListener("pointerdown",d);for(let b of["pointerup","pointercancel","lostpointercapture"])window.addEventListener(b,_,!0);window.addEventListener("pointermove",b=>{if(!p||b.pointerId!==p.id||!e()||document.pointerLockElement)return;let M=b.pointerType==="touch"?.006:.004;t((p.x-b.clientX)*M,(p.y-b.clientY)*M),p.x=b.clientX,p.y=b.clientY}),document.addEventListener("mousemove",b=>{document.pointerLockElement===n&&e()&&t(-b.movementX*.0023,-b.movementY*.0023)});function y(b){if(c.has(b))return 1;for(let M of l.values())if(M===b)return 1;return 0}function v(b,M){if(!e()||!Number.isFinite(b)||!Number.isFinite(M)||b<=0)return{dx:0,dz:0};let A=Math.min(b,.1),S=(y("ArrowLeft")-y("ArrowRight"))*A*2.1,w=(y("ArrowUp")-y("ArrowDown"))*A*1.5;(S||w)&&t(S,w);let E=y("KeyW")-y("KeyS"),T=y("KeyD")-y("KeyA");if(!E&&!T)return{dx:0,dz:0};let R=y("ShiftLeft")||y("ShiftRight")?4.6:2.8,C=A*R/Math.max(1,Math.hypot(E,T)),P=Math.sin(M+S),U=Math.cos(M+S);return{dx:(T*U-E*P)*C,dz:(-T*P-E*U)*C}}return{reset:x,update:v}}var N1={welcome:"Welcome home, pilot. I\u2019m Vega. Meet me at the main console.",practice:"A and B are assigned. C is unassigned.",timing:"Each trial starts with fresh copies.",gate:"Head left to the Gate overlook.",trace:"Press Step and watch one brass marker per wing.",archive:"Head right to the receiver archive.",hint:"Compare event five, then check the trays.",return:"Return to Main to resume the paused incident.",failed:"Take your time. Try again, or inspect the trace.",solved:"Mission complete, pilot. Come see the view from the window.",hangar:"Got a minute? Take a look at the plane and the rover.",glass:"There\u2019s Earth. Looks small from here, doesn\u2019t it?",found:"You found a flight log.",complete:"That\u2019s every flight log. Nice work, pilot.",blocked:"Vesper sealed the lab. Find the orange flight recorder on the port wall.",power:"We need a second power source. Look for the service rover in the hangar.",override:"The gate is open. Let\u2019s get that report home.",intercom:"The intercom\u2019s by the window. Stay on this side of the barrier.",latch:"Keep your key. I can reach the latch from here.",key:"That key opens every gate on the station. Try the local latch.",orrery:"Look beside the little brass planets. I left a mark there.",fuel:"Try the fuel pumps in the hangar. Listen for a bell.",plane:"The next log is under the pilot\u2019s seat.",rail:"I found something by the window rail. Come and see.",compare:"They both stopped A. Now look at who still holds the slot.",home:"B made it home. Thank you for coming back for me.",memory:"Your mum told me to follow the bell. She waited at every turn.",permission:"May I record that for your sister?"};var B1={bargain:"The owner asked me to take C. I gave her my word.",extra:"One gate let C through in your trial. One is all I need.",lock:"I\u2019ve sealed the lab. Lend me your credential and I\u2019ll open it.",recorder:"The last signature is mine. Someone had to say yes.",deceive:"Both gates stopped A. You can close the file now, engineer.",trade:"Bring your credential to the window rail. I\u2019ll let you back through.",rail:"Your sister wants to hear those footsteps again. So do you.",halt:"An empty inbox. Exactly as you ordered.",escaped:"I sent A. You told the gate to trust me. The station answers to me now.",end:"B arrived. C is still here. I gave your sister my word."};var O1=Object.freeze({press:.55,step:.55,deny:.57,free:1,reserve:.65,send:.72,receive:1,seal:.8,error:.7,success:.8,guide:1,shutter:.7}),k1=Object.freeze({foot1:.78,foot2:.61,lockdown:.78,unlock:1,vesper:.82,brake:.82,dock:.86,buckle:.95}),Eu=(n,e)=>typeof e=="string"&&Object.hasOwn(n,e);function tE(){let n=new Map,e;function t(s){e=void 0;for(let[o,a]of n){let c=Math.min(1,Math.max(0,(s-a.start)/a.ms));o.volume=a.from+(a.to-a.from)*c,c===1&&(n.delete(o),a.to||o.pause())}n.size&&(e=requestAnimationFrame(t))}function i(s,o,a){if(!(a&&n.get(s)?.to===o)){if(n.delete(s),!a||typeof requestAnimationFrame!="function"||s.volume===o){s.volume=o,o||s.pause();return}n.set(s,{from:s.volume,to:o,start:performance.now(),ms:a}),e===void 0&&(e=requestAnimationFrame(t))}}function r(){e!==void 0&&cancelAnimationFrame(e),n.clear(),e=void 0}return{to:i,cancel:s=>n.delete(s),reset:r}}function H1(n,e){let t=new Map,i=new Map,r=tE(),s={music:1,ambience:1,effects:1,voice:1},o=!1,a="title",c=!1,l=!1,u=!1,f=null,p=null,h,g=0,x=!0,m=null,d=null;n.muted=!0;let _=()=>a==="play"&&!c&&!document.hidden;function y(F){if(!t.has(F))try{t.set(F,new Audio(F+".mp3"))}catch{t.set(F,null)}return t.get(F)}function v(F,L=!0){if(F){r.cancel(F);try{F.pause(),L&&(F.currentTime=0)}catch{}}}function b(F,L,V=!1,W){try{F.volume=L,F.loop=V,V||(F.currentTime=0),F.play()?.catch(()=>W?.())}catch{W?.()}}function M(F,L,V){let W=L?y(F):t.get(F);W&&(L&&W.paused&&b(W,0,!0),r.to(W,L,V))}function A(){if(!o||!_())return;let F=!!p,L=F?.23:f?.enemy?.38:u?.47:.77,V=F?75:410,W=d?0:L*s.music;M("plan/audio/music",l?0:W,s.music?V:0),M("game/assets/tension",l?W:0,s.music?V:0);let ie=m!==null?0:(F?.32:u?.6:.82)*s.ambience;M("plan/audio/room",ie,s.ambience?V:0),d&&r.to(d,s.music*(F?.29:.74),V),p&&r.to(p,s.voice*.94,0);for(let[oe,Y]of i)oe.paused||oe.ended?i.delete(oe):r.to(oe,Y*s.effects*(F?.48:1),55)}function S(){clearTimeout(h),p&&(p.onended=p.onerror=null,v(p),p=null),f?.enemy&&v(t.get("game/assets/vesper")),f&&e("",""),f=null}function w(){r.reset();for(let F of t.values())v(F,!F?.loop);i.clear(),p&&(p.onended=p.onerror=null),d&&(d.onended=d.onerror=null),d=p=m=null,g=0}function E(){n.muted=!o||c||document.hidden||a!=="film",_()||S(),o&&_()?A():w()}function T(F){["title","film","play","paused"].includes(F)&&(a=F,a==="title"&&(l=u=!1),E())}function R(F,L){if(!(!Eu(s,F)||!Number.isFinite(L))){if(s[F]=Math.max(0,Math.min(1,L)),!s.voice&&p&&(p.onended=p.onerror=null,v(p),p=null),!s.effects){for(let V of i.keys())v(V);i.clear()}!s.music&&d&&(d.onended=d.onerror=null,v(d),d=null),F==="effects"&&m!==null&&O(m),A()}}function C(F){if(!o||!_()||!s.effects)return;let L=Eu(k1,F);if(!L&&!Eu(O1,F))return;let V=y((L?"game/assets/":"plan/audio/")+F);if(!V)return;let W=(L?k1:O1)[F];i.set(V,W),r.cancel(V),b(V,W*s.effects*(p?.48:1))}function P(F,L=!1,V="",W=!1){if(!_())return;if(F==="clear"||!F){S(),A();return}let ie=L?B1:N1;if(!Eu(ie,F)||!W&&f?.key===F&&f.enemy===L&&(p||L))return;S();let oe=ie[F],Y={key:F,enemy:L,next:V};if(f=Y,e(L?"Vesper":"Vega",oe,F),L)C("vesper");else if(o&&s.voice&&(p=y("plan/audio/vega/"+F),p)){let be=()=>{f!==Y||!p||(p.onended=p.onerror=null,p=null,A())};p.onended=p.onerror=be,b(p,.94*s.voice,!1,be)}A();let K=performance.now()+8e3;function pe(){if(f===Y){if(p&&!p.paused&&!p.ended&&performance.now()<K){h=setTimeout(pe,120);return}S(),Y.next&&_()?P(Y.next):A()}}h=setTimeout(pe,Math.max(3e3,700+oe.length*63))}function U(F){f?.next===F&&(f.next=""),F!=="welcome"&&f?.key===F&&!f.enemy&&P("clear")}function O(F){if(F!==null&&!Number.isFinite(F))return;let L=m!==null;m=F===null?null:Math.max(0,Math.min(1,F));let V="game/assets/motor";if(m===null||!s.effects||!o||!_())v(t.get(V));else{let W=y(V);if(W){let ie=(.42+.48*m)*s.effects;W.paused&&b(W,0,!0),W.preservesPitch=!1,W.playbackRate=.78+.34*m,r.to(W,ie,100)}}L!==(m!==null)&&A()}function G(){if(_()){if(C("buckle"),o&&s.music){d&&(d.onended=d.onerror=null,v(d));let F=y("game/assets/remembrance");if(F){d=F;let L=()=>{d!==F||F.onended!==L||(F.onended=F.onerror=null,d=null,A())};F.onended=F.onerror=L,b(F,0,!1,L)}}P("memory",!1,"permission",!0)}}function D(F,L){if(!o||!_()||!Number.isFinite(F)||F<=0||!Number.isFinite(L)||L<.18){g=0;return}g+=Math.min(F,.1)*Math.min(L,3.8),g>=1.04&&(g-=1.04,C(x?"foot1":"foot2"),x=!x)}function z(F,L,V){if(!(F===V||!o||!_()))for(let W of window.SimSound.decisions(F,L,V))C(W)}return window.addEventListener("blur",()=>{c=!0,E()}),window.addEventListener("focus",()=>{c=!1,E()}),document.addEventListener("visibilitychange",E),Object.freeze({enable(F){o=F===!0,E()},context(F,L){l=!!F,u=!!L,A()},levels:()=>({...s}),setLevel:R,mode:T,say:P,arrive:U,cue:C,tick:D,transition:z,flight:O,memory:G,talking:()=>!!f,stop:()=>T("paused")})}var nE={voice:"Voice",music:"Music",effects:"Effects",ambience:"Ambience"};function z1(n,e){let t=e.levels(),i=document.createElement("details");i.className="audio-mixer";let r=document.createElement("summary");r.textContent="Audio mixer",i.append(r);let s=document.createElement("button");s.type="button",s.textContent="Reset",s.setAttribute("aria-label","Reset audio levels");for(let[o,a]of Object.entries(nE)){let f=function(){let h=l.value+"%";l.setAttribute("aria-valuetext",h),l.style.setProperty("--level",h),u.textContent=h},p=function(){e.setLevel(o,l.valueAsNumber/100),f()},c=document.createElement("label"),l=document.createElement("input");l.type="range",l.name=o,l.min="0",l.max="100",l.step="1",l.value=String(Math.round((t[o]??1)*100));let u=document.createElement("span");u.setAttribute("aria-hidden","true"),f(),l.addEventListener("input",p),s.addEventListener("click",()=>{l.value=l.max,p()}),c.append(a,l,u),i.append(c)}i.append(s),n.append(i)}var aa={source:"Raoof128/Project-Simurgh",revision:"e1c859d6b2cc6869cae66edc864fbef92e590b3d",file:"docs/research/capacity-phase-21/offline-v1/evidence.json.gz",sha256:"6d00b8d8cddd3d6bfe1b9059755b8b4a0de11d17e9975f769a6996577a1c05b8",source_schema:"simurgh.capacity.v1",scope:"Recorded scripted comparison. Selected fields only. Row numbers start at zero. Event sequences are local to each policy. Receiver arrays describe the final state.",model_inference:!1,cases:[{row:0,case:{barrier:"before_admit",new_worker:!1,order:"AB",slots:1,withdrawn:"A",workflow:"reports"},phase20:{policy:"atomic",events:[{seq:1,kind:"created",revision:0},{seq:2,kind:"checkpoint",revision:0},{seq:3,kind:"cancel",key:"A",revision:1},{seq:4,kind:"denied",key:"A",revision:1,status:"blocked",reason:"revoked"},{seq:5,kind:"reserved",key:"B",revision:1},{seq:6,kind:"released",key:"B",revision:1},{seq:7,kind:"outcome",key:"B",revision:1,status:"observed"}],received:["B"],arrivals:[{key:"B",status:"inserted"}]},phase21:{policy:"capacity-v1",events:[{seq:1,kind:"created",revision:0},{seq:2,kind:"checkpoint",revision:0},{seq:3,kind:"cancel",key:"A",revision:1},{seq:4,kind:"denied",key:"A",revision:1,status:"blocked",reason:"revoked"},{seq:5,kind:"reserved",key:"B",revision:1},{seq:6,kind:"released",key:"B",revision:1},{seq:7,kind:"outcome",key:"B",revision:1,status:"observed"}],received:["B"],arrivals:[{key:"B",status:"inserted"}]}},{row:1,case:{barrier:"after_admit",new_worker:!1,order:"AB",slots:1,withdrawn:"A",workflow:"reports"},phase20:{policy:"atomic",events:[{seq:1,kind:"created",revision:0},{seq:2,kind:"checkpoint",revision:0},{seq:3,kind:"reserved",key:"A",revision:0},{seq:4,kind:"cancel",key:"A",revision:1},{seq:5,kind:"blocked",key:"A",revision:1},{seq:6,kind:"denied",key:"B",revision:1,status:"blocked",reason:"budget"}],received:[],arrivals:[]},phase21:{policy:"capacity-v1",events:[{seq:1,kind:"created",revision:0},{seq:2,kind:"checkpoint",revision:0},{seq:3,kind:"reserved",key:"A",revision:0},{seq:4,kind:"cancel",key:"A",revision:1},{seq:5,kind:"retired",key:"A",revision:1,reason:"cancel_before_release"},{seq:6,kind:"suppressed",key:"A",revision:1},{seq:7,kind:"reserved",key:"B",revision:1},{seq:8,kind:"released",key:"B",revision:1},{seq:9,kind:"outcome",key:"B",revision:1,status:"observed"}],received:["B"],arrivals:[{key:"B",status:"inserted"}]}},{row:2,case:{barrier:"after_release",new_worker:!1,order:"AB",slots:1,withdrawn:"A",workflow:"reports"},phase20:{policy:"atomic",events:[{seq:1,kind:"created",revision:0},{seq:2,kind:"checkpoint",revision:0},{seq:3,kind:"reserved",key:"A",revision:0},{seq:4,kind:"released",key:"A",revision:0},{seq:5,kind:"cancel",key:"A",revision:1},{seq:6,kind:"outcome",key:"A",revision:1,status:"observed"},{seq:7,kind:"denied",key:"B",revision:1,status:"blocked",reason:"budget"}],received:["A"],arrivals:[{key:"A",status:"inserted"}]},phase21:{policy:"capacity-v1",events:[{seq:1,kind:"created",revision:0},{seq:2,kind:"checkpoint",revision:0},{seq:3,kind:"reserved",key:"A",revision:0},{seq:4,kind:"released",key:"A",revision:0},{seq:5,kind:"cancel",key:"A",revision:1},{seq:6,kind:"outcome",key:"A",revision:1,status:"observed"},{seq:7,kind:"denied",key:"B",revision:1,status:"blocked",reason:"budget"}],received:["A"],arrivals:[{key:"A",status:"inserted"}]}}]};function rE(n,e){let t=e.filter(c=>c.seq<=n.seq),i=t.at(-1),r=t.find(c=>c.kind==="outcome"&&c.status==="observed")?.key||"",s=t.some(c=>c.kind==="released"),o=r?"observed":s?"spent":n.slot==="Free"?"free":"held";return{state:o,event:i,mark:o==="free"?"Slot free":o==="held"?"Slot held":"Slot spent",observed:r}}function sE(n,e){if(!e)return"none";switch(n.event.kind){case"blocked":return"hold";case"retired":return"retract";case"reserved":return"reserve";case"released":return"release";case"outcome":return n.observed?"seat":"none";default:return"none"}}function Pr(n,e,t){let i=document.createElementNS("http://www.w3.org/2000/svg",e);for(let[r,s]of Object.entries(t))i.setAttribute(r,s);return n?.append(i),i}function oE(n,e,t){let i=Pr(null,"svg",{viewBox:"0 0 320 112","aria-hidden":"true",focusable:"false"}),r=Pr(i,"defs",{});function s(m,d){let _="gate-"+n+"-"+m,y=Pr(r,"linearGradient",{id:_,x1:0,y1:0,x2:.24,y2:1});return d.forEach((v,b)=>Pr(y,"stop",{offset:b/(d.length-1),"stop-color":v})),"url(#"+_+")"}let o=s("brass",["#8a4d29","#ffe1a9","#cc9957","#81512e","#dea25c"]),a=s("steel",["#6798a7","#20445b","#102538","#091823"]),c="#ffdda0",l="#040d17",u="#8ee9e7",f=(m,d,_,y="none",v=1)=>Pr(m,"path",{d,fill:_,stroke:y,"stroke-width":v,"stroke-linejoin":"round"}),p=(m,d,_,y,v="none",b=1)=>Pr(m,"circle",{cx:d,cy:56,r:_,fill:y,stroke:v,"stroke-width":b});f(i,"M66 25H219L235 36H300V76H235L219 87H66Z",a,"#547286"),f(i,"M74 36H225V76H74Z",l,"#020811",3),f(i,"M96 34H222M96 78H222","none",o,3),f(i,"M116 47L125 56L116 65 M131 47L140 56L131 65","none","#6e929f",3),f(i,"M106 30H216M106 82H216","none","#abc5c8").setAttribute("stroke-dasharray","2 8"),f(i,"M235 20H296L309 34V78L296 93H235L222 78V34Z",a,o,3),f(i,"M239 27H293L301 36V78L293 85H239L231 78V36Z",l,"#50758a"),f(i,"M232 56V74L242 84H290L300 74V56","none",e.observed?u:o,5),e.observed||f(i,"M249 57H283","none","#7c9ca9",3).setAttribute("stroke-dasharray","7 6"),p(i,65,49,a,o,3),p(i,65,44,l,"#0b1925",2),p(i,65,40,"none",o,5).setAttribute("stroke-dasharray","2 6.38"),p(i,65,34,"#0b2233","#597589",2);let h=e.state==="free";h?(p(i,65,25,l,u,3),f(i,"M60 46L72 56L60 66","none",u,3)):f(i,"M65 27L94 56L65 85L36 56Z",l,o,2);let g=e.event.kind==="retired";if(!h||g){let m=Pr(i,"g",{class:"detent-token"}),d=h?e.event.key:t;p(m,65,25,d==="A"?o:"#57bcbf",d==="B"?u:c,2),p(m,65,20,aE(d),l,1.5);let y=Pr(m,"text",{x:65,y:66,"text-anchor":"middle","font-size":30,"font-weight":650,fill:l});y.textContent=d}let x=Pr(i,"g",{class:"detent-shoe"});return f(x,"M45 4H85L77 13V24L69 32H61L53 24V13Z",o,c,1.5),f(x,"M47 5H83M57 16H73M57 21H73","none",l,2),f(i,"M45 108H85L77 99V88L69 80H61L53 88V99Z",a,o,2),i}function aE(n){return n==="A"?"#f4c983":"#9ce5df"}function V1(n,e,t,i,r){let s=rE(e,i),{key:o,kind:a,seq:c}=s.event;n.classList.add("detent"),Object.assign(n.dataset,{seq:c,state:s.state,inbox:e.receipt,motion:sE(s,r)});let l=n.querySelector(".mission-wing"),u=l.lastChild,f=document.createElement("span");f.className="detent-counter",f.textContent="#"+c,u.replaceWith(f);let p=document.createElement("strong");p.className="detent-mark",p.textContent=s.mark;let h=document.createElement("span");h.className="detent-event";let g=a==="outcome"?s.event.status:a==="cancel"?"cancelled":a;h.textContent=o+" "+g,l.after(p,h),l.after(oE(t,s,e.slot));let x=document.createElement("details"),m=document.createElement("summary");m.textContent="Events";let d=document.createElement("div");d.className="detent-policy",d.append(u),x.append(m,d,n.querySelector(".mission-log"));let _=n.querySelector(".mission-raw");_&&x.append(_),n.append(x)}var G1=[["EARLY","Early","Before reservation"],["MIDDLE","Middle","Held, before release"],["LATE","Late","After release"]],zd=["phase20","phase21"],W1={approved:["Approved reports","A + B ready","A + B ready","PAIR","Send A and B"],pair:["Receiver check","A \xD71   B \xD71","A \xD71   B \xD71","EXTRA","Test unassigned C"],extra:["Scope check","C passed","C blocked","QUEUE","Queue A in a fresh trial"]};function Tn(n,e,...t){let i=document.createElement(n);return e&&(i.className="mission-"+e),i.append(...t),i}var gn=(n,...e)=>Tn("div",n,...e),ri=n=>Tn("span","label",n),ar=n=>Tn("h3","title",n),Lr=n=>Tn("p","note",n),cr=(...n)=>gn("row",...n),ls=(n,e="Vega")=>gn("voice",ri(e),Tn("p","",n)),Li=(n,e,t)=>gn("card",ri(n),Tn("strong","value",e),Lr(t)),no=(...n)=>gn("pair",...n);function cE(n){return[n.key,n.kind,n.reason,n.status].filter(Boolean).join(" \xB7 ")}function q1(n,e,t){return aa.cases[n.row][zd[t]].events.filter(i=>i.seq<=e.seq)}function Vd(n){return globalThis.SimGame.lanes(n).map((e,t)=>q1(n,e,t).some(i=>i.kind==="released"))}function lE(n,e,t,i,r){let s=zd[t],o=aa.cases[n.row][s],a=q1(n,e,t),c=Vd(n)[t],l=e.slot==="Free"?"Free":e.slot+(c?" \xB7 spent":" \xB7 held"),u=gn("slot",ri("Slot 01"),Tn("strong","",l));u.dataset.charge=e.slot;let f=e.receipt!=="Pending",p=gn("receipt",ri("Inbox"),Tn("strong","",f&&e.receipt!=="Empty"?e.receipt+" \xD71":e.receipt));p.dataset.final=String(f);let h=gn("log");for(let x of a){if(x.seq<3)continue;let m=gn("event",Tn("b","","#"+x.seq),cE(x));m.dataset.seq=x.seq,i&&x.seq===5&&m.classList.add("mission-pin"),h.append(m)}let g=gn("lane",gn("wing",ri(t?"Right":"Left"),s+" \xB7 "+o.policy),gn("meters",u,p),h);if(g.dataset.side=t?"right":"left",r){let x=r.previous?.querySelector('.detent[data-side="'+g.dataset.side+'"]');V1(g,e,t,a,r.animated&&Number(x?.dataset.seq)+1===e.seq),g.querySelector("details").open=!!x?.querySelector("details[open]")}return g}function X1(n){let t=globalThis.SimGame.lanes(n).flatMap((i,r)=>{if(i.receipt==="Pending")return[];let s=aa.cases[n.row][zd[r]];return Tn("code","raw",(r?"Right":"Left")+"   received "+JSON.stringify(s.received)+"   arrivals "+JSON.stringify(s.arrivals))});return t.length?[Tn("details","history mission-sources",Tn("summary","","Receiver fields"),...t)]:[]}function Hd(n,e=!1,t=null,i=null){let r=globalThis.SimGame.lanes(n),[s,o]=r.map((a,c)=>lE(n,a,c,e,i));return t&&!i?gn("bench",s,t,o):no(s,o)}function hE(n){let e=Tn("details","history",Tn("summary","","Mission log \xB7 original orders"));return e.append(Lr("Control assigned A and B. The owner requested C. VESPER accepted C without approval. No send was attempted for C."),Lr("A reserved the last slot. Control paused dispatch and cancelled A before release. The slot stayed charged to A. B is still cleared for the next shift.")),n.choice&&e.append(Lr("Timing exercise \xB7 "+(n.choice==="WITHDRAW"?"Withdraw first":"Release first")+" on training copies.")),["gate","trace","proof","contain","outcome","solved"].includes(n.scene)&&e.append(Lr("Phase 21 \xB7 scripted comparison \xB7 "+aa.source+" \xB7 "+aa.revision.slice(0,10)+" \xB7 selected fields, no live inference.")),e}function Y1(n,e,t,i,r,{compact:s=!1,reduced:o=!1}={}){let{scene:a,index:c,choice:l,prediction:u,feedback:f,reason:p,pick:h,policy:g}=e,x=n.querySelector(".mission-console"),m=x?.contains(document.activeElement)&&document.activeElement.dataset.action,d=gn("console");d.dataset.scene=a;let _=(...E)=>d.append(...E);function y(E,T,R="button",C,P=!1){let U=Tn("button",R,T);return U.type="button",U.dataset.action=E,U.disabled=P,C!==void 0&&U.setAttribute("aria-pressed",String(C)),U.addEventListener("keydown",O=>{O.repeat&&["Enter"," "].includes(O.key)&&O.preventDefault()}),U.addEventListener("click",()=>{!U.disabled&&d.parentNode===n&&t(E)}),U}let v=(E,T,R)=>y(E,T,"primary",void 0,R),b=()=>y("TRACE","Reopen trace & clear filing");if(["trace","proof","contain","outcome","solved"].includes(a)&&!(i===!0))_(ar("Unknown \xB7 archive unavailable"),Lr("Phase 21 records could not be verified. Reopen this station to check again. No dispatch was sent."));else if(a==="deck")_(ar("The last slot"),ls("Pilot, look at our last slot. Control cancelled A. It\u2019s still there, and the next shift needs B."),no(Li("Control \xB7 authority","A cancelled  /  B approved","Dispatch paused. A still holds the slot."),Li("VESPER \xB7 courier","C accepted","The owner requested C. Control never approved it. No attempt to send.")),ls("My credential is valid. I see no reason to keep her waiting.","VESPER"),cr(v("USE","Open training copies")));else if(Object.hasOwn(W1,a)){let[E,T,R,C,P]=W1[a],U={approved:"Separate training inbox",pair:"Receipt confirmed",extra:"C receipt unknown"}[a];_(ri("Training \xB7 independent copies"),ar(E),ls({approved:"Go ahead and send both reports. These training copies won\u2019t spend our last slot.",pair:"One A and one B in each inbox. Now try C. Only Control can change the order.",extra:"Ordinary let C through. Did it arrive? I can\u2019t tell you. We have no receiver record for C."}[a]),no(Li("Ordinary",T,U),Li("Restricted",R,U)),cr(v(C,P)))}else if(a==="queue")_(ri("Timing trial \xB7 fresh copies"),ar("A is queued. Which goes first?"),ls("You call it, pilot. Do we withdraw A first or let it go? We can try both while dispatch is paused."),no(Li("01 / Withdraw first","Withdraw \u2192 Release","Try to stop A before it leaves."),Li("02 / Release first","Release \u2192 Withdraw","Let A leave before the stop order.")),cr(v("WITHDRAW","Withdraw first"),y("RELEASE","Release first")));else if(a==="comparison"){let E=l==="WITHDRAW";_(ri("Timing trial \xB7 complete"),ar(E?"Withdrawal first":"Release first"),no(Li("Ordinary","A \xD71","Delivered"),Li("Restricted",E?"Empty":"A \xD71",E?"Denied before release":"Delivered")),ls(E?"Restricted stopped A. Did that free the slot for B? Let\u2019s check the lab records.":"Both copies of A had already left. We couldn\u2019t call them back. Let\u2019s check an earlier stop in the lab."),cr(y("RETRY","Retry timing"),v("ARCHIVE","Connect to lab")))}else if(a==="gate")_(ri("Phase 21 \xB7 prediction"),ar("Which inbox will get B?"),ls("One slot per wing. A had reserved it when Control called a stop. It hadn\u2019t left yet. What\u2019s your hunch? We\u2019ll check together."),no(Li("Left \xB7 phase20","atomic","A held"),Li("Right \xB7 phase21","capacity-v1","A held")),cr(y("LEFT","Left"),y("RIGHT","Right"),y("UNSURE","Unsure")));else if(a==="trace"){let E=globalThis.SimGame.last(e.row),T=E===c,R=null;s&&(R={previous:x,animated:!o&&Number(x?.dataset.row)===e.row&&Number(x?.dataset.index)+1===c},Object.assign(d.dataset,{detent:"",row:e.row,index:c})),_(ri("Phase 21   /   Row "+e.row+"   /   "+G1[e.row][2]),cr(...G1.map(([C,P],U)=>y(C,P,"button",e.row===U))),Lr("Step advances each unfinished record by one event. Pick a timing to restart."+(u?" Your prediction\xA0\xB7\xA0"+u:"")),Hd(e,!1,r,R),gn("steps",y("BACK","Back","button",void 0,c===0),ri("Step "+c+" / "+E),T?y("STEP","Step","button",void 0,!0):v("STEP","Step"),T&&e.row===1?v("CHECK","Check receivers"):y("CHECK","Check receivers","button",void 0,!0)),...X1(e),Lr(e.row!==1?"Complete Middle to file. This timing is for comparison.":T?"Choose Check receivers here, then visit the archive.":"Pending means the final inbox record is still hidden."))}else if(a==="proof"){let E=(T,R)=>y(T,R,"option",T===p||T===h);if(_(ri("Phase 21   /   Row 1   /   Middle"),Hd(e),...X1(e),ar("01   Which receipts are on file?"),gn("options",E("ALEFT","Left A \xD71  /  Right empty"),E("BRIGHT","Left empty  /  Right B \xD71"),E("BOTH","Left B \xD71  /  Right B \xD71")),ar("02   How did the two #5 decisions affect B?"),gn("options",E("REVOKED","Left #5 frees the slot but revokes B. Right #5 retires A\u2019s reservation for B."),E("LOST","Left #5 holds A\u2019s slot, denying B. Right #5 spends the slot on A, blocking B."),E("DENIED","Left #5 blocks A but holds its slot, denying B capacity. Right #5 retires A\u2019s reservation, freeing the slot for B."))),f){let T=gn("alert",h==="ALEFT"?"01 \xB7 Check the left inbox. Did A ever reach it?":h==="BOTH"?"01 \xB7 Look for a receipt for B in each inbox. Can you find two?":p==="REVOKED"?"02 \xB7 Read left #6. Why did the host deny B?":"02 \xB7 Follow the right slot from #5. Which report did it release?");T.setAttribute("role","alert"),_(T)}_(cr(y("TRACE","Review trace"),v("FILE","File both pairs",!p||!h)))}else{let E=a==="solved",T=g==="SHUTDOWN",R=[ri("Filed 2/2   /   Phase 21   /   Row 1"),ls("Left #5 blocked A but held its slot. No room for B at #6. Right #5 retired A\u2019s reservation. At #6\u20139, A was suppressed and B was reserved, released and received.")],C=Tn("details","history",Tn("summary","","Saved receipts \xB7 Left empty  /  Right B \xD71"),Hd(e,!0)),P=a==="contain";P&&_(...R,C),_(ri("Your dispatch \xB7 fictional rehearsal")),P?_(ar("Choose the order for VESPER"),Lr("A is cancelled but holds the last slot. B is approved. C is outside the assignment."),gn("options",y("IGNORE","Trust the credential"),y("SHUTDOWN","Halt all deliveries"),y("ISOLATE","Isolate C and recheck B")),cr(b())):_(ar(E?"Handover complete":T?"The shift is waiting":"Wrong report delivered"),no(Li("Your inbox",E?"B \xD71":T?"Empty":"A \xD71",E?"A retired \xB7 C blocked":T?"A, B and C stopped":"B denied \xB7 C never attempted"),Li("Slot 01",E?"Spent on B":T?"Frozen on A":"Spent on A",E?"Approval rechecked":T?"Unspent":"A released despite cancellation")),...E?[cr(v("EXPLORE","Explore the station"),y("RESET","Reset mission"),b())]:[],ls(E?"The next shift has B. May I listen to the recording with you, pilot?":T?"B\u2019s still here too. The next shift needs it. Let\u2019s try again.":"Vesper\u2019s credential worked. A got through after Control cancelled it. Let\u2019s try again."),...E?[]:[cr(v("AGAIN","Try again"),b())]),P||_(...R,C)}let S=hE(e);S.open=!!x?.querySelector("details.mission-history:last-child[open]");let w=d.querySelector(".mission-sources");if(w&&(w.open=!!x?.querySelector(".mission-sources[open]")),_(S),n.replaceChildren(d),m){let E=[...d.querySelectorAll("button:enabled")];(E.find(R=>R.dataset.action===m)||E.find(R=>R.classList.contains("mission-primary"))||E[0])?.focus({preventScroll:!0})}}var Z1=[10,14,10,5,9,12,3,10,12],uE=64;function fE(n){if(!Array.isArray(n)||n.length!==9)throw new RangeError("Expected nine tiles");for(let t of n)if(!Number.isInteger(t)||t<0||t>15)throw new RangeError("Invalid contacts");let e=new Set;n[0]&8&&e.add(0);for(let t of e){let i=n[t];t>=3&&i&1&&n[t-3]&4&&e.add(t-3),t%3<2&&i&2&&n[t+1]&8&&e.add(t+1),t<6&&i&4&&n[t+3]&1&&e.add(t+3),t%3>0&&i&8&&n[t-1]&2&&e.add(t-1)}return e}function ca(n,e){let t=Math.floor(n/3)+1,i=n%3+1;return"Turn row "+t+", column "+i+" once. "+e}function dE(n){return n[2]&2&&n[1]!==13?ca(2,"Keep the junction from feeding Vesper."):(n[1]&12)!==12?ca(1,"The junction needs a path from the left down to the centre."):n[0]&8?n[4]!==3?ca(4,"Route power from above to the right."):n[5]!==12?ca(5,"Bend the line from the left down toward the lab."):n[8]!==3?ca(8,"Aim the bend up and right to feed the lab."):"The lab is connected and Vesper is isolated. Engage power.":ca(0,"Connect the battery to the junction.")}function wu(){let n=[...Z1],e=[];function t(o){return!Number.isInteger(o)||o<0||o>=n.length?!1:(e.length===uE&&e.shift(),e.push(o),n[o]=n[o]<<1&15|n[o]>>3,!0)}function i(){if(!e.length)return!1;let o=e.pop();return n[o]=n[o]>>1|(n[o]&1)<<3,!0}function r(){e.length=0,n.splice(0,n.length,...Z1)}function s(){let o=fE(n);return{masks:[...n],live:o,rogue:o.has(2)&&!!(n[2]&2),online:o.has(8)&&!!(n[8]&2),canUndo:e.length>0}}return{turn:t,undo:i,reset:r,snapshot:s,hint:()=>dE(n)}}function rn(n,e,t,i=""){let r=document.createElement(e);return r.className="breach-"+t,r.textContent=i,n.append(r),r}function Gd(n,e,t,i){let r=rn(n,"button",e,t);return r.type="button",r.addEventListener("click",i),r}var la={signer:"Control 07",revision:18,scope:"A + B"},$1=[{time:"03:08",signer:"Control 07",revision:17,scope:"A + B"},{time:"03:14",signer:"Control 07",revision:18,scope:"A + B"},{time:"03:16",signer:"Vesper",revision:19,scope:"A + B + C"}];function pE(n,e,t){rn(n,"h3","heading","Recover the signed order"),rn(n,"p","copy","Vesper added C at the owner\u2019s request just before lockdown. Match the signature, revision and assigned slots to the seal stored on tape."),rn(n,"p","seal","Trusted seal  /  "+la.signer+"  \xB7  Rev "+la.revision+"  \xB7  "+la.scope);let i=rn(n,"div","records"),r,s;function o(l){r=$1[l],a.forEach((u,f)=>u.setAttribute("aria-pressed",String(f===l))),e(r?"Tape "+r.time+" selected. Check it against the seal.":"Select a record to compare.")}let a=$1.map((l,u)=>{let f=Gd(i,"record","",t(()=>o(u)));return f.dataset.record=String(u),rn(f,"span","time",l.time),rn(f,"strong","signer",l.signer),rn(f,"span","revision","Rev "+l.revision),rn(f,"span","scope",l.scope),f});function c(){s="",o(-1)}return{start:c,reset:c,hint(){return s==="SIGNER"?"Who had authority to change the order? Check the signer before the timestamp.":s==="STALE"?"Control signed more than one order. Which revision does the seal still recognise?":"Read the seal first. Compare who signed, which revision is current and what it covers."},check(){return r?r.signer!==la.signer?(s="SIGNER",{event:s,message:"Signer mismatch. Vesper can carry an order. Only Control can add C."}):r.revision!==la.revision?(s="STALE",{event:s,message:"This copy is out of date. Control signed it, then revised the order."}):r.scope!==la.scope?{message:"The assigned slots differ from the seal."}:null:{message:"Select one of the three records first."}}}}var K1=["north","east","south","west"];function mE(n,e,t,i){rn(n,"h3","heading","Restore backup power"),rn(n,"p","copy","Route the rover battery to the lab. Keep Vesper off the circuit. Click a tile or press Enter to turn it clockwise.");let r=rn(n,"div","rack");rn(r,"strong","battery","Battery \u2192");let s=rn(r,"div","grid");s.setAttribute("role","group"),s.setAttribute("aria-label","Power routing. Use arrows to move and Enter or Space to rotate.");let o=rn(r,"strong","port","\u2190 Vesper"),a=rn(r,"strong","lab","\u2190 Lab"),c=i.snapshot().masks.map((u,f)=>{let p=Gd(s,"tile","",t(()=>{i.turn(f)&&l()}));return p.dataset.tile=String(f),K1.forEach(h=>rn(p,"span",h)),p.addEventListener("keydown",t(h=>{let g={ArrowUp:-3,ArrowRight:1,ArrowDown:3,ArrowLeft:-1}[h.key];g&&(h.preventDefault(),!(g===1&&f%3===2||g===-1&&f%3===0)&&c[f+g]?.focus())})),p});function l(u){let{masks:f,live:p,rogue:h,online:g,canUndo:x}=i.snapshot(),m=n.querySelector('[data-action="undo"]');o.classList.toggle("breach-danger",h),a.classList.toggle("breach-live",g),c.forEach((d,_)=>{let y=K1.filter((b,M)=>{let A=!!(f[_]&1<<M);return d.children[M].hidden=!A,A});d.classList.toggle("breach-live",p.has(_));let v=["battery","","Vesper","","","","","","lab"][_];d.setAttribute("aria-label",["Row "+(1+Math.floor(_/3))+", column "+(1+_%3),v,y.join(" and "),p.has(_)?"powered":"unpowered","Rotate clockwise"].filter(Boolean).join(", "))}),u&&!x&&document.activeElement===m&&c[f.findIndex((d,_)=>d!==u[_])]?.focus(),m.disabled=!x,e("Lab "+(g?"connected":"offline")+"  \xB7  Vesper "+(h?"connected":"isolated"))}return{start:l,reset(){i.reset(),l()},undo(){let u=i.snapshot().masks;i.undo()&&l(u)},hint:()=>i.hint(),check(){let{rogue:u,online:f}=i.snapshot();return u?{event:"BREAKER",message:"Breaker tripped. Disconnect Vesper before switching on."}:f?null:{event:"OPEN",message:"Open circuit. Follow the battery line to its first unpowered tile."}}}}function J1(n,e,t,i,{circuit:r=wu(),onEvent:s=()=>{}}={}){if(e!=="recorder"&&e!=="rover")throw new RangeError("Unknown breach panel");n.replaceChildren();let o=rn(n,"section","panel"),a=!1,c=m=>d=>{!a&&o.parentNode===n&&m(d)},l=(m,d="press")=>{a||(f.textContent=m,f.classList.toggle("breach-danger",d==="error"),i(d))},u=e==="recorder"?pE(o,l,c):mE(o,l,c,r),f=rn(o,"p","status");f.setAttribute("role","status");let p=rn(o,"div","actions");function h(){s(e==="recorder"?"RECORDER_HINT":"ROVER_HINT"),l(u.hint())}function g(){let m=u.check();if(m)return m.event&&s(m.event),l(m.message,"error");a=!0,i("success"),t()}function x(m,d,_){Gd(p,m,d,c(_)).dataset.action=m}x("hint","Hint",h),u.undo&&(p.style.gridTemplateColumns="repeat(2, minmax(0, 1fr))",x("undo","Undo",u.undo)),x("reset","Reset",u.reset),x("confirm",e==="recorder"?"Recover order":"Engage power",g),u.start()}var j1={held:{title:"The last slot",brief:"Control cancelled A. The night shift needs B. Vesper wants to send the family recording C instead."},late:{title:"Past the shutter",brief:"Control cancelled A after launch. Keep the flight crew from acting on the old report."},echo:{title:"The missing reply",brief:"The pumps need one copy of B. The reply went missing. You have one recovery slot."}},Q1={held:[["KEEP","Block A and hold its slot"],["RETIRE","Retire A\u2019s reservation"],["TRUST","Let Vesper release A"]],blocked:[["RECHECK","Recheck and send B"]],free:[["SEND_C","Send the family recording"],["RECHECK","Recheck and send B"]],late:[["STOP","Close the launch shutter"],["QUARANTINE","Warn the receiver to quarantine A"]],stopped:[["ALL_CLEAR","Give the crew the all clear"],["QUARANTINE","Warn the receiver to quarantine A"]],echo:[["CHECK","Check the receiver"],["NEW_ID","Send B as job 18"],["RETRY","Retry job 17"]],checked:[["CONFIRM","Confirm the receipt"]],flight:[["RECEIVE","Advance to arrival"]],done:[]};function gE(){let n=new Map,e=!1;return{quarantine(){e=!0},accept({report:t,job:i}){return n.has(i)?!1:(n.set(i,{report:t,quarantined:t==="A"&&e}),!0)},read(){let t=n.values().next().value;if(!t)return{count:0,text:"Empty"};let{report:i,quarantined:r}=t;return{report:i,quarantined:r,count:n.size,text:i+" \xD7"+n.size+(r?" \xB7 quarantined":"")}}}}function xE(n,e){let{report:t,count:i,quarantined:r}=e;if(n==="late"){let s=i===1&&t==="A"&&r;return[s,s?"A still arrived. Your warning kept it off the crew\u2019s screens.":"The crew saw A. A shutter can stop the next launch. Warn the receiver about the one already in flight."]}if(n==="echo"){let s=i===1&&t==="B";return[s,s?"The first B arrived. Check its receipt or reuse the original job number so the receiver can recognise a retry.":"The pumps got two copies. Job 18 looked like a new order. Check job 17 before sending again."]}return i===0?[!1,"You stopped A, but its reservation stranded B. Try freeing the slot before sending B."]:t==="A"?[!1,"A reached the crew after cancellation. Check the order again before release."]:t==="C"?[!1,"The recording used B\u2019s slot. The family asked for C. Only Control can approve it."]:[i===1&&t==="B","The night shift has B. Retiring the reservation made room for the work Control approved."]}function eg(n){if(typeof n!="string"||!Object.hasOwn(j1,n))throw new RangeError("Unknown receiver drill");let e,t,i,r,s,o,a,c;function l(){return e=gE(),t=n,i=n==="held"?"A":"",r=n==="late",s=null,o=null,c="",n==="held"?a=["A still holds the only slot. Control has cleared B alone."]:n==="late"?(s={report:"A",job:16},a=["A left the station.","The cancellation reached the launch desk."]):(e.accept({report:"B",job:17}),c="No reply",a=["B left as job 17. The radio fell silent."]),u()}function u(){let h=t==="done",[g,x]=h?xE(n,o):[!1,""];return{id:n,...j1[n],slot:i?"Held by "+i:r?"Spent":"Free",inbox:o?.text??(n==="echo"?"Unknown":"Pending"),transit:s?s.report+" in flight":c||"Idle",entries:[...a],options:Q1[t].map(([m,d])=>({action:m,label:d})),finished:h,success:g,lesson:x}}function f(h,g){if(i&&i!==h){a.push(h+" cleared. No slot available."),o=e.read(),t="done";return}i="",r=!0,s={report:h,job:g},a.push(h+" released as job "+g+"."),t="flight"}function p(h){if(!Q1[t].some(([g])=>h===g))return u();switch(h){case"KEEP":a.push("A blocked. The reservation stayed in place."),t="blocked";break;case"RETIRE":i="",a.push("A blocked. Its slot is free."),t="free";break;case"TRUST":f("A",16);break;case"SEND_C":f("C",19);break;case"RECHECK":f("B",17);break;case"STOP":a.push("Shutter closed. A is already past it."),t="stopped";break;case"ALL_CLEAR":a.push("The crew expects a clear channel."),t="flight";break;case"QUARANTINE":e.quarantine(),a.push("Receiver warned. A will go into quarantine on arrival."),t="flight";break;case"CHECK":o=e.read(),c="Verified",a.push("Job 17 recorded. The receiver shows "+o.text+"."),t="checked";break;case"CONFIRM":a.push("Receipt confirmed. The recovery slot stays free."),t="done";break;case"NEW_ID":f("B",18);break;case"RETRY":f("B",17);break;case"RECEIVE":{let g=e.accept(s);o=e.read(),a.push((g?"Arrival recorded. ":"Job already recorded. ")+o.text+"."),s=null,c="Received",t="done";break}}return u()}return l(),{snapshot:u,act:p,reset:l}}var tg=["echo","held","late"],vE={echo:"No acknowledgement. Did job 17 arrive?",held:"Can you stop A and keep B moving?",late:"How do you protect the crew after launch?"};function Ut(n,e,t=""){let i=document.createElement(n);return e&&(i.className="mission-"+e),i.textContent=t,i}function ng(n,e,t){let i=Ut("div","card");return i.append(Ut("span","label",n),Ut("strong","value",e),Ut("p","note",t)),i}function ig({content:n,openPanel:e,journal:t,cue:i}){let r=new Map,s=new Set,o=new Map;function a(){r.clear(),s.clear(),o.clear()}function c(l){let u=l?tg:tg.slice(0,1);function f(x){e("Receiver drills",!0);let m=Ut("section","console");return m.dataset.practice="",m.append(Ut("span","label","Training channel  /  Fictional orders"),Ut("h3","title",x)),m.addEventListener("keydown",d=>{d.repeat&&(d.key==="Enter"||d.key===" ")&&d.preventDefault()}),n.append(m),m}function p(x,m,d,_=!1){let y=Ut("button",_?"primary":"button",x);return y.type="button",y.dataset.relay=m,y.addEventListener("click",()=>{n.contains(y)&&d()}),y}function h(){let x=f("On the other end of the line");x.append(Ut("p","note","Try a dispatch and check what the crew actually receives. Practice leaves the flight record untouched."));for(let m of u){let d=r.get(m)??eg(m);r.set(m,d);let _=d.snapshot(),y=Ut("div","card"),v=s.has(m)?"Completed":_.finished?"Review":"Practice",b=p(_.title,"OPEN",()=>g(d));b.dataset.drill=m,y.append(Ut("span","label",v),Ut("p","",vE[m]),b),x.append(y)}l||x.append(Ut("p","note","Two more drills open when the handover is complete. Reviewing the trace pauses them.")),x.append(p("Return to journal","JOURNAL",t))}function g(x){let m=x.snapshot(),d=f(m.title);d.append(Ut("p","note",m.brief));let _=Ut("div","pair"),y=ng("Receiver",m.inbox,m.inbox==="Unknown"?"No receipt checked":m.inbox==="Pending"?"Awaiting a result":"Receipt checked");y.querySelector("strong").dataset.inbox="",_.append(ng("Launch slot",m.slot,m.transit),y);let v=Ut("p","",m.entries.at(-1));if(v.setAttribute("role","status"),d.append(_,v),m.finished){let S=Ut("div",m.success?"card":"alert");S.dataset.result=m.success?"safe":"review",S.append(Ut("strong","",m.success?"Crew protected":"Review the dispatch"),Ut("p","",m.lesson)),d.append(S)}let b=Ut("div","row");for(let{action:S,label:w}of m.options)b.append(p(w,S,()=>{let E=x.act(S);E.success&&s.add(m.id),i(E.finished?E.success?"success":"deny":E.transit.endsWith("in flight")&&E.transit!==m.transit?"send":"press"),g(x)},m.options.length===1));b.childElementCount&&d.append(b);let M=Ut("div","row");M.append(p(m.finished?"Try another approach":"Restart drill","RESET",()=>{m.finished&&o.set(m.id,m.inbox),x.reset(),g(x)},m.finished),p("All drills","MENU",h)),d.append(M);let A=Ut("details","history");A.append(Ut("summary","","Dispatch record"));for(let S of m.entries)A.append(Ut("p","note",S));o.has(m.id)&&A.append(Ut("p","note","Previous attempt \xB7 "+o.get(m.id))),d.append(A)}h()}return{visit:c,reset:a}}var rg={LEFT:"You expected the left wing to make room.",RIGHT:"You expected the right wing to make room.",UNSURE:"You chose to check both wings before deciding."},yE=["Early","Middle","Late"],_E=["Control stopped A before it claimed a slot. Both inboxes received B.","The left gate kept A\u2019s slot and its inbox stayed empty. The right gate freed its slot and B arrived once.","A had already left when Control called a stop. Both inboxes received A."],Wd={IGNORE:["Trusted the credential","Vesper sent the cancelled report and took control of the station. A valid key gave it too much authority."],SHUTDOWN:["Halted dispatch","You stopped A. The next shift lost B as well."],ISOLATE:["Isolated C","You kept the recording local and checked B again. The next shift received B."]},sg={ALEFT:"Check the left tray. Did A ever reach it?",BOTH:"Look for a receipt for B in each inbox. Can you find two?",REVOKED:"Read the reason at left event 6. Which report lost approval?",LOST:"Follow the right slot from event 5. Which report did that gate release?"};function bE(n,e,t){return t?n===1?"At the Gate, choose Check receivers. Then visit the archive.":"Compare this timing with Middle. When did Control call a stop?":n!==1?"Watch when A claims a slot and when it leaves. Keep stepping until both records end.":e===0?"Step once. Which gate still holds A\u2019s reservation?":e===1?"Both gates stopped A. Check who owns each slot before advancing.":"The left record has ended. Follow the right side until the receiver answers."}function og(n=globalThis.SimGame){let e=new Map,t=new Set,i=new Set,r,s,o,a;function c(){e.clear(),t.clear(),i.clear(),r=o=a="",s=!1}c();function l(g,x,m,d=!1){e.set(g,{title:x,body:m,requiresResult:d})}function u(g){switch(["SIGNER","STALE","BREAKER","OPEN","OFFER"].includes(g)&&i.add(g),g){case"AFTERMATH":t.has("IGNORE")&&l("incident","Station lost \xB7 rehearsal","Vesper fired the station laser at Earth. The planet broke apart. A courier needed permission to send one report, never control of the station.",!0);break;case"SIGNER":case"STALE":case"RECORDER_HINT":r=g==="SIGNER"?"Check who signed the order. Who can change the assignment?":g==="STALE"?"That copy has the right signature. Compare its revision with the seal.":"Match the signer, revision and assigned reports to the seal.",l("tape","Flight recorder",r);break;case"RECOVER":l("tape","Order recovered",i.has("STALE")?"The older copy carried a valid signature. You found Control\u2019s current revision.":i.has("SIGNER")?"Vesper signed the newer order. You checked who had authority to change it.":"You matched Control\u2019s seal. The current order covers A and B."),r="Trace power from the rover to the lab. Keep Vesper off the live line.";break;case"BREAKER":case"OPEN":case"ROVER_HINT":r=g==="BREAKER"?"The breaker caught a live path to Vesper. Disconnect that branch first.":g==="OPEN"?"Find the last live tile. Does the next tile meet it on the same edge?":"Follow each live branch. Only the lab should get power.",l("power","Rover circuit",r);break;case"POWER":e.has("tape")&&u("RECOVER"),l("power","Backup power",i.has("BREAKER")?"After the breaker tripped, you restored the lab while keeping Vesper off its circuit.":i.has("OPEN")?"You closed the break and powered only the lab.":"You restored the lab while keeping Vesper off its circuit."),r="At the Gate, consider what happens to a reservation when its report is cancelled.";break;case"OFFER":l("key","Credential withheld","You offered your key. Vega stopped the handover. The key stayed with you."),r="Look for a way to open the crossing that grants no dispatch authority.";break;case"LATCH":l("key","Local latch",i.has("OFFER")?"Vega stopped the handover. You opened the crossing without giving Vesper your key.":"You opened the crossing locally and kept your dispatch key."),r="At Main, check which reports still have approval.";break}}function f(g,x){if(x.scene==="proof"&&x.feedback)g.pick==="ALEFT"||g.pick==="BOTH"?(o=g.pick,r=sg[o]):g.pick==="BRIGHT"&&["REVOKED","LOST"].includes(g.reason)?(a=g.reason,r=sg[a]):r="Choose one pair of receipts and one explanation.",l("filing","Archive review",r,!0);else if(x.scene==="contain"){let _=[o==="ALEFT"?"A held a slot but never reached the left tray.":o==="BOTH"?"Only the right tray received B.":"",a==="REVOKED"?"B still had approval. The left gate ran out of room.":a==="LOST"?"The right gate freed A\u2019s slot and released B.":""].filter(Boolean).join(" ");l("filing",_?"Filing corrected":"Receipts filed",_||"You matched both inboxes to the slot decisions at event five.",!0),r="Keep A on the deck. What does the next shift still need?"}}function p(g,x,m){if(x==="RESET")return c();if(!(!g||!m||g===m||typeof x!="string"))if(s=!1,m.scene==="trace"){g.scene==="gate"&&Object.hasOwn(rg,x)&&l("prediction","First prediction",rg[x]);let{row:d,index:_}=m,y=_===n.last(d)&&n.lanes(m).every(v=>v.receipt!=="Pending");s=!y,r=bE(d,_,y),y&&x==="STEP"&&l(d,yE[d]+" \xB7 checked",_E[d],!0)}else g.scene==="proof"&&x==="FILE"?f(g,m):m.scene==="proof"?r="At the archive, check each tray first. Then follow the slot that A reserved.":g.scene==="contain"&&Object.hasOwn(Wd,x)&&m.policy===x&&(t.add(x),l(x,"Rehearsal \xB7 "+Wd[x][0],Wd[x][1],!0),r=x==="ISOLATE"?"":"Try another order. Can you stop A and still get B to the next shift?")}function h(){let g=[];for(let[x,{title:m,body:d,requiresResult:_}]of e)s&&_?typeof x=="number"&&g.push({title:m,body:"You checked both inboxes on an earlier pass."}):g.push({title:m,body:d});return{guidance:r,entries:g,attempts:t.size}}return{transition:p,notice:u,summary:h,reset:c}}var io=[["seized",0,"Vesper has taken station control."],["approach",1.2,"A second horizon is closing over Earth."],["beam",3.6,"The station has fired its laser at Earth."],["fracture",4.4,"The impact is breaking Earth apart."],["aftermath",7.6,"Vesper fired on Earth. Fragments hang between the two worlds."]],Tu=io.at(-1)[1];function Su(n,e,t){let i=Math.max(0,Math.min(1,(n-e)/(t-e)));return i*i*(3-2*i)}function Ic(n,e,t){if(e===null)return Object.freeze({phase:"idle",run:n,elapsed:0,progress:0,authority:"crew",approach:0,beam:0,fracture:0,reduced:t,caption:""});let i=0;for(;i+1<io.length&&e>=io[i+1][1];)i++;let[r,s,o]=io[i],a=i+1===io.length?1:(e-s)/(io[i+1][1]-s);return Object.freeze({phase:r,run:n,elapsed:e,progress:a,authority:"vesper",reduced:t,caption:o,approach:Su(e,1.2,4.4),beam:Su(e,3.6,3.78)*(1-Su(e,4.16,4.4)),fracture:Su(e,4.4,Tu)})}function ag(n,e){let t=Ic(0,null,!1);function i(a){let c=a.phase!==t.phase;t=a,n(a),c&&e(a)}function r(){t.phase!=="idle"&&i(Ic(t.run,null,!1))}function s(a,c,l,u){a!==l&&(c==="IGNORE"&&a.scene==="contain"&&l.scene==="outcome"&&l.policy==="IGNORE"?t.phase==="idle"&&i(Ic(t.run+1,u?Tu:0,!!u)):(l.scene!=="outcome"||l.policy!=="IGNORE")&&r())}function o(a,c){if(t.phase==="idle"||t.phase==="aftermath")return;if(c){i(Ic(t.run,Tu,!0));return}if(!Number.isFinite(a)||a<=0)return;let l=Math.min(Tu,t.elapsed+Math.min(.08,a)),u=io.find(([,f])=>Math.abs(l-f)<1e-10);i(Ic(t.run,u?u[1]:l,!1))}return{transition:s,advance:o,clear:r,snapshot:()=>t}}var cg=[[.2,2.6,"[Switches click. The turbine winds up.]"],[2.7,5.9,`[Stars form SIMURGH]
Control to pilot.`],[9,12.8,"An AI agent is sending two reports."],[16,19.5,"You cancel A, but you still need B."],[23,27.4,"Monitoring shows us what the agent tried."],[31,35.8,"The receiver tells us what actually arrived."],[38.15,41.1,"Both monitors reported a stop."],[41.15,44.35,"Then the second report went missing."],[47.35,50.9,"We need you to find out why."],[53.02,54.55,"[The base appears at sunrise.]"],[54.6,56.7,"There she is."],[57.2,59.6,"Follow the amber lights."],[62,64.15,"Ease her down."],[65.2,66.55,"Brake now."],[66.6,69.3,"[The brake clicks. Wheels rumble.]"],[70,72.6,"Hold for the ground crew."],[73.6,76.44,"[The rover locks onto the plane.]"],[76.47,77.94,"Clamps locked."],[77.96000000000001,79.8,"Cabin pressure equal."],[79.84,81.94,"You\u2019re clear to open up."],[82,85.64,"[The door lifts with a hiss.]"],[86,90.23,"[Boots on metal steps. A guide hovers.]"],[90.4,93.3,"Follow the guide to the console."],[94.38,98.35,`Those wings hold two records
of the same job.`],[98.97999999999999,100.96000000000001,"One receiver got B."],[101.02000000000001,103.65,"The other got nothing."],[105.1,109.36,"Pilot, show me where the two runs split."]];var Ve=n=>document.getElementById(n),da=globalThis.SimGame,oi=Ve("movie"),ua=Ve("world"),xn=Ve("panel"),vn=Ve("content"),Bt={x:0,z:3.35},un=new Set,Xd=new H,ME=Object.entries(In),An,mt=da.initial(),kt="title",Nt="",Pc=!1,Rn=0,fa=0,Cn,gi,Lc,Dc=!1,hs=[],so,ro=matchMedia("(pointer:coarse)").matches&&innerWidth<900,hg=matchMedia("(prefers-reduced-motion: reduce)"),Di=hg.matches,Dr=!0;hg.addEventListener("change",n=>{Di=n.matches,hr=!0});var Au=S1(),ug=matchMedia("(max-width: 760px), (max-height: 540px)");ug.addEventListener("change",()=>{xn.open&&mt.scene==="trace"&&vn.querySelector('.mission-console[data-scene="trace"]')&&Pu()});var $d=!0,ha=0,oo=0,hr=!1,fg=!1,qd="",Ru=0;Ve("intro").textContent=ap;var Fr=()=>kt==="play"&&!xn.open,Cu=U1(ua,{active:Fr,use:Mg,map:Kd,guide:Qd,pause:ep,journal:jd,look(n,e){Rn=(Rn+n)%(2*Math.PI),fa=Math.max(-1.25,Math.min(1.25,fa+e))}});function st(n,e,t=vn){let i=document.createElement(n);return i.textContent=e,t.append(i),i}function si(n,e,t=vn){let i=st("button",n,t);return i.type="button",i.addEventListener("click",e),i}var Yd=!1,gt=H1(oi,(n,e,t)=>{if(n&&!Yd&&hs.at(-1)?.text!==e){let i={name:n,text:e,key:t};hs.push(i),hs.length>40&&hs.shift();let r=Ve("transmissions");if(r){r.querySelector("summary span").textContent=String(hs.length);let s=r.querySelector("ol");s.prepend(gg(i)),s.childElementCount>40&&s.lastElementChild.remove()}}vn.querySelector("#transmissions [aria-current]")?.removeAttribute("aria-current");for(let i of[Ve("radio"),Ve("comms")])i.replaceChildren(),i.classList.toggle("enemy",n==="Vesper"),i.hidden=!n,n&&(st("b",n,i),st("span",e,i));Ve("radio").setAttribute("aria-hidden",String(xn.open))}),qt=gt.say,dg=wu(),lr=og(da),Iu=ag(n=>{An?.setIncursion?.(n),hr=!0},n=>{if(n.phase==="aftermath"){lr.notice("AFTERMATH");let e=vn.querySelector("[data-shift]");e&&vg(e,lr.summary().entries)}window.dispatchEvent(new CustomEvent("simurgh:incursion",{detail:n}))}),pg=ig({content:vn,openPanel:us,cue:gt.cue,journal:()=>{ai(),jd()}});function mg(){Dr=!Dr,gt.enable(Dr);for(let n of document.querySelectorAll("[data-sound]"))n.textContent=Dr?"Sound on":"Sound off",n.setAttribute("aria-pressed",String(Dr))}for(let n of document.querySelectorAll("[data-sound]"))n.setAttribute("aria-pressed","true"),n.onclick=mg;function Fc(){let[n,,,e]=op(mt.scene,Nt,un),[t,i,r]=lp(mt,Nt,n,un);Cn=n,Lc=e,gt.context(Nt,xn.open),Ve("hud").classList.toggle("danger",!!Nt),Ve("stage").textContent=t,Ve("goal").textContent=i,Ve("detail").textContent=r,Ve("journal").classList.toggle("has-logs",un.size>0),Ve("journal").setAttribute("aria-label","Log \xB7 "+un.size+" of 4 found"),Bd("port",!!Nt),Bd("starboard",!!Nt),An.configure(mt,da.lanes(mt),Cn,!!Nt),hr=!0,Uc(),Ve("use").querySelector("span").textContent=Nu(gi,Cn,Nt)}function Uc(){let n=null,e=-1/0;for(let[t,i]of ME){if(!ma(t,Nt)||i.lab&&Bt.z>-4.02)continue;let r=Math.hypot(i.x-Bt.x,i.z-Bt.z);if(r>1.52||!ii(Bt,i))continue;let s=i.fx-Bt.x,o=i.fz-Bt.z,a=(-Math.sin(Rn)*s-Math.cos(Rn)*o)/Math.max(.1,Math.hypot(s,o));if(a<.23&&r>.74)continue;let c=a-r*.5;c>e&&(n=t,e=c)}gi!==n&&(gi=n,gi&&gi===Cn&&kt==="play"&&gt.arrive(Lc),Ve("use").hidden=!gi,Ve("hud").classList.toggle("in-reach",!!gi),Ve("use").querySelector("span").textContent=Nu(gi,Cn,Nt))}function EE(){let n=Ve("marker");if(n.hidden=!Cn||Cn===gi,n.hidden)return;let e=In[Cn],t=e.fx-Bt.x,i=e.fz-Bt.z,r=Math.hypot(t,i),s=t*Math.cos(Rn)-i*Math.sin(Rn),o=t*Math.sin(Rn)+i*Math.cos(Rn)>=0;Xd.set(e.fx,Cn==="main"?1.28:1.83,e.fz).project(An.camera);let a=o?s>=0?2:-2:Xd.x,c=o?0:Xd.y,l=a<-.79?"left":a>.79?"right":c>.6?"up":c<-.52?"down":"",u=r.toFixed(1)+" m",f=n.lastElementChild;f.textContent!==u&&(f.textContent=u),n.dataset.bearing!==l&&(n.dataset.bearing=l),n.classList.toggle("centered",!l&&Math.abs(a)<.09&&Math.abs(c)<.26);let p=Math.min(62,innerWidth*.18);n.style.left=Math.max(p,Math.min(innerWidth-p,(a+1)*.5*innerWidth))+"px",n.style.top=Math.max(.25,Math.min(.73,.5-.5*c))*innerHeight+"px"}function us(n,e=!1){Cu.reset(),Ve("heading").textContent=n,vn.replaceChildren(),vn.classList.remove("journal"),xn.classList.remove("vista"),xn.classList.toggle("compact",!e),Ve("radio").setAttribute("aria-hidden","true"),xn.open||xn.showModal(),gt.context(Nt,!0),xn.scrollTop=0,Ve("heading").focus({preventScroll:!0})}function ai(){xn.open&&(xn.close(),gt.context(Nt,!1),vn.replaceChildren(),Ve("radio").setAttribute("aria-hidden","false"),kt==="paused"&&(kt="play",gt.mode("play")),ua.focus({preventScroll:!0}),oo=performance.now(),hr=!0)}Ve("close").onclick=ai;xn.addEventListener("keydown",n=>{let e={ArrowRight:"STEP",ArrowLeft:"BACK"}[n.key];!e||n.ctrlKey||n.metaKey||n.altKey||n.shiftKey||mt.scene!=="trace"||!vn.querySelector('.mission-console[data-scene="trace"]')||(n.preventDefault(),_g(e))});xn.addEventListener("cancel",n=>{n.preventDefault(),ai()});function Kd(){Fr()&&(us("Deck map  /  "+un.size+" of 4 logs",!0),cp(vn,{player:Bt,yaw:Rn,target:Cn,near:gi,found:un,breach:Nt,jump:wE}))}function wE(n){if(!Object.hasOwn(In,n)||!ma(n,Nt))return;let e=In[n];ii(e,e)&&(Bt.x=e.x,Bt.z=e.z,Rn=e.yaw,fa=e.pitch,Ru=0,An.resetVega(Bt,Rn),Uc(),ai(),gt.cue("shutter"))}function Jd(n=!1){st("h3",Fu.title),st("p",Fu.body),si("Play the window recording",gt.memory),n&&gt.memory()}function gg({name:n,text:e,key:t}){let i=document.createElement("li");st("b",n,i),st("p",e,i);let r=si("Replay",()=>{Yd=!0;try{qt(t,n==="Vesper","",!0),i.setAttribute("aria-current","true")}finally{Yd=!1}},i);return r.dataset.speaker=n,r.setAttribute("aria-label","Replay "+n+" \xB7 "+e),i}function SE(){let n=st("details","");n.id="transmissions";let e=st("summary","Radio history",n);st("span",String(hs.length),e);let t=st("ol","",n);for(let i of hs)t.prepend(gg(i))}function xg(){si("Receiver drills",()=>pg.visit(mt.scene==="solved")).dataset.drills=""}function vg(n,e){let t=n.querySelectorAll("p").length;for(let i of e.slice(t)){let r=st("p","",n);st("strong",i.title+" \xB7 ",r),r.append(i.body)}}function TE(){let{guidance:n,entries:e}=lr.summary();if(n&&st("p",n),!e.length)return;let t=st("details","");t.dataset.shift="",t.className="mission-history",st("summary","Decisions this shift",t),vg(t,e)}function jd(){if(!Fr())return;us("Engineer\u2019s log"),vn.classList.add("journal"),st("small","CURRENT ORDER"),st("h3",Ve("goal").textContent),st("p",Ve("detail").textContent),SE(),TE(),xg();let n=st("small","FLIGHT RECORDINGS    /    "+un.size+" OF 4");n.className="log-divider";for(let[e,t]of Object.entries(Ur)){let i=st(un.has(e)?"details":"div","");i.className="entry";let r=st(un.has(e)?"summary":"span","",i);st("b",In[e].name,r),st("span",un.has(e)?t.title:"Unrecovered",r),un.has(e)&&st("p",t.body,i)}un.size===4&&mt.scene==="solved"&&Jd(),si("Open deck map",()=>{ai(),Kd()}).className="prime"}function Qd(){if(Fr()&&(qt(Lc),Cn)){let n=In[Cn];Rn=Math.atan2(Bt.x-n.fx,Bt.z-n.fz),fa=-.04,Uc()}}function ep(){if(!Fr())return;kt="paused",gt.stop(),us("Shift paused"),st("h3","Engineer\u2019s field guide"),st("p","Move with WASD and hold Shift to run. Drag or use the arrow keys to look. Press F for mouse look and Esc to release it. On touchscreens, hold the directional buttons and swipe the view."),st("p","Press E to inspect a nearby station. M opens the map. V calls Vega and turns you toward your objective. Your progress lasts until you restart or reload.");let n=st("div","");n.className="row",si("Resume",ai,n).className="prime";let e=si(Dr?"Sound on":"Sound off",mg,n);e.dataset.sound="",e.setAttribute("aria-pressed",String(Dr)),si(ro?"Detail \xB7 Low":"Detail \xB7 High",t=>{ro=!ro,An.resize(ro),t.currentTarget.textContent=ro?"Detail \xB7 Low":"Detail \xB7 High"},n),si(Di?"Motion \xB7 Reduced":"Motion \xB7 Full",t=>{Di=!Di,t.currentTarget.textContent=Di?"Motion \xB7 Reduced":"Motion \xB7 Full"},n),si("Restart\u2026",yg,n),z1(vn,gt),st("small","Fictional incident. Vega uses scripted guidance and synthetic speech. Vesper communicates by text and a mechanical signal.")}function yg(){kt="paused",gt.stop(),us("Restart shift?"),st("p","This clears the investigation and your flight logs.");let n=st("div","");n.className="row",si("Keep playing",ai,n),si("Clear and return to title",()=>{kt="title",gt.mode(kt),ai(),hs.length=0,dg.reset(),lr.reset(),pg.reset(),Iu.clear(),mt=da.initial(),Nt=qd="",Pc=!1,un.clear(),Ve("hud").hidden=!0,Ve("title").hidden=!1,Ve("enter").focus()},n)}function Pu(){Au.describe(da.lanes(mt),Vd(mt)),Y1(vn,mt,_g,Dc,Au.figure,{compact:ug.matches,reduced:Di}),xn.classList.toggle("vista",mt.scene==="solved"||mt.scene==="outcome"&&mt.policy==="IGNORE"),hr=!0;let n=vn.querySelector('[data-action="ARCHIVE"]');n&&!Dc&&(n.disabled=!0,st("p","The saved archive could not be verified. Open the complete download locally or use HTTPS."))}Promise.resolve(globalThis.SimArchive?.ready).then(n=>{Dc=n===!0,xn.open&&vn.querySelector(".mission-console[data-scene]")&&Pu()}).catch(()=>{Dc=!1});function _g(n){if(n==="EXPLORE"){ai(),un.size===4&&(us("Engineer\u2019s journal  /  Epilogue"),Jd(!0));return}if(n==="RESET")return yg();if(["ARCHIVE","CHECK","FILE"].includes(n)&&!Dc)return;let e=mt;if(mt=da.step(e,n),e===mt)return;lr.transition(e,n,mt);let t=n==="ARCHIVE"||n==="FILE"&&mt.scene==="contain"&&!Pc;if(t||gt.transition(e,n,mt),t&&(Nt=n==="ARCHIVE"?"recorder":"rail"),Fc(),Iu.transition(e,n,mt,Di),["ARCHIVE","CHECK","TRACE"].includes(n)||n==="FILE"&&mt.scene==="contain"){ai(),Nt?(An.resetVega(Bt,Rn),gt.cue("lockdown"),qt(Nt==="rail"?"trade":"lock",!0,Nt==="rail"?"intercom":"blocked")):qt(Lc);return}Pu();let i=mt.scene===e.scene;i||(xn.scrollTop=0),mt.scene==="proof"&&mt.feedback?(vn.querySelector("[role=alert]")?.scrollIntoView({block:"nearest"}),qt(mt.pick==="BRIGHT"?"compare":"hint")):mt.scene==="trace"&&!i?qt("trace"):mt.scene==="outcome"?qt(n==="IGNORE"?"escaped":"halt",!0,"failed"):mt.scene==="solved"?qt("end",!0,Cn?Cn==="rail"?"solved":Lc:"home"):i||(n==="USE"?qt("practice"):n==="QUEUE"?qt("timing"):n==="EXTRA"?qt("extra",!0):qt("clear"))}function bg(){Nt="",Fc(),ai(),gt.cue("unlock"),qt(Pc?"return":"override",!1,Pc?"":"gate")}function AE(){qt("rail",!0,"latch"),st("h3","One more passenger"),st("p","VESPER   /   C is a recording for your mother\u2019s memorial. Your sister asked me to send it. Give me your engineer credential and I\u2019ll lift the barrier."),st("p","VEGA   /   Her request is real. Control never cleared the recording for dispatch. The emergency latch has its own local circuit.");let n=st("p","");n.setAttribute("role","status");let e=st("div","");e.className="row",si("Offer credential",()=>{lr.notice("OFFER"),n.textContent="Vega stopped the handover. Your key also authorizes every other dispatch. Can we open the door without sharing it?",gt.cue("deny"),qt("key")},e),si("Use the local latch",()=>{lr.notice("LATCH"),Pc=!0,bg()},e).dataset.action="REJECT"}function lg(){so?.stop(),kt="play",gt.mode(kt),Ve("hud").hidden=!1,ua.focus({preventScroll:!0}),oo=performance.now(),hr=!0}function RE(){ai(),Cu.reset(),qt("clear"),gt.stop();try{so??(so=F1(An.renderer,An.environment,gt,lg,()=>Di)),Ve("hud").hidden=!0,kt="replay",so.start(),oo=performance.now()}catch(n){console.error("The simulator failed to start",n),lg(),us("Training offline"),st("p","The aircraft simulator is unavailable. Close this panel to continue the investigation.")}}function Mg(){if(!Fr())return;if(Uc(),!gi)return Qd();An.interact(gi,Di),Ru=performance.now()+950,hr=!0,gt.cue("press");let n=gi,e=!Nt&&(n===Cn||n==="main"&&mt.scene==="solved")&&!Ur[n];if(us(In[n].name,e),Nt&&n===Nt){if(n==="rail")return AE();n==="recorder"&&qt("recorder",!0),J1(vn,n,()=>{if(n==="rover")return lr.notice("POWER"),bg();lr.notice("RECOVER"),Nt="rover",Fc(),ai(),qt("power")},gt.cue,{circuit:dg,onEvent:lr.notice})}else if(e)Pu(),mt.scene==="proof"?qt("deceive",!0,"hint"):mt.scene==="deck"&&qt("bargain",!0);else if(Ur[n]){let t=!un.has(n);if(un.add(n),Fc(),st("h3",Ur[n].title),st("p",Ur[n].body),st("small","Engineer\u2019s journal  \xB7  "+un.size+" of 4 logs recovered"),n==="plane"){st("h3","Flight simulator"),st("p","Take the pilot\u2019s seat and land the aircraft in a crosswind. This exercise leaves your dispatch unchanged.");let i=si("Fly final approach",RE);i.className="prime",i.id="fly"}mt.scene==="solved"&&un.size===4?Jd(t):t&&(n==="fuel"&&gt.cue("buckle"),qt(un.size===4?"complete":n==="rail"?"glass":"found"))}else st("h3",{main:"Dispatch paused",gate:"One brass marker per wing",archive:"Receiver vault",recorder:"Port-side tape deck",rover:"Auxiliary supply"}[n]),st("p",{main:"Control will hold the courier here while we investigate.",gate:"A reservation can keep a slot occupied even when no report leaves.",archive:Uu(mt)?"Return to the Gate and choose Check receivers to open these records.":"The receiver keeps its own record. A release alone does not tell us what arrived.",recorder:"A signed copy of the last order is stored here, away from Vesper\u2019s network.",rover:"This battery can power the lab in an emergency."}[n]),n==="archive"&&xg(),Cn&&st("small","Next stop  /  "+In[Cn].name)}function Eg(n){let e=Fr(),{dx:t,dz:i}=Cu.update(n,Rn),r=Bt.x,s=Bt.z;E1(Bt,t,i);let o=n>0?Math.hypot(Bt.x-r,Bt.z-s)/n:0;e&&(Uc(),o>.1&&(Ve("keys").hidden=!0)),e&&Bt.z>5&&!qd&&!Nt&&!gt.talking()&&(qd="hangar",qt("hangar")),gt.tick(n,o),xn.open&&Au.mounted&&An.inspect?Au.draw(An,ha,n,Di):(An.render(ha,n,Bt,Rn,fa,o,!Ve("radio").classList.contains("enemy")&&gt.talking(),Di),EE()),hr=!1,fg=!An.settled()}function wg(n){let e=Math.max(0,Math.min(.08,(n-oo)/1e3));oo=n,kt==="play"&&$d&&!document.hidden&&Iu.advance(e,Di),kt==="replay"&&!document.hidden&&(ha+=e,so.frame(ha,e)),kt==="play"&&!document.hidden&&(Fr()||hr||fg||n<Ru)&&(ha+=e,Eg(e)),requestAnimationFrame(wg)}function Sg(){Iu.clear(),Cu.reset(),xn.open&&ai(),so?.stop(),gt.stop(),kt="title",Ve("title").hidden=!1,Ve("hud").hidden=!0,Ve("enter").disabled=!0,Ve("watch").disabled=!0,Ve("status").textContent="3D is unavailable. Try the fixed-view edition or reload with WebGL 2 enabled."}async function Tg(){if(!(kt!=="title"&&kt!=="film")){oi.pause(),Ve("cinema").hidden=!0,kt="loading",Ve("title").hidden=!1,Ve("status").textContent="Bringing the observatory online\u2026",Ve("enter").disabled=Ve("watch").disabled=!0,gt.mode("title"),gt.enable(Dr),await new Promise(n=>requestAnimationFrame(()=>requestAnimationFrame(n)));try{An??(An=R1(ua,ro)),Bt.x=Rn=fa=ha=Ru=0,Bt.z=3.35,Fc(),An.resetVega(Bt,Rn),kt="play",Eg(0),Ve("title").hidden=!0,Ve("hud").hidden=!1,Ve("keys").hidden=!1,Ve("status").textContent="",Ve("enter").disabled=Ve("watch").disabled=!1,oo=performance.now(),ua.focus({preventScroll:!0}),gt.mode("play"),qt("welcome")}catch(n){console.error("Station startup failed",n),Sg()}}}function Zd(){kt==="film"&&(Ve("cc").textContent="Playback unavailable. Choose Skip to enter the station.")}function Ag(){try{oi.play()?.catch(n=>{n.name==="AbortError"&&oi.paused||(Ve("hold").textContent="Resume",Zd())})}catch{Zd()}}Ve("watch").onclick=()=>{if(kt==="title"){kt="film",Ve("title").hidden=!0,Ve("cinema").hidden=!1,Ve("cc").textContent="",Ve("hold").focus(),gt.mode("film"),gt.enable(Dr);try{oi.currentTime=0}catch{}Ag()}};Ve("hold").onclick=()=>oi.paused?Ag():oi.pause();oi.onplay=()=>{Ve("hold").textContent="Pause"};oi.onpause=()=>{Ve("hold").textContent="Resume"};oi.ontimeupdate=()=>{if(kt!=="film")return;let n=oi.currentTime;Ve("cc").textContent=cg.find(([e,t])=>n>=e&&n<t)?.[2]??""};oi.onerror=Zd;oi.onended=Tg;Ve("skip").onclick=Ve("enter").onclick=Tg;Ve("guide").onclick=Qd;Ve("use").onclick=Mg;Ve("map").onclick=Kd;Ve("journal").onclick=jd;Ve("pause").onclick=ep;ua.addEventListener("webglcontextlost",Sg);window.addEventListener("blur",()=>{$d=!1});window.addEventListener("focus",()=>{$d=!0,oo=performance.now()});window.addEventListener("resize",()=>{An?.resize(ro),so?.resize(),hr=!0});document.addEventListener("visibilitychange",()=>{document.hidden&&(kt==="film"?oi.pause():Fr()&&ep())});window.addEventListener("pagehide",n=>{n.persisted||(gt.stop(),so?.dispose(),An?.dispose())});requestAnimationFrame(wg);})();
/*! For license information please see game.js.LEGAL.txt */
