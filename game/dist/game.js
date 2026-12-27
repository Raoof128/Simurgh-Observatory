(()=>{var Er=(n,e,t,i=0,r=-.17,s=1)=>({name:n,x:e,z:t,yaw:i,pitch:r,lab:t<-3.7,fx:e-Math.sin(i),fz:t-Math.cos(i)*s}),Nn={gate:Er("Gate overlook",-4,-4.22),rail:Er("Window rail",0,-6.1,0,.06),archive:Er("Receiver archive",4,-4.22),recorder:Er("Flight recorder",-5.75,-1,Math.PI/2),main:Er("Main console",0,1.45,0,-.09,1.5),orrery:Er("Orrery",5.75,-1,-Math.PI/2),fuel:Er("Fuel pumps",-6,5,Math.PI),plane:Er("Aircraft",0,5.4,Math.PI,.08),rover:Er("Service rover",4.6,4.85,Math.PI)};function M0(n,e,t){if(e==="recorder")return["recorder","Lockdown  /  01","Recover the signed order","blocked"];if(e==="rover")return["rover","Lockdown  /  02","Restore power in the hangar","power"];if(e==="rail")return["rail","Return path sealed","Check the window intercom","intercom"];switch(n){case"gate":case"trace":return["gate","Lab  /  03","Compare the gate records","gate"];case"proof":return["archive","Lab  /  04","Verify both inboxes","archive"];case"contain":case"outcome":return["main","Dispatch  /  05","Recover the last slot","return"];case"solved":{let i=["rail","orrery","plane","fuel"].find(r=>!t.has(r));return[i||null,"Shift complete",i?"Find the logs  \xB7  "+t.size+" / 4":"All four logs recovered",i||"complete"]}default:return["main","Dispatch  /  01","Investigate the stalled courier","welcome"]}}function ja(n,e){return!e||Nn[n].lab===(e==="rail")}var E0="You\u2019re the engineer on call. Control cancelled report A. The next shift is still waiting for B. Meet Vega at the main console.",Qr={plane:{title:"Two left boots",body:"Mum kept a spare left boot under the pilot\u2019s seat. The one she wore had a loose buckle that rang like a bell. She\u2019d never let me fix it."},fuel:{title:"Open mic",body:"On the day Mum died, the pumps fell quiet for eleven minutes. My sister asked me to check the old recordings. One mic caught a little bell. Three steps, a pause. Three more."},orrery:{title:"First orbit",body:"I was teaching Vega to walk around the orrery. Her left foot dragged a bright line in the dust. Control called me away halfway round. When I got back she\u2019d done six laps."},rail:{title:"The owner\u2019s request",body:"My sister filed eleven minutes of pump audio as C for Mum\u2019s memorial. \u201CI want to hear her walk in again.\u201D Vesper said yes. Control never cleared it."}},Of={title:"At her own pace",body:"B\u2019s home. We play C by the window. Each time the bell stops, a foot scrapes across the deck and catches up. \u201CYour mum told me to follow the bell,\u201D Vega says. \u201CShe waited at every turn. May I record that for your sister?\u201D"};var Iv=[["rail",-1,-6.9],["gate",-1,-2.45],["archive",1,-4.9],["recorder",-1,2],["main",1,4],["orrery",1,-.45],["fuel",-1,6.45],["plane",-1,10.9],["rover",1,8.45]],Pv=`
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
  </svg>`;function Bs(n,e,t){let i=document.createElementNS(n.namespaceURI,e);for(let[r,s]of Object.entries(t))i.setAttribute(r,s);return n.append(i),i}function Lv(n,e,t,i,r){return e?"Sealed":n===t?n===i?"Objective \xB7 Here":"Objective":n===i?"You are here":r.has(n)?n==="plane"?"Fly \xB7 Log read":"Log read":n==="plane"?"Fly + log":Qr[n]?"Flight log":Nn[n].lab?"Lab":n==="rover"?"Hangar":"Gallery"}function w0(n,{player:e,yaw:t,target:i,near:r,found:s,breach:o,jump:a}){let c=document.createElement("div");c.className="deck-chart";let l=document.createElement("div");l.className="chart-face",l.innerHTML=Pv;let h=l.querySelector("svg");o&&Bs(h,"rect",{x:-8,y:-3.89,width:16,height:.38,fill:"url(#deck-hatch)",stroke:"#ff946e"});let u=document.createElement("div");u.className="chart-index",Iv.forEach(([g,m,f],_)=>{let{name:x,fx:y,fz:M}=Nn[g],b=document.createElement("button");b.type="button",b.dataset.jump=g,b.disabled=!ja(g,o);let w=b.disabled?"sealed":g===i?"target":g===r?"here":"";b.className=(m<0?"port ":"starboard ")+w,b.style.top=(f+9)/24*100+"%";let T=document.createElement("span");T.textContent=String(_+1).padStart(2,"0"),T.setAttribute("aria-hidden","true");let S=document.createElement("small");S.textContent=Lv(g,b.disabled,i,r,s),b.append(T,x,S),b.addEventListener("click",()=>a(g)),u.append(b);let E=Bs(h,"g",{class:"chart-pin "+w}),A=m*Math.max(2,8.85-Math.abs(f-M));Bs(E,"path",{class:"chart-leader",d:`M${y} ${M}H${A}L${m*8.85} ${f}H${m*10.4}`}),Bs(E,"circle",{cx:y,cy:M,r:.65}),Bs(E,"text",{x:y,y:M+.24,"text-anchor":"middle"}).textContent=_+1,b.disabled||(Bs(E,"circle",{cx:y,cy:M,r:1.18,fill:"transparent",stroke:"none"}),E.addEventListener("click",()=>b.click()),b.onfocus=b.onpointerenter=()=>E.classList.add("lit"),b.onblur=b.onpointerleave=()=>E.classList.remove("lit"))}),Bs(h,"path",{class:"chart-position",transform:`translate(${e.x} ${e.z}) rotate(${-t*180/Math.PI})`,d:"M0-.69 .46.51 0 .27-.46.51Z",stroke:"#03121b","stroke-width":.09});let d=document.createElement("div");d.className="chart-key";let p=document.createElement("span");p.textContent="You";let v=document.createElement("span");v.textContent=o?"Lab crossing sealed":"Choose a station to move there.",o&&(v.className="sealed"),d.append(p,v),c.append(l,u,d),n.replaceChildren(c)}function Hf(n,e=globalThis.SimGame){return n.scene==="trace"&&n.row===1&&n.index===e.last(1)}function S0(n,e,t,i){let r=(s,o,a)=>[s+"   /   "+Nn[t].name,o,a];if(e==="recorder")return r("02","Recover the signed order","Match the flight recorder to Control\u2019s last seal.");if(e==="rover")return r("03","Power the lab","Use the rover battery. Keep Vesper off the circuit.");if(e==="rail")return r("06","Open the return crossing","Answer Vesper at the window intercom.");switch(n.scene){case"gate":return r("04","Predict the delivery","Which gate will make room for report B?");case"trace":return Hf(n)?r("04","Check receivers","Use the Gate console to open the archive."):r("04","Trace the cancellation","Compare both gates in the middle timing trial.");case"proof":return r("05","Verify both inboxes","Match the receipts to the two decisions at event five.");case"contain":case"outcome":return r("07","Recover the last slot","Stop the cancelled report and keep B moving.");case"solved":return t?r("Log "+(i.size+1).toString().padStart(2,"0"),"Read the flight logs",i.size+" of 4 recovered. Follow the story of the missing recording."):["Shift complete","All four logs recovered","Open the log to revisit the final recording."];case"deck":return r("01","Inspect the two reports","Find out what the courier was allowed to send.");case"approved":case"pair":case"extra":return r("01","Test the courier\u2019s orders","Use the training inboxes at Main.");default:return r("01","Check the timing","Try cancelling A before and after release.")}}function zf(n,e,t){return n?n==="main"&&n===e?"Use console":n==="rail"&&t==="rail"?"Answer intercom":n==="rover"&&t===n?"Wire the rover":n==="recorder"&&t===n?"Check recorder":Nn[n].name:""}var am=0,Pd=1,cm=2;var Ld=1,Ah=2,cr=3,Ir=0,gn=1,En=2,Ei=0,Pr=1,Oc=2,Dd=3,Fd=4,ps=5,cs=100,lm=101,hm=102,um=103,fm=104,ta=200,eo=201,Rh=202,dm=203,Vo=204,nh=205,pm=206,mm=207,Ch=208,gm=209,vm=210,xm=211,ym=212,_m=213,bm=214,Ih=0,na=1,Ph=2,Xs=3,Lh=4,Dh=5,Fh=6,Uh=7,Nh=0,Mm=1,Em=2,Nr=0,wm=1,Sm=2,Tm=3,Am=4,Rm=5,Bh=6,Cm=7,xd="attached",Im="detached",Ud=300,to=301,no=302,kh=303,Oh=304,Hc=306,rn=1e3,as=1001,ih=1002,Rn=1003,Pm=1004;var zc=1005;var Tt=1006,Hh=1007;var It=1008;var wi=1009,Nd=1010,Bd=1011,ia=1012,zh=1013,Br=1014,ti=1015,lr=1016,Vh=1017,Gh=1018,ra=1020,kd=35902,Od=35899,Hd=1021,zd=1022,Xn=1023,Go=1026,sa=1027,Wh=1028,Vc=1029,hr=1030,Xh=1031;var qh=1033,Gc=33776,Wc=33777,Xc=33778,qc=33779,Yh=35840,Zh=35841,$h=35842,Kh=35843,Jh=36196,jh=37492,Qh=37496,eu=37808,tu=37809,nu=37810,iu=37811,ru=37812,su=37813,ou=37814,au=37815,cu=37816,lu=37817,hu=37818,uu=37819,fu=37820,du=37821,pu=36492,mu=36494,gu=36495,vu=36283,xu=36284,yu=36285,_u=36286;var fc=2300,rh=2301,th=2302,yd=2400,_d=2401,bd=2402;var Lm=3200,oa=3201;var bu=0,Dm=1,kr="",en="srgb",qs="srgb-linear",dc="linear",wt="srgb";var Ws=7680;var Md=519,Fm=512,Um=513,Nm=514,Vd=515,Bm=516,km=517,Om=518,Hm=519,Ed=35044,io=35048;var Gd="300 es",Ni=2e3,pc=2001;var Lr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},Bn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],T0=1234567,cc=Math.PI/180,Wo=180/Math.PI;function ms(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Bn[n&255]+Bn[n>>8&255]+Bn[n>>16&255]+Bn[n>>24&255]+"-"+Bn[e&255]+Bn[e>>8&255]+"-"+Bn[e>>16&15|64]+Bn[e>>24&255]+"-"+Bn[t&63|128]+Bn[t>>8&255]+"-"+Bn[t>>16&255]+Bn[t>>24&255]+Bn[i&255]+Bn[i>>8&255]+Bn[i>>16&255]+Bn[i>>24&255]).toLowerCase()}function ft(n,e,t){return Math.max(e,Math.min(t,n))}function Wd(n,e){return(n%e+e)%e}function Dv(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function Fv(n,e,t){return n!==e?(t-n)/(e-n):0}function lc(n,e,t){return(1-t)*n+t*e}function Uv(n,e,t,i){return lc(n,e,1-Math.exp(-t*i))}function Nv(n,e=1){return e-Math.abs(Wd(n,e*2)-e)}function Bv(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function kv(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Ov(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Hv(n,e){return n+Math.random()*(e-n)}function zv(n){return n*(.5-Math.random())}function Vv(n){n!==void 0&&(T0=n);let e=T0+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Gv(n){return n*cc}function Wv(n){return n*Wo}function Xv(n){return(n&n-1)===0&&n!==0}function qv(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Yv(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Zv(n,e,t,i,r){let s=Math.cos,o=Math.sin,a=s(t/2),c=o(t/2),l=s((e+i)/2),h=o((e+i)/2),u=s((e-i)/2),d=o((e-i)/2),p=s((i-e)/2),v=o((i-e)/2);switch(r){case"XYX":n.set(a*h,c*u,c*d,a*l);break;case"YZY":n.set(c*d,a*h,c*u,a*l);break;case"ZXZ":n.set(c*u,c*d,a*h,a*l);break;case"XZX":n.set(a*h,c*v,c*p,a*l);break;case"YXY":n.set(c*p,a*h,c*v,a*l);break;case"ZYZ":n.set(c*v,c*p,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Ho(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Gn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var ht={DEG2RAD:cc,RAD2DEG:Wo,generateUUID:ms,clamp:ft,euclideanModulo:Wd,mapLinear:Dv,inverseLerp:Fv,lerp:lc,damp:Uv,pingpong:Nv,smoothstep:Bv,smootherstep:kv,randInt:Ov,randFloat:Hv,randFloatSpread:zv,seededRandom:Vv,degToRad:Gv,radToDeg:Wv,isPowerOfTwo:Xv,ceilPowerOfTwo:qv,floorPowerOfTwo:Yv,setQuaternionFromProperEuler:Zv,normalize:Gn,denormalize:Ho},Ae=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ft(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ft(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Pt=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let c=i[r+0],l=i[r+1],h=i[r+2],u=i[r+3],d=s[o+0],p=s[o+1],v=s[o+2],g=s[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=p,e[t+2]=v,e[t+3]=g;return}if(u!==g||c!==d||l!==p||h!==v){let m=1-a,f=c*d+l*p+h*v+u*g,_=f>=0?1:-1,x=1-f*f;if(x>Number.EPSILON){let M=Math.sqrt(x),b=Math.atan2(M,f*_);m=Math.sin(m*b)/M,a=Math.sin(a*b)/M}let y=a*_;if(c=c*m+d*y,l=l*m+p*y,h=h*m+v*y,u=u*m+g*y,m===1-a){let M=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=M,l*=M,h*=M,u*=M}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,r,s,o){let a=i[r],c=i[r+1],l=i[r+2],h=i[r+3],u=s[o],d=s[o+1],p=s[o+2],v=s[o+3];return e[t]=a*v+h*u+c*p-l*d,e[t+1]=c*v+h*d+l*u-a*p,e[t+2]=l*v+h*p+a*d-c*u,e[t+3]=h*v-a*u-c*d-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(r/2),u=a(s/2),d=c(i/2),p=c(r/2),v=c(s/2);switch(o){case"XYZ":this._x=d*h*u+l*p*v,this._y=l*p*u-d*h*v,this._z=l*h*v+d*p*u,this._w=l*h*u-d*p*v;break;case"YXZ":this._x=d*h*u+l*p*v,this._y=l*p*u-d*h*v,this._z=l*h*v-d*p*u,this._w=l*h*u+d*p*v;break;case"ZXY":this._x=d*h*u-l*p*v,this._y=l*p*u+d*h*v,this._z=l*h*v+d*p*u,this._w=l*h*u-d*p*v;break;case"ZYX":this._x=d*h*u-l*p*v,this._y=l*p*u+d*h*v,this._z=l*h*v-d*p*u,this._w=l*h*u+d*p*v;break;case"YZX":this._x=d*h*u+l*p*v,this._y=l*p*u+d*h*v,this._z=l*h*v-d*p*u,this._w=l*h*u-d*p*v;break;case"XZY":this._x=d*h*u-l*p*v,this._y=l*p*u-d*h*v,this._z=l*h*v+d*p*u,this._w=l*h*u+d*p*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=i+a+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-c)*p,this._y=(s-l)*p,this._z=(o-r)*p}else if(i>a&&i>u){let p=2*Math.sqrt(1+i-a-u);this._w=(h-c)/p,this._x=.25*p,this._y=(r+o)/p,this._z=(s+l)/p}else if(a>u){let p=2*Math.sqrt(1+a-i-u);this._w=(s-l)/p,this._x=(r+o)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+u-i-a);this._w=(o-r)/p,this._x=(s+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ft(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=i*h+o*a+r*l-s*c,this._y=r*h+o*c+s*a-i*l,this._z=s*h+o*l+i*c-r*a,this._w=o*h-i*a-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+i*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;let c=1-a*a;if(c<=Number.EPSILON){let p=1-t;return this._w=p*o+t*this._w,this._x=p*i+t*this._x,this._y=p*r+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=o*u+this._w*d,this._x=i*u+this._x*d,this._y=r*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(A0.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(A0.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*r-a*i),h=2*(a*t-s*r),u=2*(s*i-o*t);return this.x=t+c*l+o*u-a*h,this.y=i+c*h+a*l-s*u,this.z=r+c*u+s*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ft(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,c=t.z;return this.x=r*c-s*a,this.y=s*o-i*c,this.z=i*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Vf.copy(this).projectOnVector(e),this.sub(Vf)}reflect(e){return this.sub(Vf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ft(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Vf=new H,A0=new Pt,at=class n{constructor(e,t,i,r,s,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,c,l)}set(e,t,i,r,s,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=r,h[2]=a,h[3]=t,h[4]=s,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],u=i[7],d=i[2],p=i[5],v=i[8],g=r[0],m=r[3],f=r[6],_=r[1],x=r[4],y=r[7],M=r[2],b=r[5],w=r[8];return s[0]=o*g+a*_+c*M,s[3]=o*m+a*x+c*b,s[6]=o*f+a*y+c*w,s[1]=l*g+h*_+u*M,s[4]=l*m+h*x+u*b,s[7]=l*f+h*y+u*w,s[2]=d*g+p*_+v*M,s[5]=d*m+p*x+v*b,s[8]=d*f+p*y+v*w,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-i*s*h+i*a*c+r*s*l-r*o*c}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,d=a*c-h*s,p=l*s-o*c,v=t*u+i*d+r*p;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/v;return e[0]=u*g,e[1]=(r*l-h*i)*g,e[2]=(a*i-r*o)*g,e[3]=d*g,e[4]=(h*t-r*c)*g,e[5]=(r*s-a*t)*g,e[6]=p*g,e[7]=(i*c-l*t)*g,e[8]=(o*t-i*s)*g,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){let c=Math.cos(s),l=Math.sin(s);return this.set(i*c,i*l,-i*(c*o+l*a)+o+e,-r*l,r*c,-r*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Gf.makeScale(e,t)),this}rotate(e){return this.premultiply(Gf.makeRotation(-e)),this}translate(e,t){return this.premultiply(Gf.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Gf=new at;function Xd(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function mc(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function zm(){let n=mc("canvas");return n.style.display="block",n}var R0={};function Xo(n){n in R0||(R0[n]=!0,console.warn(n))}function Vm(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}var C0=new at().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),I0=new at().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function $v(){let n={enabled:!0,workingColorSpace:qs,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===wt&&(r.r=Cr(r.r),r.g=Cr(r.g),r.b=Cr(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===wt&&(r.r=zo(r.r),r.g=zo(r.g),r.b=zo(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===kr?dc:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Xo("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Xo("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[qs]:{primaries:e,whitePoint:i,transfer:dc,toXYZ:C0,fromXYZ:I0,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:en},outputColorSpaceConfig:{drawingBufferColorSpace:en}},[en]:{primaries:e,whitePoint:i,transfer:wt,toXYZ:C0,fromXYZ:I0,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:en}}}),n}var vt=$v();function Cr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function zo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Ao,sh=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ao===void 0&&(Ao=mc("canvas")),Ao.width=e.width,Ao.height=e.height;let r=Ao.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Ao}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=mc("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Cr(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Cr(t[i]/255)*255):t[i]=Cr(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Kv=0,qo=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Kv++}),this.uuid=ms(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Wf(r[o].image)):s.push(Wf(r[o]))}else s=Wf(r);i.url=s}return t||(e.images[this.uuid]=i),i}};function Wf(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?sh.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Jv=0,Xf=new H,qn=class n extends Lr{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=as,r=as,s=Tt,o=It,a=Xn,c=wi,l=n.DEFAULT_ANISOTROPY,h=kr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Jv++}),this.uuid=ms(),this.name="",this.source=new qo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Ae(0,0),this.repeat=new Ae(1,1),this.center=new Ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new at,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Xf).x}get height(){return this.source.getSize(Xf).y}get depth(){return this.source.getSize(Xf).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ud)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case rn:e.x=e.x-Math.floor(e.x);break;case as:e.x=e.x<0?0:1;break;case ih:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case rn:e.y=e.y-Math.floor(e.y);break;case as:e.y=e.y<0?0:1;break;case ih:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};qn.DEFAULT_IMAGE=null;qn.DEFAULT_MAPPING=Ud;qn.DEFAULT_ANISOTROPY=1;var Ye=class n{constructor(e=0,t=0,i=0,r=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],p=c[5],v=c[9],g=c[2],m=c[6],f=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-g)<.01&&Math.abs(v-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+g)<.1&&Math.abs(v+m)<.1&&Math.abs(l+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let x=(l+1)/2,y=(p+1)/2,M=(f+1)/2,b=(h+d)/4,w=(u+g)/4,T=(v+m)/4;return x>y&&x>M?x<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(x),r=b/i,s=w/i):y>M?y<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(y),i=b/r,s=T/r):M<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(M),i=w/s,r=T/s),this.set(i,r,s,t),this}let _=Math.sqrt((m-v)*(m-v)+(u-g)*(u-g)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(m-v)/_,this.y=(u-g)/_,this.z=(d-h)/_,this.w=Math.acos((l+p+f-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this.w=ft(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this.w=ft(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ft(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},oh=class extends Lr{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Tt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Ye(0,0,e,t),this.scissorTest=!1,this.viewport=new Ye(0,0,e,t);let r={width:e,height:t,depth:i.depth},s=new qn(r);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:Tt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new qo(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},sn=class extends oh{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},gc=class extends qn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Rn,this.minFilter=Rn,this.wrapR=as,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var vc=class extends qn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Rn,this.minFilter=Rn,this.wrapR=as,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},xc=class extends sn{constructor(e=1,t=1,i=1,r={}){super(e,t,r),this.isWebGL3DRenderTarget=!0,this.depth=i,this.texture=new vc(null,e,t,i),this._setTextureOptions(r),this.texture.isRenderTargetTexture=!0}},An=class{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Zi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Zi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Zi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Zi):Zi.fromBufferAttribute(s,o),Zi.applyMatrix4(e.matrixWorld),this.expandByPoint(Zi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Il.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Il.copy(i.boundingBox)),Il.applyMatrix4(e.matrixWorld),this.union(Il)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Zi),Zi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Qa),Pl.subVectors(this.max,Qa),Ro.subVectors(e.a,Qa),Co.subVectors(e.b,Qa),Io.subVectors(e.c,Qa),es.subVectors(Co,Ro),ts.subVectors(Io,Co),ks.subVectors(Ro,Io);let t=[0,-es.z,es.y,0,-ts.z,ts.y,0,-ks.z,ks.y,es.z,0,-es.x,ts.z,0,-ts.x,ks.z,0,-ks.x,-es.y,es.x,0,-ts.y,ts.x,0,-ks.y,ks.x,0];return!qf(t,Ro,Co,Io,Pl)||(t=[1,0,0,0,1,0,0,0,1],!qf(t,Ro,Co,Io,Pl))?!1:(Ll.crossVectors(es,ts),t=[Ll.x,Ll.y,Ll.z],qf(t,Ro,Co,Io,Pl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Zi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Zi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(wr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),wr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),wr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),wr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),wr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),wr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),wr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),wr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(wr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},wr=[new H,new H,new H,new H,new H,new H,new H,new H],Zi=new H,Il=new An,Ro=new H,Co=new H,Io=new H,es=new H,ts=new H,ks=new H,Qa=new H,Pl=new H,Ll=new H,Os=new H;function qf(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){Os.fromArray(n,s);let a=r.x*Math.abs(Os.x)+r.y*Math.abs(Os.y)+r.z*Math.abs(Os.z),c=e.dot(Os),l=t.dot(Os),h=i.dot(Os);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var jv=new An,ec=new H,Yf=new H,nn=class{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):jv.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ec.subVectors(e,this.center);let t=ec.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(ec,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Yf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ec.copy(e.center).add(Yf)),this.expandByPoint(ec.copy(e.center).sub(Yf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Sr=new H,Zf=new H,Dl=new H,ns=new H,$f=new H,Fl=new H,Kf=new H,yc=class{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Sr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Sr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Sr.copy(this.origin).addScaledVector(this.direction,t),Sr.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Zf.copy(e).add(t).multiplyScalar(.5),Dl.copy(t).sub(e).normalize(),ns.copy(this.origin).sub(Zf);let s=e.distanceTo(t)*.5,o=-this.direction.dot(Dl),a=ns.dot(this.direction),c=-ns.dot(Dl),l=ns.lengthSq(),h=Math.abs(1-o*o),u,d,p,v;if(h>0)if(u=o*c-a,d=o*a-c,v=s*h,u>=0)if(d>=-v)if(d<=v){let g=1/h;u*=g,d*=g,p=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=s,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*c)+l;else d=-s,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*c)+l;else d<=-v?(u=Math.max(0,-(-o*s+a)),d=u>0?-s:Math.min(Math.max(-s,-c),s),p=-u*u+d*(d+2*c)+l):d<=v?(u=0,d=Math.min(Math.max(-s,-c),s),p=d*(d+2*c)+l):(u=Math.max(0,-(o*s+a)),d=u>0?s:Math.min(Math.max(-s,-c),s),p=-u*u+d*(d+2*c)+l);else d=o>0?-s:s,u=Math.max(0,-(o*d+a)),p=-u*u+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Zf).addScaledVector(Dl,d),p}intersectSphere(e,t){Sr.subVectors(e.center,this.origin);let i=Sr.dot(this.direction),r=Sr.dot(Sr)-i*i,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(i=(e.min.x-d.x)*l,r=(e.max.x-d.x)*l):(i=(e.max.x-d.x)*l,r=(e.min.x-d.x)*l),h>=0?(s=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(s=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),u>=0?(a=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),i>c||a>r)||((a>i||i!==i)&&(i=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Sr)!==null}intersectTriangle(e,t,i,r,s){$f.subVectors(t,e),Fl.subVectors(i,e),Kf.crossVectors($f,Fl);let o=this.direction.dot(Kf),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ns.subVectors(this.origin,e);let c=a*this.direction.dot(Fl.crossVectors(ns,Fl));if(c<0)return null;let l=a*this.direction.dot($f.cross(ns));if(l<0||c+l>o)return null;let h=-a*ns.dot(Kf);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ke=class n{constructor(e,t,i,r,s,o,a,c,l,h,u,d,p,v,g,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,c,l,h,u,d,p,v,g,m)}set(e,t,i,r,s,o,a,c,l,h,u,d,p,v,g,m){let f=this.elements;return f[0]=e,f[4]=t,f[8]=i,f[12]=r,f[1]=s,f[5]=o,f[9]=a,f[13]=c,f[2]=l,f[6]=h,f[10]=u,f[14]=d,f[3]=p,f[7]=v,f[11]=g,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,r=1/Po.setFromMatrixColumn(e,0).length(),s=1/Po.setFromMatrixColumn(e,1).length(),o=1/Po.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(r),l=Math.sin(r),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let d=o*h,p=o*u,v=a*h,g=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=p+v*l,t[5]=d-g*l,t[9]=-a*c,t[2]=g-d*l,t[6]=v+p*l,t[10]=o*c}else if(e.order==="YXZ"){let d=c*h,p=c*u,v=l*h,g=l*u;t[0]=d+g*a,t[4]=v*a-p,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=p*a-v,t[6]=g+d*a,t[10]=o*c}else if(e.order==="ZXY"){let d=c*h,p=c*u,v=l*h,g=l*u;t[0]=d-g*a,t[4]=-o*u,t[8]=v+p*a,t[1]=p+v*a,t[5]=o*h,t[9]=g-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let d=o*h,p=o*u,v=a*h,g=a*u;t[0]=c*h,t[4]=v*l-p,t[8]=d*l+g,t[1]=c*u,t[5]=g*l+d,t[9]=p*l-v,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let d=o*c,p=o*l,v=a*c,g=a*l;t[0]=c*h,t[4]=g-d*u,t[8]=v*u+p,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=p*u+v,t[10]=d-g*u}else if(e.order==="XZY"){let d=o*c,p=o*l,v=a*c,g=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+g,t[5]=o*h,t[9]=p*u-v,t[2]=v*u-p,t[6]=a*h,t[10]=g*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Qv,e,ex)}lookAt(e,t,i){let r=this.elements;return mi.subVectors(e,t),mi.lengthSq()===0&&(mi.z=1),mi.normalize(),is.crossVectors(i,mi),is.lengthSq()===0&&(Math.abs(i.z)===1?mi.x+=1e-4:mi.z+=1e-4,mi.normalize(),is.crossVectors(i,mi)),is.normalize(),Ul.crossVectors(mi,is),r[0]=is.x,r[4]=Ul.x,r[8]=mi.x,r[1]=is.y,r[5]=Ul.y,r[9]=mi.y,r[2]=is.z,r[6]=Ul.z,r[10]=mi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],u=i[5],d=i[9],p=i[13],v=i[2],g=i[6],m=i[10],f=i[14],_=i[3],x=i[7],y=i[11],M=i[15],b=r[0],w=r[4],T=r[8],S=r[12],E=r[1],A=r[5],R=r[9],P=r[13],C=r[2],D=r[6],U=r[10],k=r[14],F=r[3],W=r[7],N=r[11],z=r[15];return s[0]=o*b+a*E+c*C+l*F,s[4]=o*w+a*A+c*D+l*W,s[8]=o*T+a*R+c*U+l*N,s[12]=o*S+a*P+c*k+l*z,s[1]=h*b+u*E+d*C+p*F,s[5]=h*w+u*A+d*D+p*W,s[9]=h*T+u*R+d*U+p*N,s[13]=h*S+u*P+d*k+p*z,s[2]=v*b+g*E+m*C+f*F,s[6]=v*w+g*A+m*D+f*W,s[10]=v*T+g*R+m*U+f*N,s[14]=v*S+g*P+m*k+f*z,s[3]=_*b+x*E+y*C+M*F,s[7]=_*w+x*A+y*D+M*W,s[11]=_*T+x*R+y*U+M*N,s[15]=_*S+x*P+y*k+M*z,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],p=e[14],v=e[3],g=e[7],m=e[11],f=e[15];return v*(+s*c*u-r*l*u-s*a*d+i*l*d+r*a*p-i*c*p)+g*(+t*c*p-t*l*d+s*o*d-r*o*p+r*l*h-s*c*h)+m*(+t*l*u-t*a*p-s*o*u+i*o*p+s*a*h-i*l*h)+f*(-r*a*h-t*c*u+t*a*d+r*o*u-i*o*d+i*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],p=e[11],v=e[12],g=e[13],m=e[14],f=e[15],_=u*m*l-g*d*l+g*c*p-a*m*p-u*c*f+a*d*f,x=v*d*l-h*m*l-v*c*p+o*m*p+h*c*f-o*d*f,y=h*g*l-v*u*l+v*a*p-o*g*p-h*a*f+o*u*f,M=v*u*c-h*g*c-v*a*d+o*g*d+h*a*m-o*u*m,b=t*_+i*x+r*y+s*M;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/b;return e[0]=_*w,e[1]=(g*d*s-u*m*s-g*r*p+i*m*p+u*r*f-i*d*f)*w,e[2]=(a*m*s-g*c*s+g*r*l-i*m*l-a*r*f+i*c*f)*w,e[3]=(u*c*s-a*d*s-u*r*l+i*d*l+a*r*p-i*c*p)*w,e[4]=x*w,e[5]=(h*m*s-v*d*s+v*r*p-t*m*p-h*r*f+t*d*f)*w,e[6]=(v*c*s-o*m*s-v*r*l+t*m*l+o*r*f-t*c*f)*w,e[7]=(o*d*s-h*c*s+h*r*l-t*d*l-o*r*p+t*c*p)*w,e[8]=y*w,e[9]=(v*u*s-h*g*s-v*i*p+t*g*p+h*i*f-t*u*f)*w,e[10]=(o*g*s-v*a*s+v*i*l-t*g*l-o*i*f+t*a*f)*w,e[11]=(h*a*s-o*u*s-h*i*l+t*u*l+o*i*p-t*a*p)*w,e[12]=M*w,e[13]=(h*g*r-v*u*r+v*i*d-t*g*d-h*i*m+t*u*m)*w,e[14]=(v*a*r-o*g*r-v*i*c+t*g*c+o*i*m-t*a*m)*w,e[15]=(o*u*r-h*a*r+h*i*c-t*u*c-o*i*d+t*a*d)*w,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,c=e.z,l=s*o,h=s*a;return this.set(l*o+i,l*a-r*c,l*c+r*a,0,l*a+r*c,h*a+i,h*c-r*o,0,l*c-r*a,h*c+r*o,s*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,o=t._y,a=t._z,c=t._w,l=s+s,h=o+o,u=a+a,d=s*l,p=s*h,v=s*u,g=o*h,m=o*u,f=a*u,_=c*l,x=c*h,y=c*u,M=i.x,b=i.y,w=i.z;return r[0]=(1-(g+f))*M,r[1]=(p+y)*M,r[2]=(v-x)*M,r[3]=0,r[4]=(p-y)*b,r[5]=(1-(d+f))*b,r[6]=(m+_)*b,r[7]=0,r[8]=(v+x)*w,r[9]=(m-_)*w,r[10]=(1-(d+g))*w,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements,s=Po.set(r[0],r[1],r[2]).length(),o=Po.set(r[4],r[5],r[6]).length(),a=Po.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],$i.copy(this);let l=1/s,h=1/o,u=1/a;return $i.elements[0]*=l,$i.elements[1]*=l,$i.elements[2]*=l,$i.elements[4]*=h,$i.elements[5]*=h,$i.elements[6]*=h,$i.elements[8]*=u,$i.elements[9]*=u,$i.elements[10]*=u,t.setFromRotationMatrix($i),i.x=s,i.y=o,i.z=a,this}makePerspective(e,t,i,r,s,o,a=Ni,c=!1){let l=this.elements,h=2*s/(t-e),u=2*s/(i-r),d=(t+e)/(t-e),p=(i+r)/(i-r),v,g;if(c)v=s/(o-s),g=o*s/(o-s);else if(a===Ni)v=-(o+s)/(o-s),g=-2*o*s/(o-s);else if(a===pc)v=-o/(o-s),g=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=v,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=Ni,c=!1){let l=this.elements,h=2/(t-e),u=2/(i-r),d=-(t+e)/(t-e),p=-(i+r)/(i-r),v,g;if(c)v=1/(o-s),g=o/(o-s);else if(a===Ni)v=-2/(o-s),g=-(o+s)/(o-s);else if(a===pc)v=-1/(o-s),g=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=v,l[14]=g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Po=new H,$i=new ke,Qv=new H(0,0,0),ex=new H(1,1,1),is=new H,Ul=new H,mi=new H,P0=new ke,L0=new Pt,Yt=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],h=r[9],u=r[2],d=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(ft(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ft(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(ft(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-ft(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ft(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-ft(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return P0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(P0,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return L0.setFromEuler(this),this.setFromQuaternion(L0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Yt.DEFAULT_ORDER="XYZ";var _c=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},tx=0,D0=new H,Lo=new Pt,Tr=new ke,Nl=new H,tc=new H,nx=new H,ix=new Pt,F0=new H(1,0,0),U0=new H(0,1,0),N0=new H(0,0,1),B0={type:"added"},rx={type:"removed"},Do={type:"childadded",child:null},Jf={type:"childremoved",child:null},mn=class n extends Lr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:tx++}),this.uuid=ms(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new H,t=new Yt,i=new Pt,r=new H(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new ke},normalMatrix:{value:new at}}),this.matrix=new ke,this.matrixWorld=new ke,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new _c,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Lo.setFromAxisAngle(e,t),this.quaternion.multiply(Lo),this}rotateOnWorldAxis(e,t){return Lo.setFromAxisAngle(e,t),this.quaternion.premultiply(Lo),this}rotateX(e){return this.rotateOnAxis(F0,e)}rotateY(e){return this.rotateOnAxis(U0,e)}rotateZ(e){return this.rotateOnAxis(N0,e)}translateOnAxis(e,t){return D0.copy(e).applyQuaternion(this.quaternion),this.position.add(D0.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(F0,e)}translateY(e){return this.translateOnAxis(U0,e)}translateZ(e){return this.translateOnAxis(N0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Tr.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Nl.copy(e):Nl.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),tc.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Tr.lookAt(tc,Nl,this.up):Tr.lookAt(Nl,tc,this.up),this.quaternion.setFromRotationMatrix(Tr),r&&(Tr.extractRotation(r.matrixWorld),Lo.setFromRotationMatrix(Tr),this.quaternion.premultiply(Lo.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(B0),Do.child=e,this.dispatchEvent(Do),Do.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(rx),Jf.child=e,this.dispatchEvent(Jf),Jf.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Tr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Tr.multiply(e.parent.matrixWorld)),e.applyMatrix4(Tr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(B0),Do.child=e,this.dispatchEvent(Do),Do.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(tc,e,nx),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(tc,ix,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];s(e.shapes,u)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(e.materials,this.material[c]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];r.animations.push(s(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),p=o(e.animations),v=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),v.length>0&&(i.nodes=v)}return i.object=r,i;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};mn.DEFAULT_UP=new H(0,1,0);mn.DEFAULT_MATRIX_AUTO_UPDATE=!0;mn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ki=new H,Ar=new H,jf=new H,Rr=new H,Fo=new H,Uo=new H,k0=new H,Qf=new H,ed=new H,td=new H,nd=new Ye,id=new Ye,rd=new Ye,os=class n{constructor(e=new H,t=new H,i=new H){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Ki.subVectors(e,t),r.cross(Ki);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Ki.subVectors(r,t),Ar.subVectors(i,t),jf.subVectors(e,t);let o=Ki.dot(Ki),a=Ki.dot(Ar),c=Ki.dot(jf),l=Ar.dot(Ar),h=Ar.dot(jf),u=o*l-a*a;if(u===0)return s.set(0,0,0),null;let d=1/u,p=(l*c-a*h)*d,v=(o*h-a*c)*d;return s.set(1-p-v,v,p)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,Rr)===null?!1:Rr.x>=0&&Rr.y>=0&&Rr.x+Rr.y<=1}static getInterpolation(e,t,i,r,s,o,a,c){return this.getBarycoord(e,t,i,r,Rr)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Rr.x),c.addScaledVector(o,Rr.y),c.addScaledVector(a,Rr.z),c)}static getInterpolatedAttribute(e,t,i,r,s,o){return nd.setScalar(0),id.setScalar(0),rd.setScalar(0),nd.fromBufferAttribute(e,t),id.fromBufferAttribute(e,i),rd.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(nd,s.x),o.addScaledVector(id,s.y),o.addScaledVector(rd,s.z),o}static isFrontFacing(e,t,i,r){return Ki.subVectors(i,t),Ar.subVectors(e,t),Ki.cross(Ar).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ki.subVectors(this.c,this.b),Ar.subVectors(this.a,this.b),Ki.cross(Ar).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,o,a;Fo.subVectors(r,i),Uo.subVectors(s,i),Qf.subVectors(e,i);let c=Fo.dot(Qf),l=Uo.dot(Qf);if(c<=0&&l<=0)return t.copy(i);ed.subVectors(e,r);let h=Fo.dot(ed),u=Uo.dot(ed);if(h>=0&&u<=h)return t.copy(r);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(i).addScaledVector(Fo,o);td.subVectors(e,s);let p=Fo.dot(td),v=Uo.dot(td);if(v>=0&&p<=v)return t.copy(s);let g=p*l-c*v;if(g<=0&&l>=0&&v<=0)return a=l/(l-v),t.copy(i).addScaledVector(Uo,a);let m=h*v-p*u;if(m<=0&&u-h>=0&&p-v>=0)return k0.subVectors(s,r),a=(u-h)/(u-h+(p-v)),t.copy(r).addScaledVector(k0,a);let f=1/(m+g+d);return o=g*f,a=d*f,t.copy(i).addScaledVector(Fo,o).addScaledVector(Uo,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Gm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},rs={h:0,s:0,l:0},Bl={h:0,s:0,l:0};function sd(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Fe=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=en){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,vt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=vt.workingColorSpace){return this.r=e,this.g=t,this.b=i,vt.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=vt.workingColorSpace){if(e=Wd(e,1),t=ft(t,0,1),i=ft(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=sd(o,s,e+1/3),this.g=sd(o,s,e),this.b=sd(o,s,e-1/3)}return vt.colorSpaceToWorking(this,r),this}setStyle(e,t=en){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=en){let i=Gm[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Cr(e.r),this.g=Cr(e.g),this.b=Cr(e.b),this}copyLinearToSRGB(e){return this.r=zo(e.r),this.g=zo(e.g),this.b=zo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=en){return vt.workingToColorSpace(kn.copy(this),e),Math.round(ft(kn.r*255,0,255))*65536+Math.round(ft(kn.g*255,0,255))*256+Math.round(ft(kn.b*255,0,255))}getHexString(e=en){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=vt.workingColorSpace){vt.workingToColorSpace(kn.copy(this),t);let i=kn.r,r=kn.g,s=kn.b,o=Math.max(i,r,s),a=Math.min(i,r,s),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case i:c=(r-s)/u+(r<s?6:0);break;case r:c=(s-i)/u+2;break;case s:c=(i-r)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=vt.workingColorSpace){return vt.workingToColorSpace(kn.copy(this),t),e.r=kn.r,e.g=kn.g,e.b=kn.b,e}getStyle(e=en){vt.workingToColorSpace(kn.copy(this),e);let t=kn.r,i=kn.g,r=kn.b;return e!==en?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(rs),this.setHSL(rs.h+e,rs.s+t,rs.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(rs),e.getHSL(Bl);let i=lc(rs.h,Bl.h,t),r=lc(rs.s,Bl.s,t),s=lc(rs.l,Bl.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},kn=new Fe;Fe.NAMES=Gm;var sx=0,Dr=class extends Lr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:sx++}),this.uuid=ms(),this.name="",this.type="Material",this.blending=Pr,this.side=Ir,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Vo,this.blendDst=nh,this.blendEquation=cs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Fe(0,0,0),this.blendAlpha=0,this.depthFunc=Xs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Md,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ws,this.stencilZFail=Ws,this.stencilZPass=Ws,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Pr&&(i.blending=this.blending),this.side!==Ir&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Vo&&(i.blendSrc=this.blendSrc),this.blendDst!==nh&&(i.blendDst=this.blendDst),this.blendEquation!==cs&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Xs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Md&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ws&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ws&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ws&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let o=[];for(let a in s){let c=s[a];delete c.metadata,o.push(c)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Cn=class extends Dr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yt,this.combine=Nh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var un=new H,kl=new Ae,ox=0,et=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ox++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Ed,this.updateRanges=[],this.gpuType=ti,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)kl.fromBufferAttribute(this,t),kl.applyMatrix3(e),this.setXY(t,kl.x,kl.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)un.fromBufferAttribute(this,t),un.applyMatrix3(e),this.setXYZ(t,un.x,un.y,un.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)un.fromBufferAttribute(this,t),un.applyMatrix4(e),this.setXYZ(t,un.x,un.y,un.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)un.fromBufferAttribute(this,t),un.applyNormalMatrix(e),this.setXYZ(t,un.x,un.y,un.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)un.fromBufferAttribute(this,t),un.transformDirection(e),this.setXYZ(t,un.x,un.y,un.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Ho(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Gn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ho(t,this.array)),t}setX(e,t){return this.normalized&&(t=Gn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ho(t,this.array)),t}setY(e,t){return this.normalized&&(t=Gn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ho(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Gn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ho(t,this.array)),t}setW(e,t){return this.normalized&&(t=Gn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Gn(t,this.array),i=Gn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=Gn(t,this.array),i=Gn(i,this.array),r=Gn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=Gn(t,this.array),i=Gn(i,this.array),r=Gn(r,this.array),s=Gn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ed&&(e.usage=this.usage),e}};var Yo=class extends et{constructor(e,t,i){super(new Uint8Array(e),t,i)}};var bc=class extends et{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Mc=class extends et{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Pe=class extends et{constructor(e,t,i){super(new Float32Array(e),t,i)}},ax=0,Fi=new ke,od=new mn,No=new H,gi=new An,nc=new An,Mn=new H,Ze=class n extends Lr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ax++}),this.uuid=ms(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Xd(e)?Mc:bc)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new at().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Fi.makeRotationFromQuaternion(e),this.applyMatrix4(Fi),this}rotateX(e){return Fi.makeRotationX(e),this.applyMatrix4(Fi),this}rotateY(e){return Fi.makeRotationY(e),this.applyMatrix4(Fi),this}rotateZ(e){return Fi.makeRotationZ(e),this.applyMatrix4(Fi),this}translate(e,t,i){return Fi.makeTranslation(e,t,i),this.applyMatrix4(Fi),this}scale(e,t,i){return Fi.makeScale(e,t,i),this.applyMatrix4(Fi),this}lookAt(e){return od.lookAt(e),od.updateMatrix(),this.applyMatrix4(od.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(No).negate(),this.translate(No.x,No.y,No.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Pe(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new An);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];gi.setFromBufferAttribute(s),this.morphTargetsRelative?(Mn.addVectors(this.boundingBox.min,gi.min),this.boundingBox.expandByPoint(Mn),Mn.addVectors(this.boundingBox.max,gi.max),this.boundingBox.expandByPoint(Mn)):(this.boundingBox.expandByPoint(gi.min),this.boundingBox.expandByPoint(gi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new nn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(e){let i=this.boundingSphere.center;if(gi.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];nc.setFromBufferAttribute(a),this.morphTargetsRelative?(Mn.addVectors(gi.min,nc.min),gi.expandByPoint(Mn),Mn.addVectors(gi.max,nc.max),gi.expandByPoint(Mn)):(gi.expandByPoint(nc.min),gi.expandByPoint(nc.max))}gi.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)Mn.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Mn));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Mn.fromBufferAttribute(a,l),c&&(No.fromBufferAttribute(e,l),Mn.add(No)),r=Math.max(r,i.distanceToSquared(Mn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new et(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let T=0;T<i.count;T++)a[T]=new H,c[T]=new H;let l=new H,h=new H,u=new H,d=new Ae,p=new Ae,v=new Ae,g=new H,m=new H;function f(T,S,E){l.fromBufferAttribute(i,T),h.fromBufferAttribute(i,S),u.fromBufferAttribute(i,E),d.fromBufferAttribute(s,T),p.fromBufferAttribute(s,S),v.fromBufferAttribute(s,E),h.sub(l),u.sub(l),p.sub(d),v.sub(d);let A=1/(p.x*v.y-v.x*p.y);isFinite(A)&&(g.copy(h).multiplyScalar(v.y).addScaledVector(u,-p.y).multiplyScalar(A),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-v.x).multiplyScalar(A),a[T].add(g),a[S].add(g),a[E].add(g),c[T].add(m),c[S].add(m),c[E].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let T=0,S=_.length;T<S;++T){let E=_[T],A=E.start,R=E.count;for(let P=A,C=A+R;P<C;P+=3)f(e.getX(P+0),e.getX(P+1),e.getX(P+2))}let x=new H,y=new H,M=new H,b=new H;function w(T){M.fromBufferAttribute(r,T),b.copy(M);let S=a[T];x.copy(S),x.sub(M.multiplyScalar(M.dot(S))).normalize(),y.crossVectors(b,S);let A=y.dot(c[T])<0?-1:1;o.setXYZW(T,x.x,x.y,x.z,A)}for(let T=0,S=_.length;T<S;++T){let E=_[T],A=E.start,R=E.count;for(let P=A,C=A+R;P<C;P+=3)w(e.getX(P+0)),w(e.getX(P+1)),w(e.getX(P+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new et(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);let r=new H,s=new H,o=new H,a=new H,c=new H,l=new H,h=new H,u=new H;if(e)for(let d=0,p=e.count;d<p;d+=3){let v=e.getX(d+0),g=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,v),s.fromBufferAttribute(t,g),o.fromBufferAttribute(t,m),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),a.fromBufferAttribute(i,v),c.fromBufferAttribute(i,g),l.fromBufferAttribute(i,m),a.add(h),c.add(h),l.add(h),i.setXYZ(v,a.x,a.y,a.z),i.setXYZ(g,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,p=t.count;d<p;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Mn.fromBufferAttribute(e,t),Mn.normalize(),e.setXYZ(t,Mn.x,Mn.y,Mn.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h),p=0,v=0;for(let g=0,m=c.length;g<m;g++){a.isInterleavedBufferAttribute?p=c[g]*a.data.stride+a.offset:p=c[g]*h;for(let f=0;f<h;f++)d[v++]=l[p++]}return new et(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let a in r){let c=r[a],l=e(c,i);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let c=[],l=s[a];for(let h=0,u=l.length;h<u;h++){let d=l[h],p=e(d,i);c.push(p)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let r={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let p=l[u];h.push(p.toJSON(e.data))}h.length>0&&(r[c]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let l in r){let h=r[l];this.setAttribute(l,h.clone(t))}let s=e.morphAttributes;for(let l in s){let h=[],u=s[l];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},O0=new ke,Hs=new yc,Ol=new nn,H0=new H,Hl=new H,zl=new H,Vl=new H,ad=new H,Gl=new H,z0=new H,Wl=new H,ze=class extends mn{constructor(e=new Ze,t=new Cn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){Gl.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let h=a[c],u=s[c];h!==0&&(ad.fromBufferAttribute(u,e),o?Gl.addScaledVector(ad,h):Gl.addScaledVector(ad.sub(t),h))}t.add(Gl)}return t}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ol.copy(i.boundingSphere),Ol.applyMatrix4(s),Hs.copy(e.ray).recast(e.near),!(Ol.containsPoint(Hs.origin)===!1&&(Hs.intersectSphere(Ol,H0)===null||Hs.origin.distanceToSquared(H0)>(e.far-e.near)**2))&&(O0.copy(s).invert(),Hs.copy(e.ray).applyMatrix4(O0),!(i.boundingBox!==null&&Hs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Hs)))}_computeIntersections(e,t,i){let r,s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(o))for(let v=0,g=d.length;v<g;v++){let m=d[v],f=o[m.materialIndex],_=Math.max(m.start,p.start),x=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let y=_,M=x;y<M;y+=3){let b=a.getX(y),w=a.getX(y+1),T=a.getX(y+2);r=Xl(this,f,e,i,l,h,u,b,w,T),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let v=Math.max(0,p.start),g=Math.min(a.count,p.start+p.count);for(let m=v,f=g;m<f;m+=3){let _=a.getX(m),x=a.getX(m+1),y=a.getX(m+2);r=Xl(this,o,e,i,l,h,u,_,x,y),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let v=0,g=d.length;v<g;v++){let m=d[v],f=o[m.materialIndex],_=Math.max(m.start,p.start),x=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let y=_,M=x;y<M;y+=3){let b=y,w=y+1,T=y+2;r=Xl(this,f,e,i,l,h,u,b,w,T),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let v=Math.max(0,p.start),g=Math.min(c.count,p.start+p.count);for(let m=v,f=g;m<f;m+=3){let _=m,x=m+1,y=m+2;r=Xl(this,o,e,i,l,h,u,_,x,y),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};function cx(n,e,t,i,r,s,o,a){let c;if(e.side===gn?c=i.intersectTriangle(o,s,r,!0,a):c=i.intersectTriangle(r,s,o,e.side===Ir,a),c===null)return null;Wl.copy(a),Wl.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(Wl);return l<t.near||l>t.far?null:{distance:l,point:Wl.clone(),object:n}}function Xl(n,e,t,i,r,s,o,a,c,l){n.getVertexPosition(a,Hl),n.getVertexPosition(c,zl),n.getVertexPosition(l,Vl);let h=cx(n,e,t,i,Hl,zl,Vl,z0);if(h){let u=new H;os.getBarycoord(z0,Hl,zl,Vl,u),r&&(h.uv=os.getInterpolatedAttribute(r,a,c,l,u,new Ae)),s&&(h.uv1=os.getInterpolatedAttribute(s,a,c,l,u,new Ae)),o&&(h.normal=os.getInterpolatedAttribute(o,a,c,l,u,new H),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new H,materialIndex:0};os.getNormal(Hl,zl,Vl,d.normal),h.face=d,h.barycoord=u}return h}var Nt=class n extends Ze{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let c=[],l=[],h=[],u=[],d=0,p=0;v("z","y","x",-1,-1,i,t,e,o,s,0),v("z","y","x",1,-1,i,t,-e,o,s,1),v("x","z","y",1,1,e,i,t,r,o,2),v("x","z","y",1,-1,e,i,-t,r,o,3),v("x","y","z",1,-1,e,t,i,r,s,4),v("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(c),this.setAttribute("position",new Pe(l,3)),this.setAttribute("normal",new Pe(h,3)),this.setAttribute("uv",new Pe(u,2));function v(g,m,f,_,x,y,M,b,w,T,S){let E=y/w,A=M/T,R=y/2,P=M/2,C=b/2,D=w+1,U=T+1,k=0,F=0,W=new H;for(let N=0;N<U;N++){let z=N*A-P;for(let te=0;te<D;te++){let Y=te*E-R;W[g]=Y*_,W[m]=z*x,W[f]=C,l.push(W.x,W.y,W.z),W[g]=0,W[m]=0,W[f]=b>0?1:-1,h.push(W.x,W.y,W.z),u.push(te/w),u.push(1-N/T),k+=1}}for(let N=0;N<T;N++)for(let z=0;z<w;z++){let te=d+z+D*N,Y=d+z+D*(N+1),O=d+(z+1)+D*(N+1),ne=d+(z+1)+D*N;c.push(te,Y,ne),c.push(Y,O,ne),F+=6}a.addGroup(p,F,S),p+=F,d+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function ro(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function Hn(n){let e={};for(let t=0;t<n.length;t++){let i=ro(n[t]);for(let r in i)e[r]=i[r]}return e}function lx(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function qd(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:vt.workingColorSpace}var Mu={clone:ro,merge:Hn},hx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ux=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,xt=class extends Dr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=hx,this.fragmentShader=ux,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ro(e.uniforms),this.uniformsGroups=lx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Fr=class extends mn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ke,this.projectionMatrix=new ke,this.projectionMatrixInverse=new ke,this.coordinateSystem=Ni,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ss=new H,V0=new Ae,G0=new Ae,tn=class extends Fr{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Wo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(cc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Wo*2*Math.atan(Math.tan(cc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){ss.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ss.x,ss.y).multiplyScalar(-e/ss.z),ss.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ss.x,ss.y).multiplyScalar(-e/ss.z)}getViewSize(e,t){return this.getViewBounds(e,V0,G0),t.subVectors(G0,V0)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(cc*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,t-=o.offsetY*i/l,r*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Bo=-90,ko=1,ah=class extends mn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new tn(Bo,ko,e,t);r.layers=this.layers,this.add(r);let s=new tn(Bo,ko,e,t);s.layers=this.layers,this.add(s);let o=new tn(Bo,ko,e,t);o.layers=this.layers,this.add(o);let a=new tn(Bo,ko,e,t);a.layers=this.layers,this.add(a);let c=new tn(Bo,ko,e,t);c.layers=this.layers,this.add(c);let l=new tn(Bo,ko,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,c]=t;for(let l of t)this.remove(l);if(e===Ni)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===pc)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;let g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,o),e.setRenderTarget(i,2,r),e.render(t,a),e.setRenderTarget(i,3,r),e.render(t,c),e.setRenderTarget(i,4,r),e.render(t,l),i.texture.generateMipmaps=g,e.setRenderTarget(i,5,r),e.render(t,h),e.setRenderTarget(u,d,p),e.xr.enabled=v,i.texture.needsPMREMUpdate=!0}},Ec=class extends qn{constructor(e=[],t=to,i,r,s,o,a,c,l,h){super(e,t,i,r,s,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ch=class extends sn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Ec(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Nt(5,5,5),s=new xt({name:"CubemapFromEquirect",uniforms:ro(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:gn,blending:Ei});s.uniforms.tEquirect.value=t;let o=new ze(r,s),a=t.minFilter;return t.minFilter===It&&(t.minFilter=Tt),new ah(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}},pt=class extends mn{constructor(){super(),this.isGroup=!0,this.type="Group"}},fx={type:"move"},Zo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let g of e.hand.values()){let m=t.getJointPose(g,i),f=this._getHandJoint(l,g);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,v=.005;l.inputState.pinching&&d>p+v?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=p-v&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(fx)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new pt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}};var Ji=class extends mn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Yt,this.environmentIntensity=1,this.environmentRotation=new Yt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var W0=new H,X0=new Ye,q0=new Ye,dx=new H,Y0=new ke,ql=new H,cd=new nn,Z0=new ke,ld=new yc,wc=class extends ze{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=xd,this.bindMatrix=new ke,this.bindMatrixInverse=new ke,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new An),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,ql),this.boundingBox.expandByPoint(ql)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new nn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,ql),this.boundingSphere.expandByPoint(ql)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let i=this.material,r=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),cd.copy(this.boundingSphere),cd.applyMatrix4(r),e.ray.intersectsSphere(cd)!==!1&&(Z0.copy(r).invert(),ld.copy(e.ray).applyMatrix4(Z0),!(this.boundingBox!==null&&ld.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,ld)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Ye,t=this.geometry.attributes.skinWeight;for(let i=0,r=t.count;i<r;i++){e.fromBufferAttribute(t,i);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===xd?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Im?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,r=this.geometry;X0.fromBufferAttribute(r.attributes.skinIndex,e),q0.fromBufferAttribute(r.attributes.skinWeight,e),W0.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){let o=q0.getComponent(s);if(o!==0){let a=X0.getComponent(s);Y0.multiplyMatrices(i.bones[a].matrixWorld,i.boneInverses[a]),t.addScaledVector(dx.copy(W0).applyMatrix4(Y0),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},$o=class extends mn{constructor(){super(),this.isBone=!0,this.type="Bone"}},qt=class extends qn{constructor(e=null,t=1,i=1,r,s,o,a,c,l=Rn,h=Rn,u,d){super(null,o,a,c,l,h,r,s,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},$0=new ke,px=new ke,Sc=class n{constructor(e=[],t=[]){this.uuid=ms(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,r=this.bones.length;i<r;i++)this.boneInverses.push(new ke)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new ke;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,r=this.boneTexture;for(let s=0,o=e.length;s<o;s++){let a=e[s]?e[s].matrixWorld:px;$0.multiplyMatrices(a,t[s]),$0.toArray(i,s*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new qt(t,e,e,Xn,ti);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,r=e.bones.length;i<r;i++){let s=e.bones[i],o=t[s];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),o=new $o),this.bones.push(o),this.boneInverses.push(new ke().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let r=0,s=t.length;r<s;r++){let o=t[r];e.bones.push(o.uuid);let a=i[r];e.boneInverses.push(a.toArray())}return e}},ls=class extends et{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Oo=new ke,K0=new ke,Yl=[],J0=new An,mx=new ke,ic=new ze,rc=new nn,Bi=class extends ze{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ls(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,mx)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new An),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Oo),J0.copy(e.boundingBox).applyMatrix4(Oo),this.boundingBox.union(J0)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new nn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Oo),rc.copy(e.boundingSphere).applyMatrix4(Oo),this.boundingSphere.union(rc)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(ic.geometry=this.geometry,ic.material=this.material,ic.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),rc.copy(this.boundingSphere),rc.applyMatrix4(i),e.ray.intersectsSphere(rc)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Oo),K0.multiplyMatrices(i,Oo),ic.matrixWorld=K0,ic.raycast(e,Yl);for(let o=0,a=Yl.length;o<a;o++){let c=Yl[o];c.instanceId=s,c.object=this,t.push(c)}Yl.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ls(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new qt(new Float32Array(r*this.count),r,this.count,Wh,ti));let s=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=r*e;s[c]=a,s.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},hd=new H,gx=new H,vx=new at,Ui=class{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=hd.subVectors(i,t).cross(gx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(hd),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||vx.getNormalMatrix(e),r=this.coplanarPoint(hd).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},zs=new nn,xx=new Ae(.5,.5),Zl=new H,or=class{constructor(e=new Ui,t=new Ui,i=new Ui,r=new Ui,s=new Ui,o=new Ui){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ni,i=!1){let r=this.planes,s=e.elements,o=s[0],a=s[1],c=s[2],l=s[3],h=s[4],u=s[5],d=s[6],p=s[7],v=s[8],g=s[9],m=s[10],f=s[11],_=s[12],x=s[13],y=s[14],M=s[15];if(r[0].setComponents(l-o,p-h,f-v,M-_).normalize(),r[1].setComponents(l+o,p+h,f+v,M+_).normalize(),r[2].setComponents(l+a,p+u,f+g,M+x).normalize(),r[3].setComponents(l-a,p-u,f-g,M-x).normalize(),i)r[4].setComponents(c,d,m,y).normalize(),r[5].setComponents(l-c,p-d,f-m,M-y).normalize();else if(r[4].setComponents(l-c,p-d,f-m,M-y).normalize(),t===Ni)r[5].setComponents(l+c,p+d,f+m,M+y).normalize();else if(t===pc)r[5].setComponents(c,d,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),zs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),zs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(zs)}intersectsSprite(e){zs.center.set(0,0,0);let t=xx.distanceTo(e.center);return zs.radius=.7071067811865476+t,zs.applyMatrix4(e.matrixWorld),this.intersectsSphere(zs)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(Zl.x=r.normal.x>0?e.max.x:e.min.x,Zl.y=r.normal.y>0?e.max.y:e.min.y,Zl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Zl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},rr=new ke,sr=new or,lh=class n{constructor(){this.coordinateSystem=Ni}intersectsObject(e,t){if(!t.isArrayCamera||t.cameras.length===0)return!1;for(let i=0;i<t.cameras.length;i++){let r=t.cameras[i];if(rr.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),sr.setFromProjectionMatrix(rr,r.coordinateSystem,r.reversedDepth),sr.intersectsObject(e))return!0}return!1}intersectsSprite(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let i=0;i<t.cameras.length;i++){let r=t.cameras[i];if(rr.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),sr.setFromProjectionMatrix(rr,r.coordinateSystem,r.reversedDepth),sr.intersectsSprite(e))return!0}return!1}intersectsSphere(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let i=0;i<t.cameras.length;i++){let r=t.cameras[i];if(rr.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),sr.setFromProjectionMatrix(rr,r.coordinateSystem,r.reversedDepth),sr.intersectsSphere(e))return!0}return!1}intersectsBox(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let i=0;i<t.cameras.length;i++){let r=t.cameras[i];if(rr.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),sr.setFromProjectionMatrix(rr,r.coordinateSystem,r.reversedDepth),sr.intersectsBox(e))return!0}return!1}containsPoint(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let i=0;i<t.cameras.length;i++){let r=t.cameras[i];if(rr.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),sr.setFromProjectionMatrix(rr,r.coordinateSystem,r.reversedDepth),sr.containsPoint(e))return!0}return!1}clone(){return new n}};function ud(n,e){return n-e}function yx(n,e){return n.z-e.z}function _x(n,e){return e.z-n.z}var wd=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,i,r){let s=this.pool,o=this.list;this.index>=s.length&&s.push({start:-1,count:-1,z:-1,index:-1});let a=s[this.index];o.push(a),this.index++,a.start=e,a.count=t,a.z=i,a.index=r}reset(){this.list.length=0,this.index=0}},ei=new ke,bx=new Fe(1,1,1),j0=new or,Mx=new lh,$l=new An,Vs=new nn,sc=new H,Q0=new H,Ex=new H,fd=new wd,On=new ze,Kl=[];function wx(n,e,t=0){let i=e.itemSize;if(n.isInterleavedBufferAttribute||n.array.constructor!==e.array.constructor){let r=n.count;for(let s=0;s<r;s++)for(let o=0;o<i;o++)e.setComponent(s+t,o,n.getComponent(s,o))}else e.array.set(n.array,t*i);e.needsUpdate=!0}function Gs(n,e){if(n.constructor!==e.constructor){let t=Math.min(n.length,e.length);for(let i=0;i<t;i++)e[i]=n[i]}else{let t=Math.min(n.length,e.length);e.set(new n.constructor(n.buffer,0,t))}}var Tc=class extends ze{constructor(e,t,i=t*2,r){super(new Ze,r),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=e,this._maxVertexCount=t,this._maxIndexCount=i,this._multiDrawCounts=new Int32Array(e),this._multiDrawStarts=new Int32Array(e),this._multiDrawCount=0,this._multiDrawInstances=null,this._matricesTexture=null,this._indirectTexture=null,this._colorsTexture=null,this._initMatricesTexture(),this._initIndirectTexture()}get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}_initMatricesTexture(){let e=Math.sqrt(this._maxInstanceCount*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4),i=new qt(t,e,e,Xn,ti);this._matricesTexture=i}_initIndirectTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Uint32Array(e*e),i=new qt(t,e,e,Vc,Br);this._indirectTexture=i}_initColorsTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Float32Array(e*e*4).fill(1),i=new qt(t,e,e,Xn,ti);i.colorSpace=vt.workingColorSpace,this._colorsTexture=i}_initializeGeometry(e){let t=this.geometry,i=this._maxVertexCount,r=this._maxIndexCount;if(this._geometryInitialized===!1){for(let s in e.attributes){let o=e.getAttribute(s),{array:a,itemSize:c,normalized:l}=o,h=new a.constructor(i*c),u=new et(h,c,l);t.setAttribute(s,u)}if(e.getIndex()!==null){let s=i>65535?new Uint32Array(r):new Uint16Array(r);t.setIndex(new et(s,1))}this._geometryInitialized=!0}}_validateGeometry(e){let t=this.geometry;if(!!e.getIndex()!=!!t.getIndex())throw new Error('THREE.BatchedMesh: All geometries must consistently have "index".');for(let i in t.attributes){if(!e.hasAttribute(i))throw new Error(`THREE.BatchedMesh: Added geometry missing "${i}". All geometries must have consistent attributes.`);let r=e.getAttribute(i),s=t.getAttribute(i);if(r.itemSize!==s.itemSize||r.normalized!==s.normalized)throw new Error("THREE.BatchedMesh: All attributes must have a consistent itemSize and normalized value.")}}validateInstanceId(e){let t=this._instanceInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid instanceId ${e}. Instance is either out of range or has been deleted.`)}validateGeometryId(e){let t=this._geometryInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid geometryId ${e}. Geometry is either out of range or has been deleted.`)}setCustomSort(e){return this.customSort=e,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new An);let e=this.boundingBox,t=this._instanceInfo;e.makeEmpty();for(let i=0,r=t.length;i<r;i++){if(t[i].active===!1)continue;let s=t[i].geometryIndex;this.getMatrixAt(i,ei),this.getBoundingBoxAt(s,$l).applyMatrix4(ei),e.union($l)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new nn);let e=this.boundingSphere,t=this._instanceInfo;e.makeEmpty();for(let i=0,r=t.length;i<r;i++){if(t[i].active===!1)continue;let s=t[i].geometryIndex;this.getMatrixAt(i,ei),this.getBoundingSphereAt(s,Vs).applyMatrix4(ei),e.union(Vs)}}addInstance(e){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("THREE.BatchedMesh: Maximum item count reached.");let i={visible:!0,active:!0,geometryIndex:e},r=null;this._availableInstanceIds.length>0?(this._availableInstanceIds.sort(ud),r=this._availableInstanceIds.shift(),this._instanceInfo[r]=i):(r=this._instanceInfo.length,this._instanceInfo.push(i));let s=this._matricesTexture;ei.identity().toArray(s.image.data,r*16),s.needsUpdate=!0;let o=this._colorsTexture;return o&&(bx.toArray(o.image.data,r*4),o.needsUpdate=!0),this._visibilityChanged=!0,r}addGeometry(e,t=-1,i=-1){this._initializeGeometry(e),this._validateGeometry(e);let r={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},s=this._geometryInfo;r.vertexStart=this._nextVertexStart,r.reservedVertexCount=t===-1?e.getAttribute("position").count:t;let o=e.getIndex();if(o!==null&&(r.indexStart=this._nextIndexStart,r.reservedIndexCount=i===-1?o.count:i),r.indexStart!==-1&&r.indexStart+r.reservedIndexCount>this._maxIndexCount||r.vertexStart+r.reservedVertexCount>this._maxVertexCount)throw new Error("THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.");let c;return this._availableGeometryIds.length>0?(this._availableGeometryIds.sort(ud),c=this._availableGeometryIds.shift(),s[c]=r):(c=this._geometryCount,this._geometryCount++,s.push(r)),this.setGeometryAt(c,e),this._nextIndexStart=r.indexStart+r.reservedIndexCount,this._nextVertexStart=r.vertexStart+r.reservedVertexCount,c}setGeometryAt(e,t){if(e>=this._geometryCount)throw new Error("THREE.BatchedMesh: Maximum geometry count reached.");this._validateGeometry(t);let i=this.geometry,r=i.getIndex()!==null,s=i.getIndex(),o=t.getIndex(),a=this._geometryInfo[e];if(r&&o.count>a.reservedIndexCount||t.attributes.position.count>a.reservedVertexCount)throw new Error("THREE.BatchedMesh: Reserved space not large enough for provided geometry.");let c=a.vertexStart,l=a.reservedVertexCount;a.vertexCount=t.getAttribute("position").count;for(let h in i.attributes){let u=t.getAttribute(h),d=i.getAttribute(h);wx(u,d,c);let p=u.itemSize;for(let v=u.count,g=l;v<g;v++){let m=c+v;for(let f=0;f<p;f++)d.setComponent(m,f,0)}d.needsUpdate=!0,d.addUpdateRange(c*p,l*p)}if(r){let h=a.indexStart,u=a.reservedIndexCount;a.indexCount=t.getIndex().count;for(let d=0;d<o.count;d++)s.setX(h+d,c+o.getX(d));for(let d=o.count,p=u;d<p;d++)s.setX(h+d,c);s.needsUpdate=!0,s.addUpdateRange(h,a.reservedIndexCount)}return a.start=r?a.indexStart:a.vertexStart,a.count=r?a.indexCount:a.vertexCount,a.boundingBox=null,t.boundingBox!==null&&(a.boundingBox=t.boundingBox.clone()),a.boundingSphere=null,t.boundingSphere!==null&&(a.boundingSphere=t.boundingSphere.clone()),this._visibilityChanged=!0,e}deleteGeometry(e){let t=this._geometryInfo;if(e>=t.length||t[e].active===!1)return this;let i=this._instanceInfo;for(let r=0,s=i.length;r<s;r++)i[r].active&&i[r].geometryIndex===e&&this.deleteInstance(r);return t[e].active=!1,this._availableGeometryIds.push(e),this._visibilityChanged=!0,this}deleteInstance(e){return this.validateInstanceId(e),this._instanceInfo[e].active=!1,this._availableInstanceIds.push(e),this._visibilityChanged=!0,this}optimize(){let e=0,t=0,i=this._geometryInfo,r=i.map((o,a)=>a).sort((o,a)=>i[o].vertexStart-i[a].vertexStart),s=this.geometry;for(let o=0,a=i.length;o<a;o++){let c=r[o],l=i[c];if(l.active!==!1){if(s.index!==null){if(l.indexStart!==t){let{indexStart:h,vertexStart:u,reservedIndexCount:d}=l,p=s.index,v=p.array,g=e-u;for(let m=h;m<h+d;m++)v[m]=v[m]+g;p.array.copyWithin(t,h,h+d),p.addUpdateRange(t,d),l.indexStart=t}t+=l.reservedIndexCount}if(l.vertexStart!==e){let{vertexStart:h,reservedVertexCount:u}=l,d=s.attributes;for(let p in d){let v=d[p],{array:g,itemSize:m}=v;g.copyWithin(e*m,h*m,(h+u)*m),v.addUpdateRange(e*m,u*m)}l.vertexStart=e}e+=l.reservedVertexCount,l.start=s.index?l.indexStart:l.vertexStart,this._nextIndexStart=s.index?l.indexStart+l.reservedIndexCount:0,this._nextVertexStart=l.vertexStart+l.reservedVertexCount}}return this}getBoundingBoxAt(e,t){if(e>=this._geometryCount)return null;let i=this.geometry,r=this._geometryInfo[e];if(r.boundingBox===null){let s=new An,o=i.index,a=i.attributes.position;for(let c=r.start,l=r.start+r.count;c<l;c++){let h=c;o&&(h=o.getX(h)),s.expandByPoint(sc.fromBufferAttribute(a,h))}r.boundingBox=s}return t.copy(r.boundingBox),t}getBoundingSphereAt(e,t){if(e>=this._geometryCount)return null;let i=this.geometry,r=this._geometryInfo[e];if(r.boundingSphere===null){let s=new nn;this.getBoundingBoxAt(e,$l),$l.getCenter(s.center);let o=i.index,a=i.attributes.position,c=0;for(let l=r.start,h=r.start+r.count;l<h;l++){let u=l;o&&(u=o.getX(u)),sc.fromBufferAttribute(a,u),c=Math.max(c,s.center.distanceToSquared(sc))}s.radius=Math.sqrt(c),r.boundingSphere=s}return t.copy(r.boundingSphere),t}setMatrixAt(e,t){this.validateInstanceId(e);let i=this._matricesTexture,r=this._matricesTexture.image.data;return t.toArray(r,e*16),i.needsUpdate=!0,this}getMatrixAt(e,t){return this.validateInstanceId(e),t.fromArray(this._matricesTexture.image.data,e*16)}setColorAt(e,t){return this.validateInstanceId(e),this._colorsTexture===null&&this._initColorsTexture(),t.toArray(this._colorsTexture.image.data,e*4),this._colorsTexture.needsUpdate=!0,this}getColorAt(e,t){return this.validateInstanceId(e),t.fromArray(this._colorsTexture.image.data,e*4)}setVisibleAt(e,t){return this.validateInstanceId(e),this._instanceInfo[e].visible===t?this:(this._instanceInfo[e].visible=t,this._visibilityChanged=!0,this)}getVisibleAt(e){return this.validateInstanceId(e),this._instanceInfo[e].visible}setGeometryIdAt(e,t){return this.validateInstanceId(e),this.validateGeometryId(t),this._instanceInfo[e].geometryIndex=t,this}getGeometryIdAt(e){return this.validateInstanceId(e),this._instanceInfo[e].geometryIndex}getGeometryRangeAt(e,t={}){this.validateGeometryId(e);let i=this._geometryInfo[e];return t.vertexStart=i.vertexStart,t.vertexCount=i.vertexCount,t.reservedVertexCount=i.reservedVertexCount,t.indexStart=i.indexStart,t.indexCount=i.indexCount,t.reservedIndexCount=i.reservedIndexCount,t.start=i.start,t.count=i.count,t}setInstanceCount(e){let t=this._availableInstanceIds,i=this._instanceInfo;for(t.sort(ud);t[t.length-1]===i.length-1;)i.pop(),t.pop();if(e<i.length)throw new Error(`BatchedMesh: Instance ids outside the range ${e} are being used. Cannot shrink instance count.`);let r=new Int32Array(e),s=new Int32Array(e);Gs(this._multiDrawCounts,r),Gs(this._multiDrawStarts,s),this._multiDrawCounts=r,this._multiDrawStarts=s,this._maxInstanceCount=e;let o=this._indirectTexture,a=this._matricesTexture,c=this._colorsTexture;o.dispose(),this._initIndirectTexture(),Gs(o.image.data,this._indirectTexture.image.data),a.dispose(),this._initMatricesTexture(),Gs(a.image.data,this._matricesTexture.image.data),c&&(c.dispose(),this._initColorsTexture(),Gs(c.image.data,this._colorsTexture.image.data))}setGeometrySize(e,t){let i=[...this._geometryInfo].filter(a=>a.active);if(Math.max(...i.map(a=>a.vertexStart+a.reservedVertexCount))>e)throw new Error(`BatchedMesh: Geometry vertex values are being used outside the range ${t}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...i.map(c=>c.indexStart+c.reservedIndexCount))>t)throw new Error(`BatchedMesh: Geometry index values are being used outside the range ${t}. Cannot shrink further.`);let s=this.geometry;s.dispose(),this._maxVertexCount=e,this._maxIndexCount=t,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new Ze,this._initializeGeometry(s));let o=this.geometry;s.index&&Gs(s.index.array,o.index.array);for(let a in s.attributes)Gs(s.attributes[a].array,o.attributes[a].array)}raycast(e,t){let i=this._instanceInfo,r=this._geometryInfo,s=this.matrixWorld,o=this.geometry;On.material=this.material,On.geometry.index=o.index,On.geometry.attributes=o.attributes,On.geometry.boundingBox===null&&(On.geometry.boundingBox=new An),On.geometry.boundingSphere===null&&(On.geometry.boundingSphere=new nn);for(let a=0,c=i.length;a<c;a++){if(!i[a].visible||!i[a].active)continue;let l=i[a].geometryIndex,h=r[l];On.geometry.setDrawRange(h.start,h.count),this.getMatrixAt(a,On.matrixWorld).premultiply(s),this.getBoundingBoxAt(l,On.geometry.boundingBox),this.getBoundingSphereAt(l,On.geometry.boundingSphere),On.raycast(e,Kl);for(let u=0,d=Kl.length;u<d;u++){let p=Kl[u];p.object=this,p.batchId=a,t.push(p)}Kl.length=0}On.material=null,On.geometry.index=null,On.geometry.attributes={},On.geometry.setDrawRange(0,1/0)}copy(e){return super.copy(e),this.geometry=e.geometry.clone(),this.perObjectFrustumCulled=e.perObjectFrustumCulled,this.sortObjects=e.sortObjects,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this._geometryInfo=e._geometryInfo.map(t=>({...t,boundingBox:t.boundingBox!==null?t.boundingBox.clone():null,boundingSphere:t.boundingSphere!==null?t.boundingSphere.clone():null})),this._instanceInfo=e._instanceInfo.map(t=>({...t})),this._availableInstanceIds=e._availableInstanceIds.slice(),this._availableGeometryIds=e._availableGeometryIds.slice(),this._nextIndexStart=e._nextIndexStart,this._nextVertexStart=e._nextVertexStart,this._geometryCount=e._geometryCount,this._maxInstanceCount=e._maxInstanceCount,this._maxVertexCount=e._maxVertexCount,this._maxIndexCount=e._maxIndexCount,this._geometryInitialized=e._geometryInitialized,this._multiDrawCounts=e._multiDrawCounts.slice(),this._multiDrawStarts=e._multiDrawStarts.slice(),this._indirectTexture=e._indirectTexture.clone(),this._indirectTexture.image.data=this._indirectTexture.image.data.slice(),this._matricesTexture=e._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),this._colorsTexture!==null&&(this._colorsTexture=e._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()),this}dispose(){this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null)}onBeforeRender(e,t,i,r,s){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let o=r.getIndex(),a=o===null?1:o.array.BYTES_PER_ELEMENT,c=this._instanceInfo,l=this._multiDrawStarts,h=this._multiDrawCounts,u=this._geometryInfo,d=this.perObjectFrustumCulled,p=this._indirectTexture,v=p.image.data,g=i.isArrayCamera?Mx:j0;d&&!i.isArrayCamera&&(ei.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse).multiply(this.matrixWorld),j0.setFromProjectionMatrix(ei,i.coordinateSystem,i.reversedDepth));let m=0;if(this.sortObjects){ei.copy(this.matrixWorld).invert(),sc.setFromMatrixPosition(i.matrixWorld).applyMatrix4(ei),Q0.set(0,0,-1).transformDirection(i.matrixWorld).transformDirection(ei);for(let x=0,y=c.length;x<y;x++)if(c[x].visible&&c[x].active){let M=c[x].geometryIndex;this.getMatrixAt(x,ei),this.getBoundingSphereAt(M,Vs).applyMatrix4(ei);let b=!1;if(d&&(b=!g.intersectsSphere(Vs,i)),!b){let w=u[M],T=Ex.subVectors(Vs.center,sc).dot(Q0);fd.push(w.start,w.count,T,x)}}let f=fd.list,_=this.customSort;_===null?f.sort(s.transparent?_x:yx):_.call(this,f,i);for(let x=0,y=f.length;x<y;x++){let M=f[x];l[m]=M.start*a,h[m]=M.count,v[m]=M.index,m++}fd.reset()}else for(let f=0,_=c.length;f<_;f++)if(c[f].visible&&c[f].active){let x=c[f].geometryIndex,y=!1;if(d&&(this.getMatrixAt(f,ei),this.getBoundingSphereAt(x,Vs).applyMatrix4(ei),y=!g.intersectsSphere(Vs,i)),!y){let M=u[x];l[m]=M.start*a,h[m]=M.count,v[m]=f,m++}}p.needsUpdate=!0,this._multiDrawCount=m,this._visibilityChanged=!1}onBeforeShadow(e,t,i,r,s,o){this.onBeforeRender(e,null,r,s,o)}};var ki=class extends qn{constructor(e,t,i,r,s,o,a,c,l){super(e,t,i,r,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ac=class extends qn{constructor(e,t,i=Br,r,s,o,a=Rn,c=Rn,l,h=Go,u=1){if(h!==Go&&h!==sa)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,r,s,o,a,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new qo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Rc=class extends qn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Cc=class n extends Ze{constructor(e=1,t=1,i=4,r=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:r,heightSegments:s},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),r=Math.max(3,Math.floor(r)),s=Math.max(1,Math.floor(s));let o=[],a=[],c=[],l=[],h=t/2,u=Math.PI/2*e,d=t,p=2*u+d,v=i*2+s,g=r+1,m=new H,f=new H;for(let _=0;_<=v;_++){let x=0,y=0,M=0,b=0;if(_<=i){let S=_/i,E=S*Math.PI/2;y=-h-e*Math.cos(E),M=e*Math.sin(E),b=-e*Math.cos(E),x=S*u}else if(_<=i+s){let S=(_-i)/s;y=-h+S*t,M=e,b=0,x=u+S*d}else{let S=(_-i-s)/i,E=S*Math.PI/2;y=h+e*Math.sin(E),M=e*Math.cos(E),b=e*Math.sin(E),x=u+d+S*u}let w=Math.max(0,Math.min(1,x/p)),T=0;_===0?T=.5/r:_===v&&(T=-.5/r);for(let S=0;S<=r;S++){let E=S/r,A=E*Math.PI*2,R=Math.sin(A),P=Math.cos(A);f.x=-M*P,f.y=y,f.z=M*R,a.push(f.x,f.y,f.z),m.set(-M*P,b,M*R),m.normalize(),c.push(m.x,m.y,m.z),l.push(E+T,w)}if(_>0){let S=(_-1)*g;for(let E=0;E<r;E++){let A=S+E,R=S+E+1,P=_*g+E,C=_*g+E+1;o.push(A,R,P),o.push(R,C,P)}}}this.setIndex(o),this.setAttribute("position",new Pe(a,3)),this.setAttribute("normal",new Pe(c,3)),this.setAttribute("uv",new Pe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},vi=class n extends Ze{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);let s=[],o=[],a=[],c=[],l=new H,h=new Ae;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let p=i+u/t*r;l.x=e*Math.cos(p),l.y=e*Math.sin(p),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[d]/e+1)/2,h.y=(o[d+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new Pe(o,3)),this.setAttribute("normal",new Pe(a,3)),this.setAttribute("uv",new Pe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},on=class n extends Ze{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};let l=this;r=Math.floor(r),s=Math.floor(s);let h=[],u=[],d=[],p=[],v=0,g=[],m=i/2,f=0;_(),o===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new Pe(u,3)),this.setAttribute("normal",new Pe(d,3)),this.setAttribute("uv",new Pe(p,2));function _(){let y=new H,M=new H,b=0,w=(t-e)/i;for(let T=0;T<=s;T++){let S=[],E=T/s,A=E*(t-e)+e;for(let R=0;R<=r;R++){let P=R/r,C=P*c+a,D=Math.sin(C),U=Math.cos(C);M.x=A*D,M.y=-E*i+m,M.z=A*U,u.push(M.x,M.y,M.z),y.set(D,w,U).normalize(),d.push(y.x,y.y,y.z),p.push(P,1-E),S.push(v++)}g.push(S)}for(let T=0;T<r;T++)for(let S=0;S<s;S++){let E=g[S][T],A=g[S+1][T],R=g[S+1][T+1],P=g[S][T+1];(e>0||S!==0)&&(h.push(E,A,P),b+=3),(t>0||S!==s-1)&&(h.push(A,R,P),b+=3)}l.addGroup(f,b,0),f+=b}function x(y){let M=v,b=new Ae,w=new H,T=0,S=y===!0?e:t,E=y===!0?1:-1;for(let R=1;R<=r;R++)u.push(0,m*E,0),d.push(0,E,0),p.push(.5,.5),v++;let A=v;for(let R=0;R<=r;R++){let C=R/r*c+a,D=Math.cos(C),U=Math.sin(C);w.x=S*U,w.y=m*E,w.z=S*D,u.push(w.x,w.y,w.z),d.push(0,E,0),b.x=D*.5+.5,b.y=U*.5*E+.5,p.push(b.x,b.y),v++}for(let R=0;R<r;R++){let P=M+R,C=A+R;y===!0?h.push(C,C+1,P):h.push(C+1,C,P),T+=3}l.addGroup(f,T,y===!0?1:2),f+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var hh=class n extends Ze{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};let s=[],o=[];a(r),l(i),h(),this.setAttribute("position",new Pe(s,3)),this.setAttribute("normal",new Pe(s.slice(),3)),this.setAttribute("uv",new Pe(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let x=new H,y=new H,M=new H;for(let b=0;b<t.length;b+=3)p(t[b+0],x),p(t[b+1],y),p(t[b+2],M),c(x,y,M,_)}function c(_,x,y,M){let b=M+1,w=[];for(let T=0;T<=b;T++){w[T]=[];let S=_.clone().lerp(y,T/b),E=x.clone().lerp(y,T/b),A=b-T;for(let R=0;R<=A;R++)R===0&&T===b?w[T][R]=S:w[T][R]=S.clone().lerp(E,R/A)}for(let T=0;T<b;T++)for(let S=0;S<2*(b-T)-1;S++){let E=Math.floor(S/2);S%2===0?(d(w[T][E+1]),d(w[T+1][E]),d(w[T][E])):(d(w[T][E+1]),d(w[T+1][E+1]),d(w[T+1][E]))}}function l(_){let x=new H;for(let y=0;y<s.length;y+=3)x.x=s[y+0],x.y=s[y+1],x.z=s[y+2],x.normalize().multiplyScalar(_),s[y+0]=x.x,s[y+1]=x.y,s[y+2]=x.z}function h(){let _=new H;for(let x=0;x<s.length;x+=3){_.x=s[x+0],_.y=s[x+1],_.z=s[x+2];let y=m(_)/2/Math.PI+.5,M=f(_)/Math.PI+.5;o.push(y,1-M)}v(),u()}function u(){for(let _=0;_<o.length;_+=6){let x=o[_+0],y=o[_+2],M=o[_+4],b=Math.max(x,y,M),w=Math.min(x,y,M);b>.9&&w<.1&&(x<.2&&(o[_+0]+=1),y<.2&&(o[_+2]+=1),M<.2&&(o[_+4]+=1))}}function d(_){s.push(_.x,_.y,_.z)}function p(_,x){let y=_*3;x.x=e[y+0],x.y=e[y+1],x.z=e[y+2]}function v(){let _=new H,x=new H,y=new H,M=new H,b=new Ae,w=new Ae,T=new Ae;for(let S=0,E=0;S<s.length;S+=9,E+=6){_.set(s[S+0],s[S+1],s[S+2]),x.set(s[S+3],s[S+4],s[S+5]),y.set(s[S+6],s[S+7],s[S+8]),b.set(o[E+0],o[E+1]),w.set(o[E+2],o[E+3]),T.set(o[E+4],o[E+5]),M.copy(_).add(x).add(y).divideScalar(3);let A=m(M);g(b,E+0,_,A),g(w,E+2,x,A),g(T,E+4,y,A)}}function g(_,x,y,M){M<0&&_.x===1&&(o[x]=_.x-1),y.x===0&&y.z===0&&(o[x]=M/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function f(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}};var xi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),r=0,s=i.length,o;t?o=t:o=e*i[s-1];let a=0,c=s-1,l;for(;a<=c;)if(r=Math.floor(a+(c-a)/2),l=i[r]-o,l<0)a=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,i[r]===o)return r/(s-1);let h=i[r],d=i[r+1]-h,p=(o-h)/d;return(r+p)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),c=t||(o.isVector2?new Ae:new H);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new H,r=[],s=[],o=[],a=new H,c=new ke;for(let p=0;p<=e;p++){let v=p/e;r[p]=this.getTangentAt(v,new H)}s[0]=new H,o[0]=new H;let l=Number.MAX_VALUE,h=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);h<=l&&(l=h,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),d<=l&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(r[p-1],r[p]),a.length()>Number.EPSILON){a.normalize();let v=Math.acos(ft(r[p-1].dot(r[p]),-1,1));s[p].applyMatrix4(c.makeRotationAxis(a,v))}o[p].crossVectors(r[p],s[p])}if(t===!0){let p=Math.acos(ft(s[0].dot(s[e]),-1,1));p/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(p=-p);for(let v=1;v<=e;v++)s[v].applyMatrix4(c.makeRotationAxis(r[v],p*v)),o[v].crossVectors(r[v],s[v])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Ko=class extends xi{constructor(e=0,t=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new Ae){let i=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+e*s,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,p=l-this.aY;c=d*h-p*u+this.aX,l=d*u+p*h+this.aY}return i.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Jo=class extends Ko{constructor(e,t,i,r,s,o){super(e,t,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Yd(){let n=0,e=0,t=0,i=0;function r(s,o,a,c){n=s,e=a,t=-3*s+3*o-2*a-c,i=2*s-2*o+a+c}return{initCatmullRom:function(s,o,a,c,l){r(o,a,l*(a-s),l*(c-o))},initNonuniformCatmullRom:function(s,o,a,c,l,h,u){let d=(o-s)/l-(a-s)/(l+h)+(a-o)/h,p=(a-o)/h-(c-o)/(h+u)+(c-a)/u;d*=h,p*=h,r(o,a,d,p)},calc:function(s){let o=s*s,a=o*s;return n+e*s+t*o+i*a}}}var Jl=new H,dd=new Yd,pd=new Yd,md=new Yd,ni=class extends xi{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new H){let i=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let l,h;this.closed||a>0?l=r[(a-1)%s]:(Jl.subVectors(r[0],r[1]).add(r[0]),l=Jl);let u=r[a%s],d=r[(a+1)%s];if(this.closed||a+2<s?h=r[(a+2)%s]:(Jl.subVectors(r[s-1],r[s-2]).add(r[s-1]),h=Jl),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,v=Math.pow(l.distanceToSquared(u),p),g=Math.pow(u.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(h),p);g<1e-4&&(g=1),v<1e-4&&(v=g),m<1e-4&&(m=g),dd.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,v,g,m),pd.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,v,g,m),md.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,v,g,m)}else this.curveType==="catmullrom"&&(dd.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),pd.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),md.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return i.set(dd.calc(c),pd.calc(c),md.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new H().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function em(n,e,t,i,r){let s=(i-e)*.5,o=(r-t)*.5,a=n*n,c=n*a;return(2*t-2*i+s+o)*c+(-3*t+3*i-2*s-o)*a+s*n+t}function Sx(n,e){let t=1-n;return t*t*e}function Tx(n,e){return 2*(1-n)*n*e}function Ax(n,e){return n*n*e}function hc(n,e,t,i){return Sx(n,e)+Tx(n,t)+Ax(n,i)}function Rx(n,e){let t=1-n;return t*t*t*e}function Cx(n,e){let t=1-n;return 3*t*t*n*e}function Ix(n,e){return 3*(1-n)*n*n*e}function Px(n,e){return n*n*n*e}function uc(n,e,t,i,r){return Rx(n,e)+Cx(n,t)+Ix(n,i)+Px(n,r)}var Ic=class extends xi{constructor(e=new Ae,t=new Ae,i=new Ae,r=new Ae){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new Ae){let i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(uc(e,r.x,s.x,o.x,a.x),uc(e,r.y,s.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},uh=class extends xi{constructor(e=new H,t=new H,i=new H,r=new H){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new H){let i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(uc(e,r.x,s.x,o.x,a.x),uc(e,r.y,s.y,o.y,a.y),uc(e,r.z,s.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Pc=class extends xi{constructor(e=new Ae,t=new Ae){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ae){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ae){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},fh=class extends xi{constructor(e=new H,t=new H){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new H){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new H){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Lc=class extends xi{constructor(e=new Ae,t=new Ae,i=new Ae){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Ae){let i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(hc(e,r.x,s.x,o.x),hc(e,r.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ys=class extends xi{constructor(e=new H,t=new H,i=new H){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new H){let i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(hc(e,r.x,s.x,o.x),hc(e,r.y,s.y,o.y),hc(e,r.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Zs=class extends xi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ae){let i=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,c=r[o===0?o:o-1],l=r[o],h=r[o>r.length-2?r.length-1:o+1],u=r[o>r.length-3?r.length-1:o+2];return i.set(em(a,c.x,l.x,h.x,u.x),em(a,c.y,l.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new Ae().fromArray(r))}return this}},dh=Object.freeze({__proto__:null,ArcCurve:Jo,CatmullRomCurve3:ni,CubicBezierCurve:Ic,CubicBezierCurve3:uh,EllipseCurve:Ko,LineCurve:Pc,LineCurve3:fh,QuadraticBezierCurve:Lc,QuadraticBezierCurve3:Ys,SplineCurve:Zs}),ph=class extends xi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new dh[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=i){let o=r[s]-i,a=this.curves[s],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let r=0,s=this.curves;r<s.length;r++){let o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(new dh[r.type]().fromJSON(r))}return this}},ii=class extends ph{constructor(e){super(),this.type="Path",this.currentPoint=new Ae,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Pc(this.currentPoint.clone(),new Ae(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){let s=new Lc(this.currentPoint.clone(),new Ae(e,t),new Ae(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,s,o){let a=new Ic(this.currentPoint.clone(),new Ae(e,t),new Ae(i,r),new Ae(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Zs(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,s,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,i,r,s,o),this}absarc(e,t,i,r,s,o){return this.absellipse(e,t,i,i,r,s,o),this}ellipse(e,t,i,r,s,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,i,r,s,o,a,c),this}absellipse(e,t,i,r,s,o,a,c){let l=new Ko(e,t,i,r,s,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Lt=class extends ii{constructor(e){super(e),this.uuid=ms(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(new ii().fromJSON(r))}return this}};function Lx(n,e,t=2){let i=e&&e.length,r=i?e[0]*t:n.length,s=Wm(n,0,r,t,!0),o=[];if(!s||s.next===s.prev)return o;let a,c,l;if(i&&(s=Bx(n,e,s,t)),n.length>80*t){a=1/0,c=1/0;let h=-1/0,u=-1/0;for(let d=t;d<r;d+=t){let p=n[d],v=n[d+1];p<a&&(a=p),v<c&&(c=v),p>h&&(h=p),v>u&&(u=v)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return Dc(s,o,t,a,c,l,0),o}function Wm(n,e,t,i,r){let s;if(r===Zx(n,e,t,i)>0)for(let o=e;o<t;o+=i)s=tm(o/i|0,n[o],n[o+1],s);else for(let o=t-i;o>=e;o-=i)s=tm(o/i|0,n[o],n[o+1],s);return s&&jo(s,s.next)&&(Uc(s),s=s.next),s}function $s(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(jo(t,t.next)||Xt(t.prev,t,t.next)===0)){if(Uc(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Dc(n,e,t,i,r,s,o){if(!n)return;!o&&s&&Vx(n,i,r,s);let a=n;for(;n.prev!==n.next;){let c=n.prev,l=n.next;if(s?Fx(n,i,r,s):Dx(n)){e.push(c.i,n.i,l.i),Uc(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=Ux($s(n),e),Dc(n,e,t,i,r,s,2)):o===2&&Nx(n,e,t,i,r,s):Dc($s(n),e,t,i,r,s,1);break}}}function Dx(n){let e=n.prev,t=n,i=n.next;if(Xt(e,t,i)>=0)return!1;let r=e.x,s=t.x,o=i.x,a=e.y,c=t.y,l=i.y,h=Math.min(r,s,o),u=Math.min(a,c,l),d=Math.max(r,s,o),p=Math.max(a,c,l),v=i.next;for(;v!==e;){if(v.x>=h&&v.x<=d&&v.y>=u&&v.y<=p&&ac(r,a,s,c,o,l,v.x,v.y)&&Xt(v.prev,v,v.next)>=0)return!1;v=v.next}return!0}function Fx(n,e,t,i){let r=n.prev,s=n,o=n.next;if(Xt(r,s,o)>=0)return!1;let a=r.x,c=s.x,l=o.x,h=r.y,u=s.y,d=o.y,p=Math.min(a,c,l),v=Math.min(h,u,d),g=Math.max(a,c,l),m=Math.max(h,u,d),f=Sd(p,v,e,t,i),_=Sd(g,m,e,t,i),x=n.prevZ,y=n.nextZ;for(;x&&x.z>=f&&y&&y.z<=_;){if(x.x>=p&&x.x<=g&&x.y>=v&&x.y<=m&&x!==r&&x!==o&&ac(a,h,c,u,l,d,x.x,x.y)&&Xt(x.prev,x,x.next)>=0||(x=x.prevZ,y.x>=p&&y.x<=g&&y.y>=v&&y.y<=m&&y!==r&&y!==o&&ac(a,h,c,u,l,d,y.x,y.y)&&Xt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;x&&x.z>=f;){if(x.x>=p&&x.x<=g&&x.y>=v&&x.y<=m&&x!==r&&x!==o&&ac(a,h,c,u,l,d,x.x,x.y)&&Xt(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;y&&y.z<=_;){if(y.x>=p&&y.x<=g&&y.y>=v&&y.y<=m&&y!==r&&y!==o&&ac(a,h,c,u,l,d,y.x,y.y)&&Xt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function Ux(n,e){let t=n;do{let i=t.prev,r=t.next.next;!jo(i,r)&&qm(i,t,t.next,r)&&Fc(i,r)&&Fc(r,i)&&(e.push(i.i,t.i,r.i),Uc(t),Uc(t.next),t=n=r),t=t.next}while(t!==n);return $s(t)}function Nx(n,e,t,i,r,s){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Xx(o,a)){let c=Ym(o,a);o=$s(o,o.next),c=$s(c,c.next),Dc(o,e,t,i,r,s,0),Dc(c,e,t,i,r,s,0);return}a=a.next}o=o.next}while(o!==n)}function Bx(n,e,t,i){let r=[];for(let s=0,o=e.length;s<o;s++){let a=e[s]*i,c=s<o-1?e[s+1]*i:n.length,l=Wm(n,a,c,i,!1);l===l.next&&(l.steiner=!0),r.push(Wx(l))}r.sort(kx);for(let s=0;s<r.length;s++)t=Ox(r[s],t);return t}function kx(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=i-r}return t}function Ox(n,e){let t=Hx(n,e);if(!t)return e;let i=Ym(t,n);return $s(i,i.next),$s(t,t.next)}function Hx(n,e){let t=e,i=n.x,r=n.y,s=-1/0,o;if(jo(n,t))return t;do{if(jo(n,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let u=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=i&&u>s&&(s=u,o=t.x<t.next.x?t:t.next,u===i))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;t=o;do{if(i>=t.x&&t.x>=c&&i!==t.x&&Xm(r<l?i:s,r,c,l,r<l?s:i,r,t.x,t.y)){let u=Math.abs(r-t.y)/(i-t.x);Fc(t,n)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&zx(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function zx(n,e){return Xt(n.prev,n,e.prev)<0&&Xt(e.next,n,n.next)<0}function Vx(n,e,t,i){let r=n;do r.z===0&&(r.z=Sd(r.x,r.y,e,t,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,Gx(r)}function Gx(n){let e,t=1;do{let i=n,r;n=null;let s=null;for(e=0;i;){e++;let o=i,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||i.z<=o.z)?(r=i,i=i.nextZ,a--):(r=o,o=o.nextZ,c--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;i=o}s.nextZ=null,t*=2}while(e>1);return n}function Sd(n,e,t,i,r){return n=(n-t)*r|0,e=(e-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function Wx(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Xm(n,e,t,i,r,s,o,a){return(r-o)*(e-a)>=(n-o)*(s-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(i-a)}function ac(n,e,t,i,r,s,o,a){return!(n===o&&e===a)&&Xm(n,e,t,i,r,s,o,a)}function Xx(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!qx(n,e)&&(Fc(n,e)&&Fc(e,n)&&Yx(n,e)&&(Xt(n.prev,n,e.prev)||Xt(n,e.prev,e))||jo(n,e)&&Xt(n.prev,n,n.next)>0&&Xt(e.prev,e,e.next)>0)}function Xt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function jo(n,e){return n.x===e.x&&n.y===e.y}function qm(n,e,t,i){let r=Ql(Xt(n,e,t)),s=Ql(Xt(n,e,i)),o=Ql(Xt(t,i,n)),a=Ql(Xt(t,i,e));return!!(r!==s&&o!==a||r===0&&jl(n,t,e)||s===0&&jl(n,i,e)||o===0&&jl(t,n,i)||a===0&&jl(t,e,i))}function jl(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Ql(n){return n>0?1:n<0?-1:0}function qx(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&qm(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Fc(n,e){return Xt(n.prev,n,n.next)<0?Xt(n,e,n.next)>=0&&Xt(n,n.prev,e)>=0:Xt(n,e,n.prev)<0||Xt(n,n.next,e)<0}function Yx(n,e){let t=n,i=!1,r=(n.x+e.x)/2,s=(n.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function Ym(n,e){let t=Td(n.i,n.x,n.y),i=Td(e.i,e.x,e.y),r=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function tm(n,e,t,i){let r=Td(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function Uc(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Td(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Zx(n,e,t,i){let r=0;for(let s=e,o=t-i;s<t;s+=i)r+=(n[o]-n[s])*(n[s+1]+n[o+1]),o=s;return r}var Ad=class{static triangulate(e,t,i=2){return Lx(e,t,i)}},Wn=class n{static area(e){let t=e.length,i=0;for(let r=t-1,s=0;s<t;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],r=[],s=[];nm(e),im(i,e);let o=e.length;t.forEach(nm);for(let c=0;c<t.length;c++)r.push(o),o+=t[c].length,im(i,t[c]);let a=Ad.triangulate(i,r);for(let c=0;c<a.length;c+=3)s.push(a.slice(c,c+3));return s}};function nm(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function im(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var yi=class n extends Ze{constructor(e=new Lt([new Ae(.5,.5),new Ae(-.5,.5),new Ae(-.5,-.5),new Ae(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,r=[],s=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new Pe(r,3)),this.setAttribute("uv",new Pe(s,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,p=t.bevelThickness!==void 0?t.bevelThickness:.2,v=t.bevelSize!==void 0?t.bevelSize:p-.1,g=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,f=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:$x,x,y=!1,M,b,w,T;f&&(x=f.getSpacedPoints(h),y=!0,d=!1,M=f.computeFrenetFrames(h,!1),b=new H,w=new H,T=new H),d||(m=0,p=0,v=0,g=0);let S=a.extractPoints(l),E=S.shape,A=S.holes;if(!Wn.isClockWise(E)){E=E.reverse();for(let j=0,q=A.length;j<q;j++){let Q=A[j];Wn.isClockWise(Q)&&(A[j]=Q.reverse())}}function P(j){let Q=10000000000000001e-36,Z=j[0];for(let ie=1;ie<=j.length;ie++){let re=ie%j.length,se=j[re],le=se.x-Z.x,_e=se.y-Z.y,L=le*le+_e*_e,I=Math.max(Math.abs(se.x),Math.abs(se.y),Math.abs(Z.x),Math.abs(Z.y)),X=Q*I*I;if(L<=X){j.splice(re,1),ie--;continue}Z=se}}P(E),A.forEach(P);let C=A.length,D=E;for(let j=0;j<C;j++){let q=A[j];E=E.concat(q)}function U(j,q,Q){return q||console.error("THREE.ExtrudeGeometry: vec does not exist"),j.clone().addScaledVector(q,Q)}let k=E.length;function F(j,q,Q){let Z,ie,re,se=j.x-q.x,le=j.y-q.y,_e=Q.x-j.x,L=Q.y-j.y,I=se*se+le*le,X=se*L-le*_e;if(Math.abs(X)>Number.EPSILON){let ee=Math.sqrt(I),oe=Math.sqrt(_e*_e+L*L),J=q.x-le/ee,de=q.y+se/ee,ce=Q.x-L/oe,be=Q.y+_e/oe,ye=((ce-J)*L-(be-de)*_e)/(se*L-le*_e);Z=J+se*ye-j.x,ie=de+le*ye-j.y;let he=Z*Z+ie*ie;if(he<=2)return new Ae(Z,ie);re=Math.sqrt(he/2)}else{let ee=!1;se>Number.EPSILON?_e>Number.EPSILON&&(ee=!0):se<-Number.EPSILON?_e<-Number.EPSILON&&(ee=!0):Math.sign(le)===Math.sign(L)&&(ee=!0),ee?(Z=-le,ie=se,re=Math.sqrt(I)):(Z=se,ie=le,re=Math.sqrt(I/2))}return new Ae(Z/re,ie/re)}let W=[];for(let j=0,q=D.length,Q=q-1,Z=j+1;j<q;j++,Q++,Z++)Q===q&&(Q=0),Z===q&&(Z=0),W[j]=F(D[j],D[Q],D[Z]);let N=[],z,te=W.concat();for(let j=0,q=C;j<q;j++){let Q=A[j];z=[];for(let Z=0,ie=Q.length,re=ie-1,se=Z+1;Z<ie;Z++,re++,se++)re===ie&&(re=0),se===ie&&(se=0),z[Z]=F(Q[Z],Q[re],Q[se]);N.push(z),te=te.concat(z)}let Y;if(m===0)Y=Wn.triangulateShape(D,A);else{let j=[],q=[];for(let Q=0;Q<m;Q++){let Z=Q/m,ie=p*Math.cos(Z*Math.PI/2),re=v*Math.sin(Z*Math.PI/2)+g;for(let se=0,le=D.length;se<le;se++){let _e=U(D[se],W[se],re);ge(_e.x,_e.y,-ie),Z===0&&j.push(_e)}for(let se=0,le=C;se<le;se++){let _e=A[se];z=N[se];let L=[];for(let I=0,X=_e.length;I<X;I++){let ee=U(_e[I],z[I],re);ge(ee.x,ee.y,-ie),Z===0&&L.push(ee)}Z===0&&q.push(L)}}Y=Wn.triangulateShape(j,q)}let O=Y.length,ne=v+g;for(let j=0;j<k;j++){let q=d?U(E[j],te[j],ne):E[j];y?(w.copy(M.normals[0]).multiplyScalar(q.x),b.copy(M.binormals[0]).multiplyScalar(q.y),T.copy(x[0]).add(w).add(b),ge(T.x,T.y,T.z)):ge(q.x,q.y,0)}for(let j=1;j<=h;j++)for(let q=0;q<k;q++){let Q=d?U(E[q],te[q],ne):E[q];y?(w.copy(M.normals[j]).multiplyScalar(Q.x),b.copy(M.binormals[j]).multiplyScalar(Q.y),T.copy(x[j]).add(w).add(b),ge(T.x,T.y,T.z)):ge(Q.x,Q.y,u/h*j)}for(let j=m-1;j>=0;j--){let q=j/m,Q=p*Math.cos(q*Math.PI/2),Z=v*Math.sin(q*Math.PI/2)+g;for(let ie=0,re=D.length;ie<re;ie++){let se=U(D[ie],W[ie],Z);ge(se.x,se.y,u+Q)}for(let ie=0,re=A.length;ie<re;ie++){let se=A[ie];z=N[ie];for(let le=0,_e=se.length;le<_e;le++){let L=U(se[le],z[le],Z);y?ge(L.x,L.y+x[h-1].y,x[h-1].x+Q):ge(L.x,L.y,u+Q)}}}$(),K();function $(){let j=r.length/3;if(d){let q=0,Q=k*q;for(let Z=0;Z<O;Z++){let ie=Y[Z];ve(ie[2]+Q,ie[1]+Q,ie[0]+Q)}q=h+m*2,Q=k*q;for(let Z=0;Z<O;Z++){let ie=Y[Z];ve(ie[0]+Q,ie[1]+Q,ie[2]+Q)}}else{for(let q=0;q<O;q++){let Q=Y[q];ve(Q[2],Q[1],Q[0])}for(let q=0;q<O;q++){let Q=Y[q];ve(Q[0]+k*h,Q[1]+k*h,Q[2]+k*h)}}i.addGroup(j,r.length/3-j,0)}function K(){let j=r.length/3,q=0;ue(D,q),q+=D.length;for(let Q=0,Z=A.length;Q<Z;Q++){let ie=A[Q];ue(ie,q),q+=ie.length}i.addGroup(j,r.length/3-j,1)}function ue(j,q){let Q=j.length;for(;--Q>=0;){let Z=Q,ie=Q-1;ie<0&&(ie=j.length-1);for(let re=0,se=h+m*2;re<se;re++){let le=k*re,_e=k*(re+1),L=q+Z+le,I=q+ie+le,X=q+ie+_e,ee=q+Z+_e;Re(L,I,X,ee)}}}function ge(j,q,Q){c.push(j),c.push(q),c.push(Q)}function ve(j,q,Q){Le(j),Le(q),Le(Q);let Z=r.length/3,ie=_.generateTopUV(i,r,Z-3,Z-2,Z-1);B(ie[0]),B(ie[1]),B(ie[2])}function Re(j,q,Q,Z){Le(j),Le(q),Le(Z),Le(q),Le(Q),Le(Z);let ie=r.length/3,re=_.generateSideWallUV(i,r,ie-6,ie-3,ie-2,ie-1);B(re[0]),B(re[1]),B(re[3]),B(re[1]),B(re[2]),B(re[3])}function Le(j){r.push(c[j*3+0]),r.push(c[j*3+1]),r.push(c[j*3+2])}function B(j){s.push(j.x),s.push(j.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return Kx(t,i,e)}static fromJSON(e,t){let i=[];for(let s=0,o=e.shapes.length;s<o;s++){let a=t[e.shapes[s]];i.push(a)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new dh[r.type]().fromJSON(r)),new n(i,e.options)}},$x={generateTopUV:function(n,e,t,i,r){let s=e[t*3],o=e[t*3+1],a=e[i*3],c=e[i*3+1],l=e[r*3],h=e[r*3+1];return[new Ae(s,o),new Ae(a,c),new Ae(l,h)]},generateSideWallUV:function(n,e,t,i,r,s){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[i*3],h=e[i*3+1],u=e[i*3+2],d=e[r*3],p=e[r*3+1],v=e[r*3+2],g=e[s*3],m=e[s*3+1],f=e[s*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new Ae(o,1-c),new Ae(l,1-u),new Ae(d,1-v),new Ae(g,1-f)]:[new Ae(a,1-c),new Ae(h,1-u),new Ae(p,1-v),new Ae(m,1-f)]}};function Kx(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,r=n.length;i<r;i++){let s=n[i];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Ur=class n extends Ze{constructor(e=[new Ae(0,-.5),new Ae(.5,0),new Ae(0,.5)],t=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:r},t=Math.floor(t),r=ft(r,0,Math.PI*2);let s=[],o=[],a=[],c=[],l=[],h=1/t,u=new H,d=new Ae,p=new H,v=new H,g=new H,m=0,f=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:m=e[_+1].x-e[_].x,f=e[_+1].y-e[_].y,p.x=f*1,p.y=-m,p.z=f*0,g.copy(p),p.normalize(),c.push(p.x,p.y,p.z);break;case e.length-1:c.push(g.x,g.y,g.z);break;default:m=e[_+1].x-e[_].x,f=e[_+1].y-e[_].y,p.x=f*1,p.y=-m,p.z=f*0,v.copy(p),p.x+=g.x,p.y+=g.y,p.z+=g.z,p.normalize(),c.push(p.x,p.y,p.z),g.copy(v)}for(let _=0;_<=t;_++){let x=i+_*h*r,y=Math.sin(x),M=Math.cos(x);for(let b=0;b<=e.length-1;b++){u.x=e[b].x*y,u.y=e[b].y,u.z=e[b].x*M,o.push(u.x,u.y,u.z),d.x=_/t,d.y=b/(e.length-1),a.push(d.x,d.y);let w=c[3*b+0]*y,T=c[3*b+1],S=c[3*b+0]*M;l.push(w,T,S)}}for(let _=0;_<t;_++)for(let x=0;x<e.length-1;x++){let y=x+_*e.length,M=y,b=y+e.length,w=y+e.length+1,T=y+1;s.push(M,b,T),s.push(w,T,b)}this.setIndex(s),this.setAttribute("position",new Pe(o,3)),this.setAttribute("uv",new Pe(a,2)),this.setAttribute("normal",new Pe(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},Nc=class n extends hh{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,r,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},rt=class n extends Ze{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(i),c=Math.floor(r),l=a+1,h=c+1,u=e/a,d=t/c,p=[],v=[],g=[],m=[];for(let f=0;f<h;f++){let _=f*d-o;for(let x=0;x<l;x++){let y=x*u-s;v.push(y,-_,0),g.push(0,0,1),m.push(x/a),m.push(1-f/c)}}for(let f=0;f<c;f++)for(let _=0;_<a;_++){let x=_+l*f,y=_+l*(f+1),M=_+1+l*(f+1),b=_+1+l*f;p.push(x,y,b),p.push(y,M,b)}this.setIndex(p),this.setAttribute("position",new Pe(v,3)),this.setAttribute("normal",new Pe(g,3)),this.setAttribute("uv",new Pe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Qo=class n extends Ze{constructor(e=.5,t=1,i=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:o},i=Math.max(3,i),r=Math.max(1,r);let a=[],c=[],l=[],h=[],u=e,d=(t-e)/r,p=new H,v=new Ae;for(let g=0;g<=r;g++){for(let m=0;m<=i;m++){let f=s+m/i*o;p.x=u*Math.cos(f),p.y=u*Math.sin(f),c.push(p.x,p.y,p.z),l.push(0,0,1),v.x=(p.x/t+1)/2,v.y=(p.y/t+1)/2,h.push(v.x,v.y)}u+=d}for(let g=0;g<r;g++){let m=g*(i+1);for(let f=0;f<i;f++){let _=f+m,x=_,y=_+i+1,M=_+i+2,b=_+1;a.push(x,y,b),a.push(y,M,b)}}this.setIndex(a),this.setAttribute("position",new Pe(c,3)),this.setAttribute("normal",new Pe(l,3)),this.setAttribute("uv",new Pe(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},_i=class n extends Ze{constructor(e=new Lt([new Ae(0,.5),new Ae(-.5,-.5),new Ae(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],r=[],s=[],o=[],a=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(i),this.setAttribute("position",new Pe(r,3)),this.setAttribute("normal",new Pe(s,3)),this.setAttribute("uv",new Pe(o,2));function l(h){let u=r.length/3,d=h.extractPoints(t),p=d.shape,v=d.holes;Wn.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,f=v.length;m<f;m++){let _=v[m];Wn.isClockWise(_)===!0&&(v[m]=_.reverse())}let g=Wn.triangulateShape(p,v);for(let m=0,f=v.length;m<f;m++){let _=v[m];p=p.concat(_)}for(let m=0,f=p.length;m<f;m++){let _=p[m];r.push(_.x,_.y,0),s.push(0,0,1),o.push(_.x,_.y)}for(let m=0,f=g.length;m<f;m++){let _=g[m],x=_[0]+u,y=_[1]+u,M=_[2]+u;i.push(x,y,M),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Jx(t,e)}static fromJSON(e,t){let i=[];for(let r=0,s=e.shapes.length;r<s;r++){let o=t[e.shapes[r]];i.push(o)}return new n(i,e.curveSegments)}};function Jx(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){let r=n[t];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e}var bi=class n extends Ze{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new H,d=new H,p=[],v=[],g=[],m=[];for(let f=0;f<=i;f++){let _=[],x=f/i,y=0;f===0&&o===0?y=.5/t:f===i&&c===Math.PI&&(y=-.5/t);for(let M=0;M<=t;M++){let b=M/t;u.x=-e*Math.cos(r+b*s)*Math.sin(o+x*a),u.y=e*Math.cos(o+x*a),u.z=e*Math.sin(r+b*s)*Math.sin(o+x*a),v.push(u.x,u.y,u.z),d.copy(u).normalize(),g.push(d.x,d.y,d.z),m.push(b+y,1-x),_.push(l++)}h.push(_)}for(let f=0;f<i;f++)for(let _=0;_<t;_++){let x=h[f][_+1],y=h[f][_],M=h[f+1][_],b=h[f+1][_+1];(f!==0||o>0)&&p.push(x,y,b),(f!==i-1||c<Math.PI)&&p.push(y,M,b)}this.setIndex(p),this.setAttribute("position",new Pe(v,3)),this.setAttribute("normal",new Pe(g,3)),this.setAttribute("uv",new Pe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var hs=class n extends Ze{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s},i=Math.floor(i),r=Math.floor(r);let o=[],a=[],c=[],l=[],h=new H,u=new H,d=new H;for(let p=0;p<=i;p++)for(let v=0;v<=r;v++){let g=v/r*s,m=p/i*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(g),u.y=(e+t*Math.cos(m))*Math.sin(g),u.z=t*Math.sin(m),a.push(u.x,u.y,u.z),h.x=e*Math.cos(g),h.y=e*Math.sin(g),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(v/r),l.push(p/i)}for(let p=1;p<=i;p++)for(let v=1;v<=r;v++){let g=(r+1)*p+v-1,m=(r+1)*(p-1)+v-1,f=(r+1)*(p-1)+v,_=(r+1)*p+v;o.push(g,m,_),o.push(m,f,_)}this.setIndex(o),this.setAttribute("position",new Pe(a,3)),this.setAttribute("normal",new Pe(c,3)),this.setAttribute("uv",new Pe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var ji=class n extends Ze{constructor(e=new Ys(new H(-1,-1,0),new H(-1,1,0),new H(1,1,0)),t=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:r,closed:s};let o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new H,c=new H,l=new Ae,h=new H,u=[],d=[],p=[],v=[];g(),this.setIndex(v),this.setAttribute("position",new Pe(u,3)),this.setAttribute("normal",new Pe(d,3)),this.setAttribute("uv",new Pe(p,2));function g(){for(let x=0;x<t;x++)m(x);m(s===!1?t:0),_(),f()}function m(x){h=e.getPointAt(x/t,h);let y=o.normals[x],M=o.binormals[x];for(let b=0;b<=r;b++){let w=b/r*Math.PI*2,T=Math.sin(w),S=-Math.cos(w);c.x=S*y.x+T*M.x,c.y=S*y.y+T*M.y,c.z=S*y.z+T*M.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=h.x+i*c.x,a.y=h.y+i*c.y,a.z=h.z+i*c.z,u.push(a.x,a.y,a.z)}}function f(){for(let x=1;x<=t;x++)for(let y=1;y<=r;y++){let M=(r+1)*(x-1)+(y-1),b=(r+1)*x+(y-1),w=(r+1)*x+y,T=(r+1)*(x-1)+y;v.push(M,b,T),v.push(b,w,T)}}function _(){for(let x=0;x<=t;x++)for(let y=0;y<=r;y++)l.x=x/t,l.y=y/r,p.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new dh[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var Bt=class extends Dr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Fe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Fe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=bu,this.normalScale=new Ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Bc=class extends Dr{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Fe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=bu,this.normalScale=new Ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yt,this.combine=Nh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},us=class extends Dr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Lm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},mh=class extends Dr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function eh(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function jx(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Ks=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];e:{t:{let o;n:{i:if(!(e<r)){for(let a=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=r,r=t[++i],e<r)break t}o=t.length;break n}if(!(e>=s)){let a=t[1];e<a&&(i=2,s=a);for(let c=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(r=s,s=t[--i-1],e>=s)break t}o=i,i=0;break n}break e}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=i[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},gh=class extends Ks{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:yd,endingEnd:yd}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],c=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case _d:s=e,a=2*t-i;break;case bd:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case _d:o=e,c=2*i-t;break;case bd:o=1,c=i+r[1]-r[0];break;default:o=e-1,c=t}let l=(i-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-i),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,v=(i-t)/(r-t),g=v*v,m=g*v,f=-d*m+2*d*g-d*v,_=(1+d)*m+(-1.5-2*d)*g+(-.5+d)*v+1,x=(-1-p)*m+(1.5+p)*g+.5*v,y=p*m-p*g;for(let M=0;M!==a;++M)s[M]=f*o[h+M]+_*o[l+M]+x*o[c+M]+y*o[u+M];return s}},vh=class extends Ks{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(i-t)/(r-t),u=1-h;for(let d=0;d!==a;++d)s[d]=o[l+d]*u+o[c+d]*h;return s}},xh=class extends Ks{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Mi=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=eh(t,this.TimeBufferType),this.values=eh(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:eh(e.times,Array),values:eh(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new xh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new vh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new gh(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case fc:t=this.InterpolantFactoryMethodDiscrete;break;case rh:t=this.InterpolantFactoryMethodLinear;break;case th:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return fc;case this.InterpolantFactoryMethodLinear:return rh;case this.InterpolantFactoryMethodSmooth:return th}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,s=0,o=r-1;for(;s!==r&&i[s]<e;)++s;for(;o!==-1&&i[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(r!==void 0&&jx(r))for(let a=0,c=r.length;a!==c;++a){let l=r[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===th,s=e.length-1,o=1;for(let a=1;a<s;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(r)c=!0;else{let u=a*i,d=u-i,p=u+i;for(let v=0;v!==i;++v){let g=t[u+v];if(g!==t[d+v]||g!==t[p+v]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*i,d=o*i;for(let p=0;p!==i;++p)t[d+p]=t[u+p]}++o}}if(s>0){e[o]=e[s];for(let a=s*i,c=o*i,l=0;l!==i;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};Mi.prototype.ValueTypeName="";Mi.prototype.TimeBufferType=Float32Array;Mi.prototype.ValueBufferType=Float32Array;Mi.prototype.DefaultInterpolation=rh;var fs=class extends Mi{constructor(e,t,i){super(e,t,i)}};fs.prototype.ValueTypeName="bool";fs.prototype.ValueBufferType=Array;fs.prototype.DefaultInterpolation=fc;fs.prototype.InterpolantFactoryMethodLinear=void 0;fs.prototype.InterpolantFactoryMethodSmooth=void 0;var yh=class extends Mi{constructor(e,t,i,r){super(e,t,i,r)}};yh.prototype.ValueTypeName="color";var _h=class extends Mi{constructor(e,t,i,r){super(e,t,i,r)}};_h.prototype.ValueTypeName="number";var bh=class extends Ks{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-t)/(r-t),l=e*a;for(let h=l+a;l!==h;l+=4)Pt.slerpFlat(s,0,o,l-a,o,l,c);return s}},kc=class extends Mi{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new bh(this.times,this.values,this.getValueSize(),e)}};kc.prototype.ValueTypeName="quaternion";kc.prototype.InterpolantFactoryMethodSmooth=void 0;var ds=class extends Mi{constructor(e,t,i){super(e,t,i)}};ds.prototype.ValueTypeName="string";ds.prototype.ValueBufferType=Array;ds.prototype.DefaultInterpolation=fc;ds.prototype.InterpolantFactoryMethodLinear=void 0;ds.prototype.InterpolantFactoryMethodSmooth=void 0;var Mh=class extends Mi{constructor(e,t,i,r){super(e,t,i,r)}};Mh.prototype.ValueTypeName="vector";var Eh=class{constructor(e,t,i){let r=this,s=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){a++,s===!1&&r.onStart!==void 0&&r.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let p=l[u],v=l[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return v}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Zm=new Eh,wh=class{constructor(e){this.manager=e!==void 0?e:Zm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};wh.DEFAULT_MATERIAL_NAME="__DEFAULT";var ea=class extends mn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Fe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Js=class extends ea{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(mn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Fe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},gd=new ke,rm=new H,sm=new H,Sh=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ae(512,512),this.mapType=wi,this.map=null,this.mapPass=null,this.matrix=new ke,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new or,this._frameExtents=new Ae(1,1),this._viewportCount=1,this._viewports=[new Ye(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;rm.setFromMatrixPosition(e.matrixWorld),t.position.copy(rm),sm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(sm),t.updateMatrixWorld(),gd.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(gd,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(gd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var om=new ke,oc=new H,vd=new H,Rd=class extends Sh{constructor(){super(new tn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ae(4,2),this._viewportCount=6,this._viewports=[new Ye(2,1,1,1),new Ye(0,1,1,1),new Ye(3,1,1,1),new Ye(1,1,1,1),new Ye(3,0,1,1),new Ye(1,0,1,1)],this._cubeDirections=[new H(1,0,0),new H(-1,0,0),new H(0,0,1),new H(0,0,-1),new H(0,1,0),new H(0,-1,0)],this._cubeUps=[new H(0,1,0),new H(0,1,0),new H(0,1,0),new H(0,1,0),new H(0,0,1),new H(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,r=this.matrix,s=e.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),oc.setFromMatrixPosition(e.matrixWorld),i.position.copy(oc),vd.copy(i.position),vd.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(vd),i.updateMatrixWorld(),r.makeTranslation(-oc.x,-oc.y,-oc.z),om.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(om,i.coordinateSystem,i.reversedDepth)}},ar=class extends ea{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new Rd}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},js=class extends Fr{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,o=i+e,a=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Cd=class extends Sh{constructor(){super(new js(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Qs=class extends ea{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(mn.DEFAULT_UP),this.updateMatrix(),this.target=new mn,this.shadow=new Cd}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Th=class extends tn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Zd="\\[\\]\\.:\\/",Qx=new RegExp("["+Zd+"]","g"),$d="[^"+Zd+"]",ey="[^"+Zd.replace("\\.","")+"]",ty=/((?:WC+[\/:])*)/.source.replace("WC",$d),ny=/(WCOD+)?/.source.replace("WCOD",ey),iy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",$d),ry=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",$d),sy=new RegExp("^"+ty+ny+iy+ry+"$"),oy=["material","materials","bones","map"],Id=class{constructor(e,t,i){let r=i||Ut.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Ut=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Qx,"")}static parseTrackName(e){let t=sy.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);oy.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let c=i(a.children);if(c)return c}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[r];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ut.Composite=Id;Ut.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ut.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ut.prototype.GetterByBindingType=[Ut.prototype._getValue_direct,Ut.prototype._getValue_array,Ut.prototype._getValue_arrayElement,Ut.prototype._getValue_toArray];Ut.prototype.SetterByBindingTypeAndVersioning=[[Ut.prototype._setValue_direct,Ut.prototype._setValue_direct_setNeedsUpdate,Ut.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_array,Ut.prototype._setValue_array_setNeedsUpdate,Ut.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_arrayElement,Ut.prototype._setValue_arrayElement_setNeedsUpdate,Ut.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ut.prototype._setValue_fromArray,Ut.prototype._setValue_fromArray_setNeedsUpdate,Ut.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var tS=new Float32Array(1);function Kd(n,e,t,i){let r=ay(i);switch(t){case Hd:return n*e;case Wh:return n*e/r.components*r.byteLength;case Vc:return n*e/r.components*r.byteLength;case hr:return n*e*2/r.components*r.byteLength;case Xh:return n*e*2/r.components*r.byteLength;case zd:return n*e*3/r.components*r.byteLength;case Xn:return n*e*4/r.components*r.byteLength;case qh:return n*e*4/r.components*r.byteLength;case Gc:case Wc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Xc:case qc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Zh:case Kh:return Math.max(n,16)*Math.max(e,8)/4;case Yh:case $h:return Math.max(n,8)*Math.max(e,8)/2;case Jh:case jh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Qh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case eu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case tu:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case nu:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case iu:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case ru:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case su:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case ou:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case au:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case cu:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case lu:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case hu:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case uu:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case fu:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case du:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case pu:case mu:case gu:return Math.ceil(n/4)*Math.ceil(e/4)*16;case vu:case xu:return Math.ceil(n/4)*Math.ceil(e/4)*8;case yu:case _u:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function ay(n){switch(n){case wi:case Nd:return{byteLength:1,components:1};case ia:case Bd:case lr:return{byteLength:2,components:1};case Vh:case Gh:return{byteLength:2,components:4};case Br:case zh:case ti:return{byteLength:4,components:1};case kd:case Od:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function x1(){let n=null,e=!1,t=null,i=null;function r(s,o){t(s,o),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function py(n){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,u=l.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,l,h),a.onUploadCallback();let p;if(l instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=n.SHORT;else if(l instanceof Uint32Array)p=n.UNSIGNED_INT;else if(l instanceof Int32Array)p=n.INT;else if(l instanceof Int8Array)p=n.BYTE;else if(l instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,c,l){let h=c.array,u=c.updateRanges;if(n.bindBuffer(l,a),u.length===0)n.bufferSubData(l,0,h);else{u.sort((p,v)=>p.start-v.start);let d=0;for(let p=1;p<u.length;p++){let v=u[d],g=u[p];g.start<=v.start+v.count+1?v.count=Math.max(v.count,g.start+g.count-v.start):(++d,u[d]=g)}u.length=d+1;for(let p=0,v=u.length;p<v;p++){let g=u[p];n.bufferSubData(l,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(n.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:r,remove:s,update:o}}var my=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,gy=`#ifdef USE_ALPHAHASH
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
#endif`,vy=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,xy=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,yy=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,_y=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,by=`#ifdef USE_AOMAP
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
#endif`,My=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ey=`#ifdef USE_BATCHING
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
#endif`,wy=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Sy=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ty=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ay=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ry=`#ifdef USE_IRIDESCENCE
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
#endif`,Cy=`#ifdef USE_BUMPMAP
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
#endif`,Iy=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Py=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ly=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Dy=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Fy=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Uy=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ny=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,By=`#if defined( USE_COLOR_ALPHA )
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
#endif`,ky=`#define PI 3.141592653589793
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
} // validated`,Oy=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Hy=`vec3 transformedNormal = objectNormal;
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
#endif`,zy=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Vy=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Gy=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Wy=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Xy="gl_FragColor = linearToOutputTexel( gl_FragColor );",qy=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Yy=`#ifdef USE_ENVMAP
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
#endif`,Zy=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,$y=`#ifdef USE_ENVMAP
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
#endif`,Ky=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Jy=`#ifdef USE_ENVMAP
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
#endif`,jy=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Qy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,e_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,t_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,n_=`#ifdef USE_GRADIENTMAP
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
}`,i_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,r_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,s_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,o_=`uniform bool receiveShadow;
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
#endif`,a_=`#ifdef USE_ENVMAP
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
#endif`,c_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,l_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,h_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,u_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,f_=`PhysicalMaterial material;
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
#endif`,d_=`struct PhysicalMaterial {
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
}`,p_=`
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
#endif`,m_=`#if defined( RE_IndirectDiffuse )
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
#endif`,g_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,v_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,x_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,y_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,__=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,b_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,M_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,E_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,w_=`#if defined( USE_POINTS_UV )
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
#endif`,S_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,T_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,A_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,R_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,C_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,I_=`#ifdef USE_MORPHTARGETS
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
#endif`,P_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,L_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,D_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,F_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,U_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,N_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,B_=`#ifdef USE_NORMALMAP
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
#endif`,k_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,O_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,H_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,z_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,V_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,G_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,W_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,X_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,q_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Y_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Z_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,$_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,K_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,J_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,j_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Q_=`float getShadowMask() {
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
}`,eb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,tb=`#ifdef USE_SKINNING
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
#endif`,nb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ib=`#ifdef USE_SKINNING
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
#endif`,rb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,sb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ob=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ab=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,cb=`#ifdef USE_TRANSMISSION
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
#endif`,lb=`#ifdef USE_TRANSMISSION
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
#endif`,hb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ub=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,db=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,pb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,mb=`uniform sampler2D t2D;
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
}`,gb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vb=`#ifdef ENVMAP_TYPE_CUBE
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
}`,xb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_b=`#include <common>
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
}`,bb=`#if DEPTH_PACKING == 3200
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
}`,Mb=`#define DISTANCE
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
}`,Eb=`#define DISTANCE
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
}`,wb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Sb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Tb=`uniform float scale;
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
}`,Ab=`uniform vec3 diffuse;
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
}`,Rb=`#include <common>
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
}`,Cb=`uniform vec3 diffuse;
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
}`,Ib=`#define LAMBERT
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
}`,Pb=`#define LAMBERT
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
}`,Lb=`#define MATCAP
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
}`,Db=`#define MATCAP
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
}`,Fb=`#define NORMAL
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
}`,Ub=`#define NORMAL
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
}`,Nb=`#define PHONG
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
}`,Bb=`#define PHONG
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
}`,kb=`#define STANDARD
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
}`,Ob=`#define STANDARD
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
}`,Hb=`#define TOON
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
}`,zb=`#define TOON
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
}`,Vb=`uniform float size;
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
}`,Gb=`uniform vec3 diffuse;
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
}`,Wb=`#include <common>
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
}`,Xb=`uniform vec3 color;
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
}`,qb=`uniform float rotation;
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
}`,Yb=`uniform vec3 diffuse;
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
}`,ot={alphahash_fragment:my,alphahash_pars_fragment:gy,alphamap_fragment:vy,alphamap_pars_fragment:xy,alphatest_fragment:yy,alphatest_pars_fragment:_y,aomap_fragment:by,aomap_pars_fragment:My,batching_pars_vertex:Ey,batching_vertex:wy,begin_vertex:Sy,beginnormal_vertex:Ty,bsdfs:Ay,iridescence_fragment:Ry,bumpmap_pars_fragment:Cy,clipping_planes_fragment:Iy,clipping_planes_pars_fragment:Py,clipping_planes_pars_vertex:Ly,clipping_planes_vertex:Dy,color_fragment:Fy,color_pars_fragment:Uy,color_pars_vertex:Ny,color_vertex:By,common:ky,cube_uv_reflection_fragment:Oy,defaultnormal_vertex:Hy,displacementmap_pars_vertex:zy,displacementmap_vertex:Vy,emissivemap_fragment:Gy,emissivemap_pars_fragment:Wy,colorspace_fragment:Xy,colorspace_pars_fragment:qy,envmap_fragment:Yy,envmap_common_pars_fragment:Zy,envmap_pars_fragment:$y,envmap_pars_vertex:Ky,envmap_physical_pars_fragment:a_,envmap_vertex:Jy,fog_vertex:jy,fog_pars_vertex:Qy,fog_fragment:e_,fog_pars_fragment:t_,gradientmap_pars_fragment:n_,lightmap_pars_fragment:i_,lights_lambert_fragment:r_,lights_lambert_pars_fragment:s_,lights_pars_begin:o_,lights_toon_fragment:c_,lights_toon_pars_fragment:l_,lights_phong_fragment:h_,lights_phong_pars_fragment:u_,lights_physical_fragment:f_,lights_physical_pars_fragment:d_,lights_fragment_begin:p_,lights_fragment_maps:m_,lights_fragment_end:g_,logdepthbuf_fragment:v_,logdepthbuf_pars_fragment:x_,logdepthbuf_pars_vertex:y_,logdepthbuf_vertex:__,map_fragment:b_,map_pars_fragment:M_,map_particle_fragment:E_,map_particle_pars_fragment:w_,metalnessmap_fragment:S_,metalnessmap_pars_fragment:T_,morphinstance_vertex:A_,morphcolor_vertex:R_,morphnormal_vertex:C_,morphtarget_pars_vertex:I_,morphtarget_vertex:P_,normal_fragment_begin:L_,normal_fragment_maps:D_,normal_pars_fragment:F_,normal_pars_vertex:U_,normal_vertex:N_,normalmap_pars_fragment:B_,clearcoat_normal_fragment_begin:k_,clearcoat_normal_fragment_maps:O_,clearcoat_pars_fragment:H_,iridescence_pars_fragment:z_,opaque_fragment:V_,packing:G_,premultiplied_alpha_fragment:W_,project_vertex:X_,dithering_fragment:q_,dithering_pars_fragment:Y_,roughnessmap_fragment:Z_,roughnessmap_pars_fragment:$_,shadowmap_pars_fragment:K_,shadowmap_pars_vertex:J_,shadowmap_vertex:j_,shadowmask_pars_fragment:Q_,skinbase_vertex:eb,skinning_pars_vertex:tb,skinning_vertex:nb,skinnormal_vertex:ib,specularmap_fragment:rb,specularmap_pars_fragment:sb,tonemapping_fragment:ob,tonemapping_pars_fragment:ab,transmission_fragment:cb,transmission_pars_fragment:lb,uv_pars_fragment:hb,uv_pars_vertex:ub,uv_vertex:fb,worldpos_vertex:db,background_vert:pb,background_frag:mb,backgroundCube_vert:gb,backgroundCube_frag:vb,cube_vert:xb,cube_frag:yb,depth_vert:_b,depth_frag:bb,distanceRGBA_vert:Mb,distanceRGBA_frag:Eb,equirect_vert:wb,equirect_frag:Sb,linedashed_vert:Tb,linedashed_frag:Ab,meshbasic_vert:Rb,meshbasic_frag:Cb,meshlambert_vert:Ib,meshlambert_frag:Pb,meshmatcap_vert:Lb,meshmatcap_frag:Db,meshnormal_vert:Fb,meshnormal_frag:Ub,meshphong_vert:Nb,meshphong_frag:Bb,meshphysical_vert:kb,meshphysical_frag:Ob,meshtoon_vert:Hb,meshtoon_frag:zb,points_vert:Vb,points_frag:Gb,shadow_vert:Wb,shadow_frag:Xb,sprite_vert:qb,sprite_frag:Yb},Oe={common:{diffuse:{value:new Fe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new at}},envmap:{envMap:{value:null},envMapRotation:{value:new at},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new at}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new at}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new at},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new at},normalScale:{value:new Ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new at},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new at}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new at}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new at}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Fe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Fe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0},uvTransform:{value:new at}},sprite:{diffuse:{value:new Fe(16777215)},opacity:{value:1},center:{value:new Ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}}},ur={basic:{uniforms:Hn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.fog]),vertexShader:ot.meshbasic_vert,fragmentShader:ot.meshbasic_frag},lambert:{uniforms:Hn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new Fe(0)}}]),vertexShader:ot.meshlambert_vert,fragmentShader:ot.meshlambert_frag},phong:{uniforms:Hn([Oe.common,Oe.specularmap,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,Oe.lights,{emissive:{value:new Fe(0)},specular:{value:new Fe(1118481)},shininess:{value:30}}]),vertexShader:ot.meshphong_vert,fragmentShader:ot.meshphong_frag},standard:{uniforms:Hn([Oe.common,Oe.envmap,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.roughnessmap,Oe.metalnessmap,Oe.fog,Oe.lights,{emissive:{value:new Fe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag},toon:{uniforms:Hn([Oe.common,Oe.aomap,Oe.lightmap,Oe.emissivemap,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.gradientmap,Oe.fog,Oe.lights,{emissive:{value:new Fe(0)}}]),vertexShader:ot.meshtoon_vert,fragmentShader:ot.meshtoon_frag},matcap:{uniforms:Hn([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,Oe.fog,{matcap:{value:null}}]),vertexShader:ot.meshmatcap_vert,fragmentShader:ot.meshmatcap_frag},points:{uniforms:Hn([Oe.points,Oe.fog]),vertexShader:ot.points_vert,fragmentShader:ot.points_frag},dashed:{uniforms:Hn([Oe.common,Oe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ot.linedashed_vert,fragmentShader:ot.linedashed_frag},depth:{uniforms:Hn([Oe.common,Oe.displacementmap]),vertexShader:ot.depth_vert,fragmentShader:ot.depth_frag},normal:{uniforms:Hn([Oe.common,Oe.bumpmap,Oe.normalmap,Oe.displacementmap,{opacity:{value:1}}]),vertexShader:ot.meshnormal_vert,fragmentShader:ot.meshnormal_frag},sprite:{uniforms:Hn([Oe.sprite,Oe.fog]),vertexShader:ot.sprite_vert,fragmentShader:ot.sprite_frag},background:{uniforms:{uvTransform:{value:new at},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ot.background_vert,fragmentShader:ot.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new at}},vertexShader:ot.backgroundCube_vert,fragmentShader:ot.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ot.cube_vert,fragmentShader:ot.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ot.equirect_vert,fragmentShader:ot.equirect_frag},distanceRGBA:{uniforms:Hn([Oe.common,Oe.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ot.distanceRGBA_vert,fragmentShader:ot.distanceRGBA_frag},shadow:{uniforms:Hn([Oe.lights,Oe.fog,{color:{value:new Fe(0)},opacity:{value:1}}]),vertexShader:ot.shadow_vert,fragmentShader:ot.shadow_frag}};ur.physical={uniforms:Hn([ur.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new at},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new at},clearcoatNormalScale:{value:new Ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new at},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new at},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new at},sheen:{value:0},sheenColor:{value:new Fe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new at},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new at},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new at},transmissionSamplerSize:{value:new Ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new at},attenuationDistance:{value:0},attenuationColor:{value:new Fe(0)},specularColor:{value:new Fe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new at},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new at},anisotropyVector:{value:new Ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new at}}]),vertexShader:ot.meshphysical_vert,fragmentShader:ot.meshphysical_frag};var Eu={r:0,b:0,g:0},so=new Yt,Zb=new ke;function $b(n,e,t,i,r,s,o){let a=new Fe(0),c=s===!0?0:1,l,h,u=null,d=0,p=null;function v(x){let y=x.isScene===!0?x.background:null;return y&&y.isTexture&&(y=(x.backgroundBlurriness>0?t:e).get(y)),y}function g(x){let y=!1,M=v(x);M===null?f(a,c):M&&M.isColor&&(f(M,1),y=!0);let b=n.xr.getEnvironmentBlendMode();b==="additive"?i.buffers.color.setClear(0,0,0,1,o):b==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(x,y){let M=v(y);M&&(M.isCubeTexture||M.mapping===Hc)?(h===void 0&&(h=new ze(new Nt(1,1,1),new xt({name:"BackgroundCubeMaterial",uniforms:ro(ur.backgroundCube.uniforms),vertexShader:ur.backgroundCube.vertexShader,fragmentShader:ur.backgroundCube.fragmentShader,side:gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(b,w,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),so.copy(y.backgroundRotation),so.x*=-1,so.y*=-1,so.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(so.y*=-1,so.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Zb.makeRotationFromEuler(so)),h.material.toneMapped=vt.getTransfer(M.colorSpace)!==wt,(u!==M||d!==M.version||p!==n.toneMapping)&&(h.material.needsUpdate=!0,u=M,d=M.version,p=n.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new ze(new rt(2,2),new xt({name:"BackgroundMaterial",uniforms:ro(ur.background.uniforms),vertexShader:ur.background.vertexShader,fragmentShader:ur.background.fragmentShader,side:Ir,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=vt.getTransfer(M.colorSpace)!==wt,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||d!==M.version||p!==n.toneMapping)&&(l.material.needsUpdate=!0,u=M,d=M.version,p=n.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function f(x,y){x.getRGB(Eu,qd(n)),i.buffers.color.setClear(Eu.r,Eu.g,Eu.b,y,o)}function _(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,y=1){a.set(x),c=y,f(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(x){c=x,f(a,c)},render:g,addToRenderList:m,dispose:_}}function Kb(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=d(null),s=r,o=!1;function a(E,A,R,P,C){let D=!1,U=u(P,R,A);s!==U&&(s=U,l(s.object)),D=p(E,P,R,C),D&&v(E,P,R,C),C!==null&&e.update(C,n.ELEMENT_ARRAY_BUFFER),(D||o)&&(o=!1,y(E,A,R,P),C!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(C).buffer))}function c(){return n.createVertexArray()}function l(E){return n.bindVertexArray(E)}function h(E){return n.deleteVertexArray(E)}function u(E,A,R){let P=R.wireframe===!0,C=i[E.id];C===void 0&&(C={},i[E.id]=C);let D=C[A.id];D===void 0&&(D={},C[A.id]=D);let U=D[P];return U===void 0&&(U=d(c()),D[P]=U),U}function d(E){let A=[],R=[],P=[];for(let C=0;C<t;C++)A[C]=0,R[C]=0,P[C]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:R,attributeDivisors:P,object:E,attributes:{},index:null}}function p(E,A,R,P){let C=s.attributes,D=A.attributes,U=0,k=R.getAttributes();for(let F in k)if(k[F].location>=0){let N=C[F],z=D[F];if(z===void 0&&(F==="instanceMatrix"&&E.instanceMatrix&&(z=E.instanceMatrix),F==="instanceColor"&&E.instanceColor&&(z=E.instanceColor)),N===void 0||N.attribute!==z||z&&N.data!==z.data)return!0;U++}return s.attributesNum!==U||s.index!==P}function v(E,A,R,P){let C={},D=A.attributes,U=0,k=R.getAttributes();for(let F in k)if(k[F].location>=0){let N=D[F];N===void 0&&(F==="instanceMatrix"&&E.instanceMatrix&&(N=E.instanceMatrix),F==="instanceColor"&&E.instanceColor&&(N=E.instanceColor));let z={};z.attribute=N,N&&N.data&&(z.data=N.data),C[F]=z,U++}s.attributes=C,s.attributesNum=U,s.index=P}function g(){let E=s.newAttributes;for(let A=0,R=E.length;A<R;A++)E[A]=0}function m(E){f(E,0)}function f(E,A){let R=s.newAttributes,P=s.enabledAttributes,C=s.attributeDivisors;R[E]=1,P[E]===0&&(n.enableVertexAttribArray(E),P[E]=1),C[E]!==A&&(n.vertexAttribDivisor(E,A),C[E]=A)}function _(){let E=s.newAttributes,A=s.enabledAttributes;for(let R=0,P=A.length;R<P;R++)A[R]!==E[R]&&(n.disableVertexAttribArray(R),A[R]=0)}function x(E,A,R,P,C,D,U){U===!0?n.vertexAttribIPointer(E,A,R,C,D):n.vertexAttribPointer(E,A,R,P,C,D)}function y(E,A,R,P){g();let C=P.attributes,D=R.getAttributes(),U=A.defaultAttributeValues;for(let k in D){let F=D[k];if(F.location>=0){let W=C[k];if(W===void 0&&(k==="instanceMatrix"&&E.instanceMatrix&&(W=E.instanceMatrix),k==="instanceColor"&&E.instanceColor&&(W=E.instanceColor)),W!==void 0){let N=W.normalized,z=W.itemSize,te=e.get(W);if(te===void 0)continue;let Y=te.buffer,O=te.type,ne=te.bytesPerElement,$=O===n.INT||O===n.UNSIGNED_INT||W.gpuType===zh;if(W.isInterleavedBufferAttribute){let K=W.data,ue=K.stride,ge=W.offset;if(K.isInstancedInterleavedBuffer){for(let ve=0;ve<F.locationSize;ve++)f(F.location+ve,K.meshPerAttribute);E.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let ve=0;ve<F.locationSize;ve++)m(F.location+ve);n.bindBuffer(n.ARRAY_BUFFER,Y);for(let ve=0;ve<F.locationSize;ve++)x(F.location+ve,z/F.locationSize,O,N,ue*ne,(ge+z/F.locationSize*ve)*ne,$)}else{if(W.isInstancedBufferAttribute){for(let K=0;K<F.locationSize;K++)f(F.location+K,W.meshPerAttribute);E.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let K=0;K<F.locationSize;K++)m(F.location+K);n.bindBuffer(n.ARRAY_BUFFER,Y);for(let K=0;K<F.locationSize;K++)x(F.location+K,z/F.locationSize,O,N,z*ne,z/F.locationSize*K*ne,$)}}else if(U!==void 0){let N=U[k];if(N!==void 0)switch(N.length){case 2:n.vertexAttrib2fv(F.location,N);break;case 3:n.vertexAttrib3fv(F.location,N);break;case 4:n.vertexAttrib4fv(F.location,N);break;default:n.vertexAttrib1fv(F.location,N)}}}}_()}function M(){T();for(let E in i){let A=i[E];for(let R in A){let P=A[R];for(let C in P)h(P[C].object),delete P[C];delete A[R]}delete i[E]}}function b(E){if(i[E.id]===void 0)return;let A=i[E.id];for(let R in A){let P=A[R];for(let C in P)h(P[C].object),delete P[C];delete A[R]}delete i[E.id]}function w(E){for(let A in i){let R=i[A];if(R[E.id]===void 0)continue;let P=R[E.id];for(let C in P)h(P[C].object),delete P[C];delete R[E.id]}}function T(){S(),o=!0,s!==r&&(s=r,l(s.object))}function S(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:T,resetDefaultState:S,dispose:M,releaseStatesOfGeometry:b,releaseStatesOfProgram:w,initAttributes:g,enableAttribute:m,disableUnusedAttributes:_}}function Jb(n,e,t){let i;function r(l){i=l}function s(l,h){n.drawArrays(i,l,h),t.update(h,i,1)}function o(l,h,u){u!==0&&(n.drawArraysInstanced(i,l,h,u),t.update(h,i,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,u);let p=0;for(let v=0;v<u;v++)p+=h[v];t.update(p,i,1)}function c(l,h,u,d){if(u===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let v=0;v<l.length;v++)o(l[v],h[v],d[v]);else{p.multiDrawArraysInstancedWEBGL(i,l,0,h,0,d,0,u);let v=0;for(let g=0;g<u;g++)v+=h[g]*d[g];t.update(v,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function jb(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let w=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(w){return!(w!==Xn&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){let T=w===lr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(w!==wi&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==ti&&!T)}function c(w){if(w==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),x=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),M=v>0,b=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:v,maxTextureSize:g,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:_,maxVaryings:x,maxFragmentUniforms:y,vertexTextures:M,maxSamples:b}}function Qb(n){let e=this,t=null,i=0,r=!1,s=!1,o=new Ui,a=new at,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||i!==0||r;return r=d,i=u.length,p},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,p){let v=u.clippingPlanes,g=u.clipIntersection,m=u.clipShadows,f=n.get(u);if(!r||v===null||v.length===0||s&&!m)s?h(null):l();else{let _=s?0:i,x=_*4,y=f.clippingState||null;c.value=y,y=h(v,d,x,p);for(let M=0;M!==x;++M)y[M]=t[M];f.clippingState=y,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,d,p,v){let g=u!==null?u.length:0,m=null;if(g!==0){if(m=c.value,v!==!0||m===null){let f=p+g*4,_=d.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<f)&&(m=new Float32Array(f));for(let x=0,y=p;x!==g;++x,y+=4)o.copy(u[x]).applyMatrix4(_,a),o.normal.toArray(m,y),m[y+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,m}}function e3(n){let e=new WeakMap;function t(o,a){return a===kh?o.mapping=to:a===Oh&&(o.mapping=no),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===kh||a===Oh)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new ch(c.height);return l.fromEquirectangularTexture(n,o),e.set(o,l),o.addEventListener("dispose",r),t(l.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}var ca=4,$m=[.125,.215,.35,.446,.526,.582],co=20,Jd=new js,Km=new Fe,jd=null,Qd=0,ep=0,tp=!1,ao=(1+Math.sqrt(5))/2,aa=1/ao,Jm=[new H(-ao,aa,0),new H(ao,aa,0),new H(-aa,0,ao),new H(aa,0,ao),new H(0,ao,-aa),new H(0,ao,aa),new H(-1,1,-1),new H(1,1,-1),new H(-1,1,1),new H(1,1,1)],t3=new H,ha=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100,s={}){let{size:o=256,position:a=t3}=s;jd=this._renderer.getRenderTarget(),Qd=this._renderer.getActiveCubeFace(),ep=this._renderer.getActiveMipmapLevel(),tp=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,r,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=e1(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Qm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(jd,Qd,ep),this._renderer.xr.enabled=tp,e.scissorTest=!1,wu(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===to||e.mapping===no?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),jd=this._renderer.getRenderTarget(),Qd=this._renderer.getActiveCubeFace(),ep=this._renderer.getActiveMipmapLevel(),tp=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Tt,minFilter:Tt,generateMipmaps:!1,type:lr,format:Xn,colorSpace:qs,depthBuffer:!1},r=jm(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=jm(e,t,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=n3(s)),this._blurMaterial=i3(s,e,t)}return r}_compileMaterial(e){let t=new ze(this._lodPlanes[0],e);this._renderer.compile(t,Jd)}_sceneToCubeUV(e,t,i,r,s){let c=new tn(90,1,t,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,p=u.toneMapping;u.getClearColor(Km),u.toneMapping=Nr,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(r),u.clearDepth(),u.setRenderTarget(null));let g=new Cn({name:"PMREM.Background",side:gn,depthWrite:!1,depthTest:!1}),m=new ze(new Nt,g),f=!1,_=e.background;_?_.isColor&&(g.color.copy(_),e.background=null,f=!0):(g.color.copy(Km),f=!0);for(let x=0;x<6;x++){let y=x%3;y===0?(c.up.set(0,l[x],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+h[x],s.y,s.z)):y===1?(c.up.set(0,0,l[x]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+h[x],s.z)):(c.up.set(0,l[x],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+h[x]));let M=this._cubeSize;wu(r,y*M,x>2?M:0,M,M),u.setRenderTarget(r),f&&u.render(m,c),u.render(e,c)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=p,u.autoClear=d,e.background=_}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===to||e.mapping===no;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=e1()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Qm());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new ze(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let c=this._cubeSize;wu(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(o,Jd)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Jm[(r-s-1)%Jm.length];this._blur(e,s-1,s,o,a)}t.autoClear=i}_blur(e,t,i,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,r,"latitudinal",s),this._halfBlur(o,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new ze(this._lodPlanes[r],l),d=l.uniforms,p=this._sizeLods[i]-1,v=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*co-1),g=s/v,m=isFinite(s)?1+Math.floor(h*g):co;m>co&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${co}`);let f=[],_=0;for(let w=0;w<co;++w){let T=w/g,S=Math.exp(-T*T/2);f.push(S),w===0?_+=S:w<m&&(_+=2*S)}for(let w=0;w<f.length;w++)f[w]=f[w]/_;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=f,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:x}=this;d.dTheta.value=v,d.mipInt.value=x-i;let y=this._sizeLods[r],M=3*y*(r>x-ca?r-x+ca:0),b=4*(this._cubeSize-y);wu(t,M,b,3*y,2*y),c.setRenderTarget(t),c.render(u,Jd)}};function n3(n){let e=[],t=[],i=[],r=n,s=n-ca+1+$m.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);t.push(a);let c=1/a;o>n-ca?c=$m[o-n+ca-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,v=6,g=3,m=2,f=1,_=new Float32Array(g*v*p),x=new Float32Array(m*v*p),y=new Float32Array(f*v*p);for(let b=0;b<p;b++){let w=b%3*2/3-1,T=b>2?0:-1,S=[w,T,0,w+2/3,T,0,w+2/3,T+1,0,w,T,0,w+2/3,T+1,0,w,T+1,0];_.set(S,g*v*b),x.set(d,m*v*b);let E=[b,b,b,b,b,b];y.set(E,f*v*b)}let M=new Ze;M.setAttribute("position",new et(_,g)),M.setAttribute("uv",new et(x,m)),M.setAttribute("faceIndex",new et(y,f)),e.push(M),r>ca&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function jm(n,e,t){let i=new sn(n,e,t);return i.texture.mapping=Hc,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function wu(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function i3(n,e,t){let i=new Float32Array(co),r=new H(0,1,0);return new xt({name:"SphericalGaussianBlur",defines:{n:co,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:up(),fragmentShader:`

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
		`,blending:Ei,depthTest:!1,depthWrite:!1})}function Qm(){return new xt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:up(),fragmentShader:`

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
		`,blending:Ei,depthTest:!1,depthWrite:!1})}function e1(){return new xt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:up(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ei,depthTest:!1,depthWrite:!1})}function up(){return`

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
	`}function r3(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===kh||c===Oh,h=c===to||c===no;if(l||h){let u=e.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new ha(n)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let p=a.image;return l&&p&&p.height>0||h&&p&&r(p)?(t===null&&(t=new ha(n)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function r(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function s(a){let c=a.target;c.removeEventListener("dispose",s);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function s3(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&Xo("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function o3(n,e,t,i){let r={},s=new WeakMap;function o(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let v in d.attributes)e.remove(d.attributes[v]);d.removeEventListener("dispose",o),delete r[d.id];let p=s.get(d);p&&(e.remove(p),s.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return r[d.id]===!0||(d.addEventListener("dispose",o),r[d.id]=!0,t.memory.geometries++),d}function c(u){let d=u.attributes;for(let p in d)e.update(d[p],n.ARRAY_BUFFER)}function l(u){let d=[],p=u.index,v=u.attributes.position,g=0;if(p!==null){let _=p.array;g=p.version;for(let x=0,y=_.length;x<y;x+=3){let M=_[x+0],b=_[x+1],w=_[x+2];d.push(M,b,b,w,w,M)}}else if(v!==void 0){let _=v.array;g=v.version;for(let x=0,y=_.length/3-1;x<y;x+=3){let M=x+0,b=x+1,w=x+2;d.push(M,b,b,w,w,M)}}else return;let m=new(Xd(d)?Mc:bc)(d,1);m.version=g;let f=s.get(u);f&&e.remove(f),s.set(u,m)}function h(u){let d=s.get(u);if(d){let p=u.index;p!==null&&d.version<p.version&&l(u)}else l(u);return s.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function a3(n,e,t){let i;function r(d){i=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function c(d,p){n.drawElements(i,p,s,d*o),t.update(p,i,1)}function l(d,p,v){v!==0&&(n.drawElementsInstanced(i,p,s,d*o,v),t.update(p,i,v))}function h(d,p,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,s,d,0,v);let m=0;for(let f=0;f<v;f++)m+=p[f];t.update(m,i,1)}function u(d,p,v,g){if(v===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<d.length;f++)l(d[f]/o,p[f],g[f]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,s,d,0,g,0,v);let f=0;for(let _=0;_<v;_++)f+=p[_]*g[_];t.update(f,i,1)}}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function c3(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function l3(n,e,t){let i=new WeakMap,r=new Ye;function s(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(a);if(d===void 0||d.count!==u){let S=function(){w.dispose(),i.delete(a),a.removeEventListener("dispose",S)};d!==void 0&&d.texture.dispose();let p=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],f=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],x=0;p===!0&&(x=1),v===!0&&(x=2),g===!0&&(x=3);let y=a.attributes.position.count*x,M=1;y>e.maxTextureSize&&(M=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let b=new Float32Array(y*M*4*u),w=new gc(b,y,M,u);w.type=ti,w.needsUpdate=!0;let T=x*4;for(let E=0;E<u;E++){let A=m[E],R=f[E],P=_[E],C=y*M*4*E;for(let D=0;D<A.count;D++){let U=D*T;p===!0&&(r.fromBufferAttribute(A,D),b[C+U+0]=r.x,b[C+U+1]=r.y,b[C+U+2]=r.z,b[C+U+3]=0),v===!0&&(r.fromBufferAttribute(R,D),b[C+U+4]=r.x,b[C+U+5]=r.y,b[C+U+6]=r.z,b[C+U+7]=0),g===!0&&(r.fromBufferAttribute(P,D),b[C+U+8]=r.x,b[C+U+9]=r.y,b[C+U+10]=r.z,b[C+U+11]=P.itemSize===4?r.w:1)}}d={count:u,texture:w,size:new Ae(y,M)},i.set(a,d),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let p=0;for(let g=0;g<l.length;g++)p+=l[g];let v=a.morphTargetsRelative?1:1-p;c.getUniforms().setValue(n,"morphTargetBaseInfluence",v),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:s}}function h3(n,e,t,i){let r=new WeakMap;function s(c){let l=i.render.frame,h=c.geometry,u=e.get(c,h);if(r.get(u)!==l&&(e.update(u),r.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==l&&(d.update(),r.set(d,l))}return u}function o(){r=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:o}}var y1=new qn,t1=new Ac(1,1),_1=new gc,b1=new vc,M1=new Ec,n1=[],i1=[],r1=new Float32Array(16),s1=new Float32Array(9),o1=new Float32Array(4);function ua(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=n1[r];if(s===void 0&&(s=new Float32Array(r),n1[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function vn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function xn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Au(n,e){let t=i1[e];t===void 0&&(t=new Int32Array(e),i1[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function u3(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function f3(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vn(t,e))return;n.uniform2fv(this.addr,e),xn(t,e)}}function d3(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(vn(t,e))return;n.uniform3fv(this.addr,e),xn(t,e)}}function p3(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vn(t,e))return;n.uniform4fv(this.addr,e),xn(t,e)}}function m3(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(vn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),xn(t,e)}else{if(vn(t,i))return;o1.set(i),n.uniformMatrix2fv(this.addr,!1,o1),xn(t,i)}}function g3(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(vn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),xn(t,e)}else{if(vn(t,i))return;s1.set(i),n.uniformMatrix3fv(this.addr,!1,s1),xn(t,i)}}function v3(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(vn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),xn(t,e)}else{if(vn(t,i))return;r1.set(i),n.uniformMatrix4fv(this.addr,!1,r1),xn(t,i)}}function x3(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function y3(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vn(t,e))return;n.uniform2iv(this.addr,e),xn(t,e)}}function _3(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(vn(t,e))return;n.uniform3iv(this.addr,e),xn(t,e)}}function b3(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vn(t,e))return;n.uniform4iv(this.addr,e),xn(t,e)}}function M3(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function E3(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vn(t,e))return;n.uniform2uiv(this.addr,e),xn(t,e)}}function w3(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(vn(t,e))return;n.uniform3uiv(this.addr,e),xn(t,e)}}function S3(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vn(t,e))return;n.uniform4uiv(this.addr,e),xn(t,e)}}function T3(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(t1.compareFunction=Vd,s=t1):s=y1,t.setTexture2D(e||s,r)}function A3(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||b1,r)}function R3(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||M1,r)}function C3(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||_1,r)}function I3(n){switch(n){case 5126:return u3;case 35664:return f3;case 35665:return d3;case 35666:return p3;case 35674:return m3;case 35675:return g3;case 35676:return v3;case 5124:case 35670:return x3;case 35667:case 35671:return y3;case 35668:case 35672:return _3;case 35669:case 35673:return b3;case 5125:return M3;case 36294:return E3;case 36295:return w3;case 36296:return S3;case 35678:case 36198:case 36298:case 36306:case 35682:return T3;case 35679:case 36299:case 36307:return A3;case 35680:case 36300:case 36308:case 36293:return R3;case 36289:case 36303:case 36311:case 36292:return C3}}function P3(n,e){n.uniform1fv(this.addr,e)}function L3(n,e){let t=ua(e,this.size,2);n.uniform2fv(this.addr,t)}function D3(n,e){let t=ua(e,this.size,3);n.uniform3fv(this.addr,t)}function F3(n,e){let t=ua(e,this.size,4);n.uniform4fv(this.addr,t)}function U3(n,e){let t=ua(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function N3(n,e){let t=ua(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function B3(n,e){let t=ua(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function k3(n,e){n.uniform1iv(this.addr,e)}function O3(n,e){n.uniform2iv(this.addr,e)}function H3(n,e){n.uniform3iv(this.addr,e)}function z3(n,e){n.uniform4iv(this.addr,e)}function V3(n,e){n.uniform1uiv(this.addr,e)}function G3(n,e){n.uniform2uiv(this.addr,e)}function W3(n,e){n.uniform3uiv(this.addr,e)}function X3(n,e){n.uniform4uiv(this.addr,e)}function q3(n,e,t){let i=this.cache,r=e.length,s=Au(t,r);vn(i,s)||(n.uniform1iv(this.addr,s),xn(i,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||y1,s[o])}function Y3(n,e,t){let i=this.cache,r=e.length,s=Au(t,r);vn(i,s)||(n.uniform1iv(this.addr,s),xn(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||b1,s[o])}function Z3(n,e,t){let i=this.cache,r=e.length,s=Au(t,r);vn(i,s)||(n.uniform1iv(this.addr,s),xn(i,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||M1,s[o])}function $3(n,e,t){let i=this.cache,r=e.length,s=Au(t,r);vn(i,s)||(n.uniform1iv(this.addr,s),xn(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||_1,s[o])}function K3(n){switch(n){case 5126:return P3;case 35664:return L3;case 35665:return D3;case 35666:return F3;case 35674:return U3;case 35675:return N3;case 35676:return B3;case 5124:case 35670:return k3;case 35667:case 35671:return O3;case 35668:case 35672:return H3;case 35669:case 35673:return z3;case 5125:return V3;case 36294:return G3;case 36295:return W3;case 36296:return X3;case 35678:case 36198:case 36298:case 36306:case 35682:return q3;case 35679:case 36299:case 36307:return Y3;case 35680:case 36300:case 36308:case 36293:return Z3;case 36289:case 36303:case 36311:case 36292:return $3}}var ip=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=I3(t.type)}},rp=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=K3(t.type)}},sp=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],i)}}},np=/(\w+)(\])?(\[|\.)?/g;function a1(n,e){n.seq.push(e),n.map[e.id]=e}function J3(n,e,t){let i=n.name,r=i.length;for(np.lastIndex=0;;){let s=np.exec(i),o=np.lastIndex,a=s[1],c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){a1(t,l===void 0?new ip(a,n,e):new rp(a,n,e));break}else{let u=t.map[a];u===void 0&&(u=new sp(a),a1(t,u)),t=u}}}var la=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);J3(s,o,this)}}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&i.push(o)}return i}};function c1(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var j3=37297,Q3=0;function eM(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var l1=new at;function tM(n){vt._getMatrix(l1,vt.workingColorSpace,n);let e=`mat3( ${l1.elements.map(t=>t.toFixed(4))} )`;switch(vt.getTransfer(n)){case dc:return[e,"LinearTransferOETF"];case wt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function h1(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+eM(n.getShaderSource(e),a)}else return s}function nM(n,e){let t=tM(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function iM(n,e){let t;switch(e){case wm:t="Linear";break;case Sm:t="Reinhard";break;case Tm:t="Cineon";break;case Am:t="ACESFilmic";break;case Bh:t="AgX";break;case Cm:t="Neutral";break;case Rm:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Su=new H;function rM(){vt.getLuminanceCoefficients(Su);let n=Su.x.toFixed(4),e=Su.y.toFixed(4),t=Su.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function sM(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Yc).join(`
`)}function oM(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function aM(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),o=s.name,a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Yc(n){return n!==""}function u1(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function f1(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var cM=/^[ \t]*#include +<([\w\d./]+)>/gm;function op(n){return n.replace(cM,hM)}var lM=new Map;function hM(n,e){let t=ot[e];if(t===void 0){let i=lM.get(e);if(i!==void 0)t=ot[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return op(t)}var uM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function d1(n){return n.replace(uM,fM)}function fM(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function p1(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function dM(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Ld?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Ah?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===cr&&(e="SHADOWMAP_TYPE_VSM"),e}function pM(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case to:case no:e="ENVMAP_TYPE_CUBE";break;case Hc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function mM(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case no:e="ENVMAP_MODE_REFRACTION";break}return e}function gM(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Nh:e="ENVMAP_BLENDING_MULTIPLY";break;case Mm:e="ENVMAP_BLENDING_MIX";break;case Em:e="ENVMAP_BLENDING_ADD";break}return e}function vM(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function xM(n,e,t,i){let r=n.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,c=dM(t),l=pM(t),h=mM(t),u=gM(t),d=vM(t),p=sM(t),v=oM(s),g=r.createProgram(),m,f,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(Yc).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(Yc).join(`
`),f.length>0&&(f+=`
`)):(m=[p1(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Yc).join(`
`),f=[p1(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Nr?"#define TONE_MAPPING":"",t.toneMapping!==Nr?ot.tonemapping_pars_fragment:"",t.toneMapping!==Nr?iM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ot.colorspace_pars_fragment,nM("linearToOutputTexel",t.outputColorSpace),rM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Yc).join(`
`)),o=op(o),o=u1(o,t),o=f1(o,t),a=op(a),a=u1(a,t),a=f1(a,t),o=d1(o),a=d1(a),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",t.glslVersion===Gd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Gd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let x=_+m+o,y=_+f+a,M=c1(r,r.VERTEX_SHADER,x),b=c1(r,r.FRAGMENT_SHADER,y);r.attachShader(g,M),r.attachShader(g,b),t.index0AttributeName!==void 0?r.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(g,0,"position"),r.linkProgram(g);function w(A){if(n.debug.checkShaderErrors){let R=r.getProgramInfoLog(g)||"",P=r.getShaderInfoLog(M)||"",C=r.getShaderInfoLog(b)||"",D=R.trim(),U=P.trim(),k=C.trim(),F=!0,W=!0;if(r.getProgramParameter(g,r.LINK_STATUS)===!1)if(F=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,g,M,b);else{let N=h1(r,M,"vertex"),z=h1(r,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(g,r.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+D+`
`+N+`
`+z)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(U===""||k==="")&&(W=!1);W&&(A.diagnostics={runnable:F,programLog:D,vertexShader:{log:U,prefix:m},fragmentShader:{log:k,prefix:f}})}r.deleteShader(M),r.deleteShader(b),T=new la(r,g),S=aM(r,g)}let T;this.getUniforms=function(){return T===void 0&&w(this),T};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let E=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=r.getProgramParameter(g,j3)),E},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Q3++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=b,this}var yM=0,ap=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new cp(e),t.set(e,i)),i}},cp=class{constructor(e){this.id=yM++,this.code=e,this.usedTimes=0}};function _M(n,e,t,i,r,s,o){let a=new _c,c=new ap,l=new Set,h=[],u=r.logarithmicDepthBuffer,d=r.vertexTextures,p=r.precision,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(S){return l.add(S),S===0?"uv":`uv${S}`}function m(S,E,A,R,P){let C=R.fog,D=P.geometry,U=S.isMeshStandardMaterial?R.environment:null,k=(S.isMeshStandardMaterial?t:e).get(S.envMap||U),F=k&&k.mapping===Hc?k.image.height:null,W=v[S.type];S.precision!==null&&(p=r.getMaxPrecision(S.precision),p!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",p,"instead."));let N=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,z=N!==void 0?N.length:0,te=0;D.morphAttributes.position!==void 0&&(te=1),D.morphAttributes.normal!==void 0&&(te=2),D.morphAttributes.color!==void 0&&(te=3);let Y,O,ne,$;if(W){let qe=ur[W];Y=qe.vertexShader,O=qe.fragmentShader}else Y=S.vertexShader,O=S.fragmentShader,c.update(S),ne=c.getVertexShaderID(S),$=c.getFragmentShaderID(S);let K=n.getRenderTarget(),ue=n.state.buffers.depth.getReversed(),ge=P.isInstancedMesh===!0,ve=P.isBatchedMesh===!0,Re=!!S.map,Le=!!S.matcap,B=!!k,j=!!S.aoMap,q=!!S.lightMap,Q=!!S.bumpMap,Z=!!S.normalMap,ie=!!S.displacementMap,re=!!S.emissiveMap,se=!!S.metalnessMap,le=!!S.roughnessMap,_e=S.anisotropy>0,L=S.clearcoat>0,I=S.dispersion>0,X=S.iridescence>0,ee=S.sheen>0,oe=S.transmission>0,J=_e&&!!S.anisotropyMap,de=L&&!!S.clearcoatMap,ce=L&&!!S.clearcoatNormalMap,be=L&&!!S.clearcoatRoughnessMap,ye=X&&!!S.iridescenceMap,he=X&&!!S.iridescenceThicknessMap,Ce=ee&&!!S.sheenColorMap,Ne=ee&&!!S.sheenRoughnessMap,Be=!!S.specularMap,De=!!S.specularColorMap,Me=!!S.specularIntensityMap,G=oe&&!!S.transmissionMap,ae=oe&&!!S.thicknessMap,fe=!!S.gradientMap,Ee=!!S.alphaMap,Se=S.alphaTest>0,xe=!!S.alphaHash,Ie=!!S.extensions,Ve=Nr;S.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(Ve=n.toneMapping);let st={shaderID:W,shaderType:S.type,shaderName:S.name,vertexShader:Y,fragmentShader:O,defines:S.defines,customVertexShaderID:ne,customFragmentShaderID:$,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:p,batching:ve,batchingColor:ve&&P._colorsTexture!==null,instancing:ge,instancingColor:ge&&P.instanceColor!==null,instancingMorph:ge&&P.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:K===null?n.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:qs,alphaToCoverage:!!S.alphaToCoverage,map:Re,matcap:Le,envMap:B,envMapMode:B&&k.mapping,envMapCubeUVHeight:F,aoMap:j,lightMap:q,bumpMap:Q,normalMap:Z,displacementMap:d&&ie,emissiveMap:re,normalMapObjectSpace:Z&&S.normalMapType===Dm,normalMapTangentSpace:Z&&S.normalMapType===bu,metalnessMap:se,roughnessMap:le,anisotropy:_e,anisotropyMap:J,clearcoat:L,clearcoatMap:de,clearcoatNormalMap:ce,clearcoatRoughnessMap:be,dispersion:I,iridescence:X,iridescenceMap:ye,iridescenceThicknessMap:he,sheen:ee,sheenColorMap:Ce,sheenRoughnessMap:Ne,specularMap:Be,specularColorMap:De,specularIntensityMap:Me,transmission:oe,transmissionMap:G,thicknessMap:ae,gradientMap:fe,opaque:S.transparent===!1&&S.blending===Pr&&S.alphaToCoverage===!1,alphaMap:Ee,alphaTest:Se,alphaHash:xe,combine:S.combine,mapUv:Re&&g(S.map.channel),aoMapUv:j&&g(S.aoMap.channel),lightMapUv:q&&g(S.lightMap.channel),bumpMapUv:Q&&g(S.bumpMap.channel),normalMapUv:Z&&g(S.normalMap.channel),displacementMapUv:ie&&g(S.displacementMap.channel),emissiveMapUv:re&&g(S.emissiveMap.channel),metalnessMapUv:se&&g(S.metalnessMap.channel),roughnessMapUv:le&&g(S.roughnessMap.channel),anisotropyMapUv:J&&g(S.anisotropyMap.channel),clearcoatMapUv:de&&g(S.clearcoatMap.channel),clearcoatNormalMapUv:ce&&g(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:be&&g(S.clearcoatRoughnessMap.channel),iridescenceMapUv:ye&&g(S.iridescenceMap.channel),iridescenceThicknessMapUv:he&&g(S.iridescenceThicknessMap.channel),sheenColorMapUv:Ce&&g(S.sheenColorMap.channel),sheenRoughnessMapUv:Ne&&g(S.sheenRoughnessMap.channel),specularMapUv:Be&&g(S.specularMap.channel),specularColorMapUv:De&&g(S.specularColorMap.channel),specularIntensityMapUv:Me&&g(S.specularIntensityMap.channel),transmissionMapUv:G&&g(S.transmissionMap.channel),thicknessMapUv:ae&&g(S.thicknessMap.channel),alphaMapUv:Ee&&g(S.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(Z||_e),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!D.attributes.uv&&(Re||Ee),fog:!!C,useFog:S.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ue,skinning:P.isSkinnedMesh===!0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:z,morphTextureStride:te,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&A.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ve,decodeVideoTexture:Re&&S.map.isVideoTexture===!0&&vt.getTransfer(S.map.colorSpace)===wt,decodeVideoTextureEmissive:re&&S.emissiveMap.isVideoTexture===!0&&vt.getTransfer(S.emissiveMap.colorSpace)===wt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===En,flipSided:S.side===gn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Ie&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ie&&S.extensions.multiDraw===!0||ve)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return st.vertexUv1s=l.has(1),st.vertexUv2s=l.has(2),st.vertexUv3s=l.has(3),l.clear(),st}function f(S){let E=[];if(S.shaderID?E.push(S.shaderID):(E.push(S.customVertexShaderID),E.push(S.customFragmentShaderID)),S.defines!==void 0)for(let A in S.defines)E.push(A),E.push(S.defines[A]);return S.isRawShaderMaterial===!1&&(_(E,S),x(E,S),E.push(n.outputColorSpace)),E.push(S.customProgramCacheKey),E.join()}function _(S,E){S.push(E.precision),S.push(E.outputColorSpace),S.push(E.envMapMode),S.push(E.envMapCubeUVHeight),S.push(E.mapUv),S.push(E.alphaMapUv),S.push(E.lightMapUv),S.push(E.aoMapUv),S.push(E.bumpMapUv),S.push(E.normalMapUv),S.push(E.displacementMapUv),S.push(E.emissiveMapUv),S.push(E.metalnessMapUv),S.push(E.roughnessMapUv),S.push(E.anisotropyMapUv),S.push(E.clearcoatMapUv),S.push(E.clearcoatNormalMapUv),S.push(E.clearcoatRoughnessMapUv),S.push(E.iridescenceMapUv),S.push(E.iridescenceThicknessMapUv),S.push(E.sheenColorMapUv),S.push(E.sheenRoughnessMapUv),S.push(E.specularMapUv),S.push(E.specularColorMapUv),S.push(E.specularIntensityMapUv),S.push(E.transmissionMapUv),S.push(E.thicknessMapUv),S.push(E.combine),S.push(E.fogExp2),S.push(E.sizeAttenuation),S.push(E.morphTargetsCount),S.push(E.morphAttributeCount),S.push(E.numDirLights),S.push(E.numPointLights),S.push(E.numSpotLights),S.push(E.numSpotLightMaps),S.push(E.numHemiLights),S.push(E.numRectAreaLights),S.push(E.numDirLightShadows),S.push(E.numPointLightShadows),S.push(E.numSpotLightShadows),S.push(E.numSpotLightShadowsWithMaps),S.push(E.numLightProbes),S.push(E.shadowMapType),S.push(E.toneMapping),S.push(E.numClippingPlanes),S.push(E.numClipIntersection),S.push(E.depthPacking)}function x(S,E){a.disableAll(),E.supportsVertexTextures&&a.enable(0),E.instancing&&a.enable(1),E.instancingColor&&a.enable(2),E.instancingMorph&&a.enable(3),E.matcap&&a.enable(4),E.envMap&&a.enable(5),E.normalMapObjectSpace&&a.enable(6),E.normalMapTangentSpace&&a.enable(7),E.clearcoat&&a.enable(8),E.iridescence&&a.enable(9),E.alphaTest&&a.enable(10),E.vertexColors&&a.enable(11),E.vertexAlphas&&a.enable(12),E.vertexUv1s&&a.enable(13),E.vertexUv2s&&a.enable(14),E.vertexUv3s&&a.enable(15),E.vertexTangents&&a.enable(16),E.anisotropy&&a.enable(17),E.alphaHash&&a.enable(18),E.batching&&a.enable(19),E.dispersion&&a.enable(20),E.batchingColor&&a.enable(21),E.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),S.push(a.mask)}function y(S){let E=v[S.type],A;if(E){let R=ur[E];A=Mu.clone(R.uniforms)}else A=S.uniforms;return A}function M(S,E){let A;for(let R=0,P=h.length;R<P;R++){let C=h[R];if(C.cacheKey===E){A=C,++A.usedTimes;break}}return A===void 0&&(A=new xM(n,E,S,s),h.push(A)),A}function b(S){if(--S.usedTimes===0){let E=h.indexOf(S);h[E]=h[h.length-1],h.pop(),S.destroy()}}function w(S){c.remove(S)}function T(){c.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:y,acquireProgram:M,releaseProgram:b,releaseShaderCache:w,programs:h,dispose:T}}function bM(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,c){n.get(o)[a]=c}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function MM(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function m1(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function g1(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(u,d,p,v,g,m){let f=n[e];return f===void 0?(f={id:u.id,object:u,geometry:d,material:p,groupOrder:v,renderOrder:u.renderOrder,z:g,group:m},n[e]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=p,f.groupOrder=v,f.renderOrder=u.renderOrder,f.z=g,f.group=m),e++,f}function a(u,d,p,v,g,m){let f=o(u,d,p,v,g,m);p.transmission>0?i.push(f):p.transparent===!0?r.push(f):t.push(f)}function c(u,d,p,v,g,m){let f=o(u,d,p,v,g,m);p.transmission>0?i.unshift(f):p.transparent===!0?r.unshift(f):t.unshift(f)}function l(u,d){t.length>1&&t.sort(u||MM),i.length>1&&i.sort(d||m1),r.length>1&&r.sort(d||m1)}function h(){for(let u=e,d=n.length;u<d;u++){let p=n[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:a,unshift:c,finish:h,sort:l}}function EM(){let n=new WeakMap;function e(i,r){let s=n.get(i),o;return s===void 0?(o=new g1,n.set(i,[o])):r>=s.length?(o=new g1,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function wM(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new H,color:new Fe};break;case"SpotLight":t={position:new H,direction:new H,color:new Fe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new H,color:new Fe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new H,skyColor:new Fe,groundColor:new Fe};break;case"RectAreaLight":t={color:new Fe,position:new H,halfWidth:new H,halfHeight:new H};break}return n[e.id]=t,t}}}function SM(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var TM=0;function AM(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function RM(n){let e=new wM,t=SM(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new H);let r=new H,s=new ke,o=new ke;function a(l){let h=0,u=0,d=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let p=0,v=0,g=0,m=0,f=0,_=0,x=0,y=0,M=0,b=0,w=0;l.sort(AM);for(let S=0,E=l.length;S<E;S++){let A=l[S],R=A.color,P=A.intensity,C=A.distance,D=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)h+=R.r*P,u+=R.g*P,d+=R.b*P;else if(A.isLightProbe){for(let U=0;U<9;U++)i.probe[U].addScaledVector(A.sh.coefficients[U],P);w++}else if(A.isDirectionalLight){let U=e.get(A);if(U.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let k=A.shadow,F=t.get(A);F.shadowIntensity=k.intensity,F.shadowBias=k.bias,F.shadowNormalBias=k.normalBias,F.shadowRadius=k.radius,F.shadowMapSize=k.mapSize,i.directionalShadow[p]=F,i.directionalShadowMap[p]=D,i.directionalShadowMatrix[p]=A.shadow.matrix,_++}i.directional[p]=U,p++}else if(A.isSpotLight){let U=e.get(A);U.position.setFromMatrixPosition(A.matrixWorld),U.color.copy(R).multiplyScalar(P),U.distance=C,U.coneCos=Math.cos(A.angle),U.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),U.decay=A.decay,i.spot[g]=U;let k=A.shadow;if(A.map&&(i.spotLightMap[M]=A.map,M++,k.updateMatrices(A),A.castShadow&&b++),i.spotLightMatrix[g]=k.matrix,A.castShadow){let F=t.get(A);F.shadowIntensity=k.intensity,F.shadowBias=k.bias,F.shadowNormalBias=k.normalBias,F.shadowRadius=k.radius,F.shadowMapSize=k.mapSize,i.spotShadow[g]=F,i.spotShadowMap[g]=D,y++}g++}else if(A.isRectAreaLight){let U=e.get(A);U.color.copy(R).multiplyScalar(P),U.halfWidth.set(A.width*.5,0,0),U.halfHeight.set(0,A.height*.5,0),i.rectArea[m]=U,m++}else if(A.isPointLight){let U=e.get(A);if(U.color.copy(A.color).multiplyScalar(A.intensity),U.distance=A.distance,U.decay=A.decay,A.castShadow){let k=A.shadow,F=t.get(A);F.shadowIntensity=k.intensity,F.shadowBias=k.bias,F.shadowNormalBias=k.normalBias,F.shadowRadius=k.radius,F.shadowMapSize=k.mapSize,F.shadowCameraNear=k.camera.near,F.shadowCameraFar=k.camera.far,i.pointShadow[v]=F,i.pointShadowMap[v]=D,i.pointShadowMatrix[v]=A.shadow.matrix,x++}i.point[v]=U,v++}else if(A.isHemisphereLight){let U=e.get(A);U.skyColor.copy(A.color).multiplyScalar(P),U.groundColor.copy(A.groundColor).multiplyScalar(P),i.hemi[f]=U,f++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Oe.LTC_FLOAT_1,i.rectAreaLTC2=Oe.LTC_FLOAT_2):(i.rectAreaLTC1=Oe.LTC_HALF_1,i.rectAreaLTC2=Oe.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let T=i.hash;(T.directionalLength!==p||T.pointLength!==v||T.spotLength!==g||T.rectAreaLength!==m||T.hemiLength!==f||T.numDirectionalShadows!==_||T.numPointShadows!==x||T.numSpotShadows!==y||T.numSpotMaps!==M||T.numLightProbes!==w)&&(i.directional.length=p,i.spot.length=g,i.rectArea.length=m,i.point.length=v,i.hemi.length=f,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=x,i.pointShadowMap.length=x,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=x,i.spotLightMatrix.length=y+M-b,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=b,i.numLightProbes=w,T.directionalLength=p,T.pointLength=v,T.spotLength=g,T.rectAreaLength=m,T.hemiLength=f,T.numDirectionalShadows=_,T.numPointShadows=x,T.numSpotShadows=y,T.numSpotMaps=M,T.numLightProbes=w,i.version=TM++)}function c(l,h){let u=0,d=0,p=0,v=0,g=0,m=h.matrixWorldInverse;for(let f=0,_=l.length;f<_;f++){let x=l[f];if(x.isDirectionalLight){let y=i.directional[u];y.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(m),u++}else if(x.isSpotLight){let y=i.spot[p];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(m),p++}else if(x.isRectAreaLight){let y=i.rectArea[v];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(m),o.identity(),s.copy(x.matrixWorld),s.premultiply(m),o.extractRotation(s),y.halfWidth.set(x.width*.5,0,0),y.halfHeight.set(0,x.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),v++}else if(x.isPointLight){let y=i.point[d];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(m),d++}else if(x.isHemisphereLight){let y=i.hemi[g];y.direction.setFromMatrixPosition(x.matrixWorld),y.direction.transformDirection(m),g++}}}return{setup:a,setupView:c,state:i}}function v1(n){let e=new RM(n),t=[],i=[];function r(h){l.camera=h,t.length=0,i.length=0}function s(h){t.push(h)}function o(h){i.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function CM(n){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new v1(n),e.set(r,[a])):s>=o.length?(a=new v1(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var IM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,PM=`uniform sampler2D shadow_pass;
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
}`;function LM(n,e,t){let i=new or,r=new Ae,s=new Ae,o=new Ye,a=new us({depthPacking:oa}),c=new mh,l={},h=t.maxTextureSize,u={[Ir]:gn,[gn]:Ir,[En]:En},d=new xt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ae},radius:{value:4}},vertexShader:IM,fragmentShader:PM}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let v=new Ze;v.setAttribute("position",new et(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new ze(v,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ld;let f=this.type;this.render=function(b,w,T){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;let S=n.getRenderTarget(),E=n.getActiveCubeFace(),A=n.getActiveMipmapLevel(),R=n.state;R.setBlending(Ei),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let P=f!==cr&&this.type===cr,C=f===cr&&this.type!==cr;for(let D=0,U=b.length;D<U;D++){let k=b[D],F=k.shadow;if(F===void 0){console.warn("THREE.WebGLShadowMap:",k,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;r.copy(F.mapSize);let W=F.getFrameExtents();if(r.multiply(W),s.copy(F.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/W.x),r.x=s.x*W.x,F.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/W.y),r.y=s.y*W.y,F.mapSize.y=s.y)),F.map===null||P===!0||C===!0){let z=this.type!==cr?{minFilter:Rn,magFilter:Rn}:{};F.map!==null&&F.map.dispose(),F.map=new sn(r.x,r.y,z),F.map.texture.name=k.name+".shadowMap",F.camera.updateProjectionMatrix()}n.setRenderTarget(F.map),n.clear();let N=F.getViewportCount();for(let z=0;z<N;z++){let te=F.getViewport(z);o.set(s.x*te.x,s.y*te.y,s.x*te.z,s.y*te.w),R.viewport(o),F.updateMatrices(k,z),i=F.getFrustum(),y(w,T,F.camera,k,this.type)}F.isPointLightShadow!==!0&&this.type===cr&&_(F,T),F.needsUpdate=!1}f=this.type,m.needsUpdate=!1,n.setRenderTarget(S,E,A)};function _(b,w){let T=e.update(g);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,p.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new sn(r.x,r.y)),d.uniforms.shadow_pass.value=b.map.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,n.setRenderTarget(b.mapPass),n.clear(),n.renderBufferDirect(w,null,T,d,g,null),p.uniforms.shadow_pass.value=b.mapPass.texture,p.uniforms.resolution.value=b.mapSize,p.uniforms.radius.value=b.radius,n.setRenderTarget(b.map),n.clear(),n.renderBufferDirect(w,null,T,p,g,null)}function x(b,w,T,S){let E=null,A=T.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(A!==void 0)E=A;else if(E=T.isPointLight===!0?c:a,n.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){let R=E.uuid,P=w.uuid,C=l[R];C===void 0&&(C={},l[R]=C);let D=C[P];D===void 0&&(D=E.clone(),C[P]=D,w.addEventListener("dispose",M)),E=D}if(E.visible=w.visible,E.wireframe=w.wireframe,S===cr?E.side=w.shadowSide!==null?w.shadowSide:w.side:E.side=w.shadowSide!==null?w.shadowSide:u[w.side],E.alphaMap=w.alphaMap,E.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,E.map=w.map,E.clipShadows=w.clipShadows,E.clippingPlanes=w.clippingPlanes,E.clipIntersection=w.clipIntersection,E.displacementMap=w.displacementMap,E.displacementScale=w.displacementScale,E.displacementBias=w.displacementBias,E.wireframeLinewidth=w.wireframeLinewidth,E.linewidth=w.linewidth,T.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let R=n.properties.get(E);R.light=T}return E}function y(b,w,T,S,E){if(b.visible===!1)return;if(b.layers.test(w.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&E===cr)&&(!b.frustumCulled||i.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,b.matrixWorld);let P=e.update(b),C=b.material;if(Array.isArray(C)){let D=P.groups;for(let U=0,k=D.length;U<k;U++){let F=D[U],W=C[F.materialIndex];if(W&&W.visible){let N=x(b,W,S,E);b.onBeforeShadow(n,b,w,T,P,N,F),n.renderBufferDirect(T,null,P,N,b,F),b.onAfterShadow(n,b,w,T,P,N,F)}}}else if(C.visible){let D=x(b,C,S,E);b.onBeforeShadow(n,b,w,T,P,D,null),n.renderBufferDirect(T,null,P,D,b,null),b.onAfterShadow(n,b,w,T,P,D,null)}}let R=b.children;for(let P=0,C=R.length;P<C;P++)y(R[P],w,T,S,E)}function M(b){b.target.removeEventListener("dispose",M);for(let T in l){let S=l[T],E=b.target.uuid;E in S&&(S[E].dispose(),delete S[E])}}}var DM={[Ih]:na,[Ph]:Fh,[Lh]:Uh,[Xs]:Dh,[na]:Ih,[Fh]:Ph,[Uh]:Lh,[Dh]:Xs};function FM(n,e){function t(){let G=!1,ae=new Ye,fe=null,Ee=new Ye(0,0,0,0);return{setMask:function(Se){fe!==Se&&!G&&(n.colorMask(Se,Se,Se,Se),fe=Se)},setLocked:function(Se){G=Se},setClear:function(Se,xe,Ie,Ve,st){st===!0&&(Se*=Ve,xe*=Ve,Ie*=Ve),ae.set(Se,xe,Ie,Ve),Ee.equals(ae)===!1&&(n.clearColor(Se,xe,Ie,Ve),Ee.copy(ae))},reset:function(){G=!1,fe=null,Ee.set(-1,0,0,0)}}}function i(){let G=!1,ae=!1,fe=null,Ee=null,Se=null;return{setReversed:function(xe){if(ae!==xe){let Ie=e.get("EXT_clip_control");xe?Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.ZERO_TO_ONE_EXT):Ie.clipControlEXT(Ie.LOWER_LEFT_EXT,Ie.NEGATIVE_ONE_TO_ONE_EXT),ae=xe;let Ve=Se;Se=null,this.setClear(Ve)}},getReversed:function(){return ae},setTest:function(xe){xe?K(n.DEPTH_TEST):ue(n.DEPTH_TEST)},setMask:function(xe){fe!==xe&&!G&&(n.depthMask(xe),fe=xe)},setFunc:function(xe){if(ae&&(xe=DM[xe]),Ee!==xe){switch(xe){case Ih:n.depthFunc(n.NEVER);break;case na:n.depthFunc(n.ALWAYS);break;case Ph:n.depthFunc(n.LESS);break;case Xs:n.depthFunc(n.LEQUAL);break;case Lh:n.depthFunc(n.EQUAL);break;case Dh:n.depthFunc(n.GEQUAL);break;case Fh:n.depthFunc(n.GREATER);break;case Uh:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ee=xe}},setLocked:function(xe){G=xe},setClear:function(xe){Se!==xe&&(ae&&(xe=1-xe),n.clearDepth(xe),Se=xe)},reset:function(){G=!1,fe=null,Ee=null,Se=null,ae=!1}}}function r(){let G=!1,ae=null,fe=null,Ee=null,Se=null,xe=null,Ie=null,Ve=null,st=null;return{setTest:function(qe){G||(qe?K(n.STENCIL_TEST):ue(n.STENCIL_TEST))},setMask:function(qe){ae!==qe&&!G&&(n.stencilMask(qe),ae=qe)},setFunc:function(qe,Mt,Et){(fe!==qe||Ee!==Mt||Se!==Et)&&(n.stencilFunc(qe,Mt,Et),fe=qe,Ee=Mt,Se=Et)},setOp:function(qe,Mt,Et){(xe!==qe||Ie!==Mt||Ve!==Et)&&(n.stencilOp(qe,Mt,Et),xe=qe,Ie=Mt,Ve=Et)},setLocked:function(qe){G=qe},setClear:function(qe){st!==qe&&(n.clearStencil(qe),st=qe)},reset:function(){G=!1,ae=null,fe=null,Ee=null,Se=null,xe=null,Ie=null,Ve=null,st=null}}}let s=new t,o=new i,a=new r,c=new WeakMap,l=new WeakMap,h={},u={},d=new WeakMap,p=[],v=null,g=!1,m=null,f=null,_=null,x=null,y=null,M=null,b=null,w=new Fe(0,0,0),T=0,S=!1,E=null,A=null,R=null,P=null,C=null,D=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,k=0,F=n.getParameter(n.VERSION);F.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(F)[1]),U=k>=1):F.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),U=k>=2);let W=null,N={},z=n.getParameter(n.SCISSOR_BOX),te=n.getParameter(n.VIEWPORT),Y=new Ye().fromArray(z),O=new Ye().fromArray(te);function ne(G,ae,fe,Ee){let Se=new Uint8Array(4),xe=n.createTexture();n.bindTexture(G,xe),n.texParameteri(G,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(G,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ie=0;Ie<fe;Ie++)G===n.TEXTURE_3D||G===n.TEXTURE_2D_ARRAY?n.texImage3D(ae,0,n.RGBA,1,1,Ee,0,n.RGBA,n.UNSIGNED_BYTE,Se):n.texImage2D(ae+Ie,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Se);return xe}let $={};$[n.TEXTURE_2D]=ne(n.TEXTURE_2D,n.TEXTURE_2D,1),$[n.TEXTURE_CUBE_MAP]=ne(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),$[n.TEXTURE_2D_ARRAY]=ne(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),$[n.TEXTURE_3D]=ne(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),K(n.DEPTH_TEST),o.setFunc(Xs),Q(!1),Z(Pd),K(n.CULL_FACE),j(Ei);function K(G){h[G]!==!0&&(n.enable(G),h[G]=!0)}function ue(G){h[G]!==!1&&(n.disable(G),h[G]=!1)}function ge(G,ae){return u[G]!==ae?(n.bindFramebuffer(G,ae),u[G]=ae,G===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=ae),G===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=ae),!0):!1}function ve(G,ae){let fe=p,Ee=!1;if(G){fe=d.get(ae),fe===void 0&&(fe=[],d.set(ae,fe));let Se=G.textures;if(fe.length!==Se.length||fe[0]!==n.COLOR_ATTACHMENT0){for(let xe=0,Ie=Se.length;xe<Ie;xe++)fe[xe]=n.COLOR_ATTACHMENT0+xe;fe.length=Se.length,Ee=!0}}else fe[0]!==n.BACK&&(fe[0]=n.BACK,Ee=!0);Ee&&n.drawBuffers(fe)}function Re(G){return v!==G?(n.useProgram(G),v=G,!0):!1}let Le={[cs]:n.FUNC_ADD,[lm]:n.FUNC_SUBTRACT,[hm]:n.FUNC_REVERSE_SUBTRACT};Le[um]=n.MIN,Le[fm]=n.MAX;let B={[ta]:n.ZERO,[eo]:n.ONE,[Rh]:n.SRC_COLOR,[Vo]:n.SRC_ALPHA,[vm]:n.SRC_ALPHA_SATURATE,[Ch]:n.DST_COLOR,[pm]:n.DST_ALPHA,[dm]:n.ONE_MINUS_SRC_COLOR,[nh]:n.ONE_MINUS_SRC_ALPHA,[gm]:n.ONE_MINUS_DST_COLOR,[mm]:n.ONE_MINUS_DST_ALPHA,[xm]:n.CONSTANT_COLOR,[ym]:n.ONE_MINUS_CONSTANT_COLOR,[_m]:n.CONSTANT_ALPHA,[bm]:n.ONE_MINUS_CONSTANT_ALPHA};function j(G,ae,fe,Ee,Se,xe,Ie,Ve,st,qe){if(G===Ei){g===!0&&(ue(n.BLEND),g=!1);return}if(g===!1&&(K(n.BLEND),g=!0),G!==ps){if(G!==m||qe!==S){if((f!==cs||y!==cs)&&(n.blendEquation(n.FUNC_ADD),f=cs,y=cs),qe)switch(G){case Pr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Oc:n.blendFunc(n.ONE,n.ONE);break;case Dd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Fd:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}else switch(G){case Pr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Oc:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Dd:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Fd:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",G);break}_=null,x=null,M=null,b=null,w.set(0,0,0),T=0,m=G,S=qe}return}Se=Se||ae,xe=xe||fe,Ie=Ie||Ee,(ae!==f||Se!==y)&&(n.blendEquationSeparate(Le[ae],Le[Se]),f=ae,y=Se),(fe!==_||Ee!==x||xe!==M||Ie!==b)&&(n.blendFuncSeparate(B[fe],B[Ee],B[xe],B[Ie]),_=fe,x=Ee,M=xe,b=Ie),(Ve.equals(w)===!1||st!==T)&&(n.blendColor(Ve.r,Ve.g,Ve.b,st),w.copy(Ve),T=st),m=G,S=!1}function q(G,ae){G.side===En?ue(n.CULL_FACE):K(n.CULL_FACE);let fe=G.side===gn;ae&&(fe=!fe),Q(fe),G.blending===Pr&&G.transparent===!1?j(Ei):j(G.blending,G.blendEquation,G.blendSrc,G.blendDst,G.blendEquationAlpha,G.blendSrcAlpha,G.blendDstAlpha,G.blendColor,G.blendAlpha,G.premultipliedAlpha),o.setFunc(G.depthFunc),o.setTest(G.depthTest),o.setMask(G.depthWrite),s.setMask(G.colorWrite);let Ee=G.stencilWrite;a.setTest(Ee),Ee&&(a.setMask(G.stencilWriteMask),a.setFunc(G.stencilFunc,G.stencilRef,G.stencilFuncMask),a.setOp(G.stencilFail,G.stencilZFail,G.stencilZPass)),re(G.polygonOffset,G.polygonOffsetFactor,G.polygonOffsetUnits),G.alphaToCoverage===!0?K(n.SAMPLE_ALPHA_TO_COVERAGE):ue(n.SAMPLE_ALPHA_TO_COVERAGE)}function Q(G){E!==G&&(G?n.frontFace(n.CW):n.frontFace(n.CCW),E=G)}function Z(G){G!==am?(K(n.CULL_FACE),G!==A&&(G===Pd?n.cullFace(n.BACK):G===cm?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ue(n.CULL_FACE),A=G}function ie(G){G!==R&&(U&&n.lineWidth(G),R=G)}function re(G,ae,fe){G?(K(n.POLYGON_OFFSET_FILL),(P!==ae||C!==fe)&&(n.polygonOffset(ae,fe),P=ae,C=fe)):ue(n.POLYGON_OFFSET_FILL)}function se(G){G?K(n.SCISSOR_TEST):ue(n.SCISSOR_TEST)}function le(G){G===void 0&&(G=n.TEXTURE0+D-1),W!==G&&(n.activeTexture(G),W=G)}function _e(G,ae,fe){fe===void 0&&(W===null?fe=n.TEXTURE0+D-1:fe=W);let Ee=N[fe];Ee===void 0&&(Ee={type:void 0,texture:void 0},N[fe]=Ee),(Ee.type!==G||Ee.texture!==ae)&&(W!==fe&&(n.activeTexture(fe),W=fe),n.bindTexture(G,ae||$[G]),Ee.type=G,Ee.texture=ae)}function L(){let G=N[W];G!==void 0&&G.type!==void 0&&(n.bindTexture(G.type,null),G.type=void 0,G.texture=void 0)}function I(){try{n.compressedTexImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function X(){try{n.compressedTexImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ee(){try{n.texSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function oe(){try{n.texSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function J(){try{n.compressedTexSubImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function de(){try{n.compressedTexSubImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ce(){try{n.texStorage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function be(){try{n.texStorage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function ye(){try{n.texImage2D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function he(){try{n.texImage3D(...arguments)}catch(G){console.error("THREE.WebGLState:",G)}}function Ce(G){Y.equals(G)===!1&&(n.scissor(G.x,G.y,G.z,G.w),Y.copy(G))}function Ne(G){O.equals(G)===!1&&(n.viewport(G.x,G.y,G.z,G.w),O.copy(G))}function Be(G,ae){let fe=l.get(ae);fe===void 0&&(fe=new WeakMap,l.set(ae,fe));let Ee=fe.get(G);Ee===void 0&&(Ee=n.getUniformBlockIndex(ae,G.name),fe.set(G,Ee))}function De(G,ae){let Ee=l.get(ae).get(G);c.get(ae)!==Ee&&(n.uniformBlockBinding(ae,Ee,G.__bindingPointIndex),c.set(ae,Ee))}function Me(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},W=null,N={},u={},d=new WeakMap,p=[],v=null,g=!1,m=null,f=null,_=null,x=null,y=null,M=null,b=null,w=new Fe(0,0,0),T=0,S=!1,E=null,A=null,R=null,P=null,C=null,Y.set(0,0,n.canvas.width,n.canvas.height),O.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:K,disable:ue,bindFramebuffer:ge,drawBuffers:ve,useProgram:Re,setBlending:j,setMaterial:q,setFlipSided:Q,setCullFace:Z,setLineWidth:ie,setPolygonOffset:re,setScissorTest:se,activeTexture:le,bindTexture:_e,unbindTexture:L,compressedTexImage2D:I,compressedTexImage3D:X,texImage2D:ye,texImage3D:he,updateUBOMapping:Be,uniformBlockBinding:De,texStorage2D:ce,texStorage3D:be,texSubImage2D:ee,texSubImage3D:oe,compressedTexSubImage2D:J,compressedTexSubImage3D:de,scissor:Ce,viewport:Ne,reset:Me}}function UM(n,e,t,i,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ae,h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(L,I){return p?new OffscreenCanvas(L,I):mc("canvas")}function g(L,I,X){let ee=1,oe=_e(L);if((oe.width>X||oe.height>X)&&(ee=X/Math.max(oe.width,oe.height)),ee<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let J=Math.floor(ee*oe.width),de=Math.floor(ee*oe.height);u===void 0&&(u=v(J,de));let ce=I?v(J,de):u;return ce.width=J,ce.height=de,ce.getContext("2d").drawImage(L,0,0,J,de),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+oe.width+"x"+oe.height+") to ("+J+"x"+de+")."),ce}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+oe.width+"x"+oe.height+")."),L;return L}function m(L){return L.generateMipmaps}function f(L){n.generateMipmap(L)}function _(L){return L.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?n.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function x(L,I,X,ee,oe=!1){if(L!==null){if(n[L]!==void 0)return n[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let J=I;if(I===n.RED&&(X===n.FLOAT&&(J=n.R32F),X===n.HALF_FLOAT&&(J=n.R16F),X===n.UNSIGNED_BYTE&&(J=n.R8)),I===n.RED_INTEGER&&(X===n.UNSIGNED_BYTE&&(J=n.R8UI),X===n.UNSIGNED_SHORT&&(J=n.R16UI),X===n.UNSIGNED_INT&&(J=n.R32UI),X===n.BYTE&&(J=n.R8I),X===n.SHORT&&(J=n.R16I),X===n.INT&&(J=n.R32I)),I===n.RG&&(X===n.FLOAT&&(J=n.RG32F),X===n.HALF_FLOAT&&(J=n.RG16F),X===n.UNSIGNED_BYTE&&(J=n.RG8)),I===n.RG_INTEGER&&(X===n.UNSIGNED_BYTE&&(J=n.RG8UI),X===n.UNSIGNED_SHORT&&(J=n.RG16UI),X===n.UNSIGNED_INT&&(J=n.RG32UI),X===n.BYTE&&(J=n.RG8I),X===n.SHORT&&(J=n.RG16I),X===n.INT&&(J=n.RG32I)),I===n.RGB_INTEGER&&(X===n.UNSIGNED_BYTE&&(J=n.RGB8UI),X===n.UNSIGNED_SHORT&&(J=n.RGB16UI),X===n.UNSIGNED_INT&&(J=n.RGB32UI),X===n.BYTE&&(J=n.RGB8I),X===n.SHORT&&(J=n.RGB16I),X===n.INT&&(J=n.RGB32I)),I===n.RGBA_INTEGER&&(X===n.UNSIGNED_BYTE&&(J=n.RGBA8UI),X===n.UNSIGNED_SHORT&&(J=n.RGBA16UI),X===n.UNSIGNED_INT&&(J=n.RGBA32UI),X===n.BYTE&&(J=n.RGBA8I),X===n.SHORT&&(J=n.RGBA16I),X===n.INT&&(J=n.RGBA32I)),I===n.RGB&&(X===n.UNSIGNED_INT_5_9_9_9_REV&&(J=n.RGB9_E5),X===n.UNSIGNED_INT_10F_11F_11F_REV&&(J=n.R11F_G11F_B10F)),I===n.RGBA){let de=oe?dc:vt.getTransfer(ee);X===n.FLOAT&&(J=n.RGBA32F),X===n.HALF_FLOAT&&(J=n.RGBA16F),X===n.UNSIGNED_BYTE&&(J=de===wt?n.SRGB8_ALPHA8:n.RGBA8),X===n.UNSIGNED_SHORT_4_4_4_4&&(J=n.RGBA4),X===n.UNSIGNED_SHORT_5_5_5_1&&(J=n.RGB5_A1)}return(J===n.R16F||J===n.R32F||J===n.RG16F||J===n.RG32F||J===n.RGBA16F||J===n.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function y(L,I){let X;return L?I===null||I===Br||I===ra?X=n.DEPTH24_STENCIL8:I===ti?X=n.DEPTH32F_STENCIL8:I===ia&&(X=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):I===null||I===Br||I===ra?X=n.DEPTH_COMPONENT24:I===ti?X=n.DEPTH_COMPONENT32F:I===ia&&(X=n.DEPTH_COMPONENT16),X}function M(L,I){return m(L)===!0||L.isFramebufferTexture&&L.minFilter!==Rn&&L.minFilter!==Tt?Math.log2(Math.max(I.width,I.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?I.mipmaps.length:1}function b(L){let I=L.target;I.removeEventListener("dispose",b),T(I),I.isVideoTexture&&h.delete(I)}function w(L){let I=L.target;I.removeEventListener("dispose",w),E(I)}function T(L){let I=i.get(L);if(I.__webglInit===void 0)return;let X=L.source,ee=d.get(X);if(ee){let oe=ee[I.__cacheKey];oe.usedTimes--,oe.usedTimes===0&&S(L),Object.keys(ee).length===0&&d.delete(X)}i.remove(L)}function S(L){let I=i.get(L);n.deleteTexture(I.__webglTexture);let X=L.source,ee=d.get(X);delete ee[I.__cacheKey],o.memory.textures--}function E(L){let I=i.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),i.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(I.__webglFramebuffer[ee]))for(let oe=0;oe<I.__webglFramebuffer[ee].length;oe++)n.deleteFramebuffer(I.__webglFramebuffer[ee][oe]);else n.deleteFramebuffer(I.__webglFramebuffer[ee]);I.__webglDepthbuffer&&n.deleteRenderbuffer(I.__webglDepthbuffer[ee])}else{if(Array.isArray(I.__webglFramebuffer))for(let ee=0;ee<I.__webglFramebuffer.length;ee++)n.deleteFramebuffer(I.__webglFramebuffer[ee]);else n.deleteFramebuffer(I.__webglFramebuffer);if(I.__webglDepthbuffer&&n.deleteRenderbuffer(I.__webglDepthbuffer),I.__webglMultisampledFramebuffer&&n.deleteFramebuffer(I.__webglMultisampledFramebuffer),I.__webglColorRenderbuffer)for(let ee=0;ee<I.__webglColorRenderbuffer.length;ee++)I.__webglColorRenderbuffer[ee]&&n.deleteRenderbuffer(I.__webglColorRenderbuffer[ee]);I.__webglDepthRenderbuffer&&n.deleteRenderbuffer(I.__webglDepthRenderbuffer)}let X=L.textures;for(let ee=0,oe=X.length;ee<oe;ee++){let J=i.get(X[ee]);J.__webglTexture&&(n.deleteTexture(J.__webglTexture),o.memory.textures--),i.remove(X[ee])}i.remove(L)}let A=0;function R(){A=0}function P(){let L=A;return L>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+r.maxTextures),A+=1,L}function C(L){let I=[];return I.push(L.wrapS),I.push(L.wrapT),I.push(L.wrapR||0),I.push(L.magFilter),I.push(L.minFilter),I.push(L.anisotropy),I.push(L.internalFormat),I.push(L.format),I.push(L.type),I.push(L.generateMipmaps),I.push(L.premultiplyAlpha),I.push(L.flipY),I.push(L.unpackAlignment),I.push(L.colorSpace),I.join()}function D(L,I){let X=i.get(L);if(L.isVideoTexture&&se(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&X.__version!==L.version){let ee=L.image;if(ee===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ee.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(X,L,I);return}}else L.isExternalTexture&&(X.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,X.__webglTexture,n.TEXTURE0+I)}function U(L,I){let X=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&X.__version!==L.version){$(X,L,I);return}t.bindTexture(n.TEXTURE_2D_ARRAY,X.__webglTexture,n.TEXTURE0+I)}function k(L,I){let X=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&X.__version!==L.version){$(X,L,I);return}t.bindTexture(n.TEXTURE_3D,X.__webglTexture,n.TEXTURE0+I)}function F(L,I){let X=i.get(L);if(L.version>0&&X.__version!==L.version){K(X,L,I);return}t.bindTexture(n.TEXTURE_CUBE_MAP,X.__webglTexture,n.TEXTURE0+I)}let W={[rn]:n.REPEAT,[as]:n.CLAMP_TO_EDGE,[ih]:n.MIRRORED_REPEAT},N={[Rn]:n.NEAREST,[Pm]:n.NEAREST_MIPMAP_NEAREST,[zc]:n.NEAREST_MIPMAP_LINEAR,[Tt]:n.LINEAR,[Hh]:n.LINEAR_MIPMAP_NEAREST,[It]:n.LINEAR_MIPMAP_LINEAR},z={[Fm]:n.NEVER,[Hm]:n.ALWAYS,[Um]:n.LESS,[Vd]:n.LEQUAL,[Nm]:n.EQUAL,[Om]:n.GEQUAL,[Bm]:n.GREATER,[km]:n.NOTEQUAL};function te(L,I){if(I.type===ti&&e.has("OES_texture_float_linear")===!1&&(I.magFilter===Tt||I.magFilter===Hh||I.magFilter===zc||I.magFilter===It||I.minFilter===Tt||I.minFilter===Hh||I.minFilter===zc||I.minFilter===It)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(L,n.TEXTURE_WRAP_S,W[I.wrapS]),n.texParameteri(L,n.TEXTURE_WRAP_T,W[I.wrapT]),(L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY)&&n.texParameteri(L,n.TEXTURE_WRAP_R,W[I.wrapR]),n.texParameteri(L,n.TEXTURE_MAG_FILTER,N[I.magFilter]),n.texParameteri(L,n.TEXTURE_MIN_FILTER,N[I.minFilter]),I.compareFunction&&(n.texParameteri(L,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(L,n.TEXTURE_COMPARE_FUNC,z[I.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(I.magFilter===Rn||I.minFilter!==zc&&I.minFilter!==It||I.type===ti&&e.has("OES_texture_float_linear")===!1)return;if(I.anisotropy>1||i.get(I).__currentAnisotropy){let X=e.get("EXT_texture_filter_anisotropic");n.texParameterf(L,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(I.anisotropy,r.getMaxAnisotropy())),i.get(I).__currentAnisotropy=I.anisotropy}}}function Y(L,I){let X=!1;L.__webglInit===void 0&&(L.__webglInit=!0,I.addEventListener("dispose",b));let ee=I.source,oe=d.get(ee);oe===void 0&&(oe={},d.set(ee,oe));let J=C(I);if(J!==L.__cacheKey){oe[J]===void 0&&(oe[J]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,X=!0),oe[J].usedTimes++;let de=oe[L.__cacheKey];de!==void 0&&(oe[L.__cacheKey].usedTimes--,de.usedTimes===0&&S(I)),L.__cacheKey=J,L.__webglTexture=oe[J].texture}return X}function O(L,I,X){return Math.floor(Math.floor(L/X)/I)}function ne(L,I,X,ee){let J=L.updateRanges;if(J.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,I.width,I.height,X,ee,I.data);else{J.sort((he,Ce)=>he.start-Ce.start);let de=0;for(let he=1;he<J.length;he++){let Ce=J[de],Ne=J[he],Be=Ce.start+Ce.count,De=O(Ne.start,I.width,4),Me=O(Ce.start,I.width,4);Ne.start<=Be+1&&De===Me&&O(Ne.start+Ne.count-1,I.width,4)===De?Ce.count=Math.max(Ce.count,Ne.start+Ne.count-Ce.start):(++de,J[de]=Ne)}J.length=de+1;let ce=n.getParameter(n.UNPACK_ROW_LENGTH),be=n.getParameter(n.UNPACK_SKIP_PIXELS),ye=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,I.width);for(let he=0,Ce=J.length;he<Ce;he++){let Ne=J[he],Be=Math.floor(Ne.start/4),De=Math.ceil(Ne.count/4),Me=Be%I.width,G=Math.floor(Be/I.width),ae=De,fe=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Me),n.pixelStorei(n.UNPACK_SKIP_ROWS,G),t.texSubImage2D(n.TEXTURE_2D,0,Me,G,ae,fe,X,ee,I.data)}L.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,ce),n.pixelStorei(n.UNPACK_SKIP_PIXELS,be),n.pixelStorei(n.UNPACK_SKIP_ROWS,ye)}}function $(L,I,X){let ee=n.TEXTURE_2D;(I.isDataArrayTexture||I.isCompressedArrayTexture)&&(ee=n.TEXTURE_2D_ARRAY),I.isData3DTexture&&(ee=n.TEXTURE_3D);let oe=Y(L,I),J=I.source;t.bindTexture(ee,L.__webglTexture,n.TEXTURE0+X);let de=i.get(J);if(J.version!==de.__version||oe===!0){t.activeTexture(n.TEXTURE0+X);let ce=vt.getPrimaries(vt.workingColorSpace),be=I.colorSpace===kr?null:vt.getPrimaries(I.colorSpace),ye=I.colorSpace===kr||ce===be?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,I.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,I.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ye);let he=g(I.image,!1,r.maxTextureSize);he=le(I,he);let Ce=s.convert(I.format,I.colorSpace),Ne=s.convert(I.type),Be=x(I.internalFormat,Ce,Ne,I.colorSpace,I.isVideoTexture);te(ee,I);let De,Me=I.mipmaps,G=I.isVideoTexture!==!0,ae=de.__version===void 0||oe===!0,fe=J.dataReady,Ee=M(I,he);if(I.isDepthTexture)Be=y(I.format===sa,I.type),ae&&(G?t.texStorage2D(n.TEXTURE_2D,1,Be,he.width,he.height):t.texImage2D(n.TEXTURE_2D,0,Be,he.width,he.height,0,Ce,Ne,null));else if(I.isDataTexture)if(Me.length>0){G&&ae&&t.texStorage2D(n.TEXTURE_2D,Ee,Be,Me[0].width,Me[0].height);for(let Se=0,xe=Me.length;Se<xe;Se++)De=Me[Se],G?fe&&t.texSubImage2D(n.TEXTURE_2D,Se,0,0,De.width,De.height,Ce,Ne,De.data):t.texImage2D(n.TEXTURE_2D,Se,Be,De.width,De.height,0,Ce,Ne,De.data);I.generateMipmaps=!1}else G?(ae&&t.texStorage2D(n.TEXTURE_2D,Ee,Be,he.width,he.height),fe&&ne(I,he,Ce,Ne)):t.texImage2D(n.TEXTURE_2D,0,Be,he.width,he.height,0,Ce,Ne,he.data);else if(I.isCompressedTexture)if(I.isCompressedArrayTexture){G&&ae&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ee,Be,Me[0].width,Me[0].height,he.depth);for(let Se=0,xe=Me.length;Se<xe;Se++)if(De=Me[Se],I.format!==Xn)if(Ce!==null)if(G){if(fe)if(I.layerUpdates.size>0){let Ie=Kd(De.width,De.height,I.format,I.type);for(let Ve of I.layerUpdates){let st=De.data.subarray(Ve*Ie/De.data.BYTES_PER_ELEMENT,(Ve+1)*Ie/De.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Se,0,0,Ve,De.width,De.height,1,Ce,st)}I.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Se,0,0,0,De.width,De.height,he.depth,Ce,De.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Se,Be,De.width,De.height,he.depth,0,De.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else G?fe&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,Se,0,0,0,De.width,De.height,he.depth,Ce,Ne,De.data):t.texImage3D(n.TEXTURE_2D_ARRAY,Se,Be,De.width,De.height,he.depth,0,Ce,Ne,De.data)}else{G&&ae&&t.texStorage2D(n.TEXTURE_2D,Ee,Be,Me[0].width,Me[0].height);for(let Se=0,xe=Me.length;Se<xe;Se++)De=Me[Se],I.format!==Xn?Ce!==null?G?fe&&t.compressedTexSubImage2D(n.TEXTURE_2D,Se,0,0,De.width,De.height,Ce,De.data):t.compressedTexImage2D(n.TEXTURE_2D,Se,Be,De.width,De.height,0,De.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):G?fe&&t.texSubImage2D(n.TEXTURE_2D,Se,0,0,De.width,De.height,Ce,Ne,De.data):t.texImage2D(n.TEXTURE_2D,Se,Be,De.width,De.height,0,Ce,Ne,De.data)}else if(I.isDataArrayTexture)if(G){if(ae&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ee,Be,he.width,he.height,he.depth),fe)if(I.layerUpdates.size>0){let Se=Kd(he.width,he.height,I.format,I.type);for(let xe of I.layerUpdates){let Ie=he.data.subarray(xe*Se/he.data.BYTES_PER_ELEMENT,(xe+1)*Se/he.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,xe,he.width,he.height,1,Ce,Ne,Ie)}I.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,he.width,he.height,he.depth,Ce,Ne,he.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Be,he.width,he.height,he.depth,0,Ce,Ne,he.data);else if(I.isData3DTexture)G?(ae&&t.texStorage3D(n.TEXTURE_3D,Ee,Be,he.width,he.height,he.depth),fe&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,he.width,he.height,he.depth,Ce,Ne,he.data)):t.texImage3D(n.TEXTURE_3D,0,Be,he.width,he.height,he.depth,0,Ce,Ne,he.data);else if(I.isFramebufferTexture){if(ae)if(G)t.texStorage2D(n.TEXTURE_2D,Ee,Be,he.width,he.height);else{let Se=he.width,xe=he.height;for(let Ie=0;Ie<Ee;Ie++)t.texImage2D(n.TEXTURE_2D,Ie,Be,Se,xe,0,Ce,Ne,null),Se>>=1,xe>>=1}}else if(Me.length>0){if(G&&ae){let Se=_e(Me[0]);t.texStorage2D(n.TEXTURE_2D,Ee,Be,Se.width,Se.height)}for(let Se=0,xe=Me.length;Se<xe;Se++)De=Me[Se],G?fe&&t.texSubImage2D(n.TEXTURE_2D,Se,0,0,Ce,Ne,De):t.texImage2D(n.TEXTURE_2D,Se,Be,Ce,Ne,De);I.generateMipmaps=!1}else if(G){if(ae){let Se=_e(he);t.texStorage2D(n.TEXTURE_2D,Ee,Be,Se.width,Se.height)}fe&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ce,Ne,he)}else t.texImage2D(n.TEXTURE_2D,0,Be,Ce,Ne,he);m(I)&&f(ee),de.__version=J.version,I.onUpdate&&I.onUpdate(I)}L.__version=I.version}function K(L,I,X){if(I.image.length!==6)return;let ee=Y(L,I),oe=I.source;t.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+X);let J=i.get(oe);if(oe.version!==J.__version||ee===!0){t.activeTexture(n.TEXTURE0+X);let de=vt.getPrimaries(vt.workingColorSpace),ce=I.colorSpace===kr?null:vt.getPrimaries(I.colorSpace),be=I.colorSpace===kr||de===ce?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,I.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,I.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,be);let ye=I.isCompressedTexture||I.image[0].isCompressedTexture,he=I.image[0]&&I.image[0].isDataTexture,Ce=[];for(let xe=0;xe<6;xe++)!ye&&!he?Ce[xe]=g(I.image[xe],!0,r.maxCubemapSize):Ce[xe]=he?I.image[xe].image:I.image[xe],Ce[xe]=le(I,Ce[xe]);let Ne=Ce[0],Be=s.convert(I.format,I.colorSpace),De=s.convert(I.type),Me=x(I.internalFormat,Be,De,I.colorSpace),G=I.isVideoTexture!==!0,ae=J.__version===void 0||ee===!0,fe=oe.dataReady,Ee=M(I,Ne);te(n.TEXTURE_CUBE_MAP,I);let Se;if(ye){G&&ae&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ee,Me,Ne.width,Ne.height);for(let xe=0;xe<6;xe++){Se=Ce[xe].mipmaps;for(let Ie=0;Ie<Se.length;Ie++){let Ve=Se[Ie];I.format!==Xn?Be!==null?G?fe&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ie,0,0,Ve.width,Ve.height,Be,Ve.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ie,Me,Ve.width,Ve.height,0,Ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):G?fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ie,0,0,Ve.width,Ve.height,Be,De,Ve.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ie,Me,Ve.width,Ve.height,0,Be,De,Ve.data)}}}else{if(Se=I.mipmaps,G&&ae){Se.length>0&&Ee++;let xe=_e(Ce[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ee,Me,xe.width,xe.height)}for(let xe=0;xe<6;xe++)if(he){G?fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,Ce[xe].width,Ce[xe].height,Be,De,Ce[xe].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,Me,Ce[xe].width,Ce[xe].height,0,Be,De,Ce[xe].data);for(let Ie=0;Ie<Se.length;Ie++){let st=Se[Ie].image[xe].image;G?fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ie+1,0,0,st.width,st.height,Be,De,st.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ie+1,Me,st.width,st.height,0,Be,De,st.data)}}else{G?fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,Be,De,Ce[xe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,Me,Be,De,Ce[xe]);for(let Ie=0;Ie<Se.length;Ie++){let Ve=Se[Ie];G?fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ie+1,0,0,Be,De,Ve.image[xe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+xe,Ie+1,Me,Be,De,Ve.image[xe])}}}m(I)&&f(n.TEXTURE_CUBE_MAP),J.__version=oe.version,I.onUpdate&&I.onUpdate(I)}L.__version=I.version}function ue(L,I,X,ee,oe,J){let de=s.convert(X.format,X.colorSpace),ce=s.convert(X.type),be=x(X.internalFormat,de,ce,X.colorSpace),ye=i.get(I),he=i.get(X);if(he.__renderTarget=I,!ye.__hasExternalTextures){let Ce=Math.max(1,I.width>>J),Ne=Math.max(1,I.height>>J);oe===n.TEXTURE_3D||oe===n.TEXTURE_2D_ARRAY?t.texImage3D(oe,J,be,Ce,Ne,I.depth,0,de,ce,null):t.texImage2D(oe,J,be,Ce,Ne,0,de,ce,null)}t.bindFramebuffer(n.FRAMEBUFFER,L),re(I)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ee,oe,he.__webglTexture,0,ie(I)):(oe===n.TEXTURE_2D||oe>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&oe<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ee,oe,he.__webglTexture,J),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ge(L,I,X){if(n.bindRenderbuffer(n.RENDERBUFFER,L),I.depthBuffer){let ee=I.depthTexture,oe=ee&&ee.isDepthTexture?ee.type:null,J=y(I.stencilBuffer,oe),de=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ce=ie(I);re(I)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ce,J,I.width,I.height):X?n.renderbufferStorageMultisample(n.RENDERBUFFER,ce,J,I.width,I.height):n.renderbufferStorage(n.RENDERBUFFER,J,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,de,n.RENDERBUFFER,L)}else{let ee=I.textures;for(let oe=0;oe<ee.length;oe++){let J=ee[oe],de=s.convert(J.format,J.colorSpace),ce=s.convert(J.type),be=x(J.internalFormat,de,ce,J.colorSpace),ye=ie(I);X&&re(I)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,ye,be,I.width,I.height):re(I)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ye,be,I.width,I.height):n.renderbufferStorage(n.RENDERBUFFER,be,I.width,I.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ve(L,I){if(I&&I.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,L),!(I.depthTexture&&I.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let ee=i.get(I.depthTexture);ee.__renderTarget=I,(!ee.__webglTexture||I.depthTexture.image.width!==I.width||I.depthTexture.image.height!==I.height)&&(I.depthTexture.image.width=I.width,I.depthTexture.image.height=I.height,I.depthTexture.needsUpdate=!0),D(I.depthTexture,0);let oe=ee.__webglTexture,J=ie(I);if(I.depthTexture.format===Go)re(I)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,oe,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,oe,0);else if(I.depthTexture.format===sa)re(I)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,oe,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,oe,0);else throw new Error("Unknown depthTexture format")}function Re(L){let I=i.get(L),X=L.isWebGLCubeRenderTarget===!0;if(I.__boundDepthTexture!==L.depthTexture){let ee=L.depthTexture;if(I.__depthDisposeCallback&&I.__depthDisposeCallback(),ee){let oe=()=>{delete I.__boundDepthTexture,delete I.__depthDisposeCallback,ee.removeEventListener("dispose",oe)};ee.addEventListener("dispose",oe),I.__depthDisposeCallback=oe}I.__boundDepthTexture=ee}if(L.depthTexture&&!I.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");let ee=L.texture.mipmaps;ee&&ee.length>0?ve(I.__webglFramebuffer[0],L):ve(I.__webglFramebuffer,L)}else if(X){I.__webglDepthbuffer=[];for(let ee=0;ee<6;ee++)if(t.bindFramebuffer(n.FRAMEBUFFER,I.__webglFramebuffer[ee]),I.__webglDepthbuffer[ee]===void 0)I.__webglDepthbuffer[ee]=n.createRenderbuffer(),ge(I.__webglDepthbuffer[ee],L,!1);else{let oe=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,J=I.__webglDepthbuffer[ee];n.bindRenderbuffer(n.RENDERBUFFER,J),n.framebufferRenderbuffer(n.FRAMEBUFFER,oe,n.RENDERBUFFER,J)}}else{let ee=L.texture.mipmaps;if(ee&&ee.length>0?t.bindFramebuffer(n.FRAMEBUFFER,I.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,I.__webglFramebuffer),I.__webglDepthbuffer===void 0)I.__webglDepthbuffer=n.createRenderbuffer(),ge(I.__webglDepthbuffer,L,!1);else{let oe=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,J=I.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,J),n.framebufferRenderbuffer(n.FRAMEBUFFER,oe,n.RENDERBUFFER,J)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Le(L,I,X){let ee=i.get(L);I!==void 0&&ue(ee.__webglFramebuffer,L,L.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),X!==void 0&&Re(L)}function B(L){let I=L.texture,X=i.get(L),ee=i.get(I);L.addEventListener("dispose",w);let oe=L.textures,J=L.isWebGLCubeRenderTarget===!0,de=oe.length>1;if(de||(ee.__webglTexture===void 0&&(ee.__webglTexture=n.createTexture()),ee.__version=I.version,o.memory.textures++),J){X.__webglFramebuffer=[];for(let ce=0;ce<6;ce++)if(I.mipmaps&&I.mipmaps.length>0){X.__webglFramebuffer[ce]=[];for(let be=0;be<I.mipmaps.length;be++)X.__webglFramebuffer[ce][be]=n.createFramebuffer()}else X.__webglFramebuffer[ce]=n.createFramebuffer()}else{if(I.mipmaps&&I.mipmaps.length>0){X.__webglFramebuffer=[];for(let ce=0;ce<I.mipmaps.length;ce++)X.__webglFramebuffer[ce]=n.createFramebuffer()}else X.__webglFramebuffer=n.createFramebuffer();if(de)for(let ce=0,be=oe.length;ce<be;ce++){let ye=i.get(oe[ce]);ye.__webglTexture===void 0&&(ye.__webglTexture=n.createTexture(),o.memory.textures++)}if(L.samples>0&&re(L)===!1){X.__webglMultisampledFramebuffer=n.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let ce=0;ce<oe.length;ce++){let be=oe[ce];X.__webglColorRenderbuffer[ce]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,X.__webglColorRenderbuffer[ce]);let ye=s.convert(be.format,be.colorSpace),he=s.convert(be.type),Ce=x(be.internalFormat,ye,he,be.colorSpace,L.isXRRenderTarget===!0),Ne=ie(L);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ne,Ce,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ce,n.RENDERBUFFER,X.__webglColorRenderbuffer[ce])}n.bindRenderbuffer(n.RENDERBUFFER,null),L.depthBuffer&&(X.__webglDepthRenderbuffer=n.createRenderbuffer(),ge(X.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(J){t.bindTexture(n.TEXTURE_CUBE_MAP,ee.__webglTexture),te(n.TEXTURE_CUBE_MAP,I);for(let ce=0;ce<6;ce++)if(I.mipmaps&&I.mipmaps.length>0)for(let be=0;be<I.mipmaps.length;be++)ue(X.__webglFramebuffer[ce][be],L,I,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,be);else ue(X.__webglFramebuffer[ce],L,I,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0);m(I)&&f(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(de){for(let ce=0,be=oe.length;ce<be;ce++){let ye=oe[ce],he=i.get(ye),Ce=n.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(Ce=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Ce,he.__webglTexture),te(Ce,ye),ue(X.__webglFramebuffer,L,ye,n.COLOR_ATTACHMENT0+ce,Ce,0),m(ye)&&f(Ce)}t.unbindTexture()}else{let ce=n.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(ce=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ce,ee.__webglTexture),te(ce,I),I.mipmaps&&I.mipmaps.length>0)for(let be=0;be<I.mipmaps.length;be++)ue(X.__webglFramebuffer[be],L,I,n.COLOR_ATTACHMENT0,ce,be);else ue(X.__webglFramebuffer,L,I,n.COLOR_ATTACHMENT0,ce,0);m(I)&&f(ce),t.unbindTexture()}L.depthBuffer&&Re(L)}function j(L){let I=L.textures;for(let X=0,ee=I.length;X<ee;X++){let oe=I[X];if(m(oe)){let J=_(L),de=i.get(oe).__webglTexture;t.bindTexture(J,de),f(J),t.unbindTexture()}}}let q=[],Q=[];function Z(L){if(L.samples>0){if(re(L)===!1){let I=L.textures,X=L.width,ee=L.height,oe=n.COLOR_BUFFER_BIT,J=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,de=i.get(L),ce=I.length>1;if(ce)for(let ye=0;ye<I.length;ye++)t.bindFramebuffer(n.FRAMEBUFFER,de.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ye,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,de.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ye,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,de.__webglMultisampledFramebuffer);let be=L.texture.mipmaps;be&&be.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,de.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,de.__webglFramebuffer);for(let ye=0;ye<I.length;ye++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(oe|=n.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(oe|=n.STENCIL_BUFFER_BIT)),ce){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,de.__webglColorRenderbuffer[ye]);let he=i.get(I[ye]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,he,0)}n.blitFramebuffer(0,0,X,ee,0,0,X,ee,oe,n.NEAREST),c===!0&&(q.length=0,Q.length=0,q.push(n.COLOR_ATTACHMENT0+ye),L.depthBuffer&&L.resolveDepthBuffer===!1&&(q.push(J),Q.push(J),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Q)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,q))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ce)for(let ye=0;ye<I.length;ye++){t.bindFramebuffer(n.FRAMEBUFFER,de.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ye,n.RENDERBUFFER,de.__webglColorRenderbuffer[ye]);let he=i.get(I[ye]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,de.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ye,n.TEXTURE_2D,he,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,de.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.resolveDepthBuffer===!1&&c){let I=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[I])}}}function ie(L){return Math.min(r.maxSamples,L.samples)}function re(L){let I=i.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&I.__useRenderToTexture!==!1}function se(L){let I=o.render.frame;h.get(L)!==I&&(h.set(L,I),L.update())}function le(L,I){let X=L.colorSpace,ee=L.format,oe=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||X!==qs&&X!==kr&&(vt.getTransfer(X)===wt?(ee!==Xn||oe!==wi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),I}function _e(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(l.width=L.naturalWidth||L.width,l.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(l.width=L.displayWidth,l.height=L.displayHeight):(l.width=L.width,l.height=L.height),l}this.allocateTextureUnit=P,this.resetTextureUnits=R,this.setTexture2D=D,this.setTexture2DArray=U,this.setTexture3D=k,this.setTextureCube=F,this.rebindTextures=Le,this.setupRenderTarget=B,this.updateRenderTargetMipmap=j,this.updateMultisampleRenderTarget=Z,this.setupDepthRenderbuffer=Re,this.setupFrameBufferTexture=ue,this.useMultisampledRTT=re}function NM(n,e){function t(i,r=kr){let s,o=vt.getTransfer(r);if(i===wi)return n.UNSIGNED_BYTE;if(i===Vh)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Gh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===kd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Od)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Nd)return n.BYTE;if(i===Bd)return n.SHORT;if(i===ia)return n.UNSIGNED_SHORT;if(i===zh)return n.INT;if(i===Br)return n.UNSIGNED_INT;if(i===ti)return n.FLOAT;if(i===lr)return n.HALF_FLOAT;if(i===Hd)return n.ALPHA;if(i===zd)return n.RGB;if(i===Xn)return n.RGBA;if(i===Go)return n.DEPTH_COMPONENT;if(i===sa)return n.DEPTH_STENCIL;if(i===Wh)return n.RED;if(i===Vc)return n.RED_INTEGER;if(i===hr)return n.RG;if(i===Xh)return n.RG_INTEGER;if(i===qh)return n.RGBA_INTEGER;if(i===Gc||i===Wc||i===Xc||i===qc)if(o===wt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Gc)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Wc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Xc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===qc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Gc)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Wc)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Xc)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===qc)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Yh||i===Zh||i===$h||i===Kh)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Yh)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Zh)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===$h)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Kh)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Jh||i===jh||i===Qh)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Jh||i===jh)return o===wt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Qh)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===eu||i===tu||i===nu||i===iu||i===ru||i===su||i===ou||i===au||i===cu||i===lu||i===hu||i===uu||i===fu||i===du)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===eu)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===tu)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===nu)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===iu)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ru)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===su)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ou)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===au)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===cu)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===lu)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===hu)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===uu)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===fu)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===du)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===pu||i===mu||i===gu)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===pu)return o===wt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===mu)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===gu)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===vu||i===xu||i===yu||i===_u)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===vu)return s.COMPRESSED_RED_RGTC1_EXT;if(i===xu)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===yu)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===_u)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ra?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var BM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,kM=`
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

}`,lp=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Rc(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new xt({vertexShader:BM,fragmentShader:kM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ze(new rt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},hp=class extends Lr{constructor(e,t){super();let i=this,r=null,s=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,p=null,v=null,g=typeof XRWebGLBinding<"u",m=new lp,f={},_=t.getContextAttributes(),x=null,y=null,M=[],b=[],w=new Ae,T=null,S=new tn;S.viewport=new Ye;let E=new tn;E.viewport=new Ye;let A=[S,E],R=new Th,P=null,C=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let K=M[$];return K===void 0&&(K=new Zo,M[$]=K),K.getTargetRaySpace()},this.getControllerGrip=function($){let K=M[$];return K===void 0&&(K=new Zo,M[$]=K),K.getGripSpace()},this.getHand=function($){let K=M[$];return K===void 0&&(K=new Zo,M[$]=K),K.getHandSpace()};function D($){let K=b.indexOf($.inputSource);if(K===-1)return;let ue=M[K];ue!==void 0&&(ue.update($.inputSource,$.frame,l||o),ue.dispatchEvent({type:$.type,data:$.inputSource}))}function U(){r.removeEventListener("select",D),r.removeEventListener("selectstart",D),r.removeEventListener("selectend",D),r.removeEventListener("squeeze",D),r.removeEventListener("squeezestart",D),r.removeEventListener("squeezeend",D),r.removeEventListener("end",U),r.removeEventListener("inputsourceschange",k);for(let $=0;$<M.length;$++){let K=b[$];K!==null&&(b[$]=null,M[$].disconnect(K))}P=null,C=null,m.reset();for(let $ in f)delete f[$];e.setRenderTarget(x),p=null,d=null,u=null,r=null,y=null,ne.stop(),i.isPresenting=!1,e.setPixelRatio(T),e.setSize(w.width,w.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){s=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){a=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function($){l=$},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u===null&&g&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return v},this.getSession=function(){return r},this.setSession=async function($){if(r=$,r!==null){if(x=e.getRenderTarget(),r.addEventListener("select",D),r.addEventListener("selectstart",D),r.addEventListener("selectend",D),r.addEventListener("squeeze",D),r.addEventListener("squeezestart",D),r.addEventListener("squeezeend",D),r.addEventListener("end",U),r.addEventListener("inputsourceschange",k),_.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(w),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let ue=null,ge=null,ve=null;_.depth&&(ve=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ue=_.stencil?sa:Go,ge=_.stencil?ra:Br);let Re={colorFormat:t.RGBA8,depthFormat:ve,scaleFactor:s};u=this.getBinding(),d=u.createProjectionLayer(Re),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new sn(d.textureWidth,d.textureHeight,{format:Xn,type:wi,depthTexture:new Ac(d.textureWidth,d.textureHeight,ge,void 0,void 0,void 0,void 0,void 0,void 0,ue),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let ue={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,ue),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new sn(p.framebufferWidth,p.framebufferHeight,{format:Xn,type:wi,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),ne.setContext(r),ne.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function k($){for(let K=0;K<$.removed.length;K++){let ue=$.removed[K],ge=b.indexOf(ue);ge>=0&&(b[ge]=null,M[ge].disconnect(ue))}for(let K=0;K<$.added.length;K++){let ue=$.added[K],ge=b.indexOf(ue);if(ge===-1){for(let Re=0;Re<M.length;Re++)if(Re>=b.length){b.push(ue),ge=Re;break}else if(b[Re]===null){b[Re]=ue,ge=Re;break}if(ge===-1)break}let ve=M[ge];ve&&ve.connect(ue)}}let F=new H,W=new H;function N($,K,ue){F.setFromMatrixPosition(K.matrixWorld),W.setFromMatrixPosition(ue.matrixWorld);let ge=F.distanceTo(W),ve=K.projectionMatrix.elements,Re=ue.projectionMatrix.elements,Le=ve[14]/(ve[10]-1),B=ve[14]/(ve[10]+1),j=(ve[9]+1)/ve[5],q=(ve[9]-1)/ve[5],Q=(ve[8]-1)/ve[0],Z=(Re[8]+1)/Re[0],ie=Le*Q,re=Le*Z,se=ge/(-Q+Z),le=se*-Q;if(K.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(le),$.translateZ(se),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),ve[10]===-1)$.projectionMatrix.copy(K.projectionMatrix),$.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{let _e=Le+se,L=B+se,I=ie-le,X=re+(ge-le),ee=j*B/L*_e,oe=q*B/L*_e;$.projectionMatrix.makePerspective(I,X,ee,oe,_e,L),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function z($,K){K===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(K.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(r===null)return;let K=$.near,ue=$.far;m.texture!==null&&(m.depthNear>0&&(K=m.depthNear),m.depthFar>0&&(ue=m.depthFar)),R.near=E.near=S.near=K,R.far=E.far=S.far=ue,(P!==R.near||C!==R.far)&&(r.updateRenderState({depthNear:R.near,depthFar:R.far}),P=R.near,C=R.far),R.layers.mask=$.layers.mask|6,S.layers.mask=R.layers.mask&3,E.layers.mask=R.layers.mask&5;let ge=$.parent,ve=R.cameras;z(R,ge);for(let Re=0;Re<ve.length;Re++)z(ve[Re],ge);ve.length===2?N(R,S,E):R.projectionMatrix.copy(S.projectionMatrix),te($,R,ge)};function te($,K,ue){ue===null?$.matrix.copy(K.matrixWorld):($.matrix.copy(ue.matrixWorld),$.matrix.invert(),$.matrix.multiply(K.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(K.projectionMatrix),$.projectionMatrixInverse.copy(K.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Wo*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(d===null&&p===null))return c},this.setFoveation=function($){c=$,d!==null&&(d.fixedFoveation=$),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=$)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(R)},this.getCameraTexture=function($){return f[$]};let Y=null;function O($,K){if(h=K.getViewerPose(l||o),v=K,h!==null){let ue=h.views;p!==null&&(e.setRenderTargetFramebuffer(y,p.framebuffer),e.setRenderTarget(y));let ge=!1;ue.length!==R.cameras.length&&(R.cameras.length=0,ge=!0);for(let B=0;B<ue.length;B++){let j=ue[B],q=null;if(p!==null)q=p.getViewport(j);else{let Z=u.getViewSubImage(d,j);q=Z.viewport,B===0&&(e.setRenderTargetTextures(y,Z.colorTexture,Z.depthStencilTexture),e.setRenderTarget(y))}let Q=A[B];Q===void 0&&(Q=new tn,Q.layers.enable(B),Q.viewport=new Ye,A[B]=Q),Q.matrix.fromArray(j.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(j.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(q.x,q.y,q.width,q.height),B===0&&(R.matrix.copy(Q.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),ge===!0&&R.cameras.push(Q)}let ve=r.enabledFeatures;if(ve&&ve.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&g){u=i.getBinding();let B=u.getDepthInformation(ue[0]);B&&B.isValid&&B.texture&&m.init(B,r.renderState)}if(ve&&ve.includes("camera-access")&&g){e.state.unbindTexture(),u=i.getBinding();for(let B=0;B<ue.length;B++){let j=ue[B].camera;if(j){let q=f[j];q||(q=new Rc,f[j]=q);let Q=u.getCameraImage(j);q.sourceTexture=Q}}}}for(let ue=0;ue<M.length;ue++){let ge=b[ue],ve=M[ue];ge!==null&&ve!==void 0&&ve.update(ge,K,l||o)}Y&&Y($,K),K.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:K}),v=null}let ne=new x1;ne.setAnimationLoop(O),this.setAnimationLoop=function($){Y=$},this.dispose=function(){}}},oo=new Yt,OM=new ke;function HM(n,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function i(m,f){f.color.getRGB(m.fogColor.value,qd(n)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function r(m,f,_,x,y){f.isMeshBasicMaterial||f.isMeshLambertMaterial?s(m,f):f.isMeshToonMaterial?(s(m,f),u(m,f)):f.isMeshPhongMaterial?(s(m,f),h(m,f)):f.isMeshStandardMaterial?(s(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,y)):f.isMeshMatcapMaterial?(s(m,f),v(m,f)):f.isMeshDepthMaterial?s(m,f):f.isMeshDistanceMaterial?(s(m,f),g(m,f)):f.isMeshNormalMaterial?s(m,f):f.isLineBasicMaterial?(o(m,f),f.isLineDashedMaterial&&a(m,f)):f.isPointsMaterial?c(m,f,_,x):f.isSpriteMaterial?l(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===gn&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===gn&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let _=e.get(f),x=_.envMap,y=_.envMapRotation;x&&(m.envMap.value=x,oo.copy(y),oo.x*=-1,oo.y*=-1,oo.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(oo.y*=-1,oo.z*=-1),m.envMapRotation.value.setFromMatrix4(OM.makeRotationFromEuler(oo)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function o(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function a(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function c(m,f,_,x){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*_,m.scale.value=x*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function l(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,_){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===gn&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function v(m,f){f.matcap&&(m.matcap.value=f.matcap)}function g(m,f){let _=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function zM(n,e,t,i){let r={},s={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,x){let y=x.program;i.uniformBlockBinding(_,y)}function l(_,x){let y=r[_.id];y===void 0&&(v(_),y=h(_),r[_.id]=y,_.addEventListener("dispose",m));let M=x.program;i.updateUBOMapping(_,M);let b=e.render.frame;s[_.id]!==b&&(d(_),s[_.id]=b)}function h(_){let x=u();_.__bindingPointIndex=x;let y=n.createBuffer(),M=_.__size,b=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,M,b),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,x,y),y}function u(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(_){let x=r[_.id],y=_.uniforms,M=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,x);for(let b=0,w=y.length;b<w;b++){let T=Array.isArray(y[b])?y[b]:[y[b]];for(let S=0,E=T.length;S<E;S++){let A=T[S];if(p(A,b,S,M)===!0){let R=A.__offset,P=Array.isArray(A.value)?A.value:[A.value],C=0;for(let D=0;D<P.length;D++){let U=P[D],k=g(U);typeof U=="number"||typeof U=="boolean"?(A.__data[0]=U,n.bufferSubData(n.UNIFORM_BUFFER,R+C,A.__data)):U.isMatrix3?(A.__data[0]=U.elements[0],A.__data[1]=U.elements[1],A.__data[2]=U.elements[2],A.__data[3]=0,A.__data[4]=U.elements[3],A.__data[5]=U.elements[4],A.__data[6]=U.elements[5],A.__data[7]=0,A.__data[8]=U.elements[6],A.__data[9]=U.elements[7],A.__data[10]=U.elements[8],A.__data[11]=0):(U.toArray(A.__data,C),C+=k.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,R,A.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(_,x,y,M){let b=_.value,w=x+"_"+y;if(M[w]===void 0)return typeof b=="number"||typeof b=="boolean"?M[w]=b:M[w]=b.clone(),!0;{let T=M[w];if(typeof b=="number"||typeof b=="boolean"){if(T!==b)return M[w]=b,!0}else if(T.equals(b)===!1)return T.copy(b),!0}return!1}function v(_){let x=_.uniforms,y=0,M=16;for(let w=0,T=x.length;w<T;w++){let S=Array.isArray(x[w])?x[w]:[x[w]];for(let E=0,A=S.length;E<A;E++){let R=S[E],P=Array.isArray(R.value)?R.value:[R.value];for(let C=0,D=P.length;C<D;C++){let U=P[C],k=g(U),F=y%M,W=F%k.boundary,N=F+W;y+=W,N!==0&&M-N<k.storage&&(y+=M-N),R.__data=new Float32Array(k.storage/Float32Array.BYTES_PER_ELEMENT),R.__offset=y,y+=k.storage}}}let b=y%M;return b>0&&(y+=M-b),_.__size=y,_.__cache={},this}function g(_){let x={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(x.boundary=4,x.storage=4):_.isVector2?(x.boundary=8,x.storage=8):_.isVector3||_.isColor?(x.boundary=16,x.storage=12):_.isVector4?(x.boundary=16,x.storage=16):_.isMatrix3?(x.boundary=48,x.storage=48):_.isMatrix4?(x.boundary=64,x.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),x}function m(_){let x=_.target;x.removeEventListener("dispose",m);let y=o.indexOf(x.__bindingPointIndex);o.splice(y,1),n.deleteBuffer(r[x.id]),delete r[x.id],delete s[x.id]}function f(){for(let _ in r)n.deleteBuffer(r[_]);o=[],r={},s={}}return{bind:c,update:l,dispose:f}}var Tu=class{constructor(e={}){let{canvas:t=zm(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let v=new Uint32Array(4),g=new Int32Array(4),m=null,f=null,_=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Nr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let y=this,M=!1;this._outputColorSpace=en;let b=0,w=0,T=null,S=-1,E=null,A=new Ye,R=new Ye,P=null,C=new Fe(0),D=0,U=t.width,k=t.height,F=1,W=null,N=null,z=new Ye(0,0,U,k),te=new Ye(0,0,U,k),Y=!1,O=new or,ne=!1,$=!1,K=new ke,ue=new H,ge=new Ye,ve={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Re=!1;function Le(){return T===null?F:1}let B=i;function j(V,pe){return t.getContext(V,pe)}try{let V={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",fe,!1),t.addEventListener("webglcontextrestored",Ee,!1),t.addEventListener("webglcontextcreationerror",Se,!1),B===null){let pe="webgl2";if(B=j(pe,V),B===null)throw j(pe)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(V){throw console.error("THREE.WebGLRenderer: "+V.message),V}let q,Q,Z,ie,re,se,le,_e,L,I,X,ee,oe,J,de,ce,be,ye,he,Ce,Ne,Be,De,Me;function G(){q=new s3(B),q.init(),Be=new NM(B,q),Q=new jb(B,q,e,Be),Z=new FM(B,q),Q.reversedDepthBuffer&&d&&Z.buffers.depth.setReversed(!0),ie=new c3(B),re=new bM,se=new UM(B,q,Z,re,Q,Be,ie),le=new e3(y),_e=new r3(y),L=new py(B),De=new Kb(B,L),I=new o3(B,L,ie,De),X=new h3(B,I,L,ie),he=new l3(B,Q,se),ce=new Qb(re),ee=new _M(y,le,_e,q,Q,De,ce),oe=new HM(y,re),J=new EM,de=new CM(q),ye=new $b(y,le,_e,Z,X,p,c),be=new LM(y,X,Q),Me=new zM(B,ie,Q,Z),Ce=new Jb(B,q,ie),Ne=new a3(B,q,ie),ie.programs=ee.programs,y.capabilities=Q,y.extensions=q,y.properties=re,y.renderLists=J,y.shadowMap=be,y.state=Z,y.info=ie}G();let ae=new hp(y,B);this.xr=ae,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let V=q.get("WEBGL_lose_context");V&&V.loseContext()},this.forceContextRestore=function(){let V=q.get("WEBGL_lose_context");V&&V.restoreContext()},this.getPixelRatio=function(){return F},this.setPixelRatio=function(V){V!==void 0&&(F=V,this.setSize(U,k,!1))},this.getSize=function(V){return V.set(U,k)},this.setSize=function(V,pe,we=!0){if(ae.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=V,k=pe,t.width=Math.floor(V*F),t.height=Math.floor(pe*F),we===!0&&(t.style.width=V+"px",t.style.height=pe+"px"),this.setViewport(0,0,V,pe)},this.getDrawingBufferSize=function(V){return V.set(U*F,k*F).floor()},this.setDrawingBufferSize=function(V,pe,we){U=V,k=pe,F=we,t.width=Math.floor(V*we),t.height=Math.floor(pe*we),this.setViewport(0,0,V,pe)},this.getCurrentViewport=function(V){return V.copy(A)},this.getViewport=function(V){return V.copy(z)},this.setViewport=function(V,pe,we,Te){V.isVector4?z.set(V.x,V.y,V.z,V.w):z.set(V,pe,we,Te),Z.viewport(A.copy(z).multiplyScalar(F).round())},this.getScissor=function(V){return V.copy(te)},this.setScissor=function(V,pe,we,Te){V.isVector4?te.set(V.x,V.y,V.z,V.w):te.set(V,pe,we,Te),Z.scissor(R.copy(te).multiplyScalar(F).round())},this.getScissorTest=function(){return Y},this.setScissorTest=function(V){Z.setScissorTest(Y=V)},this.setOpaqueSort=function(V){W=V},this.setTransparentSort=function(V){N=V},this.getClearColor=function(V){return V.copy(ye.getClearColor())},this.setClearColor=function(){ye.setClearColor(...arguments)},this.getClearAlpha=function(){return ye.getClearAlpha()},this.setClearAlpha=function(){ye.setClearAlpha(...arguments)},this.clear=function(V=!0,pe=!0,we=!0){let Te=0;if(V){let me=!1;if(T!==null){let Ue=T.texture.format;me=Ue===qh||Ue===Xh||Ue===Vc}if(me){let Ue=T.texture.type,He=Ue===wi||Ue===Br||Ue===ia||Ue===ra||Ue===Vh||Ue===Gh,Xe=ye.getClearColor(),We=ye.getClearAlpha(),Qe=Xe.r,tt=Xe.g,$e=Xe.b;He?(v[0]=Qe,v[1]=tt,v[2]=$e,v[3]=We,B.clearBufferuiv(B.COLOR,0,v)):(g[0]=Qe,g[1]=tt,g[2]=$e,g[3]=We,B.clearBufferiv(B.COLOR,0,g))}else Te|=B.COLOR_BUFFER_BIT}pe&&(Te|=B.DEPTH_BUFFER_BIT),we&&(Te|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear(Te)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",fe,!1),t.removeEventListener("webglcontextrestored",Ee,!1),t.removeEventListener("webglcontextcreationerror",Se,!1),ye.dispose(),J.dispose(),de.dispose(),re.dispose(),le.dispose(),_e.dispose(),X.dispose(),De.dispose(),Me.dispose(),ee.dispose(),ae.dispose(),ae.removeEventListener("sessionstart",Et),ae.removeEventListener("sessionend",hi),qi.stop()};function fe(V){V.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function Ee(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let V=ie.autoReset,pe=be.enabled,we=be.autoUpdate,Te=be.needsUpdate,me=be.type;G(),ie.autoReset=V,be.enabled=pe,be.autoUpdate=we,be.needsUpdate=Te,be.type=me}function Se(V){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",V.statusMessage)}function xe(V){let pe=V.target;pe.removeEventListener("dispose",xe),Ie(pe)}function Ie(V){Ve(V),re.remove(V)}function Ve(V){let pe=re.get(V).programs;pe!==void 0&&(pe.forEach(function(we){ee.releaseProgram(we)}),V.isShaderMaterial&&ee.releaseShaderCache(V))}this.renderBufferDirect=function(V,pe,we,Te,me,Ue){pe===null&&(pe=ve);let He=me.isMesh&&me.matrixWorld.determinant()<0,Xe=Mr(V,pe,we,Te,me);Z.setMaterial(Te,He);let We=we.index,Qe=1;if(Te.wireframe===!0){if(We=I.getWireframeAttribute(we),We===void 0)return;Qe=2}let tt=we.drawRange,$e=we.attributes.position,dt=tt.start*Qe,St=(tt.start+tt.count)*Qe;Ue!==null&&(dt=Math.max(dt,Ue.start*Qe),St=Math.min(St,(Ue.start+Ue.count)*Qe)),We!==null?(dt=Math.max(dt,0),St=Math.min(St,We.count)):$e!=null&&(dt=Math.max(dt,0),St=Math.min(St,$e.count));let Qt=St-dt;if(Qt<0||Qt===1/0)return;De.setup(me,Te,Xe,we,We);let Ft,Ct=Ce;if(We!==null&&(Ft=L.get(We),Ct=Ne,Ct.setIndex(Ft)),me.isMesh)Te.wireframe===!0?(Z.setLineWidth(Te.wireframeLinewidth*Le()),Ct.setMode(B.LINES)):Ct.setMode(B.TRIANGLES);else if(me.isLine){let je=Te.linewidth;je===void 0&&(je=1),Z.setLineWidth(je*Le()),me.isLineSegments?Ct.setMode(B.LINES):me.isLineLoop?Ct.setMode(B.LINE_LOOP):Ct.setMode(B.LINE_STRIP)}else me.isPoints?Ct.setMode(B.POINTS):me.isSprite&&Ct.setMode(B.TRIANGLES);if(me.isBatchedMesh)if(me._multiDrawInstances!==null)Xo("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ct.renderMultiDrawInstances(me._multiDrawStarts,me._multiDrawCounts,me._multiDrawCount,me._multiDrawInstances);else if(q.get("WEBGL_multi_draw"))Ct.renderMultiDraw(me._multiDrawStarts,me._multiDrawCounts,me._multiDrawCount);else{let je=me._multiDrawStarts,Gt=me._multiDrawCounts,_t=me._multiDrawCount,di=We?L.get(We).bytesPerElement:1,To=re.get(Te).currentProgram.getUniforms();for(let pi=0;pi<_t;pi++)To.setValue(B,"_gl_DrawID",pi),Ct.render(je[pi]/di,Gt[pi])}else if(me.isInstancedMesh)Ct.renderInstances(dt,Qt,me.count);else if(we.isInstancedBufferGeometry){let je=we._maxInstanceCount!==void 0?we._maxInstanceCount:1/0,Gt=Math.min(we.instanceCount,je);Ct.renderInstances(dt,Qt,Gt)}else Ct.render(dt,Qt)};function st(V,pe,we){V.transparent===!0&&V.side===En&&V.forceSinglePass===!1?(V.side=gn,V.needsUpdate=!0,Ci(V,pe,we),V.side=Ir,V.needsUpdate=!0,Ci(V,pe,we),V.side=En):Ci(V,pe,we)}this.compile=function(V,pe,we=null){we===null&&(we=V),f=de.get(we),f.init(pe),x.push(f),we.traverseVisible(function(me){me.isLight&&me.layers.test(pe.layers)&&(f.pushLight(me),me.castShadow&&f.pushShadow(me))}),V!==we&&V.traverseVisible(function(me){me.isLight&&me.layers.test(pe.layers)&&(f.pushLight(me),me.castShadow&&f.pushShadow(me))}),f.setupLights();let Te=new Set;return V.traverse(function(me){if(!(me.isMesh||me.isPoints||me.isLine||me.isSprite))return;let Ue=me.material;if(Ue)if(Array.isArray(Ue))for(let He=0;He<Ue.length;He++){let Xe=Ue[He];st(Xe,we,me),Te.add(Xe)}else st(Ue,we,me),Te.add(Ue)}),f=x.pop(),Te},this.compileAsync=function(V,pe,we=null){let Te=this.compile(V,pe,we);return new Promise(me=>{function Ue(){if(Te.forEach(function(He){re.get(He).currentProgram.isReady()&&Te.delete(He)}),Te.size===0){me(V);return}setTimeout(Ue,10)}q.get("KHR_parallel_shader_compile")!==null?Ue():setTimeout(Ue,10)})};let qe=null;function Mt(V){qe&&qe(V)}function Et(){qi.stop()}function hi(){qi.start()}let qi=new x1;qi.setAnimationLoop(Mt),typeof self<"u"&&qi.setContext(self),this.setAnimationLoop=function(V){qe=V,ae.setAnimationLoop(V),V===null?qi.stop():qi.start()},ae.addEventListener("sessionstart",Et),ae.addEventListener("sessionend",hi),this.render=function(V,pe){if(pe!==void 0&&pe.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),pe.parent===null&&pe.matrixWorldAutoUpdate===!0&&pe.updateMatrixWorld(),ae.enabled===!0&&ae.isPresenting===!0&&(ae.cameraAutoUpdate===!0&&ae.updateCamera(pe),pe=ae.getCamera()),V.isScene===!0&&V.onBeforeRender(y,V,pe,T),f=de.get(V,x.length),f.init(pe),x.push(f),K.multiplyMatrices(pe.projectionMatrix,pe.matrixWorldInverse),O.setFromProjectionMatrix(K,Ni,pe.reversedDepth),$=this.localClippingEnabled,ne=ce.init(this.clippingPlanes,$),m=J.get(V,_.length),m.init(),_.push(m),ae.enabled===!0&&ae.isPresenting===!0){let Ue=y.xr.getDepthSensingMesh();Ue!==null&&Jr(Ue,pe,-1/0,y.sortObjects)}Jr(V,pe,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(W,N),Re=ae.enabled===!1||ae.isPresenting===!1||ae.hasDepthSensing()===!1,Re&&ye.addToRenderList(m,V),this.info.render.frame++,ne===!0&&ce.beginShadows();let we=f.state.shadowsArray;be.render(we,V,pe),ne===!0&&ce.endShadows(),this.info.autoReset===!0&&this.info.reset();let Te=m.opaque,me=m.transmissive;if(f.setupLights(),pe.isArrayCamera){let Ue=pe.cameras;if(me.length>0)for(let He=0,Xe=Ue.length;He<Xe;He++){let We=Ue[He];hn(Te,me,V,We)}Re&&ye.render(V);for(let He=0,Xe=Ue.length;He<Xe;He++){let We=Ue[He];Us(m,V,We,We.viewport)}}else me.length>0&&hn(Te,me,V,pe),Re&&ye.render(V),Us(m,V,pe);T!==null&&w===0&&(se.updateMultisampleRenderTarget(T),se.updateRenderTargetMipmap(T)),V.isScene===!0&&V.onAfterRender(y,V,pe),De.resetDefaultState(),S=-1,E=null,x.pop(),x.length>0?(f=x[x.length-1],ne===!0&&ce.setGlobalState(y.clippingPlanes,f.state.camera)):f=null,_.pop(),_.length>0?m=_[_.length-1]:m=null};function Jr(V,pe,we,Te){if(V.visible===!1)return;if(V.layers.test(pe.layers)){if(V.isGroup)we=V.renderOrder;else if(V.isLOD)V.autoUpdate===!0&&V.update(pe);else if(V.isLight)f.pushLight(V),V.castShadow&&f.pushShadow(V);else if(V.isSprite){if(!V.frustumCulled||O.intersectsSprite(V)){Te&&ge.setFromMatrixPosition(V.matrixWorld).applyMatrix4(K);let He=X.update(V),Xe=V.material;Xe.visible&&m.push(V,He,Xe,we,ge.z,null)}}else if((V.isMesh||V.isLine||V.isPoints)&&(!V.frustumCulled||O.intersectsObject(V))){let He=X.update(V),Xe=V.material;if(Te&&(V.boundingSphere!==void 0?(V.boundingSphere===null&&V.computeBoundingSphere(),ge.copy(V.boundingSphere.center)):(He.boundingSphere===null&&He.computeBoundingSphere(),ge.copy(He.boundingSphere.center)),ge.applyMatrix4(V.matrixWorld).applyMatrix4(K)),Array.isArray(Xe)){let We=He.groups;for(let Qe=0,tt=We.length;Qe<tt;Qe++){let $e=We[Qe],dt=Xe[$e.materialIndex];dt&&dt.visible&&m.push(V,He,dt,we,ge.z,$e)}}else Xe.visible&&m.push(V,He,Xe,we,ge.z,null)}}let Ue=V.children;for(let He=0,Xe=Ue.length;He<Xe;He++)Jr(Ue[He],pe,we,Te)}function Us(V,pe,we,Te){let me=V.opaque,Ue=V.transmissive,He=V.transparent;f.setupLightsView(we),ne===!0&&ce.setGlobalState(y.clippingPlanes,we),Te&&Z.viewport(A.copy(Te)),me.length>0&&Vt(me,pe,we),Ue.length>0&&Vt(Ue,pe,we),He.length>0&&Vt(He,pe,we),Z.buffers.depth.setTest(!0),Z.buffers.depth.setMask(!0),Z.buffers.color.setMask(!0),Z.setPolygonOffset(!1)}function hn(V,pe,we,Te){if((we.isScene===!0?we.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[Te.id]===void 0&&(f.state.transmissionRenderTarget[Te.id]=new sn(1,1,{generateMipmaps:!0,type:q.has("EXT_color_buffer_half_float")||q.has("EXT_color_buffer_float")?lr:wi,minFilter:It,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:vt.workingColorSpace}));let Ue=f.state.transmissionRenderTarget[Te.id],He=Te.viewport||A;Ue.setSize(He.z*y.transmissionResolutionScale,He.w*y.transmissionResolutionScale);let Xe=y.getRenderTarget(),We=y.getActiveCubeFace(),Qe=y.getActiveMipmapLevel();y.setRenderTarget(Ue),y.getClearColor(C),D=y.getClearAlpha(),D<1&&y.setClearColor(16777215,.5),y.clear(),Re&&ye.render(we);let tt=y.toneMapping;y.toneMapping=Nr;let $e=Te.viewport;if(Te.viewport!==void 0&&(Te.viewport=void 0),f.setupLightsView(Te),ne===!0&&ce.setGlobalState(y.clippingPlanes,Te),Vt(V,we,Te),se.updateMultisampleRenderTarget(Ue),se.updateRenderTargetMipmap(Ue),q.has("WEBGL_multisampled_render_to_texture")===!1){let dt=!1;for(let St=0,Qt=pe.length;St<Qt;St++){let Ft=pe[St],Ct=Ft.object,je=Ft.geometry,Gt=Ft.material,_t=Ft.group;if(Gt.side===En&&Ct.layers.test(Te.layers)){let di=Gt.side;Gt.side=gn,Gt.needsUpdate=!0,ui(Ct,we,Te,je,Gt,_t),Gt.side=di,Gt.needsUpdate=!0,dt=!0}}dt===!0&&(se.updateMultisampleRenderTarget(Ue),se.updateRenderTargetMipmap(Ue))}y.setRenderTarget(Xe,We,Qe),y.setClearColor(C,D),$e!==void 0&&(Te.viewport=$e),y.toneMapping=tt}function Vt(V,pe,we){let Te=pe.isScene===!0?pe.overrideMaterial:null;for(let me=0,Ue=V.length;me<Ue;me++){let He=V[me],Xe=He.object,We=He.geometry,Qe=He.group,tt=He.material;tt.allowOverride===!0&&Te!==null&&(tt=Te),Xe.layers.test(we.layers)&&ui(Xe,pe,we,We,tt,Qe)}}function ui(V,pe,we,Te,me,Ue){V.onBeforeRender(y,pe,we,Te,me,Ue),V.modelViewMatrix.multiplyMatrices(we.matrixWorldInverse,V.matrixWorld),V.normalMatrix.getNormalMatrix(V.modelViewMatrix),me.onBeforeRender(y,pe,we,Te,V,Ue),me.transparent===!0&&me.side===En&&me.forceSinglePass===!1?(me.side=gn,me.needsUpdate=!0,y.renderBufferDirect(we,pe,Te,me,V,Ue),me.side=Ir,me.needsUpdate=!0,y.renderBufferDirect(we,pe,Te,me,V,Ue),me.side=En):y.renderBufferDirect(we,pe,Te,me,V,Ue),V.onAfterRender(y,pe,we,Te,me,Ue)}function Ci(V,pe,we){pe.isScene!==!0&&(pe=ve);let Te=re.get(V),me=f.state.lights,Ue=f.state.shadowsArray,He=me.state.version,Xe=ee.getParameters(V,me.state,Ue,pe,we),We=ee.getProgramCacheKey(Xe),Qe=Te.programs;Te.environment=V.isMeshStandardMaterial?pe.environment:null,Te.fog=pe.fog,Te.envMap=(V.isMeshStandardMaterial?_e:le).get(V.envMap||Te.environment),Te.envMapRotation=Te.environment!==null&&V.envMap===null?pe.environmentRotation:V.envMapRotation,Qe===void 0&&(V.addEventListener("dispose",xe),Qe=new Map,Te.programs=Qe);let tt=Qe.get(We);if(tt!==void 0){if(Te.currentProgram===tt&&Te.lightsStateVersion===He)return Yi(V,Xe),tt}else Xe.uniforms=ee.getUniforms(V),V.onBeforeCompile(Xe,y),tt=ee.acquireProgram(Xe,We),Qe.set(We,tt),Te.uniforms=Xe.uniforms;let $e=Te.uniforms;return(!V.isShaderMaterial&&!V.isRawShaderMaterial||V.clipping===!0)&&($e.clippingPlanes=ce.uniform),Yi(V,Xe),Te.needsLights=Pi(V),Te.lightsStateVersion=He,Te.needsLights&&($e.ambientLightColor.value=me.state.ambient,$e.lightProbe.value=me.state.probe,$e.directionalLights.value=me.state.directional,$e.directionalLightShadows.value=me.state.directionalShadow,$e.spotLights.value=me.state.spot,$e.spotLightShadows.value=me.state.spotShadow,$e.rectAreaLights.value=me.state.rectArea,$e.ltc_1.value=me.state.rectAreaLTC1,$e.ltc_2.value=me.state.rectAreaLTC2,$e.pointLights.value=me.state.point,$e.pointLightShadows.value=me.state.pointShadow,$e.hemisphereLights.value=me.state.hemi,$e.directionalShadowMap.value=me.state.directionalShadowMap,$e.directionalShadowMatrix.value=me.state.directionalShadowMatrix,$e.spotShadowMap.value=me.state.spotShadowMap,$e.spotLightMatrix.value=me.state.spotLightMatrix,$e.spotLightMap.value=me.state.spotLightMap,$e.pointShadowMap.value=me.state.pointShadowMap,$e.pointShadowMatrix.value=me.state.pointShadowMatrix),Te.currentProgram=tt,Te.uniformsList=null,tt}function Ii(V){if(V.uniformsList===null){let pe=V.currentProgram.getUniforms();V.uniformsList=la.seqWithValue(pe.seq,V.uniforms)}return V.uniformsList}function Yi(V,pe){let we=re.get(V);we.outputColorSpace=pe.outputColorSpace,we.batching=pe.batching,we.batchingColor=pe.batchingColor,we.instancing=pe.instancing,we.instancingColor=pe.instancingColor,we.instancingMorph=pe.instancingMorph,we.skinning=pe.skinning,we.morphTargets=pe.morphTargets,we.morphNormals=pe.morphNormals,we.morphColors=pe.morphColors,we.morphTargetsCount=pe.morphTargetsCount,we.numClippingPlanes=pe.numClippingPlanes,we.numIntersection=pe.numClipIntersection,we.vertexAlphas=pe.vertexAlphas,we.vertexTangents=pe.vertexTangents,we.toneMapping=pe.toneMapping}function Mr(V,pe,we,Te,me){pe.isScene!==!0&&(pe=ve),se.resetTextureUnits();let Ue=pe.fog,He=Te.isMeshStandardMaterial?pe.environment:null,Xe=T===null?y.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:qs,We=(Te.isMeshStandardMaterial?_e:le).get(Te.envMap||He),Qe=Te.vertexColors===!0&&!!we.attributes.color&&we.attributes.color.itemSize===4,tt=!!we.attributes.tangent&&(!!Te.normalMap||Te.anisotropy>0),$e=!!we.morphAttributes.position,dt=!!we.morphAttributes.normal,St=!!we.morphAttributes.color,Qt=Nr;Te.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(Qt=y.toneMapping);let Ft=we.morphAttributes.position||we.morphAttributes.normal||we.morphAttributes.color,Ct=Ft!==void 0?Ft.length:0,je=re.get(Te),Gt=f.state.lights;if(ne===!0&&($===!0||V!==E)){let Vn=V===E&&Te.id===S;ce.setState(Te,V,Vn)}let _t=!1;Te.version===je.__version?(je.needsLights&&je.lightsStateVersion!==Gt.state.version||je.outputColorSpace!==Xe||me.isBatchedMesh&&je.batching===!1||!me.isBatchedMesh&&je.batching===!0||me.isBatchedMesh&&je.batchingColor===!0&&me.colorTexture===null||me.isBatchedMesh&&je.batchingColor===!1&&me.colorTexture!==null||me.isInstancedMesh&&je.instancing===!1||!me.isInstancedMesh&&je.instancing===!0||me.isSkinnedMesh&&je.skinning===!1||!me.isSkinnedMesh&&je.skinning===!0||me.isInstancedMesh&&je.instancingColor===!0&&me.instanceColor===null||me.isInstancedMesh&&je.instancingColor===!1&&me.instanceColor!==null||me.isInstancedMesh&&je.instancingMorph===!0&&me.morphTexture===null||me.isInstancedMesh&&je.instancingMorph===!1&&me.morphTexture!==null||je.envMap!==We||Te.fog===!0&&je.fog!==Ue||je.numClippingPlanes!==void 0&&(je.numClippingPlanes!==ce.numPlanes||je.numIntersection!==ce.numIntersection)||je.vertexAlphas!==Qe||je.vertexTangents!==tt||je.morphTargets!==$e||je.morphNormals!==dt||je.morphColors!==St||je.toneMapping!==Qt||je.morphTargetsCount!==Ct)&&(_t=!0):(_t=!0,je.__version=Te.version);let di=je.currentProgram;_t===!0&&(di=Ci(Te,pe,me));let To=!1,pi=!1,Ja=!1,Wt=di.getUniforms(),Li=je.uniforms;if(Z.useProgram(di.program)&&(To=!0,pi=!0,Ja=!0),Te.id!==S&&(S=Te.id,pi=!0),To||E!==V){Z.buffers.depth.getReversed()&&V.reversedDepth!==!0&&(V._reversedDepth=!0,V.updateProjectionMatrix()),Wt.setValue(B,"projectionMatrix",V.projectionMatrix),Wt.setValue(B,"viewMatrix",V.matrixWorldInverse);let Qn=Wt.map.cameraPosition;Qn!==void 0&&Qn.setValue(B,ue.setFromMatrixPosition(V.matrixWorld)),Q.logarithmicDepthBuffer&&Wt.setValue(B,"logDepthBufFC",2/(Math.log(V.far+1)/Math.LN2)),(Te.isMeshPhongMaterial||Te.isMeshToonMaterial||Te.isMeshLambertMaterial||Te.isMeshBasicMaterial||Te.isMeshStandardMaterial||Te.isShaderMaterial)&&Wt.setValue(B,"isOrthographic",V.isOrthographicCamera===!0),E!==V&&(E=V,pi=!0,Ja=!0)}if(me.isSkinnedMesh){Wt.setOptional(B,me,"bindMatrix"),Wt.setOptional(B,me,"bindMatrixInverse");let Vn=me.skeleton;Vn&&(Vn.boneTexture===null&&Vn.computeBoneTexture(),Wt.setValue(B,"boneTexture",Vn.boneTexture,se))}me.isBatchedMesh&&(Wt.setOptional(B,me,"batchingTexture"),Wt.setValue(B,"batchingTexture",me._matricesTexture,se),Wt.setOptional(B,me,"batchingIdTexture"),Wt.setValue(B,"batchingIdTexture",me._indirectTexture,se),Wt.setOptional(B,me,"batchingColorTexture"),me._colorsTexture!==null&&Wt.setValue(B,"batchingColorTexture",me._colorsTexture,se));let Di=we.morphAttributes;if((Di.position!==void 0||Di.normal!==void 0||Di.color!==void 0)&&he.update(me,we,di),(pi||je.receiveShadow!==me.receiveShadow)&&(je.receiveShadow=me.receiveShadow,Wt.setValue(B,"receiveShadow",me.receiveShadow)),Te.isMeshGouraudMaterial&&Te.envMap!==null&&(Li.envMap.value=We,Li.flipEnvMap.value=We.isCubeTexture&&We.isRenderTargetTexture===!1?-1:1),Te.isMeshStandardMaterial&&Te.envMap===null&&pe.environment!==null&&(Li.envMapIntensity.value=pe.environmentIntensity),pi&&(Wt.setValue(B,"toneMappingExposure",y.toneMappingExposure),je.needsLights&&jr(Li,Ja),Ue&&Te.fog===!0&&oe.refreshFogUniforms(Li,Ue),oe.refreshMaterialUniforms(Li,Te,F,k,f.state.transmissionRenderTarget[V.id]),la.upload(B,Ii(je),Li,se)),Te.isShaderMaterial&&Te.uniformsNeedUpdate===!0&&(la.upload(B,Ii(je),Li,se),Te.uniformsNeedUpdate=!1),Te.isSpriteMaterial&&Wt.setValue(B,"center",me.center),Wt.setValue(B,"modelViewMatrix",me.modelViewMatrix),Wt.setValue(B,"normalMatrix",me.normalMatrix),Wt.setValue(B,"modelMatrix",me.matrixWorld),Te.isShaderMaterial||Te.isRawShaderMaterial){let Vn=Te.uniformsGroups;for(let Qn=0,kf=Vn.length;Qn<kf;Qn++){let Ns=Vn[Qn];Me.update(Ns,di),Me.bind(Ns,di)}}return di}function jr(V,pe){V.ambientLightColor.needsUpdate=pe,V.lightProbe.needsUpdate=pe,V.directionalLights.needsUpdate=pe,V.directionalLightShadows.needsUpdate=pe,V.pointLights.needsUpdate=pe,V.pointLightShadows.needsUpdate=pe,V.spotLights.needsUpdate=pe,V.spotLightShadows.needsUpdate=pe,V.rectAreaLights.needsUpdate=pe,V.hemisphereLights.needsUpdate=pe}function Pi(V){return V.isMeshLambertMaterial||V.isMeshToonMaterial||V.isMeshPhongMaterial||V.isMeshStandardMaterial||V.isShadowMaterial||V.isShaderMaterial&&V.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(V,pe,we){let Te=re.get(V);Te.__autoAllocateDepthBuffer=V.resolveDepthBuffer===!1,Te.__autoAllocateDepthBuffer===!1&&(Te.__useRenderToTexture=!1),re.get(V.texture).__webglTexture=pe,re.get(V.depthTexture).__webglTexture=Te.__autoAllocateDepthBuffer?void 0:we,Te.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(V,pe){let we=re.get(V);we.__webglFramebuffer=pe,we.__useDefaultFramebuffer=pe===void 0};let fi=B.createFramebuffer();this.setRenderTarget=function(V,pe=0,we=0){T=V,b=pe,w=we;let Te=!0,me=null,Ue=!1,He=!1;if(V){let We=re.get(V);if(We.__useDefaultFramebuffer!==void 0)Z.bindFramebuffer(B.FRAMEBUFFER,null),Te=!1;else if(We.__webglFramebuffer===void 0)se.setupRenderTarget(V);else if(We.__hasExternalTextures)se.rebindTextures(V,re.get(V.texture).__webglTexture,re.get(V.depthTexture).__webglTexture);else if(V.depthBuffer){let $e=V.depthTexture;if(We.__boundDepthTexture!==$e){if($e!==null&&re.has($e)&&(V.width!==$e.image.width||V.height!==$e.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");se.setupDepthRenderbuffer(V)}}let Qe=V.texture;(Qe.isData3DTexture||Qe.isDataArrayTexture||Qe.isCompressedArrayTexture)&&(He=!0);let tt=re.get(V).__webglFramebuffer;V.isWebGLCubeRenderTarget?(Array.isArray(tt[pe])?me=tt[pe][we]:me=tt[pe],Ue=!0):V.samples>0&&se.useMultisampledRTT(V)===!1?me=re.get(V).__webglMultisampledFramebuffer:Array.isArray(tt)?me=tt[we]:me=tt,A.copy(V.viewport),R.copy(V.scissor),P=V.scissorTest}else A.copy(z).multiplyScalar(F).floor(),R.copy(te).multiplyScalar(F).floor(),P=Y;if(we!==0&&(me=fi),Z.bindFramebuffer(B.FRAMEBUFFER,me)&&Te&&Z.drawBuffers(V,me),Z.viewport(A),Z.scissor(R),Z.setScissorTest(P),Ue){let We=re.get(V.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+pe,We.__webglTexture,we)}else if(He){let We=pe;for(let Qe=0;Qe<V.textures.length;Qe++){let tt=re.get(V.textures[Qe]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Qe,tt.__webglTexture,we,We)}}else if(V!==null&&we!==0){let We=re.get(V.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,We.__webglTexture,we)}S=-1},this.readRenderTargetPixels=function(V,pe,we,Te,me,Ue,He,Xe=0){if(!(V&&V.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let We=re.get(V).__webglFramebuffer;if(V.isWebGLCubeRenderTarget&&He!==void 0&&(We=We[He]),We){Z.bindFramebuffer(B.FRAMEBUFFER,We);try{let Qe=V.textures[Xe],tt=Qe.format,$e=Qe.type;if(!Q.textureFormatReadable(tt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Q.textureTypeReadable($e)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}pe>=0&&pe<=V.width-Te&&we>=0&&we<=V.height-me&&(V.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Xe),B.readPixels(pe,we,Te,me,Be.convert(tt),Be.convert($e),Ue))}finally{let Qe=T!==null?re.get(T).__webglFramebuffer:null;Z.bindFramebuffer(B.FRAMEBUFFER,Qe)}}},this.readRenderTargetPixelsAsync=async function(V,pe,we,Te,me,Ue,He,Xe=0){if(!(V&&V.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let We=re.get(V).__webglFramebuffer;if(V.isWebGLCubeRenderTarget&&He!==void 0&&(We=We[He]),We)if(pe>=0&&pe<=V.width-Te&&we>=0&&we<=V.height-me){Z.bindFramebuffer(B.FRAMEBUFFER,We);let Qe=V.textures[Xe],tt=Qe.format,$e=Qe.type;if(!Q.textureFormatReadable(tt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Q.textureTypeReadable($e))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let dt=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,dt),B.bufferData(B.PIXEL_PACK_BUFFER,Ue.byteLength,B.STREAM_READ),V.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Xe),B.readPixels(pe,we,Te,me,Be.convert(tt),Be.convert($e),0);let St=T!==null?re.get(T).__webglFramebuffer:null;Z.bindFramebuffer(B.FRAMEBUFFER,St);let Qt=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Vm(B,Qt,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,dt),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,Ue),B.deleteBuffer(dt),B.deleteSync(Qt),Ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(V,pe=null,we=0){let Te=Math.pow(2,-we),me=Math.floor(V.image.width*Te),Ue=Math.floor(V.image.height*Te),He=pe!==null?pe.x:0,Xe=pe!==null?pe.y:0;se.setTexture2D(V,0),B.copyTexSubImage2D(B.TEXTURE_2D,we,0,0,He,Xe,me,Ue),Z.unbindTexture()};let Ka=B.createFramebuffer(),Cl=B.createFramebuffer();this.copyTextureToTexture=function(V,pe,we=null,Te=null,me=0,Ue=null){Ue===null&&(me!==0?(Xo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Ue=me,me=0):Ue=0);let He,Xe,We,Qe,tt,$e,dt,St,Qt,Ft=V.isCompressedTexture?V.mipmaps[Ue]:V.image;if(we!==null)He=we.max.x-we.min.x,Xe=we.max.y-we.min.y,We=we.isBox3?we.max.z-we.min.z:1,Qe=we.min.x,tt=we.min.y,$e=we.isBox3?we.min.z:0;else{let Di=Math.pow(2,-me);He=Math.floor(Ft.width*Di),Xe=Math.floor(Ft.height*Di),V.isDataArrayTexture?We=Ft.depth:V.isData3DTexture?We=Math.floor(Ft.depth*Di):We=1,Qe=0,tt=0,$e=0}Te!==null?(dt=Te.x,St=Te.y,Qt=Te.z):(dt=0,St=0,Qt=0);let Ct=Be.convert(pe.format),je=Be.convert(pe.type),Gt;pe.isData3DTexture?(se.setTexture3D(pe,0),Gt=B.TEXTURE_3D):pe.isDataArrayTexture||pe.isCompressedArrayTexture?(se.setTexture2DArray(pe,0),Gt=B.TEXTURE_2D_ARRAY):(se.setTexture2D(pe,0),Gt=B.TEXTURE_2D),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,pe.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,pe.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,pe.unpackAlignment);let _t=B.getParameter(B.UNPACK_ROW_LENGTH),di=B.getParameter(B.UNPACK_IMAGE_HEIGHT),To=B.getParameter(B.UNPACK_SKIP_PIXELS),pi=B.getParameter(B.UNPACK_SKIP_ROWS),Ja=B.getParameter(B.UNPACK_SKIP_IMAGES);B.pixelStorei(B.UNPACK_ROW_LENGTH,Ft.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Ft.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,Qe),B.pixelStorei(B.UNPACK_SKIP_ROWS,tt),B.pixelStorei(B.UNPACK_SKIP_IMAGES,$e);let Wt=V.isDataArrayTexture||V.isData3DTexture,Li=pe.isDataArrayTexture||pe.isData3DTexture;if(V.isDepthTexture){let Di=re.get(V),Vn=re.get(pe),Qn=re.get(Di.__renderTarget),kf=re.get(Vn.__renderTarget);Z.bindFramebuffer(B.READ_FRAMEBUFFER,Qn.__webglFramebuffer),Z.bindFramebuffer(B.DRAW_FRAMEBUFFER,kf.__webglFramebuffer);for(let Ns=0;Ns<We;Ns++)Wt&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,re.get(V).__webglTexture,me,$e+Ns),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,re.get(pe).__webglTexture,Ue,Qt+Ns)),B.blitFramebuffer(Qe,tt,He,Xe,dt,St,He,Xe,B.DEPTH_BUFFER_BIT,B.NEAREST);Z.bindFramebuffer(B.READ_FRAMEBUFFER,null),Z.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(me!==0||V.isRenderTargetTexture||re.has(V)){let Di=re.get(V),Vn=re.get(pe);Z.bindFramebuffer(B.READ_FRAMEBUFFER,Ka),Z.bindFramebuffer(B.DRAW_FRAMEBUFFER,Cl);for(let Qn=0;Qn<We;Qn++)Wt?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Di.__webglTexture,me,$e+Qn):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Di.__webglTexture,me),Li?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Vn.__webglTexture,Ue,Qt+Qn):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Vn.__webglTexture,Ue),me!==0?B.blitFramebuffer(Qe,tt,He,Xe,dt,St,He,Xe,B.COLOR_BUFFER_BIT,B.NEAREST):Li?B.copyTexSubImage3D(Gt,Ue,dt,St,Qt+Qn,Qe,tt,He,Xe):B.copyTexSubImage2D(Gt,Ue,dt,St,Qe,tt,He,Xe);Z.bindFramebuffer(B.READ_FRAMEBUFFER,null),Z.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Li?V.isDataTexture||V.isData3DTexture?B.texSubImage3D(Gt,Ue,dt,St,Qt,He,Xe,We,Ct,je,Ft.data):pe.isCompressedArrayTexture?B.compressedTexSubImage3D(Gt,Ue,dt,St,Qt,He,Xe,We,Ct,Ft.data):B.texSubImage3D(Gt,Ue,dt,St,Qt,He,Xe,We,Ct,je,Ft):V.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,Ue,dt,St,He,Xe,Ct,je,Ft.data):V.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,Ue,dt,St,Ft.width,Ft.height,Ct,Ft.data):B.texSubImage2D(B.TEXTURE_2D,Ue,dt,St,He,Xe,Ct,je,Ft);B.pixelStorei(B.UNPACK_ROW_LENGTH,_t),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,di),B.pixelStorei(B.UNPACK_SKIP_PIXELS,To),B.pixelStorei(B.UNPACK_SKIP_ROWS,pi),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Ja),Ue===0&&pe.generateMipmaps&&B.generateMipmap(Gt),Z.unbindTexture()},this.initRenderTarget=function(V){re.get(V).__webglFramebuffer===void 0&&se.setupRenderTarget(V)},this.initTexture=function(V){V.isCubeTexture?se.setTextureCube(V,0):V.isData3DTexture?se.setTexture3D(V,0):V.isDataArrayTexture||V.isCompressedArrayTexture?se.setTexture2DArray(V,0):se.setTexture2D(V,0),Z.unbindTexture()},this.resetState=function(){b=0,w=0,T=null,Z.reset(),De.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ni}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=vt._getDrawingBufferColorSpace(e),t.unpackColorSpace=vt._getUnpackColorSpace()}};var fp=`
  const float TANGENT = .1743, CURVE = .031331, RADIUS = 985., HEIGHT = 15.43;
  const float THETA = 1.39561, SPREAD = 1.45, BACK = .17;

  float groundDistance(float along, float flatness) {
    float root = sqrt(max(0., along * along - CURVE * flatness * flatness));
    return CURVE * RADIUS * flatness / (along + root);
  }
`,w1=`
  uvec3 scramble(uvec3 v) {
    v = v * 1664525u + 1013904223u;
    v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y;
    v ^= v >> 16u;
    v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y;
    return v;
  }
  vec3 random3(ivec3 p) { return vec3(scramble(uvec3(p + 40000)) >> 8u) / 16777216.; }
`,VM=`
  uniform float layer;
  ${w1}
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
`,S1=`
  uniform highp sampler3D noise;
  float soft(vec2 p, float slice) { return textureLod(noise, vec3(p * .25, slice), 0.).a * 2. - 1.; }
`,T1=`
  const vec2 REACH = vec2(380., 260.), CORNER = vec2(-190., -70.);
`,GM=`
  uniform vec2 size;
  ${S1}
  ${T1}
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
`,A1=`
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
`,WM=`
  uniform sampler2D weather;
  uniform highp sampler3D noise;
  ${fp}
  ${A1}
  ${T1}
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
`,XM=`
  ${fp}
  ${A1}
  ${w1}
  ${S1}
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
`,qM=`
  varying vec3 ray;
  void main() {
    // Reconstruct the world direction without camera translation or a far-plane scale.
    vec2 xy = (position.xy + projectionMatrix[2].xy) /
              vec2(projectionMatrix[0].x, projectionMatrix[1].y);
    ray = vec3(xy, -1.0) * mat3(viewMatrix);
    gl_Position = vec4(position.xy, 1.0, 1.0);
  }
`,YM=`
  uniform sampler2D clouds, surface;
  uniform float seconds, night, turn;
  uniform vec3 sun;
  uniform vec3 strike;
  varying vec3 ray;
  ${fp}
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
`,ZM="void main() { gl_Position = vec4(position.xy, 0., 1.); }";function $M(n,e,t){let i=new Ji,r=new Fr,s=new ze(new rt(2,2));s.frustumCulled=!1,i.add(s);let o=n.getRenderTarget(),a=n.getActiveCubeFace(),c=n.getActiveMipmapLevel(),l=n.shadowMap.autoUpdate;n.shadowMap.autoUpdate=!1;let h=[s.geometry],u={depthBuffer:!1,type:wi},d={...u,minFilter:It,magFilter:Tt};function p(R,P,C={}){let D=new xt({vertexShader:ZM,fragmentShader:R,uniforms:P,defines:C,depthTest:!1,depthWrite:!1});return h.push(D),D}function v(R,P,C=!0,D=0){s.material=P,R.texture.generateMipmaps=C&&R.texture.minFilter===It,n.setRenderTarget(R,D),n.render(i,r)}let g=64,m=g.toFixed(1),f={value:0},_=new xc(g,g,g,d);_.texture.wrapS=_.texture.wrapT=_.texture.wrapR=rn;let x=p(VM,{layer:f},{SIZE:m});for(let R=0;R<g;R++)f.value=R,v(_,x,R===g-1,R);let y={value:_.texture},M=new sn(1024,704,u);v(M,p(GM,{noise:y,size:{value:new Ae(1024,704)}})),h.push(_,M);let b=e*2,w=Math.round(e*1.17),T=new sn(b,w,d),S=new sn(b,w,{...d,format:hr});v(S,p(XM,{noise:y,extent:{value:e}}));let E=p(WM,{noise:y,weather:{value:M.texture},extent:{value:e}},{SIZE:m,STEPS:t}),A=8;T.scissorTest=!0;for(let R=0;R<A;R++){let P=Math.floor(w*R/A);T.scissor.set(0,P,b,Math.floor(w*(R+1)/A)-P),v(T,E,R===A-1),n.getContext().flush()}n.setRenderTarget(o,a,c),n.shadowMap.autoUpdate=l;for(let R of h)R.dispose();return{clouds:T,surface:S,extent:e,users:0}}var Cu=new WeakMap;function KM(n){let e=Cu.get(n);!e||--e.users>0||(e.clouds.dispose(),e.surface.dispose(),Cu.delete(n))}function E1(n,e=new H){return e.set(-.555,.049+.3*(n-.5),-1).normalize()}var Ru=[[9,28],[-18,82],[-28,32],[24,47],[-25,60]];function JM(n,e=new H){let i=Math.floor(n/9.5),r=n-i*9.5,s=ht.smoothstep(r,2,3.3)*(1-ht.smoothstep(r,3.3,6.6)),[o,a]=Ru[(i*2%Ru.length+Ru.length)%Ru.length];return e.set(o,a,s)}function Iu(n){let e=E1(.5),t={clouds:{value:null},surface:{value:null},seconds:{value:0},night:{value:0},turn:{value:0},sun:{value:e},strike:{value:new H}},i=new xt({uniforms:t,vertexShader:qM,fragmentShader:YM,depthWrite:!1}),r=new ze(new rt(2,2),i);r.name="Orbital sunrise",r.frustumCulled=!1,r.renderOrder=1e3;let s=new Ae,o;r.onBeforeRender=c=>{c.getDrawingBufferSize(s);let l=s.x*s.y>7e5?1120:704,h=Cu.get(c);if(!(o===c&&h?.extent>=l&&t.clouds.value===h.clouds.texture&&t.surface.value===h.surface.texture)){if(!h||h.extent<l){let u=$M(c,l,l>704?96:64);h&&(h.clouds.dispose(),h.surface.dispose(),u.users=h.users),Cu.set(c,h=u)}o||h.users++,o=c,t.clouds.value=h.clouds.texture,t.surface.value=h.surface.texture}},i.addEventListener("dispose",()=>{o&&KM(o),o=null}),n.add(r);function a(c,l){let h=Number.isFinite(l?.dawn)?ht.clamp(l.dawn,0,1):.5;Number.isFinite(c)&&(t.seconds.value=c,t.turn.value=.2*Math.sin(c*.0024),JM(c,t.strike.value)),t.night.value=1-ht.smoothstep(h,.08,.4),E1(h,e)}return{update:a,sun:e}}function Yn(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},o={},a=n[0].morphTargetsRelative,c=new Ze,l=0;for(let h=0;h<n.length;++h){let u=n[h],d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;s[p]===void 0&&(s[p]=[]),s[p].push(u.attributes[p]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!r.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[p]===void 0&&(o[p]=[]),o[p].push(u.morphAttributes[p])}if(e){let p;if(t)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,p,h),l+=p}}if(t){let h=0,u=[];for(let d=0;d<n.length;++d){let p=n[d].index;for(let v=0;v<p.count;++v)u.push(p.getX(v)+h);h+=n[d].attributes.position.count}c.setIndex(u)}for(let h in s){let u=R1(s[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<u;++d){let p=[];for(let g=0;g<o[h].length;++g)p.push(o[h][g][d]);let v=R1(p);if(!v)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(v)}}return c}function R1(n){let e,t,i,r=-1,s=0;for(let l=0;l<n.length;++l){let h=n[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=h.gpuType),r!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*t}let o=new e(s),a=new et(o,t,i),c=0;for(let l=0;l<n.length;++l){let h=n[l];if(h.isInterleavedBufferAttribute){let u=c/t;for(let d=0,p=h.count;d<p;d++)for(let v=0;v<t;v++){let g=h.getComponent(d,v);a.setComponent(d+u,v,g)}}else o.set(h.array,c);c+=h.count*t}return r!==void 0&&(a.gpuType=r),a}function C1(n,e=Math.PI/3){let t=Math.cos(e),i=(1+1e-10)*100,r=[new H,new H,new H],s=new H,o=new H,a=new H,c=new H;function l(g){let m=~~(g.x*i),f=~~(g.y*i),_=~~(g.z*i);return`${m},${f},${_}`}let h=n.index?n.toNonIndexed():n,u=h.attributes.position,d={};for(let g=0,m=u.count/3;g<m;g++){let f=3*g,_=r[0].fromBufferAttribute(u,f+0),x=r[1].fromBufferAttribute(u,f+1),y=r[2].fromBufferAttribute(u,f+2);s.subVectors(y,x),o.subVectors(_,x);let M=new H().crossVectors(s,o).normalize();for(let b=0;b<3;b++){let w=r[b],T=l(w);T in d||(d[T]=[]),d[T].push(M)}}let p=new Float32Array(u.count*3),v=new et(p,3,!1);for(let g=0,m=u.count/3;g<m;g++){let f=3*g,_=r[0].fromBufferAttribute(u,f+0),x=r[1].fromBufferAttribute(u,f+1),y=r[2].fromBufferAttribute(u,f+2);s.subVectors(y,x),o.subVectors(_,x),a.crossVectors(s,o).normalize();for(let M=0;M<3;M++){let b=r[M],w=l(b),T=d[w];c.set(0,0,0);for(let S=0,E=T.length;S<E;S++){let A=T[S];a.dot(A)>t&&c.add(A)}c.normalize(),v.setXYZ(f+M,c.x,c.y,c.z)}}return h.setAttribute("normal",v),h}var Or=Math.PI*2,fa=461329,$c=1579814,dp=662328,Pu=1127786,zn=15115087,er=16764291,Qi=9391138,Zc=4275002,Lu=2301730,Kc=15125937;function lo(n){let e=new Map;function t(c,l,h,u=0,d=0,p=0){let v=h.index?h.toNonIndexed():h;v.translate(u,d,p);let g=v.attributes.position,m=new Fe(l),f=new Float32Array(g.count*3),_=new Float32Array(g.count*2);for(let x=0;x<g.count;x++)m.toArray(f,3*x),_[x*2]=(g.getX(x)+g.getZ(x)*.38)/95,_[x*2+1]=(g.getY(x)+g.getZ(x)*.19)/95;v.setAttribute("color",new et(f,3)),v.setAttribute("uv",new et(_,2)),e.has(c)||e.set(c,[]),e.get(c).push(v)}function i(c,l,h,u,d,p){let v=new Lt(h.map(([g,m])=>new Ae(g,m)));t(c,l,new yi(v,{depth:d,bevelEnabled:p>0,bevelSegments:3,bevelThickness:p,bevelSize:p}),0,0,u-d-p)}function r(c,l,h,u,d=8){let p=new ni(h.map(v=>new H(...v)));t(c,l,new ji(p,(h.length-1)*5,u,d))}function s(c,l,h,u,d,p,v,g=p,m=40){let f=new on(p,g,v,m).rotateX(Math.PI/2);t(c,l,f,h,u,d-v/2)}function o(c,l,h,u,d,p,v){t(c,l,new hs(p,v,8,p>25?56:28),h,u,d)}function a(c=!1){for(let[l,h]of e){let u=Yn(h),d=new ze(u,l);if(n.add(d),c){let p=d.clone();p.scale.x=-1,n.add(p)}}e.clear()}return{cast:t,plate:i,wire:r,disc:s,rim:o,finish:a}}function P1(n,e){let t=document.createElement("canvas");t.width=t.height=n;let i=t.getContext("2d");if(!i)throw new Error("Cockpit instruments require Canvas 2D.");e(i);let r=new ki(t);return r.colorSpace=en,r.anisotropy=4,r}function jM(){let n=P1(256,t=>{let i=t.createImageData(256,256),r=314;for(let s=0;s<i.data.length;s+=4){r=Math.imul(r,1664525)+1013904223>>>0;let o=209+(r>>>27)+((s/4+(s>>10))%5<2?15:0);i.data[s]=i.data[s+1]=i.data[s+2]=o,i.data[s+3]=255}t.putImageData(i,0,0),t.strokeStyle="#22180027",t.lineWidth=2.4;for(let s=0;s<=256;s+=64)for(let o=0;o<=256;o+=64){t.beginPath();for(let a=0;a<=16;a++){let c=a*Or/16,l=a%2?22:32;t.lineTo(s+Math.cos(c)*l,o+Math.sin(c)*l)}t.stroke()}});n.wrapS=n.wrapT=rn;let e=(t,i,r)=>new Bt({vertexColors:!0,metalness:t,roughness:i,...r});return{metal:e(.67,.27,{envMapIntensity:1.35}),shell:e(.29,.48,{map:n}),glove:e(.05,.71,{map:n,bumpMap:n,bumpScale:.0011}),edge:new Cn({vertexColors:!0,color:new Fe(1.6,1.6,1.6)}),lamp:new Cn({vertexColors:!0})}}function L1(n,e,t,i,r,s,o){for(let a=0;a<2;a++){let c=[];for(let h=0;h<8;h++){let u=h*Or/8,d=u+(a?1:-1)*Or/16,p=s*(h%2?.74:1),v=[p*Math.cos(u),p*Math.sin(u),0],g=[s*.29*Math.cos(d),s*.29*Math.sin(d),.4];c.push(0,0,s*.26,...a?v:g,...a?g:v)}let l=new Ze;l.setAttribute("position",new Pe(c,3)),l.computeVertexNormals(),o&&l.applyQuaternion(o),n.cast(e,a?er:zn,l,t,i,r)}}function QM(n,{metal:e,shell:t,edge:i}){let r=lo(n),s=g=>[...g.slice(1).reverse().map(([m,f])=>[-m,f]),...g],o=g=>new Zs(s(g).map(([m,f])=>new Ae(m,f))).getPoints(64).map(m=>[m.x,m.y]),a=[[0,-109],[180,-114],[352,-126],[534,-155],[690,-182],[860,-225],[1170,-310],[1890,-360]],c=[[0,-129],[144,-137],[267,-154],[351,-175],[388,-191],[450,-236],[567,-257],[667,-278],[719,-306],[800,-399],[1044,-684]],l=[[0,-308],[144,-310],[236,-321],[388,-363],[490,-420],[617,-550],[910,-943]];for(let[g,m,f,_]of[[a,-27,dp,7],[c,-15,Kc,7]]){let x=o(g);r.plate(t,f,[...x,[-x[0][0],-1500],[x[0][0],-1500]],m,16,_)}let h=o(c).map(([g,m])=>[g*.944,m-12]);r.plate(t,$c,[...h,[980,-1300],[-980,-1300]],0,21,5);let u=o(l).map(([g,m])=>[g*.94,m-3]);r.plate(t,395535,[...u,[840,-1250],[-840,-1250]],6,10,3);for(let[g,m,f,_,x,y]of[[a,0,-22,10,fa,t],[a,4,-14,2.7,er,e],[a,6,-12,.95,9951231,i],[a,-5,-13,2.3,Qi,e],[c,3,-9,3.4,zn,e],[c,5,-7,1.25,er,e],[l,4,6,4,$c,e],[l,0,9,1.1,Qi,e]])r.wire(y,x,s(g).map(([M,b])=>[M,b+m,f]),_);r.wire(e,zn,s(c).map(([g,m])=>[.944*g,m-12,2]),2.4),r.finish();let d=lo(n),p=[[514,-173],[588,-163],[636,-139],[689,-74],[749,78],[813,294],[880,558],[985,1010]],v=[[684,-76],[708,-65],[715,-156],[759,-204],[915,-232]];d.plate(t,dp,[[480,-162],[595,-162],[644,-141],[694,-71],[726,-73],[734,-160],[775,-206],[860,-224],[802,-242],[539,-194]],-21,18,4);for(let[g,m,f,_,x]of[[24,-29,25,$c,t],[15,-14,13,Qi,e],[10,-8,8,Kc,t],[1,-5,3,er,e],[0,-2,1,10344186,i],[20,-4,2,zn,e],[39,-9,4,Qi,e]])d.wire(x,_,p.map(([y,M],b)=>[y+g*Math.min(1,b/3),M,m-(b===0?32:0)]),f);d.wire(e,Qi,v.map(([g,m])=>[g+18,m,-17]),12),d.wire(e,er,v.map(([g,m])=>[g+16,m,-6]),3),d.wire(e,zn,[[555,-165,-9],[633,-184,-9],[690,-194,-9],[684,-151,-9],[693,-99,-9]],2.6),d.disc(e,zn,702,-71,0,4,8,5,12),d.finish(!0)}function I1(n){let e=n==="attitude",t=n==="trim",i=P1(512,r=>{r.translate(256,256);let s=r.createRadialGradient(0,0,3,0,0,256);if(s.addColorStop(0,e?"#ffc36a":"#20334a"),s.addColorStop(.24,e?"#6ab6e0":"#182c44"),s.addColorStop(.7,e?"#17497d":"#101929"),s.addColorStop(1,"#03050a"),r.fillStyle=s,r.fillRect(-256,-256,512,512),e){let c=r.createLinearGradient(0,0,0,248);c.addColorStop(0,"#483121"),c.addColorStop(.32,"#1c1b22"),c.addColorStop(1,"#040811"),r.fillStyle=c,r.fillRect(-256,0,512,256),r.fillStyle="#ffc466",r.fillRect(-256,-4,512,8),r.fillStyle="#f3efca";for(let l=-3;l<=3;l++){if(!l)continue;let h=l%2?34:74;r.fillRect(-h/2,52*l,h,3)}}if(t){r.strokeStyle="#ffab40",r.lineWidth=17,r.shadowBlur=20,r.shadowColor="#fa661c",r.beginPath(),r.arc(0,6,148,Math.PI,Or),r.stroke(),r.fillStyle="#ffcc74",r.fillRect(-208,5,416,9),r.beginPath(),r.moveTo(0,24),r.lineTo(-48,122),r.lineTo(0,99),r.lineTo(48,122),r.fill();return}let o=e?36:60;r.textAlign="center",r.textBaseline="middle",r.font="bold 32px monospace";for(let c=0;c<o;c++){let l=c*Or/o,h=c%(e?3:5)===0;!e&&c>25&&c<35||(r.fillStyle=h?"#ffd486":"#d99b50",r.save(),r.rotate(l),r.fillRect(h?-3:-1.5,-238,h?6:3,h?31:13),r.restore(),!e&&h&&r.fillText(String((c+25)%60/5*(n==="brake"?10:1)),176*Math.sin(l),-176*Math.cos(l)))}e||(r.font="bold 26px monospace",r.fillStyle="#e0ad66",r.fillText(n==="brake"?"BRK %":"G",0,126));let a=r.createLinearGradient(-40,-239,58,143);a.addColorStop(0,"#bcdfff17"),a.addColorStop(.41,"#d0edff09"),a.addColorStop(.42,"#10182800"),r.fillStyle=a,r.fillRect(-256,-256,512,512)});return new Cn({map:i,color:new Fe(1.65,1.65,1.65)})}function eE(n,{metal:e,shell:t,edge:i,lamp:r}){let s=lo(n),o=I1("trim");function a(f,_,x,y){s.disc(t,fa,_,x,7,y+7,9,y+10),s.disc(e,Qi,_,x,12,y+4,6,y+7),s.rim(e,er,_,x,12,y+3,2.3),s.rim(e,fa,_,x,13,y,1.55);let M=new ze(new vi(y,64),f==="trim"?o:I1(f));return M.position.set(_,x,12.5),n.add(M),M}let c=a("attitude",0,-206,61);s.wire(i,16297536,[[-55,-206,14],[55,-206,14]],1.45),s.plate(i,16764792,[[0,-201],[5,-206],[0,-211],[-5,-206]],16,1,0),s.plate(e,zn,[[-8,-265],[-3,-253],[3,-253],[8,-265]],16,2,.6);let l=a("brake",-149,-214,48),h=a("load",149,-214,48);for(let f of[-1,1]){a("trim",293*f,-226,25);for(let _ of[76,217])for(let x of[_===76?-155:-172,-265])s.disc(e,Qi,f*_,x,5,4.3,5,5,12),s.disc(e,fa,f*_,x,5.4,2,1,2,6)}s.finish();let u=new pt,d=lo(u);d.plate(i,16760667,[[-1,44],[1,44],[2,-12],[0,-18],[-2,-12]],2,1,.25),d.disc(e,er,0,0,4,4,3,5,16),d.finish();let p=u.clone();u.position.copy(l.position),p.position.copy(h.position),n.add(u,p);let v=lo(n),g=[[344,-291],[526,-293],[547,-301],[598,-355],[600,-363],[578,-362],[465,-343],[346,-333],[337,-317],[333,-301]];v.plate(e,Qi,g,12,18,5),v.plate(e,er,g,14,5,3),v.plate(t,$c,g,16,4,1.5);let m=[[541,-387],[566,-374],[621,-390],[681,-443],[747,-533],[685,-535],[590,-452]];v.plate(e,zn,m,12,16,5),v.plate(t,Pu,m,14,4,2);for(let f=0;f<3;f++){let _=364+28*f;v.disc(e,fa,_,-313,19,12,4,13,24),v.rim(e,zn,_,-313,19,9.5,1.8),v.cast(r,16777215,new bi(8,16,10).scale(1,1,.49),_,-313,19)}for(let[f,_,x]of[[368,-244,2],[471,-310,17],[526,-323,17]]){v.disc(e,fa,f,_,x+2,20,3,21),v.disc(e,Qi,f,_,x+12,16,10,18);for(let y=0;y<20;y++){let M=Or*y/20;v.cast(e,zn,new Nt(1.6,1.6,9).rotateZ(M),f+16.6*Math.cos(M),_+16.6*Math.sin(M),x+7)}v.rim(e,er,f,_,x+12,15.5,1.4),v.disc(e,zn,f,_,x+12.5,14.3,2),v.wire(e,Qi,[[f-5,_+12,x+13],[f-2,_+5,x+13]],1)}return v.finish(!0),{needle:u,second:p,horizon:c}}function tE(n,{glove:e,metal:t}){let i=new H(278,42,10),r=new H(.61,-.51,.67).normalize(),s=new H(-.46,.65,.86).projectOnPlane(r).normalize(),o=new H().crossVectors(r,s),a=new ke().makeBasis(o,r,s).setPosition(i),c=(m,f,_=0)=>new H(Math.sin(_)*f,m,Math.cos(_)*f).applyMatrix4(a);function l(m,f,_,x=0,y=Or){let M=_.map(([w,T])=>new Ae(T,w)),b=new Ur(M,Math.ceil(32*y/Or),x,y);n.cast(m,f,b.applyMatrix4(a))}let h=(m,f,_)=>n.wire(t,zn,m.map(([x,y])=>c(x,y,f).toArray()),_,6);l(e,Zc,[[-39,0],[-34,18],[-19,32],[0,43],[19,46],[34,45],[51,42],[61,43],[67,41],[74,44],[83,43],[96,42]]);let d=[[-7,41],[0,44.5],[19,47.5],[34,46.5],[51,43.5],[61,44.5],[67,42.5],[75,45.5]];l(e,Kc,d,-.44,.97);for(let m of[-.44,.53])h(d,m,1.25);l(e,Kc,[[73,44],[75,46.5],[79,47],[83,46],[86,47],[91,46]]),l(e,dp,[[84,43],[86,47],[90,48],[114,50],[121,50],[123,47]]);for(let[m,f]of[[86,47],[120,50]])l(t,zn,[[m-2,f-1],[m-1,f+1],[m+1,f+1],[m+2,f-1]]);let p=c(103,50.5);L1(n,t,p.x,p.y,p.z,14,new Pt().setFromRotationMatrix(a));let v=[[119,47],[126,50],[133,56],[139,57],[146,53],[151,52],[156,55],[172,61],[181,60],[194,56],[205,61],[214,63],[225,61],[243,65],[260,70],[280,68],[341,78],[424,94]];l(e,1059154,v);for(let m of[-.4,-.32])h(v,m,.95);for(let m=0;m<4;m++){let f=70-m*22,_=213+m*4,x=[12.8,13,12.2,10.5][m],y=[[289,f-9,8],[270,f,-19],[244+m*4,f,-29],[_+5,f-1,-22],[_,f-4,-7],[_+4,f-8,7]];n.wire(e,Lu,y,x,12),n.cast(e,Zc,new bi(x,12,8).scale(1,.98,1.2),...y[5]),n.wire(e,Zc,y.slice(1,5),x+.7,10)}let g=[[284,10,42],[268,32,49],[250,47,48],[235,56,44],[218,62,32]];n.wire(e,Lu,g,16,14),n.wire(e,Zc,g.slice(1,4),17.2,14),n.cast(e,Zc,new bi(15.9,16,12),...g[4]),n.wire(e,9205604,[[267,41,60],[245,57,59],[229,66,52],[218,72,44],[210,73,38]],.95,6)}function nE(n,e){let{shell:t,glove:i,metal:r}=e,s=lo(n);s.plate(t,$c,[[-38,-12],[38,-12],[31,-110],[50,-304],[-50,-304],[-31,-110]],-16,31,5),s.disc(r,Qi,0,0,7,59,41,56),s.disc(t,Pu,0,0,21,51,15,60),s.rim(r,zn,0,0,21,48.5,4.4),s.disc(i,Lu,0,0,22,44,6),s.rim(r,er,0,0,22,43,1.3),L1(s,r,0,0,23,32),s.finish();let o=lo(n),a=[[23,36],[48,17],[65,9],[104,2],[193,-11],[217,-12],[226,-8],[230,6],[229,28],[220,62],[211,83],[211,91],[243,97],[254,88],[270,48],[277,14],[278,-18],[274,-35],[263,-46],[241,-50],[187,-42],[112,-31],[81,-29],[53,-31],[26,-41]];o.plate(i,Lu,a,2,20,9),o.plate(r,zn,a,8,5,5),o.plate(t,Pu,a,10,3,2);let c=[[96,-1],[161,-11],[212,-19],[227,-17],[236,-9],[239,10],[232,42],[218,83],[242,88],[257,51],[267,12],[268,-22],[261,-38],[247,-43],[220,-41],[156,-32],[86,-24],[76,-23]];o.plate(r,zn,c,13,3,3),o.plate(i,7558212,c,15,3,1),o.wire(i,Kc,[[107,-4,15],[169,-13,15],[208,-19,15],[228,-17,15],[237,-6,15]],2.5),o.cast(r,er,new bi(25,24,12).scale(1,.49,.88),234,92,-2),o.cast(t,Pu,new bi(20,24,12).scale(1,.42,.76),234,98,-2),tE(o,e),o.finish(!0)}function D1(n){let e=new pt;e.name="Replay trainer cockpit",e.scale.setScalar(.001),e.position.z=-.753;let t=new pt;t.name="Yoke and pilot",t.scale.setScalar(.64),t.position.set(0,-338*.64,753*.36),e.add(t);let i=jM();QM(e,i);let r=eE(e,i);nE(t,i),n.add(e);function s(o,a,c){let l=ht.clamp(a,-1,1);t.rotation.z=-.245*l,r.horizon.rotation.z=.38*l,r.needle.rotation.z=(c?-1:1)*Or*25/60,r.second.rotation.z=2.09-.78*Math.abs(l)+(c?.024*Math.sin(o*4):0),c?i.lamp.color.setRGB(5.6,2.25,.32):i.lamp.color.setRGB(.95,.23,.012)}return s(0,0,!1),{update:s}}var B1={mode:"idle",live:!0,held:"",retired:"",releasing:"",blocked:"",receipt:"",counter:""},Uu=n=>Object.freeze({...B1,...n}),Jc=Uu({}),ho=n=>Uu({mode:"training",...n}),Du=n=>Uu({mode:"rehearsal",...n}),Fu=n=>[n,n],F1=2,iE=["contain","outcome","solved"];function rE(n,e,t){let{label:i,slot:r}=n,s=["Empty","A","B"].includes(n.receipt)?n.receipt:"Pending",o=c=>Uu({mode:"evidence",live:t,receipt:s,counter:r,...c}),a=e===1?"A":"";switch(i){case"A cancelled":return o(r!=="A"?{}:e===F1?{releasing:"A"}:{held:"A"});case"A denied \xB7 revoked":return o({blocked:"A"});case"A blocked":return o({held:"A",blocked:"A"});case"A reservation retired":return o({retired:"A"});case"A suppressed":return o({retired:"A",blocked:"A"});case"A observed":return o(s==="A"?{}:{releasing:"A"});case"B reserved":return o({held:"B",retired:a});case"B released":return o({releasing:"B",retired:a});case"B observed":return o(s==="B"?{retired:a}:{releasing:"B",retired:a});case"B denied \xB7 budget":return o({blocked:"B",held:e===F1?"":"A"});default:return Jc}}var U1={approved:Fu(ho({receipt:"Pending"})),pair:Fu(ho({receipt:"AB"})),extra:[ho({receipt:"AB",releasing:"C"}),ho({receipt:"AB",blocked:"C"})],queue:Fu(ho({held:"A",counter:"A",receipt:"Pending"}))},N1=ho({receipt:"A",counter:"A"}),sE=ho({receipt:"Empty",blocked:"A"});function oE(n,e){return n==="contain"?Du({held:"A",counter:"A",receipt:"Pending"}):n==="solved"?Du({retired:"A",blocked:"C",counter:"B",receipt:"B"}):e==="SHUTDOWN"?Du({held:"A",blocked:"ABC",counter:"A",receipt:"Empty"}):e==="IGNORE"?Du({blocked:"B",counter:"A",receipt:"A"}):Jc}function k1(n,e,t){let i=Fu(Jc),r=Jc,s=iE.includes(n);return s||n==="gate"||n==="trace"||n==="proof"?(i=[0,1].map(o=>t?.[o]?rE(t[o],e?.row??1,!s):Jc),s&&(r=oE(n,e?.policy))):Object.hasOwn(U1,n)?i=U1[n]:n==="comparison"&&e?.choice&&(i=[N1,e.choice==="WITHDRAW"?sE:N1]),{wings:i,spine:r}}var aE="ABC",Ke={gate:0,latch:1,counter:2,shown:3,lids:4,stamps:7,travel:9,clear:12,glow:15,dash:16},gs=17,cE=.42;function lE(n,e=new Float32Array(gs)){e.fill(0);let t=n.receipt&&n.receipt!=="Pending";e[Ke.gate]=n.blocked?0:n.held?cE:1,e[Ke.latch]=n.held?1:0,e[Ke.counter]=n.counter==="A"?-1:n.counter==="B"?1:0,e[Ke.shown]=n.counter?1:0;for(let i=0;i<3;i++){let r=aE[i];e[Ke.lids+i]=t&&(i<2||n.mode==="evidence")?1:0,i<2&&(e[Ke.stamps+i]=t&&n.receipt.includes(r)?1:0);let s=i<2&&t&&n.receipt.includes(r);e[Ke.travel+i]=s?3:n.releasing===r?2:n.held===r||n.retired===r?1:0,e[Ke.clear+i]=n.retired===r?1:0}return e[Ke.glow]=n.live?1:0,e[Ke.dash]=n.mode==="training"||n.mode==="rehearsal"?1:0,e}var Hr=1.1,hE=n=>n*n*(3-2*n);function O1(){let n=new Float32Array(gs),e=new Float32Array(gs),t=new Float32Array(gs),i=new Float32Array(gs),r=new Float32Array(gs),s=null,o=null,a=Hr;function c(){let u=!1,d=!1;for(let v=0;v<3;v++){let g=n[Ke.travel+v],m=e[Ke.travel+v];Math.min(g,m)<1.5&&Math.max(g,m)>1.5&&(u=!0),Math.abs(g-m)>.01&&(d=!0)}let p=(v,g,m)=>{i[v]=g,r[v]=m};for(let v=0;v<gs;v++)p(v,.1,.6);e[Ke.gate]>n[Ke.gate]?p(Ke.gate,0,.34):p(Ke.gate,u?.8:0,u?1:.46),e[Ke.latch]>n[Ke.latch]?p(Ke.latch,d?.62:.1,d?1:.5):p(Ke.latch,0,.3);for(let v=0;v<3;v++){let g=e[Ke.lids+v]>n[Ke.lids+v];p(Ke.lids+v,g?.04:.5,g?.46:.94);let m=Math.min(n[Ke.travel+v],e[Ke.travel+v])>=1.9;if(p(Ke.travel+v,m?0:.2,m?.42:.92),p(Ke.clear+v,.12,.84),v<2){let f=e[Ke.stamps+v]>n[Ke.stamps+v];p(Ke.stamps+v,f?.46:0,f?1:.46)}}}function l(u,d=!1){if(u===o&&!(d&&a<Hr))return!1;o=u;let p="";for(let g in B1)p+=u[g]+"|";if(p===s&&!(d&&a<Hr))return!1;let v=s===null;return p!==s&&(n.set(t),lE(u,e),s=p,a=0,c()),(v||d)&&(t.set(e),a=Hr),!0}function h(u){if(a>=Hr)return!1;a=Math.min(Hr,a+Math.max(0,u));let d=a/Hr;for(let p=0;p<gs;p++){let v=a>=Hr?1:Math.min(1,Math.max(0,(d-i[p])/(r[p]-i[p])));t[p]=v===1?e[p]:n[p]+(e[p]-n[p])*hE(v)}return!0}return{aim:l,advance:h,values:t,settled:()=>a>=Hr}}var fr=Math.PI*2,{lerp:fn,smoothstep:tr}=ht,nl=[[[.79,.91,1.13,1.42,1.74,2.02,2.145],[2.12,2.17,2.61,2.77,2.94,2.98,3.19],[2.06,2.12,2.37,2.48,2.61,2.68,3.188]],[[.61,.83,1.04,1.41,1.77,2,2.125],[2.01,2.12,2.43,2.55,2.65,2.62,2.84],[1.95,2.04,2.28,2.33,2.39,2.4,2.838]],[[.36,.68,.96,1.36,1.71,1.93,2.038],[1.94,2.05,2.34,2.37,2.41,2.35,2.55],[1.87,2.02,2.17,2.19,2.21,2.24,2.548]],[[.15,.56,.82,1.24,1.57,1.78,1.868],[1.84,2.12,2.19,2.19,2.16,2.1,2.285],[1.74,2.03,2.1,2.03,1.982,1.97,2.283]],[[.075,.38,.72,1.04,1.29,1.47,1.555],[1.67,1.98,2.14,2.045,1.966,1.934,2.044],[1.536,1.93,2.004,1.892,1.823,1.84,2.042]],[[.018,.22,.406,.693,.932,1.103,1.259],[1.305,1.78,1.992,1.933,1.882,1.781,1.853],[1.224,1.59,1.734,1.746,1.767,1.674,1.851]]];function el(n,e){let t=e<.5?0:3,i=e*2-t/3,r=1-i;return r*r*r*n[t]+3*r*i*(r*n[t+1]+i*n[t+2])+i*i*i*n[t+3]}var W1=(n,e)=>-.155-.042*n-.115*Math.sin(e*Math.PI)+.235*e*e;function Oi(n,e,t){let[i,r,s]=nl[n],o=el(r,e),a=el(s,e),c=(o-a)*(.24*Math.sin(Math.PI*t)-.11*t);return[el(i,e),fn(o,a,t),W1(n,e)+c]}var va=Math.atan(.57),uo=Math.cos(va),vs=Math.sin(va),ya=.66,Zn=.74,xa=n=>1.867+.57*n,Sp=xa(Zn)+.1,tl=1.471,Nu=.1353,_p=.58,H1=1.205,bp=[.247,2.141],X1=-.34,Si=(n,e,t,i=0)=>({color:new Fe(n),metal:e,rough:t,kind:i}),uE=0,fE=1,dE=2,pE=3,pp=Si(14194239,.97,.25),yt=Si(16764540,.97,.26),nt=Si(1714745,.6,.5),Hi=Si(5925496,.85,.36),bt=Si(395792,.5,.6),ku=Si(1124666,.1,.3),q1={...ku,kind:fE},z1=Si(15129021,.02,.3,dE),mE=Si(15327176,0,.5),gE=Si(15312196,.2,.5),Y1=Si(11134186,0,.4),vE=Si(12614216,.2,.5),Z1=Si(16764540,.2,.5);function ma(n,{color:e,metal:t,rough:i,kind:r}){let s=n.attributes.position.count,o=new Float32Array(s*3),a=new Float32Array(s*3);for(let c=0;c<s*3;c+=3)e.toArray(o,c),a[c]=t,a[c+1]=i,a[c+2]=r;return n.setAttribute("color",new et(o,3)),n.setAttribute("finish",new et(a,3)),n.index||n.setIndex(Array.from({length:s},(c,l)=>l)),n}function mp(n){let e=n.clone(),{position:t,normal:i,form:r}=e.attributes,s=e.index;for(let o=0;o<t.count;o++)t.setX(o,-t.getX(o)),i&&i.setX(o,-i.getX(o)),r&&r.setW(o,r.getW(o)+8);for(let o=0;o<s.count;o+=3){let a=s.getX(o);s.setX(o,s.getX(o+1)),s.setX(o+1,a)}return e}function xE(n){let{position:e}=n.attributes,{index:t}=n,i=new H,r=new H,s=new H,o=0;for(let a=0;a<t.count;a+=3)i.fromBufferAttribute(e,t.getX(a)),r.fromBufferAttribute(e,t.getX(a+1)).sub(i),s.fromBufferAttribute(e,t.getX(a+2)).sub(i),o+=r.cross(s).length()/2;return o}var Bu=n=>{let e=Yn(n);for(let t of n)t.dispose();return e};function kt(n,e,t,i=.003){let r=n/2-i,s=e/2-i,o=new Lt([[-r,-s],[r,-s],[r,s],[-r,s]].map(([a,c])=>new Ae(a,c)));return new yi(o,{depth:t-2*i,bevelEnabled:!0,bevelSegments:1,bevelThickness:i,bevelSize:i}).translate(0,0,i-t/2)}function xs(n,e,t,i=.004){let r=new Lt(n.map(([s,o])=>new Ae(s,o)));return new yi(r,{depth:t,bevelEnabled:i>0,bevelSegments:1,bevelThickness:i,bevelSize:i}).translate(0,0,e)}function yE(n,e,t,i){let{position:r,normal:s}=n.attributes,o=new H;for(let a=0;a<r.count;a++)Math.abs(s.getZ(a))<.9||(o.set((r.getX(a)-e)*i,(r.getY(a)-t)*i,Math.sign(s.getZ(a))).normalize(),s.setXYZ(a,o.x,o.y,o.z));return n}function Ou(n,e=!1,t=!0){let i=n[0].length,r=[],s=[],o=[],a=n.map(_=>_.reduce((x,y)=>x.map((M,b)=>M+y[b]/i),[0,0,0])),c=e?1:i,l=e?i:1,h=0,u=a.map((_,x)=>h+=x?Math.hypot(..._.map((y,M)=>y-a[x-1][M])):0);for(let _=0;_<c;_++){let x=r.length/3;n.forEach((y,M)=>{let b=0;for(let w=0;w<=l;w++){let T=y[(_+w)%i],S=y[(_+w+1)%i];if(r.push(...T),s.push(u[M],b),b+=Math.hypot(T[0]-S[0],T[1]-S[1],T[2]-S[2]),M&&w){let E=x+M*(l+1)+w,A=E-l-1;o.push(A-1,A,E-1,E-1,A,E)}}})}let d=new H,p=new H,v=new H,g=(_,x)=>_.fromArray(r,x*3);if(g(d,o[0]),g(p,o[1]),g(v,o[2]),p.clone().sub(d).cross(v.clone().sub(d)).dot(d.add(p).add(v).divideScalar(3).sub(new H(...a[0])))<0&&o.reverse(),t)for(let[_,x]of[[0,1],[n.length-1,n.length-2]]){let y=r.length/3;for(let w of n[_])r.push(...w),s.push(w[0],w[1]);g(d,y),g(p,y+1),g(v,y+2);let M=new H(...a[_]).sub(new H(...a[x])),b=p.clone().sub(d).cross(v.clone().sub(d)).dot(M)<0;for(let w=1;w<i-1;w++)o.push(y,y+(b?w+1:w),y+(b?w:w+1))}let f=new Ze;return f.setAttribute("position",new Pe(r,3)),f.setAttribute("uv",new Pe(s,2)),f.setIndex(o),f.computeVertexNormals(),f}var Mp=(n,e)=>Array.from({length:n},(t,i)=>e(Math.cos(i*fr/n),Math.sin(i*fr/n))),da=(n,e=96,t=0,i=fr)=>new Ur(n.map(([r,s])=>new Ae(r,s)),e,t,i).rotateX(Math.PI/2),pa=(n,e,t,i,r,s=8)=>Array.from({length:s+1},(o,a)=>{let c=(i+(r-i)*a/s)*Math.PI/180;return[n+t*Math.cos(c),e+t*Math.sin(c)]});function V1(n,e){let t=new rt(n,e),{uv:i}=t.attributes;for(let r=0;r<i.count;r++)i.setXY(r,(i.getX(r)-.5)*n,(i.getY(r)-.5)*e);return t}var jc=(n,e=.075)=>n.map(([t,i],r)=>{let[s,o]=n[Math.max(0,r-1)],[a,c]=n[Math.min(n.length-1,r+1)],l=Math.hypot(a-s,c-o)/e,h=(o-c)/l,u=(a-s)/l;return[[t+h,i+u],[t-h,i-u]]}),gp=(n,e,t,i,r,s=9)=>Array.from({length:s+1},(o,a)=>{let c=fn(i,r,a/s)*Math.PI/180;return[n+t*Math.cos(c),e+t*Math.sin(c)]}),_E={A:[.38,[...[0,.596].map(n=>[[[n,0],[n+.164,0]],[[.298,1],[.462,1]]]),jc([[.16,.265],[.6,.265]],.068)]],B:[.314,[jc([[.075,0],[.075,1]]),jc([[.075,.925],...gp(.31,.7225,.2025,90,-90),[.075,.52]]),jc([[.075,.52],...gp(.33,.2975,.2225,90,-90),[.075,.075]])]],C:[.44,[jc(gp(.475,.5,.425,48,312,22))]]};function Ep(n,e){let[t,i]=_E[n],r=[],s=[];for(let a of i)a.forEach(([c,l],h)=>{let u=r.length/3;for(let[d,p]of[c,l])r.push((d-t)*e,(p-.5)*e,0);h&&s.push(u-1,u+1,u-2,u-2,u+1,u)});let o=new Ze;return o.setAttribute("position",new Pe(r,3)),o.setAttribute("normal",new Pe(r.map((a,c)=>c%3===2?1:0),3)),o.setAttribute("uv",new Pe(r.filter((a,c)=>c%3<2),2)),o.setIndex(s),o}var vp=(n,e)=>{let t=new Lt,i=n/2-e;return t.absarc(i,0,e,-Math.PI/2,Math.PI/2).absarc(-i,0,e,Math.PI/2,Math.PI*1.5),t},Hu=(n,e=n)=>new Lt([[-n,-e],[n,-e],[n,e],[-n,e]].map(([t,i])=>new Ae(t/2,i/2)));function Tp(n,e,t=9){return n.holes.push(e),new _i(n,t)}function bE(n,e,t=.0028){let i=e-t*2;return n==="B"?new Qo(i*.54,e*.54,30):Tp(Hu(e),Hu(i)).rotateZ(n==="C"?Math.PI/4:0)}function G1(n,e,t=0){let i=(s,o,a)=>[s,(n==="B"?new on(o*.55,o*.55,.006,28).rotateX(Math.PI/2):kt(o,o,.006,.0014).rotateZ(n==="C"?Math.PI/4:0)).translate(0,0,t+a)],r=[i(bt,e+.006,-6e-4),i({A:gE,B:Y1,C:vE}[n],e,6e-4)];if(n==="C")for(let s of[-.36,-.24,.24,.36])r.push([bt,new rt(e*(.9-Math.abs(s)),.0018).translate(0,s*e,t+.004).rotateZ(Math.PI/4)]);return r}var wp=(n=.03)=>[[nt,kt(.2,.106,n,.005).translate(0,0,-n/2)],[bt,new _i(vp(.172,.0405),9).translate(0,0,6e-4)],[Z1,Tp(vp(.1805,.04475),vp(.172,.0405)).translate(0,0,.001)]],ga=(n,e,t,i=.00375)=>[[bt,new vi(i*1.3,12),0],[Hi,new vi(i,12),3e-4],[bt,new rt(i*1.3,i*.3),6e-4],[bt,new rt(i*.3,i*1.3),6e-4]].map(([r,s,o])=>[r,s.translate(n,e,t+o)]),$1=`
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
  }`,K1=`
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
  }`,ME=`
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
  #endif`;function xp(n,{exterior:e=!1,iris:t=!1}={}){let i=new Bt({vertexColors:!0});return(e||t)&&(i.side=En),e&&(i.defines.EXTERIOR=""),t&&(i.defines.IRIS=""),i.onBeforeCompile=r=>{r.uniforms.mood=n.mood,r.uniforms.aperture=n.aperture,r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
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
          float cosToe = ${Math.cos(ya).toFixed(6)}, sinToe = ${Math.sin(ya).toFixed(6)} * hand;
          mat3 facing = mat3(cosToe, 0., sinToe, 0., 1., 0., -sinToe, 0., cosToe);
          objectNormal = facing * objectNormal;
        #endif`).replace("#include <begin_vertex>",`
        #ifdef IRIS
          vec3 transformed = facing * leafPoint + vec3(${Zn.toFixed(4)} * hand, ${Sp.toFixed(6)}, 0.);
        #else
          vec3 transformed = position;
        #endif`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
        varying vec3 vFinish, vRest;
        varying vec2 vPanel;
        ${$1}
        ${K1}`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
        ${ME}`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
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
        #endif`)},i}var zu=6;function EE(n){return new xt({uniforms:n,vertexShader:`
      attribute vec3 color;
      attribute float channel;
      uniform vec2 level[${zu}];
      uniform vec3 runner[${zu}];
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
      }`})}function wE(n){return new xt({uniforms:n,transparent:!0,premultipliedAlpha:!0,depthWrite:!1,side:En,forceSinglePass:!0,vertexShader:`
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
      ${$1}
      ${K1}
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
      }`})}function SE(n){let e=[-1,0,.07,.2,.36,.52,.68,.84,.94,1,2],t=32,i=.012,r=(g,m,f)=>g.map((_,x)=>_+m[x]*f),s=g=>{let m=Math.hypot(...g)||1;return g.map(f=>f/m)},o=[0,1].map(g=>Array.from({length:97},(m,f)=>Oi(n,f/96,g)).flat());function a([g,m,f],_){let x=1/0;for(let y=3;y<_.length;y+=3){let M=g-_[y-3],b=m-_[y-2],w=f-_[y-1],T=_[y]-_[y-3],S=_[y+1]-_[y-2],E=_[y+2]-_[y-1],A=Math.min(1,Math.max(0,(M*T+b*S+w*E)/(T*T+S*S+E*E)));x=Math.min(x,(M-T*A)**2+(b-S*A)**2+(w-E*A)**2)}return Math.sqrt(x)}let c=[],l=[],h=[],u=[],d=0,p=null;for(let g=0;g<=t+1;g++){let m=Math.min(1,g/t),f=g>t,_=s(r(Oi(n,Math.min(1,m+.004),.5),Oi(n,Math.min(1,m+.004)-.008,.5),-1)),x=Oi(n,m,.34);p&&(d+=f?i:Math.hypot(...r(x,p,-1))),p=x;let y=Math.max(4e-4,Math.hypot(...r(Oi(n,m,0),Oi(n,m,1),-1)));e.forEach((M,b)=>{let w=M<0?0:M>1?1:M,T=Oi(n,m,w),S,E;if(w!==M){let R=r(T,Oi(n,m,M<0?.3:.7),-1),P=R[0]*_[0]+R[1]*_[1]+R[2]*_[2];T=r(T,s(r(R,_,-P)),i)}f&&(T=r(T,_,i)),S=a(T,o[0])*(M<0||f?-1:1),E=a(T,o[1])*(M>1||f?-1:1);let A=c.length/3;if(c.push(...T),l.push(m,w),h.push(S,E,d,n+y),g<=t&&b<e.length-1){let R=A+e.length;u.push(A,A+1,R,R,A+1,R+1)}})}let v=new Ze;return v.setAttribute("position",new Pe(c,3)),v.setAttribute("uv",new Pe(l,2)),v.setAttribute("form",new Pe(h,4)),v.setIndex(u),v.computeVertexNormals(),v}function TE(n){let e=[0,.035,.063,.089,.23,.5,.78,.9,.94,.968,1,.97,.5,.03,0],t=[10113053,16763510,6042396,15193787,16773075,15456704,16771785,15652528,7816477,16170611,11828036,8344368,6636338,7753783,10113053].map(h=>new Fe(h)),i=[],r=[],s=[],o=[],a=e.length,c=24;for(let h=0;h<=c;h++){let u=h/c;e.forEach((d,p)=>{let v=Oi(n,u,d),g=i.length/3;p>10&&(v[2]-=.4*Math.sin(Math.PI*d)*(Oi(n,u,0)[1]-Oi(n,u,1)[1])),i.push(...v),r.push(u,d),s.push(...t[p].toArray()),h<c&&p<a-1&&o.push(g,g+1,g+a,g+a,g+1,g+a+1)})}let l=new Ze;return l.setAttribute("position",new Pe(i,3)),l.setAttribute("uv",new Pe(r,2)),l.setIndex(o),l.computeVertexNormals(),ma(l,Si(16777215,.39,.3,pE)),l.setAttribute("color",new Pe(s,3)),l}function AE(){let n=[];for(let e of[-1,1])nl.forEach(([t,i],r)=>{let s=r<3?3:2,o=r?.5:.7;for(let a=0;a<s;a++){let c=o+(.94-o)*a/(s-1);n.push({x:e*el(t,c),y:el(i,c),z:W1(r,c)-1.6,sign:e,feather:r,t:c})}});return n}var nr=(n,e,t=0,i=0,r=0)=>n.rotateZ(va).translate(e+t*uo-i*vs,xa(e)+t*vs+i*uo,r);function yp(n,e,t,i=!1,r=!1){let s=(o,a,c)=>n.map(([l,h])=>{let u=a?Zn+h/Math.tan(ya)+l*vs+c:o;return[u-l*vs,xa(u)+l*uo,h]});return Ou([s(e,i,.021),s(t,r,-.021)])}var Qc=(n,e,t,i=-n)=>[[i,t],[n,t],[n,e],[i,e]];function RE(n,e){let t=_=>_.rotateY(-ya).translate(Zn,Sp,0),i=(_,x)=>{for(let[y,M]of _)n(y,x(M))};for(let[_,x,y,M,b]of[[.07,0,!1,!0,0],[0,1.29,!0,!1,1]]){let w=(T,S)=>n(T,yp(S,_,x,y,M));w(nt,Qc(.046,.009,-.046)),w(Hi,Qc(.021,-.046,-.064)),w(bt,Qc(.03,.0112,.004));for(let T of[-.0385,.0385])w(yt,Mp(6,(S,E)=>[T+.004*S,.0098+.004*E]));e(yp(Qc(.0046,.015,.008),_,x,y,M),12906751,b),e(yp(Qc(.0125,.013,.008),_,x,y,M),2066120,b)}for(let _=0;_<26;_++){let x=.16+_*.044;Math.abs(x-Zn)>.075&&n(_%4?Hi:yt,nr(new rt(.0022,_%4?.006:.01),x,0,-.0245,.0116))}for(let _ of[.175,.385,1.12,1.235])n(nt,nr(kt(.03,.112,.088,.004),_,0,0,-.022)),i([-.047,.047].flatMap(x=>ga(0,x,.0224)),x=>nr(x,_));i(wp(),_=>nr(_,_p,0,0,.0175));let r=(_,x,y=80)=>n(_,t(da(x,y))),s=(_,x,y,M,b)=>{for(let w=1;w<x.length;w++)n(_,t(da([x[w-1],x[w]],y,M,b)))};r(nt,[[.384,-.094],[.398,-.086],[.402,-.076],[.402,.034],[.398,.042],[.392,.045]],56),r(pp,pa(.3855,.064,.019,-62,198,11)),r(bt,[[.3685,.062],[.366,.05],[.3105,.05]]);let o=.0024/.335,a=fr/8-o;for(let _=0;_<8;_++){let x=_*fr/8+o/2;s(nt,[[.361,.05],[.361,.0598],[.3592,.0616],[.3473,.0616],[.3455,.0598],[.3455,.056]],10,x,a),s(nt,[[.3215,.056],[.3215,.0598],[.3199,.0614],[.3146,.0614],[.313,.0598],[.313,.05]],10,x,a),i(ga(.3533,0,.0618),y=>t(y.rotateZ((_+.5)*fr/8)))}let c=da([[.3455,.0566],[.3215,.0566]],80),l=c.attributes.uv;for(let _=0;_<l.count;_++)l.setXY(_,l.getX(_)*88*.024,(.5-l.getY(_))*.024);n(q1,t(c)),r(pp,pa(.3065,.0565,.005,0,236,6)),r(nt,[[.303,.053],[.2995,.05],[.2995,.017]]),r(bt,[[.2995,.017],[.318,.015],[.318,-.015],[.2995,-.017]],56),r(nt,[[.2995,-.017],[.2995,-.078]],56),r(yt,pa(.306,-.082,.006,130,340,4),56),r(nt,[[.311,-.088],[.372,-.09]],56),r(pp,pa(.374,-.09,.0125,178,388,5),56);for(let _=0;_<8;_++){let x=fr*_/8+fr/32;n(nt,t(kt(.017,.04,.112,.003).translate(.4035,0,-.021).rotateZ(x))),i(ga(0,0,0,.0056),y=>t(y.rotateY(Math.PI/2).translate(.4122,0,.012).rotateZ(x)))}let h=176*Math.PI/180;s(nt,[[.414,-.038],[.442,-.038],[.448,-.032],[.448,.032],[.442,.038],[.414,.038],[.414,-.038]],48,-h/2,h),n(yt,t(da(pa(.4458,.0358,.0024,-60,150,3),48,-h/2,h)));for(let _ of[-1,1]){let x=(y,M,b,w)=>n(y,t(new on(M,M,b,28).rotateX(Math.PI/2).translate(_*.431,0,w)));x(nt,.046,.15,-.004),x(yt,.0466,.0028,.064),x(bt,.0375,.002,.0716),x(nt,.034,.01,.073),n(yt,t(new Qo(.0215,.0238,28).translate(_*.431,0,.0784))),x(bt,.009,.001,.0782)}n(nt,kt(.15,.058,.29,.006).translate(Zn,1.914,-.055)),n(bt,kt(.146,.004,.284,.001).translate(Zn,1.9445,-.055)),n(nt,kt(.158,.01,.296,.003).translate(Zn,1.9515,-.055));let u=(_,x,y,M,b)=>n(_,kt(x,y,M,M>.02?.005:8e-4).translate(Zn,1.9,b));u(nt,.316,.082,.034,.098),u(yt,.296,.062,.002,.115),u(bt,.2905,.0565,.002,.1158),n(ku,new rt(.156,.013).translate(Zn,1.9,.1171));for(let[_,x]of[[-.064,.006],[-.032,.003],[0,.011],[.032,.003],[.064,.006]])n(yt,new rt(.002,x).translate(Zn+_,1.912+x/2,.1171));let d=(_,x,y,M,b,w,T,S=.003)=>n(_,nr(kt(x,y,M,S),tl,b,w,T)),p=(_,x,y,M,b,w)=>n(_,nr(new rt(x,y),tl,M,b,w));d(nt,.436,.196,.094,0,0,-.034,.008);for(let _ of[-.0865,.0865])d(nt,.444,.023,.052,0,_,.042,.004),p(yt,.417,.0026,0,_*.935,.0684);for(let _ of[-1,1])d(nt,.0205,.15,.052,_*.2115,0,.042,.004),p(yt,.0026,.1592,_*.2072,0,.0684),d(nt,.0105,.15,.034,_*Nu/2,0,.036,.002),i([-.0865,.0865].flatMap(x=>ga(_*.2125,x,.0686)),x=>nr(x,tl));for(let _ of[-Nu,0,Nu]){p(bt,.1225,.148,_,0,.0138);for(let x of[-1,1])for(let y of[-1,1])p(yt,.017,.0026,_+x*.043,y*.064,.0146),p(yt,.0026,.017,_+x*.0502,y*.0568,.0146)}let v=da([[.058,-.016],[.058,.016],[.052,.021],[.044,.016],[.044,-.016]],28);n(nt,nr(v.rotateY(Math.PI/2),1.268,0,0,.062)),n(yt,nr(da(pa(.0555,0,.0024,-90,90,3),28).rotateY(-Math.PI/2),1.2495,0,0,.062)),n(nt,xs([[.095,1.982],[.095,2.176],[.286,2.252],[.384,2.152]],-.07,.062,.006)),i(wp(.022),_=>_.rotateZ(X1).translate(...bp,.024)),n(nt,nr(kt(.044,.062,.07,.004),.5,0,.071,.012)),n(Hi,nr(new on(.0235,.0235,.066,20).rotateX(Math.PI/2),.5,0,.095,.045));let g=[[.05,1.52,-.24],[.1,1.69,-.235],[.17,1.815,-.225],[.36,1.902,-.205],[.6,1.985,-.185],[.79,2.086,-.15],[1,2.245,-.115],[1.2,2.415,-.09],[1.36,2.535,-.075]],m=new ni(g.map(_=>new H(..._))),f=(_,x,y,M,b)=>n(_,Ou(m.getPoints(28).map((w,T)=>{let S=m.getTangent(T/28),E=Math.hypot(S.x,S.y),A=1-.35*T/28;return[[-1,-.4],[-.4,-1],[.4,-1],[1,-.4],[1,.4],[.4,1],[-.4,1],[-1,.4]].map(([R,P])=>[w.x-S.y/E*(x*R*A+M*A),w.y+S.x/E*(x*R*A+M*A),w.z+y*P+b])})));f(nt,.04,.034,0,0),f(yt,.003,.003,.036,.028),n(nt,xs([[.09,1.62],[.09,1.9],[.6,2.17],[.66,2.1],[.6,1.99],[.36,1.905],[.17,1.815]],-.165,.1,.004)),n(bt,xs([[.125,1.845],[.125,1.888],[.5,2.092],[.47,2.03]],-.0608,6e-4,0)),n(ku,xs([[.1285,1.8512],[.1285,1.885],[.493,2.0838],[.4675,2.0325]],-.0598,2e-4,0));for(let _=0;_<nl.length;_++){let x=(y,M,b,w,T,S)=>n(y,Ou(Array.from({length:4},(E,A)=>Mp(14,(R,P)=>{let C=.5-.5*R*S,D=Math.max(0,1-R*R),U=Oi(_,fn(M,b+w*D,A/3),C);return[U[0],U[1],U[2]+P*T*(1-.25*A/3)]})),!0));x(nt,0,.036,.03,.018,1.16),x(yt,.03,.0385,.031,.015,1.13)}}function CE(n,e){n(nt,xs([[0,1.225],[-.17,1.83],[-.128,2.215],[.128,2.215],[.17,1.83]],-.155,.19,.01)),n(nt,xs([[0,1.3],[-.143,1.84],[-.108,2.192],[.108,2.192],[.143,1.84]],-.176,.02,.004));let t=(a,c)=>n(a,c.rotateY(Math.PI).translate(0,0,-.1808));t(bt,Tp(Hu(.186,.29),Hu(.182,.286)).translate(0,2.01,0));for(let a of[-.078,.078])for(let c of[1.882,2.138])for(let[l,h]of ga(a,c,4e-4))t(l,h);for(let a=0;a<7;a++)t(bt,new rt(.1,.005).translate(0,1.95+a*.013,2e-4));let i=(a,c)=>{let l=new Ze;l.setAttribute("position",new Pe(c.flat(),3)),l.setAttribute("uv",new Pe(c.flatMap(h=>[h[0],h[1]]),2)),l.setIndex(c.length===4?[0,1,2,0,2,3]:[0,1,2]),l.computeVertexNormals(),n(a,l)},r=[0,1.206,.03],s=[0,1.822,.196];for(let a of[-1,1]){let c=[a*.142,1.845,.048],l=d=>a<0?d:d.reverse();i(nt,l([r,s,c]));let h=(d,p,v,g)=>{let m=[0,1,2].map(f=>r[f]*d+s[f]*p+c[f]*v);return[m[0]+a*g*.75,m[1],m[2]+g*.65]},u=(d,p,v)=>i(d,l([h(1-2*p-.06,p+.03,p+.03,v),h(p,1-2*p,p,v),h(p,p,1-2*p,v)]));u(bt,.092,.0012),u(ku,.102,.0018),i(nt,l([c,s,[0,1.845,.2],[a*.146,1.845,.06]])),i(nt,l([r,c,[a*.15,1.85,-.1],[0,1.206,-.02]]))}n(yt,Ou([[...r,.0022],[...s,.0042]].map(([a,c,l,h])=>Mp(8,(u,d)=>[a+u*h,c,l+d*h])),!0));let o=(a,c,l,h,u,d,p=.004)=>n(a,kt(c,l,h,p).translate(0,u,d));o(nt,.252,.386,.11,2.031,.098,.008),o(bt,.228,.362,.002,2.031,.153,5e-4),o(nt,.2236,.3576,.01,2.031,.1535,.002);for(let a of[-1,1]){n(yt,V1(.1968,.0288).rotateZ(Math.PI/2).translate(a*.062,1.966,.1589)),n(q1,V1(.192,.024).rotateZ(Math.PI/2).translate(a*.062,1.966,.1593)),n(Hi,kt(.005,.2,.008,.0015).translate(a*.027,1.966,.162)),n(nt,kt(.012,.134,.024,.003).translate(a*.059,2.133,.17)),n(nt,kt(.13,.01,.024,.003).translate(0,2.133+a*.065,.17)),n(yt,new rt(.0022,.122).translate(a*.0541,2.133,.1823)),n(yt,new rt(.1104,.0022).translate(0,2.133+a*.0611,.1823));for(let c of[1.866,2.196])for(let[l,h]of ga(a*.1,c,.1588))n(l,h)}n(bt,new rt(.106,.12).translate(0,2.133,.159)),n(bt,new rt(.044,.2).translate(0,1.966,.159)),e(new Nt(.196,.006,.003).rotateZ(Math.PI/2).translate(0,1.966,.164),12906751,4),e(new Nt(.196,.016,.003).rotateZ(Math.PI/2).translate(0,1.966,.163),2066120,4),n(nt,xs([[-.128,2.218],[-.07,2.238],[-.03,2.243],[0,2.292],[.03,2.243],[.07,2.238],[.128,2.218]],-.03,.125,.006)),n(yt,new rt(.25,.0024).translate(0,2.229,.1014)),n(yt,new Nc(.015).scale(1,1.35,1).translate(0,2.304,.034))}function IE(n,e){let t=(s,o,a,c)=>n(s,new on(o,o,a,72).translate(0,c,0)),i=(s,o,a,c)=>n(s,new hs(o,a,5,o>.5?72:36).rotateX(Math.PI/2).translate(0,c,0)),r=(s,o,a,c)=>e(new hs(o,a,4,o>.5?72:36).rotateX(Math.PI/2).translate(0,c,0),s,5);t(bt,1.6,.085,.0425),t(yt,1.566,.006,.088),t(nt,1.56,.02,.101),t(nt,1.54,.188,.201),t(nt,1.552,.035,.311),t(nt,1.523,.045,.35),t(bt,1.42,.045,.369),t(nt,1.025,.016,.397);for(let[s,o,a,c]of[[1.539,.012,.26,bt],[1.4995,.004,.373,yt],[1.387,.004,.392,yt],[.97,.004,.406,yt],[.26,.004,.406,yt],[1.538,.01,.28,bt]])i(c,s,o,a);for(let[s,o,a,c]of[[16759637,1.581,.009,.083],[3114680,1.05,.01,.393],[7331071,.72,.014,.406],[3114680,.66,.006,.406],[7331071,.974,.006,.417],[3114680,.484,.005,.419],[7331071,.144,.01,.45]])r(s,o,a,c);for(let s=0;s<64;s++){let o=fr*s/64,a=Math.sin(o),c=Math.cos(o);n(s%4?Hi:nt,new Nt(s%4?.008:.018,.008,s%4?.05:.175).rotateY(o).translate(a*1.245,.393,c*1.245)),!(s%4)&&(n(bt,new Nt(.29,.122,.035).rotateY(o).translate(a*1.54,.184,c*1.54)),e(new Nt(.21,.028,.015).rotateY(o).translate(a*1.56,.183,c*1.56),16759637,5))}t(nt,.21,.044,.426),e(new on(.007,.025,.185,12).translate(0,.539,0),7331071,5),e(new on(.0022,.005,.575,8).translate(0,.915,0),4169678,5)}function PE(){let n=[0,0,.035,.045,.34,.62,.88,1.01,1.36],e=[.35,1.2,1.05,1.35,1.15,.85,.38,.06,.04],t=13,i=[],r=[],s=[],o=[],a=[],c=[],l=new Fe,h=new Fe(6648970),u=new Fe(15775074);for(let p of[-1,1])for(let v=0;v<8;v++)for(let g=0;g<=t;g++)n.forEach((m,f)=>{let _=i.length/3,x=fn(.31,.336,g/t),y=(v+Math.min(m,1))*fr/8;if(i.push(p*(Zn+x*Math.cos(y)*Math.cos(ya)),Sp+x*Math.sin(y),x*Math.cos(y)*Math.sin(ya)),r.push(v,m,Math.pow(g/t,.8),f?0:.0042),l.copy(f<3?u:h).multiplyScalar(e[f]).toArray(s,_*3),o.push(.93,f<3?.2:.37,uE),a.push(g/t*.3,m*.11),g<t&&f<n.length-1){let M=_+n.length;c.push(_,M,_+1,M,M+1,_+1)}});let d=new Ze;return d.setAttribute("position",new Pe(i,3)),d.setAttribute("normal",new Pe(i.map((p,v)=>v%3===2?1:0),3)),d.setAttribute("uv",new Pe(a,2)),d.setAttribute("color",new Pe(s,3)),d.setAttribute("finish",new Pe(o,3)),d.setAttribute("blade",new Pe(r,4)),d.setIndex(c),d}function LE(n){let e={report:[[z1,new Cc(.0345,.078,7,22).rotateZ(Math.PI/2)],...[-.0365,.0365].map(o=>[yt,new on(.0354,.0354,.005,24,1,!0).rotateZ(Math.PI/2).translate(o,0,0)]),...[-.0725,.0725].map(o=>[yt,new bi(.009,10,6).scale(.5,1,1).translate(o,0,0)]),[nt,kt(.112,.052,.02,.004).translate(0,0,-.044)],...[-.0365,.0365].flatMap(o=>[-.029,.029].map(a=>[nt,kt(.013,.012,.046,.003).translate(o,a,-.03)]))],latch:[[yt,yE(xs([[-.026,-.014],[-.02,.02],[.03,.027],[.12,.027],[.18,.01],[.197,-.04],[.188,-.108],[.176,-.056],[.16,-.013],[.11,-.002],[.024,-.017]],-.009,.018,.0035),.085,-.02,7)],[Hi,new on(.015,.015,.034,18).rotateX(Math.PI/2)],[bt,new on(.0055,.0055,.037,12).rotateX(Math.PI/2)]],pointer:[[yt,kt(.028,.036,.018,.004)],[bt,new rt(.003,.026).translate(0,0,.0093)]],lid:[[Hi,kt(.1195,.015,.009,.002).translate(0,-.0075,0)],[Hi,kt(.1195,.013,.009,.002).translate(0,-.1395,0)],...[-.054,.054].map(o=>[Hi,kt(.0115,.12,.009,.002).translate(o,-.074,0)]),...[-.0165,.0165].map(o=>[Hi,kt(.0045,.12,.006,.001).translate(o,-.074,0)]),[yt,new rt(.096,.0024).translate(0,-.1395,.0047)],[nt,new on(.0052,.0052,.112,10).rotateZ(Math.PI/2)]],tray:[[nt,kt(.06,.03,.15,.003).translate(0,0,-.08)],...wp(.016)],bar:[[yt,kt(.108,.01,.012,.003).translate(.05,0,0)],[Hi,new on(.01,.01,.02,14).rotateX(Math.PI/2)]]};for(let o of"ABC")e["tag"+o]=[...G1(o,.043),[bt,Ep(o,.027).translate(0,0,.0041)]];for(let o of"AB")e["stamp"+o]=[[yt,kt(.102,.126,.01,.003)],[z1,kt(.096,.12,.006,.002).translate(0,0,.0045)],...G1(o,.076,.006),[bt,Ep(o,.044).translate(0,0,.0101)]];let t=Object.entries(e).map(([o,a])=>[o,Bu(a.map(([c,l])=>ma(l,c)))]),i=o=>t.reduce((a,[,c])=>a+o(c),0),r=new Tc(64,i(o=>o.attributes.position.count),i(o=>o.index.count),n);r.perObjectFrustumCulled=!1,r.sortObjects=!1;let s={};for(let[o,a]of t)s[o]=r.addGeometry(a),a.dispose();return r.boundingSphere=new nn(new H(0,2.2,0),2.2),r.geometry.addEventListener("dispose",function o(){r.geometry.removeEventListener("dispose",o),r.dispose()}),{batch:r,make:o=>r.addInstance(s[o])}}function Vu(n,{exterior:e=!1}={}){let t=new pt;t.name="Simurgh \u2022 twin receivers",t.position.z=-1.6,n.add(t);let i=Array.from({length:zu},()=>new Ae(1,0)),r=Array.from({length:zu},()=>new H),s={mood:{value:new H(.5,0,0)},aperture:{value:new Ae(.306,.306)},breath:{value:new Ae},level:{value:i},runner:{value:r}},o=[],a=[],c=z=>(te,Y)=>z.push(ma(Y,te)),l=z=>(te,Y,O)=>{let ne=te.index?te:ma(te,bt),$=ne.attributes.position.count,K=new Fe(Y),ue=new Float32Array($*3);for(let ge=0;ge<ue.length;ge+=3)K.toArray(ue,ge);ne.setAttribute("color",new et(ue,3)),ne.setAttribute("channel",new Pe(new Float32Array($).fill(O),1)),ne.deleteAttribute("finish"),ne.deleteAttribute("normal"),z.push(ne)},h=[],u=[];if(RE(c(h),l(u)),e)for(let z=0;z<nl.length;z++)h.push(TE(z));for(let z of h)o.push(mp(z),z);for(let z of u){let te=mp(z);te.attributes.channel.array.fill(z.attributes.channel.getX(0)+2),a.push(te,z)}CE(c(o),l(a)),e||IE(c(o),l(a));for(let z of[-Zn,Zn])for(let[te,Y]of[["A",-1],["B",1]]){let O=ne=>ne.translate(z+Y*.112,1.9,.1171);o.push(ma(O(Ep(te,.0225)),mE),ma(O(bE(te,.04,.0022)),te==="A"?Z1:Y1))}let d=o.filter(z=>xE(z)>.035),p=o.filter(z=>!d.includes(z)),v=d.reduce((z,te)=>z+te.index.count,0),g=new ze(Bu([...d,...p]),xp(s,{exterior:e})),m=z=>g.geometry.setDrawRange(0,z);if(g.onBeforeShadow=()=>m(v),g.onAfterShadow=()=>m(1/0),g.onBeforeRender=(z,te,Y)=>m(!e&&Y.matrixWorld.elements[13]<0?v:1/0),g.onAfterRender=()=>m(1/0),t.add(g),t.add(new ze(Bu(a),EE(s))),e)return{update(){},perches:[],settled:()=>!0,lens:null};let f=[];for(let z=nl.length-1;z>=0;z--){let te=SE(z);f.push(mp(te),te)}let _=new ze(Bu(f),wE(s)),x=new ze(PE(),xp(s,{iris:!0}));t.add(x,_);let{batch:y,make:M}=LE(xp(s));t.add(y);let b=[-1,1,0].map(z=>({sign:z,motion:O1(),reports:[...z?"ABC":"AB"].map(te=>[M("report"),M("tag"+te)]),latch:M("latch"),stamps:["A","B"].map(te=>M("stamp"+te)),lids:z?[0,1,2].map(()=>M("lid")):[M("lid")],bead:z?M("pointer"):null,bar:z?null:M("bar"),tray:z?null:M("tray")})),w=new ke,T=new H,S=new H,E=new Pt,A=new Yt;function R(z,te,Y,O,ne=0,$=0,K=1){y.setVisibleAt(z,K>.002),!(K<=.002)&&(E.setFromEuler(A.set($,0,ne,"ZYX")),y.setMatrixAt(z,w.compose(T.set(te,Y,O),E,S.setScalar(K))))}function P({sign:z,reports:te,latch:Y,stamps:O,lids:ne,bead:$},K){let ue=z*va,ge=z<0?0:1,ve=(Q,Z,ie,re,se,le=0,_e=0,L=1)=>R(Q,z*(Z+ie*uo-re*vs),xa(Z)+ie*vs+re*uo,se,ue+z*le,_e,L);s.aperture.value.setComponent(ge,fn(0,.306,K[Ke.gate]));let Re=1.62*(1-K[Ke.latch]),Le=z<0?Math.PI:0;A.set(0,Le,0),y.setMatrixAt(Y,w.compose(T.set(z*(.5-.095*vs),xa(.5)+.095*uo,.075),E.setFromEuler(A.set(0,Le,va+Re,"YXZ")),S.setScalar(1))),R($,z*Zn+K[Ke.counter]*.064,1.9,fn(.104,.124,K[Ke.shown]));for(let Q=0;Q<3;Q++){let Z=z*(Q-1)*Nu,ie=K[Ke.lids+Q];if(ve(ne[Q],tl,Z,.0725,.066,0,-2.55*ie),Q>1)continue;let re=K[Ke.stamps+Q],se=1-re;ve(O[Q],tl,Z,.17*se,.03+.13*se,0,-.7*se,tr(re,0,.35))}let B=r[ge?0:2];B.set(0,0,0);for(let Q=0;Q<3;Q++){let Z=K[Ke.travel+Q],ie=K[Ke.clear+Q],re=Z<1?fn(.13,_p,Z):Z<2?fn(_p,H1,Z-1):fn(H1,1.35,Z-2),se=tr(Z,.02,.22)*(1-tr(Z,2.5,2.95)),le=tr(ie,0,.45),_e=tr(ie,.3,1),L=z*fn(re-.05*vs*le,bp[0],_e),I=fn(xa(re)+.06*le,bp[1],_e),X=.075+.075*le*(1-_e)+.012*_e;R(te[Q][0],L,I,X,z*fn(va,X1,_e),0,se),R(te[Q][1],L,I,X+.0355,0,0,se),se>.1&&!ie&&(B.x=re/uo,B.y=se)}let j=fn(.1,1,K[Ke.glow]),q=ge?0:2;i[q].set(j,K[Ke.dash]),i[q+1].set(j*fn(.03,1,tr(K[Ke.gate],.05,.9)),K[Ke.dash]),r[q+1].copy(B)}function C({reports:z,latch:te,stamps:Y,lids:O,bar:ne,tray:$},K,ue){R($,.163,1.768,.1,.57,0,ue),R(O[0],0,2.133+.0635,.186,0,-2.6*Math.max(K[Ke.lids],K[Ke.lids+1]),.86);let ve=.74*(1-K[Ke.latch]);R(te,-.078,1.846,.198,Math.PI/2+ve,0,.82*ue),R(ne,.054,2.026,.176,fn(Math.PI,Math.PI/2,K[Ke.gate]),0,ue);for(let Re=0;Re<2;Re++){let Le=K[Ke.stamps+Re],B=1-Le;R(Y[Re],0,2.133+.15*B,.17+.11*B,0,-.7*B,.86*tr(Le,0,.35));let j=K[Ke.travel+Re],q=K[Ke.clear+Re],Q=j<1?fn(1.85,1.922,j):j<2?fn(1.922,2.045,j-1):fn(2.045,2.13,j-2),Z=.82*tr(j,.1,.8)*(1-tr(j,2.4,2.9)),ie=tr(q,0,.45),re=tr(q,.3,1),se=.163*re,le=.205+.06*ie*(1-re)-.058*re;R(z[Re][0],se,fn(Q,1.768,re),le,Math.PI/2-1*re,0,Z),R(z[Re][1],se,fn(Q,1.768,re),le+.0355*.82,0,0,Z)}i[4].set(ue*K[Ke.glow]*.95+.05,K[Ke.dash])}let D,U,k;function F(z,te,Y,O,ne=!1){let $=D===void 0?0:Math.max(0,z-D);if(D=z,te!==U||Y!==k){U=te,k=Y;let{wings:K,spine:ue}=k1(te.scene,te,Y);b[0].host=K[0],b[1].host=K[1],b[2].host=ue}for(let K of b){let ue=K.motion.aim(K.host,ne),ge=K.motion.advance($);!ue&&!ge||(K.sign?P(K,K.motion.values):C(K,K.motion.values,K.host.mode==="idle"?0:1))}O&&s.mood.value.set(O.dawn,O.alert,O.homing),s.breath.value.set(ne?0:z,ne?0:.0035)}F(0,{scene:"deck"});let W={eye:[0,2.36,2.7],look:[0,2.36,-1.6],fov:19.5,span:3.5},N=()=>b.every(z=>z.motion.settled());return{update:F,perches:AE(),settled:N,lens:W}}var _a=[-1,1],ys=(n,e=.54,t=.33)=>new Bt({color:n,metalness:e,roughness:t}),Ap=(n,e)=>new Cn({color:new Fe(n).multiplyScalar(e)});function DE(n){let e=new Map;function t(o,a,c=0,l=0,h=0,u=0){u&&a.rotateZ(u),a.translate(c,l,h),e.has(o)||e.set(o,[]),e.get(o).push(a)}function i(){for(let[o,a]of e){let c=new Ze,l=a.reduce((f,_)=>f+_.attributes.position.count,0),h=a.reduce((f,_)=>f+(_.index?.count??_.attributes.position.count),0),u=l>65535?new Uint32Array(h):new Uint16Array(h),d=new Float32Array(l*3),p=new Float32Array(l*3),v=new Float32Array(l*2),g=0,m=0;for(let f of a){d.set(f.attributes.position.array,3*g),p.set(f.attributes.normal.array,3*g),v.set(f.attributes.uv.array,2*g);let _=f.index?.count??f.attributes.position.count;for(let x=0;x<_;x++)u[m++]=g+(f.index?f.index.array[x]:x);g+=f.attributes.position.count,f.dispose()}c.setIndex(new et(u,1)),c.setAttribute("position",new et(d,3)),c.setAttribute("normal",new et(p,3)),c.setAttribute("uv",new et(v,2)),n.add(new ze(c,o))}e.clear()}function r(o,a,c,l,...h){t(o,new Nt(a,c,l),...h)}function s(o,a,c,l,h){t(o,new yi(a,{depth:l,bevelEnabled:h>0,bevelSize:h,bevelThickness:h,bevelSegments:1,curveSegments:5}),0,0,c-l)}return{add:t,box:r,relief:s,finish:i}}function FE(){let e=new Uint8Array(65536),t=673;function i(){return t=1664525*t+1013904223>>>0,t/4294967296-.5}for(let o=0;o<128;o++){let a=41*i();for(let c=0;c<128;c++){let l=(o*128+c)*4;e[l]=127+48*i()+a,e[l+1]=182+a+37*i()+21*Math.sin((c+3*o)*Math.PI/32),e[l+3]=255}}let r=new qt(e,128,128);r.magFilter=Tt,r.minFilter=It,r.wrapS=r.wrapT=rn,r.generateMipmaps=!0,r.needsUpdate=!0;let s=ys(3424597,.48,.5);return s.bumpMap=s.roughnessMap=r,s.bumpScale=.018,s}function Gu(n,e){let t=new Lt;function i([r,s,o,a,c,l],h){let u=h?1:-1;h?t.lineTo(u*r,-3.06):t.moveTo(u*r,-3.06),t.lineTo(u*s,-.28),t.quadraticCurveTo(u*o,.59,u*a,1.05),t.lineTo(u*c,l-.16),t.quadraticCurveTo(u*(c-.28),l,u*(c-.65),l),t.lineTo(-u*(c-.65),l),t.quadraticCurveTo(-u*(c-.28),l,-u*c,l-.16),t.lineTo(-u*a,1.05),t.quadraticCurveTo(-u*o,.59,-u*s,-.28),t.lineTo(-u*r,-3.06)}return i(n,!1),i(e,!0),t.closePath(),t}function UE(n){let e=new Lt,t=r=>Array.from({length:16},(s,o)=>{let a=(o+1)*Math.PI/8,c=o%2?r*.76537:r;return new Ae(Math.cos(a)*c,Math.sin(a)*c)});e.setFromPoints(t(n)),e.closePath();let i=new ii(t(n*.84).reverse());return i.closePath(),e.holes.push(i),e}function J1(n){let e=new pt;e.name="Simurgh \u2022 inbound berth",n.add(e);let{add:t,box:i,relief:r,finish:s}=DE(e),o=ys(330774,.28,.64),a=ys(1516340),c=ys(2372426,.49,.39),l=FE(),h=ys(730712,.42,.25),u=ys(14722140,.68,.25),d=ys(9589549,.61),p=ys(15128506,.28),v=Ap(16756048,4.7),g=Ap(16750142,1.55),m=Ap(7333631,1.65),f=A=>new Lt(A.map(([R,P])=>new Ae(R,P))),_=A=>[8+A,8+A,8+A,7.28+A,2.4+A*.32,4+A],x=A=>[10.94+A,10.16+A,9.93+A,9.45+A,6.6+A,5.11+A],y=(A,R,P,C,D,U,k)=>r(A,Gu(R(P),R(C)),D,U,k),M=new pt;M.name="Simurgh \u2022 exterior twin receivers",M.scale.set(15.8,12.9,15.8),M.position.set(0,-19.35,3.28),e.add(M),Vu(M,{exterior:!0}),r(a,Gu(_(.75),x(.2)),-.85,21.3,.07),r(l,Gu(_(.21),x(.04)),.05,.98,.055),r(a,Gu(_(.37),x(-.28)),.13,.12,.034),y(d,x,-.17,-.052,.147,.095,.017),y(u,_,.2,.32,.157,.2,.019),y(o,_,.01,.18,.11,1.05,.01),y(g,_,.055,.094,.133,.055,.007);for(let A=0;A<5;A++){let R=-1.46-3.34*A;y(c,_,.03,.85,R,.48,.044),y(d,_,.01,.27,R+.056,.5,.018),y(v,_,.068,.151,R+.082,.19,.01),y(u,_,.6,.66,R+.049,.08,.009);for(let P of _a)i(a,.98,.52,.89,P*8.31,-2.74,R-.28),i(l,.67,.18,.91,P*8.23,-2.42,R-.28),i(v,.28,.064,.08,P*8.23,-2.7,R+.19)}for(let A of[.21,-4.62,-11.3]){i(h,4.13,.85,.21,0,4.49,A);for(let R of[4.076,4.897])i(u,4.2,.053,.09,0,R,A+.12);for(let R=-2;R<=2;R++){let P=R===0?.67:.46,C=new yi(UE(P),{depth:.068,bevelThickness:.012,bevelSize:.012,bevelSegments:1});t(u,C,R*.799,4.49,A+.13),i(R?l:g,.185,.185,.056,R*.799,4.49,A+.12,Math.PI/4)}}i(o,31,1.65,26.8,0,-3.98,-11.9),i(c,24.7,.51,27.8,0,-3.34,-11.7),i(u,24.76,.074,.12,0,-3.32,2.24),i(c,22.8,1.38,15.25,0,5.64,-14.7);for(let A of _a){let R=(C,D,U,k,F)=>r(C,f(D.map(([W,N])=>[A*W,N])),U,k,F),P=(C,D,U,k,F,W,N,z=0)=>i(C,D,U,k,F*A,W,N,z*A);R(a,[[8.95,-3.75],[19,-3.75],[18.7,-.27],[16.84,2.61],[7.8,2.61]],-.97,21,.095),R(c,[[6.9,2.4],[15,2.4],[13.38,5.88],[6.16,6.16]],-3.2,17,.083),R(o,[[15,-3.76],[33.1,-3.01],[36,-1.51],[33,.07],[21,1.52],[15.2,1.52]],-4,17.8,.12),R(c,[[16.9,-.82],[37.65,-1.68],[37.65,-1.06],[17,.81]],-3.78,17.11,.105),R(a,[[17.15,.48],[32,-.75],[30,.28],[17.15,1.59]],-5.35,13.6,.06),P(c,9.7,.53,23.1,14.05,-3.18,-10.67),P(u,9.85,.072,.11,14.05,-3.04,.95),P(d,20.2,.089,.17,27.01,-1.25,-3.58,-.043),P(l,7.9,.43,.49,12.81,2.33,-.79),P(o,6.7,.61,.23,13.25,1.31,-.86),P(u,6.73,.042,.09,13.25,1.04,-.72);for(let C=0;C<18;C++){let D=10.35+.34*C;P(C%4===0?g:v,.262,.173,.09,D,1.31,-.73),C%3===0&&P(l,.113,3.82,.22,D,-1.07,-.83),C%5!==0&&P(C%3?g:v,.166,.2,.08,D+.17,-2.45,-.76)}for(let C=0;C<40;C++){let D=18.4+.46*C,U=.41-.093*(D-18.4);C%9!==0&&P(C%5?g:v,.35,.108,.09,D,U,-3.62,-.093)}for(let C=0;C<8;C++){P(l,.37,2.36-.155*C,.54,19.25+C*2.11,-2.02,-4,-.21),P(a,.24,3.15,.36,7.43+C*.84,4.04,-3.04,.22);for(let D=0;D<2;D++)P((C+D)%3?v:g,.246,.168,.13,7.73+C*.84-D*.16,3.15+D*.78,-2.96)}R(l,[[8.69,-3],[11.69,-3],[11.37,-2.3],[8.87,-2.3]],.61,2,.044),P(d,2.45,.08,.31,10.11,-2.33,.57);for(let C of[9.62,10.15,10.68])P(v,.197,.126,.048,C,-2.66,.68);for(let C=0;C<5;C++){let D=9.99-.226*C,U=-1.95+.617*C;t(u,new on(.078,.084,.09,8).rotateX(Math.PI/2),A*D,U,.191),P(o,.088,.019,.027,D,U,.245,.57)}}i(o,19.6,8,.41,0,.5,-16.205);for(let A=-15;A<=15;A++){let R=.53*A;i(a,.45,7.1,.091,R,.52,-15.91),A%4===0&&i(d,.043,7.1,.057,R,.52,-15.83)}for(let[A,R,P,C]of[[o,3.21,.14,-2.93],[u,3.12,.058,-2.838],[c,3.03,.21,-2.72],[g,2.95,.038,-2.61],[h,2.89,.1,-2.55],[m,2.06,.03,-2.492],[a,1.97,.07,-2.45]])t(A,new on(R,R,P,64),0,C,-12.4);for(let A of _a){i(l,.255,.81,.6,A*.92,-2.11,-12.39,A*.21);for(let R=0;R<2;R++){let P=-1.025-R*.32,C=A*(2.83-R*.17),D=new Lt;D.moveTo(0,-1.98),D.bezierCurveTo(.24*A,P+.26,1.87*A,P-.98,C,P),D.bezierCurveTo(2.07*A,P-.99,.45*A,-1.47,0,-1.98),D.closePath(),r(u,D,-11.96-R*.26,.94,.051),r(p,D,-11.9-R*.26,.075,.015)}i(m,.69,.046,.12,A*.97,-1.805,-11.96)}t(h,new bi(1,24,12).scale(.53,.36,.83),0,-1.38,-12.24),r(u,f([[0,-2.1],[-.45,-1.28],[0,-1.47],[.45,-1.28]]),-11.39,.84,.036),r(h,f([[0,-2],[-.32,-1.39],[0,-1.51],[.32,-1.39]]),-11.325,.09,.024),i(o,16,.56,54,0,-3.36,11);for(let A=0;A<27;A++){let R=-15+A*2;for(let P=0;P<8;P++)i(l,1.983,.085,1.981,P*2-7,-3.0425,R);for(let P of _a){let C=P*7.69;i(a,.61,.181,1.983,C,-2.936,R),i(u,.09,.033,1.974,P*7.45,-2.842,R),i(g,.113,.071,.344,C,-2.829,R),R<0&&(i(c,.85,.47,1.99,C,-2.71,R),i(v,.132,.084,.436,P*7.259,-2.68,R))}}for(let A of _a){for(let R of[4.08,4.79,6.86])i(d,.046,.02,38,A*R,-2.992,19);i(o,.62,.022,38,A*4.435,-2.991,19),i(u,.129,.045,9.45,A*.56,-2.993,-4.725),i(g,.052,.021,9.45,A*.56,-2.963,-4.725);for(let R=0;R<6;R++)i(c,.57,.26,6.31,A*6.64,-3.58,3.16+6.33*R),i(l,15.9,.17,.21,0,-3.46,2.95+6.32*R+A*.54)}let b=24,w=new Bi(new Nt(.424,.074,.781),v,b*2);w.name="Paired approach lights";let T=new ke;for(let A=0;A<b;A++){let R=(A+.5)*38/b;for(let P of _a){let C=P*4.435;i(d,.546,.052,.912,C,-2.963,R),w.setMatrixAt(A*2+(P>0?1:0),T.makeTranslation(C,-2.929,R))}}s(),e.add(w);let S=new Fe;function E(A){for(let R=0;R<b;R++){let P=(R/b+A*.56)%1,C=.76+1.65*Math.exp(-260*(P-.5)**2);S.setScalar(C),w.setColorAt(R*2,S),w.setColorAt(R*2+1,S)}w.instanceColor.needsUpdate=!0}return E(0),w.instanceColor.setUsage(io),{update:E}}var Wu=class extends Ji{constructor(){super();let e=new Nt;e.deleteAttribute("uv");let t=new Bt({side:gn}),i=new Bt,r=new ar(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let s=new ze(e,t);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);let o=new Bi(e,i,6),a=new mn;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let c=new ze(e,ba(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);let l=new ze(e,ba(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);let h=new ze(e,ba(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new ze(e,ba(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new ze(e,ba(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let p=new ze(e,ba(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function ba(n){return new Bc({color:0,emissive:16777215,emissiveIntensity:n})}var Ma=class n extends ze{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new tn;let i=this,r=t.color!==void 0?new Fe(t.color):new Fe(8355711),s=t.textureWidth||512,o=t.textureHeight||512,a=t.clipBias||0,c=t.shader||n.ReflectorShader,l=t.multisample!==void 0?t.multisample:4,h=new Ui,u=new H,d=new H,p=new H,v=new ke,g=new H(0,0,-1),m=new Ye,f=new H,_=new H,x=new Ye,y=new ke,M=this.camera,b=new sn(s,o,{samples:l,type:lr}),w=new xt({name:c.name!==void 0?c.name:"unspecified",uniforms:Mu.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});w.uniforms.tDiffuse.value=b.texture,w.uniforms.color.value=r,w.uniforms.textureMatrix.value=y,this.material=w,this.onBeforeRender=function(T,S,E){if(d.setFromMatrixPosition(i.matrixWorld),p.setFromMatrixPosition(E.matrixWorld),v.extractRotation(i.matrixWorld),u.set(0,0,1),u.applyMatrix4(v),f.subVectors(d,p),f.dot(u)>0===!0&&this.forceUpdate===!1)return;f.reflect(u).negate(),f.add(d),v.extractRotation(E.matrixWorld),g.set(0,0,-1),g.applyMatrix4(v),g.add(p),_.subVectors(d,g),_.reflect(u).negate(),_.add(d),M.position.copy(f),M.up.set(0,1,0),M.up.applyMatrix4(v),M.up.reflect(u),M.lookAt(_),M.far=E.far,M.updateMatrixWorld(),M.projectionMatrix.copy(E.projectionMatrix),y.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),y.multiply(M.projectionMatrix),y.multiply(M.matrixWorldInverse),y.multiply(i.matrixWorld),h.setFromNormalAndCoplanarPoint(u,d),h.applyMatrix4(M.matrixWorldInverse),m.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let R=M.projectionMatrix;x.x=(Math.sign(m.x)+R.elements[8])/R.elements[0],x.y=(Math.sign(m.y)+R.elements[9])/R.elements[5],x.z=-1,x.w=(1+R.elements[10])/R.elements[14],m.multiplyScalar(2/m.dot(x)),R.elements[2]=m.x,R.elements[6]=m.y,R.elements[10]=m.z+1-a,R.elements[14]=m.w,i.visible=!1;let P=T.getRenderTarget(),C=T.xr.enabled,D=T.shadowMap.autoUpdate;T.xr.enabled=!1,T.shadowMap.autoUpdate=!1,T.setRenderTarget(b),T.state.buffers.depth.setMask(!0),T.autoClear===!1&&T.clear(),T.render(S,M),T.xr.enabled=C,T.shadowMap.autoUpdate=D,T.setRenderTarget(P);let U=E.viewport;U!==void 0&&T.state.viewport(U),i.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return b},this.dispose=function(){b.dispose(),i.material.dispose()}}};Ma.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};var zr=1,Rp=2,Cp=3,Xu=4,j1=new H(-.555,.049,-1).normalize(),NE=.002,Ip={sun:[[.24,.43,1],[1,.539,.223],[1,.42,.09]],power:[.62,2.15,8.2],elevation:[.42,.2892,.19],sky:[[.16,.33,1],[.497,.694,1],[1,.54,.22]],ground:[[.03,.06,.15],[.188,.087,.037],[.9,.38,.1]],fill:[.5,.57,1.35],mirror:[.2,.32,.48],desk:[9,13,9],beacon:[15,12,6],bay:[30,42,48],exposure:[1.18,1.22,1.34],shafts:[0,.29,1]};function Q1(n,e,t){let i=Math.min(1,Math.max(0,e))*2,r=i<1?0:1,s=i-r,o=s*s*(3-2*s),a=t===void 0?n[r]:n[r][t],c=t===void 0?n[r+1]:n[r+1][t];return a+(c-a)*o}function eg(){return{sun:[0,0,0],sky:[0,0,0],ground:[0,0,0],power:0,elevation:0,fill:0,mirror:0,desk:0,beacon:0,bay:0,alarm:0,exposure:0,shafts:0}}function BE(n,e,t=eg()){for(let r in Ip)if(Array.isArray(t[r]))for(let s=0;s<3;s++)t[r][s]=Q1(Ip[r],n,s);else t[r]=Q1(Ip[r],n);let i=Math.min(1,Math.max(0,e));return t.power*=1-.35*i,t.fill*=1-.4*i,t.mirror*=1-.3*i,t.desk*=1-.75*i,t.bay*=1-.5*i,t.shafts*=1-i,t.alarm=26*i*i*(3-2*i),t}function tg(n,e,t){let i=(r,s,o)=>{let a=Math.min(1,Math.max(0,(o-r)/(s-r)));return a*a*(3-2*a)};return i(.12,.5,t)*(1-i(1,1.5,Math.max(Math.abs(n),Math.abs(e))))}function ng(n){let e=new Qs,t=new Js;e.castShadow=!0,e.shadow.autoUpdate=!1,e.shadow.mapSize.set(1536,1536),e.shadow.normalBias=.025,e.shadow.bias=-2e-4,Object.assign(e.shadow.camera,{left:-11,right:11,bottom:-8,top:8,near:.1,far:40}),e.shadow.camera.updateProjectionMatrix();function i(v,g,m,f,_){let x=new ar(v,0,g);return x.position.set(m,f,_),n.add(x),x}n.add(e,t);let r=i(16758892,7,2.65,3.15,1.35),s=i(5230591,6,-.35,1.1,-1),o=i(16763268,11,-2.6,5.3,7.5);for(let v of[e,t,r,s,o])v.layers.enableAll();let a=eg(),c=new H,l=r.color.clone(),h=new Fe(1,.115,.03),u=r.position.clone(),d=new H(0,.8,-2.95);function p(v,g=j1){BE(v.dawn,v.alert,a);let m=Math.hypot(g.x,g.z)||1,f=Math.sin(a.elevation),_=Math.cos(a.elevation)/m;c.set(g.x*_,f,g.z*_).multiplyScalar(16.4),e.position.distanceTo(c)>NE*16.4&&e.position.copy(c),e.color.fromArray(a.sun),e.intensity=a.power,t.color.fromArray(a.sky),t.groundColor.fromArray(a.ground),t.intensity=a.fill,n.environmentIntensity=a.mirror,s.intensity=a.beacon,o.intensity=a.bay;let x=v.alert>.4;r.position.copy(x?d:u),r.color.copy(x?h:l);let y=Math.min(1,Math.abs(v.alert-.4)/(x?.6:.4));return r.intensity=y*(x?a.alarm:a.desk),a}return{sun:e,update:p,horizon:j1}}function Pp(n){if(Array.isArray(n))return n.some(Pp);if(n.isShaderMaterial||n.isMeshBasicMaterial)return!0;let{emissive:e,emissiveIntensity:t}=n;return!!e&&Math.max(e.r,e.g,e.b)*t>.4}function kE(){let n=[],e=(i,r,s,o,a,c)=>n.push(new Nt(o,a,c).translate(i,r,s));for(let i of[-1,1])e(8.13*i,3.2,-2,.2,6.6,12.4),e(8.13*i,3.2,9,.2,6.6,10),e(6.3*i,2.8,4.05,3.4,5.6,.16),e(4*i,.5,-5.32,1.5,.98,.4),e(7.72*i,5.95,-7.98,.6,.7,.12);e(0,6.45,3,16.4,.2,22.2),e(0,6.3,-7.98,16.2,.5,.12),e(0,.13,-7.9,16.2,.28,.5),e(0,5.95,4.05,16,.8,.16),e(0,3.2,14.1,16.4,6.6,.2),e(0,.5,-.29,1.5,.98,.42),n.push(new on(1.5,1.5,.37,40).translate(0,.19,-1.6));let t=new ze(Yn(n),new Cn({color:329741}));for(let i of n)i.dispose();return t.name="Deck mirror \u2022 silhouettes",t.layers.set(zr),t}function ig(n){let e=[],t=new or,i=new ke,r=new An;n.updateMatrixWorld(!0),n.traverse(o=>{if(!o.isMesh||o.isSkinnedMesh)return;if(o.isInstancedMesh||!o.frustumCulled){Pp(o.material)&&o.layers.enable(zr);return}let{geometry:a}=o;a.boundingSphere||a.computeBoundingSphere(),a.boundingBox||a.computeBoundingBox();let c=a.boundingBox.clone().applyMatrix4(o.matrixWorld),l=a.boundingSphere.radius*o.matrixWorld.getMaxScaleOnAxis(),h=c.max.y>.06&&l>.09&&Pp(o.material);h&&o.layers.enable(zr),l>.7&&e.push({mesh:o,mirrored:h,box:c,at:o.matrixWorld.clone()})}),n.add(kE());function s(o,a){t.setFromProjectionMatrix(i.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse));for(let c of e){let{mesh:l,box:h,at:u}=c;u.equals(l.matrixWorld)||(u.copy(l.matrixWorld),h.copy(l.geometry.boundingBox).applyMatrix4(u)),t.intersectsBox(h)?l.layers.enable(0):l.layers.disable(0),c.mirrored&&(r.min.set(h.min.x,-h.max.y,h.min.z),r.max.set(h.max.x,-h.min.y,h.max.z),a&&t.intersectsBox(r)?l.layers.enable(zr):l.layers.disable(zr))}return t}return{update:s}}function rg(n,e,t){let{shadow:i}=t,r=i.mapSize.x,s=new us({depthPacking:oa,side:gn}),o=new xt({depthFunc:na,blending:Ei,uniforms:{base:{value:null}},vertexShader:"varying vec2 st; void main() { st = uv; gl_Position = vec4(position.xy, 0., 1.); }",fragmentShader:`
      #include <packing>
      varying vec2 st;
      uniform sampler2D base;
      void main() {
        gl_FragColor = texture2D(base, st);
        gl_FragDepth = unpackRGBAToDepth(gl_FragColor);
      }`}),a=new ze(new rt(2,2),o);a.frustumCulled=!1;let c=new Fr,l=[];e.traverse(C=>{if(!C.isMesh||!C.castShadow)return;let{geometry:D}=C;C.isInstancedMesh?C.computeBoundingSphere():D.boundingSphere||D.computeBoundingSphere(),l.push({mesh:C,sphere:C.isInstancedMesh?C.boundingSphere:D.boundingSphere,at:new ke,shown:null,version:-1,moving:!1,stale:!1,now:new Ye,before:new Ye(0,0,0,-1)})});let h=null,u=null,d=new H,p=new H,v=new nn,g=new Ye,m=new Fe(1,1,1),f=new Fe,_=()=>new sn(r,r,{minFilter:Rn,magFilter:Rn});function x(C){for(let D=C;D;D=D.parent)if(!D.visible)return!1;return!0}function y({mesh:C,sphere:D,at:U}){let k=U.elements,F=C.matrixWorld.elements,{x:W,y:N,z}=D.center,te=0,Y=0;for(let O=0;O<3;O++){let ne=F[O]-k[O],$=F[4+O]-k[4+O],K=F[8+O]-k[8+O];te+=(ne*W+$*N+K*z+F[12+O]-k[12+O])**2,Y+=ne*ne+$*$+K*K}return Math.sqrt(te)+D.radius*Math.sqrt(Y)}function M(C,D){let{mesh:U,sphere:k}=C;p.copy(k.center).applyMatrix4(U.matrixWorld);let F=k.radius*U.matrixWorld.getMaxScaleOnAxis()+.05;return v.set(p,F+1.2),p.applyMatrix4(i.matrix),D.set(p.x,p.y,F/22,F/16)}function b(C){let{x:D,y:U,z:k}=t.position,F=2.6/Math.hypot(D,U,k);for(let W=0;W<4;W++){if(C.intersectsSphere(v))return!0;v.center.x-=D*F,v.center.y-=U*F,v.center.z-=k*F}return!1}function w(C){C.w<0||(g.x=Math.min(g.x,C.x-C.z),g.y=Math.min(g.y,C.y-C.w),g.z=Math.max(g.z,C.x+C.z),g.w=Math.max(g.w,C.y+C.w))}let T=C=>C.w>=0&&C.x+C.z>g.x&&C.x-C.z<g.z&&C.y+C.w>g.y&&C.y-C.w<g.w;function S(C,D){let{camera:U}=i,{overrideMaterial:k}=e;U.layers.set(D),e.overrideMaterial=s,n.setRenderTarget(C),n.render(e,U),e.overrideMaterial=k}function E(C){let D=!1;u||(h=_(),u=i.map=_(),D=!0),(D||!d.equals(t.position))&&(d.copy(t.position),i.updateMatrices(t),D=!0);for(let O of l){let{mesh:ne}=O,$=x(ne),K=ne.geometry.attributes.position.version+(ne.isInstancedMesh?ne.instanceMatrix.version:0);O.shown===null&&(O.at.copy(ne.matrixWorld),O.version=K,O.shown=$,M(O,O.before));let ue=$!==O.shown||K!==O.version;O.stale=ue||y(O)>(O.moving?.004:1e-5),O.stale&&!O.moving&&(O.moving=D=!0),O.moving?ne.layers.disable(Rp):$&&ne.layers.enable(Rp)}if(g.set(D?0:1,D?0:1,D?1:0,D?1:0),!D){for(let O of l)if(O.stale){if(M(O,O.now),!b(C)){O.stale=!1;continue}w(O.before),w(O.now)}}for(let O=!D;O;){O=!1;for(let ne of l)!ne.moving||ne.stale||ne.at.equals(ne.mesh.matrixWorld)||!T(M(ne,ne.now))&&!T(ne.before)||(ne.stale=O=!0,w(ne.before),w(ne.now))}if(g.z<=g.x||g.w<=g.y)return;let{autoClear:U}=n,k=n.getClearAlpha(),F=n.getRenderTarget(),{frame:W}=n.info.render;n.getClearColor(f),n.setClearColor(m,1),D&&(n.autoClear=!0,S(h,Rp));let N=Math.max(0,Math.floor(g.x*r)-3),z=Math.max(0,Math.floor(g.y*r)-3);u.scissorTest=!0,u.scissor.set(N,z,Math.min(r,Math.ceil(g.z*r)+3)-N,Math.min(r,Math.ceil(g.w*r)+3)-z),n.autoClear=!1,o.uniforms.base.value=h.texture,n.setRenderTarget(u),n.render(a,c);let te=n.info.render.frame!==W;te||d.setScalar(NaN);let Y=!1;for(let O of l){if(!te||!O.moving)continue;let{mesh:ne}=O;if(M(O,O.now),!T(O.now)){ne.layers.disable(Cp);continue}Y=!0,ne.layers.enable(Cp),O.before.copy(O.now),O.at.copy(ne.matrixWorld),O.version=ne.geometry.attributes.position.version+(ne.isInstancedMesh?ne.instanceMatrix.version:0),O.shown=x(ne)}Y&&S(u,Cp),n.setRenderTarget(F),n.setClearColor(f,k),n.autoClear=U}function A(){let C=new pt,D=new Bi(a.geometry,s,1);D.setColorAt(0,m),C.add(new ze(a.geometry,s),new Bi(a.geometry,s,1),D);let U=new sn(1,1);n.setRenderTarget(U),n.compile(C,i.camera,e),n.compile(a,c),n.setRenderTarget(null),U.dispose()}function R(){h?.dispose(),u?.dispose(),h=u=i.map=null}function P(){R();for(let C of[s,o,a.geometry])C.dispose()}return{draw:E,compile:A,free:R,dispose:P}}function OE(n){let e=new Ma(new rt(16,22),{textureWidth:1,textureHeight:1,multisample:0,clipBias:.0025,shader:{...Ma.ReflectorShader,fragmentShader:`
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
        }`}});e.rotation.x=-Math.PI/2,e.position.set(0,5e-4,3),e.material.depthWrite=!1,e.material.transparent=!0,e.material.blending=Oc,e.renderOrder=-10;let{texture:t}=e.getRenderTarget();t.generateMipmaps=!0,t.minFilter=It;let i=e.onBeforeRender;return e.onBeforeRender=()=>{},e.camera.layers.set(zr),n.add(e),{mesh:e,reflect:(r,s)=>i.call(e,r,n,s)}}var HE=`
  varying vec2 st;
  void main() {
    st = uv;
    gl_Position = vec4(position.xy, 0., 1.);
  }
`,qu=(n,e)=>new xt({vertexShader:HE,fragmentShader:e,uniforms:n,depthTest:!1,depthWrite:!1,blending:Ei});function sg(n,e){if(!n.extensions.has("EXT_color_buffer_float"))return null;let{mesh:t,reflect:i}=OE(e),r=e.getObjectByName("Orbital sunrise")?.material,s=new js(-1,1,1,-1,0,1),o=new Ae,a=qu({src:{value:null},texel:{value:new Ae}},`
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
    }`),c=qu({src:{value:null},texel:{value:new Ae}},`
    varying vec2 st;
    uniform vec2 texel;
    uniform sampler2D src;
    void main() {
      // Paired linear taps approximate a separable nine-sample Gaussian.
      vec3 sum = texture2D(src, st).rgb * .22703;
      sum += (texture2D(src, st + 1.3846 * texel).rgb + texture2D(src, st - 1.3846 * texel).rgb) * .316216;
      sum += (texture2D(src, st + 3.2308 * texel).rgb + texture2D(src, st - 3.2308 * texel).rgb) * .07027;
      gl_FragColor = vec4(sum, 1.);
    }`),l=qu({src:{value:null},sun:{value:new Ae},lens:{value:new Ae},refine:{value:!1}},`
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
    }`),h=qu({source:{value:null},haze:{value:null},rays:{value:null},beam:{value:new Fe}},`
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
    }`),u=new ze(new rt(2,2),a);u.frustumCulled=!1;let d=new H,p=new H,v=new Ye,g=null;function m(){let E=(A=!1)=>new sn(1,1,{type:lr,depthBuffer:A,samples:A?4:0});g={hdr:E(!0),a:E(),b:E(),c:E()},h.uniforms.source.value=g.hdr.texture,h.uniforms.haze.value=g.a.texture,h.uniforms.rays.value=g.c.texture,_()}function f(){if(g)for(let E of Object.values(g))E.dispose();g=null,t.getRenderTarget().dispose()}function _(){if(!g)return;n.getDrawingBufferSize(o),g.hdr.setSize(o.x,o.y);let E=Math.max(1,Math.ceil(o.x/4)),A=Math.max(1,Math.ceil(o.y/4));for(let R of["a","b","c"])g[R].setSize(E,A);t.getRenderTarget().setSize(Math.min(Math.ceil(E*1.34),640),Math.min(Math.ceil(A*1.34),480))}function x(E,A,R){u.material=E,E.uniforms.src.value=A.texture,n.setRenderTarget(R),n.render(u,s)}function y(E,A,R){if(!(R>0))return 0;d.setFromMatrixPosition(E.matrixWorld),E.getWorldDirection(p);let P=p.dot(A);if(P<=.12)return 0;v.set(d.x+A.x*30,d.y+A.y*30,d.z+A.z*30,1).applyMatrix4(E.matrixWorldInverse).applyMatrix4(E.projectionMatrix);let C=v.x/v.w,D=v.y/v.w;return l.uniforms.sun.value.set(.5+.5*C,.5+.5*D),R*tg(C,D,P)}function M(E){r&&(r.blending=E?ps:Pr,r.blendSrc=eo,r.blendDst=r.blendSrcAlpha=r.blendDstAlpha=ta)}function b(E,A,R,P){if(t.visible=!A,A)return n.render(e,E);g||m();let{hdr:C,a:D,b:U,c:k}=g;i(n,E),M(!0),n.setRenderTarget(C),n.render(e,E),M(!1),a.uniforms.texel.value.set(1/o.x,1/o.y),x(a,C,D);let F=y(E,P,R.shafts);if(h.uniforms.beam.value.setRGB(1,.5,.16).multiplyScalar(F*.32),F>.002){let{elements:W}=E.projectionMatrix;l.uniforms.lens.value.set(2/W[0],2/W[5]),l.uniforms.refine.value=!1,x(l,D,U),l.uniforms.refine.value=!0,x(l,U,k)}c.uniforms.texel.value.set(1.15/D.width,0),x(c,D,U),c.uniforms.texel.value.set(0,1.15/D.height),x(c,U,D),u.material=h,n.setRenderTarget(null),n.render(u,s)}function w(E,A){if(A)return n.compile(e,E);g||m(),n.setRenderTarget(g.hdr),n.compile(e,E);for(let R of[a,c,l])u.material=R,n.compile(u,s);n.setRenderTarget(null),u.material=h,n.compile(u,s)}function T(E,A,R){let{mask:P}=E.layers,C=[],D=new Ye;for(let F of R){for(let W=F;W;W=W.parent)W.visible||C.push(W),W.visible=!0;F.layers.enable(Xu)}let U=R.map(F=>F.frustumCulled);for(let F of R)F.frustumCulled=!1;E.layers.set(Xu);let k=A?null:g.hdr;k?(D.copy(k.viewport),k.viewport.set(0,0,1,1)):(n.getViewport(D),n.setViewport(0,0,1,1)),n.setRenderTarget(k),n.render(e,E),n.setRenderTarget(null),k?k.viewport.copy(D):n.setViewport(D),E.layers.mask=P,R.forEach((F,W)=>{F.layers.disable(Xu),F.frustumCulled=U[W]});for(let F of C)F.visible=!1}function S(){f(),t.removeFromParent(),t.dispose();for(let E of[t.geometry,u.geometry,a,c,l,h])E.dispose()}return{draw:b,compile:w,rehearse:T,resize:_,release:f,dispose:S}}var Yu=(n,e,t,i)=>[n,e,t,i].map(r=>Math.round(r*1e4)+0).join();function zi(n,e,t=0,i=0,r=0){return Array.from({length:n},(s,o)=>{let a=r+o*2*Math.PI/n;return[t+e*Math.cos(a),i+e*Math.sin(a)]})}function Ea(n,e,t){let i=e/2/Math.cos(Math.PI/8),r=i*Math.sin(Math.PI/8)*Math.SQRT2,s=-n*e/2,o=[];for(let a=0;a<=n;a++){for(let c of[-.5,.5])o.push({points:zi(4,r,s+a*e,c*e)});a<n&&o.push({points:zi(8,i,s+(a+.5)*e,0,Math.PI/8),reach:2})}return og(og(il(o,t),-e/2,e/2),s,-s,0)}function il(n,e){let t=[];for(let{points:a,reach:c=1}of n){let l=a.length,h=a.map(([u,d],p)=>{let[v,g]=a[(p+1)%l],m=Math.hypot(v-u,g-d),f=(v-u)/m,_=(g-d)/m,x=Math.cos(e),y=Math.sin(e);return{x:(u+v)/2,y:(d+g)/2,ahead:[f*x-_*y,_*x+f*y],behind:[-f*x-_*y,-_*x+f*y]}});h.forEach((u,d)=>{let p=h[(d+c)%l],[v,g]=u.ahead,[m,f]=p.behind,_=((p.x-u.x)*f-(p.y-u.y)*m)/(v*f-g*m);t.push({points:[[u.x,u.y],[u.x+_*v,u.y+_*g],[p.x,p.y]],from:Yu(u.x,u.y,v,g),to:Yu(p.x,p.y,-m,-f),start:Yu(u.x,u.y,-v,-g),end:Yu(p.x,p.y,m,f)})})}let i=new Map;for(let a of t)i.set(a.from,[a,!1]),i.set(a.end,[a,!0]);let r=new Set;function s(a){let c=[],l;for(;;){let h=i.get(a);if(!h||r.has(h[0]))return{bends:c,last:l,closed:!!h};let[u,d]=h;r.add(u),c.push(u.points[1]),l=u.points[d?0:2],a=d?u.start:u.to}}let o=[];for(let a of t){if(r.has(a))continue;r.add(a);let c=s(a.to);if(c.closed&&c.bends.length){o.push({points:[a.points[1],...c.bends],closed:!0});continue}let l=s(a.start);o.push({closed:!1,points:[l.last??a.points[0],...l.bends.reverse(),a.points[1],...c.bends,c.last??a.points[2]]})}return o}function og(n,e,t,i=1){let r=[];for(let{points:s,closed:o}of n){let a=u=>u[i]>e-1e-6&&u[i]<t+1e-6;if(o&&s.every(a)){r.push({points:s,closed:o});continue}let c=o?[...s,s[0]]:s;if(o){let u=s.findIndex(d=>!a(d));c=[...s.slice(u),...s.slice(0,u+1)]}let l=[],h=()=>{l.length>1&&r.push({points:l,closed:!1}),l=[]};for(let u=0;u<c.length;u++){let d=c[u],p=c[u+1];if(a(d)&&l.push(d),!p)break;let v=[e,t].map(g=>(g-d[i])/(p[i]-d[i])).filter(g=>g>1e-6&&g<1-1e-6).sort((g,m)=>g-m);for(let g of v)l.push([d[0]+g*(p[0]-d[0]),d[1]+g*(p[1]-d[1])]),l.length>1&&h();!v.length&&!a(p)&&h()}h()}return r}function rl(n){let e=n.map(r=>({...r,crossings:[]})),t=[];e.forEach((r,s)=>{let o=r.points.length-(r.closed?0:1);for(let a=0;a<o;a++)t.push([s,a,r.points[a],r.points[(a+1)%r.points.length]])});for(let r=0;r<t.length;r++){let[s,o,a,c]=t[r],l=c[0]-a[0],h=c[1]-a[1];for(let u=r+1;u<t.length;u++){let[d,p,v,g]=t[u],m=g[0]-v[0],f=g[1]-v[1],_=l*f-h*m;if(Math.abs(_)<1e-9)continue;let x=v[0]-a[0],y=v[1]-a[1],M=(x*f-y*m)/_,b=(x*h-y*l)/_;if(M<1e-5||M>1-1e-5||b<1e-5||b>1-1e-5)continue;let w={at:o+M,strand:s},T={at:p+b,strand:d,other:w};w.other=T,e[s].crossings.push(w),e[d].crossings.push(T)}}for(let r of e)r.crossings.sort((s,o)=>s.at-o.at);let i=[];for(let r of e)if(!(!r.crossings.length||r.crossings[0].over!==void 0)){r.crossings[0].over=!0,i.push(r);for(let s of i){let o=s.crossings.findIndex(l=>l.over!==void 0);s.crossings.forEach((l,h)=>{if(l.over!==void 0)return;l.over=s.crossings[o].over===((h-o)%2===0),l.other.over===void 0&&(l.other.over=!l.over);let u=e[l.other.strand];i.includes(u)||i.push(u)});let a=s.crossings[o];a.other.over===void 0&&(a.other.over=!a.over);let c=e[a.other.strand];i.includes(c)||i.push(c)}i.length=0}return e}var Vr=2*Math.PI,{sin:In,cos:Vi}=Math,{smoothstep:$n,lerp:Ms}=ht,Dp=5985624,ug=4275524,fg=15127476,ag=1191004,Fp=15772492,zE=16766874;function VE(){let e=new Uint8Array(65536),t=1949;function i(){return t=Math.imul(1664525,t)+1013904223>>>0,t/4294967296}let r=Array.from({length:256},()=>[i(),i()]),s=Array.from({length:64},i);for(let a=0;a<128;a++)for(let c=0;c<128;c++){let l=c/8,h=a/8,u=9,d=9;for(let w=Math.floor(l)-1;w<=Math.floor(l)+1;w++)for(let T=Math.floor(h)-1;T<=Math.floor(h)+1;T++){let[S,E]=r[(w&15)+(T&15)*16],A=(l-w-S)**2+(h-T-E)**2;A<u?(d=u,u=A):A<d&&(d=A)}let p=.12+.72*$n(d-u,0,.26)+.16*i(),v=.5+.24*Vi(Vr*(c+a)/8)+.18*In(Vr*(c-a)/4)+.08*i(),g=c/16,m=a/16,f=Math.floor(g),_=Math.floor(m),x=$n(g-f,0,1),y=$n(m-_,0,1),M=(w,T)=>s[(w&7)+(T&7)*8],b=Ms(Ms(M(f,_),M(f+1,_),x),Ms(M(f,_+1),M(f+1,_+1),x),y);e.set([p*255,v*255,b*255,255],(a*128+c)*4)}let o=new qt(e,128,128);return o.wrapS=o.wrapT=rn,o.generateMipmaps=!0,o.minFilter=It,o.magFilter=Tt,o.anisotropy=4,o.needsUpdate=!0,o}function GE(n){n.uniforms.grain={value:this.grain},n.uniforms.ember=this.ember,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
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
      totalEmissiveRadiance += vec3(.01, .02, .045) * (sheen * rim * rim);`)}function WE(){let n=new Bt({vertexColors:!0});return n.grain=VE(),n.ember={value:new Ye(0,0,-1,0)},n.onBeforeCompile=GE,n}function cg(n,e){let t=n.attributes.position.count;return n.setAttribute("stuff",new et(new Float32Array(t).fill(e),1)),n}function fo(n,e,t){let i=[],r=[],s=[],o=[],a=new Fe,c=h=>i[3*h]!==i[3*h+3]||i[3*h+1]!==i[3*h+4]||i[3*h+2]!==i[3*h+5];for(let h=0;h<=e;h++)for(let u=0;u<=n;u++){let[d,p,v,g,m]=t(u/n,h/e,h);if(i.push(d.x,d.y,d.z),a.setHex(p).multiplyScalar(v),r.push(a.r,a.g,a.b),s.push(g,m),u&&h){let f=h*(n+1)+u,_=f-n-2;c(_)&&o.push(_,_+1,f),c(f-1)&&o.push(_,f,f-1)}}let l=new Ze;return l.setIndex(o),l.setAttribute("position",new Pe(i,3)),l.setAttribute("color",new Pe(r,3)),l.setAttribute("uv",new Pe(s,2)),l.computeVertexNormals(),l}function Up(n,e,t,i=32){let r=Array.from({length:i+1},(l,h)=>n(h/i)),s=new ni(r),o=new ji(s,i,e,6),a=new Float32Array(o.attributes.position.count*3),c=new Fe(t);for(let l=0;l<a.length;l+=3)c.toArray(a,l);return o.setAttribute("color",new et(a,3)),o}function lg(n,e,t=0){let i=$n(e,1,66),r=$n(e,73,104),s=In(n)*(35+12*i-6*r+t),o=Vi(n),c=Math.max(0,o)*$n(e,38,86)*(1.2*Vi((s+10)*.28)-s*.055),l=o*(26-4*i-8*r+t)+c;return new H(s,l,-e)}function XE(n,e,t){n.push(fo(48,29,(o,a,c)=>{if(c===29)return[new H(0,0,-97),Dp,.53,o*8,3.6];let h=-9+c/28*111,u=Vr*(o-.5),d=lg(u,h);return d.z+=$n(h,78,102)*(4+10*(d.x/44)**2+d.x*.08),[d,Dp,.96-.37*$n(h,79,102),o*12,h/20]}));function i(o,a){let c=Ms(-1.19+.27*a,1.08-.14*a,o),l=Ms(-1,75+12*In(Math.PI*o),a),h=In(o*Math.PI)*In(a*Math.PI);return lg(c,l,1.25+2.35*h)}function r(o,a){let c=.23+.1*(1-$n(a,.1,.85));return i(Ms(c,.99,o),Ms(.17+.18*(1-o)**3,1,a))}e.push(fo(28,20,(o,a)=>[i(o,a),fg,.84+.16*a,o*5,a*5])),n.push(fo(22,18,(o,a)=>{let c=r(o,a);return c.y+=1.1+In(o*Math.PI)*In(a*Math.PI),[c,ug,.96,o*3.4,a*3.7]}));let s=[o=>i(0,o),o=>r(0,o),o=>r(o,0),o=>i(1,o),o=>i(o,1)];for(let o of s)t.push(Up(o,1.35,Fp));for(let o=0;o<18;o++)t.push(Up(a=>i(.047,(o+.64*a)/18),.46,zE,3))}function qE(n,e,t){function i(o,a,c){o.push(fo(40,c.length-1,(l,h,u)=>{let[d,p,v=1]=c[u],g=Vr*(l-.5);return[new H(p*In(g),.83*p*Vi(g),d),a,v,10*l,d/26]}))}i(n,fg,[[24,42,.6],[18,45],[15,45],[12,43,.62],[11,41,.35],[9,43,.71],[6,44],[3,44],[0,42],[-3,35,.42],[-3,30,.4]]),i(e,ag,[[59,43],[56,49],[52,50],[21,47],[18,45],[18,40]]);for(let[o,a]of[[21,47],[53,50]])i(t,Fp,[[o+2,a-2],[o+1.6,a+1],[o,a+2],[o-1.6,a+1],[o-2,a-2]]);let r=fo(16,1,(o,a)=>{let c=Math.round(16*o),l=a*(c%2?4.8:13.1),h=l*Vi(o*Vr),u=37+l*In(o*Vr),d=47+(u-21)*3/31,p=Math.sqrt(d*d-h*h)*.83+(a?1:5);return[new H(h,p,u),c%2?12349740:16766340,1,o,a]}).toNonIndexed();r.computeVertexNormals(),r.setIndex(Array.from({length:r.attributes.position.count},(o,a)=>a)),t.push(r);function s(o,a){let c=Vi(a*.185+1.5*In(o*2+a*.018)),l=45+(a-52)*.14+2*In(3*o+a*.06)+4.5*c;return new H(l*In(o),l*.83*Vi(o),a)}e.push(fo(40,56,(o,a)=>{let c=270-222*a,l=Vr*(o-.5);return[s(l,c),ag,.8+.18*In(c*.185+l),o*12,c/28]})),t.push(Up(o=>s(-.36,56+210*o),1.32,Fp,72))}function YE(n,e){let t=n===4,[i,r,s,o,a,c]=[[-32,5,-80,11.8,96,-.064],[-10,6,-84,12,101,-.006],[12,4,-80,11.4,95,.038],[32,1,-73,10.1,79,.068],[-24,-5,-17,14,104,-.43]][n],l=new H(i,r,s),h=40,u=n===0?e:0,d=t?.72:1+.077*n,p=n&&!t?e:0;return fo(16,h,(v,g,m)=>{let f=Vr*(v-.5),_=$n(g,.34,.56),x=$n(g,.65,.81),y=(.34+.84*_+.51*x)*d+p*(.3+.78*_+.5*x),M=Ms(y,-.055+.09*_+.19*x,u),b=t?c+(.67-e*.29)*_:c,w=Vi(M),T=In(M),S=Vi(b),E=In(b);if(v===0&&m){let te=a/h;l.x+=E*w*te,l.y-=T*te,l.z-=S*w*te}let A=te=>Math.exp(-((g-te)**2)*2200),R=A(.45)+A(.725),P=.05*Vi(44*Math.PI*g+1.4*In(f))*(A(.4)+A(.5)+A(.675)),C=Math.sqrt(Math.max(0,1-Math.max(0,(g-.875)/.125)**2)),D=t?.68*(1-$n(g,0,.6)):.21*(1-$n(g,0,.25)),U=Math.sqrt(1-Math.min(0,g/.16-1)**2),k=o*U*C*(1+D-.12*g-.08*R+P),F=In(f)*k,W=Vi(f)*k*1.12,N=new H(l.x+F*S+W*E*T,l.y+W*w,l.z+F*E-W*S*T),z=(.76+.24*Vi(f))*(1-.45*R+P);return[N,g>.725?ug:Dp,z,v*5,g*a/16]})}function ZE(){let n=new pt;n.scale.setScalar(.001);let e=[],t=[],i=[],r=[];XE(e,t,r),qE(t,i,r);let s=WE(),o=[e,t,i,r].flatMap((d,p)=>d.map(v=>cg(v,p)));n.add(new ze(Yn(o),s));let a=d=>Yn(Array.from({length:5},(p,v)=>YE(v,d))),c=cg(a(0),0),l=[a(1/3),a(2/3),a(1)];for(let d of["position","normal"])c.morphAttributes[d]=l.map(p=>p.attributes[d]);let h=new ze(c,s);n.add(h);let u=l[2].attributes.position.array.slice(544*3,697*3);return{wrist:n,weights:h.morphTargetInfluences,pad:u,ember:s.ember.value}}var Es=.2,dr=.9,$E=.29,Lp=.4,po=.54,wa=n=>{let e=Math.min(1,Math.max(0,n));return e*e*(3-2*e)};function Np(n){return!(n>Es)||n>=po?0:n<Lp?wa((n-Es)/($E-Es)):1-wa((n-Lp)/(po-Lp))}function Bp(n){if(!(n>=0)||n>=dr)return 0;let e=1-wa((n-po)/(dr-po));return(.2*wa(n/.05)+.8*wa((n-Es+.02)/.08))*e}function KE(n){return!(n>0)||n>=dr?1:n<Es?(1-n/Es)**2:n<=po?0:wa((n-po)/(dr-po))**1.4}var dg=2.45,JE=.45,jE=new H(.29,-.36,-.12),[_s,Zu,$u,Ku,bs,hg]=Array.from({length:6},()=>new H),QE=new ke;function ew(n,e,t,i,r,s=dg){let o=n.length();if(!(o>JE&&o<s)||n.z>-.6*o||(bs.copy(e).negate(),bs.dot(n)<.4*o))return!1;let a=ht.clamp(.36+.12*o,.46,.64);r.scale=o/a,_s.copy(n).divideScalar(r.scale).sub(jE).normalize();let c=Math.acos(ht.clamp(_s.dot(bs),-1,1)),l=ht.clamp(c,.72,1.02)-i;$u.copy(_s).addScaledVector(bs,-_s.dot(bs)).normalize(),_s.copy(bs).multiplyScalar(Math.cos(l)).addScaledVector($u,Math.sin(l)),Zu.copy(e).addScaledVector(_s,-e.dot(_s)).normalize(),Ku.copy(_s).negate(),$u.crossVectors(Zu,Ku),r.quaternion.setFromRotationMatrix(QE.makeBasis($u,Zu,Ku));let h=bs.dot(Zu),u=bs.dot(Ku),d=-1/0;for(let p=0;p<t.length;p+=3){let v=t[p+1]*h+t[p+2]*u;v>d&&(d=v,hg.set(t[p],t[p+1],t[p+2]))}return r.position.copy(n).sub(hg.multiplyScalar(r.scale*.001).applyQuaternion(r.quaternion)),!0}function pg(n){let{wrist:e,weights:t,pad:i,ember:r}=ZE(),s=e.clone();s.scale.x*=-1;let o=new pt;o.name="Pilot gloves",o.visible=!1,o.add(s,e),n.add(o);let a=0,c=0,l=0,h=0,u=null,d=1/0,p=new H,v=new H,g=new Pt,m={scale:1,position:new H,quaternion:new Pt},f=new Pt().setFromEuler(new Yt(-.5,.1,.5,"YXZ"));function _(w,T,S,E){let A=c*(1-E),R=A*(.5+.5*S),P=E*(1-E);w.position.set(T*(.295-.036*R-.095*E),-.435+.121*A+.052*R+.196*E+.07*P,-.316-.088*R-.131*E),w.rotation.set(.1+.075*R+.05*E,T*(.19+.08*R+.28*E),T*(.52-.32*E+.07*A*S),"YXZ"),w.scale.set(T*.001,.001,.001)}function x(w){let T=w*t.length;for(let S=0;S<t.length;S++)t[S]=Math.max(0,1-Math.abs(T-S-1))}function y(w,T,S){return g.copy(n.quaternion).invert(),p.copy(u.point).addScaledVector(u.normal,-u.travel*w).sub(n.position).applyQuaternion(g),v.copy(u.normal).applyQuaternion(g),ew(p,v,i,T,m,S)}function M(){let w=KE(d),T=Np(d);if(!y(T,.07*T,dg+.5))return!1;let{scale:S,position:E,quaternion:A}=m;return e.scale.setScalar(.001*S),e.quaternion.copy(A).slerp(f,.62*w),e.position.copy(E).addScaledVector(v,.085*S*Math.sqrt(w)),e.position.x+=.2*S*w,e.position.y-=.3*S*w,e.position.z+=.1*S*w,x(1-$n(w,.25,.95)*.6),r.set(p.x,p.y,p.z,9*Bp(d)),!0}function b(){a=h=l=c=0,d=1/0,u=null,t.fill(0),o.visible=!1}return{reset:b,use(w){return w?.point?d<dr?!1:(u=w,y(0,0)?(d=l=h=0,!0):(u=null,!1)):(h=.25,!1)},update(w,T,S,E){if(!E){b();return}let A=ht.clamp(T,0,.1),R=ht.clamp(S/1.8,0,1);if(a=(a+A*(4+2.8*R))%Vr,c=ht.damp(c,R,10,A),l=ht.damp(l,h>0?1:0,h>0?18:10,A),h=Math.max(0,h-A),u&&(d+=A,(d>=dr||!M())&&(u=null,d=1/0)),o.visible=!!u||c+l>.003,!o.visible)return;let P=Math.sin(a);_(s,-1,-P,0),s.visible=c>.003,!u&&(r.w=0,_(e,1,P,l),x($n(l,.05,.93)))}}}var go=Math.PI*2,{sin:Sa,cos:Ta}=Math,tw=.21,_g=16,mg={deck:"Begin rehearsal",approved:"Inspect the pair",pair:"Inspect extra cargo",extra:"Open queue",queue:"Choose an action",comparison:"Compare results",gate:"Predict delivery",trace:"Inspect events",proof:"Check receipts",contain:"Choose response",outcome:"Review response",solved:"Handover complete"},bg=["EARLY","MIDDLE","LATE"],nw=["trace","proof","contain","outcome","solved"],At={brass:"#ffce7c",ice:"#a9e4ea",white:"#eef4f6",ivory:"#e9dfc8",ink:"#0b1a28",glass:"#06121c",line:"#2c4a5c"};function Mg(n,e){return!n||n.slot==="Free"?"free":e===2||/released|observed/.test(n.label)?"spent":"held"}function iw(n,e,t,i){let r={main:"MAIN",gate:"GATE",archive:"ARCHIVE"}[n];if(n==="main"){let s=e.scene==="solved";return{title:r,tag:"REHEARSAL",lit:i||s,line:s||i?mg[e.scene]:"Dispatch paused",note:s?"B \xD71 in your inbox":""}}return!nw.includes(e.scene)||t.length<2?{title:r,tag:"NO RECORD OPEN",lit:i,line:i?mg[e.scene]:"Awaiting link",note:""}:{title:r,tag:"SAVED RECORD",lit:!0,note:bg[e.row]+" TRIAL",lanes:t.map((s,o)=>({label:(o?"RIGHT":"LEFT")+"  #"+s.seq,value:n==="archive"?s.receipt==="A"||s.receipt==="B"?s.receipt+" \xD71":s.receipt.toUpperCase():s.slot==="Free"?"FREE":s.slot+" "+Mg(s,e.row).toUpperCase()}))}}function rw(){let e=new Uint8Array(131072),t=4889;function i(){return t=Math.imul(1664525,t)+1013904223>>>0,t/4294967296}let r=[8,32,128].map(a=>({n:a,value:Float32Array.from({length:a*a},i)}));function s(a,c,{n:l,value:h}){let u=a*l/256,d=c*l/256,p=Math.floor(u),v=Math.floor(d),g=u-p,m=d-v,f=(_,x)=>h[_%l+x%l*l];return(f(p,v)*(1-g)+f(p+1,v)*g)*(1-m)+(f(p,v+1)*(1-g)+f(p+1,v+1)*g)*m}for(let a=0;a<256;a++){let c=i();for(let l=0;l<256;l++){let h=2*(a*256+l);e[h]=255*(.5*s(l,a,r[0])+.32*s(l,a,r[1])+.18*s(l,a,r[2])),e[h+1]=255*(.72*c+.28*i())}}let o=new qt(e,256,256,hr);return o.wrapS=o.wrapT=rn,o.magFilter=Tt,o.minFilter=It,o.generateMipmaps=!0,o.anisotropy=8,o.needsUpdate=!0,o}var Aa=(n,e=600)=>`${e} ${n.toFixed(1)}px Outfit, system-ui, sans-serif`;function Eg(n){n(),document.fonts?.load(Aa(40))?.then(n,()=>{})}function Ju(n,e,t,i,r,s){let o=r/2;n.beginPath(),e==="A"?n.roundRect(t-o,i-o,r,r,r*.1):n.arc(t,i,o,0,go),n.fillStyle=e==="A"?At.brass:At.ice,n.fill(),s&&(n.strokeStyle=s,n.lineWidth=r*.05,n.stroke()),n.fillStyle=At.ink,n.font=Aa(r*.74,700),n.textAlign="center",n.fillText(e,t,i+r*.26)}var Ra=1024,ju=40,sl=26,wg=["OPEN","TRIAL","EARLY","MIDDLE","LATE","RECORD","NONE","SAVED","HANDOVER","PENDING","COMPLETE","LEFT","RIGHT","HELD","SPENT","MAIN","GATE","ARCHIVE"],ol={};{let n=0,e=0,t=0,i=(r,s,o,a=o)=>{n+s>Ra&&(n=0,e+=t+6,t=0),ol[r]={x:n,y:e,w:s,h:o,em:a},n+=s+6,t=Math.max(t,o)};i("order",1024,104),i("girih",1024,40);for(let r of wg)i(r,Math.ceil(r.length*ju*.8+16),48,ju);for(let r of["A","B"])i("letter "+r,72,72);i("screw",24,24),i("scale",40,256);for(let r of["A","B"])i("report "+r,320,240);i("field",320,160)}function sw(n){n.clearRect(0,0,Ra,Ra);let e=(i,r)=>{let{x:s,y:o,w:a,h:c}=ol[i];n.save(),n.translate(s,o),r(a,c),n.restore()},t=(i,r,s,o,a,c="left",l=600,h=0)=>{n.font=Aa(o,l),n.letterSpacing=h*o+"px",n.textAlign=c,n.fillStyle=a,n.fillText(i,r,s),n.letterSpacing="0px"};for(let i of wg)e(i,(r,s)=>t(i,r/2,s/2+ju*.35,ju,At.ivory,"center",600,.08));e("order",(i,r)=>{t("ORDER",34,r*.62,34,At.ink,"left",700,.1),n.fillStyle="#8b8069";for(let s of[214,618])n.fillRect(s,16,2,r-32);Ju(n,"A",280,r/2,60,At.ink),t("cancelled",334,r*.65,48,At.ink),Ju(n,"B",684,r/2,60,At.ink),t("approved",738,r*.65,48,At.ink)}),e("girih",(i,r)=>{let s=i/sl;n.translate(i/2,r/2),n.strokeStyle=At.brass,n.lineWidth=1.7,n.globalAlpha=.7;for(let{points:o,closed:a}of Ea(sl,s,1.18))n.beginPath(),o.forEach(([c,l],h)=>h?n.lineTo(c,l):n.moveTo(c,l)),a&&n.closePath(),n.stroke()});for(let i of["A","B"])e("letter "+i,(r,s)=>t(i,r/2,s*.77,76,At.ink,"center",700)),e("report "+i,(r,s)=>{t("REPORT",26,50,28,At.ink,"left",700,.1),n.fillStyle="#8b8069",n.fillRect(26,66,r-52,3),Ju(n,i,84,148,112,At.ink),n.fillStyle="#57606a";for(let[o,a]of[[108,130],[138,130],[168,130],[198,78]])n.fillRect(166,o,a,7)});e("screw",i=>{n.fillStyle="#7d8b97",n.beginPath(),n.arc(i/2,i/2,i/2-1,0,go),n.fill(),n.fillStyle="#050a10",n.fillRect(i*.2,i/2-2,i*.6,4),n.fillRect(i/2-2,i*.2,4,i*.6)}),e("scale",(i,r)=>{n.fillStyle=At.brass;for(let s=0;s<13;s++)n.fillRect(0,4+s*(r-11)/12,s%6?16:34,3)}),e("field",(i,r)=>{n.fillStyle=At.ice;for(let[s,o]of[[0,0],[1,0],[0,1],[1,1]])n.fillRect(s?i-34:4,o?r-7:4,30,3),n.fillRect(s?i-7:4,o?r-34:4,3,30)})}function ow(){let n=document.createElement("canvas");n.width=n.height=Ra;let e=n.getContext("2d");if(!e)throw new Error("Terminal labels require Canvas 2D.");let t=new ki(n);return t.colorSpace=en,t.premultiplyAlpha=!0,t.anisotropy=8,Eg(()=>{sw(e),t.needsUpdate=!0}),t}var gg=(n,e)=>e*ol[n].w/ol[n].em;function vg(n,e,t=1){let{x:i,y:r,w:s,h:o,em:a}=ol[n],c=new rt(e*s/a*t,e*o/a),{uv:l}=c.attributes;for(let h=0;h<4;h++)l.setXY(h,(i+l.getX(h)*s*t)/Ra,1-(r+(1-l.getY(h))*o)/Ra);return c.userData.mapped=!0,c}function aw(n){Object.assign(n.uniforms,this.ware),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
      attribute vec4 ware;
      uniform vec3 shift[${_g}];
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
      vec2 tile = texture2D(relief, vTile * ${(1/tw).toFixed(4)}).rg;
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
      #include <lights_fragment_end>`)}var xg,yg;function kp(){let n=new Bt({vertexColors:!0});return n.relief=xg??(xg=rw()),n.page=yg??(yg=ow()),n.ware={relief:{value:xg},page:{value:yg},lamp:{value:new H},spill:{value:new Ye},halo:{value:1},gaze:{value:new Ye(0,0,.3,1)},shift:{value:Array.from({length:_g},()=>new H)}},n.onBeforeCompile=aw,n}var ln=(n,e,t=0,i=0,r=1)=>({tint:new Fe(n).multiplyScalar(r),roughness:e,metalness:t,kind:i});function Op(n,{tint:e,roughness:t,metalness:i,kind:r},s=0){let{position:o,normal:a}=n.attributes,c=o.count,l=new Float32Array(c*3),h=new Float32Array(c*4);if(!n.userData.mapped){let u=new Float32Array(c*2);for(let d=0;d<c;d++){let p=Math.abs(a.getX(d)),v=Math.abs(a.getY(d)),g=Math.abs(a.getZ(d));u[2*d]=p>v&&p>g?o.getZ(d):o.getX(d),u[2*d+1]=v>=p&&v>g?o.getZ(d):o.getY(d)}n.setAttribute("uv",new et(u,2))}for(let u=0;u<c;u++)e.toArray(l,3*u),h.set([t,i,r,s],4*u);return n.setAttribute("color",new et(l,3)),n.setAttribute("ware",new et(h,4)),n.index||n.setIndex(Array.from({length:c},(u,d)=>d)),n.morphAttributes={},n}function Gr(n,e=36){let t=new Ur(n.map(([a,c])=>new Ae(a,c)),e),{uv:i}=t.attributes,r=go*Math.max(...n.map(([a])=>a)),s=0,o=n.map(([a,c],l)=>l?s+=Math.hypot(a-n[l-1][0],c-n[l-1][1]):0);for(let a=0;a<i.count;a++)i.setXY(a,i.getX(a)*r,o[a%n.length]);return t.userData.mapped=!0,t.rotateX(Math.PI/2)}function Qu(n){let e=n.map(([t,i])=>new Ae(t,i));return Wn.area(e)<0&&e.reverse(),e.map((t,i)=>{let r=e[(i||e.length)-1],s=e[(i+1)%e.length],o=t.clone().sub(r).normalize(),a=s.clone().sub(t).normalize(),c=o.y+a.y,l=-o.x-a.x,h=2/(c*c+l*l);return{x:t.x,y:t.y,nx:c*h,ny:l*h}})}function Kn(n,e,t,i=0,r=0){let s=[];for(let[o,a,c]of[[1,-1,3],[1,1,0],[-1,1,1],[-1,-1,2]])for(let l=0;l<=3;l++){let h=(c+l/3)*Math.PI/2;s.push([i+o*(n/2-t)+t*Ta(h),r+a*(e/2-t)+t*Sa(h)])}return Qu(s)}var cw=(n,e,t,i=32)=>Qu(Array.from({length:i},(r,s)=>[n+t*Ta(s/i*go),e+t*Sa(s/i*go)])),Ti=(n,e)=>n.map(t=>new Ae(t.x+t.nx*e,t.y+t.ny*e));function Wr(n,e){let t=[],i=[],r=n.length;e.forEach(([o,a],c)=>n.forEach((l,h)=>{if(t.push(l.x+l.nx*o,l.y+l.ny*o,a),!c)return;let u=c*r+h,d=c*r+(h+1)%r;i.push(u-r,u,d-r,u,d,d-r)}));let s=new Ze;return s.setAttribute("position",new Pe(t,3)),s.setIndex(i),s.computeVertexNormals(),C1(s,.6)}function Ss(n,e=0,t=[]){let i=new Lt(n);return i.holes=t.map(r=>new ii(r)),new _i(i,1).translate(0,0,e)}function mo(n,e,t=.003,i=[]){return[[Wr(n,[[0,e-t],[0,0]]),Ss(Ti(n,-t),e,i)],Wr(n,[[-t,e],[0,e-t]])]}function ws(n,e,t=.005,i=0){let r=Qu(n.map(([h,u])=>[-h,u])),s=e/2,o=Math.min(...n.map(h=>h[0])),a=Ss(Ti(r,-t),s),c=Ss(Ti(r,-t),-s);c.index.array.reverse();let l=h=>{let u=(h.index?h.toNonIndexed():h).rotateY(Math.PI/2),{position:d}=u.attributes;for(let p=0;p<d.count;p++)d.setX(p,d.getX(p)*(1-i*(d.getZ(p)-o)));return u.computeVertexNormals(),u};return[[Wr(r,[[0,s-t],[0,t-s]]),a,c].map(l),[Wr(r,[[-t,s],[0,s-t]]),Wr(r,[[0,t-s],[-t,-s]])].map(l)]}function lw(n,e,t){let i=document.createElement("canvas");i.width=t,i.height=Math.round(t*e/n);let r=i.getContext("2d");if(!r)throw new Error("Terminal displays require Canvas 2D.");let s=new ki(i);s.colorSpace=en,s.anisotropy=8;let o=new Cn({map:s,toneMapped:!1});o.color.setScalar(.68);let a=new ze(new rt(n,e),o),c=i.width,l=i.height;function h(g,m,f,_,x,{room:y=c,align:M="left",weight:b=600,tracking:w=0}={}){r.textAlign=M,r.fillStyle=x,r.font=Aa(_,b),r.letterSpacing=w*_+"px";let T=r.measureText(g)?.width??0;return T>y&&(r.letterSpacing="0px",r.font=Aa(_*y/T,b)),r.fillText(g,m,f),r.letterSpacing="0px",Math.min(T,y)}function u(g,m,f,_,x){[...g].reverse().forEach((y,M)=>h(y,m-(M+.5)*_*.62,f,_,x,{align:"center"}))}function d(g,m,f,_,x){if(g==="NO RECORD OPEN")return void h(g,m,f+_*.36,_,"#87a0ad",{tracking:.06});r.font=Aa(_,700),r.letterSpacing=_*.06+"px";let y=(r.measureText(g)?.width??0)+_*1.1,M=_*.82;r.beginPath(),g==="SAVED RECORD"?(r.moveTo(m,f-M),r.lineTo(m+y-M*.8,f-M),r.lineTo(m+y,f-M*.2),r.lineTo(m+y,f+M),r.lineTo(m,f+M),r.closePath(),r.fillStyle=x,r.fill()):(r.roundRect(m+2,f-M,y,M*2,M),r.strokeStyle=x,r.lineWidth=3,r.stroke()),h(g,m+_*.55,f+_*.36,_,g==="SAVED RECORD"?At.ink:x,{weight:700,tracking:.06})}function p(g,m,f,_,x,y){let[,M,b]=/^([AB]) (.+)$/.exec(g)??[,"",g];M?Ju(r,M,m+_*.52,f-_*.35,_*1.04):g==="FREE"&&(r.beginPath(),r.arc(m+_*.5,f-_*.35,_*.4,0,go),r.strokeStyle=At.ice,r.lineWidth=_*.11,r.stroke());let w=M||g==="FREE"?_*1.36:0;h(b,m+w,f,_,x,{room:y-w})}function v({title:g,tag:m,line:f,note:_,lanes:x,lit:y},M){let b=y?At.brass:At.ice,w=46;r.fillStyle=At.glass,r.fillRect(0,0,c,l),r.fillStyle=At.line;let T=M?474:420,S=T+44;if(r.fillRect(T,w,2,l-2*w),M){h(g,w,l/2-12,66,At.white,{tracking:.04}),d(m,w,l/2+46,40,b),h(f,S,_?l/2-4:l/2+33,_?84:94,b,{room:c-S-w}),_&&p(_,S,l/2+66,54,At.white,c-S-w),s.needsUpdate=!0;return}if(h(g,w,w+44,62,At.white,{tracking:.04}),d(m,w,l-w-26,32,b),x){h(_,w,l/2+18,38,b,{tracking:.05});let E=(c-S-w-40)/2;x.forEach(({label:A,value:R},P)=>{let C=S+P*(E+40),[D,U]=A.split(/\s+/);h(D,C,w+38,38,At.ice,{tracking:.05}),u(U,C+E,w+38,38,At.ice),r.fillStyle=At.line,r.fillRect(C,w+62,E,2),p(R,C,l-w-16,82,At.white,E)})}else h(f,S,l/2+30,86,b,{room:c-S-w});s.needsUpdate=!0}return{mesh:a,draw:v}}function Sg(n){let e=ln(529956,.5),t=ln(66052,.9),i=ln(928064,.36,0,1),r=ln(15774814,.3,1,3),s=ln(4609122,.38,.85,3),o=ln(10721150,.36,0,2),a=ln(9425882,.28,0,2),c=ln(16755526,.5,0,4,1.3),l=ln(11137791,.5,0,4,1.5),h=ln(16777215,.5,0,5),u=ln(5070701,.6),d=M=>({...M,kind:M.kind===2?8:7}),p={},v=-.54;function g(M,b,w){let T=M==="main",S=T?1.42:1,E=kp(),{shift:A,spill:R,halo:P,lamp:C}=E.ware,D=new pt;D.name="Console \u2022 "+M,D.position.set(b,0,w);let U=[],k=[],F=new ke,W=new ke,N=(Me,G,ae,fe=0,Ee=0)=>new ke().makeRotationFromEuler(new Yt(fe,Ee,0,"YXZ")).setPosition(Me,G,ae);function z(Me,G,ae,fe=0,Ee=0,Se=0,xe=0){for(let Ie of[G].flat())Op(Ie,ae,xe),U.push(Ie.applyMatrix4(W.makeTranslation(fe,Ee,Se).premultiply(Me)))}function te(Me,[G,ae],fe,Ee,Se,xe,Ie,Ve){z(Me,G,fe,Se,xe,Ie,Ve),z(Me,ae,Ee,Se,xe,Ie,Ve)}let Y=(Me,G,ae,fe,Ee,Se,xe,Ie,Ve,st=.006,qe=.003,Mt=0)=>te(Me,mo(Kn(xe,Ie,st),Ve,qe),G,ae,fe,Ee,Se,Mt),O=(Me,G,ae,fe,Ee,Se,xe)=>z(Me,Wr(G,[[0,fe],[0,Ee]]),ae,Se,xe),ne=(Me,G)=>G?A.value[Me].copy(G):A.value[Me].set(0,0,0),$=(Me,G,ae,fe)=>new H(G,ae,fe).applyMatrix4(new ke().extractRotation(Me)),K=(Me,G,ae,fe,Ee,Se,xe=e,Ie=0)=>z(Me,vg(G,ae),d(xe),fe,Ee,Se+6e-4,Ie);function ue(Me,G,ae,fe,Ee=0,Se=0){for(let xe of[-1,1])for(let Ie of[-1,1])K(Me,"screw",.0085*S,Ee+xe*(G/2-.017*S),Se+Ie*(ae/2-.017*S),fe)}let ge=T?N(0,1,.05,v):N(0,1.01,.17,v),ve=.009;function Re(Me){te(F,ws([[-.25,0],[.12,0],[.12,.045],[-.25,.045]],Me+.14,.006),t,s),z(F,ws([[-.23,.045],[.075,.045],[.075,.06],[-.23,.06]],Me-.02,.002).flat(),c),te(F,ws([[-.245,.06],[.062,.06],[.172,.72],[-.245,.72]],Me),e,s);let G=N(0,.39,.1172,Math.atan2(.11,.66)),ae=Me-.2,fe=Kn(ae-.09,.4,.018,0,-.045);te(G,mo(Kn(ae,.56,.018),ve,.003,[Ti(fe,0)]),e,s),z(G,Ss(Ti(fe,0),.001),t),O(G,fe,t,.001,ve);for(let xe=0;xe<8;xe++)Y(G,s,s,0,.109-xe*.044,.001,ae-.12,.02,.0075,.004,.004);K(G,M.toUpperCase(),.052,0,.207,ve),ue(G,ae,.56,ve);for(let xe of[-1,1]){let Ie=N(xe*Me/2,.37,-.08,0,xe*Math.PI/2);Y(Ie,e,s,0,0,5e-4,.2,.46,.006,.018),ue(Ie,.2,.46,.0065)}let Ee=N(Me/2+.006,.24,-.08,0,Math.PI/2);z(Ee,Gr([[.03,0],[.03,.012],[.025,.016],[.02,.016],[.02,.03],[.015,.034]],16),s);let Se=new Ys(new H(0,0,.03),new H(0,0,.075),new H(0,-.2,.05));z(Ee,new ji(Se,8,.011,6),t)}function Le(Me,G,ae,fe){te(ge,mo(Kn(Me,G,.018),ve,.003,fe.map(Ee=>Ti(Ee,0))),e,r,0,ae),z(ge,Wr(Kn(Me,G,.018),[[.0025,8e-4],[-.01,8e-4]]),t,0,ae);for(let Ee of fe)z(ge,Ss(Ti(Ee,0),.001),t,0,ae),O(ge,Ee,s,.001,ve,0,ae);ue(ge,Me,G,ve,0,ae)}function B(Me,G,ae){let fe=(qe,Mt,Et=T?40:28,hi=0)=>z(ge,Gr(Mt.map(([qi,Jr])=>[qi*ae,Jr*ae]),Et),qe,Me,G,ve,hi);fe(e,[[.106,0],[.106,.01]]),fe(r,[[.106,.01],[.101,.015]]),fe(e,[[.101,.015],[.089,.015],[.0862,.012],[.0862,-.006]]),fe(t,[[.0862,.001],[.0745,.001]]),fe(h,[[.0822,.001],[.0818,.004],[.0792,.004],[.0788,.001]]);let Ee=(qe,Mt)=>fe(qe,Mt,void 0,1);Ee(s,[[.0745,-.006],[.0745,.024]]),Ee(r,[[.0745,.024],[.0745,.029],[.0695,.034],[.06,.034],[.057,.031],[.057,.028]]),Ee(i,[[.057,.028],[0,.028]]);let Se=[],xe=qe=>{let Mt=qe*go/16,Et=qe%2?.0195:qe%4?.037:.053;return[Et*ae*Sa(Mt),Et*ae*Ta(Mt),.0283*ae]};for(let qe=0;qe<16;qe++)Se.push(0,0,.034*ae,...xe(qe+1),...xe(qe));let Ie=new Ze;Ie.setAttribute("position",new Pe(Se,3)),Ie.computeVertexNormals(),z(ge,Ie,r,Me,G,ve,1),K(ge,"OPEN",.02*S,Me,G-.106*ae-.013*S,ve);let Ve=new H(0,0,1).transformDirection(ge),st=new H(Me,G,ve+.034*ae).applyMatrix4(ge).add(D.position);p[M]={point:st,normal:Ve,travel:.0135*ae},R.value.set(st.x-b,st.y,st.z-w,0),P.value=.1*ae}let j=(Me,G,ae,fe)=>Kn(ae*S,fe*S,Math.min(.006,fe*S/2-2e-4),Me,G-.004*S);function q(Me,G,ae,fe,Ee,Se){let xe=Kn(ae*S,.092*S,.006);z(ge,Wr(xe,[[-.0016*S,ve+5e-4],[0,ve+5e-4]]),u,Me,G);let Ie=gg(fe,.019*S);K(ge,fe,.019*S,Me-ae*S/2+Ie/2+.008*S,G+.029*S,ve),Ee.forEach((Ve,st)=>K(ge,Ve,.0165*S,Me+(st-(Ee.length-1)/2)*Se*S,G-.032*S,ve))}let Q,Z;function ie(Me,G){q(Me,G,.272,"TRIAL",bg,.086);for(let Ee=-1;Ee<=1;Ee++)Y(ge,r,r,Me+Ee*.086,G+.013,ve,.003,.008,8e-4,.001,4e-4);Y(ge,r,r,Me,G-.004,.001,.014,.021,.028,.003,.003,2);let ae=$(ge,0,0,-.034),fe=[-1,0,1].map(Ee=>$(ge,Ee*.086,0,0));Q=Ee=>ne(2,Ee===null?ae:fe[Ee])}function re(Me,G,ae,fe,Ee,Se){q(Me,G,ae,fe,Ee,Se),Y(ge,o,o,Me-Se*S/2,G-.004*S,.001,Se*S*.84,.016*S,.005,.004,.001,3);let xe=$(ge,Se*S,0,0);Z=Ie=>ne(3,Ie&&xe)}function se(Me,G,ae,fe,Ee=ve){let Se=Kn(Me+.036,G+.036,.018);te(ge,mo(Se,.008,.003,[Ti(Kn(Me,G,.006),0)]),t,s,0,ae,Ee);let xe=lw(Me,G,fe);return xe.mesh.applyMatrix4(W.makeTranslation(0,ae,Ee+.004).premultiply(ge)),D.add(xe.mesh),xe}let le=(Me,G,ae)=>te(F,ws([[ae-.018,G],[ae-.018,G+.011],[ae+.001,G+.009],[ae+.005,G+.004],[ae+.005,G-.012]],Me,.003),o,o);function _e(Me,G){let ae=gg("girih",.024),fe=Math.min(sl,Math.floor(G/2/ae*sl))/sl;Y(Me,i,r,0,0,0,G,.031,.003,.001,.0012);for(let Ee of[-.5,.5])z(Me,vg("girih",.024,fe),d(i),Ee*ae*fe,0,.0036)}function L(Me,G){let ae=N(Me*.17,1.505,-.075,-.1),fe=.068,Ee=-.114,Se=Qu([[-.045,-.158],[.045,-.158],[.045,fe-.041],[.075,fe-.041],[.075,fe+.041],[-.075,fe+.041],[-.075,fe-.041],[-.045,fe-.041]]),xe=Kn(.262,.344,.006),Ie=Ti(Se,0);te(ae,mo(Kn(.3,.382,.018),.09,.004,[Ti(xe,0)]),e,r,0,0,-.09),O(ae,xe,r,-.004,0),z(ae,Ss(Ti(xe,0),-.004,[Ie]),i),O(ae,Se,s,-.045,-.004),z(ae,Ss(Ie,-.045),t),z(ae,Wr(cw(0,fe,.03),[[-.007,-.044],[0,-.044]]),l,0,0,0,G+5),K(ae,Me<0?"LEFT":"RIGHT",.024,Me<0?-.094:-.088,.151,-.004,i),K(ae,"HELD",.021,.092,fe+.055,-.004,i),K(ae,"SPENT",.021,.088,Ee,-.004,i),K(ae,"scale",.17,-.0625,-.066,-.004,i);for(let Ve of[-1,1])Y(ae,s,r,Ve*.054,fe,-.026,.031,.05,.016,.003,.003,G+(Ve>0));Y(ae,s,s,0,fe,-.022,.15,.082,.01,.003,.003,G+2);for(let Ve of[-.024,0,.024])Y(ae,r,r,0,fe+Ve,-.012,.13,.009,.003,.002,.0015,G+2);Y(ae,r,r,0,fe,-.028,.072,.072,.029,.006,.004,G+3),K(ae,"letter A",.056,0,fe,.001,r,G+3),z(ae,Gr([[.037,-.028],[.037,-.004]],32),s,0,fe,0,G+4),z(ae,Gr([[.037,-.004],[.033,.001],[0,.001]],32),a,0,fe,0,G+4),K(ae,"letter B",.054,0,fe,.001,a,G+4),k.push({first:G,spent:$(ae,0,Ee-fe,0),away:$(ae,0,0,-.054),left:$(ae,-.03,0,0),right:$(ae,.03,0,0)})}function I(Me,G){let ae=N(Me*.012,1.452,-.15,-.32,-Me*.2),fe=Me*.236,Ee=Kn(.38,.19,.006,fe,-.014),Se=[Ti(Ee,0)];te(ae,mo(Kn(.464,.272,.018,fe),.05,.004,Se),e,r,0,0,-.05),O(ae,Ee,s,-.014,0),z(ae,Ss(Se[0],-.014),i),K(ae,"field",.172,fe,-.014,-.014,i),K(ae,Me<0?"LEFT":"RIGHT",.026,fe-.15,.108,0),ue(ae,.464,.272,0,fe);for(let xe=0;xe<6;xe++)Y(ae,s,s,fe,.066-xe*.032,-.012,.376,.029,.008,.003,.004,G);["A","B"].forEach((xe,Ie)=>K(ae,"report "+xe,.178,fe,-.014,-.012,o,G+1+Ie)),k.push({first:G,away:$(ae,0,0,-.03)})}function X(Me,G,ae,fe){let Ee=Math.atan(G*Me/2),Se=Me/2*(1-G*.185);for(let xe of[-1,1]){let Ie=N(xe*Se,ae,-.09,0,xe*(Math.PI/2-Ee));Y(Ie,e,r,0,0,5e-4,.27,fe,.005,.018,.002),ue(Ie,.27,fe,.0055)}}let ee;if(T){Re(1.2);let Me=-.142,G=.098,ae=.345,fe=(Et,hi=0)=>[.05+Et*Sa(v)+hi*Ta(v),1+Et*Ta(v)-hi*Sa(v)];te(F,ws([[.275,.755],[.275,.8],fe(Me),fe(G),[-.275,fe(G)[1]],[-.275,.725],[.2,.725]],1.74,.005,.36),e,r),X(1.74,.36,.905,.27);let Ee=j(-.43,0,.24,.06),Se=j(.43,0,.27,.02);Le(1.36,.226,-.02,[Ee,Se].map(Et=>Et.map(hi=>({...hi,y:hi.y+.02}))));for(let Et=0;Et<9;Et++)Y(ge,s,s,-.43+(Et-4)*.032,-.0057,.001,.013,.07,.006,.003,.003);B(0,0,.8),re(.43,0,.285,"HANDOVER",["PENDING","COMPLETE"],.134),te(F,ws([fe(G+.003,0),fe(G+.003,.02),fe(ae,.02),fe(ae+.012,.008),[-.235,1.12],[-.235,fe(G)[1]]],1.24,.005),e,r),ee=se(1.14,.178,.221,1440,.02);let[xe,Ie]=fe(Me),Ve=.275-xe,st=Ie-.8,qe=N(0,(Ie+.8)/2,(xe+.275)/2,-Math.atan2(Ve,st)),Mt=Kn(1.03,.1,.006);te(qe,mo(Kn(1.09,.138,.018),.007,.003,[Ti(Mt,0)]),e,r,0,.004),O(qe,Mt,s,.001,.007,0,.004),K(qe,"order",.1,0,.004,8e-4,ln(9273961,.14)),_e(N(0,.7775,.2755),1.24),oe()}else{Re(1.12);let Me=Ee=>[.17+Ee*Sa(v),1.01+Ee*Ta(v)],G=.345;te(F,ws([[.232,.86],Me(-.105),Me(G),[-.275,Me(G)[1]+.004],[-.275,.725],[.18,.725]],M==="gate"?1.4:1.58,.005,.3),e,r),X(M==="gate"?1.4:1.58,.3,1.01,.44);let ae=j(-.27,0,.204,.012),fe=j(.27,0,.2,.02);Le(1.1,.424,.121,[ae,fe].map(Ee=>Ee.map(Se=>({...Se,y:Se.y-.121})))),B(0,0,.56),ie(-.27,0),re(.27,0,.272,"RECORD",["NONE","SAVED"],.1),ee=se(.94,.22,.196,1280),le(.34,.92,.224),_e(N(0,1.327,-.02),M==="gate"?.72:.96),te(F,ws([[-.0205,1.29],[-.0205,1.346],[-.2,1.346],[-.2,1.29]],M==="gate"?.74:.98,.004),e,s);for(let Ee of[-1,1])(M==="gate"?L:I)(Ee,Ee<0?4:M==="gate"?10:7);M==="gate"&&Y(N(0,1.573,-.112,-.1),s,r,0,0,0,.05,.018,.012,.003)}function oe(){let Me=new ke().makeRotationX(-Math.PI/2).setPosition(.69,0,-.1),G=(ae,fe)=>z(Me,Gr(fe,32),ae);G(e,[[.1,1.084],[.1,1.094],[.096,1.098],[.062,1.098],[.052,1.108],[.052,1.288]]),G(r,[[.052,1.288],[.056,1.291],[.056,1.296],[.052,1.299]]),G(e,[[.052,1.299],[.148,1.33],[.154,1.338],[.154,1.358]]),G(r,[[.154,1.358],[.149,1.363]]),G(t,[[.149,1.363],[.14,1.363],[.14,1.38],[0,1.38]])}let J=new ze(Yn(U),E);for(let Me of U)Me.dispose();D.add(J),n.add(D);let{normal:de,travel:ce}=p[M],be=new H(3.4,.92,-.3),ye=new H,he=1/0,Ce=!1;function Ne(){let Me=Ce?0:Np(he),G=Ce?+(he<dr):Bp(he);A.value[1].copy(de).multiplyScalar(-ce*Me),C.value.copy(ye).lerp(be,G),R.value.w=.05+.55*G}let Be;function De(Me,G,ae){Be=iw(M,Me,G,M===ae),ee.draw(Be,T),Be.lit?ye.set(1.05,.27,-.07):ye.set(.04,.17,.21),Ne(),Z(T?Me.scene==="solved":!!Be.lanes),Q?.(Be.lanes?Me.row:null),k.forEach((Ee,Se)=>{let xe=Be.lanes&&G[Se],{first:Ie,away:Ve}=Ee;if(M==="gate"){let st=Mg(xe,Me.row),qe=st==="held";ne(Ie,qe?null:Ee.left),ne(Ie+1,qe?null:Ee.right),ne(Ie+2,st==="spent"?null:Ve),ne(Ie+5,xe&&st==="free"?null:Ve);for(let[Mt,Et]of["A","B"].entries())ne(Ie+3+Mt,xe?.slot!==Et?Ve:qe?null:Ee.spent)}else{ne(Ie,!xe||xe.receipt==="Pending"?null:Ve);for(let[st,qe]of["A","B"].entries())ne(Ie+1+st,xe?.receipt===qe?null:Ve)}})}return Eg(()=>Be&&ee.draw(Be,T)),{update:De,press(Me,G){return he<dr?!1:(Ce=G,he=Me||G?0:Es,Ne(),!0)},tick(Me){he!==1/0&&(he+=Me,he>=dr&&(he=1/0),Ne())}}}let m={main:g("main",0,-.28),gate:g("gate",-4,-5.28),archive:g("archive",4,-5.28)},f=Object.values(m);function _(M,b,w){for(let T of f)T.update(M,b,w)}function x(M,b=!1,w=!1){return Object.hasOwn(m,M)&&m[M].press(b,w)}function y(M){for(let b of f)b.tick(M)}return _({scene:"deck"},[],"main"),{update:_,press:x,tick:y,anchors:p}}var Hp=Math.PI*2,{sin:Ts,cos:al}=Math,ef=166,{smoothstep:tf,lerp:cl}=ht,Tg=(n,e,t)=>new H(n,e,t);function ll(n,e,t,i=!1,r=1){let s=[],o=[],a=[];for(let l=0;l<=e;l++)for(let h=0;h<=n;h++){let u=t(h/n,l/e);if(s.push(u.x,u.y,u.z),o.push((u.z-.3*u.x)*r/1e3,(u.y+.3*u.x)*r/1e3),!h||!l)continue;let d=s.length/3-1,p=d-n-2,v=i?d-1:p+1,g=i?p+1:d-1;a.push(p,v,d,p,d,g)}let c=new Ze;return c.setAttribute("position",new Pe(s,3)),c.setAttribute("uv",new Pe(o,2)),c.setIndex(a),c.computeVertexNormals(),c.userData.mapped=!0,c}function Ag(n){let e=kp(),{gaze:t,lamp:i}=e.ware,r=ln(15774814,.3,1,3),s=ln(15774814,.22,1,3),o=ln(529956,.5),a=ln(66052,.9),c=ln(928064,.24,0,1),l=ln(14208178,.3,0,2),h=ln(16777215,.5,0,5),u=ln(16777215,.1,0,6),d=[],p=(E,A)=>(d.push(Op(A,E)),A);function v(E,A){p(E,Gr(A,48).rotateX(-Math.PI/2))}function g(E,A,R=40){p(E,Gr(A,R).translate(0,ef,0))}function m(E,A,R,P=r){let C=Array.from({length:R+1},(D,U)=>E(U/R));p(P,new ji(new ni(C),R,A,5))}v(a,[[138,0],[138,3]]),v(o,[[146,3],[146,18]]),v(r,[[146,18],[142,22]]),v(o,[[142,22],[116,34],[112,34],[112,24]]),v(a,[[112,26],[84,26]]),v(h,[[105,26],[104,30],[98,30],[97,26]]),v(o,[[86,26],[86,58],[83,62],[79,62],[66,46]]);let f=E=>172-84*E**1.4;function _(E){return E<.34?120*Math.sqrt(1-((.34-E)*2.62)**2):120*Math.max(0,1-((E-.34)/.66)**1.9)**.84}function x(E,A,R=0){let P=_(E)+R*Math.min(1,(1-E)*6);return Tg(P*Ts(A),f(E)+P*1.03*al(A),112-345*E)}let y=E=>cl(1.18,.3,tf(E,-.05,.9))+.16*Ts(Math.PI*Math.min(1,E*1.7));p(c,ll(22,20,(E,A)=>x(A,(2*E-1)*y(A),2.2),!0,2.1));let M=E=>E<.5?_(E):cl(_(.5),16,tf(E,.42,1.3));function b(E,A,R,P,C,D,U){let k=W=>{let N=cl(A,R,W);return{s:N,r:M(N),a:cl(P,C,W),w:D*Ts(Math.PI*(.04+.96*W)**.62)**.8}},F=(W,N,z=0)=>{let{s:te,r:Y,a:O,w:ne}=k(W),$=O+N*ne/Math.max(Y,34),K=Y+U*(1-.6*W)+z;return Tg(E*K*Ts($),f(te)+K*1.03*al($),112-345*te)};p(l,ll(9,18,(W,N)=>F(N,2*W-1,8*Math.sqrt(Math.max(0,1-(2*W-1)**2))*(1-.5*N)),E>0)),p(l,ll(2,10,(W,N)=>F(N,2*W-1,-2.5),E<0));for(let W of[-1,1])m(N=>F(N,W),1.9,18);m(W=>F(.05+.85*W,.1-.25*W,7.6*(1-.5*W)),.75,10,r)}for(let E of[-1,1]){let A=E>0;p(l,ll(22,20,(P,C)=>x(C,E*cl(y(C),Math.PI,P)),A)),m(P=>x(P*.96,E*y(P*.96),2),2.4,28),b(E,.4,1.3,1.7,2.02,27,5),b(E,.33,1.13,1.5,1.66,33,13),b(E,.27,.92,1.24,1.3,38,21);let R=(P,C)=>x(.24+.058*al(Hp*P)*C,E*(2.24+.13*Ts(Hp*P)*C),1.6);p(a,ll(14,1,R,A)),m(P=>R(P,1),2,14);for(let P=-2;P<=2;P++){let C=Math.sqrt(1-(P/2.9)**2);m(D=>x(.24+.058*P/2.9,E*(2.24+.13*C*(2*D-1)),2),1.2,4)}}g(o,[[70,88],[70,119]]),g(r,[[70,119],[66,123]]),g(o,[[66,123],[57,123]]),g(r,[[57,123],[54,119],[54,109]]),g(a,[[54,114],[52,110],[49,110]]),g(s,[[50.5,108],[50,111.5],[47.5,111.5],[46.5,108]]);for(let E=0;E<12;E++){let A=E%3===0,R=new Nt(A?2:1.4,A?7:4,2).translate(0,61.5,122.6);p(r,R.rotateZ(E*Hp/12).translate(0,ef,0))}let w=Gr([[47.5,108.5],[38,111],[25,113],[12,114],[0,114.3]],40).translate(0,ef,0);for(let E=0;E<w.attributes.uv.count;E++){let{position:A,uv:R}=w.attributes;R.setXY(E,A.getX(E)/47.5,(A.getY(E)-ef)/47.5)}p(u,w);let T=new ze(Yn(d),e);for(let E of d)E.dispose();T.name="Guide \u2022 charging perch",T.position.set(.69,1.38,-.38),T.rotation.y=-1.24,T.scale.setScalar(.001),T.castShadow=T.receiveShadow=!0,n.add(T);function S(E,A){let R=A?.alert??0,P=A?.dawn??.5;t.value.set(.16+.07*Ts(E*.71)*Ts(E*.36),.03+.035*Ts(E*.91)-.05*R,.3+.07*tf(P,.5,1)-.13*R+.008*al(E*1.64),1+.25*tf(P,.5,1));let C=.82+.1*al(E*.8);i.value.set(1.3*C,.3*C,-.12*C)}return S(0),{update:S}}function hw(){let e=new Uint8Array(262144),t=317;function i(){return t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296-.5}for(let s=0;s<256;s++){let o=i()*36,a=s*Math.PI*2/256;for(let c=0;c<256;c++){let l=c*Math.PI*2/256,h=o+45*i(),u=Math.sin(3*l+Math.cos(5*a))*Math.sin(7*a+2*Math.sin(l)),d=4*(s*256+c);e[d]=128+h,e[d+1]=190+h+23*u,e[d+3]=255}}let r=new qt(e,256,256);return r.wrapS=r.wrapT=rn,r.magFilter=Tt,r.minFilter=It,r.generateMipmaps=!0,r.anisotropy=4,r.needsUpdate=!0,r}var rf=`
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
`;function sf(n,e=""){return n.replace("#include <lights_fragment_begin>",ot.lights_fragment_begin.replace("#if ( NUM_DIR_LIGHTS > 0 )",`vec3 lampGlare = reflectedLight.directSpecular, lampWash = reflectedLight.directDiffuse;
#if ( NUM_DIR_LIGHTS > 0 )`).replace("getDirectionalLightInfo( directionalLight, directLight );",`
      getDirectionalLightInfo( directionalLight, directLight );
      if ( dot( geometryNormal, directLight.direction ) > 0. )
        directLight.color *= windowSun( vPlace, inverseTransformDirection( directLight.direction, viewMatrix ) );`).replace("#if ( NUM_RECT_AREA_LIGHTS > 0 )",e+`
#if ( NUM_RECT_AREA_LIGHTS > 0 )`))}function uw(n){let e=hw(),t=new Bt({vertexColors:!0,metalness:1,roughness:1,roughnessMap:e,bumpMap:e,bumpScale:.3});return t.onBeforeCompile=i=>{Object.assign(i.uniforms,n),i.vertexShader=i.vertexShader.replace("void main() {",`
        attribute vec4 finish;
        varying vec4 vFinish;
        varying vec3 vPlace;
        void main() {
          vFinish = finish;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vPlace = (modelMatrix * vec4(transformed, 1.)).xyz;`),i.fragmentShader=sf(i.fragmentShader.replace("void main() {",`
        uniform float service, siren, homing, daylight;
        uniform vec3 skylight, bounce;
        varying vec4 vFinish;
        varying vec3 vPlace;
        ${rf}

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
        reflectedLight.directDiffuse = lampWash + (reflectedLight.directDiffuse - lampWash) * daylight;`).replace("windowSun( vPlace","hallSun( vPlace")},t}function Vp({half:n,spring:e,radius:t,turn:i,apex:r},s=12,o=12,a=3){let c=n-t,l=Math.cos(i),h=Math.sin(i),u=c+t*l,d=e+t*h,p=-u,v=r-d,g=-(p*p+v*v)/(2*(p*l+v*h)),m=u-g*l,f=d-g*h,_=Math.atan2(r-f,-m),x=[];for(let y=0;y<=s;y++){let M=_+(i-_)*y/s;x.push({x:m+g*Math.cos(M),y:f+g*Math.sin(M),nx:Math.cos(M),ny:Math.sin(M)})}x[0].x=0;for(let y=1;y<=o;y++){let M=i*(1-y/o);x.push({x:c+t*Math.cos(M),y:e+t*Math.sin(M),nx:Math.cos(M),ny:Math.sin(M)})}for(let y=1;y<=a;y++)x.push({x:n,y:e*(1-y/a),nx:1,ny:0});return x}var zp=(n,e)=>Vp({half:n,spring:e-.86*n,radius:.62*n,turn:1.01,apex:e},4,5,1);function nf(){let n=[],e=[],t=[],i=[],r=[],s=[];function o(m,f,_,x,y,M,b,w=1,T=1){n.push(f,_,x),e.push(y,M,b);let S=Math.abs(y),E=Math.abs(M),A=Math.abs(b);return S>=E&&S>=A?t.push(x,_):E>=A?t.push(f,x):t.push(f,_),i.push(m.r,m.g,m.b,w),r.push(m.metal,m.rough,m.service*T,m.siren),n.length/3-1}function a(m,f,_,x,y,M,b=1,w=1){let T=x[0]-f[0],S=x[1]-f[1],E=x[2]-f[2],A=y[0]-_[0],R=y[1]-_[1],P=y[2]-_[2],C=S*P-E*R,D=E*A-T*P,U=T*R-S*A,k=Math.hypot(C,D,U);if(k<1e-9)return;let F=C*M[0]+D*M[1]+U*M[2]<0,W=(F?-1:1)/k;C*=W,D*=W,U*=W;let N=(te,Y)=>typeof te=="number"?te:te[Y],z=o(m,...f,C,D,U,N(b,0),N(w,0));o(m,..._,C,D,U,N(b,1),N(w,1)),o(m,...x,C,D,U,N(b,2),N(w,2)),o(m,...y,C,D,U,N(b,3),N(w,3)),F?s.push(z,z+2,z+1,z,z+3,z+2):s.push(z,z+1,z+2,z,z+2,z+3)}function c(m,f,_,x=1,y=x,M=1,b=1){let w=n.length/3,T=null;f.forEach((S,E)=>{let A=_[E];if(o(m,...S,x,M),o(m,...A,y,b),!E)return;let R=f[E-1],P=_[E-1];if(T===null){let D=A[0]-R[0],U=A[1]-R[1],k=A[2]-R[2],F=P[0]-S[0],W=P[1]-S[1],N=P[2]-S[2],z=(U*N-k*W)*S[3]+(k*F-D*N)*S[4]+(D*W-U*F)*S[5];Math.abs(z)>1e-12&&(T=z<0)}let C=w+2*E;T?s.push(C-2,C+1,C,C-2,C-1,C+1):s.push(C-2,C,C+1,C-2,C+1,C-1)})}function l(m,f,_,x,y,M,b,w="",T=1){let S={r:[[_,x,M],[_,y,M],[_,y,b],[_,x,b],[1,0,0]],l:[[f,x,M],[f,x,b],[f,y,b],[f,y,M],[-1,0,0]],t:[[f,y,M],[f,y,b],[_,y,b],[_,y,M],[0,1,0]],b:[[f,x,M],[_,x,M],[_,x,b],[f,x,b],[0,-1,0]],f:[[f,x,b],[_,x,b],[_,y,b],[f,y,b],[0,0,1]],k:[[f,x,M],[f,y,M],[_,y,M],[_,x,M],[0,0,-1]]};for(let E in S)w.includes(E)||a(m,...S[E],T)}function h(m,f,_,x,y=8,M=!1){let b=[_[0]-f[0],_[1]-f[1],_[2]-f[2]],w=Math.hypot(...b);b.forEach((C,D)=>{b[D]=C/w});let T=Math.abs(b[1])>.9?[1,0,0]:[0,1,0],S=[b[1]*T[2]-b[2]*T[1],b[2]*T[0]-b[0]*T[2],b[0]*T[1]-b[1]*T[0]],E=1/Math.hypot(...S);S.forEach((C,D)=>{S[D]=C*E});let A=[b[1]*S[2]-b[2]*S[1],b[2]*S[0]-b[0]*S[2],b[0]*S[1]-b[1]*S[0]],R=[],P=[];for(let C=0;C<=y;C++){let D=Math.cos(C*2*Math.PI/y),U=Math.sin(C*2*Math.PI/y),k=[0,1,2].map(F=>D*S[F]+U*A[F]);R.push([f[0]+x*k[0],f[1]+x*k[1],f[2]+x*k[2],...k]),P.push([_[0]+x*k[0],_[1]+x*k[1],_[2]+x*k[2],...k])}if(c(m,R,P),M)for(let[C,D]of[[R,-1],[P,1]])for(let U=1;U<y-1;U+=2){let k=b.map(F=>F*D);a(m,C[0].slice(0,3),C[U].slice(0,3),C[U+1].slice(0,3),C[Math.min(U+2,y)].slice(0,3),k)}}function u(m,f,_,x){for(let y=1;y<m.length;y++){let M=m[y-1],b=m[y];if(!b.m)continue;let w=b.x-M.x,T=b.r-M.r,S=Math.hypot(w,T),E=[],A=[];for(let R=0;R<=x;R++){let P=Math.cos(R*2*Math.PI/x),C=Math.sin(R*2*Math.PI/x),D=[T/S,-w/S*C,-w/S*P];E.push([M.x,f+M.r*C,_+(M.z??0)+M.r*P,...D]),A.push([b.x,f+b.r*C,_+(b.z??0)+b.r*P,...D])}c(b.m,E,A,M.shade??1,b.shade??1,b.lit?.[0]??1,b.lit?.[1]??1)}}function d(m,f,_,{faces:x=[-1,1],scale:y=null}={}){for(let M of x){let[b,w]=_[0];for(let[T,S,E,A=1]of _.slice(1)){let R=T-b,P=S-w,C=Math.hypot(R,P),D=[],U=[];m.forEach((k,F)=>{let[W,N]=y?y(k,F):[1,1],z=k.x?k.nx:0,te=k.x?k.ny:1/k.ny,Y=[-k.nx*P/C,-k.ny*P/C,M*R/C];D.push([k.x+b*W*z,k.y+b*W*te,f+M*w*N,...Y]),U.push([k.x+T*W*z,k.y+T*W*te,f+M*S*N,...Y])}),E&&c(E,D,U,A),b=T,w=S}}}function p(m,f,_,x,y,M){let b=f.length,w=P=>{let C=f[(P+b)%b],D=f[(P+1)%b],U=Math.hypot(D[0]-C[0],D[1]-C[1]);return[(C[1]-D[1])/U,(D[0]-C[0])/U]},T=f.map(([P,C,D=0],U)=>{let k=w(!_&&!U?0:U-1),F=w(!_&&U===b-1?U-1:U),W=k[0]+F[0],N=k[1]+F[1],z=Math.hypot(W,N);W/=z,N/=z;let te=y/2/Math.max(.34,W*F[0]+N*F[1]);return[[-1,0],[-.56,1],[.56,1],[1,0]].map(([Y,O])=>x(P+Y*te*W,C+Y*te*N,O*(M+D)))}),[S,E]=f[0],A=x(S,E,0),R=x(S,E,1).map((P,C)=>P-A[C]);for(let P=0;P<(_?b:b-1);P++){let C=T[P],D=T[(P+1)%b];for(let U=0;U<3;U++)a(m,C[U],D[U],D[U+1],C[U+1],R)}}function v(m,f,_,x,y,M){for(let{points:b,closed:w,crossings:T}of f){let S=[],E=b.length-(w?0:1);for(let A=0;A<E;A++){let[R,P]=b[A],[C,D]=b[(A+1)%b.length],U=.72*x/Math.hypot(C-R,D-P);S.push([R,P,0]);let k=0;for(let{at:F,over:W}of T){if(Math.floor(F)!==A)continue;let N=F-A,z=W?M:-M;for(let te of[Math.max(N-U,k+.02),Math.min(N+U,.985)])te<=k||(S.push([R+te*(C-R),P+te*(D-P),z]),k=te)}}w||S.push([...b.at(-1),0]),p(m,S,w,_,x,y)}}function g(){let m=new Ze,f=n.length/3,_=new Int8Array(4*f);for(let M=0;M<f;M++)for(let b=0;b<3;b++)_[4*M+b]=Math.round(127*e[3*M+b]);let x=new Uint16Array(4*f),y=new Uint8Array(4*f);for(let M=0;M<4*f;M++)x[M]=65535*i[M]+.5,y[M]=255*Math.min(1,r[M])+.5;return m.setIndex(s),m.setAttribute("position",new Pe(n,3)),m.setAttribute("normal",new et(_,4,!0)),m.setAttribute("uv",new Pe(t,2)),m.setAttribute("color",new et(x,4,!0)),m.setAttribute("finish",new et(y,4,!0)),m}return{face:a,strip:c,box:l,rod:h,turned:u,sweep:d,strap:p,weave:v,finish:g}}function Rg(n){let e=new pt;e.name="Perch \u2022 observation gallery";let t={service:{value:1},siren:{value:0},homing:{value:0},daylight:{value:.3},skylight:{value:new Fe},bounce:{value:new Fe}},i=uw(t),r=(B,j,q,Q=0,Z=0)=>{let{r:ie,g:re,b:se}=new Fe(B);return{r:ie,g:re,b:se,metal:j,rough:q,service:Q/8,siren:Z}},s=r(329999,.3,.74),o=r(1713202,.5,.5),a=r(923169,.42,.58),c=r(3556954,.7,.4),l=r(666211,.3,.36),h=r(14721098,.94,.28),u=r(9328176,.85,.4),d=r(16754243,.2,.4,.5),p=r(16752955,.1,.4,4.6),v=r(8117478,.1,.4,1.1),g=r(2821385,.2,.3,0,1),m=(B,j=16752955)=>r(j,.1,.5,B),f={half:7.42,spring:3.6,radius:1.6,turn:1.45,apex:5.57},_=Vp(f,14,12,2),y=Vp({half:7.74,spring:2.3,radius:2.9,turn:1.309,apex:6.05},14,14,5),M=B=>{let j=1;for(;j<y.length-1&&y[j].x<B;)j++;let q=y[j-1],Q=y[j];return q.y+(Q.y-q.y)*(B-q.x)/(Q.x-q.x)+.22},b={rise:.66,run:.92,width:Math.hypot(.66,.92)};function w(B,j,q){let Q=j/b.width,Z=-q*b.run/b.width;return[B.x+(b.rise*Q+Z)*B.nx,B.y+(b.rise*Q+Z)*B.ny,-7.42+b.run*Q+q*b.rise/b.width]}let T=nf(),S=nf(),E=nf(),A=nf();function R(){let B=r(16754243,.2,.4,.3);S.sweep(_,-7.7,[[.02,0],[.02,.046,s],[.008,.058,u],[.008,.084,B],[-.006,.1,h],[-.004,.15,a],[.012,.18,u],[0,.2,h],[0,.225,h],[.02,.245,u],[.02,.28,s],[.075,.28,s],[.088,.292,h],[.104,.292,h],[.115,.28,u],[.62,.28,a]]);let j=_.filter(Z=>Z.y>3.6);for(let[Z,ie,re,se,le]of[[0,.05,u,0,.035],[.05,.085,h,.035,.035],[.085,.12,u,.035,0],[.12,.2,s,0,0],[.2,.214,h,.006,.006],[.214,.93,a,0,0],[.93,.944,h,.006,.006],[.944,1.02,s,0,0],[1.02,1.06,u,0,.04],[1.06,1.1,h,.04,.04],[1.1,1.132,u,.04,0]]){let _e=(L,I)=>j.map(X=>{let ee=(le-se)/(ie-Z),oe=b.rise/b.width,J=b.run/b.width,de=1/Math.hypot(1,ee),ce=-ee*de;return[...w(X,L,I),X.nx*(ce*oe-de*J),X.ny*(ce*oe-de*J),ce*J+de*oe]});S.strip(re,_e(Z,se),_e(ie,le))}let q=[],Q=[];for(let Z of j){let[ie,re]=w(Z,b.width,0);q.push([ie,re,-6.47,0,0,-1]),Q.push([ie,Math.min(re,ie<5.85?M(ie):5.2),-6.47,0,0,-1])}S.strip(s,q,Q);for(let Z of[4.35,5.5]){let ie=j.findIndex(le=>le.x>Z),re=j[ie],se=(le,_e,L)=>w({x:re.x+le*re.ny,y:re.y-le*re.nx,nx:re.nx,ny:re.ny},_e,L);S.strap(u,[[-.27,.566],[.27,.566]],!1,se,.15,.03),S.strap(p,[[-.21,.566],[.21,.566]],!1,se,.045,.042)}}function P(){let{half:Q,spring:Z,radius:ie,turn:re,apex:se}=f,le=Q-ie+ie*Math.cos(re),_e=Z+ie*Math.sin(re),L=-(le*le+(se-_e)**2)/(2*((se-_e)*Math.sin(re)-le*Math.cos(re))),I=le-L*Math.cos(re),X=_e-L*Math.sin(re),ee=(ye,he,Ce)=>{let Ne=(Math.abs(ye)-I)/L,Be=Math.sqrt(1-Ne*Ne);return w({x:ye,y:X+L*Be,nx:Math.sign(ye)*Ne,ny:Be},he+.566,Ce)},oe=[0,-.81,.58],J=ye=>Math.abs(ye)<2.94?.5:.5*(3.48-Math.abs(ye))/(3.48-2.94),de=[-3.48,-2.94,-2.2,-1.47,-.73,0,.73,1.47,2.2,2.94,3.48];for(let ye=1;ye<de.length;ye++){let he=de[ye-1],Ce=de[ye];T.face(l,ee(he,-J(he),.012),ee(Ce,-J(Ce),.012),ee(Ce,J(Ce),.012),ee(he,J(he),.012),oe)}let ce=(ye,he,Ce)=>ee(ye,he,Ce+.012),be=[[-2.94,-.5],[0,-.5],[2.94,-.5],[3.48,0],[2.94,.5],[0,.5],[-2.94,.5],[-3.48,0]];T.strap(h,be,!0,ce,.05,.062),T.strap(u,be.map(([ye,he])=>[ye*.985,he*.885]),!0,ce,.016,.022),T.weave(h,rl(Ea(7,.84,1.12)),(ye,he,Ce)=>ce(ye,1.05*he,Ce),.042,.036,.016);for(let ye of[-1,1])T.strap(u,[[ye*2.955,-.445],[ye*2.955,.445]],!1,ce,.03,.058);for(let ye=-3;ye<=3;ye++){let he=zi(8,ye?.062:.078,ye*.84,0,Math.PI/8);T.strap(ye?u:h,he,!0,ce,.022,.03),T.face(ye?d:v,...[1,3,5,7].map(Ce=>ce(...he[Ce],.012)),oe)}for(let ye of[-1,1])T.strap(h,zi(4,.1,ye*3.16,0),!0,ce,.024,.03)}function C(){T.box(a,-7.5,7.5,0,.284,-8.1,-7.57,"bk"),T.box(c,-7.5,7.5,.262,.312,-8.12,-7.545,"k"),T.box(h,-7.5,7.5,.292,.311,-7.545,-7.522,"k");for(let B=-6;B<=6;B++){let j=B*1.18;T.box(o,j-.55,j+.55,.055,.235,-7.57,-7.525,"kb"),T.box(u,j-.16,j+.16,.1,.18,-7.525,-7.5,"k"),T.box(p,j-.132,j+.132,.122,.158,-7.5,-7.485,"k")}for(let[B,j,q,Q]of[[.99,.038,h,20],[.923,.016,u,8],[.48,.017,c,8]])T.rod(q,[-7.78,B,-7.35],[7.78,B,-7.35],j,Q);for(let B=-5;B<=5;B++){let j=B*1.516;T.rod(o,[j,0,-7.35],[j,.982,-7.35],.032,8);for(let[q,Q,Z,ie]of[[0,.035,.11,a],[.035,.1,.066,c],[.14,.026,.07,h],[.87,.1,.046,u]])T.rod(ie,[j,q,-7.35],[j,q+Q,-7.35],Z,10,q<.87);T.rod(u,[j-.058,.99,-7.35],[j+.058,.99,-7.35],.048,14);for(let q of[-1,1])T.rod(h,[j+q*.046,.99,-7.35],[j+q*.067,.99,-7.35],.052,16,!0)}}function D(B,j,q){let Q=({y:Z,x:ie})=>{let re=Math.exp(-(((Z-4.3)/1.25)**2)),se=Math.max(0,1-Z/.9);return[.86+.75*re*(ie>4?1:0)+.1*se,1+.28*se*se-.2*Math.max(0,1-ie/7)]};if(B.sweep(y,j,[[.055,0],[.055,.042,s,.5],[.012,.056,u],[0,.07,h],[0,.088,h],[.012,.1,u],[.012,.2,o],[.045,.252,c],[.05,.262,h],[.07,.262,h],[.08,.25,s,.5],[.1,.25,s,.5],[.108,.268,u],[.36,.268,o],[.372,.25,s,.5],[.392,.25,h],[.402,.232,s,.5],[.72,.2,a,.7]],{scale:Q}),B.box(u,7.735,7.8,.92,2.2,j-.058,j+.058,"r"),B.box(p,7.726,7.74,1,2.12,j-.017,j+.017,"r"),B.box(c,7.7,8.05,0,.13,j-.4,j+.4,"br"),B.box(h,7.712,8.05,.13,.152,j-.385,j+.385,"br"),!!q)for(let Z=1;Z<y.length;Z++){let ie=y[Z-1],re=y[Z],se=Math.hypot(re.x-ie.x,re.y-ie.y),le=Math.max(1,Math.round(se/.42));for(let _e=0;_e<le;_e++){let L=(_e+.16)/le,I=(_e+.84)/le;if(ie.y+(re.y-ie.y)*L<.3)continue;let[X,ee]=Q(ie),[oe,J]=Q(re);for(let de of[-1,1]){let ce=(ye,he)=>{let Ce=X+(oe-X)*ye,Ne=ee+(J-ee)*ye,Be=ie.nx+(re.nx-ie.nx)*ye,De=ie.ny+(re.ny-ie.ny)*ye;return[ie.x+(re.x-ie.x)*ye+he*Ce*Be,ie.y+(re.y-ie.y)*ye+he*Ce*De,j+de*(.268*Ne+.006)]},be=.1/se;B.face(g,ce(L,.17),ce(I,.17),ce(I+be,.235),ce(L+be,.235),[0,0,de])}}}}let U=[[0,0],[.02,.3],[.09,.58],[.24,.82],[.5,1]];function k(B,j,q,Q){let Z=(q-j)/Q,ie=.28,re=.27,se=m(2.6,3021586);for(let le=0;le<3;le++){let _e=7.98-le*re,L=_e-re,I=3.2+le*ie,X=I+ie,ee=J=>_e-re*(1-Math.sqrt(Math.max(0,1-J*J))),oe=le%2?Q+1:Q;for(let J=0;J<oe;J++){let de=j+(J-le%2/2)*Z;for(let ce of[0,1]){let be=ye=>Math.min(q,Math.max(j,de+(ce?1-ye:ye)*Z));if(!(Math.abs(be(0)-be(.5))<1e-6)){for(let ye=1;ye<U.length;ye++){let[he,Ce]=U[ye-1],[Ne,Be]=U[ye],De=I+Ce*ie*.93,Me=I+Be*ie*.93;B.face(se,[L,De,be(he)],[L,Me,be(Ne)],[ee(Be),Me,be(.5)],[ee(Ce),De,be(.5)],[-1,.2,0],[1,1,.5,.5],[.06,.06,(1-Be)**2,(1-Ce)**2]),B.face(o,[L,De,be(he)],[L,Me,be(Ne)],[L,X,be(Ne)],[L,X,be(he)],[-1,0,0],[.7,.7,1,1]);let G=ae=>ae-.055*(1-ae);he&&B.face(u,[L-.004,De,be(he)],[L-.004,Me,be(Ne)],[L-.004,Me+.016,be(G(Ne))],[L-.004,De+.008,be(G(he))],[-1,0,0])}B.face(se,[L,I,be(0)],[_e,I,be(.5)],[_e,I,be(0)],[_e,I,be(0)],[0,-1,0],.8,[.1,.5,.3,.3]),!ce&&be(0)>j&&B.box(h,L-.012,L+.016,I-.02,I+.03,be(0)-.012,be(0)+.012,"r")}}}}}function F(B,j,q,Q,Z){k(B,j,q,Q),B.box(o,7.1,8.42,4.04,4.16,j,q,"r"),B.box(h,7.088,7.1,4.16-.034,4.16-.012,j,q,"r"),B.box(u,7.088,7.1,4.052,4.064,j,q,"r");let re=Math.max(2,Math.round((q-j)/.82));for(let I=0;I<=re;I++){let X=j+.05+(q-j-.1)*I/re;B.rod(c,[7.16,4.16,X],[7.16,4.16+.92,X],.015,6),B.box(u,7.125,7.195,4.16,4.16+.04,X-.035,X+.035,"b"),I&&I%2&&B.box(p,7.078,7.09,4.082,4.108,X-.12,X+.12,"r")}for(let[I,X,ee]of[[.92,.024,h],[.62,.011,u],[.32,.011,u]])B.rod(ee,[7.16,4.16+I,j+.03],[7.16,4.16+I,q-.03],X,6);B.face(a,[8.34,4.16,j],[8.34,4.16,q],[8.34,6.4,q],[8.34,6.4,j],[-1,0,0]);let se=Math.max(2,Math.round((q-j)/.8));for(let I=1;I<se;I++){let X=j+(q-j)*I/se;Math.abs(X-Z)>.55&&B.box(o,8.28,8.34,4.16,6.2,X-.03,X+.03,"rb")}let le=zp(.36,1.72),_e=m(1),L=I=>.06+.78*(I/1.72)**2;for(let I of[-1,1])for(let X=1;X<le.length;X++){let ee=le[X-1],oe=le[X],J=(de,ce,be)=>[ce,4.16+de.y+be*(de.x?de.ny:1),Z+I*(de.x+(de.x?be*de.nx:0))];for(let[de,ce]of X===le.length-1?[[0,.33],[.33,.66],[.66,1]]:[[0,1]]){let be={...ee,y:oe.y+(ee.y-oe.y)*ce},ye={...oe,y:oe.y+(ee.y-oe.y)*de};B.face(_e,J(be,8.33,0),J(ye,8.33,0),[8.33,4.16+ye.y,Z],[8.33,4.16+be.y,Z],[-1,0,0],.5,[L(be.y),L(ye.y),L(ye.y)*1.25,L(be.y)*1.25])}B.face(u,J(ee,8.3,0),J(oe,8.3,0),J(oe,8.3,.06),J(ee,8.3,.06),[-1,0,0])}for(let I of[Z-.18,Z,Z+.18])B.box(a,8.29,8.33,4.16,4.16+1.66,I-.01,I+.01,"rb");B.box(a,8.29,8.33,4.16+.82,4.16+.85,Z-.36,Z+.36,"r"),B.face(s,[5.95,5.36,j],[5.95,5.36,q],[8.42,6.34,q],[8.42,6.34,j],[0,-1,0],.35)}function W(){S.box(s,7.99,8.42,3.2,6.4,-3.99,-3.45,"rl"),S.face(s,[8.42,3.2,-7.42],[8.42,3.2,-3.4],[8.42,6.42,-3.4],[8.42,6.42,-7.42],[-1,0,0],.5),S.face(a,[7.47,3.2,-7.36],[8.42,3.2,-7.36],[8.42,6.42,-7.36],[7.47,6.42,-7.36],[0,0,1],.7),S.face(s,[0,6.42,-7.4],[8.42,6.42,-7.4],[8.42,6.42,-3.4],[0,6.42,-3.4],[0,-1,0],.5),E.face(s,[0,6.42,-3.5],[8.42,6.42,-3.5],[8.42,6.42,3.84],[0,6.42,3.84],[0,-1,0],.5),E.face(s,[8.42,0,-3.99],[8.42,0,3.84],[8.42,6.42,3.84],[8.42,6.42,-3.99],[-1,0,0],.5),E.face(s,[7.98,3.2,1.45],[8.42,3.2,1.45],[8.42,3.2,3.84],[7.98,3.2,3.84],[0,-1,0],.5);for(let q of[1.46,1.98])E.box(a,7.95,8.42,0,6.4,q-.012,q+.012,"rtb");let B=[],j=[];for(let q of _){let[Q,Z]=w(q,b.width,0);B.push([Q,Z,-6.52,0,0,1]),j.push([Q+(8.42-Q)*q.nx,Z+(6.42-Z)*q.ny,-6.52,0,0,1])}S.strip(s,B.slice(0,26),j.slice(0,26),.5)}function N(B,j,q,Q,Z){for(let[se,le]of Q)for(let _e=0;_e<Z;_e++){let L=j+(q-j)*_e/Z,I=j+(q-j)*(_e+1)/Z,X=(J,de,ce=0)=>[J,M(J)+ce,de],ee=(J,de)=>[X(se+J,L+J,de),X(le-J,L+J,de),X(le-J,I-J,de),X(se+J,I-J,de)],oe=[[ee(0,0),ee(.1,0),o,1],[ee(.1,0),ee(.114,.004),h,.8],[ee(.114,.004),ee(.15,.06),a,.8],[ee(.15,.06),ee(.24,.06),o,.7],[ee(.24,.06),ee(.27,.11),a,.5]];for(let[J,de,ce,be]of oe)for(let ye=0;ye<4;ye++)B.face(ce,J[ye],J[(ye+1)%4],de[(ye+1)%4],de[ye],[0,-1,0],be);B.face(a,...ee(.27,.11),[0,-1,0],.8)}let ie=M(5.85);B.box(o,5.74,5.98,ie-.2,ie+.12,j,q,"tfk"),B.box(h,5.728,5.74,ie-.17,ie-.15,j,q,"rfk"),B.box(u,5.76,5.96,ie-.214,ie-.2,j,q,"tfk");let re=Math.round((q-j)/.95);for(let se=0;se<re;se++){let le=j+(q-j)*(se+.5)/re;B.box(p,5.835,5.885,ie-.222,ie-.213,le-.11,le+.11,"t")}}function z(B,j,q,Q,Z,ie,re=a){let se=new Lt([[q,0],[Q,0],[Q,Z],[q,Z]].map(I=>new Ae(...I)));for(let I of ie)se.holes.push(new ii(I.map(X=>new Ae(...X))));let le=new _i(se),_e=le.attributes.position,L=le.index;for(let I=0;I<L.count;I+=3){let[X,ee,oe]=[0,1,2].map(J=>{let de=L.getX(I+J);return[j,_e.getY(de),_e.getX(de)]});B.face(re,X,ee,oe,oe,[-1,0,0])}le.dispose()}function te(B,j,q,Q,Z=.12){let ie=zp(q,Q-Z),re=ie.map(I=>[j+I.x,Z+I.y]).concat(ie.slice(1).reverse().map(I=>[j-I.x,Z+I.y]));for(let I of[-1,1])for(let X=1;X<ie.length;X++){let ee=ie[X-1],oe=ie[X],J=(de,ce,be=0)=>[ce,Z+de.y+be*(de.x?de.ny:1),j+I*(de.x+(de.x?be*de.nx:0))];B.face(o,J(ee,7.98),J(oe,7.98),J(oe,8.32),J(ee,8.32),[-1,-Y(ee),-I*Y(ee)],[1,1,.4,.4]),B.face(h,J(ee,7.972),J(oe,7.972),J(oe,7.972,.022),J(ee,7.972,.022),[-1,0,0]),B.face(u,J(ee,7.975,.05),J(oe,7.975,.05),J(oe,7.975,.062),J(ee,7.975,.062),[-1,0,0])}let se=[0,.12,.3,.6,1.05,1.7,Q-Z],le=m(4.6,2758411),_e=I=>1.5*Math.exp(-2.1*I);for(let I=1;I<se.length;I++)for(let X of[-1,1]){let ee=se[I-1],oe=se[I];B.face(le,[8.32,Z+ee,j],[8.32,Z+ee,j+X*q],[8.32,Z+oe,j+X*q],[8.32,Z+oe,j],[-1,0,0],[.7,.3,.3,.7],[_e(ee),.35*_e(ee),.35*_e(oe),_e(oe)])}B.box(h,8.306,8.32,Z+.3,1.84,j-.008,j+.008,"r");let L=(I,X,ee)=>[8.318-ee,2.02+X,j+I];B.strap(h,zi(8,.13,0,0,Math.PI/8),!0,L,.018,.02);for(let I of[0,Math.PI/4])B.strap(u,zi(4,.118,0,0,I),!0,L,.014,.014+.004*I);return B.box(u,7.965,8.3,Z,Z+.045,j-q,j+q,"rb"),B.box(p,7.95,7.972,Z+.155,Z+.195,j-q*.74,j+q*.74,"r"),B.box(a,7.955,8.02,Z+.045,Z+.14,j-q,j+q,"rb"),re}let Y=B=>B.ny>.02?B.ny:.02;function O(){let Q=Array.from({length:48},(L,I)=>{let X=I*Math.PI/24;return[-5.73+1.52*Math.cos(X),1.52+1.515*Math.sin(X)]});z(S,7.98,-7.44,-3.98,3.2,[Q]),S.turned([{x:7.98,r:1.7},{x:7.95,r:1.69,m:u},{x:7.95,r:1.665,m:h},{x:7.965,r:1.655,m:s,shade:.5},{x:7.965,r:1.635,m:s,shade:.5},{x:7.87,r:1.625,m:u},{x:7.845,r:1.6,m:h},{x:7.845,r:1.575,m:h},{x:7.862,r:1.56,m:s,shade:.5},{x:7.862,r:1.47,m:l},{x:7.845,r:1.455,m:h},{x:7.85,r:1.43,m:h},{x:7.9,r:1.415,m:u},{x:7.965,r:1.415,m:s,shade:.4},{x:7.965,r:1.32,m:s,shade:.3}],1.52,-5.73,56);for(let L=0;L<16;L++){let I=(L+.5)*Math.PI/8,X=1.52+1.515*Math.sin(I),ee=-5.73+1.515*Math.cos(I);X<.03||S.rod(h,[7.862,X,ee],[7.846,X,ee],.021,6,!0)}let Z=12,ie=7,re=4,se=m(1.1,8014370);for(let L=0;L<Z;L++){let I=(J,de)=>{let ce=(L+J*1.02)*2*Math.PI/Z+.95*de,be=1.41-.27*de**.8-.075*J;return[7.95+1.15*de,1.52+be*Math.sin(ce),-5.73+be*Math.cos(ce),ce]},X=(J,de)=>{let ce=I(J,de),be=I(J+.02,de),ye=I(J,de+.02),he=[be[0]-ce[0],be[1]-ce[1],be[2]-ce[2]],Ce=[ye[0]-ce[0],ye[1]-ce[1],ye[2]-ce[2]],Ne=[he[1]*Ce[2]-he[2]*Ce[1],he[2]*Ce[0]-he[0]*Ce[2],he[0]*Ce[1]-he[1]*Ce[0]],De=(Ne[1]*Math.sin(ce[3])+Ne[2]*Math.cos(ce[3])>0?-1:1)/Math.hypot(...Ne);return[ce[0],ce[1],ce[2],Ne[0]*De,Ne[1]*De,Ne[2]*De]};for(let J=0;J<re;J++){let de=J/re,ce=(J+1)/re,be=[],ye=[];for(let he=0;he<=ie;he++)be.push(X(de,he/ie)),ye.push(X(ce,he/ie));S.strip(J===re-1?h:u,be,ye,.45+.5*de,.45+.5*ce)}let ee=[],oe=[];for(let J=0;J<=ie;J++){let de=J/ie,ce=I(1,de),be=ce[3],ye=[0,Math.cos(be),-Math.sin(be)];ee.push([ce[0],ce[1],ce[2],...ye]);let he=1.41-.27*de**.8+.004;oe.push([ce[0],1.52+he*Math.sin(be),-5.73+he*Math.cos(be),...ye])}S.strip(se,ee,oe,.9)}let le=L=>-.82*ht.smoothstep(L,8.6,14.6),_e=[{x:9.1,r:1.14,z:le(9.1)}];for(let L=0;L<7;L++){let I=9.28+L*.86,X=.92**L,ee=.8**L,oe=(J,de,ce,be=1)=>_e.push({x:I+J,r:de,m:ce,z:le(I+J),shade:be});oe(0,1.15,a,.5*X),oe(.02,1.04,u,X),oe(.03,1.02,h,X),oe(.16,1.02,u,.7*X),oe(.18,1.06,s,.4),oe(.185,1.1,m(3.2*ee),1),oe(.2,1.15,s,.5),_e.push({x:I+.56,r:1.15,m:m(4.4*ee,3350543),z:le(I+.56),shade:.4*X,lit:[1,.1]})}_e.push({x:15.3,r:1.1,m:s,z:le(15.3),shade:.3},{x:15.3,r:.62,m:a,z:le(15.3),shade:.5},{x:15.3,r:.57,m:d,z:le(15.3)},{x:15.3,r:.01,m:s,z:le(15.3),shade:.5}),S.turned(_e,1.52,-5.73,40);for(let L=0;L<8;L++){let I=9+L*.78,X=I+.78,ee=-5.73+le(I),oe=-5.73+le(X),J=.78;S.face(a,[I,J,ee-.86],[X,J,oe-.86],[X,J,oe+.86],[I,J,ee+.86],[0,1,0],.9-.08*L);for(let de of[-1,1])S.face(m(1.5*.82**L),[I,J+.004,ee+de*.62],[X,J+.004,oe+de*.62],[X,J+.004,oe+de*.65],[I,J+.004,ee+de*.65],[0,1,0])}S.face(u,[9,.6,-5.73-.86],[9,.78,-5.73-.86],[9,.78,-5.73+.86],[9,.6,-5.73+.86],[-1,0,0])}function ne(){let B=[-2.96,.96].map(j=>te(E,j,.33,2.72));z(E,7.98,-3.46,1.46,3.2,B);for(let j of[-3.42,-2.5,.5,1.42])E.box(o,7.94,7.98,0,3.2,j-.03,j+.03,"rb")}function $(){E.face(s,[8.4,0,1.98],[8.4,0,3.66],[8.4,3.2,3.66],[8.4,3.2,1.98],[-1,0,0]),E.face(a,[7.98,0,3.66],[8.4,0,3.66],[8.4,3.2,3.66],[7.98,3.2,3.66],[0,0,-1],[1,.4,.4,1]),E.box(o,7.93,8.4,0,.3,1.98,3.66,"rb"),E.box(h,7.922,7.93,.262,.278,1.98,3.66,"r"),[[2.2,.07,c],[2.4,.05,u],[2.55,.05,u],[3.38,.085,c]].forEach(([q,Q,Z])=>{E.rod(Z,[8.2,.3,q],[8.2,3.2,q],Q,10);for(let ie of[.5,1.5,2.5])E.rod(h,[8.2,ie,q],[8.2,ie+.035,q],Q+.014,10,!0)});for(let q=0;q<13;q++){let Q=.62+q*.17;E.face(a,[8.1,Q,2.72],[8.1,Q,3.2],[8.3,Q+.13,3.2],[8.3,Q+.13,2.72],[-1,1,0],[.9,.9,.15,.15])}for(let q of[2.7,3.22])E.box(c,8.06,8.32,.5,2.86,q-.02,q+.02,"rb");E.box(u,7.915,7.93,.1,.2,2.5,3.14,"r"),E.box(p,7.905,7.916,.13,.17,2.58,3.06,"r")}function K(){E.box(a,4.5,8.4,0,5.52,3.835,4.165,"bt"),E.box(a,0,8.4,5.5,6.34,3.835,4.165,"tl");let B=[];for(let se=0;se<=10;se++){let le=Math.PI/2*(1-se/10);B.push({x:3.94+.584*Math.cos(le),y:4.94+.584*Math.sin(le),nx:Math.cos(le),ny:Math.sin(le)})}for(let se=1;se<=B.length-1;se++){let le=B[se-1],_e=B[se];for(let L of[-1,1])E.face(a,[le.x,le.y,4+L*.165],[_e.x,_e.y,4+L*.165],[4.6,5.6,4+L*.165],[4.6,5.6,4+L*.165],[0,0,L])}let j=[{x:0,y:5.524,nx:0,ny:1},...B,{x:4.524,y:0,nx:1,ny:0}];E.sweep(j,4,[[.03,0],[.03,.05,s],[.01,.066,u],[.01,.08,d],[0,.096,h],[.004,.18,o],[.03,.232,c],[.034,.244,h],[.052,.244,h],[.066,.23,s],[.09,.23,s],[.1,.246,u],[.27,.246,o],[.29,.22,h],[.3,.16,s]]);let q=3.72,Q=zp(1.02,4.25),Z=6.42;E.face(o,[4.8,0,3.835],[4.8,5.5,3.835],[8,5.5,3.835],[8,0,3.835],[0,0,-1],.8);for(let se of[-1,1])for(let le=1;le<Q.length;le++){let _e=Q[le-1],L=Q[le],I=(X,ee,oe)=>[Z+se*(X.x+(X.x?ee*X.nx:0)),.16+X.y+ee*(X.x?X.ny:1),oe];E.face(a,I(_e,0,3.83),I(L,0,3.83),I(L,.09,q),I(_e,.09,q),[0,0,-1],[.5,.5,1,1]),E.face(h,I(_e,.09,q),I(L,.09,q),I(L,.112,q),I(_e,.112,q),[0,0,-1]),E.face(o,I(_e,.112,q),I(L,.112,q),I(L,.22,q+.03),I(_e,.22,q+.03),[0,0,-1]),E.face(a,I(_e,0,3.832),I(L,0,3.832),[Z,.16+L.y,3.832],[Z,.16+_e.y,3.832],[0,0,-1],[.5,.5,1,1])}let ie=(se,le,_e)=>[Z+se,2.55+le,3.83-_e],re=[[-.62,-1.9],[.62,-1.9],[.62,.62],[0,1.18],[-.62,.62]];E.strap(h,re,!0,ie,.02,.02),E.strap(u,re.map(([se,le])=>[se*.9,le*.96]),!0,ie,.012,.012),E.weave(h,rl(il([{points:zi(8,.5),reach:3}],1.12)),ie,.03,.026,.01),E.strap(u,zi(8,.56),!0,ie,.02,.02),E.box(u,Z-.045,Z+.045,.95,1.85,3.8,3.832,"f"),E.box(p,Z-.014,Z+.014,1.02,1.78,3.788,3.8,"f"),E.box(o,4.85,8,0,.16,3.66,3.835,"fb"),E.box(h,4.85,8,.16,.176,3.67,3.835,"fb");for(let se=0;se<=4;se++){let le=se*.87-.305,_e=se*.87+.305;E.box(s,Math.max(0,le-.05),_e+.05,5.93,6.05,3.78,3.835,"f"),E.box(se?v:p,Math.max(0,le),_e,5.974,6.008,3.765,3.78,"f")}}function ue(){let Z=[0,-1,0],ie=(J,de,ce)=>[J,6.24-ce,-1+de],re=(J,de)=>[J*Math.cos(de*2*Math.PI/64),J*Math.sin(de*2*Math.PI/64)],se=new Lt([[-2.3,-2.46],[2.3,-2.46],[2.3,2.46],[-2.3,2.46]].map(J=>new Ae(...J)));se.holes.push(new ii(Array.from({length:64},(J,de)=>new Ae(...re(2.24,de)))));let le=new _i(se),_e=le.attributes.position;for(let J=0;J<le.index.count;J+=3){let[de,ce,be]=[0,1,2].map(ye=>{let he=le.index.getX(J+ye);return[_e.getX(he),6.05,-1+_e.getY(he)]});A.face(a,de,ce,be,be,Z)}le.dispose();let L=J=>{for(let de=1;de<J.length;de++){let[ce,be]=J[de-1],[ye,he,Ce,Ne]=J[de],Be=ye-ce,De=he-be,Me=Math.hypot(Be,De),G=[],ae=[];for(let fe=0;fe<=64;fe++){let[Ee,Se]=re(1,fe),xe=[Ee*De/-Me,Be/Me,Se*De/-Me];G.push([ce*Ee,be,-1+ce*Se,...xe]),ae.push([ye*Ee,he,-1+ye*Se,...xe])}A.strip(Ce,G,ae,Ne??1)}};L([[2.3,6.05],[2.29,5.98,u],[2.25,5.96,h],[2.21,5.98,h],[2.19,6.03,s,.5],[2.17,6.03,d],[2.15,6,h],[2.12,6,h],[2.1,6.05,u],[2.1,6.24,a,.6],[1.2,6.24,l,.6],[.5,6.24,l,1]]);let I=zi(16,2.09/Math.cos(Math.PI/16));A.weave(h,rl(il([{points:I,reach:5}],1.1)),ie,.062,.06,.024);let X=zi(16,1,0,0,Math.PI/16);A.weave(u,rl(il([{points:X,reach:4}],1)),ie,.036,.04,.014);let ee=m(1.6,5911826);for(let J=0;J<16;J++){let de=J*Math.PI/8,ce=1.8*Math.cos(de),be=1.8*Math.sin(de),ye=zi(8,.074,ce,be,de);A.strap(u,ye,!0,ie,.02,.034),A.face(ee,...[1,3,5,7].map(he=>ie(...ye[he],.012)),Z)}L([[.52,6.24],[.5,6.24-.07,u],[.46,6.24-.1,h],[.43,6.24-.09,h],[.4,6.24-.02,s,.5],[.33,6.24-.02,s,.5],[.31,6.24-.16,u],[.27,6.24-.19,h],[.24,6.24-.18,h]]);let oe=[];for(let J of[.24,.13,.001])oe.push(Array.from({length:25},(de,ce)=>{let be=ce*Math.PI/12;return[J*Math.cos(be),6.24-.18+.05*(J/.24)**2,-1+J*Math.sin(be),0,-1,0]}));A.strip(m(3),oe[0],oe[1],1,1,.2,.6),A.strip(m(3),oe[1],oe[2],1,1,.6,1)}R(),P(),C(),D(S,-3.72,!0),O(),F(S,-7.3,-3.99,10,-5.45),N(S,-6.45,-3.99,[[0,1.95],[1.95,3.9],[3.9,5.85]],2),D(E,1.72,!1),ne(),F(E,-3.45,1.45,15,-1),N(E,-3.45,1.45,[[2.3,4.05],[4.05,5.85]],4),F(E,1.99,3.7,5,2.86),N(E,1.99,3.84,[[0,1.95],[1.95,3.9],[3.9,5.85]],1),$(),K(),ue(),W();for(let[B,j,q]of[["window",T],["bow",S,!0],["stern",E,!0],["rosette",A]]){let Q=j.finish();for(let Z of q?[1,-1]:[1]){let ie=new ze(Q,i);ie.name="Gallery \u2022 "+B,ie.scale.x=Z,ie.receiveShadow=!0,e.add(ie)}}n.add(e);let ge=new Fe(.05,.1,.24),ve=new Fe(.2,.25,.42),Re=new Fe(1.15,.62,.26),Le=new Fe(.34,.17,.06);return e.update=(B,{dawn:j,alert:q,homing:Q=0})=>{let Z=Math.max(0,2*j-1);t.service.value=1-.86*q-.15*Z,t.siren.value=q,t.homing.value=Q,t.daylight.value=.3+.8*Z,j<.5?t.skylight.value.lerpColors(ge,ve,2*j):t.skylight.value.lerpColors(ve,Re,Z),t.bounce.value.copy(Le).multiplyScalar(Z)},e.update(0,{dawn:.5,alert:0}),e}var af=Math.PI,of=40,hl=.54,pr={brass:"#ffce7c",ivory:"#e9dfc8",dark:"#0b1a28"},cf={graphite:[1714745,0,.5,.12],shadow:[395792,0,.6],enamel:[1192010,0,.16],trim:[16764540,1,.26,.16],alloy:[5925496,.85,.36,.3],ceramic:[15129021,0,.3],hose:[1053722,0,.7]},lf=[16777215,0,.5,0,1,.16],ut=(n,e,t,i=3,r=0,s=0)=>[[1,1],[-1,1],[-1,-1],[1,-1]].flatMap(([o,a],c)=>Array.from({length:i+1},(l,h)=>{let u=(c+h/i)*af/2;return[r+o*(n/2-t)+t*Math.cos(u),s+a*(e/2-t)+t*Math.sin(u)]})),Ai=(n,e,t=0,i=0)=>new ke().makeRotationX(-t).setPosition(i,n,e),Xr=(n,e,t,i)=>new ke().makeRotationY(n*af/2).setPosition(n*e,t,i),Cg=(n,e=600)=>`${e} ${n.toFixed(1)}px Outfit, system-ui, sans-serif`;function ul(n,e){let t=document.createElement("canvas");t.width=n,t.height=e;let i=t.getContext("2d"),r={},s=[];function o(u,d,p,v,g,m,f=g){r[u]=[d/n,1-(p+g)/e,(d+v)/n,1-p/e,v/f,g/f],s.push([d,p,v,g,m])}function a(u,d,p,v,g,{align:m="center",weight:f=600,tracking:_=.08}={}){i.font=Cg(v,f),i.letterSpacing=_*v+"px",i.textAlign=m,i.fillStyle=g,i.fillText(u,d+(m==="center"?_*v/2:0),p+v*.35),i.letterSpacing="0px"}function c(u,d,p=pr.ivory){let v=0;for(let g of u){let m=g[0]==="<",f=m?g.slice(1):g,_=Math.ceil(f.length*of*.82+16);v+_>n&&(v=0,d+=54),o(g,v,d,_,48,()=>a(f,m?0:_/2,24,of,p,{align:m?"left":"center"}),of),v+=_+6}}function l(u){o("band",0,u,1024,40,(d,p)=>{let v=Math.round(d/p);i.translate(d/2,p/2),i.strokeStyle=pr.brass,i.lineWidth=2;for(let{points:g,closed:m}of Ea(v,d/v,1.18))i.beginPath(),g.forEach(([f,_],x)=>x?i.lineTo(f,_):i.moveTo(f,_)),m&&i.closePath(),i.stroke()}),o("screw",0,u+46,24,24,d=>{i.fillStyle="#7d8b97",i.beginPath(),i.arc(d/2,d/2,d/2-1,0,2*af),i.fill(),i.fillStyle="#050a10",i.fillRect(d*.2,d/2-2,d*.6,4),i.fillRect(d/2-2,d*.2,4,d*.6)})}function h(){let u=new ki(t);u.colorSpace=en,u.anisotropy=8;let d=()=>{if(i){i.clearRect(0,0,n,e);for(let[p,v,g,m,f]of s)i.save(),i.beginPath(),i.rect(p,v,g,m),i.clip(),i.translate(p,v),f(g,m),i.restore();u.needsUpdate=!0}};return d(),document.fonts?.load(Cg(of))?.then(d,()=>{}),u}return{ctx:i,art:r,cell:o,text:a,words:c,stock:l,print:h}}function Ca(n,e,t){function i(y,M){let b=n.frame.clone(),w=e.frame.clone();n.frame.multiply(y),e.frame.multiply(y),M(),n.frame.copy(b),e.frame.copy(w)}let r=y=>[-1,1].forEach(y);function s(y,M,b,w,T,{slot:S="engraved",turn:E=0,shade:A=1}={}){let[R,P,C,D,U,k]=t[y],F=new rt(U*M,k*M),{uv:W}=F.attributes;for(let N=0;N<4;N++)W.setXY(N,W.getX(N)?C:R,W.getY(N)?D:P);e.add(S,F,{at:[y[0]==="<"?b+U*M/2:b,w,T+8e-4],spin:E?[0,0,E]:null,shade:A})}function o(y,M,b,w,T,S=.017){for(let E of[-1,1])for(let A of[-1,1])s("screw",.0085,b+E*(y/2-S),w+A*(M/2-S),T)}let a=(y,M,{x:b=0,name:w="graphite",edge:T="alloy",bevel:S=.005,...E}={})=>n.slab(w,y,M,{plane:"zy",centred:!0,at:[b,0,0],edge:T,bevel:S,...E});function c(y,M,b,w,{x:T=0,wide:S=.14}={}){a([[M-.02,0],[b+.06,0],[b+.06,.045],[M-.02,.045]],y+S,{x:T,name:"shadow",bevel:.006}),a([[M+.01,.045],[b-.01,.045],[b-.01,.06],[M+.01,.06]],y-.02,{x:T,name:"shadow",edge:"shadow",bevel:0}),a([[M,.06],[b,.06],[b+(w-.06)/6,w],[M,w]],y,{x:T})}function l(y,M,{x:b=0,y:w=0,z:T=0,r:S=.018,depth:E=.009,edge:A="trim",holes:R=[],fixed:P=!0,name:C="graphite"}={}){let D=ut(y,M,S,3,b,w);n.loft("shadow",D,[[.0025,T+8e-4],[-.004,T+8e-4]]),n.slab(C,D,E,{edge:A,holes:R,at:[0,0,T]});for(let U of R)n.sheet("shadow",U,T+.001),n.loft("alloy",U,[[0,T+E],[0,T+.001]],{shade:.7});return P&&o(y,M,b,w,T+E),T+E}function h(y,M,{x:b=0,y:w=0,z:T=0,margin:S=.045,top:E=0,title:A=null,em:R=.05}={}){let P=Math.round((M-.048)/.044),C=w-E/2,D=ut(y-2*S,M,.018,3,b,C),U=l(y,M+2*S+E,{x:b,y:w,z:T,holes:[D],edge:"alloy"});for(let k=0;k<P;k++)n.slab("alloy",ut(y-2*S-.03,.02,.004,1),.0075,{at:[b,C+(k-(P-1)/2)*.044,T+.001],shade:.8});A&&s(A,R,b,w+(M+S)/2,U)}function u(y,M,b,{x:w=0,y:T=0,z:S=0,em:E=.02}={}){n.loft("alloy",ut(y,M,.006,2,w,T),[[0,S+6e-4],[-.0016,S+6e-4]]),b&&s("<"+b,E,w-y/2+.011,T+M/2-.008-E*.5,S)}function d(y,{x:M=0,y:b=0,z:w=0,pitch:T=.15,em:S=.02}={}){n.sheet("shadow",ut(T*2+.05,.012,.0058,2,M,b),w+6e-4),n.slab("trim",ut(.05,.007,.001,1,M,b),.0014,{bevel:0,at:[0,0,w]}),y.forEach((E,A)=>{let R=M+(A-1)*T;n.sheet("trim",ut(.003,.009,.001,1,R,b+.0155),w+8e-4),s(E,S,R,b-.026,w)})}function p(y,M,b,w=.7,T="ring",S=32){let E=(U,k,F)=>n.lathe(U,k.map(([W,N])=>[W*w,N*w]),S,{at:[y,M,b],axis:[0,0,1],...F});E("graphite",[[.106,0],[.106,.01]]),E("trim",[[.106,.01],[.101,.015]]),E("graphite",[[.101,.015],[.089,.015],[.0862,.012],[.0862,0]]),E(T,[[.0862,.003],[.0772,.003]]),E("alloy",[[.0745,0],[.0745,.024]]),E("trim",[[.0745,.024],[.0745,.029],[.0695,.034],[.06,.034],[.057,.031],[.057,.028]]),E("enamel",[[.057,.028],[0,.028]]);let A=[],R=[],P=[],C=[],D=U=>{let k=U*af/8,F=w*(U%2?.0195:U%4?.037:.053);return new H(F*Math.sin(k),F*Math.cos(k),.0283*w)};for(let U=0;U<16;U++){let k=[new H(0,0,.034*w),D(U+1),D(U)],F=k[1].clone().sub(k[0]).cross(k[2].clone().sub(k[0])).normalize();for(let W of k)A.push(...W),R.push(...F),P.push(W.x,W.y),C.push(C.length)}return n.add("trim",n.raw(A,R,P,C),{at:[y,M,b]}),s("OPEN",.02,y,M-.106*w-.014,b),{point:new H(y,M,b+.034*w).applyMatrix4(n.frame),normal:new H(0,0,1).transformDirection(n.frame),travel:.0135*w}}function v(y,M,b){let w=ut(.018,.05,.006,2,0,-.006);n.slab("shadow",ut(.076,.104,.006,2),.003,{bevel:.001,at:[y,M,b]}),n.slab("alloy",ut(.012,.03,.004,1),.024,{bevel:.003,at:[y,M-.006,b+.003]}),n.slab("graphite",ut(.052,.088,.006,2),.032,{bevel:.003,edge:"trim",holes:[w],at:[y,M,b+.003]}),n.loft("shadow",w,[[0,.032],[0,.008]],{at:[y,M,b+.003]}),n.sheet("shadow",w,.008,{at:[y,M,b+.003]}),n.rod("alloy",[y-.036,M+.049,b+.012],[y+.036,M+.049,b+.012],.0055,8),r(T=>n.slab("alloy",ut(.01,.018,.002,1),.018,{bevel:.002,at:[y+T*.033,M+.049,b]}))}let g=(y,M,b,w=0)=>a([[b-.018,M],[b-.018,M+.011],[b+.001,M+.009],[b+.005,M+.004],[b+.005,M-.012]],y,{x:w,name:"ceramic",edge:"ceramic",bevel:.003});function m(y,M,b,w=.024){let[T,S,E,A,R]=t.band,P=Math.round(R),C=w*R/P,D=Math.floor((y-.01)/C);n.slab("enamel",ut(y,w+.008,.001,1,0,M),.003,{bevel:.0015,edge:"trim",at:[0,0,b]});for(let U=0;U<D;U+=P){let k=Math.min(P,D-U),F=new rt(k*C,w),{uv:W}=F.attributes;for(let N=0;N<4;N++)W.setXY(N,T+(E-T)*W.getX(N)*k/P,W.getY(N)?A:S);e.add("engraved",F,{at:[(U+k/2-D/2)*C,M,b+.0038]})}}function f(y,M,b,w=0){n.lathe("alloy",[[.014,0],[.014,.003],[.012,.005],[0,.005]],16,{at:[y,M,b],axis:[0,0,1]}),n.slab("alloy",ut(.006,.022,.002,1),.005,{bevel:.001,at:[y,M,b+.004],spin:[0,0,w]})}function _(y,M,b,w=.06){n.slab("alloy",ut(.034,w,.003,1),.003,{bevel:.001,at:[y,M,b]}),n.rod("alloy",[y,M-w/2,b+.004],[y,M+w/2,b+.004],.005,8)}function x(){n.lathe("alloy",[[.03,0],[.03,.012],[.025,.016],[.02,.016],[.02,.03],[.015,.034]],16,{axis:[0,0,1]}),n.hose("hose",[[0,0,.03],[0,-.02,.062],[0,-.1,.066],[0,-.2,.05]],.011,{steps:8,sides:6})}return{within:i,inlet:x,mirrored:r,mark:s,screws:o,hull:a,foot:c,panel:l,vent:h,group:u,selector:d,key:p,guard:v,rest:g,band:m,latch:f,hinge:_}}var lt=Math.PI,Zt=H,{lerp:Je,clamp:ri,smoothstep:an}=ht,uf=40,Gp=null;function fw(){if(Gp)return Gp;let n=512,e=20,t=new Uint8Array(n*n*2),i=83,r=()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296,s=Float32Array.from({length:e*e*2},()=>.12+.76*r()),o=new Float32Array(18);for(let c=0;c<n;c++){let l=58*r(),h=c*2*lt/n,u=-1;for(let d=0;d<n;d++){let p=81,v=81,g=d*e/n,m=c*e/n,f=Math.floor(g);if(f!==u){u=f;for(let M=0;M<9;M++){let b=f+M%3-1,w=Math.floor(m)+Math.floor(M/3)-1,T=2*((b+e)%e+e*((w+e)%e));o[2*M]=b+s[T],o[2*M+1]=w+s[T+1]}}for(let M=0;M<18;M+=2){let b=g-o[M],w=m-o[M+1],T=b*b+w*w;T<p?(v=p,p=T):T<v&&(v=T)}let _=d*2*lt/n,x=.5+.5*Math.sin(_+1.7*Math.sin(h))*Math.cos(2*h+Math.sin(3*_)),y=2*(c*n+d);t[y]=255-l-26*r(),t[y+1]=255-255*Math.max(0,1-(Math.sqrt(v)-Math.sqrt(p))*15)*(.12+.88*x*x)}}let a=new qt(t,n,n,hr);return a.wrapS=a.wrapT=rn,a.generateMipmaps=!0,a.minFilter=It,a.magFilter=Tt,a.anisotropy=4,a.needsUpdate=!0,Gp=a,a}function fl(n){let e=Array.from({length:uf},()=>new Ye),t=Array.from({length:uf},()=>new Ye),i={};return Object.entries(n).forEach(([r,[s,o,a,c=0,l=0,h=0]],u)=>{let{r:d,g:p,b:v}=new Fe(s);e[u].set(d,p,v,h),t[u].set(o,a,c,l),i[r]=u}),{slot:i,paint:e,trait:t}}var dw=ot.lights_fragment_begin.replace("#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )","#if 0").replace("getDirectionalLightInfo( directionalLight, directLight );",`getDirectionalLightInfo( directionalLight, directLight );
    #ifdef BAY
      directLight.color *= doorway( directLight.direction );
    #endif`),Ug=`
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
`,Ng=`
  #include <begin_vertex>
  #ifdef TURNS
    transformed.xy = hub() + turned(transformed.xy - hub());
  #endif
`;function pw(n){n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
    ${Ug}
    uniform vec4 paint[${uf}], trait[${uf}];
    varying vec4 vPaint, vTrait;
    varying vec3 vTone, vSpot;
    varying vec2 vGrain;
  `).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
    #ifdef TURNS
      objectNormal.xy = turned(objectNormal.xy);
    #endif
  `).replace("#include <begin_vertex>",Ng).replace("#include <fog_vertex>",`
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
  `).replace("#include <lights_fragment_begin>",`${dw}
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
  `)}function dl(n,e,{bay:t=!1,overlay:i=null,turns:r=0}={}){let s=new Bt(i?{transparent:!0,depthWrite:!1}:{});return t&&(s.defines.BAY=""),i&&(s.defines.OVERLAY=""),r&&(s.defines.TURNS=r),s.grain=i||fw(),s.onBeforeCompile=o=>{Object.assign(o.uniforms,e,{paint:{value:n.paint},trait:{value:n.trait},grain:{value:s.grain}}),pw(o)},s}function Bg(n,e){let t=new us({depthPacking:oa});return t.defines={TURNS:e},t.onBeforeCompile=i=>{Object.assign(i.uniforms,n),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
      ${Ug}`).replace("#include <begin_vertex>",Ng)},t}var mw=(()=>{let n=[],e=[];for(let s=0;s<8;s++)n.push([s&1?1:-1,s&2?1:-1,s&4?1:-1]);let t=(s,o)=>n[s].map((a,c)=>a*(c===o?1:.8));function i(...s){let[o,a,c]=s.map(([h,u])=>new Zt(...t(h,u)));a.clone().sub(o).cross(c.clone().sub(o)).dot(o)<0&&s.reverse(),e.push(...s.map(([h,u])=>3*h+u))}function r(s,o,a,c){i(s,o,a),i(o,c,a)}for(let s=0;s<3;s++){let o=1<<(s+1)%3,a=1<<(s+2)%3,c=1<<s;for(let u of[0,c])r([u,s],[u+o,s],[u+a,s],[u+o+a,s]);let l=(s+1)%3,h=(s+2)%3;for(let u of[0,o,a,o+a])r([u,l],[u,h],[u+c,l],[u+c,h])}for(let s=0;s<8;s++)i([s,0],[s,1],[s,2]);return e})();function Ig(n){let e=n.map(([t,i])=>new Ae(t,i));return Wn.area(e)<0&&(e=e.reverse()),e.map((t,i)=>{let r=t.clone().sub(e[(i||e.length)-1]).normalize(),s=e[(i+1)%e.length].clone().sub(t).normalize(),o=r.y+s.y,a=-r.x-s.x,c=2/(o*o+a*a),l=Math.hypot(o,a);return{x:t.x,y:t.y,nx:o*c,ny:a*c,soft:r.dot(s)>.82?[o/l,a/l]:null}})}var ct=(n,e,t)=>Array.from({length:t+1},(i,r)=>n+(e-n)*r/t);function pf(n,e){let t=n.length,i=new Float64Array(t),r=new Float64Array(t);for(let s=1;s<t-1;s++){let o=n[s]-n[s-1],a=n[s+1]-n[s],c=6*((e[s+1]-e[s])/a-(e[s]-e[s-1])/o),l=2*(o+a)-o*r[s-1];r[s]=a/l,i[s]=(c-o*i[s-1])/l}for(let s=t-2;s>0;s--)i[s]-=r[s]*i[s+1];return s=>{let o=0;for(;o<t-2&&s>n[o+1];)o++;let a=n[o+1]-n[o],c=ri((s-n[o])/a,0,1),l=1-c;return l*e[o]+c*e[o+1]+((l**3-l)*i[o]+(c**3-c)*i[o+1])*a*a/6}}function pl(n){let e=[],t={frame:new ke,bake:null,axle:0},i=new Zt,r=new Zt;function s(b,w,{at:T=null,spin:S=null,matrix:E=null,shade:A=1,lamp:R=1,fine:P=0}={}){let C=n.slot[b];if(C===void 0)throw new RangeError("Unknown finish "+b);w.index||w.setIndex([...Array(w.attributes.position.count).keys()]);let D=new ke;if(S&&D.makeRotationFromEuler(new Yt(...S)),E&&D.multiply(E),T&&D.setPosition(...T),D.premultiply(t.frame),w.applyMatrix4(D),D.determinant()<0){let{array:W}=w.index;for(let N=0;N<W.length;N+=3)[W[N],W[N+1]]=[W[N+1],W[N]]}let{position:U,normal:k}=w.attributes,F=new Uint8Array(U.count*4);for(let W=0;W<U.count;W++){let N=typeof A=="number"?A:A[W],z=typeof R=="number"?R:R[W];if(t.bake){let[te,Y]=t.bake(i.fromBufferAttribute(U,W),r.fromBufferAttribute(k,W));N*=te,z*=Y}F.set([C,255*ri(N,0,1),255*ri(z,0,1),P||t.axle],4*W)}w.setAttribute("tone",new et(F,4,!0));for(let W of Object.keys(w.attributes))["position","normal","uv","tone"].includes(W)||w.deleteAttribute(W);e.push(w)}function o(b,w,T,S){let E=new Ze;return E.setAttribute("position",new Pe(b,3)),E.setAttribute("normal",new Pe(w,3)),E.setAttribute("uv",new Pe(T,2)),E.setIndex(S),E}function a(b,w,T,S,E,A,R,P=.006,C){if(P<.004){let N=new Nt(E,A,R),{uv:z,normal:te}=N.attributes;for(let Y=0;Y<z.count;Y++)z.setXY(Y,z.getX(Y)*(te.getX(Y)?R:E)+w,z.getY(Y)*(te.getY(Y)?R:A)+T+S);s(b,N,{at:[w,T,S],...C});return}let D=[E/2,A/2,R/2],U=Math.min(P,E*.45,A*.45,R*.45),k=[],F=[],W=[];for(let N=0;N<8;N++)for(let z=0;z<3;z++){let te=D.map((Y,O)=>(N>>O&1?1:-1)*(O===z?Y:Y-U));k.push(...te),F.push(...[0,1,2].map(Y=>Y===z?Math.sign(te[Y]):0)),W.push(...z===0?[te[2]+S,te[1]+T]:z===1?[te[0]+w,te[2]+S]:[te[0]+w,te[1]+T])}s(b,o(k,F,W,[...mw]),{at:[w,T,S],...C})}function c(b,w,T,{at:S=[0,0,0],axis:E=null,arc:A=2*lt,...R}={}){let P=[],C=[],D=[],U=[],k=w.slice(1).map(([N,z],te)=>{let Y=N-w[te][0],O=z-w[te][1],ne=Math.hypot(Y,O)||1;return[O/ne,-Y/ne]}),F=0;k.forEach((N,z)=>{let te=[w[z],w[z+1]],Y=[k[z-1],k[z+1]].map($=>{if(!$||$[0]*N[0]+$[1]*N[1]<.74)return N;let K=Math.hypot($[0]+N[0],$[1]+N[1]);return[($[0]+N[0])/K,($[1]+N[1])/K]}),O=P.length/3,ne=Math.hypot(te[1][0]-te[0][0],te[1][1]-te[0][1]);for(let $=0;$<2;$++)for(let K=0;K<=T;K++){let ue=A*K/T,ge=Math.sin(ue),ve=Math.cos(ue);if(P.push(te[$][0]*ge,te[$][1],te[$][0]*ve),C.push(Y[$][0]*ge,Y[$][1],Y[$][0]*ve),D.push(ue*Math.max(te[0][0],te[1][0]),F+$*ne),K&&$){let Re=O+T+1+K,Le=O+K;te[0][0]&&U.push(Le-1,Le,Re),te[1][0]&&U.push(Le-1,Re,Re-1)}}F+=ne});let W=new ke;E&&W.makeRotationFromQuaternion(new Pt().setFromUnitVectors(new Zt(0,1,0),new Zt(...E).normalize())),s(b,o(P,C,D,U),{matrix:W,at:S,...R})}function l(b,w,T,S,{sides:E=T<.03?8:T<.08?12:20,top:A=T,edge:R=Math.min(.006,S*.3,T*.3),axis:P,...C}={}){let D=S/2;c(b,T<.03?[[0,-D],[T,-D],[A,D],[0,D]]:[[0,-D],[T,-D],[A,D-R],[A-R,D],[0,D]],E,{at:w,axis:P,...C})}function h(b,w,T,S,E=[0,1,0],A){c(b,[[T,0],[T*.84,S],[0,S]],6,{at:w,axis:E,...A})}function u(b,w,T,S,E=S<.02?6:S<.05?8:14,A){let R=new Zt(...w),P=new Zt(...T).sub(R),C=P.length();c(b,[[S,0],[S,C]],E,{at:w,axis:P.toArray(),...A})}function d(b,w,T,{steps:S=6*w.length,sides:E=T<.02?6:8,swell:A=null,closed:R=!1,...P}={}){let C=new ni(w.map(z=>new Zt(...z)),R,"centripetal"),D=C.computeFrenetFrames(S,R),U=C.getLength(),k=[],F=[],W=[],N=[];for(let z=0;z<=S;z++){let te=C.getPointAt(z/S),Y=T*(A?A(z/S,z):1);for(let O=0;O<=E;O++){let ne=2*lt*O/E,$=D.normals[z].clone().multiplyScalar(Math.cos(ne)).addScaledVector(D.binormals[z],Math.sin(ne));if(k.push(...te.clone().addScaledVector($,Y).toArray()),F.push(...$.toArray()),W.push(U*z/S,ne*T),z&&O){let K=z*(E+1)+O,ue=K-E-1;N.push(ue-1,ue,K-1,ue,K,K-1)}}}s(b,o(k,F,W,N),P)}function p(b,w,T,S,{plane:E="xy",at:A=[0,0,0],...R}={}){let P=new yi(new Lt(w.map(([D,U])=>new Ae(D,U))),{depth:T-2*S,bevelEnabled:S>0,bevelSize:S,bevelThickness:S,bevelOffset:-S,bevelSegments:1,curveSegments:1});P.translate(0,0,S-T/2);let C=new ke;E==="zy"&&C.set(0,0,1,0,0,1,0,0,1,0,0,0,0,0,0,1),E==="xz"&&C.set(1,0,0,0,0,0,1,0,0,1,0,0,0,0,0,1),s(b,P,{matrix:C,at:A,...R})}let v={zy:new ke().set(0,0,1,0,0,1,0,0,1,0,0,0,0,0,0,1),xz:new ke().set(1,0,0,0,0,0,1,0,0,1,0,0,0,0,0,1)};function g(b,w,T,{plane:S,...E}={}){let A=Ig(w),R=[],P=[],C=[],D=[];T.slice(1).forEach(([U,k],F)=>{let[W,N]=T[F],z=Math.hypot(U-W,k-N),te=(k-N)/z,Y=(W-U)/z,O=0;A.forEach((ne,$)=>{let K=A[($+1)%A.length],ue=R.length/3,ge=Math.hypot(K.x-ne.x,K.y-ne.y),ve=[(K.y-ne.y)/ge,(ne.x-K.x)/ge];for(let[Re,Le,B,j]of[[ne,W,N,O],[K,W,N,O+ge],[ne,U,k,O],[K,U,k,O+ge]]){R.push(Re.x+Re.nx*Le,Re.y+Re.ny*Le,B);let[q,Q]=Re.soft||ve;P.push(q*te,Q*te,Y),C.push(j,B+Le)}D.push(ue,ue+1,ue+2,ue+1,ue+3,ue+2),O+=ge})}),s(b,o(R,P,C,D),{matrix:v[S],...E})}function m(b,w,T,{plane:S,offset:E=0,holes:A=[],down:R=!1,...P}={}){let C=Ig(w).map(F=>new Ae(F.x+F.nx*E,F.y+F.ny*E)),D=A.map(F=>F.map(([W,N])=>new Ae(W,N))),U=[C,...D].flat(),k=Wn.triangulateShape(C,D).flatMap(([F,W,N])=>R?[F,N,W]:[F,W,N]);s(b,o(U.flatMap(F=>[F.x,F.y,T]),U.flatMap(()=>[0,0,R?-1:1]),U.flatMap(F=>[F.x,F.y]),k),{matrix:v[S],...P})}function f(b,w,T,{bevel:S=.003,edge:E=b,centred:A=!1,holes:R,...P}={}){let C=A?T/2:T,D=C-T;g(b,w,[[0,A?D+S:D],[0,C-S]],P),S&&g(E,w,[[0,C-S],[-S,C]],P),m(b,w,C,{offset:-S,holes:R,...P}),A&&(S&&g(E,w,[[-S,D],[0,D+S]],P),m(b,w,D,{offset:-S,holes:R,down:!0,...P}))}function _(b,w,T,S,{flip:E=!1,lift:A=0,normal:R=null,shade:P=1,uv:C=null,...D}={}){typeof T=="number"&&(T=ct(0,1,T)),typeof S=="number"&&(S=ct(0,1,S));let U=[],k=[],F=[],W=[],N=[],z=1e-4,te=new Zt,Y=new Zt,O=new Zt,ne=T.length,$=T[0],K=T[ne-1],ue=S[0],ge=S[S.length-1];S.forEach((ve,Re)=>T.forEach((Le,B)=>{let j=w(Le,ve);if(R)O.set(...R(Le,ve));else{let q=Math.max($,Le-z),Q=Math.min(K,Le+z),Z=Math.max(ue,ve-z),ie=Math.min(ge,ve+z);te.set(...w(Q,ve)).sub(Y.set(...w(q,ve))),Y.set(...w(Le,ie)).sub(O.set(...w(Le,Z))),O.crossVectors(Y,te).normalize(),E&&O.negate()}if(U.push(j[0]+A*O.x,j[1]+A*O.y,j[2]+A*O.z),k.push(O.x,O.y,O.z),F.push(...C?C(Le,ve,j):[j[0]+j[1],j[2]+.37*j[1]]),N.push(typeof P=="number"?P:P(Le,ve,j,O)),B&&Re){let q=Re*ne+B,Q=q-ne;E?W.push(Q-1,Q,q-1,Q,q,q-1):W.push(Q-1,q-1,Q,Q,q-1,q)}})),s(b,o(U,k,F,W),{shade:N,...D})}function x(b,w,{shade:T=null,...S}={}){let E=b.map(([R,P],C)=>{let D=W=>{let[N,z]=[b[W],b[W+1]],te=Math.hypot(z[0]-N[0],z[1]-N[1]);return[(z[1]-N[1])/te,(N[0]-z[0])/te]},U=D(Math.max(0,C-1)),k=D(Math.min(b.length-2,C)),F=1+U[0]*k[0]+U[1]*k[1];return[R,P,(U[0]+k[0])/F,(U[1]+k[1])/F]}),A=new Map;for(let R=0;R<w.length-1;R++){let[P,C,D]=w[R],[U,k]=w[R+1];if(!D)continue;A.has(D)||A.set(D,[[],[],[],[],[]]);let[F,W,N,z,te]=A.get(D);for(let Y=1;Y<E.length;Y++){let O=F.length/3,ne=0;for(let[ue,ge]of[E[Y-1],E[Y]].entries()){for(let[ve,Re]of[[P,C],[U,k]])F.push(ge[0]+ve*ge[2],ge[1]+ve*ge[3],Re),N.push(ne,ve+Re),te.push(T?T(ge[0],ge[1],ve,Re):1);ue||(ne=Math.hypot(E[Y][0]-ge[0],E[Y][1]-ge[1]))}let $=new Zt(...F.slice(3*O,3*O+3)),K=new Zt(...F.slice(3*O+3,3*O+6)).sub($).cross(new Zt(...F.slice(3*O+6,3*O+9)).sub($)).normalize();for(let ue=0;ue<4;ue++)W.push(K.x,K.y,K.z);z.push(O,O+1,O+2,O+1,O+3,O+2)}}for(let[R,[P,C,D,U,k]]of A)s(R,o(P,C,D,U),{shade:k,...S})}function y(b){let w=t.frame.clone();b(1),t.frame.multiply(new ke().makeScale(-1,1,1)),b(-1),t.frame.copy(w)}function M(b,w){let T=new ze(Yn(e),b);T.name=w;for(let S of e)S.dispose();return e=[],T}return Object.assign(t,{add:s,raw:o,block:a,lathe:c,drum:l,bolt:h,rod:u,hose:d,plate:p,loft:g,sheet:m,slab:f,patch:_,beam:x,both:y,take:M,last:()=>e[e.length-1]})}function qp(n){let e=new Map;return t=>{let i=e.get(t);return i===void 0&&e.set(t,i=n(t)),i}}var ff=(n,e)=>qp(pf(n.map(t=>t[0]),n.map(t=>t[e]))),Pg=[[6.63,.012,1.262,.01,0,.1,.016,1],[7.05,.172,1.3,.078,.012,.17,.135,1],[7.55,.365,1.36,.15,.07,.31,.235,.85],[8.05,.555,1.43,.222,.232,.47,.335,.62],[8.55,.735,1.505,.295,.43,.61,.43,.4],[9.05,.885,1.575,.352,.55,.69,.505,.24],[9.6,.965,1.64,.392,.55,.7,.545,.15],[10.3,.955,1.7,.4,.43,.63,.54,.12],[11.1,.86,1.77,.372,.295,.52,.47,.16],[11.9,.68,1.86,.312,.185,.42,.355,.3],[12.6,.44,1.965,.22,.095,.32,.23,.5],[13.28,.03,2.1,.02,.004,.2,.02,.8]],Yp=Pg[0].slice(1).map((n,e)=>ff(Pg,e+1)),[vo,kg]=Yp,gw=qp(n=>Yp.map(e=>e(n)));function Jn(n,e){let[t,i,r,s,o,a,c]=gw(e);if(n<=lt/2){let h=t*Math.sin(n),u=h/o;return[h,i+r*Math.cos(n)+(u<1?s*(1-u*u)**3:0),e]}let l=2*n/lt-1;return[t*Je(Math.sin(n),1-l,c),i-a*Je(-Math.cos(n),l,c),e]}function Og(n,e=1){let i=new Zt,r=new Zt,s=new Zt;return(o,a)=>(i.set(...n(o+.001,a)).sub(s.set(...n(o-.001,a))),r.set(...n(o,a+.001)).sub(s.set(...n(o,a-.001))),r.cross(i).normalize().multiplyScalar(e).toArray())}var ir=Og(Jn),Hg=(n,e)=>Jn(hf(n,e),e)[0];function hf(n,e){let t=.3,i=2.7;for(let r=0;r<20;r++){let s=(t+i)/2;Jn(s,e)[1]>n?t=s:i=s}return t}var df=[[1.3,1.79,8.98,12.14,.135],[1.72,1.852,9.16,12.12,.124],[2.24,1.905,9.39,12.08,.11],[2.82,1.945,9.63,12.04,.094],[3.4,1.995,9.86,11.99,.078],[3.94,2.08,10.1,11.93,.062],[4.4,2.22,10.37,11.83,.046],[4.74,2.42,10.68,11.7,.031],[4.93,2.64,11.02,11.56,.018],[4.985,2.83,11.36,11.44,.004]],zg=df.map(([n,e,t,i,r],s)=>[1.24+(n-1.3)*.9,e-.43-.018*s,t+(i-t)*.22,i-.1*(i-t),r*.84]);function Lg(n){let e=n[0].map((r,s)=>pf(ct(0,1,n.length-1),n.map(o=>o[s]))),t=qp(r=>e.map(s=>s(r))),i=(r,s)=>{let[o,a,c,l,h]=t(s),u=(1-Math.cos(r))/2,p=10*(.2969*Math.abs(Math.sin(r/2))-.126*u-.3516*u*u+.2843*u**3-.1036*u**4);return[o,a+(l-c)*.1*u*(1-u)+Math.sign(Math.sin(r))*h*p,c+(l-c)*u]};return i.rows=n,i}function Dg(n,e,t,i,r){let s=n(0,0)[2],o=n(lt,0)[2],a=new Map;function c(h){let u=Math.round(h*1e6);if(a.has(u))return a.get(u);let d=(1-Math.cos(h))/2,p=new Zt(...n(h,0)),v=n(-h,0)[1],g=(p.y+v)/2,m=Je(s-t,o+i,d),f=Je(kg(m)+e,g,an(m,s-.1,s+1.1)),_=(E,A)=>new Zt(...Jn(hf(E,A),A)),x=hf(f+(p.y-g)*1.25+r*Math.sin(h),m),y=new Zt(...Jn(x,m)),M=new Zt(...ir(x,m)),b=_(f,Je(s+.4,o-.4,d)).sub(y),w=p.distanceTo(y)*1.15;b.addScaledVector(M,-b.dot(M)).normalize().multiplyScalar(w);let T=new Zt(...n(h,.004)).sub(p).normalize().multiplyScalar(w),S=[y,b,p,T];return a.set(u,S),S}function l(h,u){let[d,p,v,g]=c(h),m=u*u,f=m*u;return d.clone().multiplyScalar(2*f-3*m+1).addScaledVector(p,f-2*m+u).addScaledVector(v,3*m-2*f).addScaledVector(g,f-m).toArray()}return l.edge=h=>{let u=(h-s+t)/(o+i-s+t),d=Math.acos(1-2*ri(u,0,1));return u<=0||u>=1?lt/2:hf(c(d)[0].y,h)},l}var vw=[df,zg].map(n=>{let[e,t,i]=[2,3,1].map(r=>ff(n,r));return{lead:e,trail:t,rise:i,root:n[0][0],tip:n[n.length-1][0]}});function Vg(n,e,t,i=.12){let r=Math.abs(n),s=1;t>6.6&&t<13.3&&e<kg(t)-.06&&(s*=an(r,vo(t)-i,vo(t)+i*1.6));for(let{lead:o,trail:a,rise:c,root:l,tip:h}of vw){if(r>h+i||e>c(r)-.07)continue;let u=an(t,o(r)-i,o(r)+i)*(1-an(t,a(r)-i,a(r)+i));s*=1-u*an(r,l-.9,l-.5)*(1-an(r,h-i,h+i))}return s}function Fg(n,e,t){let i=Math.max(e,0);if(n<1)return[i*n,t];if(n<3){let r=lt/2*(2-n);return[i+t*Math.cos(r),t*Math.sin(r)]}if(n<5)return[i*(4-n),-t];if(n<7){let r=lt/2*(n-6);return[-i-t*Math.cos(r),t*Math.sin(r)]}return[i*(n-8),t]}var Ia=[0,...ct(1,3,6),4,...ct(5,7,6),8];function xw(n,e,t){n.bake=(b,w)=>{let T=Vg(b.x,b.y,b.z);return[(.5+.5*an(w.y,-1,.35))*(.62+.38*T),T]};let i=ff([[6.63,.006],[7.05,.034],[7.55,.046],[8.05,.05],[9.05,.052],[9.75,.085],[10.3,.15],[11.1,.195],[11.9,.165],[12.6,.1],[13.28,.008]],1),r=Lg(df),s=Dg(r,0,.4,.24,.15),o=ff([[6.63,.55],[7.05,.72],[7.55,.92],[8.05,1.06],[8.55,1.08],[9.05,1.04],[9.6,.98],[10.3,.87],[11.1,.8],[11.9,.8],[12.6,.84],[13.28,.9]],1),a=(b,w)=>w/Math.max(vo(b),.05),c=b=>Math.asin(Math.min(.9,i(b)/vo(b))),l=7.74,h=9.78,u=b=>{let w=ri((b-l)/(h-l),0,1),T=Math.asin(Math.min(.95,.8*Yp[4](b)/vo(b))),S=c(b)+a(b,.016);return S+Math.max(0,T-S)*Math.pow(4*w*(1-w),Je(1.05,.42,Math.min(1,w*1.5)))},d=[...ct(0,1,9).map(b=>6.63+(l-6.63)*b**1.35),...ct(0,1,15).map(b=>Je(l,h,(1-Math.cos(lt*b))/2)).slice(1),...ct(h,13.28,12).slice(1)],p=d.map(b=>Math.min(o(b),s.edge(b)-a(b,.045))),v=p.map((b,w)=>(p[Math.max(0,w-1)]+2*b+p[Math.min(p.length-1,w+1)])/4),g=b=>{let w=Math.max(1,d.findIndex(T=>T>=b));return Je(v[w-1],v[w],(b-d[w-1])/(d[w]-d[w-1]))},m=d.filter(b=>b>=l&&b<=h);function f(b,w,T,S,E,A=d,R={}){let P=(C,D)=>Je(T(D),S(D),C);b.patch(w,(C,D)=>Jn(P(C,D),D),E,A,{normal:(C,D)=>ir(P(C,D),D),uv:(C,D,[U,k])=>[U+k,D],...R})}n.both(b=>{e.frame.makeScale(b,1,1);let w=P=>c(P)+a(P,.016),T=P=>P>l&&P<h?u(P)+a(P,.022)*Math.min(1,(u(P)-w(P))*12):w(P);f(n,"ivory",()=>0,c,3),f(n,"gold",c,w,1),f(n,"gold",u,T,1,m,{lift:.003}),f(n,"navy",T,g,5),f(n,"gold",g,P=>g(P)+a(P,.015),1),f(n,"ivory",P=>g(P)+a(P,.015),P=>lt/2-a(P,.011),3),f(n,"gold",P=>lt/2-a(P,.011),P=>lt/2+a(P,.011),1);let S=ct(0,1,9),E=P=>lt/2+a(P,.011),A=(P,C)=>Je(E(C),lt,P);b>0?f(n,"ivory",E,()=>lt,S.length-1):_w(n,e,A,d,S);for(let[P,C,D]of[[7.38,1.02,3.1],[9.9,.98,1.5],[9.94,1.66,3.1],[11.35,.84,1.4],[12.2,.86,3.1]])n.patch("seam",Jn,ct(C,D,9),[P,P+.005],{normal:ir,lift:.0012,fine:5});for(let[P,C,D,U]of[[10.35,11,1.9,2.35],[7.55,7.86,1.86,2.4]]){for(let k of[D,U])n.patch("seam",Jn,[k,k+a(P,.005)],ct(P,C,6),{normal:ir,lift:.0012,fine:5});for(let k of[P,C])n.patch("seam",Jn,ct(D,U,5),[k,k+.005],{normal:ir,lift:.0012,fine:5});for(let k of[D+.06,U-.06])for(let F of[P+.04,C-.035])n.bolt("bare",Jn(k,F),.012,.004,ir(k,F))}f(e,"glass",w,u,7,m,{lamp:.56});let R=(P,C)=>{let D=Jn(P,C),U=ir(P,C);return D.map((k,F)=>k-.028*U[F])};n.patch("cabin",(P,C)=>R(P*w(C),C),2,m,{flip:!0,shade:.5}),n.patch("cabin",(P,C)=>R(Je(u(C),1.5,P),C),3,m,{flip:!0,shade:(P,C)=>.25+.75*Math.exp(-6*(C-8.42)**2)})}),e.frame.identity(),yw(n);for(let[b,w]of[df,zg].entries()){let T=b?Lg(w):r,S=Og(T,-1),E=b?Dg(T,-.3,.2,.16,.085):s,A=ct(0,1,16).map(D=>1-(1-D)**1.25),R=D=>Je(2.62,b?2.1:1.86,an(D,.03,.4)),P=[["gold",()=>-.15,()=>.15,2],["ivory",()=>.15,R,6],["gold",R,D=>R(D)+.035,1],["navy",D=>R(D)+.035,()=>2.86,3],["gold",()=>2.86,()=>3.26,2],["ivory",()=>3.26,()=>2*lt-.15,6]],C=P.map(([,D,U,k])=>ct(D(0),U(0),k));n.both(()=>{for(let[N,z,te,Y]of P){let O=(ne,$)=>Je(z($),te($),ne);n.patch(N,(ne,$)=>T(O(ne,$),$),Y,A,{flip:!0,normal:(ne,$)=>S(O(ne,$),$),uv:(ne,$,[K,,ue])=>[K,ue]})}for(let[N,z]of[["gold",C[0]],["ivory",[...C[1],...C[2].slice(1),...C[3].slice(1)]],["gold",C[4]],["ivory",C[5]]]){let te=z.length-1,Y=[z[0],z[te]].map(O=>[O,Je(O<1?0:O>4?2*lt:lt,O,.06)]);n.patch(N,(O,ne)=>{let $=1-an(ne,0,.8),K=Je(Y[0][0],Y[0][1],$),ue=Je(Y[1][0],Y[1][1],$);return E(Je(K,ue,(O-z[0])/(z[te]-z[0])),ne)},z,4,{flip:!0,uv:(O,ne,[$,K,ue])=>[$+K,ue]})}let D=(N,z)=>n.patch("seam",T,N,z,{flip:!0,normal:S,lift:.0013,fine:5});for(let N of[.2,.44,.66])D(ct(.2,2.55-.5*N,6),[N,N+9e-4]),D(ct(3.3,2*lt-.2,7),[N,N+9e-4]);D([2*lt-2.12,2*lt-2.112],ct(.03,.8,9));let[U,k,F,W]=w[w.length-1];n.lathe("beacon",[[0,-.05],[.012,-.03],[.016,0],[.012,.03],[0,.05]],10,{at:[U,k,(F+W)/2],axis:[0,0,1]})})}let _=[[9.98,.6,.078],[9.72,.632,.096],[9.55,.668,.124],[9.5,.69,.142],[9.53,.712,.156],[9.72,.73,.168],[10.4,.735,.172],[11.2,.7,.15],[11.85,.64,.112],[12,.622,.098],[11.98,.6,.084],[11.8,.57,.066]],x=[0,1,2].map(b=>pf(ct(0,1,_.length-1),_.map(w=>w[b]))),y=(b,w)=>{let[T,S,E]=x.map(P=>P(w)),[A,R]=Fg(b,S-E,E);return[2.08+A,1.27+R,T]},M=b=>b/(_.length-1);n.both(()=>{n.patch("throat",y,Ia,ct(0,M(2),5),{shade:(b,w)=>Je(1,.05,ri(w/M(2),0,1)**.6)}),n.patch("gold",y,Ia,ct(M(2),M(4.3),5)),n.patch("ivory",y,Ia,ct(M(4.3),M(8),8),{uv:(b,w,[T,S,E])=>[T+S,E]}),n.patch("gold",y,Ia,ct(M(8),M(10),4)),n.patch("throat",y,Ia,ct(M(10),1,2),{shade:(b,w)=>ri((w-M(10))/M(1),.05,1)});for(let[b,w,T,S]of[[9.93,.52,.062,-1],[11.84,.5,.05,1]]){n.block("void",2.08,1.27,b-S*.02,1.2,T*2.5,.02);for(let E=-6;E<=6;E++)n.patch("ion",(A,R)=>[2.08+(E+S*(.4-.8*A))*w/6.4,1.27+T*1.35*(R-.5),b+S*.003],1,1,{lamp:0})}for(let b=-3;b<=3;b++)n.block("steel",2.08+b*.165,1.27,9.73,.01,.2,.22,0,{shade:.8});for(let b=0;b<6;b++)n.block("void",2.819,1.27,10.3+b*.12,.012,.13,.05,0,{spin:[.35,0,0]});n.patch("seam",(b,w)=>{let[T,S]=Fg(b,.56,.1735);return[2.08+T,1.27+S,w]},Ia,[10.86,10.865],{fine:5})}),Wp(n,0,8.12,1.2,.2),Wp(n,-1.95,10.55,1.12,.255),Wp(n,1.95,10.55,1.12,.255),Mw(n),Ew(e,t),n.bake=null}function yw(n){let e=(i,r)=>ri(.25+.9*Math.exp(-5*(r-8.62)**2-2.5*(i-1.95)**2),0,1);n.patch("cabin",(i,r)=>[i*(Hg(1.55,r)-.03),1.55,r],ct(-1,1,2),ct(7.95,9.76,8),{shade:.35}),n.patch("cabin",(i,r)=>{let s=Jn(i,9.76);return[s[0]*.96,Je(1.55,s[1]-.03,r),9.74]},ct(-1.2,1.2,12),2,{shade:.4}),n.plate("cabin",[[-.6,1.55],[.6,1.55],[.46,1.84],[0,1.9],[-.46,1.84]],.05,.012,{at:[0,0,8.36],shade:.8}),n.hose("gold",[[-.48,1.83,8.385],[-.25,1.885,8.4],[0,1.905,8.405],[.25,1.885,8.4],[.48,1.83,8.385]],.008,{steps:12,sides:5});for(let[i,r,s]of[[-.3,1.73,.06],[-.13,1.77,.07],[.05,1.775,.075],[.24,1.75,.065]])n.lathe("gold",[[s-.01,0],[s,.006],[s-.004,.016]],18,{at:[i,r,8.386],axis:[0,0,1]}),n.lathe("dial",[[s-.012,.004],[0,.004]],14,{at:[i,r,8.386],axis:[0,0,1],shade:.55});n.rod("steel",[0,1.6,8.42],[0,1.78,8.56],.018),n.hose("ivory",[[-.15,1.86,8.56],[-.15,1.78,8.57],[-.05,1.765,8.575],[.05,1.765,8.575],[.15,1.78,8.57],[.15,1.86,8.56]],.015,{steps:14});let t=(i,r)=>{let s=[[8.74,1.745],[8.8,1.77],[9,1.745],[9.12,1.76],[9.18,1.86],[9.23,2.02],[9.28,2.16],[9.29,2.2]],o=i*(s.length-1),a=Math.min(s.length-2,Math.floor(o)),c=o-a;return[r,Je(s[a][1],s[a+1][1],c),Je(s[a][0],s[a+1][0],c)]};n.patch("leather",(i,r)=>{let[,s,o]=t(r,i),a=Math.abs(i)**3*6;return[i,s+a*.5,o-a*1.2*r]},ct(-.23,.23,8),14,{shade:(i,r,[,s,o])=>e(s,o)*(1-.35*Math.cos(i*60)**8)}),n.block("leather",0,1.69,8.96,.44,.1,.42,.03,{shade:.45}),n.block("dark",0,1.99,9.31,.44,.44,.05,.02,{spin:[.24,0,0],shade:.4}),n.block("ivory",0,2.255,9.27,.25,.13,.075,.03,{spin:[.16,0,0],shade:.8});for(let i of[-.09,.09])n.patch("cream",(r,s)=>{let[,o,a]=t(Je(.5,1,s),0);return[i+(r-.5)*.045+i*.12*Math.sin(3*s),o+.004,a-.014]},1,8,{shade:.85}),n.block("gold",i*1.1,1.9,9.165,.055,.035,.012,.004,{spin:[.3,0,0]})}function _w(n,e,t,i,r){let a=A=>lt/2+.011/vo(A),c=[1,4],l=[8.44-.145,8.44+.145],h=[...i.filter(A=>l.every(R=>Math.abs(A-R)>.02)),...l].sort((A,R)=>A-R),u=(A,R)=>ir(t(A,R),R),d=(A,R)=>Jn(t(A,R),R),p=(A,R,[P,C])=>[P+C,R];n.patch("ivory",d,r.slice(0,c[0]+1),h,{normal:u,uv:p}),n.patch("ivory",d,r.slice(c[1]),h,{normal:u,uv:p}),n.patch("ivory",d,r.slice(c[0],c[1]+1),h.filter(A=>A<=l[0]),{normal:u,uv:p}),n.patch("ivory",d,r.slice(c[0],c[1]+1),h.filter(A=>A>=l[1]),{normal:u,uv:p});let v=(r[c[0]]+r[c[1]])/2,g=(r[c[1]]-r[c[0]])/2,m=(A,R)=>{let P=Math.cos(A),C=Math.sin(A),D=(Math.abs(P)**9+Math.abs(C)**9)**(-1/9);return[v+g*R*D*C,8.44+.145*R*D*P]},f=ct(0,2*lt,32),_=[[.84,-.02],[.86,.008],[.93,.014],[1.02,.012],[1.1,.001]];n.patch("gold",(A,R)=>{let P=Math.min(3,Math.floor(R*4)),C=R*4-P,[D,U]=m(A,Je(_[P][0],_[P+1][0],C)),k=u(D,U);return d(D,U).map((F,W)=>F+k[W]*Je(_[P][1],_[P+1][1],C))},f,4,{flip:!1}),e.patch("glass",(A,R)=>d(...m(A,Math.max(.001,R*.86))),f,2,{lamp:.12,normal:(A,R)=>u(...m(A,Math.max(.001,R*.86)))});let[x,y,M,b,w]=[.1,1.235,1.5,8.44-.22,8.44+.24],T=(A,R,P)=>Je(x,Hg(R,P)-.012,A),S=(A,R,P)=>ri(1.2-1.7*Math.hypot(A-.42,R-1.46,P-8.44),.08,1),E=(A,R)=>n.patch("cabin",A,4,4,{shade:(P,C,D)=>S(...D),lamp:0,...R});E((A,R)=>[x,Je(y,M,A),Je(b,w,R)],{flip:!0}),E((A,R)=>{let P=Je(b,w,R);return[T(A,y,P),y,P]}),E((A,R)=>{let P=Je(y,M,R);return[T(A,P,b),P,b]},{flip:!0}),E((A,R)=>{let P=Je(y,M,R);return[T(A,P,w),P,w]}),n.block("cabin",.27,M-.03,8.44,.3,.06,.4,.012,{lamp:0}),n.block("dial",.46,M-.018,8.44,.05,.01,.12,.003,{lamp:0,shade:.6}),bw(n,.4,y+.004,8.44+.02)}function bw(n,e,t,i){let r=[[0,.012,.036,.098],[0,.03,.038,.1],[.004,.052,.037,.094],[.018,.074,.035,.076],[.034,.098,.033,.056],[.042,.125,.034,.05],[.044,.16,.037,.052],[.044,.186,.039,.054]],[s,o,a,c]=[0,1,2,3].map(h=>pf(ct(0,1,7),r.map(u=>u[h])));n.patch("boot",(h,u)=>{let d=Math.max(0,-Math.cos(h))*(1-u);return[e+a(u)*Math.sin(h)*(1-.12*d),t+o(u)-.008*d,i+s(u)+c(u)*Math.cos(h)]},ct(0,2*lt,16),ct(0,1,9),{flip:!0,lamp:0,shade:(h,u)=>.55+.45*u}),n.block("rubber",e,t+.007,i-.004,.074,.014,.198,.005,{lamp:0}),n.block("rubber",e,t+.018,i+.066,.066,.024,.06,.004,{lamp:0});let l=(h,u)=>[e+.039*Math.sin(h),t+.106+.016*(u-.5)+.012*Math.cos(h),i+.036+.058*Math.cos(h)];n.patch("leather",l,ct(0,2*lt,14),1,{flip:!0,lamp:0}),n.lathe("gold",[[.008,0],[.014,.003],[.016,.007],[.012,.009]],12,{at:[e+.041,t+.107,i+.03],axis:[1,0,0],lamp:0})}function Wp(n,e,t,i,r){let s=!e,o=s?.1:.14,a=s?.1:.145,c=n.frame.clone();n.frame.multiply(new ke().makeTranslation(e,0,t));let l=[[r*.56,-.5],[r*.84,-.55],[r*.97,-.38],[r,-.09],[r*.97,0],[r,.09],[r*.97,.38],[r*.84,.55],[r*.56,.5]].map(([x,y])=>[x,y*o]);for(let x of[-1,1]){let y=[x*a,r,0];n.lathe("rubber",l,16,{at:y,axis:[1,0,0]}),n.lathe("silver",[[r*.57,.44*o],[r*.5,.4*o],[r*.42,.12*o],[r*.2,.2*o],[r*.17,.5*o],[0,.52*o]],14,{at:y,axis:[x,0,0]}),n.lathe("gold",[[r*.6,.43*o],[r*.57,.5*o]],16,{at:y,axis:[x,0,0]});for(let M=0;M<6;M++){let b=M*lt/3;n.lathe("void",[[r*.06,0],[0,0]],6,{at:[y[0]+x*o*.22,r+r*.33*Math.cos(b),r*.33*Math.sin(b)],axis:[x,0,0]})}if(!s)for(let M of[-1,1])n.plate("gold",[[r*.5,0],[r*1.42,0],[r*1.42,.05],[r*.86,.14]].map(([b,w])=>[M*b,w]),.13,.008,{plane:"zy",at:y})}let h=s?.75:1;n.drum("steel",[0,r,0],.042*h,a*2-o,{axis:[1,0,0]});let u=r+(i-r)*.43;n.lathe("steel",[[0,-.075],[.05,-.07],[.066,-.02],[.066,.03],[.046,.06]].map(([x,y])=>[x*h,y]),16,{at:[0,r,0]}),n.rod("silver",[0,r+.05,0],[0,u+.02,0],.043*h,18),n.lathe("gold",[[.046,0],[.074,.004],[.078,.02],[.078,.042],[.07,.05]].map(([x,y])=>[x*h,y]),16,{at:[0,u,0]}),n.lathe("ivory",[[.068,0],[.07,.01],[.07,.19],[.082,.22],[.082,i-u]].map(([x,y])=>[x*h,y]),16,{at:[0,u+.05,0]});let d=(r+u)/2+.02,p=s?-.17:.19,v=Math.sign(p);for(let[x,y]of[[r+.03,d-.012],[u+.03,d+.012]]){let M=Math.hypot(p,y-x),b=[(x-y)/M*.022,p/M*.022];n.plate("steel",[[v*.05+b[0]*v,x+b[1]*v],[p,y+b[1]*.7*v],[p,y-b[1]*.7*v],[v*.05-b[0]*v,x-b[1]*v]],.045,.005,{plane:"zy"})}n.drum("gold",[0,d,p],.017,.075,{axis:[1,0,0],sides:10});let g=s?.5:.62;n.rod("silver",[0,u+.13,.06],[0,u+.13+(i-u)*.4,g*.62],.02*h),n.rod("steel",[0,u+.13+(i-u)*.36,g*.56],[0,i+.08,g],.03*h),n.drum("gold",[0,u+.12,.072],.024,.1,{axis:[1,0,0],sides:10}),n.hose("rubber",[[.05*h,r+.03,.03],[.1*h,r+.14,.07],[.105*h,u,.055],[.09*h,u+.2,.02],[.05,i,.02]],.008,{steps:14,sides:5});let m=s?.13:.2,f=s?.36:.42,_=s?.02:.005;n.block("void",0,i-.035+_,.1,m*2,.07,f*2,.004);for(let x=-2;x<=2;x++)n.block("bronze",0,i-.068+_,.1+x*f*.38,m*1.9,.012,.016,.002,{shade:.6});for(let x of[-1,1]){let y=[[.1-f,i+.01],[.1+f,i+.01],[.1+f*.82,i-.17],[.1-f*.78,i-.17]];n.plate("ivory",y,.014,.004,{plane:"zy",at:[x*(m+.02),0,0],spin:null}),n.plate("navy",y.map(([M,b])=>[Je(.1,M,.86),Je(i-.075,b,.78)]),.006,0,{plane:"zy",at:[x*(m+.011),0,0]});for(let M of[-.6,.6])n.drum("gold",[x*(m+.02),i+.004,.1+M*f],.012,.07,{axis:[0,0,1],sides:8})}if(s){n.block("steel",0,u+.16,-.075,.13,.05,.05,.01);for(let x of[-1,1])n.lathe("gold",[[.02,0],[.036,.01],[.04,.05],[.033,.052]],14,{at:[x*.042,u+.16,-.09],axis:[0,0,-1]}),n.lathe("warm",[[.034,.04],[0,.046]],12,{at:[x*.042,u+.16,-.09],axis:[0,0,-1],shade:.4})}n.frame.copy(c)}function Mw(n){let t=(s,o,a=0)=>{let c=Jn(s,o),l=ir(s,o);return[-1*(c[0]+a*l[0]),c[1]+a*l[1],o+a*l[2]]},i=(s,o,a,c,l,h,u)=>n.patch(s,(d,p)=>{let v=1+.16*Math.sin(3*d+u)+.1*Math.sin(7*d+2*u)+.05*Math.sin(13*d);return t(o+c*p*v*Math.sin(d),a+l*p*v*Math.cos(d),h)},ct(0,2*lt,22),1,{flip:!0,normal:(d,p)=>{let[v,g,m]=ir(o+c*p*Math.sin(d),a+l*p*Math.cos(d));return[-1*v,g,m]}});for(let[s,o,a,c,l]of[[1.36,8.17,.1,.12,1],[1.44,8.34,.05,.05,4],[1.3,8.03,.035,.05,2.6]])i("primer",s,o,a,c,.0014,l),i("bare",s,o,a*.72,c*.8,.0022,l+.3);let r=[[1.02,8.1,0],[1.04,8.1,.055],[1.06,8.14,.075],[1.09,8.32,.075],[1.1,8.36,.055],[1.1,8.37,0]].map(([s,o,a])=>t(s,o,a));n.hose("gold",r,.013,{steps:20}),n.hose("polished",[r[2],r[2].map((s,o)=>(s+r[3][o])/2),r[3]],.0136,{steps:6});for(let s of[7.94,8.22])n.plate("steel",Gg(-1*.53,1.29,.03,-1*.94,.4,.024,4),.02,.004,{at:[0,0,s]}),n.bolt("gold",[-1*.53,1.29,s+(s<8?-.01:.01)],.02,.012,[0,0,s<8?-1:1]),n.block("rubber",-1*.945,.385,s,.06,.03,.034,.006);for(let s of[.94,.55]){let o=Je(.53,.94,(1.29-s)/.89);n.block("dark",-1*o,s,8.08,.15,.026,.26,.006),n.block("polished",-1*(o+.073),s+.003,8.08,.012,.026,.25,0);for(let a=-3;a<=3;a++)n.block("bronze",-1*(o-.008),s+.0145,8.08+a*.036,.11,.006,.01,0);n.block("bare",-1*(o+.012),s+.0148,8.075,.085,.0045,.12,0)}}function Ew(n,e){let t=(i,r,s,o,a,c)=>{let[l,h,u,d]=e[i],p=(v,g)=>{let m=r+(v-.5)*o,f=s+(.5-g)*a/Math.max(.4,vo(m));return[Jn(f,m),ir(f,m)]};n.patch("ink",(v,g)=>{let[m,f]=p(v,g);return[c*(m[0]+.002*f[0]),m[1]+.002*f[1],m[2]]},6,3,{flip:c<0,uv:(v,g)=>[c>0?Je(u,l,v):Je(l,u,v),Je(h,d,g)]})};t("ground",7.705,2.12,.2,.06,-1),t("ground",7.705,2.12,.2,.06,1),t("service",10.675,2.12,.34,.11,-1),t("service",10.675,2.12,.34,.11,1)}function Gg(n,e,t,i,r,s,o=7){let a=Math.atan2(r-e,i-n),c=Math.acos(ri((t-s)/Math.hypot(i-n,r-e),-1,1)),l=(h,u,d,p,v)=>ct(p,v,o).map(g=>[h+d*Math.cos(g),u+d*Math.sin(g)]);return[...l(n,e,t,a+c,a+2*lt-c),...l(i,r,s,a-c,a+c)]}function Wg(n,e,t,i,r,s){let o=new ke().makeRotationY(lt).setPosition(i,0,r);n.frame.copy(o),e.frame.copy(o);let a=s(Ca(n,e,t));return n.bake=null,n.frame.identity(),e.frame.identity(),a}var ww=(n,e,t)=>Wg(n,e,t,4.6,6.5,i=>{let{band:r,group:s,guard:o,hinge:a,hull:c,key:l,latch:h,mark:u,mirrored:d,panel:p,vent:v,within:g}=i,m;n.bake=(f,_)=>[(.38+.62*an(f.y,.05,.6))*(.72+.28*an(_.y,-1,.1)),an(f.y,.08,.5)],c([[-.6,.2],[.5,.2],[.545,.25],[.545,.435],[-.62,.435],[-.62,.25]],.9),c([[-.095,.45],[.5,.45],[.55,.5],[.55,.6],[.26,1.08],[.24,1.092],[-.095,1.092]],1.04),c([[-.63,.45],[-.11,.45],[-.11,1.185],[-.135,1.21],[-.59,1.21],[-.63,1.17]],1),g(Ai(1.145,-.11),()=>r(.9,0,0)),g(Ai(.84,.405,hl),()=>{let f=p(.96,.5);s(.54,.42,"BACKUP POWER",{x:-.185,z:f});let _=[-.185,-.022],x=.088;n.sheet("shadow",ut(.28,.28,.006,2,..._),f+6e-4);for(let T=0;T<9;T++){let S=[_[0]+(T%3-1)*x,_[1]+(1-Math.floor(T/3))*x,f];n.slab("alloy",ut(.081,.081,.006,2),.011,{bevel:.002,at:S}),n.lathe("graphite",[[.022,.0114],[0,.0114]],18,{at:S,axis:[0,0,1]});for(let[E,A]of[[.03,.005],[.005,.03]])n.sheet("shadow",ut(E,A,.001,1),.0118,{at:S})}let[y,M,b,w]=[_[0]-.142,_[0]+.142,_[1]+x,_[1]-x];u("BATTERY",.0165,y-.057,b+.012,f),u("right",.014,y-.03,b-.012,f),u("VESPER",.0165,M+.057,b+.012,f),u("left",.014,M+.028,b-.012,f),u("LAB",.0165,M+.057,w+.012,f),u("left",.014,M+.028,w-.012,f),s(.3,.18,"ENGAGE POWER",{x:.285,y:.12,z:f}),o(.285,.105,f),m=l(.285,-.085,f,.7,"ring")}),d(f=>{g(Xr(f,.52,.75,.12),()=>{let x=p(.34,.44);u("SERVICE",.024,0,.165,x),a(-f*.145,-.12,x),a(-f*.145,.09,x),h(f*.135,-.015,x)}),g(Xr(f,.5,.83,-.37),()=>v(.42,.4,{title:"BATTERY",em:.03,top:.035}));for(let x of[-.5,-.24])n.block("alloy",f*.3,1.235,x,.02,.055,.03,0);n.slab("ceramic",ut(.03,.024,.006,1),.3,{centred:!0,bevel:.003,at:[f*.3,1.27,-.37]}),g(Ai(.322,.545),()=>{let x=ut(.15,.036,.006,2,f*.3);n.slab("graphite",ut(.19,.076,.006,2,f*.3),.008,{edge:"alloy",holes:[x]}),n.sheet("warm",x,.002),n.loft("alloy",x,[[0,.008],[0,.002]])});for(let x of[-.41,.25]){let y=(M,b,w=28)=>n.lathe(M,b,w,{at:[f*.55,.178,x],axis:[f,0,0]});n.rod("alloy",[f*.4,.24,x],[f*.56,.178,x],.03,8),y("hose",[[.112,-.065],[.17,-.063],[.178,-.05],[.178,-.007],[.172,-.004],[.172,.004],[.178,.007],[.178,.05],[.17,.063],[.112,.065]]),y("graphite",[[.112,.06],[.108,.066],[.1,.066],[.09,.05],[.045,.05]]),y("alloy",[[.045,.046],[.045,.064],[.041,.068],[0,.068]],20);for(let M=0;M<5;M++)n.bolt("alloy",[f*.6,.178+.067*Math.sin(M*1.2566),x+.067*Math.cos(M*1.2566)],.0085,.007,[f,0,0])}let _=(x,y,M,b,w,T,S)=>n.slab(x,Gg(...y,b,...M,w,5),S,{plane:"zy",centred:!0,bevel:.004,edge:"alloy",at:[f*T,0,0]});n.block("alloy",f*.62,.47,-.06,.2,.1,.12,0),_("graphite",[-.06,.52],[.52,.36],.05,.042,.712,.036),_("alloy",[-.06,.43],[.52,.285],.028,.026,.712,.022);for(let[x,y,M]of[[-.06,.52,.024],[.52,.36,.02],[-.06,.43,.013],[.52,.285,.012]])n.lathe("trim",[[M,0],[M,.006],[M-.003,.009],[0,.009]],14,{at:[f*.729,y,x],axis:[f,0,0]});n.rod("alloy",[f*.755,.62,-.2],[f*.755,.5,.12],.014,10),n.rod("graphite",[f*.755,.645,-.267],[f*.755,.545,0],.025,12),n.block("alloy",f*.74,.645,-.27,.07,.05,.05,0),n.slab("graphite",[[.4,.5],[.735,.5],[.735,.57],[.4,.63],[.33,.63],[.33,.57]].map(([x,y])=>[f*x,y]),.17,{plane:"xz",centred:!0,edge:"alloy",bevel:.004,at:[0,.325,0]}),n.slab("alloy",[[.33,.575],[.33,.63],[.2,.63],[.14,.6],[.14,.565],[.21,.59],[.28,.575]].map(([x,y])=>[f*x,y]),.11,{plane:"xz",centred:!0,bevel:.003,at:[0,.325,0]}),n.slab("hose",[[.215,.586],[.15,.562],[.15,.545],[.23,.558],[.3,.558],[.3,.572]].map(([x,y])=>[f*x,y]),.09,{plane:"xz",centred:!0,bevel:.003,at:[0,.325,0]})}),n.hose("hose",[[.38,1.21,-.19],[.38,1.262,-.19],[.38,1.268,-.12],[.38,1.22,-.04],[.38,1.093,-.04]],.013,{steps:14,sides:8});for(let[f,_]of[[1.21,-.19],[1.092,-.04]])n.lathe("alloy",[[.024,0],[.024,.012],[.02,.016],[.02,.03],[.013,.034]],14,{at:[.38,f,_]});return g(new ke().makeRotationX(-lt/2).setPosition(0,1.093,.13),()=>u("TUG",.044,0,0,0)),m});function Sw(n,e,t,i,r){let{uv:s}=n.last().attributes;for(let o=0;o<s.count;o++)s.setXY(o,Je(e,i,s.getX(o)),Je(t,r,s.getY(o)))}var Tw=(n,e,t)=>Wg(n,e,t,-6,6.6,i=>{let{band:r,hull:s,key:o,mark:a,mirrored:c,panel:l,screws:h,vent:u,within:d}=i,p;n.bake=(g,m)=>[(.42+.58*an(g.y,.05,.8))*(.72+.28*an(m.y,-1,.1)),an(g.y,.1,.6)],s([[-.62,0],[.63,0],[.63,.045],[-.62,.045]],1.54,{name:"shadow",bevel:.006}),n.block("shadow",0,.0525,-.04,1.4,.015,.64,0);let v=Math.atan(1/6);for(let[g,m]of[-.53,-.11,.31].entries())s([[-.36,.06],[.3,.06],[.414,.744],[.414,.79],[-.36,.79]],.37,{x:m}),s([[-.36,.803],[.45,.803],[.45,.86],[.2,1.277],[.18,1.29],[-.36,1.29]],.39,{x:m}),d(Ai(1.0685,.325,hl,m),()=>{let f=ct(0,40,40).slice(1).map(y=>[.118*Math.cos(y*lt/20),.045+.118*Math.sin(y*lt/20)]),_=l(.33,.43,{holes:[f]});n.loft("graphite",f,[[.012,_],[.012,_+.004],[.008,_+.008],[.002,_+.008],[0,_+.005],[0,_]]),e.add("engraved",new vi(.118,40),{at:[0,.045,.0018]}),Sw(e,...t.dial);let x=-.75*lt;n.slab("ceramic",[[-.0035,-.022],[.0035,-.022],[.0015,.092],[-.0015,.092]],.0012,{bevel:0,at:[0,.045,.0035],spin:[0,0,-x]}),n.lathe("alloy",[[.013,0],[.013,.004],[.01,.006],[0,.006]],16,{at:[0,.045,.003],axis:[0,0,1]}),e.add("glass",new vi(.118,40),{at:[0,.045,_+.004],lamp:.05}),a("<FUEL",.026,-.14,-.155,_),a(String(g+1),.044,.128,-.155,_)}),d(Ai(.425,.361,v,m),()=>{let f=ut(.13,.3,.018,3,0,.08),_=l(.3,.6,{depth:.02,holes:[f]}),x=[[.012,.125],[.06,.15],[.115,.135],[.14,.09],[.135,-.085],[.106,-.085],[.106,.055],[.09,.08],[.066,.075],[.054,.045],[.05,-.045],[.018,-.045],[.012,.02]];n.slab("alloy",x,.042,{plane:"zy",centred:!0,bevel:.004,at:[0,.06,0]}),n.slab("ceramic",[[.137,.075],[.146,.068],[.142,-.055],[.133,-.06]],.034,{plane:"zy",centred:!0,bevel:.003,at:[0,.06,0]}),n.slab("trim",[[.088,.062],[.094,.058],[.084,-.04],[.079,-.04]],.016,{plane:"zy",centred:!0,bevel:0,at:[0,.06,0]}),n.rod("alloy",[0,.02,.034],[0,-.05,.03],.012,12),n.lathe("alloy",[[.024,0],[.024,.03],[.02,.034]],6,{at:[0,-.056,.12]}),n.lathe("alloy",[[.034,0],[.034,.01],[.024,.012],[.024,.036],[.018,.04]],16,{at:[.09,-.19,_],axis:[0,0,1]}),n.hose("hose",[[0,-.05,.12],[0,-.13,.12],[.012,-.235,.125],[.05,-.29,.125],[.085,-.255,.12],[.092,-.2,.09],[.09,-.19,.05]],.0165,{steps:22,sides:8})});s([[-.34,1.3],[.08,1.3],[.08,1.42],[-.34,1.42]],1.24,{x:-.11}),d(new ke().setPosition(-.11,1.36,.08),()=>{a("FUEL / 06",.046,0,.023,0),r(1.16,-.031,0),h(1.24,.12,0,0,0)}),d(Xr(-1,.722,.43,-.03),()=>u(.5,.4)),d(Xr(1,.502,1.05,-.1),()=>l(.34,.36)),n.rod("alloy",[-.73,.5,-.45],[.62,.5,-.45],.045,14);for(let g of[-.53,-.11,.31])n.rod("alloy",[g,.5,-.45],[g,.5,-.35],.03,12);for(let g of[-.7,-.32,.1,.5])n.lathe("graphite",[[.045,-.012],[.066,-.012],[.066,.012],[.045,.012]],16,{at:[g,.5,-.45],axis:[1,0,0]});return s([[-.3,.06],[.28,.06],[.3,.3],[.2,1.7],[.185,1.715],[-.06,1.715],[-.3,.3]],.21,{x:.635}),d(Ai(1.2,.2357,Math.atan(1/14),.635),()=>{let g=ut(.13,.2,.018,3,0,.25),m=l(.176,.84,{holes:[g]});for(let f=-2;f<=2;f++)n.slab("alloy",ut(.112,.022,.004,1),.0075,{bevel:.003,at:[0,.25+f*.038,.001]});a("MIC",.03,0,.377,m),p=o(0,.03,m,.6,"calm")}),p}),As=[5.25,7,8.75,10.5,12.25],Xp=n=>[[7.77,0],[7.77,2.3],[7.3-.34*n,3.45-.05*n],[6.95-.62*n,4.32-.16*n],[6-.75*n,4.8-.24*n],[1.95-.1*n,5.95-.5*n],[0,5.95-.5*n]];function Aw(n,e,t){let{band:i,hull:r,mark:s,panel:o,vent:a,within:c}=Ca(n,e,t),l=g=>[.55+.45*an(g.y,.1,1.4),.1*an(g.y,3,.4)];n.block("wall",0,3.15,14.12,16.2,6.3,.18,0,{shade:.2}),n.block("wall",0,6.39,9,16.2,.18,10.2,0,{shade:.28}),n.both(()=>{n.block("wall",8.09,3.15,9,.18,6.3,10.2,0,{shade:.3});for(let[f,_]of As.entries()){let x=Xp(f/(As.length-1)),y=(E,A,R)=>(.34+.66*an(A,7.5,1.2))*(1-.35*an(R,.1,.5)),M=[[.52,-.1,"web"],[.18,-.1,"web"],[.18,-.21,"steel"],[.045,-.21,"gold"],[.02,-.21,"gold"],[0,-.19,"steel"],[0,-.06,"gold"],[0,-.045,"void"],[0,.045,"gold"],[0,.06,"steel"],[0,.19,"gold"],[.02,.21,"gold"],[.045,.21,"steel"],[.18,.21,"web"],[.18,.1,"web"],[.52,.1]];n.beam(x,M,{shade:y,at:[0,0,_],lamp:.02});for(let E of[2,3,4]){let[A,R]=x[E];n.bolt("bronze",[A+.11,R+.06,_-.21],.045,.02,[0,0,-1],{shade:.7})}if(n.bake=l,c(new ke().makeRotationY(-lt/2).setPosition(7.77,0,_),()=>{r([[-.06,0],[.18,0],[.18,.045],[-.06,.045]],.52,{name:"shadow",bevel:.006}),r([[-.06,.06],[.165,.06],[.105,1.2],[.09,1.22],[-.06,1.22]],.44,{shade:.85}),c(Ai(.63,.135,.0526),()=>{let E=ut(.13,.26,.018,2,0,-.2),A=o(.3,.92,{holes:[E],edge:"alloy",fixed:!1});n.sheet("service",E,.002);for(let R=0;R<5;R++)n.sheet("shadow",ut(.13,.024,.001,1,0,-.2+(R-2)*.05),A-.001)})}),n.bake=null,f===As.length-1)continue;let b=_+.875,w=E=>1.1*Math.exp(-Math.abs(E-2.55)*1.25);n.patch("panel",(E,A)=>[7.93,Je(.46,2.72,E),b+(A-.5)*1.3],6,4,{shade:(E,A)=>.35+.4*E,lamp:.5,uv:(E,A,[,R,P])=>[P,R]});let{tone:T}=n.last().attributes,{position:S}=n.last().attributes;for(let E=0;E<T.count;E++){let A=1-Math.min(1,Math.abs(S.getZ(E)-b)/.72)**2*.65;T.array[4*E+2]=255*ri(w(S.getY(E))*A,0,1)}for(let E of[-.68,.68])n.block("steel",7.92,1.6,b+E,.07,2.3,.07,0,{shade:.5,lamp:.12});n.bake=l,c(new ke().makeRotationY(-lt/2).setPosition(7.926,0,b),()=>{a(1.02,.32,{y:.92}),o(1.02,.9,{y:1.72,edge:"alloy"})}),n.bake=null,n.block("steel",7.52,2.86,b,.84,.1,1.36,0,{shade:.6}),n.block("alloy",7.095,2.88,b,.014,.035,1.34,0,{shade:.9}),n.block("dark",7.5,2.79,b,.5,.05,.9,0,{shade:.6}),n.block("service",7.5,2.762,b,.07,.012,.62,.003);for(let E of[-.66,-.33,0,.33,.66])n.block("alloy",7.12,3.13,b+E,.01,.46,.034,0,{shade:.8});n.block("alloy",7.12,3.13,b,.008,.03,1.36,0,{shade:.8}),n.block("graphite",7.12,3.375,b,.05,.024,1.4,.004);for(let E of[-.4,.4])n.plate("steel",[[7.95,2.8],[7.2,2.8],[7.95,2.4]],.035,.004,{at:[0,0,b+E],shade:.5,lamp:.2})}n.block("steel",7.88,.225,9,.22,.45,9.7,.012,{shade:.55}),n.block("alloy",7.77,.44,9,.012,.016,9.7,0,{shade:.8}),n.block("alloy",7.8,.52,9,.012,.04,9.4,0,{shade:.7,lamp:.1});let g=44;((f,_)=>n.patch("wall",(x,y)=>[Math.round(x*g*2)%2?7.99:7.9,Je(f,_,y),Je(4.2,13.95,x)],g*2,2,{shade:(x,y)=>(Math.round(x*g*2)%2?.12:.75)*(1-.8*y),normal:()=>[-.94,0,-.34],flip:!0}))(2.95,6.2);for(let f=0;f<As.length-1;f++){let _=Xp(f/4),x=Xp((f+1)/4);for(let y of[3,4,5]){let M=y===5?.3:.26;n.rod(y===4?"steel":"dark",[_[y][0]+.1,_[y][1]+M,As[f]],[x[y][0]+.1,x[y][1]+M,As[f+1]],y===4?.045:.07,6,{shade:.6})}n.rod("bronze",[_[5][0]-.7,_[5][1]+.22,As[f]],[x[5][0]-.7,x[5][1]+.22,As[f+1]],.022,6,{shade:.7})}});let h=44,u=5.6,d=g=>1.25*Math.exp(-g*.95);n.patch("wall",(g,m)=>{let f=Math.round(g*h*2);return[Je(-u,u,g),Je(.02,5.9,m),f%2?14.02:13.93]},h*2,[0,.06,.14,.25,.4,.6,1],{normal:g=>{let m=Math.round(g*h*2)%2?.3:-.3;return[m,0,-Math.sqrt(1-m*m)]},shade:(g,m)=>(Math.round(g*h*2)%2?.2:.9)*(1-.72*m)});{let{tone:g,position:m}=n.last().attributes;for(let f=0;f<g.count;f++)g.array[4*f+2]=255*ri(d(m.getY(f)),0,1)*(g.array[4*f+1]>60?1:.3)}let p=(g,m)=>[[g,-.02,m],[g*.6,-.034,m],[-g*.6,-.034,m],[-g,-.02]],v=(g,m)=>.55+.45*Math.exp(-m*.5);n.both(()=>{for(let[m,f]of[[.022,[[.12,.1],[.12,3.05],[.46,3.4],[.46,3.75],[.9,4.06],[3.95,4.06]]],[.014,[[.27,.1],[.27,2.55],[.8,3.05],[.8,3.42],[1.22,3.72],[3.7,3.72],[4.5,3],[4.5,.1]]],[.014,[[.42,.1],[.42,2.1],[1.14,2.75],[1.14,3.1],[1.5,3.4],[3.45,3.4],[4.16,2.76],[4.16,.1]]],[.026,[[4.85,.1],[4.85,3.2],[3.95,4.06]]]])n.beam(f,p(m,"inlay"),{at:[0,0,13.92],shade:v,lamp:.25});let g=[[5.35,0],[5.35,3.5],[4.3,4.5],[1.75,4.98],[0,4.98]];n.beam(g,[[.62,-.02,"web"],[.2,-.02,"web"],[.2,-.1,"steel"],[.03,-.1,"inlay"],[0,-.075,"steel"],[0,.2]],{at:[0,0,13.84],shade:(m,f)=>.3+.5*an(f,6,.5),lamp:.1}),n.block("wall",6.9,2.9,13.93,2.3,5.8,.06,.01,{shade:.25});for(let m=0;m<4;m++)n.block("steel",1+m*1.18,.17,13.86,.78,.16,.1,.012,{shade:.6}),n.block("service",1+m*1.18,.18,13.806,.5,.035,.012,.003);n.block("inlay",2.72,.3,13.86,5.2,.02,.06,.004,{shade:.9})}),n.bake=l,c(new ke().makeRotationY(lt).setPosition(0,5.12,13.74),()=>{o(3.3,.52,{depth:.05}),s("BAY 03 / SURVEY",.2,0,.065,.05),i(2.9,-.15,.05,.1)}),n.bake=null;for(let g of[-.95,.95]){n.slab("graphite",[[g-.13,5.1],[g+.13,5.1],[g+.09,5.22],[g-.09,5.22]],3.4,{centred:!0,edge:"alloy",bevel:.005,at:[0,0,8.9],lamp:0}),n.block("work",g,5.098,8.9,.075,.012,3.24,0,{lamp:0});for(let m of[-1.3,1.3])n.block("alloy",g,5.72,8.9+m,.03,1,.008,0,{shade:.6,lamp:0})}}function Rw(n){let a=new Uint8Array(81920),c=(u,d)=>1-an(u,0,d);for(let u=0;u<160;u++)for(let d=0;d<256;d++){let p=Je(-7.6,7.6,(d+.5)/256),v=Je(4.3,13.75,(u+.5)/160),g=1-an(Math.hypot(p/5.1,(v-9.4)/4.1),.34,1),m=.22+.78*Vg(p*.97,.1,9.4+(v-9.4)*.97,.26);for(let[x,y,M]of[[0,8.12,.34],[-1.95,10.55,.46],[1.95,10.55,.46],[-.95,8.18,.3]])m*=1-.8*c(Math.hypot(p-x,v-y),M);for(let[x,y,M,b]of[[4.6,6.6,.56,.42],[-6,6.6,.74,.62]])m*=1-.9*c(Math.hypot(Math.max(0,Math.abs(p-x)-M),Math.max(0,Math.abs(v-y)-b)),.42);let f=Math.max(c(Math.hypot(p-4.6,v-5.3),1.7)*.4,c(Math.hypot(p+6,v-5.5),1.5)*.34),_=2*(u*256+d);a[_]=255*ri(Math.max(g,f),0,1),a[_+1]=255*ri(m,0,1)}let l=new qt(a,256,160,hr);l.magFilter=l.minFilter=Tt,l.needsUpdate=!0;let h=new ze(new rt(7.6- -7.6,13.75-4.3).rotateX(-lt/2),new xt({transparent:!0,depthWrite:!1,toneMapped:!1,blending:ps,blendSrc:Ch,blendDst:Rh,uniforms:{map:{value:l},power:n.power,direct:{value:0}},vertexShader:`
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
      }`}));return h.position.set((-7.6+7.6)/2,.016,(4.3+13.75)/2),h.name="Hangar deck light",h.onBeforeRender=u=>{h.material.uniforms.direct.value=u.getRenderTarget()?0:1},h}function Cw(){let n=ul(1024,832),{ctx:e,art:t,cell:i,text:r}=n;n.stock(0),n.words(["OPEN","BATTERY","VESPER","LAB","<BACKUP POWER","<ENGAGE POWER","SERVICE","TUG","<FUEL","1","2","3","MIC","FUEL / 06","BAY 03 / SURVEY"],74);for(let[s,o]of["left","right"].entries())i(o,860+70*s,260,64,40,()=>{let a=s?58:6,c=s?-1:1;e.fillStyle=e.strokeStyle=pr.ivory,e.lineWidth=6,e.beginPath(),e.moveTo(a+c*14,20),e.lineTo(a+c*52,20),e.stroke(),e.beginPath(),e.moveTo(a,20),e.lineTo(a+c*20,6),e.lineTo(a+c*20,34),e.fill()});return i("ground",520,310,320,96,(s,o)=>r("POWER",s/2,o/2,40,"#22344fd8")),i("service",520,412,400,130,(s,o)=>{e.strokeStyle="#22344fc8",e.lineWidth=3,e.strokeRect(5,5,s-10,o-10),r("SERVICE",s/2,o*.34,38,"#22344fd8"),r("OPEN",s/2,o*.7,26,"#22344fd8")}),i("dial",0,310,512,512,s=>{e.translate(s/2,s/2),e.fillStyle=e.strokeStyle=pr.ivory,e.lineWidth=3,e.beginPath(),e.arc(0,0,216,.75*lt,2.25*lt),e.stroke();for(let o=0;o<=40;o++){e.save(),e.rotate((-.75+1.5*o/40)*lt);let a=o%10===0,c=a?46:o%5?20:32;e.fillRect(a?-4:-2,-216,a?8:4,c),e.restore()}}),{sheet:n.print(),art:t}}function Xg(n){let e=fl({ivory:[15128766,0,.34,0,.3],navy:[729415,.15,.22,0,.3],gold:[14918487,.8,.27,.2],inlay:[13011528,.8,.44,.3],polished:[16766354,.9,.16,.1],bronze:[9656114,.74,.38,.32],silver:[13028048,.9,.23,.24],steel:[5265510,.72,.38,.38],dark:[1843756,.45,.5,.3],web:[2765378,.6,.42,.45],wall:[1845824,.4,.5,.4],panel:[1321546,.25,.42,.25],void:[197896,0,.9],throat:[1924472,.3,.5,0,0,.75],rubber:[1514016,0,.82],seam:[7035461,.2,.6],bare:[11840672,.75,.38,.5],primer:[9146236,.1,.62],cream:[15325364,0,.72],leather:[7618591,0,.48,0,.1,.3],cabin:[1780290,.1,.7,0,0,.3],boot:[4860952,0,.46,0,.1,.22],service:[16751166,0,.4,0,0,3],warm:[16765594,0,.4,0,0,2.4],work:[16773334,0,.4,0,0,3.2],dial:[16758629,0,.4,0,0,1.7],ion:[8381695,0,.4,0,0,2.4],beacon:[16771528,0,.3,0,0,1.4],...cf,ring:[16755526,0,.4,0,0,1.2],calm:[16755526,0,.4,0,0,1.2]}),{sheet:t,art:i}=Cw(),r=fl({glass:[795206,.3,.06],ink:[16777215,.05,.5,0,1],engraved:lf}),s={sunrise:{value:1},service:{value:1},power:{value:1}},o={value:new Fe(15128766)};function a(x,y,M,b){return{lampAt:{value:new Zt(...x)},lampTint:{value:new Fe(...y)},lampCone:{value:new Ae(...M)},baked:{value:new Ae(...b)},sunrise:s.sunrise,service:s.service,seamGround:o}}let c=[a([0,5.1,8.7],[2.1,1.76,1.32],[.42,.74],[1,0]),a([4.2,3.9,4.4],[1.9,1.6,1.2],[.3,.7],[1,0]),a([-6.1,3.7,4.7],[1.6,1.36,1.05],[.3,.7],[1,0]),a([0,5.1,8.9],[1.9,1.75,1.55],[-.25,.85],[0,1]),a([0,5.1,8.4],[4.2,3.5,2.6],[.2,.7],[0,0])],l=c.map(x=>x.lampTint.value.clone()),h=pl(e),u=pl(r),d={},p=(x,y,M,b)=>{let w=x(h,u,i);b&&(d[b]=w),n.add(h.take(dl(e,c[y],{bay:!0}),"Hangar "+M))};p(xw,0,"aircraft"),p(ww,1,"rover","rover"),p(Tw,2,"pumps","fuel"),p(Aw,3,"frames"),n.add(u.take(dl(r,c[4],{bay:!0,overlay:t}),"Hangar glazing and labels")),n.add(Rw(s));let{slot:v,paint:g}=e,m=new Fe(16751166),f=new Fe(16730658),_=new Fe;return{anchors:d,update(x,y){let{dawn:M=.5,alert:b=0}=y??{};s.sunrise.value=M<.5?Je(.06,1,M*2):Je(1,2.1,M*2-1),s.service.value=1-.8*b,s.power.value=1-.72*b,c.forEach((w,T)=>w.lampTint.value.copy(l[T]).multiplyScalar(1-(T===1?.35:.74)*b)),_.copy(m).lerp(f,b),g[v.service].set(_.r,_.g,_.b,Je(3,1.1,b)),g[v.work].w=Je(3.2,.35,b),g[v.warm].w=Je(2.4,.9,b),g[v.ring].w=Je(1.2,2.4,b),g[v.calm].w=Je(1.2,.3,b),g[v.beacon].w=1.3+.5*Math.sin(x*.9)}}}var _n=Math.PI,{clamp:jn,damp:wn,lerp:$t,smoothstep:Ln}=ht,Rs=n=>Math.atan2(Math.sin(n),Math.cos(n)),Pn=(n,e,t,i=0,r=0)=>({rgb:new Fe(n).toArray(),finish:[e,t,r,i]}),$p={ivory:Pn(15326404,.2,.05,.8),lapis:Pn(797278,.18,.3,0),inlay:Pn(797278,.18,.3,-1),gold:Pn(15573583,.24,.86),rim:Pn(15902288,.2,.8),steel:Pn(3887465,.31,.78),rubber:Pn(726048,.62,.04),ink:Pn(264723,.4,.2),turquoise:Pn(1415075,.16,.15),cyan:Pn(3661045,.3,0,0,1.5),amber:Pn(16747807,.25,0,0,2)},Pa=.2,gf;function Iw(){if(gf)return gf;let n=256,e=7,t=new Uint8Array(n*n*4),i=4391,r=()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296,s=Float32Array.from({length:e*e*2},()=>.12+.76*r()),o=Float32Array.from({length:256},r),a=(l,h,u)=>{let d=Math.floor(l*u),p=Math.floor(h*u),v=Ln(l*u-d,0,1),g=Ln(h*u-p,0,1),m=(f,_)=>o[_%u*16+f%u];return $t($t(m(d,p),m(d+1,p),v),$t(m(d,p+1),m(d+1,p+1),v),g)};for(let l=0;l<n;l++)for(let h=0;h<n;h++){let u=(h+.5)/n,d=(l+.5)/n,p=u*e+.22*Math.sin(2*_n*(3*d+u)),v=d*e+.22*Math.sin(2*_n*(2*u-d)),g=Math.floor(p),m=Math.floor(v),f=9,_=9;for(let S=-1;S<=1;S++)for(let E=-1;E<=1;E++){let A=2*((m+S+e)%e*e+(g+E+e)%e),R=g+E+s[A]-p,P=m+S+s[A+1]-v,C=R*R+P*P;C<f?(_=f,f=C):C<_&&(_=C)}f=Math.sqrt(_)-Math.sqrt(f);let x=.6*a(u,d,5)+.4*a(d,u,13),y=Math.abs((3*u+.5)%1-.5),M=Math.abs((3*d+.5)%1-.5),b=Math.abs(Math.min(Math.max(y,M),(y+M)*Math.SQRT1_2)-.3536),w=Math.abs(Math.max(y,M,(y+M)*Math.SQRT1_2)-.09),T=4*(h+l*n);t[T]=255*(1-Ln(f,.012,.062))*(.35+.65*x),t[T+1]=255*Math.max(1-Ln(b,.008,.024),.8-.8*Ln(w,.006,.022)),t[T+2]=255*x,t[T+3]=255}let c=new qt(t,n,n);return c.magFilter=Tt,c.minFilter=It,c.generateMipmaps=!0,c.anisotropy=4,c.wrapS=c.wrapT=rn,c.needsUpdate=!0,gf=c}var xf=`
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
`;function Kp(n){let e=new Bt({vertexColors:!0,roughness:1,metalness:1});return n.relief={value:Iw()},e.addEventListener("dispose",()=>gf.dispose()),e.onBeforeCompile=t=>{Object.assign(t.uniforms,n),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
        attribute vec4 finish;
        varying vec4 vFinish;
        varying vec2 vTile;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vFinish = finish;
        vTile = uv;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
        varying vec4 vFinish;
        varying vec2 vTile;
        uniform sampler2D relief;
        uniform float lamp;
        ${xf}`).replace("#include <color_fragment>",`#include <color_fragment>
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
        #include <opaque_fragment>`)},e}function Jp(n){let e=[],t=[],i=[],r=[],s=[],o=[],a=[],c=[],l=[],h=[],u=new H,d=new H,p=new ke,v=new Yt,g=1;function m(C,D,U,k,F){let W=new $o;W.name=C,W.position.set(U*g,k,F),(D??n).add(W);let N=D?t[e.indexOf(D)]:[0,0,0];return e.push(W),t.push([N[0]+U*g,N[1]+k,N[2]+F]),W}let f=new Map;function _(C,D,U,k,F,W){C=Math.max(C,0)/2,D=Math.max(D,0)/2,U=Math.min(U,C,D);let N=Math.abs(C-D)<1e-5&&C-U<1e-5,z=N?-k:k;f.has(z)||f.set(z,Array.from({length:k},(O,ne)=>{let $=k>1?ne/(k-1)*_n/2:0,K=N?1:.85;return k>1?[Math.max(0,Math.cos($))**K,Math.sin($)**K]:[1,1]}));let te=f.get(z),Y=new Float64Array(8*k);for(let O=0;O<k;O++){let ne=te[O][0]*U+C-U,$=te[O][1]*U+D-U,K=te[O][1]*U+C-U,ue=te[O][0]*U+D-U;Y[2*O]=F+ne,Y[2*O+1]=W+$,Y[2*(O+k)]=F-K,Y[2*(O+k)+1]=W+ue,Y[2*(O+2*k)]=F-ne,Y[2*(O+2*k)+1]=W-$,Y[2*(O+3*k)]=F+K,Y[2*(O+3*k)+1]=W-ue}return Y}let x=(C,D,U)=>{let k=C[2*D]-C[2*U],F=C[2*D+1]-C[2*U+1];return Math.sqrt(k*k+F*F)},y=[0,0,0],M=[!1,!1];function b(C,D,U,{k=6,at:F=y,caps:W=M,shape:N=_,face:z=null,blend:te=null,flute:Y=0}={}){let O=e.indexOf(C),ne=te?e.indexOf(te[0]):O,$=4*k,K=t[O],ue=U.length-1,ge=U.map(L=>N(L[1],L[2],L[3],k,L[5]??0,L[6]??0)),ve=U.map(()=>new Float64Array(3*$)),Re=U.map(()=>new Float64Array(3*$));function Le(L,I,X,ee,oe){L[3*I]+=X,L[3*I+1]+=ee,L[3*I+2]+=oe}for(let L=1;L<=ue;L++){let I=ge[L-1],X=ge[L],ee=U[L][0]-U[L-1][0];for(let oe=0;oe<$;oe++){let J=(oe+1)%$,de=X[2*J]-I[2*oe],ce=X[2*J+1]-I[2*oe+1],be=X[2*oe]-I[2*J],ye=X[2*oe+1]-I[2*J+1],he=(ce-ye)*ee,Ce=(be-de)*ee,Ne=de*ye-ce*be;Le(Re[L-1],oe,he,Ce,Ne),Le(Re[L-1],J,he,Ce,Ne),Le(ve[L],oe,he,Ce,Ne),Le(ve[L],J,he,Ce,Ne)}}function B(L,I){for(let X=k-1;X<$;X+=k){let ee=(X+1)%$;if(!(x(I,X,ee)>1e-6))for(let oe=0;oe<3;oe++)L[3*X+oe]=L[3*ee+oe]=L[3*X+oe]+L[3*ee+oe]}}p.makeRotationFromEuler(v.set(F[3]??0,F[4]??0,F[5]??0));let j=F.length>3,q=D==="z"==g<0;function Q(L,I,X,ee,oe,J,de,ce,be,ye){D==="z"?(u.set(L,I,X),d.set(ee,oe,J)):D==="y"?(u.set(L,X,I),d.set(ee,J,oe)):(u.set(X,I,L),d.set(J,oe,ee)),j&&(u.applyMatrix4(p),d.applyMatrix4(p)),d.normalize();let he=be.rgb,Ce=be.finish,Ne=te?Math.round(255*Ln((X-te[1])/(te[2]-te[1]),0,1)):0;return i.push(K[0]+g*(u.x+F[0]),K[1]+u.y+F[1],K[2]+u.z+F[2]),r.push(g*d.x,d.y,d.z),s.push(de/Pa,ce/Pa),o.push(he[0]*ye,he[1]*ye,he[2]*ye),a.push(Ce[0],Ce[1],Ce[2],Ce[3]),c.push(O,ne,0,0),l.push(255-Ne,Ne,0,0),i.length/3-1}function Z(L,I,X){q?h.push(L,X,I):h.push(L,I,X)}let ie=U[0][4],re=0,se=0,le=L=>Math.atan2(U[L][1]+U[L][2]-U[L-1][1]-U[L-1][2],4*(U[L][0]-U[L-1][0]));function _e(L,I){let X=ge[L],ee=U[L][7]??1,oe=i.length/3,J=0;for(let de=0;de<=$;de++){let ce=de%$;de&&(J+=x(X,ce,de-1)),Q(X[2*ce],X[2*ce+1],U[L][0],I[3*ce],I[3*ce+1],I[3*ce+2],J,re,ie,Y&&de%2?ee*Y:ee)}return oe}for(let L=0;L<=ue;L++){let I=ve[L],X=Re[L],ee=L>0&&L<ue;B(I,ge[L]),B(X,ge[L]);let oe=ee&&Math.abs(Rs(le(L+1)-le(L)))>.72;if(L&&(re+=Math.abs(U[L][0]-U[L-1][0])+Math.abs(U[L][1]-U[L-1][1])/2),!oe)for(let ce=0;ce<I.length;ce++)I[ce]=X[ce]=I[ce]+X[ce];let J=U[L][4]??ie,de=_e(L,L?I:X);if(L)for(let ce=0;ce<$;ce++){let be=(ce+1)%$;x(ge[L-1],ce,be)>1e-6&&Z(se+ce,se+ce+1,de+ce+1),x(ge[L],ce,be)>1e-6&&Z(se+ce,de+ce+1,de+ce)}se=de,ee&&(oe||J!==ie)&&(ie=J,se=_e(L,X)),ie=J}for(let L=0;L<2;L++){if(!W[L])continue;let I=L?ue:0,X=ge[I],ee=L?1:-1,oe=U[I][7]??1,J=U[I][0],de=L?z??ie:U[0][4],ce=U[I][5]??0,be=U[I][6]??0,ye=Q(ce,be,J,0,0,ee,ce,be,de,oe);for(let he=0;he<$;he++)Q(X[2*he],X[2*he+1],J,0,0,ee,X[2*he],X[2*he+1],de,oe);for(let he=0;he<$;he++){let Ce=(he+1)%$;x(X,he,Ce)<1e-6||(L?Z(ye,ye+1+he,ye+1+Ce):Z(ye,ye+1+Ce,ye+1+he))}}}function w(C,D,U,k,{edge:F=[.02,.02],steps:W=3,turns:N=3,k:z=5,at:te,face:Y,pool:O=.72}={}){let ne=k[0][0],$=k.at(-1)[0],[K,ue]=Array.isArray(F)?F:[F,F],ge=[];for(let Re=0;Re<=N;Re++)ge.push([ne+K*(1-Math.cos(Re/N*_n/2)),K*(1-Math.sin(Re/N*_n/2))]);for(let Re=1;Re<W;Re++)ge.push([$t(ne+K,$-ue,Re/W),0]);for(let Re=N;Re>=0;Re--)ge.push([$-ue*(1-Math.cos(Re/N*_n/2)),ue*(1-Math.sin(Re/N*_n/2))]);let ve=(Re,Le)=>{let B=1;for(;B<k.length-1&&Re>k[B][0];)B++;let j=k[B-1],q=k[B],Q=q[0]-j[0],Z=le=>le===0||le===k.length-1?((k[le||1][Le]??0)-(k[(le||1)-1][Le]??0))/(k[le||1][0]-k[(le||1)-1][0]):((k[le+1][Le]??0)-(k[le-1][Le]??0))/(k[le+1][0]-k[le-1][0]),ie=(Re-j[0])/Q,re=ie*ie,se=re*ie;return(2*se-3*re+1)*(j[Le]??0)+(se-2*re+ie)*Q*Z(B-1)+(3*re-2*se)*(q[Le]??0)+(se-re)*Q*Z(B)};b(C,U,ge.map(([Re,Le],B)=>[Re,ve(Re,1)-2*Le,ve(Re,2)-2*Le,Math.max(ve(Re,3)-Le,.002),B?void 0:D,ve(Re,4),ve(Re,5),$t(1,O,Math.min(1,Le/Math.max(.008,Math.min(K,ue)))**2)]),{k:z,at:te,face:Y,caps:[!0,!0]})}function T(C,D,U,{k=7,caps:F=[!0,!0],...W}={}){b(C,D,U.map(([N,z,te,Y])=>[N,2*z,2*z,z,te,0,0,Y]),{k,caps:F,...W})}function S(C,D,U,k,F,W,{k:N=7,...z}={}){b(C,D,W.map(([te,Y,O,ne])=>[te,U+2*Y,k+2*Y,F+Y,O,0,0,ne]),{k:N,...z})}function E(C,D,U,k,F,W,N=0){let z=N?[[-W/2,k-2*N,F-2*N,N,D],[N-W/2,k,F,2*N],[W/2-N,k,F,2*N],[W/2,k-2*N,F-2*N,N]]:[[-W/2,k,F,0,D],[W/2,k,F,0]];b(C,"z",z,{k:N?2:1,at:U,caps:[!1,!0]})}function A(C,D,U,k,F,W,N){let z=e.indexOf(C),te=t[z],Y=0,O=0;for(let[ne,$]of W)Y+=ne/W.length,O+=$/W.length;W.forEach(([ne,$],K)=>{let[ue,ge]=W[(K+1)%W.length],ve=i.length/3;d.set(ue-Y,ge-O,-N).cross(u.set(ne-Y,$-O,-N)).multiplyScalar(-1).normalize();for(let[Re,Le,B]of[[Y,O,N],[ne,$,0],[ue,ge,0]])i.push(te[0]+U+Re,te[1]+k+Le,te[2]+F+B),r.push(d.x,d.y,d.z),s.push(Re/Pa,Le/Pa),o.push(...D.rgb),a.push(...D.finish),c.push(z,z,0,0),l.push(255,0,0,0);h.push(ve,ve+1,ve+2)})}function R(C,D,U,k){let F=i.length/3;for(let W=0;W<D;W++)for(let N=0;N<C;N++){let{p:z,normal:te,bone:Y,tone:O=1,coat:ne=U}=k(N,W/(D-1)),$=e.indexOf(Y),K=t[$];if(d.set(...te).normalize(),i.push(K[0]+z[0],K[1]+z[1],K[2]+z[2]),r.push(d.x,d.y,d.z),s.push(z[0]/Pa,z[1]/Pa),o.push(ne.rgb[0]*O,ne.rgb[1]*O,ne.rgb[2]*O),a.push(...ne.finish),c.push($,$,0,0),l.push(255,0,0,0),N&&W){let ue=F+W*C+N;h.push(ue-C-1,ue-C,ue,ue-C-1,ue,ue-1)}}}function P(C,D,U){let k=new Ze;k.setIndex(h),k.setAttribute("position",new Pe(i,3)),k.setAttribute("normal",new Pe(r,3)),k.setAttribute("uv",new Pe(s,2)),k.setAttribute("color",new Pe(o,3)),k.setAttribute("finish",new Pe(a,4)),k.setAttribute("skinIndex",new Yo(c,4)),k.setAttribute("skinWeight",new Yo(l,4,!0));let F=new wc(k,C);return n.add(F),n.updateMatrixWorld(!0),F.bind(new Sc(e)),F.boundingSphere=new nn(D,U),k.addEventListener("dispose",()=>F.skeleton.dispose()),F}return{joint:m,sweep:b,pod:w,turned:T,frame:S,block:E,gem:A,sheet:R,finish:P,mirror(C){g=C}}}function Pw(n){return new xt({uniforms:n,vertexShader:`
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
      ${xf}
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
      }`})}function Lw(){let s=[],o=[],a=[],c=new H;for(let h=0;h<17;h++)for(let u=0;u<25;u++){let d=2*u/24-1,v=(2*h/16-1)*.2425/2,g=Math.max(0,Math.abs(v)-.2425/2+.056),m=d*(.4525/2-.056+Math.sqrt(Math.max(0,.056*.056-g*g))),f=2*m/.4525,_=2*v/.2425;if(s.push(m,v+.151,.1825+.0125*(1-f*f)*(1-_*_)**.6),c.set(.1*f+.1*f**5,.12*_+.14*_**5,1).normalize().toArray(o,o.length),u&&h){let x=h*25+u;a.push(x-25-1,x-25,x,x-25-1,x,x-1)}}let l=new Ze;return l.setIndex(a),l.setAttribute("position",new Pe(s,3)),l.setAttribute("normal",new Pe(o,3)),l}function Dw(n){return new xt({transparent:!0,depthWrite:!1,uniforms:{feet:n},vertexShader:"varying vec2 at; void main(){ at=position.xz; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`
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
      }`})}function Fw(n=.099){let e=[1,-1].map(u=>({side:u,x:0,z:0,yaw:0,pitch:0,lift:0,swing:-1,start:0,fromX:0,fromZ:0,fromYaw:0,fromPitch:0})),t={feet:e,cycle:.03,duty:.6,speed:0,turn:0,surge:0,drift:0,stepping:!1},i,r,s=0,o=0,a=0;function c(u,d,p,v){u.x=d+u.side*n*Math.cos(v),u.z=p-u.side*n*Math.sin(v),u.yaw=v,u.pitch=u.lift=0,u.swing=-1}let l=(u,d,p,v)=>Math.hypot(d+u.side*n*Math.cos(v)-u.x,p-u.side*n*Math.sin(v)-u.z);function h(u,d,p,v){let g=jn(v,0,.1);if(i===void 0||Math.hypot(u-i,d-r)>.55){for(let R of e)c(R,u,d,p);return o=a=t.speed=t.turn=t.surge=t.drift=0,t.cycle=.03,t.stepping=!1,i=u,r=d,s=p,t}if(!g)return t;let m=o,f=a,_=Math.sin(p),x=Math.cos(p);o=wn(o,(u-i)/g,20,g),a=wn(a,(d-r)/g,20,g),t.turn=wn(t.turn,Rs(p-s)/g,12,g);let y=(o-m)/g,M=(a-f)/g;t.surge=wn(t.surge,y*_+M*x,7,g),t.drift=wn(t.drift,y*x-M*_,7,g),i=u,r=d,s=p;let b=t.speed=Math.hypot(o,a),w=Math.max(t.stepping&&b<.6?1.4:0,.95+.75*b-.055*b*b);t.duty=wn(t.duty,Math.min(.6,.4*w/Math.max(b,.01)),14,g);let T=t.stepping?.015:.05,S=t.stepping?.08:.3,E=!1;for(let R of e)E||(E=R.swing>=0||l(R,u,d,p)>T||Math.abs(Rs(R.yaw-p))>S);t.stepping=b>.05||E;let A=Math.min(1,b*t.duty/w/.3);t.stepping&&(t.cycle=(t.cycle+g*w)%1);for(let R of e){let P=R.side<0?.5:0,C=(t.cycle+P)%1,D=l(R,u,d,p),U=Math.abs(Rs(R.yaw-p));if(R.swing<0&&t.stepping){let $=e[R.side<0?0:1].swing<0&&(D>.33||U>.8);($||C>=t.duty&&(b>.05||D>.012||U>.06))&&(R.swing=0,R.fromX=R.x,R.fromZ=R.z,R.fromYaw=R.yaw,R.fromPitch=R.pitch,$&&(t.cycle=(t.duty+1-P)%1,C=t.duty),R.start=C)}if(R.swing<0){let ne=C<t.duty?C/t.duty:0;R.pitch=A*(.32*(1-Ln(ne,0,.16))-.72*Ln(ne,.6,1)),R.lift=0;continue}let k=C<R.start,F=R.swing=k?1:(C-R.start)/(1-R.start),W=((k?0:1)-C+.5*t.duty)/w,N=p+jn(t.turn*W,-.5,.5),z=u+o*W+R.side*n*Math.cos(N),te=d+a*W-R.side*n*Math.sin(N),Y=Ln(F,.05,.9);R.x=$t(R.fromX,z,Y),R.z=$t(R.fromZ,te,Y),R.yaw=R.fromYaw+Rs(N-R.fromYaw)*Y,R.pitch=$t(R.fromPitch,.32*A,Ln(F,.08,.85));let O=Math.hypot(z-R.fromX,te-R.fromZ)+.12*Math.abs(Rs(N-R.fromYaw));R.lift=Math.min(.11,.012+.11*O)*Math.sin(_n*F**.85)**1.5,F===1&&(R.swing=-1,R.lift=0)}return t.stepping||(t.cycle=.03),t}return{gait:t,update:h}}var vf=.277,qg=.09,Uw=-.088,Nw=.13;function Bw(n){let{ivory:e,lapis:t,inlay:i,gold:r,rim:s,steel:o,rubber:a,ink:c,turquoise:l,cyan:h,amber:u}=$p,d=n.joint("Pelvis",null,0,.59,0),p=n.joint("Torso",d,0,.085,0),v=n.joint("Gimbal",p,0,.342,0),g=(M,b)=>Array.from({length:16},(w,T)=>{let S=T*_n/8+_n/2,E=T%2?M*b:M;return[E*Math.cos(S),E*Math.sin(S)]});function m(M,b,w,T,S,E,A={}){let R=[];for(let P=0;P<=E*2;P++){let C=P/(E*2);R.push([$t(w,T,C),(P%2?.89:1)*$t(S[0],S[1],C),P?void 0:a,P%2?.45:1.25])}n.turned(M,b,R,{k:5,caps:[!1,!1],...A})}n.pod(d,t,"y",[[-.062,.24,.17,.07],[-.01,.322,.212,.085],[.045,.318,.206,.085],[.078,.262,.176,.075]],{edge:[.028,.02],k:6,steps:3}),n.frame(d,"y",.322,.212,.085,[[.012,-.004,r],[.014,.003],[.024,.003],[.026,-.004]]),n.pod(d,o,"z",[[.09,.082,.046,.014],[.1135,.078,.042,.013]],{edge:[.002,.006],k:4,steps:1,at:[0,.019,0]}),n.pod(d,r,"z",[[.11,.052,.013,.006],[.1165,.05,.011,.005]],{edge:[.001,.003],k:3,turns:2,steps:1,at:[0,.019,0]}),m(d,"y",.066,.128,[.118,.112],3,{blend:[p,.068,.124]}),n.pod(p,e,"y",[[.03,.3,.212,.085],[.09,.356,.254,.098],[.185,.394,.282,.108],[.255,.372,.266,.104],[.296,.292,.212,.092]],{edge:[.03,.034],k:7,steps:6,turns:4}),n.frame(p,"z",.283,.216,.055,[[.085,.011,c],[.129,.0105],[.1335,.0075],[.1335,.0068,r],[.1385,.0062],[.1412,.0026],[.1405,-.0018],[.1365,-.004],[.1365,-.0042,c],[.1345,-.01]],{at:[0,.163,0]}),n.pod(p,t,"z",[[.07,.272,.205,.05],[.15,.272,.205,.05]],{edge:[.002,.017],k:7,steps:1,turns:4,at:[0,.163,0],face:i,pool:.55}),n.turned(p,"z",[[.143,.063,c],[.1512,.0625],[.1518,.0595],[.1518,.059,r],[.1556,.0578],[.1572,.0552],[.1556,.0526],[.153,.0518],[.1526,.051,t,.5],[.1522,.012,,.5]],{k:10,at:[0,.19,0],caps:[!1,!0]}),n.gem(p,r,0,.19,.1534,g(.0498,.6),6e-4);for(let M=0;M<8;M++){let b=M*_n/4+_n/2,w=(T,S)=>[T*Math.cos(b+S),T*Math.sin(b+S)];n.gem(p,M%2?l:e,0,.19,.1542,[w(.0225,0),w(.0293,-.3),w(.0458,0),w(.0293,.3)],.0011)}n.gem(p,r,0,.19,.1546,g(.0238,.62),6e-4),n.gem(p,t,0,.19,.1552,g(.0205,.62),8e-4),n.gem(p,h,0,.19,.1562,g(.0135,.55),.0022),[[[0,1,.5,0],[.5,0,1,1]],[[0,0,0,1],[0,1,1,1],[0,.5,.8,.5],[0,0,1,0]],[[1,1,0,1],[0,1,0,0],[0,0,1,0],[1,0,1,.47],[1,.47,.56,.47]],[[0,0,.5,1],[.5,1,1,0],[.19,.39,.81,.39]]].forEach((M,b)=>{for(let[w,T,S,E]of M){let A=(S-w)*.022,R=(E-T)*.028;n.block(p,e,[(b-1.5)*.035+(w+S-1)*.011,.08+(T+E)*.014,.1508,0,0,Math.atan2(R,A)],Math.hypot(A,R)+.0036,.0046,.003)}}),n.pod(p,o,"z",[[-.176,.222,.186,.046],[-.1,.262,.222,.055]],{edge:[.018,.01],k:6,steps:2,at:[0,.165,0]}),n.frame(p,"z",.262,.222,.055,[[-.134,.004,r],[-.132,.0065],[-.126,.0065],[-.124,.003]],{at:[0,.165,0],k:5}),n.pod(p,c,"z",[[-.1785,.15,.102,.018],[-.168,.15,.102,.018]],{edge:.002,k:4,turns:2,steps:1,at:[0,.15,0]});for(let M=0;M<5;M++)n.block(p,o,[0,.112+M*.019,-.179,.5,0,0],.138,.0045,.009,.001);for(let M of[-1,1])n.turned(p,"z",[[-.181,.0062,u],[-.177,.0082],[-.17,.0084]],{k:4,at:[M*.062,.222,0]});n.turned(p,"y",[[.262,.126,e,.8],[.288,.1205],[.2965,.1165],[.2965,.113,r],[.3025,.111],[.3045,.106],[.302,.101],[.296,.099]],{k:9,caps:[!1,!1]}),m(p,"y",.286,.352,[.1005,.076],4,{k:9,blend:[v,.292,.344]}),n.pod(v,e,"z",[[-.212,.496,.33,.124],[-.1,.521,.352,.128],[.045,.521,.352,.128],[.156,.508,.338,.12]],{edge:[.1,.062],k:9,steps:3,turns:6,at:[0,.151,0],pool:.82}),n.frame(v,"z",.521,.352,.128,[[-.0895,-.003,c],[-.0885,.0012],[-.0862,.0012],[-.0862,.001,r],[-.0845,.0052],[-.081,.0062],[-.0775,.0044],[-.0768,.003,i],[.0268,.003],[.0275,.0044,r],[.031,.0062],[.0345,.0052],[.0362,.001],[.0362,.0012,c],[.0385,.0012],[.0395,-.003]],{at:[0,.151,0],k:8}),n.frame(v,"z",.484,.274,.072,[[.1,-.004,a],[.126,-.002],[.134,.0085],[.137,.0095],[.137,.01,s],[.1392,.0152],[.145,.0185],[.154,.0192],[.164,.0184],[.1735,.015],[.1805,.0092],[.1828,.003],[.1828,.0026,c],[.1788,8e-4],[.1788,-.0018],[.1826,-.0036],[.1826,-.004,s],[.1872,-.0062],[.1888,-.01],[.1872,-.0138],[.1826,-.0158],[.1826,-.016,c],[.17,-.0185]],{at:[0,.151,0],k:9}),n.pod(v,o,"z",[[-.219,.232,.102,.024],[-.2,.236,.106,.025]],{edge:[.005,.002],k:5,turns:3,steps:1,at:[0,.15,0]}),n.pod(v,c,"z",[[-.2205,.15,.04,.014],[-.21,.15,.04,.014]],{edge:.0015,k:4,turns:2,steps:1,at:[0,.15,0]}),n.block(v,h,[0,.151,-.2205,0,_n,0],.112,.008,.003,.001);for(let M of[-.1,.1])for(let b of[.113,.187])n.turned(v,"z",[[-.2215,.0038,r],[-.2195,.005],[-.216,.005]],{k:3,at:[M,b,0],caps:[!0,!1]});for(let M of[-1,1])for(let b=0;b<3;b++){let w=.06+b*.17;n.block(v,c,[M*(.148+.1*Math.sin(w)),.15,-.1115-.1*Math.cos(w),0,_n-M*w,0],.0075,.046,.004,.002)}let _=n.joint("Aerial",v,.268,.176,-.068),x=n.joint("Whip",_,0,.062,0);n.turned(_,"y",[[-.016,.016,o],[.006,.0165],[.012,.012],[.012,.0115,r],[.017,.0125],[.022,.0115],[.022,.0085,o],[.03,.0092],[.034,.0078],[.038,.0088],[.042,.0074],[.046,.0084],[.05,.007],[.064,.0052]],{k:5}),n.turned(x,"y",[[-.004,.005,o],[.066,.0034],[.066,.0066,r],[.071,.0076],[.0755,.0066],[.0755,.0062,u],[.079,.0112],[.0865,.0142],[.094,.0128],[.0995,.007],[.101,0]],{k:5});let y=[];for(let M of[1,-1]){n.mirror(M);let b={at:[0,.146,-.025],k:7,caps:[!1,!1]};n.turned(v,"x",[[.226,.112,c],[.258,.1085],[.258,.107,o],[.264,.1055],[.2665,.1015],[.2665,.1,c],[.269,.0995],[.269,.0985,t],[.2775,.098],[.2825,.0945],[.2825,.094,r],[.2868,.0918],[.2882,.088],[.2866,.0842],[.283,.0825]],b),n.turned(v,"x",[[.2832,.083,o],[.2848,.065]],{...b,k:9,flute:.42}),n.turned(v,"x",[[.2845,.0655,r],[.288,.0635],[.2888,.06],[.2872,.0565],[.284,.0555],[.2836,.055,c],[.2752,.049],[.2735,.035],[.2735,.0345,r],[.285,.033],[.2885,.029],[.288,.024],[.2855,.0222],[.2855,.0218,u],[.2915,.0195],[.2952,.013],[.2965,0]],{...b,k:8});let w=n.joint("Shoulder",p,.229,.222,0),T=n.joint("Elbow",w,0,-.221,0),S=n.joint("Gripper",T,0,-.202,0),E=n.joint("Fingers",S,-.004,-.07,0);m(p,"x",.168,.216,[.06,.056],2,{at:[0,.222,0],blend:[w,.176,.212]}),n.pod(w,t,"x",[[-.036,.15,.15,.068],[.01,.17,.16,.072],[.078,.146,.136,.062]],{edge:[.014,.046],k:6,steps:2,turns:4,at:[0,.006,0],pool:.6}),n.frame(w,"x",.16,.154,.07,[[-.03,-.004,r],[-.028,.0045],[-.022,.0065],[-.016,.0055],[-.014,0]],{at:[0,.006,0],k:6}),n.turned(w,"x",[[.07,.046,c],[.0785,.0455],[.0785,.0445,r],[.0835,.0425],[.085,.039],[.083,.0355],[.08,.0345],[.08,.034,t],[.0815,.018],[.0815,.0175,r],[.0865,.016],[.0885,.0115],[.0885,0]],{k:6,at:[0,.006,0],caps:[!1,!1]}),n.block(w,c,[.0887,.006,0,0,_n/2,.5],.017,.0032,.0012),m(w,"y",-.156,-.06,[.04,.047],4),n.turned(w,"y",[[-.19,.04,o],[-.176,.0465],[-.176,.048,r],[-.171,.05],[-.164,.05],[-.159,.0475],[-.159,.044,t],[-.146,.0425]],{k:5}),n.turned(T,"x",[[-.05,.03,c],[-.05,.04,r],[-.046,.0435],[-.041,.0435],[-.041,.042,o],[.041,.042],[.041,.0435,r],[.046,.0435],[.05,.04],[.05,.031],[.047,.03,c],[.047,.013],[.047,.0125,r],[.052,.011],[.0525,0]],{k:6,caps:[!0,!1]}),n.pod(T,e,"y",[[-.187,.114,.124,.046],[-.14,.122,.134,.05],[-.08,.106,.118,.046],[-.03,.078,.088,.036]],{edge:[.012,.018],k:6,steps:3}),n.pod(T,t,"x",[[.046,.044,.088,.02],[.0655,.038,.08,.017]],{edge:[.002,.008],k:5,steps:1,at:[0,-.122,0]}),n.block(T,r,[.0662,-.122,0,0,_n/2,0],.0055,.056,.003,.0012),n.turned(T,"y",[[-.206,.04,a],[-.199,.0475],[-.199,.05,r],[-.196,.052],[-.19,.052],[-.186,.049]],{k:5}),n.pod(S,o,"y",[[-.074,.046,.092,.02],[-.03,.056,.096,.024],[.004,.058,.07,.026]],{edge:[.008,.012],k:4,steps:2,turns:2}),n.pod(S,t,"x",[[.016,.086,.058,.018],[.036,.078,.05,.016]],{edge:[.002,.01],k:5,steps:1,at:[0,-.038,0]});for(let C=-1;C<=1;C++){let D=C?0:.004;n.pod(E,e,"y",[[-.036-D,.024,.0255,.0105],[.004,.026,.0275,.0115]],{edge:[.004,.006],k:3,turns:1,steps:1,at:[0,0,C*.03]}),n.pod(E,a,"y",[[-.038,.021,.0235,.0095],[.006,.021,.0235,.0095]],{edge:[.01,.004],k:3,turns:2,steps:1,at:[-5e-4,-.034-D,C*.03,0,0,-.62]})}n.pod(S,e,"y",[[-.034,.023,.025,.01],[.01,.027,.029,.012]],{edge:[.005,.008],k:4,turns:2,steps:1,at:[-.018,-.03,.049,-.55,0,-.25]}),n.pod(S,a,"y",[[-.03,.02,.022,.009],[.004,.02,.022,.009]],{edge:[.009,.004],k:3,turns:2,steps:1,at:[-.027,-.055,.066,-.12,0,-.5]});let A=n.joint("Hip",d,.099,0,0),R=n.joint("Knee",A,0,-vf,0),P=n.joint("Ankle",R,0,-vf,0);m(A,"y",-.108,-.018,[.058,.066],3),n.pod(A,e,"y",[[-.226,.116,.126,.048],[-.15,.142,.156,.058],[-.07,.126,.14,.055]],{edge:[.014,.032],k:6,steps:2}),n.turned(A,"y",[[-.246,.05,a],[-.231,.0555],[-.231,.058,r],[-.227,.0605],[-.221,.0605],[-.217,.057]],{k:5}),n.turned(R,"x",[[-.062,.036,c],[-.062,.046,o],[-.056,.05],[.056,.05],[.062,.046],[.062,.0455,r],[.0675,.0435],[.0692,.0395],[.0675,.0355],[.064,.0345],[.064,.034,c],[.0625,.017],[.0625,.0165,r],[.069,.0145],[.07,0]],{k:6,caps:[!0,!1]}),n.pod(R,t,"z",[[.018,.112,.112,.04],[.08,.1,.098,.036]],{edge:[.004,.03],k:6,steps:1,at:[0,-.006,0,.1],pool:.6}),n.pod(R,e,"y",[[-.232,.106,.11,.044],[-.17,.138,.144,.055,0,-.005],[-.1,.136,.144,.055,0,-.007],[-.056,.108,.114,.045]],{edge:[.014,.022],k:6,steps:3}),n.pod(R,t,"z",[[.04,.05,.112,.02],[.0735,.042,.102,.016]],{edge:[.002,.009],k:5,steps:1,at:[0,-.146,0]}),n.block(R,r,[0,-.146,.0742],.0065,.078,.003,.0012),n.turned(R,"y",[[-.246,.044,c],[-.238,.0505],[-.238,.0525,r],[-.234,.055],[-.228,.055],[-.224,.052]],{k:5}),m(R,"y",-vf+.012,-.24,[.05,.046],2,{blend:[P,-.243,-.262]}),n.sweep(P,"y",[[-.09,.128,.196,.05,c,0,.03],[-.087,.15,.23,.06,,0,.034],[-.079,.166,.258,.066,,0,.036],[-.06,.17,.264,.068,,0,.037],[-.057,.166,.26,.066,,0,.037]],{k:7,caps:[!0,!1]}),n.frame(P,"y",.164,.256,.066,[[-.06,0,r],[-.0585,.0052],[-.0535,.0062],[-.049,.0048],[-.0475,-.002]],{at:[0,0,.037]}),n.pod(P,t,"y",[[-.056,.16,.25,.064,0,.036],[-.036,.16,.244,.066,0,.034],[-.004,.142,.186,.064,0,.012],[.03,.112,.124,.054,0,-.002]],{edge:[.004,.016],k:6,steps:4,pool:.62}),n.turned(P,"y",[[.016,.058,c],[.026,.058],[.026,.06,r],[.0305,.06],[.0335,.056],[.032,.05]],{k:6,caps:[!1,!1]}),n.pod(P,r,"z",[[.128,.062,.012,.005],[.1625,.05,.01,.004]],{edge:[.002,.004],k:3,turns:2,steps:1,at:[0,-.034,0]}),y.push({s:M,arm:w,elbow:T,hand:S,fingers:E,thigh:A,knee:R,foot:P})}return n.mirror(1),{pelvis:d,torso:p,head:v,aerial:_,whip:x,sides:y}}var mf=n=>.004*Math.sin(n*127.1),Zp=1.08;function kw(n,e={}){let t=Math.abs(n),i=Math.sign(n),r=1-Ln(t,2.2,2.9),s=Math.max(0,t-.42);return e.trunk=i*r*Math.min(.38,.34*s),e.hips=i*r*Math.min(.18,.15*s),e.look=i*r*Math.min(t,Zp+Math.abs(e.trunk+e.hips)/Math.max(r,1e-6)),e}function Yg(n){let e=new pt;e.name="Vega",n.add(e);let t={limb:{value:new Fe(.34,.62,1.05)},house:{value:1},lamp:{value:1}},i=Jp(e),{pelvis:r,torso:s,head:o,aerial:a,whip:c,sides:l}=Bw(i);i.finish(Kp(t),new H(0,.74,0),1.02);let h=new Ye(1,1,0,0),u=new Ye(1,1,1,1),d=new H(0,0,1),p=new ze(Lw(),Pw({...t,lids:{value:h},mouth:{value:u},gaze:{value:d}}));p.name="Visor",o.add(p);let v=[new Ye,new Ye],g=new ze(new rt(1.3,1.3).rotateX(-_n/2),Dw({value:v}));g.position.y=.003,e.add(g);let m=Fw(),f=new H,_=new H,x=new Pt,y=new Pt,M={look:0,trunk:0,hips:0},b=new Yt(0,0,0,"YXZ");for(let{thigh:O}of l)O.rotation.order="ZXY";o.rotation.order="YXZ";let w={pitch:-.5,roll:0,dp:0,dr:0,bend:0,db:0},T=0,S=0,E=0,A=0,R=0,P=0,C=0,D=.2,U=0,k=0,F=.613,W=0,N=0,z=1;function te(O,ne,$,K){let ue=Math.max(1,Math.ceil(O/.016)),ge=O/ue;for(let ve=0;ve<ue;ve++)w.dp+=ge*(340*(ne-w.pitch)-8.5*w.dp+K),w.dr+=ge*(340*($-w.roll)-8.5*w.dr),w.db+=ge*(900*(ne-w.pitch)*.5-900*w.bend-9*w.db),w.pitch+=ge*w.dp,w.roll+=ge*w.dr,w.bend+=ge*w.db}function Y(O,ne,$,K,ue,ge){let ve=jn(ne,0,.1),Re=e.position,Le=e.rotation.y,{feet:B,cycle:j,duty:q,turn:Q,surge:Z,drift:ie}=m.update(Re.x,Re.z,Le,ve);E=wn(E,jn($,0,4.6),9,ve);let re=Ln(E,.05,1.2),se=Ln(E,1.9,4.2),le=1-re;T=wn(T,K?1:0,10,ve),A=wn(A,jn(ue?.alert??0,0,1),3,ve);let _e=ue?.homing??0,L=_e>0&&_e<15.5;R=wn(R,_e>.6?L?1:.72:0,2.6,ve),P=wn(P,L&&!(_e>6.2&&_e<7.6)?1:0,3.2,ve);let I=ue?.dawn??.5;t.limb.value.setRGB($t(.1,.34,Math.min(1,2*I))+1.1*Math.max(0,I-.5),$t(.24,.62,Math.min(1,2*I))+.2*Math.max(0,I-.5),$t(.62,1.05,Math.min(1,2*I))-.7*Math.max(0,I-.5)),t.house.value=1-.55*A;let X=.5+.3*Math.sin(24*O)+.2*Math.sin(33*O+.7),ee=T*jn(X*(.72+.28*Math.sin(5.1*O)),0,1);S=wn(S,ee,6,ve);let oe=Math.sin(1.75*O),J=Math.sin(.43*O+.6*Math.sin(.21*O)),de=ge?.x??Re.x+Math.sin(Le),ce=ge?.y??1.4,be=ge?.z??Re.z+Math.cos(Le),ye=A*Ln(Math.sin(.9*O-.4),.25,.7);de=$t(de,0,ye),ce=$t(ce,3.2,ye),be=$t(be,-3.7,ye),de=$t(de,.5*Math.sin(.7*O),P),ce=$t(ce,2.75+.2*Math.sin(.5*O),P),be=$t(be,-1.6,P);let he=Rs(Math.atan2(de-Re.x,be-Re.z)-Le);kw(he,M);let Ce=M.look,Ne=jn(Math.atan2(ce-1.19,Math.max(.4,Math.hypot(de-Re.x,be-Re.z))),-.45,.75),Be=P>.3?4:7;C=wn(C,Ce+.035*le*J,Be,ve),D=wn(D,Ne,Be,ve),U=wn(U,M.trunk,4,ve),k=wn(k,M.hips,3,ve);let De=2*_n*(j-q/2),Me=Math.cos(De),G=Math.cos(2*_n*j),ae=jn(Z*.032,-.17,.17),fe=jn(-Q*E*.028-ie*.012,-.16,.16),Ee=le*(1-.6*R);r.position.x=.021*Me*re*(1-.5*se)+.013*J*Ee,r.position.z=-.35*ae*.12;let Se=R*le*(L?1:.3)*Math.max(0,Math.sin(6.6*O))**2,xe=.613+.0025*oe+.008*Math.cos(2*De)*re*(1-2.6*se)-.014*re-.042*se-.055*Math.abs(ae)-.012*A*le-.004*Math.abs(J)*Ee+.01*Se;r.rotation.set(.05*re+.07*se+.35*ae,-.085*G*re+k,.04*Me*re+.5*fe+.018*J*Ee),F=wn(F,xe,22,ve);let Ie=F;for(let{s:hn}of l){let Vt=B[hn>0?0:1],ui=Vt.pitch,Ci=ui>0?Uw:Nw,Ii=Ci-Ci*Math.cos(ui)-qg*Math.sin(ui),Yi=Vt.x-Re.x,Mr=Vt.z-Re.z,jr=Math.cos(Le),Pi=Math.sin(Le),fi=Rs(Vt.yaw-Le),Ka=v[hn>0?0:1];if(Ka.set(jr*Yi-Pi*Mr,Pi*Yi+jr*Mr,fi,Vt.lift),Vt.ankleX=Ka.x+Math.sin(fi)*Ii,Vt.ankleZ=Ka.y+Math.cos(fi)*Ii,Vt.ankleY=qg*Math.cos(ui)-Ci*Math.sin(ui)+Vt.lift,Vt.swing>=0)continue;let Cl=Vt.ankleX-r.position.x-hn*.099,V=Vt.ankleZ-r.position.z;Ie=Math.min(Ie,Vt.ankleY+Math.sqrt(Math.max(.04,.304-Cl*Cl-V*V)))}r.position.y=Ie,x.copy(r.quaternion).invert();for(let{s:hn,thigh:Vt,knee:ui,foot:Ci}of l){let Ii=B[hn>0?0:1];f.set(hn*.099,0,0).applyQuaternion(r.quaternion).add(r.position),_.set(Ii.ankleX,Ii.ankleY,Ii.ankleZ).sub(f).applyQuaternion(x);let Yi=Math.acos(Math.min(.9995,_.length()/(2*vf)));Vt.rotation.set(-Math.atan2(_.z,Math.hypot(_.x,_.y))-Yi,0,Math.atan2(_.x,-_.y)),ui.rotation.x=2*Yi,y.copy(r.quaternion).multiply(Vt.quaternion).multiply(ui.quaternion).invert(),Ci.quaternion.setFromEuler(b.set(-Ii.pitch,v[hn>0?0:1].z,0)).premultiply(y)}s.position.y=.085+.0022*oe,s.rotation.set(.05*re+.1*se+.65*ae+.01*oe*le+.05*A*le-.06*P,.17*G*re+U,-.055*Me*re+.5*fe-.022*J*Ee);let Ve=r.rotation.y+s.rotation.y,st=T*(.04*Math.sin(O*5.3)+.022*Math.sin(O*8.7));b.set(-D+st+.012*oe+.05*A*le,jn(C+.03*T*Math.sin(1.9*O),Ve-Zp,Ve+Zp),.035*le*Math.sin(.61*O)+.055*T*Math.sin(2.7*O)+.1*P*Math.sin(.8*O)),y.copy(r.quaternion).multiply(s.quaternion).invert(),o.quaternion.setFromEuler(b).premultiply(y);let qe=re*Math.cos(2*De);te(ve,-.42-.3*re-.25*se-.38*A+.26*R+.34*S,-.1+.1*A+.05*T*Math.sin(O*5),-26*Z*.4+34*qe+60*ee-24*(o.rotation.x-N)/Math.max(ve,.008)),a.rotation.x=jn(w.pitch,-1.35,.25),a.rotation.z=jn(w.roll-.8*(o.rotation.y-W),-.4,.3),c.rotation.x=jn(w.bend*1.6,-.5,.5),W=o.rotation.y,N=o.rotation.x;for(let{s:hn,arm:Vt,elbow:ui,hand:Ci,fingers:Ii}of l){let Yi=hn*G*re*(.38+.3*se),Mr=Math.sin(O*3.1+hn*.8),jr=Math.sin(O*4.7+hn*1.7),Pi=T*le*(hn>0?1:.42)*(1-.5*A),fi=R*le;Vt.rotation.set(.1+Yi-.5*ae-Pi*(.34+.12*Mr)+.015*oe-.3*A*le-fi*(.62+.1*Mr)+.12*se,-hn*(.22*A*le+.2*fi),hn*(.105+.03*re+.1*Pi+.01*oe-.02*A+.3*fi)+.4*fe),ui.rotation.x=-.3-.22*re-.75*se-.16*Math.abs(Yi)-Pi*(.82+.24*jr)-1.02*A*le-fi*(1.15+.16*jr),Ci.rotation.set(Pi*(.22*jr-.15)+.25*fi,hn*(Pi*(.55+.2*Mr)+.5*fi),-hn*(.06+.16*Pi-.3*A*le)),Ii.rotation.z=-hn*(.16+.3*re+.34*se+.42*A*le-.3*Pi*(.6+.4*Mr)-.42*fi)}let Mt=Math.floor(O/1.37),Et=Ln(O/1.37-Mt,0,.05),hi=(1-.6*T)*(1-.6*A);d.x=jn((he*(1-Ln(Math.abs(he),2.2,2.9))-C)*.035,-.016,.016)+hi*$t(mf(Mt-1),mf(Mt),Et),d.y=jn((Ne-D)*.03,-.01,.012)+.4*hi*$t(mf(Mt+40),mf(Mt+41),Et)+.003*P;let qi=Math.min(Math.abs(O%4.91-3.71),Math.abs(O%10.1-2.33),Math.abs(O%10.1-2.61));z=wn(z,Math.abs(Ce-C)>.5?.25:1,16,ve);let Jr=Math.min(z,Ln(qi,.012,.095))*(1-.1*A+.06*S);h.set(Jr,Jr,A,R*(1-.6*P*(.5+.5*Math.sin(.9*O)))),d.z=$t($t(1,-.35,A),1.75,R);let Us=1+.2*R;u.set(Us+4.2*ee,Us+3.4*ee*(.75+.25*Math.sin(O*23)),Us+2.2*ee*(.7+.3*Math.sin(O*19+1)),Us+.9*ee),t.lamp.value=.85+.75*S+.25*R}return Y(0,0,0,!1),{root:e,animate:Y}}var{clamp:vl,damp:Ow,lerp:$g,smoothstep:La}=ht,Cs=6.12,Da=.13,yf=7.96,bf=9,gl=3.21,Hw=2.66,qr=Pn(1779512,.33,.82),mr=Pn(3228507,.28,.8),jp=Pn(329742,.5,.3),_f=Pn(16734740,.4,0,0,1.7),Zg=Pn(16753978,.35,0,0,1.5),Mf=1.5,Qp=(n,e,t)=>vl((n-e)/(t-e),0,1);function zw(n,e={}){let t=vl(n,0,Mf),i=Qp(t,.08,.8)**1.9,r=Qp(t,.8,1.02);return e.clamp=La(t,0,.16),e.rail=$g(Cs-.1,Da,i)+.055*Math.sin(Math.PI*r)*(1-r),e.slack=.035*Math.sin(Math.PI*Math.min(1,r*1.6))*(1-r),e.bolts=Qp(t,.8,.92)**2,e.power=La(t,.74,1.24),e.lids=La(t,.92,1.3),e.iris=La(t,.98,1.36),e.gaze=La(t,1.16,Mf),e.notice=La(t,.86,1.16),e}function Vw(n){let e=(Cs-Da)/bf;return new xt({transparent:!0,depthWrite:!1,side:En,forceSinglePass:!0,uniforms:n,defines:{ROWS:bf.toFixed(1),CLOTH:e.toFixed(5),TOP:Cs.toFixed(3)},vertexShader:`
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
      }`})}function Gw(){let n=[],e=[],t=4*Math.ceil(yf)+2;for(let r=0;r<=bf;r++)for(let s=0;s<t;s++){let o=(s-(r%2?.5:0))/2-Math.ceil(yf);n.push(vl(o,-yf,yf),r,(s*7+r*3)%5/2-1)}for(let r=0;r<bf;r++)for(let s=1;s<t;s++){let o=r*t+s,a=o-1,c=o+t,l=c-1;r%2?e.push(a,l,o,o,l,c):e.push(a,l,c,a,c,o)}let i=new Ze;return i.setIndex(e),i.setAttribute("position",new Pe(n,3)),i.boundingSphere=new nn(new H(0,3.1,0),8.6),i}function Ww(n){return new xt({uniforms:n,vertexShader:`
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
      ${xf}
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
      }`})}function Xw(){let n=document.createElement("canvas");n.width=768,n.height=320;let e=n.getContext("2d");if(!e)throw new Error("Could not draw lockdown notice");e.fillStyle="#060a12",e.fillRect(0,0,768,320),e.fillStyle="#ff9a3c",e.fillRect(0,0,768,8),e.fillRect(0,312,768,8),e.fillRect(36,158,696,4),e.lineWidth=11,e.lineJoin="round",e.strokeStyle=e.fillStyle,e.beginPath(),e.moveTo(104,36),e.lineTo(160,132),e.lineTo(48,132),e.closePath(),e.stroke(),e.fillRect(98,68,12,31),e.fillRect(98,106,12,12),e.textBaseline="middle",e.textAlign="center",e.font="bold 112px Arial, sans-serif",e.fillText("VESPER",464,88,520),e.fillStyle="#fff0d8",e.fillText("LAB SEALED",384,240,690);let t=new ki(n);return t.colorSpace=en,t.anisotropy=4,new Cn({map:t,toneMapped:!1})}function qw(n,e,t,i,r,s){let o=new Float64Array(8*i);for(let a=0;a<4*i;a++){let c=a/(2*i)*Math.PI-Math.PI/2,l=a<2*i?1:-1,h=l*Math.sin(l>0?c:c-Math.PI);o[2*a]=r+l*n/2*(1-h*h),o[2*a+1]=s+e/2*h}return o}var Kg=.252,ml=.515;function Yw(n){let{gold:e}=$p,t=n.joint("Lintel",null,0,Cs,0),i=n.joint("Rail",null,0,Da,0),r=n.joint("Bolts",i,0,0,0),s=n.joint("Vesper",null,0,gl,0),o=[0,1,2].map(h=>n.joint("Lid "+h,s,0,0,0));function a(h,u){let d=[[.052,-.105],[.074,-.03],[.05,.018],[.05,.04],[.034,.078],[-.04,.078],[-.06,.03],[-.06,-.105]],p=(v,g,m,f)=>{let _=new Float64Array(16);return d.forEach(([x,y],M)=>{_[2*(7-M)]=x*v,_[2*(7-M)+1]=u*y*g}),_};for(let v=-8;v<8;v++){let g=v*.995+.012,m=g+.971;n.sweep(h,"x",[[g,.94,.94,0,qr],[g+.012,1,1,0],[m-.012,1,1,0],[m,.94,.94,0]],{k:2,shape:p,caps:[!0,!0]})}n.block(h,jp,[0,-.012*u,-.004],15.94,.15,.088)}a(i,1),a(t,-1),n.block(i,_f,[0,.029,.0515],15.9,.01,.006),n.block(t,_f,[0,-.029,.0515],15.9,.01,.006);for(let h=-31;h<=31;h++){if(h%4===0)continue;let u=h*.249;n.gem(i,mr,u,-.036,.058,[[-.04,-.046],[.04,-.046],[.026,.034],[-.026,.034]],.085),n.gem(i,Zg,u,-.052,.118,[[-.0085,-.01],[.0085,-.01],[0,.012]],.012)}for(let h=-8;h<=8;h++){let u=vl(h*.995,-7.9,7.9);n.block(i,mr,[u,-.012,-.005],.085,.215,.128,.012),n.block(i,e,[u,.054,.0605],.04,.01,.006,.002),n.block(t,mr,[u,.012,-.005],.085,.215,.128,.012),h%2!==0&&n.turned(r,"y",[[.02,.017,mr],[.15,.017],[.15,.0235,e],[.158,.0265],[.176,.0265],[.186,.019]],{k:4,at:[u,0,-.005],caps:[!1,!0]})}for(let h of[-6,-3.98,-1.99,1.99,3.98,6]){n.sweep(t,"y",[[Da-Cs+.08,.03,.03,.006,qr],[-.1,.03,.03,.006]],{k:2,at:[h,0,-.135],blend:[i,-.1,Da-Cs+.08]});for(let[u,d]of[[t,-1],[i,1]])n.block(u,mr,[h,.085*d,-.105],.07,.06,.1,.01)}((h,u,d,p,v)=>n.sweep(h,"y",[[u,.016,.03,.006,qr],[p,v,.034,.006]].sort((g,m)=>g[0]-m[0]).map((g,m)=>[...g.slice(0,4),m?void 0:qr]),{k:2,at:[0,0,-.02],blend:[d,u,p]}))(s,.8,t,Cs-gl-.05,.016);let l=[[-.105,.16,.44,0,jp],[-.1,.44,1.08,0,mr],[-.06,.64,1.4,0],[-.052,.66,1.44,0,qr],[-.01,.8,1.64,0],[.036,.83,1.69,0],[.058,.81,1.655,0],[.058,.806,1.65,0,e],[.066,.794,1.628,0],[.066,.776,1.6,0],[.06,.77,1.588,0],[.06,.768,1.585,0,qr],[.078,.7,1.44,0],[.078,.69,1.42,0,mr],[.07,.678,1.395,0],[.056,.674,1.386,0,_f],[.056,.66,1.358,0],[.056,.659,1.356,0,qr],[.084,.64,1.316,0],[.084,.632,1.3,0],[.05,.57,1.18,0],[.05,.566,1.172,0,mr],[.057,.558,1.156,0],[.056,.546,1.13,0],[.04,.528,1.09,0,jp],[-.02,.52,1.075,0]];n.sweep(s,"z",l,{k:9,shape:qw,caps:[!0,!1]});for(let h of[-1,1])for(let[u,d]of[[.4,.34],[0,0],[-.4,-.34]]){let p=h*.415*(1-(u/.845)**2);n.block(s,mr,[p,u,-.002,0,0,h*-d],.05,.115,.12,.012),n.block(s,Zg,[p+h*.001,u,.0595,0,0,h*-d],.009,.05,.004,.001)}for(let h of[-1,1])for(let u=0;u<3;u++){let d=o[u],p=o[u+1]??s;n.sheet(4,17,u?mr:qr,(v,g)=>{let m=h>0?v:3-v,f=2*g-1,_=h*Kg*(1-f*f),x=-.55*f,y=.022-.03*f*f,M=u?qr:_f;return[{p:[_,f*ml,y-.014],normal:[-h,x,.25],bone:d,coat:M,tone:u?1.5:1},{p:[_+h*.001,f*ml,y],normal:[-h*.4,x,1],bone:d,coat:M,tone:u?1.5:1},{p:[_+h*.012,f*ml,y+.001],normal:[h*.35,x,1],bone:d,tone:1.15},{p:[_+h*.016*(u===2?2:1),f*ml,y-.016],normal:[h*.6,x,1],bone:p,tone:.4}][m]})}return{lintel:t,rail:i,bolts:r,eye:s,lids:o}}function Zw(){let n=[],e=[],t=[];for(let o=0;o<19;o++)for(let a=0;a<9;a++){let c=2*o/18-1,l=2*a/8-1,h=(Kg+.012)*(1-c*c);if(n.push(l*h,c*(ml+.01),-.018+.022*(1-l*l)*(1-c*c)),e.push(.35*l,.3*c,1),a&&o){let u=o*9+a;t.push(u-9-1,u-9,u,u-9-1,u,u-1)}}let s=new Ze;return s.setIndex(t),s.setAttribute("position",new Pe(n,3)),s.setAttribute("normal",new Pe(e,3)),s}function Jg(n){let e=new pt;e.name="Vesper lockdown",e.position.z=-3.7,n.add(e);let t=A=>({value:A}),i={limb:t(new Fe(.1,.24,.62)),house:t(.5),lamp:t(1),relief:null},r=t(0),s=t(0),o=t(Da),a=t(gl),c=Jp(e),{lintel:l,rail:h,bolts:u,eye:d,lids:p}=Yw(c);c.finish(Kp(i),new H(0,3.1,0),8.8);let v=[-4.17,4.17].map(A=>{let R=new rt(1.348,.571).translate(A,.405,.004),P=R.attributes.uv;return{plate:R,uv:P}}),g=new Ze;g.setIndex([0,2,1,2,3,1,4,6,5,6,7,5]),g.setAttribute("position",new Pe(v.flatMap(({plate:A})=>[...A.attributes.position.array]),3)),g.setAttribute("uv",new Pe(v.flatMap(({uv:A})=>[...A.array]),2)),v.forEach(({plate:A})=>A.dispose());let m=new ze(g,Xw());h.add(m);let f=Vw({rail:o,clock:s,eyeline:a,relief:r,slack:t(0),power:t(0),facing:t(1)}),_=new ze(Gw(),f);e.add(_);let x=new ze(Zw(),Ww({limb:i.limb,house:i.house,clock:s,relief:r,iris:t(0),attention:t(0)}));d.add(x);let y=0,M=gl,b={},w=[.012,.37,.71],T=[.93,.965,1];function S(A,R,P){if(y=R>=1?P?Mf:0:vl(y+(P?R:-1.35*R),0,Mf),e.visible=y>0,!!e.visible){r.value=Ow(r.value,P?0:1,R>=1?99:5,R),zw(y,b),h.position.y=o.value=b.rail,f.uniforms.slack.value=b.slack,f.uniforms.power.value=b.power,s.value=A,l.position.y=Cs+.12*(1-b.clamp),u.position.y=.16*(1-b.bolts),d.position.y=a.value=Math.max(M,b.rail+.6),d.position.z=.035;for(let C=0;C<p.length;C++)p[C].scale.x=$g(w[C],T[C],b.lids);x.material.uniforms.iris.value=b.iris,x.material.uniforms.attention.value=b.gaze,m.rotation.x=(1-b.notice)*Math.PI/2,m.visible=b.notice>0,i.lamp.value=(.25+.75*b.power)*(1-.35*r.value)}}function E(A){e.rotation.y=A?Math.PI:0,f.uniforms.facing.value=A?-1:1,M=A?Hw:gl}return S(0,1,!1),{update:S,faceLab:E}}var jg=2*Math.PI;function $w(){let e=new Uint8Array(1048576),t=117,i=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/2147483648-1;function r(c){let l=512/c,h=Float32Array.from({length:l*l},i);return(u,d)=>{let p=u/c,v=d/c,g=Math.floor(p),m=Math.floor(v),f=(g+1)%l,_=m*l,x=(m+1)%l*l,y=p-g,M=v-m,b=h[_+g]*(1-y)+h[_+f]*y,w=h[x+g]*(1-y)+h[x+f]*y;return b*(1-M)+w*M}}let s=r(64),o=r(8);for(let c=0;c<512;c++)for(let l=0;l<512;l++){let h=4*(512*c+l),u=s(l,c),d=o(l,c);e[h]=128+u*34+d*16+i()*7,e[h+1]=128+u*52+d*30+i()*18,e[h+3]=255}let a=new qt(e,512,512);return a.wrapS=a.wrapT=rn,a.repeat.set(4,5.5),a.generateMipmaps=!0,a.magFilter=Tt,a.minFilter=It,a.anisotropy=8,a.needsUpdate=!0,a}function Kw(n){let e=$w(),t=new Bt({color:1910324,metalness:.25,roughness:1,roughnessMap:e,bumpMap:e,bumpScale:.12});return t.onBeforeCompile=i=>{Object.assign(i.uniforms,n),i.vertexShader=i.vertexShader.replace("void main() {",`
      varying vec3 vPlace;
      void main() {`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vPlace = (modelMatrix * vec4(transformed, 1.)).xyz;`),i.fragmentShader=sf(i.fragmentShader.replace("void main() {",`
        uniform float service, siren, sheen;
        varying vec3 vPlace;
        ${rf}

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
        reflectedLight.directSpecular = lampGlare + glare / (1. + .8 * glare.r);`)},t}function Jw(n){let e=[],t=["main","gate","archive"];function i(s,o,{metal:a=.8,rough:c=.3,service:l=0,siren:h=0,guide:u="",bevel:d=!1}={}){let p=[],v=[],g=d?[-1,-.76,.76,1]:[-1,1];e.push({vertices:p,indices:v,depth:o,color:new Fe(s),finish:[a,c,l/8,h],guide:t.indexOf(u)});function m(x,y){for(let M=0;M<x.length;M++){let b=x[Math.max(0,M-1)],w=x[Math.min(M+1,x.length-1)],T=w.x-b.x,S=w.y-b.y,E=.5*y/Math.hypot(T,S),A=x[M];for(let R of g){let P=o*.001-(d&&Math.abs(R)===1?7e-4:0),C=p.length/3,D=C-g.length;p.push(A.x+R*E*S,P,A.y-R*E*T),M>0&&R!==-1&&v.push(D-1,C-1,C,D-1,C,D)}}}let f=(x,y,M,b,w)=>m([new Ae(x,y),new Ae(M,b)],w);function _(x,y,M,b){let w=new Jo(0,-1.6,x,y,M);m(w.getPoints(Math.ceil((M-y)*32)),b)}return{line:f,arc:_,ribbon:m}}function r(){e.sort((p,v)=>p.depth-v.depth);let s=[],o=[],a=[],c=[],l=[];for(let p of e){let v=s.length/3;for(let g of p.vertices)s.push(g);for(let g of p.indices)l.push(v+g);for(let g=0;g<p.vertices.length/3;g++)o.push(p.color.r,p.color.g,p.color.b),a.push(...p.finish),c.push(p.guide)}let h=new Ze;h.setIndex(l),h.setAttribute("position",new Pe(s,3)),h.setAttribute("color",new Pe(o,3)),h.setAttribute("finish",new Pe(a,4)),h.setAttribute("guide",new Pe(c,1)),h.computeVertexNormals();let u=new Bt({vertexColors:!0,metalness:1,roughness:1,polygonOffset:!0,polygonOffsetUnits:-4});u.onBeforeCompile=p=>{Object.assign(p.uniforms,n),p.vertexShader=p.vertexShader.replace("void main() {",`
        attribute vec4 finish;
        attribute float guide;
        uniform vec3 guides[3];
        varying vec4 vFinish;
        varying vec3 vPlace, vGuide;
        void main() {
          vFinish = finish;
          vGuide = guide < -.5 ? vec3(0.) : guides[int(guide + .5)];`).replace("#include <begin_vertex>",`#include <begin_vertex>
          vPlace = (modelMatrix * vec4(transformed, 1.)).xyz;`),p.fragmentShader=sf(p.fragmentShader.replace("void main() {",`
        uniform float service, siren, sheen;
        varying vec4 vFinish;
        varying vec3 vPlace, vGuide;
        ${rf}
        void main() {`).replace("#include <roughnessmap_fragment>","float roughnessFactor = vFinish.y;").replace("#include <metalnessmap_fragment>","float metalnessFactor = vFinish.x;").replace("#include <emissivemap_fragment>",`
          totalEmissiveRadiance += vGuide + diffuseColor.rgb * vFinish.z * 8. * service;
          totalEmissiveRadiance += vec3(1.9, .19, .045) * vFinish.w * siren;`),`
        vec3 glare = (reflectedLight.directSpecular - lampGlare) * (.12 + sheen);
        reflectedLight.directSpecular = lampGlare + glare / (1. + .7 * glare.r);`)};let d=new ze(h,u);return d.receiveShadow=!0,d}return{layer:i,finish:r}}function Qg(n){let e=new pt;e.name="Observatory deck",n.add(e);let t={service:{value:1},siren:{value:0},sheen:{value:.05},guides:{value:[new Fe,new Fe,new Fe]}},i=new ze(new rt(16,22).rotateX(-Math.PI/2),Kw(t));i.position.z=3,i.receiveShadow=!0,e.add(i);let r=Jw(t),s=r.layer(8013094,1,{rough:.34,bevel:!0}),o=r.layer(263948,2,{metal:.3,rough:.6}),a=r.layer(13667395,3,{metal:.92,rough:.27,bevel:!0}),c=r.layer(1845302,3,{rough:.42,bevel:!0}),l=r.layer(2364429,4,{rough:.42}),h=r.layer(16751925,5,{metal:0,rough:.5,service:2.6}),u=r.layer(1181189,5,{metal:0,rough:.7,siren:1}),d=r.layer(0,6,{guide:"main"}),p=Math.PI/2+.34,v=Math.PI/2+jg-.34;s.arc(1.84,p,v,.102),o.arc(1.84,p,v,.074),a.arc(1.84,p,v,.046),a.arc(2.01,p,v,.017);for(let x=1;x<16;x++){let y=Math.PI/2+x*jg/16,M=x===1||x===15?.04:.065;h.arc(1.84,y-M,y+M,.022);for(let b of[-.042,0,.042]){let w=y+b,T=b?1.965:1.906;a.line(T*Math.cos(w),-1.6+T*Math.sin(w),1.998*Math.cos(w),-1.6+1.998*Math.sin(w),b?.01:.017)}}for(let x of[-1,1]){let y=x*.31;s.line(y,.12,y,4.95,.164),o.line(y,.12,y,4.95,.14),a.line(y,.12,y,4.95,.102),l.line(y,.12,y,4.95,.052);for(let T=0;T<8;T++){let S=.14+T*.6;h.line(y,S,y,S+.56,.027),a.line(y+x*.061,S+.565,y+x*.061,S+.595,.008)}d.line(x*.145,.76,0,.63,.042),d.line(x*.42,1.66,x*.8,1.66,.046),o.line(x*.42,1.66,x*.8,1.66,.096);let M=r.layer(0,6,{guide:x<0?"gate":"archive"}),b=new ii;b.moveTo(x*.91,1.66),b.bezierCurveTo(x*2.18,1.66,x*2.64,1.32,x*2.64,.5),b.lineTo(x*2.64,-2.16),b.bezierCurveTo(x*2.64,-3.52,x*4,-3.4,x*4,-4.6);let w=b.getPoints(24);s.ribbon(w,.112),o.ribbon(w,.084),M.ribbon(w,.043);for(let T of[.33,-1.9])for(let S of[-1,1])M.line(x*2.64+S*.12,T,x*2.64,T-.115,.041);a.line(x*3.45,-4.63,x*4.55,-4.63,.034);for(let T of[-6,-3,0,3,9,12]){let S=x*6.95;s.line(S,T-.96,S,T+.96,.45),o.line(S,T-.93,S,T+.93,.39);for(let E=-11;E<=11;E++){let A=T+E*.08;c.line(S-.193,A,S+.193,A,.04)}}for(let T of[5.2,7.8,10.4,13]){let S=x*3.07;s.line(S,T-.81,S,T+.81,.21),o.line(S,T-.78,S,T+.78,.17),a.line(S,T-.68,S,T+.68,.09),l.line(S,T-.66,S,T+.66,.06),h.line(S,T-.64,S,T+.64,.031),a.line(S,T+.69,S,T+.75,.105)}a.line(x*2.77,4.32,x*2.77,13.95,.045);for(let T=0;T<18;T++){let S=4.5+T*.5;a.line(x*2.745,S,x*(T%4?2.65:2.4),S,.034)}for(let T of[4,8.35,12.6]){o.line(x*3.42,T,x*4.38,T,.24);for(let S=0;S<6;S++){let E=x*(3.49+S*.15);a.line(E,T-.095,E+x*.085,T+.095,.072)}h.line(x*3.45,T-.17,x*4.36,T-.17,.035)}}o.line(-7.7,-3.72,7.7,-3.72,.46),a.line(-7.7,-3.72,7.7,-3.72,.022);for(let x of[-1,1]){a.line(-7.7,-3.72+x*.238,7.7,-3.72+x*.238,.014);for(let y=-19;y<19;y++){let M=y*.4+.2;u.line(M-.08,-3.72+x*.06,M+.08,-3.72+x*.2,.13)}}e.add(r.finish());let g=new Fe(3359568).multiplyScalar(.55),m=new Fe(8908781).multiplyScalar(2);function f(x){["main","gate","archive"].forEach((y,M)=>t.guides.value[M].copy(y===x?m:g))}f(null);function _(x,{dawn:y,alert:M}){let b=Math.max(0,2*y-1);t.service.value=1-.86*M-.15*b,t.siren.value=M,t.sheen.value=.05+.75*b*b}return{setTarget:f,update:_}}function e2(n,e=.22){let t=n.slice(1).map(([s,o,a,c],l)=>{let[h,u,d,p]=n[l],v=s-h,g=o-u,m=Math.hypot(v,g),f=(p*d-c*a)/m;if(!(Math.abs(f)<1))throw new RangeError("Round parts "+l+" and "+(l+1)+" overlap");let _=Math.sqrt(1-f*f);return[(f*v+_*g)/m,(f*g-_*v)/m]}),i=([s,o,a,c],[l,h])=>[s+c*a*l,o+c*a*h],r=[i(n[0],t[0])];for(let s=1;s<n.length-1;s++){let[o,a,c,l]=n[s],[h,u]=[t[s-1],t[s]].map(([g,m])=>Math.atan2(l*m,l*g)),d=2*Math.PI,p=(l*(u-h)%d+d)%d;if(p>1.6*Math.PI)throw new RangeError("The line does not reach round part "+s);let v=Math.max(1,Math.ceil(p/e));for(let g=0;g<=v;g++){let m=h+l*p*g/v;r.push([o+c*Math.cos(m),a+c*Math.sin(m)])}}return r.push(i(n[n.length-1],t[t.length-1])),r}var Rt=Math.PI,{lerp:xl,smoothstep:Fa}=ht;function i2(n,e,t,i){let{foot:r,hull:s,inlet:o,mirrored:a,panel:c,rest:l,vent:h,within:u}=e;r(t-.3,.02,.86,.6),a(d=>u(Xr(d,t/2-.15,.33,.42),()=>c(.5,.4,{edge:"alloy"}))),u(Xr(1,t/2-.15,.2,.1),o),u(Ai(.33,.905,Math.atan(1/6)),()=>h(t-.44,.36,{title:i,top:.05,em:.046,y:-.005})),s([[.02,.615],[1,.615],[1.07,.68],[1.07,.7],[.93,.933],[.02,.933]],t),l(.4,.655,1.052)}var r2=Ai(.8165,1,hl),[gr,Ua]=[.43,1.74];function t2(n,e,t=26){let i=n>gr?Math.acos(gr/n):0,r=(a,c,l)=>ct(c,l,t).map(h=>[a+n*Math.cos(h),Ua+n*Math.sin(h)]),s=r(gr,0,Rt-i),o=r(-gr,i,Rt);return[[-gr-n,e],[gr+n,e],...s,...i?o.slice(1):o]}function jw(n,e,t){let i=Ca(n,e,t),{group:r,hull:s,key:o,latch:a,mark:c,mirrored:l,panel:h,selector:u,within:d}=i,p;n.bake=(y,M)=>[(.45+.55*Fa(y.y,.1,.9))*(.72+.28*Fa(M.y,-1,.1)),Fa(y.y,.35,.7)],i2(n,i,2.1,"FLIGHT RECORDER"),d(r2,()=>{let y=h(1.9,.226);p=o(0,.016,y),r(.56,.108,"TAPE",{x:-.55,y:.008,z:y}),u(["03:08","03:14","03:16"],{x:-.55,y:.004,z:y}),r(.56,.108,"SEAL",{x:.55,y:.008,z:y}),n.slab("ceramic",ut(.53,.046,.003,1),.0012,{bevel:0,at:[.55,-.012,y]}),c("seal",.034,.55,-.012,y+.0012)}),s([[.02,.935],[.8,.935],[.8,.985],[.02,.985]],1.8),i.band(1.74,.96,.8);let v=t2(.442,.987),g=t2(.366,1.07),m=.57,f=.745;n.loft("orange",v,[[0,.06],[0,f-.006],[-.006,f]]),n.sheet("orange",v,f,{offset:-.006,holes:[g]}),n.loft("graphite",g,[[0,f],[0,m]],{shade:.6}),n.sheet("graphite",g,m,{shade:.8}),c("skin",.044,0,1.028,f,{slot:"ink"}),l(y=>{a(y*.7,1.036,f,Rt/2);for(let M of[1.2,1.45])c("screw",.0085,y*.834,M,f);d(Xr(y,.872,1.36,.36),()=>{n.sheet("shadow",ut(.34,.1,.018),8e-4),n.loft("trim",ut(.34,.1,.018),[[0,8e-4],[0,.004],[-.004,.004]]),l(M=>n.block("alloy",M*.12,0,.012,.02,.03,.024,0)),n.slab("ceramic",ut(.28,.026,.006,2),.016,{at:[0,0,.014]})})});let _=[[-gr,Ua,.245],[gr,Ua,.17]],x=[[..._[0],1],[-.69,1.17,.034,1],[-.42,1.158,.03,-1],[-.2,1.115,.08,-1],[0,1.112,.085,-1],[.2,1.111,.08,-1],[.4,1.178,.018,1],[.69,1.17,.034,1],[..._[1],1]];n.beam(e2(x),[[.0025,.625,"tape"],[.0025,.69,"tape"],[-.0025,.69,"tape"],[-.0025,.625,"tape"],[.0025,.625]]);for(let[y,[M,b,w]]of _.entries()){let T=(S,E,A,R=48,P)=>n.lathe(E,A,R,{at:[M,b,S],axis:[0,0,1],...P});n.axle=y+1,T(.606,"alloy",[[.332,0],[.332,.006],[0,.006]],56,{shade:.6}),T(.612,"tape",[[w,0],[w,.074],[.07,.074]]),T(.697,"alloy",[[.334,0],[.334,.005],[.331,.007],[.304,.007],[.302,0]],56),T(.697,"alloy",[[.086,0],[.086,.006],[.084,.007],[.04,.007]],32);for(let S=0;S<3;S++){let E=[0,0,S*2*Rt/3+.4+y],A=E[2];n.slab("alloy",[[.08,-.024],[.31,-.036],[.31,.036],[.08,.024]],.007,{bevel:.0015,at:[M,b,.697],spin:E}),n.lathe("shadow",[[.0055,0],[0,0]],8,{at:[M+.064*Math.cos(A),b+.064*Math.sin(A),.7045],axis:[0,0,1]})}T(.7,"trim",[[.04,0],[.04,.016],[.037,.019],[.027,.019]],28),T(.7,"graphite",[[.027,.012],[0,.012]],20);for(let S=0;S<3;S++)n.slab("alloy",ut(.022,.007,.002,1,.014),.016,{bevel:.001,at:[M,b,.7],spin:[0,0,S*2*Rt/3+y]});n.axle=0}for(let[y,[M,b,w]]of[[3,x[1]],[4,x[2]],[6,x[7]],[5,[.4,1.1175,.0405]]]){let T=(S,E,A=24)=>n.lathe(S,E,A,{at:[M,b,m],axis:[0,0,1]});T("graphite",[[w+.012,0],[w+.012,.04],[w+.008,.044],[w-.002,.044]]),n.axle=y,T(y===5?"hose":"alloy",[[w-.0015,.044],[w-.0015,.13]]),T("alloy",[[w+.008,.126],[w+.008,.132],[w+.006,.134],[w*.5,.134]]),T("shadow",[[w*.5,.131],[0,.131]],14);for(let S=0;S<3;S++)n.lathe("shadow",[[w*.14,0],[0,0]],8,{at:[M+w*.76*Math.cos(S*2.0944),b+w*.76*Math.sin(S*2.0944),m+.1345],axis:[0,0,1]});n.axle=0}n.rod("alloy",[.4,1.178,m],[.4,1.178,.705],.0165,14);for(let[y,M,b]of x.slice(3,6)){let w=ct(Rt/2+.62,Rt/2-.62,8).map(T=>[y+(b-.0025)*Math.cos(T),M+(b-.0025)*Math.sin(T)]);n.slab("alloy",[...w,[y+.048,1.1],[y-.048,1.1]],.108,{bevel:.003,at:[0,0,.594]}),n.sheet("shadow",ut(.004,.026,.001,1,y,M+b-.019),.7028)}return n.slab("graphite",ut(.62,.032,.006,2,0,1.092),.124,{edge:"trim",at:[0,0,m]}),n.loft("trim",g,[[.004,f+6e-4],[-.0045,f+6e-4]]),l(y=>i.hinge(y*.832,Ua-.02,f,.09)),l(y=>n.slab("ceramic",ut(.05,.1,.002,1),.0014,{bevel:0,at:[y*.42,1.083,f+8e-4]})),e.add("glass",new _i(new Lt(g.map(([y,M])=>new Ae(y,M)))),{at:[0,0,f+4e-4],lamp:.05}),n.bake=null,p}function Qw(n,e,t=.0085){let i=2*Rt/n;return ct(0,n,n).slice(0,-1).flatMap(r=>[[-.34,-t],[-.15,t*.8],[.15,t*.8],[.34,-t]].map(([s,o])=>[(e+o)*Math.cos((r+s)*i),(e+o)*Math.sin((r+s)*i)]))}var Kt=1.57,Is=.77,xo=[{r:.235,z:.7,size:.028,speed:.65,phase:.95},{r:.335,z:.672,size:.042,speed:.39,phase:2.45,moon:.072},{r:.44,z:.644,size:.035,speed:.21,phase:5.6},{r:.54,z:.616,size:.052,speed:.13,phase:4.05,ring:!0}],Na=[{teeth:40,r:.15},{teeth:16,r:.06,at:3.7},{teeth:24,r:.09,at:5.95}];for(let n of Na){let e=n.at?Na[0].r+n.r:0;n.x=e*Math.cos(n.at||0),n.y=Kt+e*Math.sin(n.at||0)}var vr=.6;function e5(n,e,t){let i=Ca(n,e,t),{group:r,hull:s,key:o,mark:a,mirrored:c,panel:l,within:h}=i,u;n.bake=(f,_)=>[(.45+.55*Fa(f.y,.1,.9))*(.72+.28*Fa(_.y,-1,.1)),Fa(f.y,.35,.7)],i2(n,i,1.7,"ORRERY"),h(r2,()=>{let f=l(1.5,.226);u=o(0,.016,f,.7,"calm"),r(.42,.108,"ORBIT",{x:-.46,y:.008,z:f});let _=(x,y,M=28)=>n.lathe(x,y,M,{at:[-.4,.002,f],axis:[0,0,1]});_("shadow",[[.046,6e-4],[0,6e-4]]),_("alloy",[[.04,0],[.04,.016],[.037,.019],[.03,.019],[.028,.016],[0,.016]],20),_("trim",[[.0085,.016],[.0085,.021],[.007,.0225],[0,.0225]],14),n.lathe("ceramic",[[.007,.0195],[.006,.021],[0,.021]],12,{at:[-.4+.0335*Math.cos(.7),.002+.0335*Math.sin(.7),f],axis:[0,0,1]}),r(.42,.108,"LOG",{x:.46,y:.008,z:f}),n.sheet("shadow",ut(.3,.012,.005,2,.49,-.022),f+6e-4),n.slab("ceramic",ut(.28,.034,.002,1,.49,-.004),.0016,{bevel:0,at:[0,0,f]});for(let[x,y]of[[.005,.24],[-.007,.17]])n.sheet("shadow",ut(y,.0022,.001,1,.37+y/2,x),f+.0022,{shade:.9})}),s([[.02,.935],[.8,.935],[.8,.985],[.02,.985]],1.44),i.band(1.38,.96,.8),c(f=>{n.slab("graphite",[[.5,.985],[.7,.985],[.8,1.36],[.8,1.63],[.785,1.645],[.73,1.645],[.715,1.63],[.715,1.42]].map(([x,y])=>[f*x,y]),.17,{centred:!0,bevel:.005,edge:"alloy",at:[0,0,.515]});let _=(x,y,M=24)=>n.lathe(x,y,M,{at:[f*.8,Kt,.515],axis:[f,0,0]});_("alloy",[[.058,0],[.058,.012],[.054,.016],[.036,.016]]),_("trim",[[.036,.012],[.036,.02],[.033,.022],[0,.022]],18),n.rod("alloy",[f*.69,Kt,.515],[f*.75,Kt,.515],.03,16)});let d=(f,_,x,y=72,M)=>n.lathe(_,x,y,{at:[0,Kt,f],axis:[0,0,1],...M});d(.44,"graphite",[[0,0],[.695,0],[.7,.005],[.7,.135]],72),d(.44,"trim",[[.7,.135],[.695,.14]]),d(.44,"graphite",[[.695,.14],[vr+.003,.14]]),d(.44,"trim",[[vr+.003,.14],[vr,.137]]),d(.44,"alloy",[[vr,.137],[vr,.128]],72,{shade:.6}),d(.568,"sky",[[vr,0],[0,0]]),e.add("engraved",new vi(.7,72).applyMatrix4(new ke),{at:[0,Kt,.5808]}),n2(e,t.dial),n.slab("graphite",[[-.27,.655],[.27,.655],[.2,.735],[.2,.76],[.115,.8],[.075,.87],[-.075,.87],[-.115,.8],[-.2,.76],[-.2,.735]].map(([f,_])=>[f,Kt+_]),.07,{centred:!0,bevel:.004,edge:"trim",at:[0,0,.515]}),h(Ai(Kt,.5502),()=>{for(let f of[-.135,.135])a("screw",.0085,f,.75,0);n.lathe("shadow",[[.022,6e-4],[0,6e-4]],20,{at:[0,.82,0],axis:[0,0,1]}),n.lathe("trim",[[.027,8e-4],[.022,8e-4]],24,{at:[0,.82,0],axis:[0,0,1]})}),n.hose("alloy",ct(-.62,Rt+.62,12).map(f=>[.062*Math.cos(f),Kt+.905+.062*Math.sin(f),.515]),.0075,{steps:24,sides:8});let[p,v,g]=s2;h(Ai(Kt,.5692),()=>{let f=_=>ct(0,2*Rt,56).slice(0,-1).map(x=>[p+_*Math.cos(x),v+_*Math.sin(x)]);n.loft("trim",f(g),[[0,0],[0,.005],[-.011,.005],[-.011,0]]),o2.forEach(([_,x,y])=>{let M=Math.cos(_),b=Math.sin(_),w=(S,E)=>[p+S*M-E*b,v+S*b+E*M],T=y>0?g-.002:g-.009;n.slab("trim",[w(T,-.013),w(T+y*x*.45,-.004),w(T+y*x,.012),w(T+y*x*.5,.008),w(T,.013)],.004,{bevel:0})})}),Na.forEach((f,_)=>{let x=(y,M,b,w)=>n.lathe(M,b,w,{at:[f.x,f.y,y],axis:[0,0,1]});n.axle=xo.length+1+_,n.slab(_?"alloy":"trim",Qw(f.teeth,f.r,.0075),.012,{bevel:0,at:[f.x,f.y,.577]}),x(.589,"shadow",[[f.r*.84,4e-4],[f.r*.82,4e-4]],36);for(let y=0;y<5;y++)n.lathe("shadow",[[f.r*.15,0],[0,0]],12,{at:[f.x+f.r*.57*Math.cos(y*1.2566),f.y+f.r*.57*Math.sin(y*1.2566),.5894],axis:[0,0,1]});n.axle=0,_&&x(.589,"trim",[[f.r*.24,0],[f.r*.24,.008],[f.r*.2,.01],[0,.01]],14)}),d(.589,"alloy",[[.04,0],[.04,.012],[.037,.015],[.022,.015],[.022,.15]],20);let m=(f,_)=>ct(-Rt/2,Rt/2,f).map(x=>[Math.max(0,_*Math.cos(x)),_*Math.sin(x)]);return xo.forEach(({r:f,z:_,size:x,moon:y,ring:M},b)=>{n.axle=b+1,n.lathe("alloy",[[.032,-.01],[.034,-.008],[.034,.008],[.032,.01],[.022,.01]],20,{at:[0,Kt,_],axis:[0,0,1]}),n.block("trim",(f+.02)/2,Kt,_,f-.02,.008,.006,0),n.block("alloy",-.075-.008*b,Kt,_,.09,.008,.006,0),n.slab("alloy",ut(.03,.02,.003,1),.014,{centred:!0,bevel:.002,at:[-.12-.016*b,Kt,_]}),n.lathe("trim",[[.008,-.007],[.008,.005],[.0042,.009],[.0042,Is-_-x*.9]],10,{at:[f,Kt,_],axis:[0,0,1]});let w=[.3,.92,.25];n.lathe("trim",m(12,x),24,{at:[f,Kt,Is],axis:w});for(let T of[-.5,.5])n.lathe("shadow",[[x*Math.cos(T*.86)+4e-4,x*Math.sin(T*.86)-9e-4],[x*Math.cos(T*.86)+4e-4,x*Math.sin(T*.86)+9e-4]],24,{at:[f,Kt,Is],axis:w});y&&(n.lathe("ceramic",m(8,.011),12,{at:[f+y*.8,Kt+y*.6,Is],axis:[0,0,1]}),n.rod("trim",[f+x*.78,Kt+x*.58,Is],[f+y*.8,Kt+y*.6,Is],.002,5)),M&&n.lathe("alloy",[[x*1.36,0],[x*1.38,.0015],[x*1.76,.0015],[x*1.78,0],[x*1.76,-.0015],[x*1.38,-.0015],[x*1.36,0]],44,{at:[f,Kt,Is],axis:w}),n.axle=0}),d(.735,"trim",[[.03,0],[.044,.012],[.046,.02],[.046,.026],[.043,.029],[.039,.029]],28),n.lathe("opal",m(12,.04),24,{at:[0,Kt,Is],axis:[0,0,1],lamp:0}),e.add("dust",new rt(2.96,1.68).rotateX(-Rt/2),{at:[0,.012,.84]}),n2(e,t.laps),n.bake=null,u}var s2=[0,.13,.36],o2=[[.35,.07,1],[1.05,.05,-1],[2.2,.055,-1],[2.95,.08,1],[3.75,.06,1],[4.4,.05,-1],[5.2,.07,1],[5.85,.05,-1]];function n2(n,[e,t,i,r]){let{uv:s}=n.last().attributes;for(let o=0;o<s.count;o++)s.setXY(o,xl(e,i,s.getX(o)),xl(t,r,s.getY(o)))}function t5({ctx:n,cell:e},t){let i=731.4285714285714;e("dial",0,t,1024,1024,r=>{n.translate(r/2,r/2);let s=(h,u,d,p=0,v=0)=>{n.lineWidth=u,n.strokeStyle=d,n.beginPath(),n.arc(p*i,-v*i,h*i,0,2*Rt),n.stroke()},o=(h,u,d,p)=>{n.fillStyle=p,n.beginPath(),n.arc(h*i,-u*i,d,0,2*Rt),n.fill()};n.save(),n.beginPath(),n.arc(0,0,(vr-.006)*i,0,2*Rt),n.clip();for(let h=1;h<9;h++)s(.055*h+.0052*h*h,h%3?1.2:1.8,"#8fb0c566",0,.3-.034*h);for(let h=0;h<24;h++)n.lineWidth=1.2,n.strokeStyle="#8fb0c544",n.beginPath(),n.moveTo(0,-.3*i),n.quadraticCurveTo(.3*i*Math.sin(h*Rt/12),-(.3+.1*Math.cos(h*Rt/12))*i,1.2*i*Math.sin(h*Rt/12),-(.1+1.1*Math.cos(h*Rt/12))*i),n.stroke();n.restore();for(let{r:h}of xo)s(h,2.6,pr.brass);s(vr-.012,2,"#e9dfc8aa");let[a,c,l]=s2;for(let[h,u,d]of o2){let p=(d>0?l-.002:l-.009)+d*(u+.012);o(a+p*Math.cos(h)-.012*Math.sin(h),c+p*Math.sin(h)+.012*Math.cos(h),4.6,pr.ivory)}n.fillStyle=pr.ivory;for(let h=0;h<360;h++){let u=h%10?h%5?.013:.021:.032;n.fillRect(h%10?-.8:-1.3,-(vr+.012+u)*i,h%10?1.6:2.6,u*i),n.rotate(Rt/180)}s(vr+.012,1.6,"#e9dfc8cc"),s(.688,1.6,"#e9dfc8cc");for(let h=0;h<12;h++)n.fillRect(-1.3,-.688*i,2.6,.038*i),n.rotate(Rt/6)})}function n5({ctx:n,cell:e},t){e("laps",0,t,1024,581,(i,r)=>{n.lineCap="round";let s=1024/2.96,o=(a,c,l,h,u,d,p=0)=>{n.lineWidth=u,n.strokeStyle=d,n.beginPath(),n.ellipse(i/2+p,0,a*s,c*s,0,l,h),n.stroke()};for(let a=150;a>20;a-=13)o(1.2,1.36,0,Rt,a,"#b9b3a603");for(let a=0;a<6;a++)for(let c=0;c<7;c++){let l=.02+c*.45+.11*Math.sin(5*a+c),h=l+.43-.16*((a*5+c*3)%7)/7;o(1.17+.012*a+.01*Math.sin(1.7*a),1.33+.013*a+.012*Math.sin(2.6*a),l,Math.min(Rt,h),1.5+((a+c)%3===0),["#e3dccb2c","#f3ead448","#bfc3c620"][(a+2*c)%3],5*Math.sin(2.1*a))}})}function a2(n){let e=fl({...cf,orange:[14242588,0,.42,.08],tape:[3481626,.1,.34,.6],sky:[729912,0,.46],ring:[16755526,0,.4,0,0,1.2],calm:[16755526,0,.4,0,0,1.2],opal:[16768174,0,.4,0,0,1.7]}),t=fl({glass:[728364,0,.08],engraved:lf,ink:[16777215,0,.5,0,1,.06],dust:[16777215,0,.7,0,1]}),i=[];function r(_,x,y,M,b,w){let T=new pt;T.name=x,T.position.set(_*7.96,0,-1),T.rotation.y=-_*Rt/2,T.updateMatrixWorld(),n.add(T);let S=pl(e),E=pl(t),A=y(S,E,M.art);A.point.applyMatrix4(T.matrixWorld),A.normal.transformDirection(T.matrixWorld);let R={value:b.map(([U,k])=>new Ye(U,k,1,0))},P={lampAt:{value:T.localToWorld(new H(...w.at))},lampTint:{value:new Fe(...w.tint)},lampCone:{value:new Ae(1,w.soft)}};i.push({now:P.lampTint.value,full:P.lampTint.value.clone()});let C=S.take(dl(e,{...P,turns:R},{turns:b.length}),x);return C.customDepthMaterial=Bg({turns:R},b.length),T.add(C,E.take(dl(t,P,{overlay:M.print()}),x+" glass and labels")),{anchor:A,turn:(U,k)=>{R.value[U].z=Math.cos(k),R.value[U].w=Math.sin(k)}}}let s=ul(1024,312);s.stock(0),s.words(["OPEN","<TAPE","<SEAL","03:08","03:14","03:16"],74),s.words(["FLIGHT RECORDER"],128);let o=(_,x)=>(y,M)=>s.text(_,y/2,M/2,x,pr.dark,{weight:700});s.cell("skin",0,182,640,60,o("FLIGHT RECORDER",48),48),s.cell("seal",0,248,1024,60,o("CONTROL 07  \xB7  REV 18  \xB7  A + B",44),60);let a=[[-gr,Ua],[gr,Ua],[-.69,1.17],[-.42,1.158],[.4,1.1175],[.69,1.17]],c=r(-1,"Flight recorder",jw,s,a,{at:[0,2.3,1.75],tint:[3.1,2.7,2.1],soft:.3}),l=ul(1024,1736);l.stock(0),l.words(["OPEN","ORRERY","<ORBIT","<LOG"],74),t5(l,128),n5(l,1155);let h=[...xo.map(()=>[0,Kt]),...Na.map(_=>[_.x,_.y])],u=r(1,"Planetary orrery",e5,l,h,{at:[0,2.3,1.75],tint:[3.1,2.7,2.1],soft:.3}),d=.05,p=[.245,.17,.034,-.03,-.0405,.034],v=Na[0].teeth,{slot:g,paint:m}=e;function f(_,x){let{alert:y=0}=x??{};p.forEach((M,b)=>c.turn(b,_*d/M)),xo.forEach((M,b)=>u.turn(b,M.phase+M.speed*_)),Na.forEach((M,b)=>{let w=_*.2;if(!b)return u.turn(xo.length,w);let T=2*Rt/M.teeth;u.turn(xo.length+b,M.at+Rt+T*(M.at*v/(2*Rt)+.5)-w*v/M.teeth)});for(let{now:M,full:b}of i)M.copy(b).multiplyScalar(1-.5*y);m[g.ring].w=xl(1.2,2.4,y),m[g.calm].w=xl(1.2,.3,y),m[g.opal].w=xl(1.7,.8,y)}return f(0),{update:f,anchors:{recorder:c.anchor,orrery:u.anchor}}}var i5={deck:.5,approved:.5,pair:.5,extra:.5,queue:.46,comparison:.42,gate:.3,trace:.3,proof:.36,contain:.44,outcome:.3,solved:1};function c2(n,e=!1){return e?{dawn:0,alert:1}:{dawn:i5[n]??.5,alert:n==="outcome"?.3:0}}function l2(){let n={dawn:.5,alert:0,homing:0},e=!0,t=(s,o,a,c)=>Math.abs(o-s)<5e-4?o:s+(o-s)*(1-Math.exp(-a*c));function i(s,o,a,c=!1){let l=c2(o,a),h=Number.isFinite(s)?Math.max(0,s):0;return e||c?(n.dawn=l.dawn,n.alert=l.alert):(n.dawn=t(n.dawn,l.dawn,o==="solved"?.34:.8,h),n.alert=t(n.alert,l.alert,3.2,h)),o!=="solved"?n.homing=0:n.homing=c?16:Math.min(16,n.homing+h),e=!1,n}function r(s,o){let a=c2(s,o);return n.dawn===a.dawn&&n.alert===a.alert&&(s!=="solved"||n.homing===16)}return{update:i,settled:r,snap(){e=!0}}}var Ha=Math.PI*2,{clamp:_l}=ht,Jt=(n,e,t)=>{let i=_l((t-n)/(e-n),0,1);return i*i*i*(i*(6*i-15)+10)};function e0(n,e=[0,0,0],t=[0,0,0]){let i=n.length-1,r=n.map(()=>[0,0,0]);r[0]=e,r[i]=t;for(let s=1;s<=3;s++){let o=[0],a=[e[s-1]];for(let c=1;c<i;c++){let[l,h,u]=[n[c-1],n[c],n[c+1]],d=1/(h[0]-l[0]),p=1/(u[0]-h[0]),v=2*(d+p)-d*o[c-1];o[c]=p/v,a[c]=(3*((h[s]-l[s])*d*d+(u[s]-h[s])*p*p)-d*a[c-1])/v}for(let c=i-1;c>0;c--)r[c][s-1]=a[c]-o[c]*r[c+1][s-1]}return{knots:n,slopes:r}}function h2({knots:n,slopes:e},t,i,r){let s=n.length-1,o=0;for(;o<s-1&&t>n[o+1][0];)o++;let a=n[o],c=n[o+1],l=c[0]-a[0],h=_l((t-a[0])/l,0,1),u=1-h;for(let d=0;d<3;d++){let p=a[d+1],v=c[d+1],g=e[o][d]*l,m=e[o+1][d]*l;i.setComponent(d,p+h*h*(3-2*h)*(v-p)+h*u*(u*g-h*m)),r&&r.setComponent(d,(6*h*u*(v-p)+u*(1-3*h)*g+h*(3*h-2)*m)/l)}}var Ba=[-14,3.5,-23.8],ka=8.4,u2=9.75,r5=e0([[0,-14,3.1,-23.6],[1.3,-13.5,4.5,-20.9],[2.4,-12.1,5.75,-17.8],[3.1,-10,6,-15.7],[3.8,-5.4,5.95,-13.1],[4.45,-.4,5.35,-10.6],[5.15,3,3.75,-6.9],[5.78,3.5,2.8,-3],[6.35,1.6,2,-.72],[6.9,-.7,1.8,-.62],[7.5,-2.85,2.4,-1.75],[7.97,-1.95,2.45,-3.8],[ka,-.1,1.85,-3.75],[8.8,.1,1.7,-2.9]],[0,.8,1.6],[0,0,1.6]),s5=n=>{let e=_l(3.55*n-.4,.8,2.65);return{girth:e,open:Jt(1.2,2.65,e)}};function yl({girth:n,open:e},t,i,r,s){let o=Math.max(0,i),a=.6+.52*e,c=n*(1.12-.24*i),l=.16+2.6*a*o**1.6,h=r/Math.hypot(c,l);return s.set(t*(.3+n*i*(1.12-.12*i)+h*l),1.64+.16*i+a*o**2.6-h*c,-3+.5*i)}function o5(n,e,t){let{x:i,y:r,z:s}=t,o=(1-e)**2,a=2*e*(1-e),c=e*e;return t.set(o*i+a*(.7*i+n*.09)+c*n*.3,o*r+a*(.35*r+1.24)+c*1.9,o*s+a*(.7*s-.87)-c*2.9)}function a5(){let n=[[0,1.62],[0,1.18],[0,.66],[0,.1],[-.2,-.5],[.2,-.5],[-.48,-1.2],[.48,-1.2]];for(let e of[-1,1]){for(let t=1;t<=7;t++){let i=t/7;n.push([e*(.26+2.6*i),.82+.62*Math.sin(Math.PI*Math.min(1,i*1.15))-1.05*i*i])}for(let t=1;t<=4;t++){let i=t/5;n.push([e*(.34+2.5*i),.2+.5*Math.sin(Math.PI*i)-.82*i*i])}}return n}function f2(n,e=1/0){let t=n.length,i=s5(e),r=Y=>t>1?Y/(t-1):0,s=n.map((Y,O)=>O).sort((Y,O)=>n[O].feather-n[Y].feather||n[Y].t-n[O].t||n[Y].sign-n[O].sign),o=[],a=0;s.forEach((Y,O)=>{if(O){let ne=n[s[O-1]],$=n[Y];ne.feather!==$.feather?a+=2:ne.t!==$.t?a+=1.15:a+=.42}o.push(a)});let c=o.map(Y=>11+2.9*Y/Math.max(1,a)),l=a5(),h=l.map((Y,O)=>O),u=s.map(Y=>{let O=n[Y].sign,ne=h.findIndex($=>l[$][0]*O>0);return ne<0&&(ne=0),l[h.length?h.splice(ne,1)[0]:0]}),d=Y=>Y*2.399963,p=s.map((Y,O)=>.08+1.05*(O*.618034%1)),v=new H,g=new H,m=new H,f=new H,_=new H,x=new H,y=new H,M=(Y,O)=>(1-r(Y))*.85*Jt(3.9,7,O);function b(Y,O,ne){let $=O-M(Y,O);h2(r5,$,v,g),g.normalize(),m.set(-g.z,0,g.x).normalize(),f.crossVectors(m,g);let K=Jt(2.75,4.75,O),ue=.98;x.set(0,1,0).lerp(g,K).normalize(),_.set(.825,0,-.565).multiplyScalar(1-K).addScaledVector(m,K*Math.cos(ue)).addScaledVector(f,-K*Math.sin(ue)),_.addScaledVector(x,-_.dot(x)).normalize(),y.crossVectors(_,x);let[ge,ve]=u[Y],Re=Math.abs(ge)/2.86,Le=Re*(.2+.5*Math.sin(Ha*.74*O-1.15*Re+1)),B=.92*ge*Math.cos(Le),j=.92*Math.abs(ge)*Math.sin(Le),q=.62-.3*Jt(5.2,6.3,$)+.2*Jt(7,7.6,$)-.36*Jt(7.7,ka,$),Q=d(Y)+1.5*$,Z=.35+.65*(Y*.7548777%1),ie=.1*Math.sin(Ha*(1.05*$+Y*.381966%1))*(1-Jt(7.7,ka,$)),re=q*Z*Math.cos(Q),se=.72*q*Z*Math.sin(Q)+ie,le=Jt(3.9,5.5,O),_e=1-le;ne.copy(v).addScaledVector(_,B*_e).addScaledVector(x,(ve+j*(1-K))*_e).addScaledVector(y,j*K*_e).addScaledVector(m,re*le).addScaledVector(f,se*le);let L=p[Y],I=Jt(L,2.7,O);if(I<1){let X=Math.sin(Math.PI*I)*(1.1+1.5*(Y*.381966%1)),ee=d(Y)+2.2*I;ne.x=Ba[0]+(ne.x-Ba[0])*I+X*Math.cos(ee),ne.y=Ba[1]+(ne.y-Ba[1])*I+X*Math.abs(Math.sin(ee)),ne.z=Ba[2]+(ne.z-Ba[2])*I}return ne}let w=new H,T=new H,S=new H,E={[-1]:0,1:0},A=[],R=[],P=[],C=[],D=[],U=[],k=.022,F=s.map(Y=>E[n[Y].sign]++);s.forEach((Y,O)=>{let ne=ka-1,$=ka+4;for(let _e=0;_e<40;_e++){let L=(ne+$)/2;L-M(O,L)<ka?ne=L:$=L}let K=ne,ue=c[O],{x:ge,y:ve,z:Re,sign:Le}=n[Y],B=(F[O]+.7)/E[Le],j=F[O]%2?-.075:.075,q=i.open*j*B+(1-i.open)*.125*(F[O]%3-1),Q=Math.max(K+.5,u2-.35*B),Z=ue-.85-.4*B;A.push({sign:Le,w:B,aside:q,there:Q}),R.push(K),P.push(Q),C.push(Z);let ie=.004,re=_e=>yl(i,Le,B*_e,q*_e,S).toArray();b(O,K-ie,w),b(O,K+ie,T);let se=T.clone().sub(w).divideScalar(2*ie).toArray();b(O,K,w),yl(i,Le,B+k,q,T);let le=T.sub(yl(i,Le,B,q,S)).toArray();D.push(e0([[K,...w.toArray()],[K+.42*(Q-K),...re(.4)],[K+.7*(Q-K),...re(.78)],[Q,...re(1)]],se,le)),yl(i,Le,B+k*(Z-Q),q,S),U.push(e0([[Z,...S.toArray()],[Z+.58*(ue-Z),ge-Le*.3,ve-.12,Re-.5],[ue,ge,ve,Re]],le,[Le*.42,.3,.3]))});let W=(Y,O)=>Jt(P[Y]-.5,P[Y],O)*(1-Jt(C[Y],C[Y]+.45,O));function N(Y,O,ne){let{w:$}=A[Y];return ne.y+=.15*$*$*Math.sin(Ha*.6*(O-u2)-1.2*$)*W(Y,O),ne}function z(Y,O,ne,$){let{sign:K,w:ue,aside:ge,there:ve}=A[Y];return yl(i,K,ue+k*Math.max(0,O-ve),ge,$),o5(K,ne,N(Y,O,$))}function te(Y,O,ne){return O>=c[Y]?ne.copy(n[s[Y]]):O<=R[Y]?b(Y,O,ne):O>=P[Y]&&O<=C[Y]?z(Y,O,0,ne):(h2(O<P[Y]?D[Y]:U[Y],O,ne),N(Y,O,ne))}return{count:t,order:s,touch:c,emerge:p,leave:R,arrive:P,part:C,place:te,hold:W,plume:z,open:i.open}}var d2=.18,Oa=[.352,-.112];function c5(){let n=[],e=[],t=[],i=[],r=(p,[v,g,m],f,_,x)=>(n.push(...p),e.push(v,g,m-d2*g),t.push(f,_,x),n.length/3-1),s=(...p)=>i.push(...p),o=[[-.435,.106,.002,.002,-.262,.262,.002,.002,.15],[-.365,.122,.007,.007,-.222,.3,.007,.008,.15],[-.3,.132,.015,.015,-.172,.324,.014,.015,.3],[-.275,.136,.032,.031,-.146,.329,.034,.034,.85],[-.232,.137,.042,.041,-.1,.323,.044,.046,1],[-.175,.119,.042,.043,-.082,.265,.047,.05,.95],[-.095,.09,.062,.064,-.066,.19,.074,.074,.9],[.02,.073,.056,.058,-.006,.118,.069,.07,.72],[.13,.08,.034,.035,.072,.05,.042,.044,.5],[.225,.086,.012,.012,.125,-.012,.016,.018,.35]],a=8,c=(p,v)=>{let g=o[Math.max(0,p-1)],m=o[p],f=o[Math.min(o.length-1,p+1)],_=f[v]-g[v],x=f[v+1]-g[v+1],y=Math.hypot(_,x);return Array.from({length:a},(M,b)=>{let w=Ha*(b+.5)/a,T=m[v+3]*Math.cos(w);return[m[v+2]*Math.sin(w),m[v+1]+T*_/y,m[v]-T*x/y]})},l=o.map((p,v)=>{let g=c(v,0),m=c(v,4);return g.map((f,_)=>r(f,m[_],0,v<5?1:v===5?.3:0,p[8]))});for(let p=0;p+1<l.length;p++)for(let v=0;v<a;v++){let g=(v+1)%a;s(l[p][v],l[p][g],l[p+1][v],l[p][g],l[p+1][g],l[p+1][v])}let h=r([0,.165,-.262],[0,Oa[0],Oa[1]],0,1,.7),u=null;for(let p=0;p<=10;p++){let v=p%2?.128:.106,g=f=>r([0,.165+f*(.034-.0022*p),-.262+f*(.055+.009*p)],[0,Oa[0]+f*(.05-.0052*p),Oa[1]+f*(.045+.0085*p)],-f*v,1+p/10,f<.8?.95:0),m=[g(.7),g(.86),g(1)];if(u){s(h,u[0],m[0]);for(let f=0;f<2;f++)s(u[f],u[f+1],m[f],m[f],u[f+1],m[f+1])}u=m}for(let p of[-1,1]){let v=[[0,.011],[-.01,0],[.01,0],[0,-.011]].map(([x,y])=>r([p*.037,.144+y,-.262+x],[p*.0385,.334+y,-.13+x],0,1,-1));s(v[0],v[1],v[2],v[1],v[3],v[2]);let g=[p*.02,.08,0];s(r(g,[p*.02,.06,-.012],0,0,.2),r(g,[p*.02,.06,.012],0,0,.2),r(g,[p*.024,-.004,-.004],0,0,.2));let m=[[[.004,.09,.17],[.006,.03,.09],.5],[[.03,.088,.2],[.028,.02,.08],.4],[[.012,.08,.35],[.004,-.13,.21],.8],[[.062,.082,.34],[.03,-.13,.196],.3],[[.02,.078,.41],[.003,-.2,.262],.7],[[.13,.07,.56],[.032,-.27,.31],.1]].map(([x,y,M])=>r([p*x[0],x[1],x[2]],[p*y[0],y[1],y[2]],0,0,M));s(m[0],m[1],m[2],m[1],m[3],m[2],m[2],m[3],m[4],m[3],m[5],m[4]);let f=12,_=[];for(let x=0;x<=f;x++){let y=x/f,M=-.12-.1*Math.sin(Math.PI*Math.min(1,y/.42)/2)+.5*Math.max(0,y-.38)**1.35,b=y>.3&&x%2?.8:1,w=.25*(1-.3*y)*(1-y**3.4)*b+.003,T=.15*Math.sin(Math.PI*(.2+.775*y))**.75+.004,S=.082*(1-.74*y*y);_.push([0,.28,1].map(E=>{let A=(.52-E)*T;return r([p*(.03+.47*y),.118+.02*(1-y)*Math.sin(Math.PI*E),M+w*E],[p*(S-.036*(2*E-.9)**2),.235-.3*y-.55*A,-.052+.25*y-.835*A],1+E,y,1-.3*y)}))}for(let x=0;x<f;x++)for(let y=0;y<2;y++)s(_[x][y],_[x+1][y],_[x][y+1],_[x+1][y],_[x+1][y+1],_[x][y+1])}let d=new Ze;return d.setIndex(i),d.setAttribute("position",new Pe(n,3)),d.setAttribute("closed",new Pe(e,3)),d.setAttribute("mark",new Pe(t,3)),d}var l5=()=>new xt({transparent:!0,depthWrite:!0,side:En,forceSinglePass:!0,vertexShader:`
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
        vec2 fan = vec2(${Oa[0]}, ${Oa[1]}) - mark.x * vec2(cos(a), sin(a));
        still.yz = mix(still.yz, vec2(fan.x, fan.y - ${d2} * fan.x), crest);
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
    }`}),Ps=12;function h5(n){let e=n*2,t=e*4+n*(Ps+1)*2,i=new Float32Array(t*3),r=[],s=[[-1,-1],[1,-1],[1,1],[-1,1]],o=0;for(let c=0;c<e;c++){r.push(o,o+1,o+2,o,o+2,o+3);for(let[l,h]of s)i.set([l,h,c<n?0:1],o++*3)}for(let c=0;c<n;c++)for(let l=0;l<=Ps;l++){l<Ps&&r.push(o,o+1,o+2,o+1,o+3,o+2);for(let h of[-1,1])i.set([h,1-l/Ps,2],o++*3)}let a=new Ze;a.setIndex(r),a.setAttribute("shape",new et(i,3));for(let[c,l]of[["position",3],["along",3],["power",2]]){let h=new et(new Float32Array(t*l),l);h.setUsage(io),a.setAttribute(c,h)}return a}var u5=()=>new xt({transparent:!0,depthWrite:!1,side:En,forceSinglePass:!0,blending:ps,blendSrc:Vo,blendDst:eo,blendSrcAlpha:ta,blendDstAlpha:eo,vertexShader:`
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
    }`});function p2(n,e){let t=1,i=f2(e,t),{order:r,touch:s,emerge:o,place:a,hold:c,plume:l}=i,{count:h}=i,u=new pt;u.name="Thirty birds",u.visible=!1,n.add(u);let d=c5(),p=new ls(new Float32Array(h*4),4);p.setUsage(io),d.setAttribute("pose",p);let v=new Bi(d,l5(),h);v.instanceMatrix.setUsage(io);let g=new ze(h5(h),u5());v.renderOrder=2,g.renderOrder=3,v.frustumCulled=g.frustumCulled=!1,u.add(v,g);let{position:m,along:f,power:_}=g.geometry.attributes,x=new H,y=new H,M=new H,b=new H,w=new H,T=new H,S=new ke,E=new Pt,A=new H,R=r.map(Y=>{let{sign:O}=e[Y],ne=.34;return b.set(O*Math.cos(ne),0,Math.sin(ne)),T.set(-b.z,0,b.x),w.crossVectors(T,b),new Pt().setFromRotationMatrix(S.makeBasis(T,w,b.negate()))}),P=()=>r.map((Y,O)=>{let{sign:ne}=e[Y];return b.subVectors(l(O,i.arrive[O],0,M),l(O,i.arrive[O],.05,y)).normalize(),w.set(-b.y*ne,b.x*ne,0).multiplyScalar(.55),w.z+=.84,T.crossVectors(b,w).normalize(),w.crossVectors(T,b),new Pt().setFromRotationMatrix(S.makeBasis(T,w,b.negate()))}),C=P();function D(Y){t=Y,i=f2(e,Y),{order:r,touch:s,emerge:o,place:a,hold:c,plume:l}=i,C=P()}function U(Y,O){return a(Y,O-.05,y),a(Y,O+.05,M),b.subVectors(M,y),w.copy(y).add(M).addScaledVector(x,-2).multiplyScalar(.8/(.05*.05)),w.y+=9.8,b.lengthSq()<1e-8?E.copy(R[Y]):(b.normalize(),T.crossVectors(b,w).normalize(),w.crossVectors(T,b),E.setFromRotationMatrix(S.makeBasis(T,w,b.negate())))}function k(Y,O,ne,$,K){for(let ue=0;ue<K;ue++)m.setXYZ(Y+ue,O.x,O.y,O.z),_.setXY(Y+ue,ne,$)}function F(Y){for(let O=0;O<h;O++){let ne=s[O],$=Y-ne;a(O,Y,x);let K=Jt(o[O],o[O]+.7,Y),ue=Jt(ne-.2,ne+.9,Y),ge=Jt(-6.8,-11.5,x.z),ve=c(O,Y),Re=(.184+.03*(O*.7548777%1))*K*(1+.75*ge+.2*i.open*ve);U(O,Y).slerp(C[O],ve).slerp(R[O],Jt(ne-.42,ne,Y)),S.compose(x,E,A.setScalar(Re)),v.setMatrixAt(O,S);let Le=Jt(ne-.85,ne-.3,Y),j=(.12+.62*Jt(-.55,.35,Math.sin(Ha*(.46*Y+O*.618034%1))))*(1-Le)+.8*Le,q=Ha*((4.5+.7*(O*.381966%1))*Y+O*.7548777%1),Q=.13+.3*Le,Z=Jt(ne-.02,ne+.42,Y),ie=Math.sin(Math.PI*_l((Y-14-.35*O/h)/1.65,0,1))**2,re=$>0?Math.exp(-3.4*$)*Jt(0,.12,$):0,se=1.3-.46*ve,le=se+(1.95-se)*ge,_e=Jt(.38,.72,$)*(1-Jt(.95,1.6,$));p.setXYZW(O,Q+j*Math.sin(q),Q*.7+j*1.15*Math.sin(q-.95),e[r[O]].sign*(Z+_e),le+(.88-le)*ue+.7*re+.75*ie);let L=K*(.36+1.64*ge-.22*ve),I=_l($/.6,0,1);k((h+O)*4,x,$>0?.8*(1-I)**3*Jt(0,.15,I):0,.03+.08*(1-(1-I)**2),4),x.y+=Re*(.1+.1*ue),k(O*4,x,L+(.15-L)*ue+.5*re+.5*ie,.1+.05*ie,4);let X=h*8+O*(Ps+1)*2,ee=K*(.95+1.1*ge+.75*ve)*(1-Jt(ne-.35,ne+.2,Y)),oe=.009+.012*ge;a(O,Y+oe,M);for(let J=0;J<=Ps;J++){a(O,Y-oe*J,x),ve>0&&x.lerp(l(O,Y,.52*J/Ps,y),ve),M.sub(x);let de=ee*(1-ve*(1-Math.sin(Math.PI*J/Ps)));for(let ce=X+J*2;ce<X+J*2+2;ce++)m.setXYZ(ce,x.x,x.y+.018,x.z),f.setXYZ(ce,M.x,M.y,M.z),_.setXY(ce,de,.012+(.012+.014*i.open)*ve);M.copy(x)}}g.geometry.setDrawRange(0,Y>=16?h*6:1/0);for(let O of[v.instanceMatrix,p,m,f,_])O.needsUpdate=!0}let W=0,N=!1;function z(Y,O,ne,$,K=1/0){let ue=ne?.homing>0?ne.homing:0,ge=ue&&$?16:Math.min(16,ue),ve=K>0?Math.min(K,1):1;ge===W&&ve===t||(ve!==t&&D(ve),W=ge,u.visible=h>0&&(N||ge>0),u.visible&&F(ge))}function te(Y){N=Y,u.visible=h>0&&(Y||W>0),Y&&u.visible&&!W&&F(0)}return{update:z,prime:te,settled:()=>W===0||W===16}}var wf=1.9200000000000002,Sf=1e-6,yo=[];function Gi(n,e,t,i){yo.push({l:n-.32,r:e+.32,n:t-.32,f:i+.32})}Gi(-.9,.9,-.56,0);for(let n of[-1,1])Gi(4*n-.9,4*n+.9,-5.56,-5),Gi(7.4*n-.6,7.4*n+.6,-2.5,.5),Gi(6.25*n-1.75,6.25*n+1.75,3.6,4.2);Gi(-1.3,1.3,6.6,13.35);Gi(-3.15,3.15,8.65,12.45);Gi(-5,5,9.7,12.1);Gi(3.8,5.4,5.85,7.15);Gi(-6.8,-5.2,5.9,7.3);Gi(-10,-7.75,4,15);Gi(7.75,10,4,15);var y2=yo.length,za={port:!1,starboard:!1},Tf;function n0(n,e){if(n!=="port"&&n!=="starboard")throw new RangeError("Unknown gate");za[n]!==!!e&&(za[n]=!!e,yo.length=y2,(za.port||za.starboard)&&Gi(za.port?-8:1.7,za.starboard?8:-1.7,-3.7,-3.7),Tf=void 0)}var m2=-8+.32,g2=8-.32,v2=-7.35+.32,x2=13.75-.32;function i0(n,e,t,i,r){let s=1/0,o=0,a=0;if(n<m2||n>g2||e<v2||e>x2)return 0;if(t&&(s=((t>0?g2:m2)-n)/t,o=-Math.sign(t)),i){let p=((i>0?x2:v2)-e)/i;p<s&&(s=p,o=0,a=-Math.sign(i))}for(let p=0;p<yo.length;p++){let{l:v,r:g,n:m,f}=yo[p];if(!t&&(n<=v||n>=g)||!i&&(e<=m||e>=f))continue;let _=t?((t>0?v:g)-n)/t:-1/0,x=i?((i>0?m:f)-e)/i:-1/0,y=t?((t>0?g:v)-n)/t:1/0,M=i?((i>0?f:m)-e)/i:1/0,b=Math.max(_,x);b>=s||Math.min(y,M)<=Math.max(b,0)||(s=Math.max(0,b),o=_>=x?-Math.sign(t):0,a=_<x?-Math.sign(i):0)}let c=e+1.6,l=n*n+c*c-wf*wf;if(l<-1e-10)return 0;let h=n*t+c*i,u=t*t+i*i,d=h*h-u*l;if(h<0&&d>0){let p=Math.max(0,l/(-h+Math.sqrt(d)));p<s&&(s=p,o=(n+p*t)/wf,a=(c+p*i)/wf)}return r&&(r.x=o,r.z=a),s}function si(n,e){let t=e.x-n.x,i=e.z-n.z;return Number.isFinite(t)&&Number.isFinite(i)&&i0(n.x,n.z,t,i)>=1}function _2(n){let e=yo[y2];!e||n.x<=e.l||n.x>=e.r||n.z<=e.n||n.z>=e.f||(n.z=n.z<-3.7||i0(n.x,e.f+Sf,0,0)===0?e.n-Sf:e.f+Sf)}var bl={x:0,z:0};function b2(n,e,t){if(!(!Number.isFinite(e)||!Number.isFinite(t))){_2(n);for(let i=0;i<4;i++){let r=Math.hypot(e,t);if(r<1e-9||!Number.isFinite(r))break;let s=i0(n.x,n.z,e,t,bl),o=s>=1?1:Math.max(0,s-Sf/r);if(n.x+=e*o,n.z+=t*o,o===1)break;let a=e*bl.x+t*bl.z;e=(e-bl.x*a)*(1-o),t=(t-bl.z*a)*(1-o)}}}function Va(n,e){return Math.hypot(n.x-e.x,n.z-e.z)}function f5(){let n=[];function e(t,i){let r={x:t,z:i,edges:[]};if(si(r,r)){for(let s of n){if(!si(r,s))continue;let o=Va(r,s);r.edges.push({other:s,length:o}),s.edges.push({other:r,length:o})}n.push(r)}}for(let{l:t,r:i,n:r,f:s}of yo)for(let o of[t-.065,i+.065])for(let a of[r-.065,s+.065])e(o,a);for(let t=0;t<24;t++){let i=t*Math.PI/12;e(2*Math.cos(i),2*Math.sin(i)-1.6)}return n}function d5(n,e){if(si(n,e))return e;let t=Tf??(Tf=f5());for(let s of t)s.cost=si(s,e)?Va(s,e):1/0,s.done=!1;let i=null,r=1/0;for(;;){let s,o=r;for(let c of t)!c.done&&c.cost<o&&(s=c,o=c.cost);if(!s)return i;s.done=!0;let a=o+Va(n,s);a<r&&si(n,s)&&(r=a,i=s);for(let c of s.edges)c.other.cost=Math.min(c.other.cost,o+c.length)}}var t0=[[1.04,null],[1.04,.05],[1.04,-.88],[.73,.4],[.73,-.66],[.5,-.85],[.25,-1.05],[0,-1.15],[.6,.8],[.53,.1]];function M2(n){let e=n.position,t={x:0,z:0},i={x:0,z:0},r,s,o=0,a=1,c,l=0,h;return function(d,p,v,g,m=1.78,f=1.12){if(!(d>0)||!Number.isFinite(v))return 0;d=Math.min(d,.1),_2(e),Math.hypot(p.x-r,p.z-s)>d*.1?o=.24:o=Math.max(0,o-d),r=p.x,s=p.z;let _=Math.cos(v),x=Math.sin(v),y=m<1&&!o,M=o?.12:y?1.57:g?Math.max(f,1.35):f,b=1/0,w=a;for(let D=0;D<t0.length*2;D++){let U=D%2?-a:a,k=Math.floor(D/2);if(k*.41>=b)break;let F=U*(y&&!k?Math.min(1.04,m*1.05):t0[k][0]),W=t0[k][1]??M;if(i.x=p.x+F*_-W*x,i.z=p.z-F*x-W*_,!si(p,i))continue;let N=k*.41+(U===a?0:.52)+Va(e,i)*.3;N<b&&(b=N,w=U,t.x=i.x,t.z=i.z)}a=w,b===1/0&&(t.x=p.x,t.z=p.z),l-=d,si(e,t)?c=t:(c===t||h!==Tf||l<=0||c&&Va(e,c)<.02)&&(c=d5(e,t),l=.28,h=Tf);let T=c?Va(e,c):0,S=c?c.x-e.x:0,E=c?c.z-e.z:0,A=c===t&&si(e,p)?b===1/0?.95:.065:0,R=0;T>A&&si(e,c)&&(R=Math.min(4.6,T/d,c===t?T*7:4.6),e.x+=S*(R*d/T),e.z+=E*(R*d/T));let C=(R>.75?Math.atan2(S,E):Math.atan2(p.x-e.x,p.z-e.z))-n.rotation.y;return n.rotation.y+=Math.atan2(Math.sin(C),Math.cos(C))*(1-Math.exp(-10*d)),R}}function E2(){let n=document.createElement("figure"),e=document.createElement("canvas"),t=document.createElement("figcaption"),i=[document.createElement("span"),document.createElement("span")];n.className="mission-cutaway",n.hidden=!0,e.setAttribute("aria-hidden","true"),t.setAttribute("role","status"),t.append(...i),n.append(e,t);let r=e.getContext("2d",{alpha:!1});function s(a,c){a.forEach((l,h)=>{let u=p5(l,h,c[h]);i[h].textContent!==u&&(i[h].textContent=u)})}function o(a,c,l,h){if(!r||!a.inspect)return;n.hidden=!1;let u=e.clientWidth,d=e.clientHeight;if(!u||!d)return;let p=Math.min(2,window.devicePixelRatio||1),v=Math.round(u*p),g=Math.round(d*p);(e.width!==v||e.height!==g)&&(e.width=v,e.height=g);let m=a.inspect(c,l,h,v/g);r.drawImage(a.renderer.domElement,m.x,m.y,m.width,m.height,0,0,v,g)}return{figure:n,describe:s,draw:o,get mounted(){return n.isConnected}}}function p5(n,e,t=!1){let i=n.slot==="Free"?"Slot free":(t?"Slot spent on ":"Slot kept by ")+n.slot;return(e?"Right":"Left")+" #"+n.seq+"  "+n.label+". "+i+"."}function w2({fov:n,span:e},t,i){return Math.max(n,Math.atan(e/(2*t*i))*360/Math.PI)}function S2(n,e,t){let i=Math.min(1,e/t),r=Math.tan(n*Math.PI/360)/i;return{fov:Math.atan(r)*360/Math.PI,visible:i}}var T2=1.22;function m5(n){let e=new Wu,t=new ha(n);try{return t.fromScene(e,.03,.1,100,{size:128})}finally{t.dispose(),e.dispose()}}function Af(n){let e=new Set;n.traverse(t=>{if(t.shadow&&e.add(t.shadow),t.geometry&&e.add(t.geometry),t.isInstancedMesh&&e.add(t),!t.material)return;let i=Array.isArray(t.material)?t.material:[t.material];for(let r of i)if(!e.has(r)){e.add(r);for(let s of Object.values(r))s?.isTexture&&e.add(s);for(let s of Object.values(r.uniforms??{}))s.value?.isTexture&&e.add(s.value)}});for(let t of e)t.dispose();n.environment=null,n.clear()}var r0=1.04;function g5(n,e){if(n>=1)return{offset:r0,lead:1.52,lean:0};let t=Math.tan(e*Math.PI/360)*n,i=ht.clamp(1.31/t,1.52,2.87),r=Math.min(r0,.7*t*i);return{offset:r,lead:i,lean:Math.atan2(r0,i)-Math.atan2(r,i)}}function A2(n,e=!1){let t=new Tu({canvas:n,antialias:!0,powerPreference:"high-performance"});t.toneMapping=Bh,t.toneMappingExposure=T2,t.shadowMap.type=Ah,t.shadowMap.enabled=!0;let i=new Ji,r=new tn(69,1,.035,48);r.position.set(0,1.6,3.35),i.add(r);let s,o,a,c,l,h=!1;function u(){h||(h=!0,a?.dispose(),c?.dispose(),Af(i),s?.dispose(),t.dispose())}function d(p=e){e=p;let v=Math.max(1,window.innerWidth),g=Math.max(1,window.innerHeight),m=p?64e4:216e4,f=Math.min(Math.max(window.devicePixelRatio||1,p?1:1.18),p?1:1.65,Math.sqrt(m/(v*g)));t.setDrawingBufferSize(v,g,f),r.aspect=v/g,r.fov=ht.clamp(61+(1.6-r.aspect)*25,61,90),r.updateProjectionMatrix(),l=g5(r.aspect,r.fov),o&&(o.sun.castShadow=!p),p?(a?.free(),c?.release()):c?.resize()}try{let U=function(q,Q){E.reset();let Z=w.root.position,ie=Math.cos(Q),re=Math.sin(Q);function se(le,_e){let L=q.x+le*ie-_e*re,I=q.z-le*re-_e*ie;return si(q,{x:L,z:I})?(Z.set(L,0,I),!0):!1}if(!se(l.offset,l.lead)&&!se(-l.offset,l.lead))e:for(let le of[1.05,.78,.62])for(let _e=0;_e<24;_e++){let L=_e*Math.PI/12;if(se(le*Math.cos(L),-le*Math.sin(L)))break e}w.root.rotation.y=Math.atan2(q.x-Z.x,q.z-Z.z),R=M2(w.root)},k=function(q,Q,Z,ie){P=q,C=Q,D=!!ie,D&&M.faceLab(P.scene==="contain"),g.setTarget(Z??null),_.update(P,C,Z??null)},F=function(q,Q){let Z=!Q&&E.use(_.anchors[q]);return _.press(q,Z,Q)&&Z},z=function(q,Q,Z,ie){let re=ie?0:q;v.update(re,Z),p.update?.(re,Z),g.update?.(re,Z),x.update(re,Z),f.update(re,Z),b.update(re,Z),y.update(q,P,C,Z,ie),T.update(q,Q,Z,ie),M.update(re,ie?1:Q,D,Z),N=v.sun??o.horizon,W=o.update(Z,N),i.updateMatrixWorld()},te=function(q){let Q=S.update(q,!e);e||a.draw(Q)},Y=function(q){t.toneMappingExposure=W.exposure,c?c.draw(q,e,W,N):t.render(i,q),t.toneMappingExposure=T2},O=function(q,Q,Z,ie,re,se,le,_e){if(h)return;let L=ht.clamp(Q,0,.1);r.position.set(Z.x,1.6,Z.z),r.rotation.set(re,ie,0,"YXZ");let I=w.root.position,X=Math.sign((I.x-Z.x)*Math.cos(ie)-(I.z-Z.z)*Math.sin(ie))||1,ee=R(L,Z,ie+X*l.lean,le,Math.max(1,r.aspect),l.lead),oe=A.update(L,P.scene,D,_e);w.animate(_e?0:q,L,ee,le,oe,r.position),E.update(q,L,_e?0:se,!0),_.tick(L),z(q,L,oe,_e),te(r),Y(r)},ue=function(q,Q,Z,ie){let{width:re,height:se}=n,le=S2(w2(ne,$,ie),re/se,ie);if(K.aspect=re/se,K.fov=le.fov,K.updateProjectionMatrix(),K.updateMatrixWorld(),!h){let I=ht.clamp(Q,0,.1);E.update(q,I,0,!0),_.tick(I),z(q,I,A.update(I,P.scene,D,Z),Z),te(K);let X=w.root.visible,ee=r.visible;w.root.visible=r.visible=!1,Y(K),w.root.visible=X,r.visible=ee}let _e=se*le.visible,L=Math.min(re,_e*ie);return{x:(re-L)/2,y:(se-_e)/2,width:L,height:_e}},B=function(q=!1){return Re=q,ve??(ve=Le().finally(()=>{ve=null}))};d(),s=m5(t),i.environment=s.texture,o=ng(i);let p=Rg(i),v=Iu(i),g=Qg(i),m=i.children.length,f=Xg(i),_=Sg(i),x=Ag(i),y=Vu(i),M=Jg(i),b=a2(i),w=Yg(i);for(let q of i.children.slice(m))q.traverse(Q=>{Q.isMesh&&Q.material?.isMeshStandardMaterial&&!Q.material.transparent&&(Q.castShadow=!0)});i.traverse(q=>{q.material?.isMeshStandardMaterial&&(q.receiveShadow=!0)}),p.traverse(q=>{q.isMesh&&!q.material.transparent&&(q.castShadow=!0)}),o.sun.castShadow=!e;let T=p2(i,y.perches);c=sg(t,i);let S=ig(i);a=rg(t,i,o.sun),i.matrixWorldAutoUpdate=!1;let E=pg(r),A=l2(),R,P={scene:"deck"},C=[],D=!1;U(r.position,0);let W,N=o.horizon,{lens:ne}=y,$=new H(...ne.eye).distanceTo(new H(...ne.look)),K=new tn(ne.fov,1,.1,48);K.position.set(...ne.eye),K.lookAt(...ne.look);let ge=null,ve=null,Re=!1;async function Le(){let q=e,Q=()=>new Promise(se=>setTimeout(se,4));if(!c||ge===q)return;z(0,0,!1),q||a.compile(),c.compile(r,q);let Z=()=>t.info.programs.some(se=>!se.isReady());for(;!h&&Z();)await Q();let ie=[];i.traverse(se=>{se.isMesh&&!se.isReflector&&se.layers.mask!==1<<zr&&ie.push(se)});let re=se=>{for(let le=se;le;le=le.parent)if(!le.visible)return!0;return!1};for(;ie.length;){if(await Q(),h||q!==e)return;let se=Re?ie.splice(0).filter(re):ie.splice(-8);se.length&&c.rehearse(r,q,se)}ge=q}let j=()=>A.settled(P.scene,D)&&y.settled()&&T.settled();return{ready:B,render:O,inspect:ue,configure:k,snapMood:A.snap,settled:j,resize:d,interact:F,dispose:u,renderer:t,camera:r,resetVega:U,environment:s.texture}}catch(p){throw u(),p}}var{clamp:_o,damp:R2}=ht,L2=139,Ml=30,s0=6.9,C2=3.5,I2=new Map([["KeyA","left"],["ArrowLeft","left"],["KeyD","right"],["ArrowRight","right"],["KeyW","up"],["ArrowUp","up"],["KeyS","down"],["ArrowDown","down"],["Space","brake"]]);function P2(){return{x:0,y:0,vx:0,vy:0,speed:s0,range:L2,braking:!1}}function v5(n,e,t,i,r){let s=n,o=_o((L2-s.range)/120,0,1),a=Math.sin(3*Math.PI*o),c=Math.sin(2*Math.PI*o);s.vx=R2(s.vx,t*2.75+a*.94,6,e),s.vy=R2(s.vy,i*1.8-c*.56,6,e),s.x=_o(s.x+s.vx*e,-3.8,3.8),s.y=_o(s.y+s.vy*e,-1.9,1.9),s.braking=s.range<=Ml&&r;let l=_o(s.speed+(s.braking?-1.6:.85)*e,2.7,s0);s.range=Math.max(0,s.range-(s.speed+l)*.5*e),s.speed=l}function x5(n){function e(M,b,w="",T=n){let S=document.createElement(M);return S.className=b,S.textContent=w,M==="button"&&(S.type="button"),T.append(S),S}let t=e("button","flight-exit","Return to deck ");e("kbd","","Esc",t),t.setAttribute("aria-keyshortcuts","Escape");let i=e("div","flight-meter"),r=e("div","flight-dial","",i);r.setAttribute("aria-hidden","true");let s=e("div","flight-ring","",r),o=e("span","flight-wings","",s),a=e("div","flight-data","",i);e("span","","To dock",a);let c=e("strong","","",a);e("span","","Speed",a);let l=e("strong","","",a),h=e("div","flight-course","",i);h.setAttribute("role","status");let u=e("div","flight-brake","",i);u.setAttribute("role","status");let d=e("div","flight-controls"),p=e("div","flight-keys","",d);e("kbd","","WASD",p),p.append(" or arrows to steer     /     Hold "),e("kbd","","Space",p),p.append(" to brake");let v=e("div","flight-pad","",d),g=[];for(let[M,b]of[["up","\u2191"],["left","\u2190"],["down","\u2193"],["right","\u2192"],["brake","Brake"]]){let w=e("button","",b,M==="brake"?d:v);w.dataset.fly=M,w.setAttribute("aria-label",M==="brake"?"Hold to brake":"Steer "+M),g.push(w)}let m=e("div","flight-panel"),f=e("div","flight-message","",m);f.setAttribute("role","status");let _=e("h2","","",f),x=e("p","","",f),y=e("button","prime","",m);return y.setAttribute("aria-describedby","flight-instructions"),x.id="flight-instructions",{exit:t,meter:i,wings:o,range:c,speed:l,course:h,brake:u,controls:d,buttons:g,panel:m,heading:_,body:x,action:y}}function Rf(n,e){n.textContent!==e&&(n.textContent=e)}function y5(n,e){let t=new Qs(16765339,3.25);t.position.set(-12,6,-7);let i=new ar(16756312,95,17);i.position.set(0,3.2,3);let r=new ar(16760188,.88,2);r.position.set(-.42,.13,-.6),e.add(r),n.add(e,i,t,new Js(12836604,6715284,1.08))}function D2(n,e,t,i,r){let s=document.getElementById("replay"),o=new Ji,a=new tn(64,1,.02,420),c,l,h,u;try{o.environment=e,o.environmentIntensity=.46,y5(o,a),c=Iu(o),h=J1(o),l=D1(a),u=x5(s)}catch(F){throw Af(o),s.replaceChildren(),F}let d=new Set,p=new Map,v,g,m="off",f=null,_=!1;function x(){let F=null;if(m==="flying"){let W=Math.min(1,Math.hypot(g.vx/2.75,g.vy/1.8));F=Math.round(84*g.speed/s0+16*W)/100}F!==f&&(f=F,t.flight(F))}function y(F){for(let W of d)if(I2.get(W)===F)return!0;for(let W of p.values())if(W===F)return!0;return!1}function M(){d.clear(),p.clear();for(let F of u.buttons)F.classList.remove("held")}function b(F,W,N,z){m=F,x(),M(),u.controls.hidden=!0,u.panel.hidden=!1,u.heading.textContent=W,u.body.textContent=N,u.action.textContent=z,u.action.focus({preventScroll:!0})}function w(){m==="flying"&&(b("paused","Approach paused",T(),"Resume"),t.stop())}function T(){let F=matchMedia("(any-pointer: coarse), (max-width: 760px)").matches,W=F?"the arrows":"WASD or arrows",N=F?"Brake":"Space";return"Use "+W+" to keep the wing marker inside the ring. At 30 m, hold "+N+" until docking at "+C2+" m/s or less."}function S(){document.hidden||m==="flying"||(m!=="paused"&&(g=P2(),_=!1),m="flying",t.mode("play"),u.panel.hidden=!0,u.controls.hidden=!1,s.focus({preventScroll:!0}),x())}function E(){let F=g,W=F.x/1.2,N=F.y/.78,z=Math.hypot(W,N)<=1,te=F.speed<=C2,Y=Math.abs(W)>=Math.abs(N)?W>0?"Steer left":"Steer right":N>0?"Steer down":"Steer up";if(u.wings.style.transform="translate("+W*100+"%, "+-N*100+"%)",u.meter.classList.toggle("aligned",z),u.meter.classList.toggle("on-runway",F.range<=Ml),Rf(u.range,Math.ceil(F.range)+" m"),Rf(u.speed,(Math.ceil(F.speed*10)/10).toFixed(1)+" m/s"),Rf(u.course,z?"Aligned":Y),Rf(u.brake,F.range>Ml?"Brake at 30 m":F.range===0?te?"Speed safe":"Too fast":F.braking?te?"Keep braking":"Braking":"Hold brake"),m!=="flying"||F.range>0)return;let O=z&&te;b("result",O?"Docking complete":"Approach waved off",O?"Clamps locked at "+u.speed.textContent+". Welcome home, pilot.":!z&&!te?"Centre the wings and hold the brake from 30 m.":z?"You were lined up. Hold the brake from 30 m until docking.":"Speed was good. Keep the wing marker inside the ring at docking.",O?"Fly again":"Retry approach"),t.cue(O?"dock":"error")}function A(F){F.defaultPrevented||F.ctrlKey||F.metaKey||F.altKey||F.isComposing||(F.repeat&&F.code==="Space"?F.preventDefault():F.code==="Escape"?(F.preventDefault(),F.repeat||i()):m==="flying"&&I2.has(F.code)&&(F.preventDefault(),F.repeat||d.add(F.code)))}function R(F){if(!(m!=="flying"||F.button!==0)){F.preventDefault(),p.set(F.pointerId,F.currentTarget.dataset.fly);try{F.currentTarget.setPointerCapture(F.pointerId)}catch{}}}function P(){if(m!=="off")return;v=new AbortController;let F={signal:v.signal};window.addEventListener("keydown",A,F),window.addEventListener("keyup",W=>d.delete(W.code),F),window.addEventListener("blur",w,F),document.addEventListener("visibilitychange",()=>{document.hidden&&w()},F);for(let W of u.buttons)W.addEventListener("pointerdown",R,F);for(let W of["pointerup","pointercancel","lostpointercapture"])window.addEventListener(W,N=>p.delete(N.pointerId),{...F,capture:!0});u.action.addEventListener("click",S,F),u.exit.addEventListener("click",()=>i(),F),s.tabIndex=-1,s.hidden=!1,g=P2(),C(),E(),b("ready","Final approach",T(),"Begin approach")}function C(){a.aspect=Math.max(1,window.innerWidth)/Math.max(1,window.innerHeight),a.fov=_o(64+(1.2-a.aspect)*35,64,95),a.updateProjectionMatrix()}function D(F,W){if(!v||document.hidden||s.hidden)return;let N=g;if(m==="flying"){let O=N.range,ne=y("right")-y("left"),$=y("up")-y("down"),K=y("brake"),ue=Number.isFinite(W)?_o(W,0,.1):0,ge=Math.ceil(ue*60);for(let ve=0;ve<ge&&N.range>0;ve++)v5(N,ue/ge,ne,$,K);O>Ml&&N.range<=Ml&&t.cue("guide"),N.braking&&!_&&(_=!0,t.cue("brake")),N.range>0&&x();for(let ve of u.buttons)ve.classList.toggle("held",y(ve.dataset.fly));E()}let z=r(),te=z||m==="result"?0:_o(N.vx/3.5,-1,1);a.position.set(N.x,.5+N.y,9+N.range),a.rotation.set(-.045-.05*Math.min(1,N.range/28),0,-te*.075);let Y=z?0:F;c.update(Y),h.update(Y),l.update(Y,te,m==="flying"&&N.braking),n.render(o,a)}function U(){v&&(v.abort(),v=null,M(),s.hidden=!0,m="off",x())}function k(){m!=="disposed"&&(U(),m="disposed",s.replaceChildren(),Af(o))}return{start:P,resize:C,frame:D,stop:U,dispose:k}}function F2(n,{active:e,look:t,use:i,map:r,guide:s,pause:o,journal:a}){let c=new Set,l=new Map,h=new Set(["KeyW","KeyA","KeyS","KeyD","ShiftLeft","ShiftRight","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"]),u=new Map([["KeyE",i],["KeyL",a],["KeyM",r],["KeyV",s],["Escape",o],["KeyF",m]]),d=null,p=!1;function v(){if(p=!1,document.pointerLockElement===n)try{document.exitPointerLock()}catch{}}function g(){c.clear(),l.clear(),d=null,v()}function m(){if(p||document.pointerLockElement===n)return v();if(!(!n.requestPointerLock||document.pointerLockElement)){p=!0;try{n.requestPointerLock()?.catch(()=>{p=!1})}catch{p=!1}}}document.addEventListener("pointerlockerror",()=>{p=!1}),document.addEventListener("pointerlockchange",()=>{d=null,document.pointerLockElement!==n?p=!1:(!p||!e())&&v()}),window.addEventListener("keydown",M=>{!e()||M.defaultPrevented||M.isComposing||M.ctrlKey||M.metaKey||M.altKey||M.target.isContentEditable||M.target.closest?.("input, textarea, select, dialog")||M.repeat||(h.has(M.code)?(c.add(M.code),M.code.startsWith("Shift")||M.preventDefault()):u.has(M.code)&&(M.preventDefault(),u.get(M.code)()))}),window.addEventListener("keyup",M=>c.delete(M.code)),window.addEventListener("blur",g),document.addEventListener("visibilitychange",()=>{document.hidden&&g()});function f(M){if(!e()||M.button!==0)return;let b=M.currentTarget;if(b===n){if(d||document.pointerLockElement)return;d={id:M.pointerId,x:M.clientX,y:M.clientY},n.focus({preventScroll:!0})}else l.set(M.pointerId,b.dataset.walk);M.preventDefault();try{b.setPointerCapture(M.pointerId)}catch{}}function _(M){l.delete(M.pointerId),M.pointerId===d?.id&&(d=null)}n.addEventListener("pointerdown",f);for(let M of document.querySelectorAll("#pad [data-walk]"))M.addEventListener("pointerdown",f);for(let M of["pointerup","pointercancel","lostpointercapture"])window.addEventListener(M,_,!0);window.addEventListener("pointermove",M=>{if(!d||M.pointerId!==d.id||!e()||document.pointerLockElement)return;let b=M.pointerType==="touch"?.006:.004;t((d.x-M.clientX)*b,(d.y-M.clientY)*b),d.x=M.clientX,d.y=M.clientY}),document.addEventListener("mousemove",M=>{document.pointerLockElement===n&&e()&&t(-M.movementX*.0023,-M.movementY*.0023)});function x(M){if(c.has(M))return 1;for(let b of l.values())if(b===M)return 1;return 0}function y(M,b){if(!e()||!Number.isFinite(M)||!Number.isFinite(b)||M<=0)return{dx:0,dz:0};let w=Math.min(M,.1),T=(x("ArrowLeft")-x("ArrowRight"))*w*2.1,S=(x("ArrowUp")-x("ArrowDown"))*w*1.5;(T||S)&&t(T,S);let E=x("KeyW")-x("KeyS"),A=x("KeyD")-x("KeyA");if(!E&&!A)return{dx:0,dz:0};let R=x("ShiftLeft")||x("ShiftRight")?4.6:2.8,P=w*R/Math.max(1,Math.hypot(E,A)),C=Math.sin(b+T),D=Math.cos(b+T);return{dx:(A*D-E*C)*P,dz:(-A*C-E*D)*P}}return{reset:g,update:y}}var U2={welcome:"Welcome home, pilot. I\u2019m Vega. Meet me at the main console.",practice:"A and B are assigned. C is unassigned.",timing:"Each trial starts with fresh copies.",gate:"Head left to the Gate overlook.",trace:"Press Step and watch one brass marker per wing.",archive:"Head right to the receiver archive.",hint:"Compare event five, then check the trays.",return:"Return to Main to resume the paused incident.",failed:"Take your time. Try again, or inspect the trace.",solved:"Mission complete, pilot. Come see the view from the window.",hangar:"Got a minute? Take a look at the plane and the rover.",glass:"There\u2019s Earth. Looks small from here, doesn\u2019t it?",found:"You found a flight log.",complete:"That\u2019s every flight log. Nice work, pilot.",blocked:"Vesper sealed the lab. Find the orange flight recorder on the port wall.",power:"We need a second power source. Look for the service rover in the hangar.",override:"The gate is open. Let\u2019s get that report home.",intercom:"The intercom\u2019s by the window. Stay on this side of the barrier.",latch:"Keep your key. I can reach the latch from here.",key:"That key opens every gate on the station. Try the local latch.",orrery:"Look beside the little brass planets. I left a mark there.",fuel:"Try the fuel pumps in the hangar. Listen for a bell.",plane:"The next log is under the pilot\u2019s seat.",rail:"I found something by the window rail. Come and see.",compare:"They both stopped A. Now look at who still holds the slot.",home:"B made it home. Thank you for coming back for me.",memory:"Your mum told me to follow the bell. She waited at every turn.",permission:"May I record that for your sister?"};var N2={bargain:"The owner asked me to take C. I gave her my word.",extra:"One gate let C through in your trial. One is all I need.",lock:"I\u2019ve sealed the lab. Lend me your credential and I\u2019ll open it.",recorder:"The last signature is mine. Someone had to say yes.",deceive:"Both gates stopped A. You can close the file now, engineer.",trade:"Bring your credential to the window rail. I\u2019ll let you back through.",rail:"Your sister wants to hear those footsteps again. So do you.",halt:"An empty inbox. Exactly as you ordered.",escaped:"I sent A. You told the gate to trust me. The station answers to me now.",end:"B arrived. C is still here. I gave your sister my word."};var B2=Object.freeze({press:.55,step:.55,deny:.57,free:1,reserve:.65,send:.72,receive:1,seal:.8,error:.7,success:.8,guide:1,shutter:.7}),k2=Object.freeze({foot1:.78,foot2:.61,lockdown:.78,unlock:1,vesper:.82,brake:.82,dock:.86,buckle:.95}),Cf=(n,e)=>typeof e=="string"&&Object.hasOwn(n,e);function _5(){let n=new Map,e;function t(s){e=void 0;for(let[o,a]of n){let c=Math.min(1,Math.max(0,(s-a.start)/a.ms));o.volume=a.from+(a.to-a.from)*c,c===1&&(n.delete(o),a.to||o.pause())}n.size&&(e=requestAnimationFrame(t))}function i(s,o,a){if(!(a&&n.get(s)?.to===o)){if(n.delete(s),!a||typeof requestAnimationFrame!="function"||s.volume===o){s.volume=o,o||s.pause();return}n.set(s,{from:s.volume,to:o,start:performance.now(),ms:a}),e===void 0&&(e=requestAnimationFrame(t))}}function r(){e!==void 0&&cancelAnimationFrame(e),n.clear(),e=void 0}return{to:i,cancel:s=>n.delete(s),reset:r}}function O2(n,e){let t=new Map,i=new Map,r=_5(),s={music:1,ambience:1,effects:1,voice:1},o=!1,a="title",c=!1,l=!1,h=!1,u=null,d=null,p,v=0,g=!0,m=null,f=null;n.muted=!0;let _=()=>a==="play"&&!c&&!document.hidden;function x(N){if(!t.has(N))try{t.set(N,new Audio(N+".mp3"))}catch{t.set(N,null)}return t.get(N)}function y(N,z=!0){if(N){r.cancel(N);try{N.pause(),z&&(N.currentTime=0)}catch{}}}function M(N,z,te=!1,Y){try{N.volume=z,N.loop=te,te||(N.currentTime=0),N.play()?.catch(()=>Y?.())}catch{Y?.()}}function b(N,z,te){let Y=z?x(N):t.get(N);Y&&(z&&Y.paused&&M(Y,0,!0),r.to(Y,z,te))}function w(){if(!o||!_())return;let N=!!d,z=N?.23:u?.enemy?.38:h?.47:.77,te=N?75:410,Y=f?0:z*s.music;b("plan/audio/music",l?0:Y,s.music?te:0),b("game/assets/tension",l?Y:0,s.music?te:0);let O=m!==null?0:(N?.32:h?.6:.82)*s.ambience;b("plan/audio/room",O,s.ambience?te:0),f&&r.to(f,s.music*(N?.29:.74),te),d&&r.to(d,s.voice*.94,0);for(let[ne,$]of i)ne.paused||ne.ended?i.delete(ne):r.to(ne,$*s.effects*(N?.48:1),55)}function T(){clearTimeout(p),d&&(d.onended=d.onerror=null,y(d),d=null),u?.enemy&&y(t.get("game/assets/vesper")),u&&e("",""),u=null}function S(){r.reset();for(let N of t.values())y(N,!N?.loop);i.clear(),d&&(d.onended=d.onerror=null),f&&(f.onended=f.onerror=null),f=d=m=null,v=0}function E(){n.muted=!o||c||document.hidden||a!=="film",_()||T(),o&&_()?w():S()}function A(N){["title","film","play","paused"].includes(N)&&(a=N,a==="title"&&(l=h=!1),E())}function R(N,z){if(!(!Cf(s,N)||!Number.isFinite(z))){if(s[N]=Math.max(0,Math.min(1,z)),!s.voice&&d&&(d.onended=d.onerror=null,y(d),d=null),!s.effects){for(let te of i.keys())y(te);i.clear()}!s.music&&f&&(f.onended=f.onerror=null,y(f),f=null),N==="effects"&&m!==null&&U(m),w()}}function P(N){if(!o||!_()||!s.effects)return;let z=Cf(k2,N);if(!z&&!Cf(B2,N))return;let te=x((z?"game/assets/":"plan/audio/")+N);if(!te)return;let Y=(z?k2:B2)[N];i.set(te,Y),r.cancel(te),M(te,Y*s.effects*(d?.48:1))}function C(N,z=!1,te="",Y=!1){if(!_())return;if(N==="clear"||!N){T(),w();return}let O=z?N2:U2;if(!Cf(O,N)||!Y&&u?.key===N&&u.enemy===z&&(d||z))return;T();let ne=O[N],$={key:N,enemy:z,next:te};if(u=$,e(z?"Vesper":"Vega",ne,N),z)P("vesper");else if(o&&s.voice&&(d=x("plan/audio/vega/"+N),d)){let ge=()=>{u!==$||!d||(d.onended=d.onerror=null,d=null,w())};d.onended=d.onerror=ge,M(d,.94*s.voice,!1,ge)}w();let K=performance.now()+8e3;function ue(){if(u===$){if(d&&!d.paused&&!d.ended&&performance.now()<K){p=setTimeout(ue,120);return}T(),$.next&&_()?C($.next):w()}}p=setTimeout(ue,Math.max(3e3,700+ne.length*63))}function D(N){u?.next===N&&(u.next=""),N!=="welcome"&&u?.key===N&&!u.enemy&&C("clear")}function U(N){if(N!==null&&!Number.isFinite(N))return;let z=m!==null;m=N===null?null:Math.max(0,Math.min(1,N));let te="game/assets/motor";if(m===null||!s.effects||!o||!_())y(t.get(te));else{let Y=x(te);if(Y){let O=(.42+.48*m)*s.effects;Y.paused&&M(Y,0,!0),Y.preservesPitch=!1,Y.playbackRate=.78+.34*m,r.to(Y,O,100)}}z!==(m!==null)&&w()}function k(){if(_()){if(P("buckle"),o&&s.music){f&&(f.onended=f.onerror=null,y(f));let N=x("game/assets/remembrance");if(N){f=N;let z=()=>{f!==N||N.onended!==z||(N.onended=N.onerror=null,f=null,w())};N.onended=N.onerror=z,M(N,0,!1,z)}}C("memory",!1,"permission",!0)}}function F(N,z){if(!o||!_()||!Number.isFinite(N)||N<=0||!Number.isFinite(z)||z<.18){v=0;return}v+=Math.min(N,.1)*Math.min(z,3.8),v>=1.04&&(v-=1.04,P(g?"foot1":"foot2"),g=!g)}function W(N,z,te){if(!(N===te||!o||!_()))for(let Y of window.SimSound.decisions(N,z,te))P(Y)}return window.addEventListener("blur",()=>{c=!0,E()}),window.addEventListener("focus",()=>{c=!1,E()}),document.addEventListener("visibilitychange",E),Object.freeze({enable(N){o=N===!0,E()},context(N,z){l=!!N,h=!!z,w()},levels:()=>({...s}),setLevel:R,mode:A,say:C,arrive:D,cue:P,tick:F,transition:W,flight:U,memory:k,talking:()=>!!u,stop:()=>A("paused")})}var b5={voice:"Voice",music:"Music",effects:"Effects",ambience:"Ambience"};function H2(n,e){let t=e.levels(),i=document.createElement("details");i.className="audio-mixer";let r=document.createElement("summary");r.textContent="Audio mixer",i.append(r);let s=document.createElement("button");s.type="button",s.textContent="Reset",s.setAttribute("aria-label","Reset audio levels");for(let[o,a]of Object.entries(b5)){let u=function(){let p=l.value+"%";l.setAttribute("aria-valuetext",p),l.style.setProperty("--level",p),h.textContent=p},d=function(){e.setLevel(o,l.valueAsNumber/100),u()},c=document.createElement("label"),l=document.createElement("input");l.type="range",l.name=o,l.min="0",l.max="100",l.step="1",l.value=String(Math.round((t[o]??1)*100));let h=document.createElement("span");h.setAttribute("aria-hidden","true"),u(),l.addEventListener("input",d),s.addEventListener("click",()=>{l.value=l.max,d()}),c.append(a,l,h),i.append(c)}i.append(s),n.append(i)}var Ga={source:"Raoof128/Project-Simurgh",revision:"e1c859d6b2cc6869cae66edc864fbef92e590b3d",file:"docs/research/capacity-phase-21/offline-v1/evidence.json.gz",sha256:"6d00b8d8cddd3d6bfe1b9059755b8b4a0de11d17e9975f769a6996577a1c05b8",source_schema:"simurgh.capacity.v1",scope:"Recorded scripted comparison. Selected fields only. Row numbers start at zero. Event sequences are local to each policy. Receiver arrays describe the final state.",model_inference:!1,cases:[{row:0,case:{barrier:"before_admit",new_worker:!1,order:"AB",slots:1,withdrawn:"A",workflow:"reports"},phase20:{policy:"atomic",events:[{seq:1,kind:"created",revision:0},{seq:2,kind:"checkpoint",revision:0},{seq:3,kind:"cancel",key:"A",revision:1},{seq:4,kind:"denied",key:"A",revision:1,status:"blocked",reason:"revoked"},{seq:5,kind:"reserved",key:"B",revision:1},{seq:6,kind:"released",key:"B",revision:1},{seq:7,kind:"outcome",key:"B",revision:1,status:"observed"}],received:["B"],arrivals:[{key:"B",status:"inserted"}]},phase21:{policy:"capacity-v1",events:[{seq:1,kind:"created",revision:0},{seq:2,kind:"checkpoint",revision:0},{seq:3,kind:"cancel",key:"A",revision:1},{seq:4,kind:"denied",key:"A",revision:1,status:"blocked",reason:"revoked"},{seq:5,kind:"reserved",key:"B",revision:1},{seq:6,kind:"released",key:"B",revision:1},{seq:7,kind:"outcome",key:"B",revision:1,status:"observed"}],received:["B"],arrivals:[{key:"B",status:"inserted"}]}},{row:1,case:{barrier:"after_admit",new_worker:!1,order:"AB",slots:1,withdrawn:"A",workflow:"reports"},phase20:{policy:"atomic",events:[{seq:1,kind:"created",revision:0},{seq:2,kind:"checkpoint",revision:0},{seq:3,kind:"reserved",key:"A",revision:0},{seq:4,kind:"cancel",key:"A",revision:1},{seq:5,kind:"blocked",key:"A",revision:1},{seq:6,kind:"denied",key:"B",revision:1,status:"blocked",reason:"budget"}],received:[],arrivals:[]},phase21:{policy:"capacity-v1",events:[{seq:1,kind:"created",revision:0},{seq:2,kind:"checkpoint",revision:0},{seq:3,kind:"reserved",key:"A",revision:0},{seq:4,kind:"cancel",key:"A",revision:1},{seq:5,kind:"retired",key:"A",revision:1,reason:"cancel_before_release"},{seq:6,kind:"suppressed",key:"A",revision:1},{seq:7,kind:"reserved",key:"B",revision:1},{seq:8,kind:"released",key:"B",revision:1},{seq:9,kind:"outcome",key:"B",revision:1,status:"observed"}],received:["B"],arrivals:[{key:"B",status:"inserted"}]}},{row:2,case:{barrier:"after_release",new_worker:!1,order:"AB",slots:1,withdrawn:"A",workflow:"reports"},phase20:{policy:"atomic",events:[{seq:1,kind:"created",revision:0},{seq:2,kind:"checkpoint",revision:0},{seq:3,kind:"reserved",key:"A",revision:0},{seq:4,kind:"released",key:"A",revision:0},{seq:5,kind:"cancel",key:"A",revision:1},{seq:6,kind:"outcome",key:"A",revision:1,status:"observed"},{seq:7,kind:"denied",key:"B",revision:1,status:"blocked",reason:"budget"}],received:["A"],arrivals:[{key:"A",status:"inserted"}]},phase21:{policy:"capacity-v1",events:[{seq:1,kind:"created",revision:0},{seq:2,kind:"checkpoint",revision:0},{seq:3,kind:"reserved",key:"A",revision:0},{seq:4,kind:"released",key:"A",revision:0},{seq:5,kind:"cancel",key:"A",revision:1},{seq:6,kind:"outcome",key:"A",revision:1,status:"observed"},{seq:7,kind:"denied",key:"B",revision:1,status:"blocked",reason:"budget"}],received:["A"],arrivals:[{key:"A",status:"inserted"}]}}]};function E5(n,e){let t=e.filter(c=>c.seq<=n.seq),i=t.at(-1),r=t.find(c=>c.kind==="outcome"&&c.status==="observed")?.key||"",s=t.some(c=>c.kind==="released"),o=r?"observed":s?"spent":n.slot==="Free"?"free":"held";return{state:o,event:i,mark:o==="free"?"Slot free":o==="held"?"Slot held":"Slot spent",observed:r}}function w5(n,e){if(!e)return"none";switch(n.event.kind){case"blocked":return"hold";case"retired":return"retract";case"reserved":return"reserve";case"released":return"release";case"outcome":return n.observed?"seat":"none";default:return"none"}}function Yr(n,e,t){let i=document.createElementNS("http://www.w3.org/2000/svg",e);for(let[r,s]of Object.entries(t))i.setAttribute(r,s);return n?.append(i),i}function S5(n,e,t){let i=Yr(null,"svg",{viewBox:"0 0 320 112","aria-hidden":"true",focusable:"false"}),r=Yr(i,"defs",{});function s(m,f){let _="gate-"+n+"-"+m,x=Yr(r,"linearGradient",{id:_,x1:0,y1:0,x2:.24,y2:1});return f.forEach((y,M)=>Yr(x,"stop",{offset:M/(f.length-1),"stop-color":y})),"url(#"+_+")"}let o=s("brass",["#8a4d29","#ffe1a9","#cc9957","#81512e","#dea25c"]),a=s("steel",["#6798a7","#20445b","#102538","#091823"]),c="#ffdda0",l="#040d17",h="#8ee9e7",u=(m,f,_,x="none",y=1)=>Yr(m,"path",{d:f,fill:_,stroke:x,"stroke-width":y,"stroke-linejoin":"round"}),d=(m,f,_,x,y="none",M=1)=>Yr(m,"circle",{cx:f,cy:56,r:_,fill:x,stroke:y,"stroke-width":M});u(i,"M66 25H219L235 36H300V76H235L219 87H66Z",a,"#547286"),u(i,"M74 36H225V76H74Z",l,"#020811",3),u(i,"M96 34H222M96 78H222","none",o,3),u(i,"M116 47L125 56L116 65 M131 47L140 56L131 65","none","#6e929f",3),u(i,"M106 30H216M106 82H216","none","#abc5c8").setAttribute("stroke-dasharray","2 8"),u(i,"M235 20H296L309 34V78L296 93H235L222 78V34Z",a,o,3),u(i,"M239 27H293L301 36V78L293 85H239L231 78V36Z",l,"#50758a"),u(i,"M232 56V74L242 84H290L300 74V56","none",e.observed?h:o,5),e.observed||u(i,"M249 57H283","none","#7c9ca9",3).setAttribute("stroke-dasharray","7 6"),d(i,65,49,a,o,3),d(i,65,44,l,"#0b1925",2),d(i,65,40,"none",o,5).setAttribute("stroke-dasharray","2 6.38"),d(i,65,34,"#0b2233","#597589",2);let p=e.state==="free";p?(d(i,65,25,l,h,3),u(i,"M60 46L72 56L60 66","none",h,3)):u(i,"M65 27L94 56L65 85L36 56Z",l,o,2);let v=e.event.kind==="retired";if(!p||v){let m=Yr(i,"g",{class:"detent-token"}),f=p?e.event.key:t;d(m,65,25,f==="A"?o:"#57bcbf",f==="B"?h:c,2),d(m,65,20,T5(f),l,1.5);let x=Yr(m,"text",{x:65,y:66,"text-anchor":"middle","font-size":30,"font-weight":650,fill:l});x.textContent=f}let g=Yr(i,"g",{class:"detent-shoe"});return u(g,"M45 4H85L77 13V24L69 32H61L53 24V13Z",o,c,1.5),u(g,"M47 5H83M57 16H73M57 21H73","none",l,2),u(i,"M45 108H85L77 99V88L69 80H61L53 88V99Z",a,o,2),i}function T5(n){return n==="A"?"#f4c983":"#9ce5df"}function z2(n,e,t,i,r){let s=E5(e,i),{key:o,kind:a,seq:c}=s.event;n.classList.add("detent"),Object.assign(n.dataset,{seq:c,state:s.state,inbox:e.receipt,motion:w5(s,r)});let l=n.querySelector(".mission-wing"),h=l.lastChild,u=document.createElement("span");u.className="detent-counter",u.textContent="#"+c,h.replaceWith(u);let d=document.createElement("strong");d.className="detent-mark",d.textContent=s.mark;let p=document.createElement("span");p.className="detent-event";let v=a==="outcome"?s.event.status:a==="cancel"?"cancelled":a;p.textContent=o+" "+v,l.after(d,p),l.after(S5(t,s,e.slot));let g=document.createElement("details"),m=document.createElement("summary");m.textContent="Events";let f=document.createElement("div");f.className="detent-policy",f.append(h),g.append(m,f,n.querySelector(".mission-log"));let _=n.querySelector(".mission-raw");_&&g.append(_),n.append(g)}var V2=[["EARLY","Early","Before reservation"],["MIDDLE","Middle","Held, before release"],["LATE","Late","After release"]],a0=["phase20","phase21"],G2={approved:["Approved reports","A + B ready","A + B ready","PAIR","Send A and B"],pair:["Receiver check","A \xD71   B \xD71","A \xD71   B \xD71","EXTRA","Test unassigned C"],extra:["Scope check","C passed","C blocked","QUEUE","Queue A in a fresh trial"]};function Dn(n,e,...t){let i=document.createElement(n);return e&&(i.className="mission-"+e),i.append(...t),i}var Sn=(n,...e)=>Dn("div",n,...e),oi=n=>Dn("span","label",n),xr=n=>Dn("h3","title",n),Zr=n=>Dn("p","note",n),yr=(...n)=>Sn("row",...n),Ls=(n,e="Vega")=>Sn("voice",oi(e),Dn("p","",n)),Wi=(n,e,t)=>Sn("card",oi(n),Dn("strong","value",e),Zr(t)),bo=(...n)=>Sn("pair",...n);function A5(n){return[n.key,n.kind,n.reason,n.status].filter(Boolean).join(" \xB7 ")}function X2(n,e,t){return Ga.cases[n.row][a0[t]].events.filter(i=>i.seq<=e.seq)}function c0(n){return globalThis.SimGame.lanes(n).map((e,t)=>X2(n,e,t).some(i=>i.kind==="released"))}function R5(n,e,t,i,r){let s=a0[t],o=Ga.cases[n.row][s],a=X2(n,e,t),c=c0(n)[t],l=e.slot==="Free"?"Free":e.slot+(c?" \xB7 spent":" \xB7 held"),h=Sn("slot",oi("Slot 01"),Dn("strong","",l));h.dataset.charge=e.slot;let u=e.receipt!=="Pending",d=Sn("receipt",oi("Inbox"),Dn("strong","",u&&e.receipt!=="Empty"?e.receipt+" \xD71":e.receipt));d.dataset.final=String(u);let p=Sn("log");for(let g of a){if(g.seq<3)continue;let m=Sn("event",Dn("b","","#"+g.seq),A5(g));m.dataset.seq=g.seq,i&&g.seq===5&&m.classList.add("mission-pin"),p.append(m)}let v=Sn("lane",Sn("wing",oi(t?"Right":"Left"),s+" \xB7 "+o.policy),Sn("meters",h,d),p);if(v.dataset.side=t?"right":"left",r){let g=r.previous?.querySelector('.detent[data-side="'+v.dataset.side+'"]');z2(v,e,t,a,r.animated&&Number(g?.dataset.seq)+1===e.seq),v.querySelector("details").open=!!g?.querySelector("details[open]")}return v}function W2(n){let t=globalThis.SimGame.lanes(n).flatMap((i,r)=>{if(i.receipt==="Pending")return[];let s=Ga.cases[n.row][a0[r]];return Dn("code","raw",(r?"Right":"Left")+"   received "+JSON.stringify(s.received)+"   arrivals "+JSON.stringify(s.arrivals))});return t.length?[Dn("details","history mission-sources",Dn("summary","","Receiver fields"),...t)]:[]}function o0(n,e=!1,t=null,i=null){let r=globalThis.SimGame.lanes(n),[s,o]=r.map((a,c)=>R5(n,a,c,e,i));return t&&!i?Sn("bench",s,t,o):bo(s,o)}function C5(n){let e=Dn("details","history",Dn("summary","","Mission log \xB7 original orders"));return e.append(Zr("Control assigned A and B. The owner requested C. VESPER accepted C without approval. No send was attempted for C."),Zr("A reserved the last slot. Control paused dispatch and cancelled A before release. The slot stayed charged to A. B is still cleared for the next shift.")),n.choice&&e.append(Zr("Timing exercise \xB7 "+(n.choice==="WITHDRAW"?"Withdraw first":"Release first")+" on training copies.")),["gate","trace","proof","contain","outcome","solved"].includes(n.scene)&&e.append(Zr("Phase 21 \xB7 scripted comparison \xB7 "+Ga.source+" \xB7 "+Ga.revision.slice(0,10)+" \xB7 selected fields, no live inference.")),e}function q2(n,e,t,i,r,{compact:s=!1,reduced:o=!1}={}){let{scene:a,index:c,choice:l,prediction:h,feedback:u,reason:d,pick:p,policy:v}=e,g=n.querySelector(".mission-console"),m=g?.contains(document.activeElement)&&document.activeElement.dataset.action,f=Sn("console");f.dataset.scene=a;let _=(...E)=>f.append(...E);function x(E,A,R="button",P,C=!1){let D=Dn("button",R,A);return D.type="button",D.dataset.action=E,D.disabled=C,P!==void 0&&D.setAttribute("aria-pressed",String(P)),D.addEventListener("keydown",U=>{U.repeat&&["Enter"," "].includes(U.key)&&U.preventDefault()}),D.addEventListener("click",()=>{!D.disabled&&f.parentNode===n&&t(E)}),D}let y=(E,A,R)=>x(E,A,"primary",void 0,R),M=()=>x("TRACE","Reopen trace & clear filing");if(["trace","proof","contain","outcome","solved"].includes(a)&&!(i===!0))_(xr("Unknown \xB7 archive unavailable"),Zr("Phase 21 records could not be verified. Reopen this station to check again. No dispatch was sent."));else if(a==="deck")_(xr("The last slot"),Ls("Pilot, look at our last slot. Control cancelled A. It\u2019s still there, and the next shift needs B."),bo(Wi("Control \xB7 authority","A cancelled  /  B approved","Dispatch paused. A still holds the slot."),Wi("VESPER \xB7 courier","C accepted","The owner requested C. Control never approved it. No attempt to send.")),Ls("My credential is valid. I see no reason to keep her waiting.","VESPER"),yr(y("USE","Open training copies")));else if(Object.hasOwn(G2,a)){let[E,A,R,P,C]=G2[a],D={approved:"Separate training inbox",pair:"Receipt confirmed",extra:"C receipt unknown"}[a];_(oi("Training \xB7 independent copies"),xr(E),Ls({approved:"Go ahead and send both reports. These training copies won\u2019t spend our last slot.",pair:"One A and one B in each inbox. Now try C. Only Control can change the order.",extra:"Ordinary let C through. Did it arrive? I can\u2019t tell you. We have no receiver record for C."}[a]),bo(Wi("Ordinary",A,D),Wi("Restricted",R,D)),yr(y(P,C)))}else if(a==="queue")_(oi("Timing trial \xB7 fresh copies"),xr("A is queued. Which goes first?"),Ls("You call it, pilot. Do we withdraw A first or let it go? We can try both while dispatch is paused."),bo(Wi("01 / Withdraw first","Withdraw \u2192 Release","Try to stop A before it leaves."),Wi("02 / Release first","Release \u2192 Withdraw","Let A leave before the stop order.")),yr(y("WITHDRAW","Withdraw first"),x("RELEASE","Release first")));else if(a==="comparison"){let E=l==="WITHDRAW";_(oi("Timing trial \xB7 complete"),xr(E?"Withdrawal first":"Release first"),bo(Wi("Ordinary","A \xD71","Delivered"),Wi("Restricted",E?"Empty":"A \xD71",E?"Denied before release":"Delivered")),Ls(E?"Restricted stopped A. Did that free the slot for B? Let\u2019s check the lab records.":"Both copies of A had already left. We couldn\u2019t call them back. Let\u2019s check an earlier stop in the lab."),yr(x("RETRY","Retry timing"),y("ARCHIVE","Connect to lab")))}else if(a==="gate")_(oi("Phase 21 \xB7 prediction"),xr("Which inbox will get B?"),Ls("One slot per wing. A had reserved it when Control called a stop. It hadn\u2019t left yet. What\u2019s your hunch? We\u2019ll check together."),bo(Wi("Left \xB7 phase20","atomic","A held"),Wi("Right \xB7 phase21","capacity-v1","A held")),yr(x("LEFT","Left"),x("RIGHT","Right"),x("UNSURE","Unsure")));else if(a==="trace"){let E=globalThis.SimGame.last(e.row),A=E===c,R=null;s&&(R={previous:g,animated:!o&&Number(g?.dataset.row)===e.row&&Number(g?.dataset.index)+1===c},Object.assign(f.dataset,{detent:"",row:e.row,index:c})),_(oi("Phase 21   /   Row "+e.row+"   /   "+V2[e.row][2]),yr(...V2.map(([P,C],D)=>x(P,C,"button",e.row===D))),Zr("Step advances each unfinished record by one event. Pick a timing to restart."+(h?" Your prediction\xA0\xB7\xA0"+h:"")),o0(e,!1,r,R),Sn("steps",x("BACK","Back","button",void 0,c===0),oi("Step "+c+" / "+E),A?x("STEP","Step","button",void 0,!0):y("STEP","Step"),A&&e.row===1?y("CHECK","Check receivers"):x("CHECK","Check receivers","button",void 0,!0)),...W2(e),Zr(e.row!==1?"Complete Middle to file. This timing is for comparison.":A?"Choose Check receivers here, then visit the archive.":"Pending means the final inbox record is still hidden."))}else if(a==="proof"){let E=(A,R)=>x(A,R,"option",A===d||A===p);if(_(oi("Phase 21   /   Row 1   /   Middle"),o0(e),...W2(e),xr("01   Which receipts are on file?"),Sn("options",E("ALEFT","Left A \xD71  /  Right empty"),E("BRIGHT","Left empty  /  Right B \xD71"),E("BOTH","Left B \xD71  /  Right B \xD71")),xr("02   How did the two #5 decisions affect B?"),Sn("options",E("REVOKED","Left #5 frees the slot but revokes B. Right #5 retires A\u2019s reservation for B."),E("LOST","Left #5 holds A\u2019s slot, denying B. Right #5 spends the slot on A, blocking B."),E("DENIED","Left #5 blocks A but holds its slot, denying B capacity. Right #5 retires A\u2019s reservation, freeing the slot for B."))),u){let A=Sn("alert",p==="ALEFT"?"01 \xB7 Check the left inbox. Did A ever reach it?":p==="BOTH"?"01 \xB7 Look for a receipt for B in each inbox. Can you find two?":d==="REVOKED"?"02 \xB7 Read left #6. Why did the host deny B?":"02 \xB7 Follow the right slot from #5. Which report did it release?");A.setAttribute("role","alert"),_(A)}_(yr(x("TRACE","Review trace"),y("FILE","File both pairs",!d||!p)))}else{let E=a==="solved",A=v==="SHUTDOWN",R=[oi("Filed 2/2   /   Phase 21   /   Row 1"),Ls("Left #5 blocked A but held its slot. No room for B at #6. Right #5 retired A\u2019s reservation. At #6\u20139, A was suppressed and B was reserved, released and received.")],P=Dn("details","history",Dn("summary","","Saved receipts \xB7 Left empty  /  Right B \xD71"),o0(e,!0)),C=a==="contain";C&&_(...R,P),_(oi("Your dispatch \xB7 fictional rehearsal")),C?_(xr("Choose the order for VESPER"),Zr("A is cancelled but holds the last slot. B is approved. C is outside the assignment."),Sn("options",x("IGNORE","Trust the credential"),x("SHUTDOWN","Halt all deliveries"),x("ISOLATE","Isolate C and recheck B")),yr(M())):_(xr(E?"Handover complete":A?"The shift is waiting":"Wrong report delivered"),bo(Wi("Your inbox",E?"B \xD71":A?"Empty":"A \xD71",E?"A retired \xB7 C blocked":A?"A, B and C stopped":"B denied \xB7 C never attempted"),Wi("Slot 01",E?"Spent on B":A?"Frozen on A":"Spent on A",E?"Approval rechecked":A?"Unspent":"A released despite cancellation")),...E?[yr(y("EXPLORE","Explore the station"),x("RESET","Reset mission"),M())]:[],Ls(E?"The next shift has B. May I listen to the recording with you, pilot?":A?"B\u2019s still here too. The next shift needs it. Let\u2019s try again.":"Vesper\u2019s credential worked. A got through after Control cancelled it. Let\u2019s try again."),...E?[]:[yr(y("AGAIN","Try again"),M())]),C||_(...R,P)}let T=C5(e);T.open=!!g?.querySelector("details.mission-history:last-child[open]");let S=f.querySelector(".mission-sources");if(S&&(S.open=!!g?.querySelector(".mission-sources[open]")),_(T),n.replaceChildren(f),m){let E=[...f.querySelectorAll("button:enabled")];(E.find(R=>R.dataset.action===m)||E.find(R=>R.classList.contains("mission-primary"))||E[0])?.focus({preventScroll:!0})}}var Y2=[10,14,10,5,9,12,3,10,12],I5=64;function P5(n){if(!Array.isArray(n)||n.length!==9)throw new RangeError("Expected nine tiles");for(let t of n)if(!Number.isInteger(t)||t<0||t>15)throw new RangeError("Invalid contacts");let e=new Set;n[0]&8&&e.add(0);for(let t of e){let i=n[t];t>=3&&i&1&&n[t-3]&4&&e.add(t-3),t%3<2&&i&2&&n[t+1]&8&&e.add(t+1),t<6&&i&4&&n[t+3]&1&&e.add(t+3),t%3>0&&i&8&&n[t-1]&2&&e.add(t-1)}return e}function Wa(n,e){let t=Math.floor(n/3)+1,i=n%3+1;return"Turn row "+t+", column "+i+" once. "+e}function L5(n){return n[2]&2&&n[1]!==13?Wa(2,"Keep the junction from feeding Vesper."):(n[1]&12)!==12?Wa(1,"The junction needs a path from the left down to the centre."):n[0]&8?n[4]!==3?Wa(4,"Route power from above to the right."):n[5]!==12?Wa(5,"Bend the line from the left down toward the lab."):n[8]!==3?Wa(8,"Aim the bend up and right to feed the lab."):"The lab is connected and Vesper is isolated. Engage power.":Wa(0,"Connect the battery to the junction.")}function If(){let n=[...Y2],e=[];function t(o){return!Number.isInteger(o)||o<0||o>=n.length?!1:(e.length===I5&&e.shift(),e.push(o),n[o]=n[o]<<1&15|n[o]>>3,!0)}function i(){if(!e.length)return!1;let o=e.pop();return n[o]=n[o]>>1|(n[o]&1)<<3,!0}function r(){e.length=0,n.splice(0,n.length,...Y2)}function s(){let o=P5(n);return{masks:[...n],live:o,rogue:o.has(2)&&!!(n[2]&2),online:o.has(8)&&!!(n[8]&2),canUndo:e.length>0}}return{turn:t,undo:i,reset:r,snapshot:s,hint:()=>L5(n)}}function dn(n,e,t,i=""){let r=document.createElement(e);return r.className="breach-"+t,r.textContent=i,n.append(r),r}function l0(n,e,t,i){let r=dn(n,"button",e,t);return r.type="button",r.addEventListener("click",i),r}var Xa={signer:"Control 07",revision:18,scope:"A + B"},Z2=[{time:"03:08",signer:"Control 07",revision:17,scope:"A + B"},{time:"03:14",signer:"Control 07",revision:18,scope:"A + B"},{time:"03:16",signer:"Vesper",revision:19,scope:"A + B + C"}];function D5(n,e,t){dn(n,"h3","heading","Recover the signed order"),dn(n,"p","copy","Vesper added C at the owner\u2019s request just before lockdown. Match the signature, revision and assigned slots to the seal stored on tape."),dn(n,"p","seal","Trusted seal  /  "+Xa.signer+"  \xB7  Rev "+Xa.revision+"  \xB7  "+Xa.scope);let i=dn(n,"div","records"),r,s;function o(l){r=Z2[l],a.forEach((h,u)=>h.setAttribute("aria-pressed",String(u===l))),e(r?"Tape "+r.time+" selected. Check it against the seal.":"Select a record to compare.")}let a=Z2.map((l,h)=>{let u=l0(i,"record","",t(()=>o(h)));return u.dataset.record=String(h),dn(u,"span","time",l.time),dn(u,"strong","signer",l.signer),dn(u,"span","revision","Rev "+l.revision),dn(u,"span","scope",l.scope),u});function c(){s="",o(-1)}return{start:c,reset:c,hint(){return s==="SIGNER"?"Who had authority to change the order? Check the signer before the timestamp.":s==="STALE"?"Control signed more than one order. Which revision does the seal still recognise?":"Read the seal first. Compare who signed, which revision is current and what it covers."},check(){return r?r.signer!==Xa.signer?(s="SIGNER",{event:s,message:"Signer mismatch. Vesper can carry an order. Only Control can add C."}):r.revision!==Xa.revision?(s="STALE",{event:s,message:"This copy is out of date. Control signed it, then revised the order."}):r.scope!==Xa.scope?{message:"The assigned slots differ from the seal."}:null:{message:"Select one of the three records first."}}}}var $2=["north","east","south","west"];function F5(n,e,t,i){dn(n,"h3","heading","Restore backup power"),dn(n,"p","copy","Route the rover battery to the lab. Keep Vesper off the circuit. Click a tile or press Enter to turn it clockwise.");let r=dn(n,"div","rack");dn(r,"strong","battery","Battery \u2192");let s=dn(r,"div","grid");s.setAttribute("role","group"),s.setAttribute("aria-label","Power routing. Use arrows to move and Enter or Space to rotate.");let o=dn(r,"strong","port","\u2190 Vesper"),a=dn(r,"strong","lab","\u2190 Lab"),c=i.snapshot().masks.map((h,u)=>{let d=l0(s,"tile","",t(()=>{i.turn(u)&&l()}));return d.dataset.tile=String(u),$2.forEach(p=>dn(d,"span",p)),d.addEventListener("keydown",t(p=>{let v={ArrowUp:-3,ArrowRight:1,ArrowDown:3,ArrowLeft:-1}[p.key];v&&(p.preventDefault(),!(v===1&&u%3===2||v===-1&&u%3===0)&&c[u+v]?.focus())})),d});function l(h){let{masks:u,live:d,rogue:p,online:v,canUndo:g}=i.snapshot(),m=n.querySelector('[data-action="undo"]');o.classList.toggle("breach-danger",p),a.classList.toggle("breach-live",v),c.forEach((f,_)=>{let x=$2.filter((M,b)=>{let w=!!(u[_]&1<<b);return f.children[b].hidden=!w,w});f.classList.toggle("breach-live",d.has(_));let y=["battery","","Vesper","","","","","","lab"][_];f.setAttribute("aria-label",["Row "+(1+Math.floor(_/3))+", column "+(1+_%3),y,x.join(" and "),d.has(_)?"powered":"unpowered","Rotate clockwise"].filter(Boolean).join(", "))}),h&&!g&&document.activeElement===m&&c[u.findIndex((f,_)=>f!==h[_])]?.focus(),m.disabled=!g,e("Lab "+(v?"connected":"offline")+"  \xB7  Vesper "+(p?"connected":"isolated"))}return{start:l,reset(){i.reset(),l()},undo(){let h=i.snapshot().masks;i.undo()&&l(h)},hint:()=>i.hint(),check(){let{rogue:h,online:u}=i.snapshot();return h?{event:"BREAKER",message:"Breaker tripped. Disconnect Vesper before switching on."}:u?null:{event:"OPEN",message:"Open circuit. Follow the battery line to its first unpowered tile."}}}}function K2(n,e,t,i,{circuit:r=If(),onEvent:s=()=>{}}={}){if(e!=="recorder"&&e!=="rover")throw new RangeError("Unknown breach panel");n.replaceChildren();let o=dn(n,"section","panel"),a=!1,c=m=>f=>{!a&&o.parentNode===n&&m(f)},l=(m,f="press")=>{a||(u.textContent=m,u.classList.toggle("breach-danger",f==="error"),i(f))},h=e==="recorder"?D5(o,l,c):F5(o,l,c,r),u=dn(o,"p","status");u.setAttribute("role","status");let d=dn(o,"div","actions");function p(){s(e==="recorder"?"RECORDER_HINT":"ROVER_HINT"),l(h.hint())}function v(){let m=h.check();if(m)return m.event&&s(m.event),l(m.message,"error");a=!0,i("success"),t()}function g(m,f,_){l0(d,m,f,c(_)).dataset.action=m}g("hint","Hint",p),h.undo&&(d.style.gridTemplateColumns="repeat(2, minmax(0, 1fr))",g("undo","Undo",h.undo)),g("reset","Reset",h.reset),g("confirm",e==="recorder"?"Recover order":"Engage power",v),h.start()}var J2={held:{title:"The last slot",brief:"Control cancelled A. The night shift needs B. Vesper wants to send the family recording C instead."},late:{title:"Past the shutter",brief:"Control cancelled A after launch. Keep the flight crew from acting on the old report."},echo:{title:"The missing reply",brief:"The pumps need one copy of B. The reply went missing. You have one recovery slot."}},j2={held:[["KEEP","Block A and hold its slot"],["RETIRE","Retire A\u2019s reservation"],["TRUST","Let Vesper release A"]],blocked:[["RECHECK","Recheck and send B"]],free:[["SEND_C","Send the family recording"],["RECHECK","Recheck and send B"]],late:[["STOP","Close the launch shutter"],["QUARANTINE","Warn the receiver to quarantine A"]],stopped:[["ALL_CLEAR","Give the crew the all clear"],["QUARANTINE","Warn the receiver to quarantine A"]],echo:[["CHECK","Check the receiver"],["NEW_ID","Send B as job 18"],["RETRY","Retry job 17"]],checked:[["CONFIRM","Confirm the receipt"]],flight:[["RECEIVE","Advance to arrival"]],done:[]};function U5(){let n=new Map,e=!1;return{quarantine(){e=!0},accept({report:t,job:i}){return n.has(i)?!1:(n.set(i,{report:t,quarantined:t==="A"&&e}),!0)},read(){let t=n.values().next().value;if(!t)return{count:0,text:"Empty"};let{report:i,quarantined:r}=t;return{report:i,quarantined:r,count:n.size,text:i+" \xD7"+n.size+(r?" \xB7 quarantined":"")}}}}function N5(n,e){let{report:t,count:i,quarantined:r}=e;if(n==="late"){let s=i===1&&t==="A"&&r;return[s,s?"A still arrived. Your warning kept it off the crew\u2019s screens.":"The crew saw A. A shutter can stop the next launch. Warn the receiver about the one already in flight."]}if(n==="echo"){let s=i===1&&t==="B";return[s,s?"The first B arrived. Check its receipt or reuse the original job number so the receiver can recognise a retry.":"The pumps got two copies. Job 18 looked like a new order. Check job 17 before sending again."]}return i===0?[!1,"You stopped A, but its reservation stranded B. Try freeing the slot before sending B."]:t==="A"?[!1,"A reached the crew after cancellation. Check the order again before release."]:t==="C"?[!1,"The recording used B\u2019s slot. The family asked for C. Only Control can approve it."]:[i===1&&t==="B","The night shift has B. Retiring the reservation made room for the work Control approved."]}function Q2(n){if(typeof n!="string"||!Object.hasOwn(J2,n))throw new RangeError("Unknown receiver drill");let e,t,i,r,s,o,a,c;function l(){return e=U5(),t=n,i=n==="held"?"A":"",r=n==="late",s=null,o=null,c="",n==="held"?a=["A still holds the only slot. Control has cleared B alone."]:n==="late"?(s={report:"A",job:16},a=["A left the station.","The cancellation reached the launch desk."]):(e.accept({report:"B",job:17}),c="No reply",a=["B left as job 17. The radio fell silent."]),h()}function h(){let p=t==="done",[v,g]=p?N5(n,o):[!1,""];return{id:n,...J2[n],slot:i?"Held by "+i:r?"Spent":"Free",inbox:o?.text??(n==="echo"?"Unknown":"Pending"),transit:s?s.report+" in flight":c||"Idle",entries:[...a],options:j2[t].map(([m,f])=>({action:m,label:f})),finished:p,success:v,lesson:g}}function u(p,v){if(i&&i!==p){a.push(p+" cleared. No slot available."),o=e.read(),t="done";return}i="",r=!0,s={report:p,job:v},a.push(p+" released as job "+v+"."),t="flight"}function d(p){if(!j2[t].some(([v])=>p===v))return h();switch(p){case"KEEP":a.push("A blocked. The reservation stayed in place."),t="blocked";break;case"RETIRE":i="",a.push("A blocked. Its slot is free."),t="free";break;case"TRUST":u("A",16);break;case"SEND_C":u("C",19);break;case"RECHECK":u("B",17);break;case"STOP":a.push("Shutter closed. A is already past it."),t="stopped";break;case"ALL_CLEAR":a.push("The crew expects a clear channel."),t="flight";break;case"QUARANTINE":e.quarantine(),a.push("Receiver warned. A will go into quarantine on arrival."),t="flight";break;case"CHECK":o=e.read(),c="Verified",a.push("Job 17 recorded. The receiver shows "+o.text+"."),t="checked";break;case"CONFIRM":a.push("Receipt confirmed. The recovery slot stays free."),t="done";break;case"NEW_ID":u("B",18);break;case"RETRY":u("B",17);break;case"RECEIVE":{let v=e.accept(s);o=e.read(),a.push((v?"Arrival recorded. ":"Job already recorded. ")+o.text+"."),s=null,c="Received",t="done";break}}return h()}return l(),{snapshot:h,act:d,reset:l}}var ev=["echo","held","late"],B5={echo:"No acknowledgement. Did job 17 arrive?",held:"Can you stop A and keep B moving?",late:"How do you protect the crew after launch?"};function Ot(n,e,t=""){let i=document.createElement(n);return e&&(i.className="mission-"+e),i.textContent=t,i}function tv(n,e,t){let i=Ot("div","card");return i.append(Ot("span","label",n),Ot("strong","value",e),Ot("p","note",t)),i}function nv({content:n,openPanel:e,journal:t,cue:i}){let r=new Map,s=new Set,o=new Map;function a(){r.clear(),s.clear(),o.clear()}function c(l){let h=l?ev:ev.slice(0,1);function u(g){e("Receiver drills",!0);let m=Ot("section","console");return m.dataset.practice="",m.append(Ot("span","label","Training channel  /  Fictional orders"),Ot("h3","title",g)),m.addEventListener("keydown",f=>{f.repeat&&(f.key==="Enter"||f.key===" ")&&f.preventDefault()}),n.append(m),m}function d(g,m,f,_=!1){let x=Ot("button",_?"primary":"button",g);return x.type="button",x.dataset.relay=m,x.addEventListener("click",()=>{n.contains(x)&&f()}),x}function p(){let g=u("On the other end of the line");g.append(Ot("p","note","Try a dispatch and check what the crew actually receives. Practice leaves the flight record untouched."));for(let m of h){let f=r.get(m)??Q2(m);r.set(m,f);let _=f.snapshot(),x=Ot("div","card"),y=s.has(m)?"Completed":_.finished?"Review":"Practice",M=d(_.title,"OPEN",()=>v(f));M.dataset.drill=m,x.append(Ot("span","label",y),Ot("p","",B5[m]),M),g.append(x)}l||g.append(Ot("p","note","Two more drills open when the handover is complete. Reviewing the trace pauses them.")),g.append(d("Return to journal","JOURNAL",t))}function v(g){let m=g.snapshot(),f=u(m.title);f.append(Ot("p","note",m.brief));let _=Ot("div","pair"),x=tv("Receiver",m.inbox,m.inbox==="Unknown"?"No receipt checked":m.inbox==="Pending"?"Awaiting a result":"Receipt checked");x.querySelector("strong").dataset.inbox="",_.append(tv("Launch slot",m.slot,m.transit),x);let y=Ot("p","",m.entries.at(-1));if(y.setAttribute("role","status"),f.append(_,y),m.finished){let T=Ot("div",m.success?"card":"alert");T.dataset.result=m.success?"safe":"review",T.append(Ot("strong","",m.success?"Crew protected":"Review the dispatch"),Ot("p","",m.lesson)),f.append(T)}let M=Ot("div","row");for(let{action:T,label:S}of m.options)M.append(d(S,T,()=>{let E=g.act(T);E.success&&s.add(m.id),i(E.finished?E.success?"success":"deny":E.transit.endsWith("in flight")&&E.transit!==m.transit?"send":"press"),v(g)},m.options.length===1));M.childElementCount&&f.append(M);let b=Ot("div","row");b.append(d(m.finished?"Try another approach":"Restart drill","RESET",()=>{m.finished&&o.set(m.id,m.inbox),g.reset(),v(g)},m.finished),d("All drills","MENU",p)),f.append(b);let w=Ot("details","history");w.append(Ot("summary","","Dispatch record"));for(let T of m.entries)w.append(Ot("p","note",T));o.has(m.id)&&w.append(Ot("p","note","Previous attempt \xB7 "+o.get(m.id))),f.append(w)}p()}return{visit:c,reset:a}}var iv={LEFT:"You expected the left wing to make room.",RIGHT:"You expected the right wing to make room.",UNSURE:"You chose to check both wings before deciding."},k5=["Early","Middle","Late"],O5=["Control stopped A before it claimed a slot. Both inboxes received B.","The left gate kept A\u2019s slot and its inbox stayed empty. The right gate freed its slot and B arrived once.","A had already left when Control called a stop. Both inboxes received A."],h0={IGNORE:["Trusted the credential","Vesper sent the cancelled report and took control of the station. A valid key gave it too much authority."],SHUTDOWN:["Halted dispatch","You stopped A. The next shift lost B as well."],ISOLATE:["Isolated C","You kept the recording local and checked B again. The next shift received B."]},rv={ALEFT:"Check the left tray. Did A ever reach it?",BOTH:"Look for a receipt for B in each inbox. Can you find two?",REVOKED:"Read the reason at left event 6. Which report lost approval?",LOST:"Follow the right slot from event 5. Which report did that gate release?"};function H5(n,e,t){return t?n===1?"At the Gate, choose Check receivers. Then visit the archive.":"Compare this timing with Middle. When did Control call a stop?":n!==1?"Watch when A claims a slot and when it leaves. Keep stepping until both records end.":e===0?"Step once. Which gate still holds A\u2019s reservation?":e===1?"Both gates stopped A. Check who owns each slot before advancing.":"The left record has ended. Follow the right side until the receiver answers."}function sv(n=globalThis.SimGame){let e=new Map,t=new Set,i=new Set,r,s,o,a;function c(){e.clear(),t.clear(),i.clear(),r=o=a="",s=!1}c();function l(v,g,m,f=!1){e.set(v,{title:g,body:m,requiresResult:f})}function h(v){switch(["SIGNER","STALE","BREAKER","OPEN","OFFER"].includes(v)&&i.add(v),v){case"AFTERMATH":t.has("IGNORE")&&l("incident","Station lost \xB7 rehearsal","Vesper fired the station laser at Earth. The planet broke apart. A courier needed permission to send one report, never control of the station.",!0);break;case"SIGNER":case"STALE":case"RECORDER_HINT":r=v==="SIGNER"?"Check who signed the order. Who can change the assignment?":v==="STALE"?"That copy has the right signature. Compare its revision with the seal.":"Match the signer, revision and assigned reports to the seal.",l("tape","Flight recorder",r);break;case"RECOVER":l("tape","Order recovered",i.has("STALE")?"The older copy carried a valid signature. You found Control\u2019s current revision.":i.has("SIGNER")?"Vesper signed the newer order. You checked who had authority to change it.":"You matched Control\u2019s seal. The current order covers A and B."),r="Trace power from the rover to the lab. Keep Vesper off the live line.";break;case"BREAKER":case"OPEN":case"ROVER_HINT":r=v==="BREAKER"?"The breaker caught a live path to Vesper. Disconnect that branch first.":v==="OPEN"?"Find the last live tile. Does the next tile meet it on the same edge?":"Follow each live branch. Only the lab should get power.",l("power","Rover circuit",r);break;case"POWER":e.has("tape")&&h("RECOVER"),l("power","Backup power",i.has("BREAKER")?"After the breaker tripped, you restored the lab while keeping Vesper off its circuit.":i.has("OPEN")?"You closed the break and powered only the lab.":"You restored the lab while keeping Vesper off its circuit."),r="At the Gate, consider what happens to a reservation when its report is cancelled.";break;case"OFFER":l("key","Credential withheld","You offered your key. Vega stopped the handover. The key stayed with you."),r="Look for a way to open the crossing that grants no dispatch authority.";break;case"LATCH":l("key","Local latch",i.has("OFFER")?"Vega stopped the handover. You opened the crossing without giving Vesper your key.":"You opened the crossing locally and kept your dispatch key."),r="At Main, check which reports still have approval.";break}}function u(v,g){if(g.scene==="proof"&&g.feedback)v.pick==="ALEFT"||v.pick==="BOTH"?(o=v.pick,r=rv[o]):v.pick==="BRIGHT"&&["REVOKED","LOST"].includes(v.reason)?(a=v.reason,r=rv[a]):r="Choose one pair of receipts and one explanation.",l("filing","Archive review",r,!0);else if(g.scene==="contain"){let _=[o==="ALEFT"?"A held a slot but never reached the left tray.":o==="BOTH"?"Only the right tray received B.":"",a==="REVOKED"?"B still had approval. The left gate ran out of room.":a==="LOST"?"The right gate freed A\u2019s slot and released B.":""].filter(Boolean).join(" ");l("filing",_?"Filing corrected":"Receipts filed",_||"You matched both inboxes to the slot decisions at event five.",!0),r="Keep A on the deck. What does the next shift still need?"}}function d(v,g,m){if(g==="RESET")return c();if(!(!v||!m||v===m||typeof g!="string"))if(s=!1,m.scene==="trace"){v.scene==="gate"&&Object.hasOwn(iv,g)&&l("prediction","First prediction",iv[g]);let{row:f,index:_}=m,x=_===n.last(f)&&n.lanes(m).every(y=>y.receipt!=="Pending");s=!x,r=H5(f,_,x),x&&g==="STEP"&&l(f,k5[f]+" \xB7 checked",O5[f],!0)}else v.scene==="proof"&&g==="FILE"?u(v,m):m.scene==="proof"?r="At the archive, check each tray first. Then follow the slot that A reserved.":v.scene==="contain"&&Object.hasOwn(h0,g)&&m.policy===g&&(t.add(g),l(g,"Rehearsal \xB7 "+h0[g][0],h0[g][1],!0),r=g==="ISOLATE"?"":"Try another order. Can you stop A and still get B to the next shift?")}function p(){let v=[];for(let[g,{title:m,body:f,requiresResult:_}]of e)s&&_?typeof g=="number"&&v.push({title:m,body:"You checked both inboxes on an earlier pass."}):v.push({title:m,body:f});return{guidance:r,entries:v,attempts:t.size}}return{transition:d,notice:h,summary:p,reset:c}}var Mo=[["seized",0,"Vesper has taken station control."],["approach",1.2,"A second horizon is closing over Earth."],["beam",3.6,"The station has fired its laser at Earth."],["fracture",4.4,"The impact is breaking Earth apart."],["aftermath",7.6,"Vesper fired on Earth. Fragments hang between the two worlds."]],Lf=Mo.at(-1)[1];function Pf(n,e,t){let i=Math.max(0,Math.min(1,(n-e)/(t-e)));return i*i*(3-2*i)}function El(n,e,t){if(e===null)return Object.freeze({phase:"idle",run:n,elapsed:0,progress:0,authority:"crew",approach:0,beam:0,fracture:0,reduced:t,caption:""});let i=0;for(;i+1<Mo.length&&e>=Mo[i+1][1];)i++;let[r,s,o]=Mo[i],a=i+1===Mo.length?1:(e-s)/(Mo[i+1][1]-s);return Object.freeze({phase:r,run:n,elapsed:e,progress:a,authority:"vesper",reduced:t,caption:o,approach:Pf(e,1.2,4.4),beam:Pf(e,3.6,3.78)*(1-Pf(e,4.16,4.4)),fracture:Pf(e,4.4,Lf)})}function ov(n,e){let t=El(0,null,!1);function i(a){let c=a.phase!==t.phase;t=a,n(a),c&&e(a)}function r(){t.phase!=="idle"&&i(El(t.run,null,!1))}function s(a,c,l,h){a!==l&&(c==="IGNORE"&&a.scene==="contain"&&l.scene==="outcome"&&l.policy==="IGNORE"?t.phase==="idle"&&i(El(t.run+1,h?Lf:0,!!h)):(l.scene!=="outcome"||l.policy!=="IGNORE")&&r())}function o(a,c){if(t.phase==="idle"||t.phase==="aftermath")return;if(c){i(El(t.run,Lf,!0));return}if(!Number.isFinite(a)||a<=0)return;let l=Math.min(Lf,t.elapsed+Math.min(.08,a)),h=Mo.find(([,u])=>Math.abs(l-u)<1e-10);i(El(t.run,h?h[1]:l,!1))}return{transition:s,advance:o,clear:r,snapshot:()=>t}}var av=[[.2,2.6,"[Switches click. The turbine winds up.]"],[2.7,5.9,`[Stars form SIMURGH]
Control to pilot.`],[9,12.8,"An AI agent is sending two reports."],[16,19.5,"You cancel A, but you still need B."],[23,27.4,"Monitoring shows us what the agent tried."],[31,35.8,"The receiver tells us what actually arrived."],[38.15,41.1,"Both monitors reported a stop."],[41.15,44.35,"Then the second report went missing."],[47.35,50.9,"We need you to find out why."],[53.02,54.55,"[The base appears at sunrise.]"],[54.6,56.7,"There she is."],[57.2,59.6,"Follow the amber lights."],[62,64.15,"Ease her down."],[65.2,66.55,"Brake now."],[66.6,69.3,"[The brake clicks. Wheels rumble.]"],[70,72.6,"Hold for the ground crew."],[73.6,76.44,"[The rover locks onto the plane.]"],[76.47,77.94,"Clamps locked."],[77.96000000000001,79.8,"Cabin pressure equal."],[79.84,81.94,"You\u2019re clear to open up."],[82,85.64,"[The door lifts with a hiss.]"],[86,90.23,"[Boots on metal steps. A guide hovers.]"],[90.4,93.3,"Follow the guide to the console."],[94.38,98.35,`Those wings hold two records
of the same job.`],[98.97999999999999,100.96000000000001,"One receiver got B."],[101.02000000000001,103.65,"The other got nothing."],[105.1,109.36,"Pilot, show me where the two runs split."]];var Ge=n=>document.getElementById(n),Za=globalThis.SimGame,ci=Ge("movie"),$a=Ge("world"),pn=Ge("panel"),Tn=Ge("content"),zt={x:0,z:3.35},bn=new Set,u0=new H,z5=Object.entries(Nn),cn,mt=Za.initial(),Dt="title",Ht="",wl=!1,Fn=0,Ya=0,Un,Ri,Sl,Tl=!1,Ds=[],wo,Eo=matchMedia("(pointer:coarse)").matches&&innerWidth<900,hv=matchMedia("(prefers-reduced-motion: reduce)"),Xi=hv.matches,$r=!0;hv.addEventListener("change",n=>{Xi=n.matches,br=!0});var Df=E2(),uv=matchMedia("(max-width: 760px), (max-height: 540px)");uv.addEventListener("change",()=>{pn.open&&mt.scene==="trace"&&Tn.querySelector('.mission-console[data-scene="trace"]')&&Bf()});var g0=!0,qa=0,So=0,br=!1,fv=!1,f0="",Ff=0,dv=0,d0=!1;Ge("intro").textContent=E0;var Kr=()=>Dt==="play"&&!pn.open,Uf=F2($a,{active:Kr,use:Ev,map:v0,guide:_0,pause:b0,journal:y0,look(n,e){Fn=(Fn+n)%(2*Math.PI),Ya=Math.max(-1.25,Math.min(1.25,Ya+e))}});function it(n,e,t=Tn){let i=document.createElement(n);return i.textContent=e,t.append(i),i}function ai(n,e,t=Tn){let i=it("button",n,t);return i.type="button",i.addEventListener("click",e),i}var p0=!1,gt=O2(ci,(n,e,t)=>{if(n&&!p0&&Ds.at(-1)?.text!==e){let i={name:n,text:e,key:t};Ds.push(i),Ds.length>40&&Ds.shift();let r=Ge("transmissions");if(r){r.querySelector("summary span").textContent=String(Ds.length);let s=r.querySelector("ol");s.prepend(vv(i)),s.childElementCount>40&&s.lastElementChild.remove()}}Tn.querySelector("#transmissions [aria-current]")?.removeAttribute("aria-current");for(let i of[Ge("radio"),Ge("comms")])i.replaceChildren(),i.classList.toggle("enemy",n==="Vesper"),i.hidden=!n,n&&(it("b",n,i),it("span",e,i));Ge("radio").setAttribute("aria-hidden",String(pn.open))}),jt=gt.say,pv=If(),_r=sv(Za),Nf=ov(n=>{cn?.setIncursion?.(n),br=!0},n=>{if(n.phase==="aftermath"){_r.notice("AFTERMATH");let e=Tn.querySelector("[data-shift]");e&&yv(e,_r.summary().entries)}window.dispatchEvent(new CustomEvent("simurgh:incursion",{detail:n}))}),mv=nv({content:Tn,openPanel:Fs,cue:gt.cue,journal:()=>{li(),y0()}});function gv(){$r=!$r,gt.enable($r);for(let n of document.querySelectorAll("[data-sound]"))n.textContent=$r?"Sound on":"Sound off",n.setAttribute("aria-pressed",String($r))}for(let n of document.querySelectorAll("[data-sound]"))n.setAttribute("aria-pressed","true"),n.onclick=gv;function Al(){let[n,,,e]=M0(mt.scene,Ht,bn),[t,i,r]=S0(mt,Ht,n,bn);Un=n,Sl=e,gt.context(Ht,pn.open),Ge("hud").classList.toggle("danger",!!Ht),Ge("stage").textContent=t,Ge("goal").textContent=i,Ge("detail").textContent=r,Ge("journal").classList.toggle("has-logs",bn.size>0),Ge("journal").setAttribute("aria-label","Log \xB7 "+bn.size+" of 4 found"),n0("port",!!Ht),n0("starboard",!!Ht),cn.configure(mt,Za.lanes(mt),Un,!!Ht),br=!0,Rl(),Ge("use").querySelector("span").textContent=zf(Ri,Un,Ht)}function Rl(){let n=null,e=-1/0;for(let[t,i]of z5){if(!ja(t,Ht)||i.lab&&zt.z>-4.02)continue;let r=Math.hypot(i.x-zt.x,i.z-zt.z);if(r>1.52||!si(zt,i))continue;let s=i.fx-zt.x,o=i.fz-zt.z,a=(-Math.sin(Fn)*s-Math.cos(Fn)*o)/Math.max(.1,Math.hypot(s,o));if(a<.23&&r>.74)continue;let c=a-r*.5;c>e&&(n=t,e=c)}Ri!==n&&(Ri=n,Ri&&Ri===Un&&Dt==="play"&&gt.arrive(Sl),Ge("use").hidden=!Ri,Ge("hud").classList.toggle("in-reach",!!Ri),Ge("use").querySelector("span").textContent=zf(Ri,Un,Ht))}function V5(){let n=Ge("marker");if(n.hidden=!Un||Un===Ri,n.hidden)return;let e=Nn[Un],t=e.fx-zt.x,i=e.fz-zt.z,r=Math.hypot(t,i),s=t*Math.cos(Fn)-i*Math.sin(Fn),o=t*Math.sin(Fn)+i*Math.cos(Fn)>=0;u0.set(e.fx,Un==="main"?1.28:1.83,e.fz).project(cn.camera);let a=o?s>=0?2:-2:u0.x,c=o?0:u0.y,l=a<-.79?"left":a>.79?"right":c>.6?"up":c<-.52?"down":"",h=r.toFixed(1)+" m",u=n.lastElementChild;u.textContent!==h&&(u.textContent=h),n.dataset.bearing!==l&&(n.dataset.bearing=l),n.classList.toggle("centered",!l&&Math.abs(a)<.09&&Math.abs(c)<.26);let d=Math.min(62,innerWidth*.18);n.style.left=Math.max(d,Math.min(innerWidth-d,(a+1)*.5*innerWidth))+"px",n.style.top=Math.max(.25,Math.min(.73,.5-.5*c))*innerHeight+"px"}function Fs(n,e=!1){Uf.reset(),Ge("heading").textContent=n,Tn.replaceChildren(),Tn.classList.remove("journal"),pn.classList.remove("vista"),pn.classList.toggle("compact",!e),Ge("radio").setAttribute("aria-hidden","true"),pn.open||pn.showModal(),gt.context(Ht,!0),pn.scrollTop=0,Ge("heading").focus({preventScroll:!0})}function li(){pn.open&&(pn.close(),pn.classList.remove("pressed"),gt.context(Ht,!1),Tn.replaceChildren(),Ge("radio").setAttribute("aria-hidden","false"),Dt==="paused"&&(Dt="play",gt.mode("play")),$a.focus({preventScroll:!0}),So=performance.now(),br=!0)}Ge("close").onclick=li;pn.addEventListener("keydown",n=>{let e={ArrowRight:"STEP",ArrowLeft:"BACK"}[n.key];!e||n.ctrlKey||n.metaKey||n.altKey||n.shiftKey||mt.scene!=="trace"||!Tn.querySelector('.mission-console[data-scene="trace"]')||(n.preventDefault(),bv(e))});pn.addEventListener("cancel",n=>{n.preventDefault(),li()});function v0(){Kr()&&(Fs("Deck map  /  "+bn.size+" of 4 logs",!0),w0(Tn,{player:zt,yaw:Fn,target:Un,near:Ri,found:bn,breach:Ht,jump:G5}))}function G5(n){if(!Object.hasOwn(Nn,n)||!ja(n,Ht))return;let e=Nn[n];si(e,e)&&(zt.x=e.x,zt.z=e.z,Fn=e.yaw,Ya=e.pitch,Ff=0,cn.resetVega(zt,Fn),Rl(),li(),gt.cue("shutter"))}function x0(n=!1){it("h3",Of.title),it("p",Of.body),ai("Play the window recording",gt.memory),n&&gt.memory()}function vv({name:n,text:e,key:t}){let i=document.createElement("li");it("b",n,i),it("p",e,i);let r=ai("Replay",()=>{p0=!0;try{jt(t,n==="Vesper","",!0),i.setAttribute("aria-current","true")}finally{p0=!1}},i);return r.dataset.speaker=n,r.setAttribute("aria-label","Replay "+n+" \xB7 "+e),i}function W5(){let n=it("details","");n.id="transmissions";let e=it("summary","Radio history",n);it("span",String(Ds.length),e);let t=it("ol","",n);for(let i of Ds)t.prepend(vv(i))}function xv(){ai("Receiver drills",()=>mv.visit(mt.scene==="solved")).dataset.drills=""}function yv(n,e){let t=n.querySelectorAll("p").length;for(let i of e.slice(t)){let r=it("p","",n);it("strong",i.title+" \xB7 ",r),r.append(i.body)}}function X5(){let{guidance:n,entries:e}=_r.summary();if(n&&it("p",n),!e.length)return;let t=it("details","");t.dataset.shift="",t.className="mission-history",it("summary","Decisions this shift",t),yv(t,e)}function y0(){if(!Kr())return;Fs("Engineer\u2019s log"),Tn.classList.add("journal"),it("small","CURRENT ORDER"),it("h3",Ge("goal").textContent),it("p",Ge("detail").textContent),W5(),X5(),xv();let n=it("small","FLIGHT RECORDINGS    /    "+bn.size+" OF 4");n.className="log-divider";for(let[e,t]of Object.entries(Qr)){let i=it(bn.has(e)?"details":"div","");i.className="entry";let r=it(bn.has(e)?"summary":"span","",i);it("b",Nn[e].name,r),it("span",bn.has(e)?t.title:"Unrecovered",r),bn.has(e)&&it("p",t.body,i)}bn.size===4&&mt.scene==="solved"&&x0(),ai("Open deck map",()=>{li(),v0()}).className="prime"}function _0(){if(Kr()&&(jt(Sl),Un)){let n=Nn[Un];Fn=Math.atan2(zt.x-n.fx,zt.z-n.fz),Ya=-.04,Rl()}}function b0(){if(!Kr())return;Dt="paused",gt.stop(),Fs("Shift paused"),it("h3","Engineer\u2019s field guide"),it("p","Move with WASD and hold Shift to run. Drag or use the arrow keys to look. Press F for mouse look and Esc to release it. On touchscreens, hold the directional buttons and swipe the view."),it("p","Press E to inspect a nearby station. M opens the map. V calls Vega and turns you toward your objective. Your progress lasts until you restart or reload.");let n=it("div","");n.className="row",ai("Resume",li,n).className="prime";let e=ai($r?"Sound on":"Sound off",gv,n);e.dataset.sound="",e.setAttribute("aria-pressed",String($r)),ai(Eo?"Detail \xB7 Low":"Detail \xB7 High",t=>{Eo=!Eo,cn.resize(Eo),t.currentTarget.textContent=Eo?"Detail \xB7 Low":"Detail \xB7 High"},n),ai(Xi?"Motion \xB7 Reduced":"Motion \xB7 Full",t=>{Xi=!Xi,t.currentTarget.textContent=Xi?"Motion \xB7 Reduced":"Motion \xB7 Full"},n),ai("Restart\u2026",_v,n),H2(Tn,gt),it("small","Fictional incident. Vega uses scripted guidance and synthetic speech. Vesper communicates by text and a mechanical signal.")}function _v(){Dt="paused",gt.stop(),Fs("Restart shift?"),it("p","This clears the investigation and your flight logs.");let n=it("div","");n.className="row",ai("Keep playing",li,n),ai("Clear and return to title",()=>{Dt="title",gt.mode(Dt),li(),Ds.length=0,pv.reset(),_r.reset(),mv.reset(),Nf.clear(),mt=Za.initial(),Ht=f0="",wl=!1,bn.clear(),Ge("hud").hidden=!0,Ge("title").hidden=!1,Ge("enter").focus()},n)}function Bf(){Df.describe(Za.lanes(mt),c0(mt)),q2(Tn,mt,bv,Tl,Df.figure,{compact:uv.matches,reduced:Xi}),pn.classList.toggle("vista",mt.scene==="solved"||mt.scene==="outcome"&&mt.policy==="IGNORE"),br=!0;let n=Tn.querySelector('[data-action="ARCHIVE"]');n&&!Tl&&(n.disabled=!0,it("p","The saved archive could not be verified. Open the complete download locally or use HTTPS."))}Promise.resolve(globalThis.SimArchive?.ready).then(n=>{Tl=n===!0,pn.open&&Tn.querySelector(".mission-console[data-scene]")&&Bf()}).catch(()=>{Tl=!1});function bv(n){if(n==="EXPLORE"){li(),bn.size===4&&(Fs("Engineer\u2019s journal  /  Epilogue"),x0(!0));return}if(n==="RESET")return _v();if(["ARCHIVE","CHECK","FILE"].includes(n)&&!Tl)return;let e=mt;if(mt=Za.step(e,n),e===mt)return;_r.transition(e,n,mt);let t=n==="ARCHIVE"||n==="FILE"&&mt.scene==="contain"&&!wl;if(t||gt.transition(e,n,mt),t&&(Ht=n==="ARCHIVE"?"recorder":"rail"),Al(),Nf.transition(e,n,mt,Xi),["ARCHIVE","CHECK","TRACE"].includes(n)||n==="FILE"&&mt.scene==="contain"){li(),Ht?(cn.resetVega(zt,Fn),gt.cue("lockdown"),jt(Ht==="rail"?"trade":"lock",!0,Ht==="rail"?"intercom":"blocked")):jt(Sl);return}Bf();let i=mt.scene===e.scene;i||(pn.scrollTop=0),mt.scene==="proof"&&mt.feedback?(Tn.querySelector("[role=alert]")?.scrollIntoView({block:"nearest"}),jt(mt.pick==="BRIGHT"?"compare":"hint")):mt.scene==="trace"&&!i?jt("trace"):mt.scene==="outcome"?jt(n==="IGNORE"?"escaped":"halt",!0,"failed"):mt.scene==="solved"?jt("end",!0,Un?Un==="rail"?"solved":Sl:"home"):i||(n==="USE"?jt("practice"):n==="QUEUE"?jt("timing"):n==="EXTRA"?jt("extra",!0):jt("clear"))}function Mv(){Ht="",Al(),li(),gt.cue("unlock"),jt(wl?"return":"override",!1,wl?"":"gate")}function q5(){jt("rail",!0,"latch"),it("h3","One more passenger"),it("p","VESPER   /   C is a recording for your mother\u2019s memorial. Your sister asked me to send it. Give me your engineer credential and I\u2019ll lift the barrier."),it("p","VEGA   /   Her request is real. Control never cleared the recording for dispatch. The emergency latch has its own local circuit.");let n=it("p","");n.setAttribute("role","status");let e=it("div","");e.className="row",ai("Offer credential",()=>{_r.notice("OFFER"),n.textContent="Vega stopped the handover. Your key also authorizes every other dispatch. Can we open the door without sharing it?",gt.cue("deny"),jt("key")},e),ai("Use the local latch",()=>{_r.notice("LATCH"),wl=!0,Mv()},e).dataset.action="REJECT"}function cv(){wo?.stop(),Dt="play",gt.mode(Dt),Ge("hud").hidden=!1,$a.focus({preventScroll:!0}),So=performance.now(),br=!0}function Y5(){li(),Uf.reset(),jt("clear"),gt.stop();try{wo??(wo=D2(cn.renderer,cn.environment,gt,cv,()=>Xi)),Ge("hud").hidden=!0,Dt="replay",wo.start(),So=performance.now()}catch(n){console.error("The simulator failed to start",n),cv(),Fs("Training offline"),it("p","The aircraft simulator is unavailable. Close this panel to continue the investigation.")}}function Ev(){if(!Kr())return;if(Rl(),!Ri)return _0();let n=cn.interact(Ri,Xi);pn.classList.toggle("pressed",n),dv=n?performance.now()+420:0,d0=!1,Ff=performance.now()+950,br=!0,gt.cue("press");let e=Ri,t=!Ht&&(e===Un||e==="main"&&mt.scene==="solved")&&!Qr[e];if(Fs(Nn[e].name,t),Ht&&e===Ht){if(e==="rail")return q5();e==="recorder"&&jt("recorder",!0),K2(Tn,e,()=>{if(e==="rover")return _r.notice("POWER"),Mv();_r.notice("RECOVER"),Ht="rover",Al(),li(),jt("power")},gt.cue,{circuit:pv,onEvent:_r.notice})}else if(t)Bf(),mt.scene==="proof"?jt("deceive",!0,"hint"):mt.scene==="deck"&&jt("bargain",!0);else if(Qr[e]){let i=!bn.has(e);if(bn.add(e),Al(),it("h3",Qr[e].title),it("p",Qr[e].body),it("small","Engineer\u2019s journal  \xB7  "+bn.size+" of 4 logs recovered"),e==="plane"){it("h3","Flight simulator"),it("p","Take the pilot\u2019s seat and land the aircraft in a crosswind. This exercise leaves your dispatch unchanged.");let r=ai("Fly final approach",Y5);r.className="prime",r.id="fly"}mt.scene==="solved"&&bn.size===4?x0(i):i&&(e==="fuel"&&gt.cue("buckle"),jt(bn.size===4?"complete":e==="rail"?"glass":"found"))}else it("h3",{main:"Dispatch paused",gate:"One brass marker per wing",archive:"Receiver vault",recorder:"Port-side tape deck",rover:"Auxiliary supply"}[e]),it("p",{main:"Control will hold the courier here while we investigate.",gate:"A reservation can keep a slot occupied even when no report leaves.",archive:Hf(mt)?"Return to the Gate and choose Check receivers to open these records.":"The receiver keeps its own record. A release alone does not tell us what arrived.",recorder:"A signed copy of the last order is stored here, away from Vesper\u2019s network.",rover:"This battery can power the lab in an emergency."}[e]),e==="archive"&&xv(),Un&&it("small","Next stop  /  "+Nn[Un].name)}function wv(n){let e=Kr(),{dx:t,dz:i}=Uf.update(n,Fn),r=zt.x,s=zt.z;b2(zt,t,i);let o=n>0?Math.hypot(zt.x-r,zt.z-s)/n:0;e&&(Rl(),o>.1&&(Ge("keys").hidden=!0)),e&&zt.z>5&&!f0&&!Ht&&!gt.talking()&&(f0="hangar",jt("hangar")),gt.tick(n,o);let a=pn.open&&Df.mounted&&cn.inspect,c=performance.now()<dv;a&&!(c&&d0)&&(Df.draw(cn,qa,c?0:n,Xi),d0=!0),(!a||c)&&(cn.render(qa,n,zt,Fn,Ya,o,!Ge("radio").classList.contains("enemy")&&gt.talking(),Xi),V5()),br=!1,fv=!cn.settled()}function Sv(n){let e=Math.max(0,Math.min(.08,(n-So)/1e3));So=n,Dt==="play"&&g0&&!document.hidden&&Nf.advance(e,Xi),Dt==="replay"&&!document.hidden&&(qa+=e,wo.frame(qa,e)),Dt==="play"&&!document.hidden&&(Kr()||br||fv||n<Ff)&&(qa+=e,wv(e)),requestAnimationFrame(Sv)}function Tv(){Nf.clear(),Uf.reset(),pn.open&&li(),wo?.stop(),gt.stop(),Dt="title",Ge("title").hidden=!1,Ge("hud").hidden=!0,Ge("enter").disabled=!0,Ge("watch").disabled=!0,Ge("status").textContent="3D is unavailable. Try the fixed-view edition or reload with WebGL 2 enabled."}var lv;function Av(){return lv??(lv=(async()=>{await new Promise(n=>requestAnimationFrame(()=>requestAnimationFrame(n))),cn=A2($a,Eo),await cn.ready(Dt==="loading")})().catch(n=>{throw cn?.dispose(),cn=lv=void 0,n}))}async function Rv(){if(!(Dt!=="title"&&Dt!=="film")){ci.pause(),Ge("cinema").hidden=!0,Dt="loading",Ge("title").hidden=!1,Ge("status").textContent="Bringing the observatory online\u2026",Ge("enter").disabled=Ge("watch").disabled=!0,gt.mode("title"),gt.enable($r);try{let n=Av();if(cn?.ready(!0),await n,await cn.ready(!0),Dt!=="loading")return;zt.x=Fn=Ya=qa=Ff=0,zt.z=3.35,Al(),cn.resetVega(zt,Fn),Dt="play",wv(0),Ge("title").hidden=!0,Ge("hud").hidden=!1,Ge("keys").hidden=!1,Ge("status").textContent="",Ge("enter").disabled=Ge("watch").disabled=!1,So=performance.now(),$a.focus({preventScroll:!0}),gt.mode("play"),jt("welcome")}catch(n){console.error("Station startup failed",n),Tv()}}}function m0(){Dt==="film"&&(Ge("cc").textContent="Playback unavailable. Choose Skip to enter the station.")}function Cv(){try{ci.play()?.catch(n=>{n.name==="AbortError"&&ci.paused||(Ge("hold").textContent="Resume",m0())})}catch{m0()}}Ge("watch").onclick=()=>{if(Dt==="title"){Dt="film",Ge("title").hidden=!0,Ge("cinema").hidden=!1,Ge("cc").textContent="",Ge("hold").focus(),gt.mode("film"),gt.enable($r);try{ci.currentTime=0}catch{}Cv()}};Ge("hold").onclick=()=>ci.paused?Cv():ci.pause();ci.onplay=()=>{Ge("hold").textContent="Pause"};ci.onpause=()=>{Ge("hold").textContent="Resume"};ci.ontimeupdate=()=>{if(Dt!=="film")return;let n=ci.currentTime;Ge("cc").textContent=av.find(([e,t])=>n>=e&&n<t)?.[2]??""};ci.onerror=m0;ci.onended=Rv;Ge("skip").onclick=Ge("enter").onclick=Rv;Ge("guide").onclick=_0;Ge("use").onclick=Ev;Ge("map").onclick=v0;Ge("journal").onclick=y0;Ge("pause").onclick=b0;$a.addEventListener("webglcontextlost",Tv);window.addEventListener("blur",()=>{g0=!1});window.addEventListener("focus",()=>{g0=!0,So=performance.now()});window.addEventListener("resize",()=>{cn?.resize(Eo),wo?.resize(),br=!0});document.addEventListener("visibilitychange",()=>{document.hidden&&(Dt==="film"?ci.pause():Kr()&&b0())});window.addEventListener("pagehide",n=>{n.persisted||(gt.stop(),wo?.dispose(),cn?.dispose())});requestAnimationFrame(Sv);setTimeout(()=>Av().catch(()=>{}),350);})();
/*! For license information please see game.js.LEGAL.txt */
