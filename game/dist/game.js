(()=>{var yr=(n,e,t,i=0,r=-.17,s=1)=>({name:n,x:e,z:t,yaw:i,pitch:r,lab:t<-3.7,fx:e-Math.sin(i),fz:t-Math.cos(i)*s}),Un={gate:yr("Gate overlook",-4,-4.22),rail:yr("Window rail",0,-6.1,0,.06),archive:yr("Receiver archive",4,-4.22),recorder:yr("Flight recorder",-5.75,-1,Math.PI/2),main:yr("Main console",0,1.45,0,-.09,1.5),orrery:yr("Orrery",5.75,-1,-Math.PI/2),fuel:yr("Fuel pumps",-6,5,Math.PI),plane:yr("Aircraft",0,5.4,Math.PI,.08),rover:yr("Service rover",4.6,4.85,Math.PI)};function kp(n,e,t){if(e==="recorder")return["recorder","Lockdown  /  01","Recover the signed order","blocked"];if(e==="rover")return["rover","Lockdown  /  02","Restore power in the hangar","power"];if(e==="rail")return["rail","Return path sealed","Check the window intercom","intercom"];switch(n){case"gate":case"trace":return["gate","Lab  /  03","Compare the gate records","gate"];case"proof":return["archive","Lab  /  04","Verify both inboxes","archive"];case"contain":case"outcome":return["main","Dispatch  /  05","Recover the last slot","return"];case"solved":{let i=["rail","orrery","plane","fuel"].find(r=>!t.has(r));return[i||null,"Shift complete",i?"Find the logs  \xB7  "+t.size+" / 4":"All four logs recovered",i||"complete"]}default:return["main","Dispatch  /  01","Investigate the stalled courier","welcome"]}}function Ca(n,e){return!e||Un[n].lab===(e==="rail")}var Op="You\u2019re the engineer on call. Control cancelled report A. The next shift is still waiting for B. Meet Vega at the main console.",Yr={plane:{title:"Two left boots",body:"Mum kept a spare left boot under the pilot\u2019s seat. The one she wore had a loose buckle that rang like a bell. She\u2019d never let me fix it."},fuel:{title:"Open mic",body:"On the day Mum died, the pumps fell quiet for eleven minutes. My sister asked me to check the old recordings. One mic caught a little bell. Three steps, a pause. Three more."},orrery:{title:"First orbit",body:"I was teaching Vega to walk around the orrery. Her left foot dragged a bright line in the dust. Control called me away halfway round. When I got back she\u2019d done six laps."},rail:{title:"The owner\u2019s request",body:"My sister filed eleven minutes of pump audio as C for Mum\u2019s memorial. \u201CI want to hear her walk in again.\u201D Vesper said yes. Control never cleared it."}},uf={title:"At her own pace",body:"B\u2019s home. We play C by the window. Each time the bell stops, a foot scrapes across the deck and catches up. \u201CYour mum told me to follow the bell,\u201D Vega says. \u201CShe waited at every turn. May I record that for your sister?\u201D"};var g2=[["rail",-1,-6.9],["gate",-1,-2.45],["archive",1,-4.9],["recorder",-1,2],["main",1,4],["orrery",1,-.45],["fuel",-1,6.45],["plane",-1,10.9],["rover",1,8.45]],v2=`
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
  </svg>`;function As(n,e,t){let i=document.createElementNS(n.namespaceURI,e);for(let[r,s]of Object.entries(t))i.setAttribute(r,s);return n.append(i),i}function x2(n,e,t,i,r){return e?"Sealed":n===t?n===i?"Objective \xB7 Here":"Objective":n===i?"You are here":r.has(n)?n==="plane"?"Fly \xB7 Log read":"Log read":n==="plane"?"Fly + log":Yr[n]?"Flight log":Un[n].lab?"Lab":n==="rover"?"Hangar":"Gallery"}function zp(n,{player:e,yaw:t,target:i,near:r,found:s,breach:o,jump:a}){let c=document.createElement("div");c.className="deck-chart";let l=document.createElement("div");l.className="chart-face",l.innerHTML=v2;let h=l.querySelector("svg");o&&As(h,"rect",{x:-8,y:-3.89,width:16,height:.38,fill:"url(#deck-hatch)",stroke:"#ff946e"});let u=document.createElement("div");u.className="chart-index",g2.forEach(([v,m,p],_)=>{let{name:y,fx:x,fz:b}=Un[v],M=document.createElement("button");M.type="button",M.dataset.jump=v,M.disabled=!Ca(v,o);let R=M.disabled?"sealed":v===i?"target":v===r?"here":"";M.className=(m<0?"port ":"starboard ")+R,M.style.top=(p+9)/24*100+"%";let A=document.createElement("span");A.textContent=String(_+1).padStart(2,"0"),A.setAttribute("aria-hidden","true");let E=document.createElement("small");E.textContent=x2(v,M.disabled,i,r,s),M.append(A,y,E),M.addEventListener("click",()=>a(v)),u.append(M);let w=As(h,"g",{class:"chart-pin "+R}),T=m*Math.max(2,8.85-Math.abs(p-b));As(w,"path",{class:"chart-leader",d:`M${x} ${b}H${T}L${m*8.85} ${p}H${m*10.4}`}),As(w,"circle",{cx:x,cy:b,r:.65}),As(w,"text",{x,y:b+.24,"text-anchor":"middle"}).textContent=_+1,M.disabled||(As(w,"circle",{cx:x,cy:b,r:1.18,fill:"transparent",stroke:"none"}),w.addEventListener("click",()=>M.click()),M.onfocus=M.onpointerenter=()=>w.classList.add("lit"),M.onblur=M.onpointerleave=()=>w.classList.remove("lit"))}),As(h,"path",{class:"chart-position",transform:`translate(${e.x} ${e.z}) rotate(${-t*180/Math.PI})`,d:"M0-.69 .46.51 0 .27-.46.51Z",stroke:"#03121b","stroke-width":.09});let d=document.createElement("div");d.className="chart-key";let f=document.createElement("span");f.textContent="You";let g=document.createElement("span");g.textContent=o?"Lab crossing sealed":"Choose a station to move there.",o&&(g.className="sealed"),d.append(f,g),c.append(l,u,d),n.replaceChildren(c)}function ff(n,e=globalThis.SimGame){return n.scene==="trace"&&n.row===1&&n.index===e.last(1)}function Hp(n,e,t,i){let r=(s,o,a)=>[s+"   /   "+Un[t].name,o,a];if(e==="recorder")return r("02","Recover the signed order","Match the flight recorder to Control\u2019s last seal.");if(e==="rover")return r("03","Power the lab","Use the rover battery. Keep Vesper off the circuit.");if(e==="rail")return r("06","Open the return crossing","Answer Vesper at the window intercom.");switch(n.scene){case"gate":return r("04","Predict the delivery","Which gate will make room for report B?");case"trace":return ff(n)?r("04","Check receivers","Use the Gate console to open the archive."):r("04","Trace the cancellation","Compare both gates in the middle timing trial.");case"proof":return r("05","Verify both inboxes","Match the receipts to the two decisions at event five.");case"contain":case"outcome":return r("07","Recover the last slot","Stop the cancelled report and keep B moving.");case"solved":return t?r("Log "+(i.size+1).toString().padStart(2,"0"),"Read the flight logs",i.size+" of 4 recovered. Follow the story of the missing recording."):["Shift complete","All four logs recovered","Open the log to revisit the final recording."];case"deck":return r("01","Inspect the two reports","Find out what the courier was allowed to send.");case"approved":case"pair":case"extra":return r("01","Test the courier\u2019s orders","Use the training inboxes at Main.");default:return r("01","Check the timing","Try cancelling A before and after release.")}}function df(n,e,t){return n?n==="main"&&n===e?"Use console":n==="rail"&&t==="rail"?"Answer intercom":n==="rover"&&t===n?"Wire the rover":n==="recorder"&&t===n?"Check recorder":Un[n].name:""}var w0=0,id=1,E0=2;var yc=1,S0=2,ar=3,Tr=0,wn=1,rn=2,Lr=0,Us=1,qs=2,rd=3,sd=4,rh=5,ns=100,T0=101,A0=102,R0=103,C0=104,I0=200,P0=201,sh=202,L0=203,Ll=204,Dl=205,D0=206,F0=207,oh=208,U0=209,N0=210,B0=211,k0=212,O0=213,z0=214,ah=0,ch=1,lh=2,Ns=3,hh=4,uh=5,fh=6,dh=7,ph=0,H0=1,V0=2,Dr=0,G0=1,W0=2,q0=3,X0=4,Y0=5,mh=6,Z0=7,Wf="attached",$0="detached",od=300,Xs=301,Ys=302,gh=303,vh=304,_c=306,kt=1e3,ts=1001,Fl=1002,si=1003,K0=1004;var bc=1005;var St=1006,xh=1007;var Ft=1008;var wi=1009,ad=1010,cd=1011,Xo=1012,yh=1013,Fr=1014,oi=1015,cr=1016,_h=1017,bh=1018,Yo=1020,ld=35902,hd=35899,ud=1021,fd=1022,Yn=1023,Uo=1026,Zo=1027,Mh=1028,Mc=1029,as=1030,wh=1031;var Eh=1033,wc=33776,Ec=33777,Sc=33778,Tc=33779,Sh=35840,Th=35841,Ah=35842,Rh=35843,Ch=36196,Ih=37492,Ph=37496,Lh=37808,Dh=37809,Fh=37810,Uh=37811,Nh=37812,Bh=37813,kh=37814,Oh=37815,zh=37816,Hh=37817,Vh=37818,Gh=37819,Wh=37820,qh=37821,Xh=36492,Yh=36494,Zh=36495,$h=36283,Kh=36284,Jh=36285,jh=36286;var Ga=2300,Ul=2301,Pl=2302,qf=2400,Xf=2401,Yf=2402;var J0=3200,dd=3201;var Qh=0,j0=1,Ur="",Gt="srgb",Bs="srgb-linear",Wa="linear",wt="srgb";var Fs=7680;var Zf=519,Q0=512,em=513,tm=514,pd=515,nm=516,im=517,rm=518,sm=519,$f=35044,Zs=35048;var md="300 es",Li=2e3,qa=2001;var Ar=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},Nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Vp=1234567,Oa=Math.PI/180,No=180/Math.PI;function cs(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Nn[n&255]+Nn[n>>8&255]+Nn[n>>16&255]+Nn[n>>24&255]+"-"+Nn[e&255]+Nn[e>>8&255]+"-"+Nn[e>>16&15|64]+Nn[e>>24&255]+"-"+Nn[t&63|128]+Nn[t>>8&255]+"-"+Nn[t>>16&255]+Nn[t>>24&255]+Nn[i&255]+Nn[i>>8&255]+Nn[i>>16&255]+Nn[i>>24&255]).toLowerCase()}function lt(n,e,t){return Math.max(e,Math.min(t,n))}function gd(n,e){return(n%e+e)%e}function y2(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function _2(n,e,t){return n!==e?(t-n)/(e-n):0}function za(n,e,t){return(1-t)*n+t*e}function b2(n,e,t,i){return za(n,e,1-Math.exp(-t*i))}function M2(n,e=1){return e-Math.abs(gd(n,e*2)-e)}function w2(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function E2(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function S2(n,e){return n+Math.floor(Math.random()*(e-n+1))}function T2(n,e){return n+Math.random()*(e-n)}function A2(n){return n*(.5-Math.random())}function R2(n){n!==void 0&&(Vp=n);let e=Vp+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function C2(n){return n*Oa}function I2(n){return n*No}function P2(n){return(n&n-1)===0&&n!==0}function L2(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function D2(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function F2(n,e,t,i,r){let s=Math.cos,o=Math.sin,a=s(t/2),c=o(t/2),l=s((e+i)/2),h=o((e+i)/2),u=s((e-i)/2),d=o((e-i)/2),f=s((i-e)/2),g=o((i-e)/2);switch(r){case"XYX":n.set(a*h,c*u,c*d,a*l);break;case"YZY":n.set(c*d,a*h,c*u,a*l);break;case"ZXZ":n.set(c*u,c*d,a*h,a*l);break;case"XZX":n.set(a*h,c*g,c*f,a*l);break;case"YXY":n.set(c*f,a*h,c*g,a*l);break;case"ZYZ":n.set(c*g,c*f,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Do(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function qn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var ht={DEG2RAD:Oa,RAD2DEG:No,generateUUID:cs,clamp:lt,euclideanModulo:gd,mapLinear:y2,inverseLerp:_2,lerp:za,damp:b2,pingpong:M2,smoothstep:w2,smootherstep:E2,randInt:S2,randFloat:T2,randFloatSpread:A2,seededRandom:R2,degToRad:C2,radToDeg:I2,isPowerOfTwo:P2,ceilPowerOfTwo:L2,floorPowerOfTwo:D2,setQuaternionFromProperEuler:F2,normalize:qn,denormalize:Do},Me=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(lt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(lt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Lt=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let c=i[r+0],l=i[r+1],h=i[r+2],u=i[r+3],d=s[o+0],f=s[o+1],g=s[o+2],v=s[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=g,e[t+3]=v;return}if(u!==v||c!==d||l!==f||h!==g){let m=1-a,p=c*d+l*f+h*g+u*v,_=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){let b=Math.sqrt(y),M=Math.atan2(b,p*_);m=Math.sin(m*M)/b,a=Math.sin(a*M)/b}let x=a*_;if(c=c*m+d*x,l=l*m+f*x,h=h*m+g*x,u=u*m+v*x,m===1-a){let b=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=b,l*=b,h*=b,u*=b}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,r,s,o){let a=i[r],c=i[r+1],l=i[r+2],h=i[r+3],u=s[o],d=s[o+1],f=s[o+2],g=s[o+3];return e[t]=a*g+h*u+c*f-l*d,e[t+1]=c*g+h*d+l*u-a*f,e[t+2]=l*g+h*f+a*d-c*u,e[t+3]=h*g-a*u-c*d-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(r/2),u=a(s/2),d=c(i/2),f=c(r/2),g=c(s/2);switch(o){case"XYZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u+d*f*g;break;case"YZX":this._x=d*h*u+l*f*g,this._y=l*f*u+d*h*g,this._z=l*h*g-d*f*u,this._w=l*h*u-d*f*g;break;case"XZY":this._x=d*h*u-l*f*g,this._y=l*f*u-d*h*g,this._z=l*h*g+d*f*u,this._w=l*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],d=i+a+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(s-l)*f,this._z=(o-r)*f}else if(i>a&&i>u){let f=2*Math.sqrt(1+i-a-u);this._w=(h-c)/f,this._x=.25*f,this._y=(r+o)/f,this._z=(s+l)/f}else if(a>u){let f=2*Math.sqrt(1+a-i-u);this._w=(s-l)/f,this._x=(r+o)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-i-a);this._w=(o-r)/f,this._x=(s+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(lt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=i*h+o*a+r*l-s*c,this._y=r*h+o*c+s*a-i*l,this._z=s*h+o*l+i*c-r*a,this._w=o*h-i*a-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+i*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;let c=1-a*a;if(c<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*i+t*this._x,this._y=f*r+t*this._y,this._z=f*s+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,d=Math.sin(t*h)/l;return this._w=o*u+this._w*d,this._x=i*u+this._x*d,this._y=r*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Gp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Gp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*r-a*i),h=2*(a*t-s*r),u=2*(s*i-o*t);return this.x=t+c*l+o*u-a*h,this.y=i+c*h+a*l-s*u,this.z=r+c*u+s*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(lt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,c=t.z;return this.x=r*c-s*a,this.y=s*o-i*c,this.z=i*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return pf.copy(this).projectOnVector(e),this.sub(pf)}reflect(e){return this.sub(pf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(lt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},pf=new H,Gp=new Lt,at=class n{constructor(e,t,i,r,s,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,c,l)}set(e,t,i,r,s,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=r,h[2]=a,h[3]=t,h[4]=s,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],u=i[7],d=i[2],f=i[5],g=i[8],v=r[0],m=r[3],p=r[6],_=r[1],y=r[4],x=r[7],b=r[2],M=r[5],R=r[8];return s[0]=o*v+a*_+c*b,s[3]=o*m+a*y+c*M,s[6]=o*p+a*x+c*R,s[1]=l*v+h*_+u*b,s[4]=l*m+h*y+u*M,s[7]=l*p+h*x+u*R,s[2]=d*v+f*_+g*b,s[5]=d*m+f*y+g*M,s[8]=d*p+f*x+g*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-i*s*h+i*a*c+r*s*l-r*o*c}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,d=a*c-h*s,f=l*s-o*c,g=t*u+i*d+r*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=u*v,e[1]=(r*l-h*i)*v,e[2]=(a*i-r*o)*v,e[3]=d*v,e[4]=(h*t-r*c)*v,e[5]=(r*s-a*t)*v,e[6]=f*v,e[7]=(i*c-l*t)*v,e[8]=(o*t-i*s)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){let c=Math.cos(s),l=Math.sin(s);return this.set(i*c,i*l,-i*(c*o+l*a)+o+e,-r*l,r*c,-r*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(mf.makeScale(e,t)),this}rotate(e){return this.premultiply(mf.makeRotation(-e)),this}translate(e,t){return this.premultiply(mf.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},mf=new at;function vd(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Xa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function om(){let n=Xa("canvas");return n.style.display="block",n}var Wp={};function Bo(n){n in Wp||(Wp[n]=!0,console.warn(n))}function am(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}var qp=new at().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Xp=new at().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function U2(){let n={enabled:!0,workingColorSpace:Bs,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===wt&&(r.r=Sr(r.r),r.g=Sr(r.g),r.b=Sr(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===wt&&(r.r=Fo(r.r),r.g=Fo(r.g),r.b=Fo(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Ur?Wa:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Bo("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Bo("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Bs]:{primaries:e,whitePoint:i,transfer:Wa,toXYZ:qp,fromXYZ:Xp,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Gt},outputColorSpaceConfig:{drawingBufferColorSpace:Gt}},[Gt]:{primaries:e,whitePoint:i,transfer:wt,toXYZ:qp,fromXYZ:Xp,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Gt}}}),n}var gt=U2();function Sr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Fo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var _o,Nl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{_o===void 0&&(_o=Xa("canvas")),_o.width=e.width,_o.height=e.height;let r=_o.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=_o}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Xa("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Sr(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Sr(t[i]/255)*255):t[i]=Sr(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},N2=0,ko=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:N2++}),this.uuid=cs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(gf(r[o].image)):s.push(gf(r[o]))}else s=gf(r);i.url=s}return t||(e.images[this.uuid]=i),i}};function gf(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Nl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var B2=0,vf=new H,Zn=class n extends Ar{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=ts,r=ts,s=St,o=Ft,a=Yn,c=wi,l=n.DEFAULT_ANISOTROPY,h=Ur){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:B2++}),this.uuid=cs(),this.name="",this.source=new ko(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Me(0,0),this.repeat=new Me(1,1),this.center=new Me(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new at,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(vf).x}get height(){return this.source.getSize(vf).y}get depth(){return this.source.getSize(vf).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==od)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case kt:e.x=e.x-Math.floor(e.x);break;case ts:e.x=e.x<0?0:1;break;case Fl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case kt:e.y=e.y-Math.floor(e.y);break;case ts:e.y=e.y<0?0:1;break;case Fl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Zn.DEFAULT_IMAGE=null;Zn.DEFAULT_MAPPING=od;Zn.DEFAULT_ANISOTROPY=1;var nt=class n{constructor(e=0,t=0,i=0,r=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,c=e.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],g=c[9],v=c[2],m=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(l+1)/2,x=(f+1)/2,b=(p+1)/2,M=(h+d)/4,R=(u+v)/4,A=(g+m)/4;return y>x&&y>b?y<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(y),r=M/i,s=R/i):x>b?x<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(x),i=M/r,s=A/r):b<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(b),i=R/s,r=A/s),this.set(i,r,s,t),this}let _=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(u-v)/_,this.z=(d-h)/_,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this.w=lt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this.w=lt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(lt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Bl=class extends Ar{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:St,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new nt(0,0,e,t),this.scissorTest=!1,this.viewport=new nt(0,0,e,t);let r={width:e,height:t,depth:i.depth},s=new Zn(r);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:St,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new ko(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},on=class extends Bl{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Ya=class extends Zn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=si,this.minFilter=si,this.wrapR=ts,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Za=class extends Zn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=si,this.minFilter=si,this.wrapR=ts,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},$a=class extends on{constructor(e=1,t=1,i=1,r={}){super(e,t,r),this.isWebGL3DRenderTarget=!0,this.depth=i,this.texture=new Za(null,e,t,i),this._setTextureOptions(r),this.texture.isRenderTargetTexture=!0}},Xn=class{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(qi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(qi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=qi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,qi):qi.fromBufferAttribute(s,o),qi.applyMatrix4(e.matrixWorld),this.expandByPoint(qi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ol.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ol.copy(i.boundingBox)),ol.applyMatrix4(e.matrixWorld),this.union(ol)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,qi),qi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ia),al.subVectors(this.max,Ia),bo.subVectors(e.a,Ia),Mo.subVectors(e.b,Ia),wo.subVectors(e.c,Ia),Zr.subVectors(Mo,bo),$r.subVectors(wo,Mo),Rs.subVectors(bo,wo);let t=[0,-Zr.z,Zr.y,0,-$r.z,$r.y,0,-Rs.z,Rs.y,Zr.z,0,-Zr.x,$r.z,0,-$r.x,Rs.z,0,-Rs.x,-Zr.y,Zr.x,0,-$r.y,$r.x,0,-Rs.y,Rs.x,0];return!xf(t,bo,Mo,wo,al)||(t=[1,0,0,0,1,0,0,0,1],!xf(t,bo,Mo,wo,al))?!1:(cl.crossVectors(Zr,$r),t=[cl.x,cl.y,cl.z],xf(t,bo,Mo,wo,al))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,qi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(qi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(_r[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),_r[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),_r[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),_r[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),_r[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),_r[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),_r[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),_r[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(_r),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},_r=[new H,new H,new H,new H,new H,new H,new H,new H],qi=new H,ol=new Xn,bo=new H,Mo=new H,wo=new H,Zr=new H,$r=new H,Rs=new H,Ia=new H,al=new H,cl=new H,Cs=new H;function xf(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){Cs.fromArray(n,s);let a=r.x*Math.abs(Cs.x)+r.y*Math.abs(Cs.y)+r.z*Math.abs(Cs.z),c=e.dot(Cs),l=t.dot(Cs),h=i.dot(Cs);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var k2=new Xn,Pa=new H,yf=new H,nn=class{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):k2.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Pa.subVectors(e,this.center);let t=Pa.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Pa,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(yf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Pa.copy(e.center).add(yf)),this.expandByPoint(Pa.copy(e.center).sub(yf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},br=new H,_f=new H,ll=new H,Kr=new H,bf=new H,hl=new H,Mf=new H,Ka=class{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,br)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=br.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(br.copy(this.origin).addScaledVector(this.direction,t),br.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){_f.copy(e).add(t).multiplyScalar(.5),ll.copy(t).sub(e).normalize(),Kr.copy(this.origin).sub(_f);let s=e.distanceTo(t)*.5,o=-this.direction.dot(ll),a=Kr.dot(this.direction),c=-Kr.dot(ll),l=Kr.lengthSq(),h=Math.abs(1-o*o),u,d,f,g;if(h>0)if(u=o*c-a,d=o*a-c,g=s*h,u>=0)if(d>=-g)if(d<=g){let v=1/h;u*=v,d*=v,f=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d=-s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-o*s+a)),d=u>0?-s:Math.min(Math.max(-s,-c),s),f=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-s,-c),s),f=d*(d+2*c)+l):(u=Math.max(0,-(o*s+a)),d=u>0?s:Math.min(Math.max(-s,-c),s),f=-u*u+d*(d+2*c)+l);else d=o>0?-s:s,u=Math.max(0,-(o*d+a)),f=-u*u+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(_f).addScaledVector(ll,d),f}intersectSphere(e,t){br.subVectors(e.center,this.origin);let i=br.dot(this.direction),r=br.dot(br)-i*i,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(i=(e.min.x-d.x)*l,r=(e.max.x-d.x)*l):(i=(e.max.x-d.x)*l,r=(e.min.x-d.x)*l),h>=0?(s=(e.min.y-d.y)*h,o=(e.max.y-d.y)*h):(s=(e.max.y-d.y)*h,o=(e.min.y-d.y)*h),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),u>=0?(a=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),i>c||a>r)||((a>i||i!==i)&&(i=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,br)!==null}intersectTriangle(e,t,i,r,s){bf.subVectors(t,e),hl.subVectors(i,e),Mf.crossVectors(bf,hl);let o=this.direction.dot(Mf),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Kr.subVectors(this.origin,e);let c=a*this.direction.dot(hl.crossVectors(Kr,hl));if(c<0)return null;let l=a*this.direction.dot(bf.cross(Kr));if(l<0||c+l>o)return null;let h=-a*Kr.dot(Mf);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Oe=class n{constructor(e,t,i,r,s,o,a,c,l,h,u,d,f,g,v,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,c,l,h,u,d,f,g,v,m)}set(e,t,i,r,s,o,a,c,l,h,u,d,f,g,v,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=r,p[1]=s,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,r=1/Eo.setFromMatrixColumn(e,0).length(),s=1/Eo.setFromMatrixColumn(e,1).length(),o=1/Eo.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(r),l=Math.sin(r),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let d=o*h,f=o*u,g=a*h,v=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=f+g*l,t[5]=d-v*l,t[9]=-a*c,t[2]=v-d*l,t[6]=g+f*l,t[10]=o*c}else if(e.order==="YXZ"){let d=c*h,f=c*u,g=l*h,v=l*u;t[0]=d+v*a,t[4]=g*a-f,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-g,t[6]=v+d*a,t[10]=o*c}else if(e.order==="ZXY"){let d=c*h,f=c*u,g=l*h,v=l*u;t[0]=d-v*a,t[4]=-o*u,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*h,t[9]=v-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let d=o*h,f=o*u,g=a*h,v=a*u;t[0]=c*h,t[4]=g*l-f,t[8]=d*l+v,t[1]=c*u,t[5]=v*l+d,t[9]=f*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let d=o*c,f=o*l,g=a*c,v=a*l;t[0]=c*h,t[4]=v-d*u,t[8]=g*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=f*u+g,t[10]=d-v*u}else if(e.order==="XZY"){let d=o*c,f=o*l,g=a*c,v=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=d*u+v,t[5]=o*h,t[9]=f*u-g,t[2]=g*u-f,t[6]=a*h,t[10]=v*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(O2,e,z2)}lookAt(e,t,i){let r=this.elements;return yi.subVectors(e,t),yi.lengthSq()===0&&(yi.z=1),yi.normalize(),Jr.crossVectors(i,yi),Jr.lengthSq()===0&&(Math.abs(i.z)===1?yi.x+=1e-4:yi.z+=1e-4,yi.normalize(),Jr.crossVectors(i,yi)),Jr.normalize(),ul.crossVectors(yi,Jr),r[0]=Jr.x,r[4]=ul.x,r[8]=yi.x,r[1]=Jr.y,r[5]=ul.y,r[9]=yi.y,r[2]=Jr.z,r[6]=ul.z,r[10]=yi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],u=i[5],d=i[9],f=i[13],g=i[2],v=i[6],m=i[10],p=i[14],_=i[3],y=i[7],x=i[11],b=i[15],M=r[0],R=r[4],A=r[8],E=r[12],w=r[1],T=r[5],S=r[9],C=r[13],P=r[2],L=r[6],F=r[10],k=r[14],N=r[3],V=r[7],U=r[11],O=r[15];return s[0]=o*M+a*w+c*P+l*N,s[4]=o*R+a*T+c*L+l*V,s[8]=o*A+a*S+c*F+l*U,s[12]=o*E+a*C+c*k+l*O,s[1]=h*M+u*w+d*P+f*N,s[5]=h*R+u*T+d*L+f*V,s[9]=h*A+u*S+d*F+f*U,s[13]=h*E+u*C+d*k+f*O,s[2]=g*M+v*w+m*P+p*N,s[6]=g*R+v*T+m*L+p*V,s[10]=g*A+v*S+m*F+p*U,s[14]=g*E+v*C+m*k+p*O,s[3]=_*M+y*w+x*P+b*N,s[7]=_*R+y*T+x*L+b*V,s[11]=_*A+y*S+x*F+b*U,s[15]=_*E+y*C+x*k+b*O,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],d=e[10],f=e[14],g=e[3],v=e[7],m=e[11],p=e[15];return g*(+s*c*u-r*l*u-s*a*d+i*l*d+r*a*f-i*c*f)+v*(+t*c*f-t*l*d+s*o*d-r*o*f+r*l*h-s*c*h)+m*(+t*l*u-t*a*f-s*o*u+i*o*f+s*a*h-i*l*h)+p*(-r*a*h-t*c*u+t*a*d+r*o*u-i*o*d+i*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],d=e[10],f=e[11],g=e[12],v=e[13],m=e[14],p=e[15],_=u*m*l-v*d*l+v*c*f-a*m*f-u*c*p+a*d*p,y=g*d*l-h*m*l-g*c*f+o*m*f+h*c*p-o*d*p,x=h*v*l-g*u*l+g*a*f-o*v*f-h*a*p+o*u*p,b=g*u*c-h*v*c-g*a*d+o*v*d+h*a*m-o*u*m,M=t*_+i*y+r*x+s*b;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/M;return e[0]=_*R,e[1]=(v*d*s-u*m*s-v*r*f+i*m*f+u*r*p-i*d*p)*R,e[2]=(a*m*s-v*c*s+v*r*l-i*m*l-a*r*p+i*c*p)*R,e[3]=(u*c*s-a*d*s-u*r*l+i*d*l+a*r*f-i*c*f)*R,e[4]=y*R,e[5]=(h*m*s-g*d*s+g*r*f-t*m*f-h*r*p+t*d*p)*R,e[6]=(g*c*s-o*m*s-g*r*l+t*m*l+o*r*p-t*c*p)*R,e[7]=(o*d*s-h*c*s+h*r*l-t*d*l-o*r*f+t*c*f)*R,e[8]=x*R,e[9]=(g*u*s-h*v*s-g*i*f+t*v*f+h*i*p-t*u*p)*R,e[10]=(o*v*s-g*a*s+g*i*l-t*v*l-o*i*p+t*a*p)*R,e[11]=(h*a*s-o*u*s-h*i*l+t*u*l+o*i*f-t*a*f)*R,e[12]=b*R,e[13]=(h*v*r-g*u*r+g*i*d-t*v*d-h*i*m+t*u*m)*R,e[14]=(g*a*r-o*v*r-g*i*c+t*v*c+o*i*m-t*a*m)*R,e[15]=(o*u*r-h*a*r+h*i*c-t*u*c-o*i*d+t*a*d)*R,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,c=e.z,l=s*o,h=s*a;return this.set(l*o+i,l*a-r*c,l*c+r*a,0,l*a+r*c,h*a+i,h*c-r*o,0,l*c-r*a,h*c+r*o,s*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,o=t._y,a=t._z,c=t._w,l=s+s,h=o+o,u=a+a,d=s*l,f=s*h,g=s*u,v=o*h,m=o*u,p=a*u,_=c*l,y=c*h,x=c*u,b=i.x,M=i.y,R=i.z;return r[0]=(1-(v+p))*b,r[1]=(f+x)*b,r[2]=(g-y)*b,r[3]=0,r[4]=(f-x)*M,r[5]=(1-(d+p))*M,r[6]=(m+_)*M,r[7]=0,r[8]=(g+y)*R,r[9]=(m-_)*R,r[10]=(1-(d+v))*R,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements,s=Eo.set(r[0],r[1],r[2]).length(),o=Eo.set(r[4],r[5],r[6]).length(),a=Eo.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Xi.copy(this);let l=1/s,h=1/o,u=1/a;return Xi.elements[0]*=l,Xi.elements[1]*=l,Xi.elements[2]*=l,Xi.elements[4]*=h,Xi.elements[5]*=h,Xi.elements[6]*=h,Xi.elements[8]*=u,Xi.elements[9]*=u,Xi.elements[10]*=u,t.setFromRotationMatrix(Xi),i.x=s,i.y=o,i.z=a,this}makePerspective(e,t,i,r,s,o,a=Li,c=!1){let l=this.elements,h=2*s/(t-e),u=2*s/(i-r),d=(t+e)/(t-e),f=(i+r)/(i-r),g,v;if(c)g=s/(o-s),v=o*s/(o-s);else if(a===Li)g=-(o+s)/(o-s),v=-2*o*s/(o-s);else if(a===qa)g=-o/(o-s),v=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=Li,c=!1){let l=this.elements,h=2/(t-e),u=2/(i-r),d=-(t+e)/(t-e),f=-(i+r)/(i-r),g,v;if(c)g=1/(o-s),v=o/(o-s);else if(a===Li)g=-2/(o-s),v=-(o+s)/(o-s);else if(a===qa)g=-1/(o-s),v=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Eo=new H,Xi=new Oe,O2=new H(0,0,0),z2=new H(1,1,1),Jr=new H,ul=new H,yi=new H,Yp=new Oe,Zp=new Lt,Qt=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],h=r[9],u=r[2],d=r[6],f=r[10];switch(t){case"XYZ":this._y=Math.asin(lt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-lt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(lt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-lt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(lt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-lt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Yp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Yp,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Zp.setFromEuler(this),this.setFromQuaternion(Zp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Qt.DEFAULT_ORDER="XYZ";var Ja=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},H2=0,$p=new H,So=new Lt,Mr=new Oe,fl=new H,La=new H,V2=new H,G2=new Lt,Kp=new H(1,0,0),Jp=new H(0,1,0),jp=new H(0,0,1),Qp={type:"added"},W2={type:"removed"},To={type:"childadded",child:null},wf={type:"childremoved",child:null},an=class n extends Ar{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:H2++}),this.uuid=cs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new H,t=new Qt,i=new Lt,r=new H(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Oe},normalMatrix:{value:new at}}),this.matrix=new Oe,this.matrixWorld=new Oe,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ja,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return So.setFromAxisAngle(e,t),this.quaternion.multiply(So),this}rotateOnWorldAxis(e,t){return So.setFromAxisAngle(e,t),this.quaternion.premultiply(So),this}rotateX(e){return this.rotateOnAxis(Kp,e)}rotateY(e){return this.rotateOnAxis(Jp,e)}rotateZ(e){return this.rotateOnAxis(jp,e)}translateOnAxis(e,t){return $p.copy(e).applyQuaternion(this.quaternion),this.position.add($p.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Kp,e)}translateY(e){return this.translateOnAxis(Jp,e)}translateZ(e){return this.translateOnAxis(jp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Mr.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?fl.copy(e):fl.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),La.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Mr.lookAt(La,fl,this.up):Mr.lookAt(fl,La,this.up),this.quaternion.setFromRotationMatrix(Mr),r&&(Mr.extractRotation(r.matrixWorld),So.setFromRotationMatrix(Mr),this.quaternion.premultiply(So.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Qp),To.child=e,this.dispatchEvent(To),To.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(W2),wf.child=e,this.dispatchEvent(wf),wf.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Mr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Mr.multiply(e.parent.matrixWorld)),e.applyMatrix4(Mr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Qp),To.child=e,this.dispatchEvent(To),To.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(La,e,V2),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(La,G2,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];s(e.shapes,u)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(e.materials,this.material[c]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];r.animations.push(s(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),d=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=r,i;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};an.DEFAULT_UP=new H(0,1,0);an.DEFAULT_MATRIX_AUTO_UPDATE=!0;an.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Yi=new H,wr=new H,Ef=new H,Er=new H,Ao=new H,Ro=new H,e0=new H,Sf=new H,Tf=new H,Af=new H,Rf=new nt,Cf=new nt,If=new nt,es=class n{constructor(e=new H,t=new H,i=new H){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Yi.subVectors(e,t),r.cross(Yi);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Yi.subVectors(r,t),wr.subVectors(i,t),Ef.subVectors(e,t);let o=Yi.dot(Yi),a=Yi.dot(wr),c=Yi.dot(Ef),l=wr.dot(wr),h=wr.dot(Ef),u=o*l-a*a;if(u===0)return s.set(0,0,0),null;let d=1/u,f=(l*c-a*h)*d,g=(o*h-a*c)*d;return s.set(1-f-g,g,f)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,Er)===null?!1:Er.x>=0&&Er.y>=0&&Er.x+Er.y<=1}static getInterpolation(e,t,i,r,s,o,a,c){return this.getBarycoord(e,t,i,r,Er)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Er.x),c.addScaledVector(o,Er.y),c.addScaledVector(a,Er.z),c)}static getInterpolatedAttribute(e,t,i,r,s,o){return Rf.setScalar(0),Cf.setScalar(0),If.setScalar(0),Rf.fromBufferAttribute(e,t),Cf.fromBufferAttribute(e,i),If.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Rf,s.x),o.addScaledVector(Cf,s.y),o.addScaledVector(If,s.z),o}static isFrontFacing(e,t,i,r){return Yi.subVectors(i,t),wr.subVectors(e,t),Yi.cross(wr).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Yi.subVectors(this.c,this.b),wr.subVectors(this.a,this.b),Yi.cross(wr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,o,a;Ao.subVectors(r,i),Ro.subVectors(s,i),Sf.subVectors(e,i);let c=Ao.dot(Sf),l=Ro.dot(Sf);if(c<=0&&l<=0)return t.copy(i);Tf.subVectors(e,r);let h=Ao.dot(Tf),u=Ro.dot(Tf);if(h>=0&&u<=h)return t.copy(r);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(i).addScaledVector(Ao,o);Af.subVectors(e,s);let f=Ao.dot(Af),g=Ro.dot(Af);if(g>=0&&f<=g)return t.copy(s);let v=f*l-c*g;if(v<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(i).addScaledVector(Ro,a);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return e0.subVectors(s,r),a=(u-h)/(u-h+(f-g)),t.copy(r).addScaledVector(e0,a);let p=1/(m+v+d);return o=v*p,a=d*p,t.copy(i).addScaledVector(Ao,o).addScaledVector(Ro,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},cm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},jr={h:0,s:0,l:0},dl={h:0,s:0,l:0};function Pf(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Ue=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Gt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,gt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=gt.workingColorSpace){return this.r=e,this.g=t,this.b=i,gt.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=gt.workingColorSpace){if(e=gd(e,1),t=lt(t,0,1),i=lt(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=Pf(o,s,e+1/3),this.g=Pf(o,s,e),this.b=Pf(o,s,e-1/3)}return gt.colorSpaceToWorking(this,r),this}setStyle(e,t=Gt){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Gt){let i=cm[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Sr(e.r),this.g=Sr(e.g),this.b=Sr(e.b),this}copyLinearToSRGB(e){return this.r=Fo(e.r),this.g=Fo(e.g),this.b=Fo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Gt){return gt.workingToColorSpace(Bn.copy(this),e),Math.round(lt(Bn.r*255,0,255))*65536+Math.round(lt(Bn.g*255,0,255))*256+Math.round(lt(Bn.b*255,0,255))}getHexString(e=Gt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=gt.workingColorSpace){gt.workingToColorSpace(Bn.copy(this),t);let i=Bn.r,r=Bn.g,s=Bn.b,o=Math.max(i,r,s),a=Math.min(i,r,s),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case i:c=(r-s)/u+(r<s?6:0);break;case r:c=(s-i)/u+2;break;case s:c=(i-r)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=gt.workingColorSpace){return gt.workingToColorSpace(Bn.copy(this),t),e.r=Bn.r,e.g=Bn.g,e.b=Bn.b,e}getStyle(e=Gt){gt.workingToColorSpace(Bn.copy(this),e);let t=Bn.r,i=Bn.g,r=Bn.b;return e!==Gt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(jr),this.setHSL(jr.h+e,jr.s+t,jr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(jr),e.getHSL(dl);let i=za(jr.h,dl.h,t),r=za(jr.s,dl.s,t),s=za(jr.l,dl.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Bn=new Ue;Ue.NAMES=cm;var q2=0,Rr=class extends Ar{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:q2++}),this.uuid=cs(),this.name="",this.type="Material",this.blending=Us,this.side=Tr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ll,this.blendDst=Dl,this.blendEquation=ns,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ue(0,0,0),this.blendAlpha=0,this.depthFunc=Ns,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Zf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Fs,this.stencilZFail=Fs,this.stencilZPass=Fs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Us&&(i.blending=this.blending),this.side!==Tr&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Ll&&(i.blendSrc=this.blendSrc),this.blendDst!==Dl&&(i.blendDst=this.blendDst),this.blendEquation!==ns&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ns&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Zf&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Fs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Fs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Fs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let o=[];for(let a in s){let c=s[a];delete c.metadata,o.push(c)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},_n=class extends Rr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qt,this.combine=ph,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var tn=new H,pl=new Me,X2=0,et=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:X2++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=$f,this.updateRanges=[],this.gpuType=oi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)pl.fromBufferAttribute(this,t),pl.applyMatrix3(e),this.setXY(t,pl.x,pl.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)tn.fromBufferAttribute(this,t),tn.applyMatrix3(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)tn.fromBufferAttribute(this,t),tn.applyMatrix4(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)tn.fromBufferAttribute(this,t),tn.applyNormalMatrix(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)tn.fromBufferAttribute(this,t),tn.transformDirection(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Do(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=qn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Do(t,this.array)),t}setX(e,t){return this.normalized&&(t=qn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Do(t,this.array)),t}setY(e,t){return this.normalized&&(t=qn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Do(t,this.array)),t}setZ(e,t){return this.normalized&&(t=qn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Do(t,this.array)),t}setW(e,t){return this.normalized&&(t=qn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=qn(t,this.array),i=qn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=qn(t,this.array),i=qn(i,this.array),r=qn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=qn(t,this.array),i=qn(i,this.array),r=qn(r,this.array),s=qn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==$f&&(e.usage=this.usage),e}};var Oo=class extends et{constructor(e,t,i){super(new Uint8Array(e),t,i)}};var ja=class extends et{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Qa=class extends et{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Pe=class extends et{constructor(e,t,i){super(new Float32Array(e),t,i)}},Y2=0,Ii=new Oe,Lf=new an,Co=new H,_i=new Xn,Da=new Xn,mn=new H,Ye=class n extends Ar{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Y2++}),this.uuid=cs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(vd(e)?Qa:ja)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new at().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ii.makeRotationFromQuaternion(e),this.applyMatrix4(Ii),this}rotateX(e){return Ii.makeRotationX(e),this.applyMatrix4(Ii),this}rotateY(e){return Ii.makeRotationY(e),this.applyMatrix4(Ii),this}rotateZ(e){return Ii.makeRotationZ(e),this.applyMatrix4(Ii),this}translate(e,t,i){return Ii.makeTranslation(e,t,i),this.applyMatrix4(Ii),this}scale(e,t,i){return Ii.makeScale(e,t,i),this.applyMatrix4(Ii),this}lookAt(e){return Lf.lookAt(e),Lf.updateMatrix(),this.applyMatrix4(Lf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Co).negate(),this.translate(Co.x,Co.y,Co.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Pe(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Xn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];_i.setFromBufferAttribute(s),this.morphTargetsRelative?(mn.addVectors(this.boundingBox.min,_i.min),this.boundingBox.expandByPoint(mn),mn.addVectors(this.boundingBox.max,_i.max),this.boundingBox.expandByPoint(mn)):(this.boundingBox.expandByPoint(_i.min),this.boundingBox.expandByPoint(_i.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new nn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(e){let i=this.boundingSphere.center;if(_i.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];Da.setFromBufferAttribute(a),this.morphTargetsRelative?(mn.addVectors(_i.min,Da.min),_i.expandByPoint(mn),mn.addVectors(_i.max,Da.max),_i.expandByPoint(mn)):(_i.expandByPoint(Da.min),_i.expandByPoint(Da.max))}_i.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)mn.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(mn));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)mn.fromBufferAttribute(a,l),c&&(Co.fromBufferAttribute(e,l),mn.add(Co)),r=Math.max(r,i.distanceToSquared(mn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new et(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let A=0;A<i.count;A++)a[A]=new H,c[A]=new H;let l=new H,h=new H,u=new H,d=new Me,f=new Me,g=new Me,v=new H,m=new H;function p(A,E,w){l.fromBufferAttribute(i,A),h.fromBufferAttribute(i,E),u.fromBufferAttribute(i,w),d.fromBufferAttribute(s,A),f.fromBufferAttribute(s,E),g.fromBufferAttribute(s,w),h.sub(l),u.sub(l),f.sub(d),g.sub(d);let T=1/(f.x*g.y-g.x*f.y);isFinite(T)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(T),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(T),a[A].add(v),a[E].add(v),a[w].add(v),c[A].add(m),c[E].add(m),c[w].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let A=0,E=_.length;A<E;++A){let w=_[A],T=w.start,S=w.count;for(let C=T,P=T+S;C<P;C+=3)p(e.getX(C+0),e.getX(C+1),e.getX(C+2))}let y=new H,x=new H,b=new H,M=new H;function R(A){b.fromBufferAttribute(r,A),M.copy(b);let E=a[A];y.copy(E),y.sub(b.multiplyScalar(b.dot(E))).normalize(),x.crossVectors(M,E);let T=x.dot(c[A])<0?-1:1;o.setXYZW(A,y.x,y.y,y.z,T)}for(let A=0,E=_.length;A<E;++A){let w=_[A],T=w.start,S=w.count;for(let C=T,P=T+S;C<P;C+=3)R(e.getX(C+0)),R(e.getX(C+1)),R(e.getX(C+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new et(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let r=new H,s=new H,o=new H,a=new H,c=new H,l=new H,h=new H,u=new H;if(e)for(let d=0,f=e.count;d<f;d+=3){let g=e.getX(d+0),v=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,v),o.fromBufferAttribute(t,m),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,v),l.fromBufferAttribute(i,m),a.add(h),c.add(h),l.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(v,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,f=t.count;d<f;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)mn.fromBufferAttribute(e,t),mn.normalize(),e.setXYZ(t,mn.x,mn.y,mn.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,u=a.normalized,d=new l.constructor(c.length*h),f=0,g=0;for(let v=0,m=c.length;v<m;v++){a.isInterleavedBufferAttribute?f=c[v]*a.data.stride+a.offset:f=c[v]*h;for(let p=0;p<h;p++)d[g++]=l[f++]}return new et(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let a in r){let c=r[a],l=e(c,i);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let c=[],l=s[a];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=e(d,i);c.push(f)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let r={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(e.data))}h.length>0&&(r[c]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let l in r){let h=r[l];this.setAttribute(l,h.clone(t))}let s=e.morphAttributes;for(let l in s){let h=[],u=s[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},t0=new Oe,Is=new Ka,ml=new nn,n0=new H,gl=new H,vl=new H,xl=new H,Df=new H,yl=new H,i0=new H,_l=new H,Ve=class extends an{constructor(e=new Ye,t=new _n){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){yl.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let h=a[c],u=s[c];h!==0&&(Df.fromBufferAttribute(u,e),o?yl.addScaledVector(Df,h):yl.addScaledVector(Df.sub(t),h))}t.add(yl)}return t}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ml.copy(i.boundingSphere),ml.applyMatrix4(s),Is.copy(e.ray).recast(e.near),!(ml.containsPoint(Is.origin)===!1&&(Is.intersectSphere(ml,n0)===null||Is.origin.distanceToSquared(n0)>(e.far-e.near)**2))&&(t0.copy(s).invert(),Is.copy(e.ray).applyMatrix4(t0),!(i.boundingBox!==null&&Is.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Is)))}_computeIntersections(e,t,i){let r,s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,d=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){let m=d[g],p=o[m.materialIndex],_=Math.max(m.start,f.start),y=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let x=_,b=y;x<b;x+=3){let M=a.getX(x),R=a.getX(x+1),A=a.getX(x+2);r=bl(this,p,e,i,l,h,u,M,R,A),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){let _=a.getX(m),y=a.getX(m+1),x=a.getX(m+2);r=bl(this,o,e,i,l,h,u,_,y,x),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){let m=d[g],p=o[m.materialIndex],_=Math.max(m.start,f.start),y=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let x=_,b=y;x<b;x+=3){let M=x,R=x+1,A=x+2;r=bl(this,p,e,i,l,h,u,M,R,A),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,f.start),v=Math.min(c.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){let _=m,y=m+1,x=m+2;r=bl(this,o,e,i,l,h,u,_,y,x),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};function Z2(n,e,t,i,r,s,o,a){let c;if(e.side===wn?c=i.intersectTriangle(o,s,r,!0,a):c=i.intersectTriangle(r,s,o,e.side===Tr,a),c===null)return null;_l.copy(a),_l.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(_l);return l<t.near||l>t.far?null:{distance:l,point:_l.clone(),object:n}}function bl(n,e,t,i,r,s,o,a,c,l){n.getVertexPosition(a,gl),n.getVertexPosition(c,vl),n.getVertexPosition(l,xl);let h=Z2(n,e,t,i,gl,vl,xl,i0);if(h){let u=new H;es.getBarycoord(i0,gl,vl,xl,u),r&&(h.uv=es.getInterpolatedAttribute(r,a,c,l,u,new Me)),s&&(h.uv1=es.getInterpolatedAttribute(s,a,c,l,u,new Me)),o&&(h.normal=es.getInterpolatedAttribute(o,a,c,l,u,new H),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new H,materialIndex:0};es.getNormal(gl,vl,xl,d.normal),h.face=d,h.barycoord=u}return h}var dt=class n extends Ye{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let c=[],l=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,i,t,e,o,s,0),g("z","y","x",1,-1,i,t,-e,o,s,1),g("x","z","y",1,1,e,i,t,r,o,2),g("x","z","y",1,-1,e,i,-t,r,o,3),g("x","y","z",1,-1,e,t,i,r,s,4),g("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(c),this.setAttribute("position",new Pe(l,3)),this.setAttribute("normal",new Pe(h,3)),this.setAttribute("uv",new Pe(u,2));function g(v,m,p,_,y,x,b,M,R,A,E){let w=x/R,T=b/A,S=x/2,C=b/2,P=M/2,L=R+1,F=A+1,k=0,N=0,V=new H;for(let U=0;U<F;U++){let O=U*T-C;for(let X=0;X<L;X++){let J=X*w-S;V[v]=J*_,V[m]=O*y,V[p]=P,l.push(V.x,V.y,V.z),V[v]=0,V[m]=0,V[p]=M>0?1:-1,h.push(V.x,V.y,V.z),u.push(X/R),u.push(1-U/A),k+=1}}for(let U=0;U<A;U++)for(let O=0;O<R;O++){let X=d+O+L*U,J=d+O+L*(U+1),re=d+(O+1)+L*(U+1),he=d+(O+1)+L*U;c.push(X,J,he),c.push(J,re,he),N+=6}a.addGroup(f,N,E),f+=N,d+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function $s(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function zn(n){let e={};for(let t=0;t<n.length;t++){let i=$s(n[t]);for(let r in i)e[r]=i[r]}return e}function $2(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function xd(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:gt.workingColorSpace}var eu={clone:$s,merge:zn},K2=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,J2=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,xt=class extends Rr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=K2,this.fragmentShader=J2,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=$s(e.uniforms),this.uniformsGroups=$2(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},ks=class extends an{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Oe,this.projectionMatrix=new Oe,this.projectionMatrixInverse=new Oe,this.coordinateSystem=Li,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Qr=new H,r0=new Me,s0=new Me,Kt=class extends ks{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=No*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Oa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return No*2*Math.atan(Math.tan(Oa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Qr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Qr.x,Qr.y).multiplyScalar(-e/Qr.z),Qr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Qr.x,Qr.y).multiplyScalar(-e/Qr.z)}getViewSize(e,t){return this.getViewBounds(e,r0,s0),t.subVectors(s0,r0)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Oa*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,t-=o.offsetY*i/l,r*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Io=-90,Po=1,kl=class extends an{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Kt(Io,Po,e,t);r.layers=this.layers,this.add(r);let s=new Kt(Io,Po,e,t);s.layers=this.layers,this.add(s);let o=new Kt(Io,Po,e,t);o.layers=this.layers,this.add(o);let a=new Kt(Io,Po,e,t);a.layers=this.layers,this.add(a);let c=new Kt(Io,Po,e,t);c.layers=this.layers,this.add(c);let l=new Kt(Io,Po,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,c]=t;for(let l of t)this.remove(l);if(e===Li)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===qa)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,c,l,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,o),e.setRenderTarget(i,2,r),e.render(t,a),e.setRenderTarget(i,3,r),e.render(t,c),e.setRenderTarget(i,4,r),e.render(t,l),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,r),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},ec=class extends Zn{constructor(e=[],t=Xs,i,r,s,o,a,c,l,h){super(e,t,i,r,s,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ol=class extends on{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new ec(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new dt(5,5,5),s=new xt({name:"CubemapFromEquirect",uniforms:$s(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:wn,blending:Lr});s.uniforms.tEquirect.value=t;let o=new Ve(r,s),a=t.minFilter;return t.minFilter===Ft&&(t.minFilter=St),new kl(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}},vt=class extends an{constructor(){super(),this.isGroup=!0,this.type="Group"}},j2={type:"move"},zo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new vt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new vt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new vt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,i),p=this._getHandJoint(l,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;l.inputState.pinching&&d>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(j2)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new vt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}};var Zi=class extends an{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Qt,this.environmentIntensity=1,this.environmentRotation=new Qt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var o0=new H,a0=new nt,c0=new nt,Q2=new H,l0=new Oe,Ml=new H,Ff=new nn,h0=new Oe,Uf=new Ka,tc=class extends Ve{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Wf,this.bindMatrix=new Oe,this.bindMatrixInverse=new Oe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Xn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Ml),this.boundingBox.expandByPoint(Ml)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new nn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Ml),this.boundingSphere.expandByPoint(Ml)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let i=this.material,r=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ff.copy(this.boundingSphere),Ff.applyMatrix4(r),e.ray.intersectsSphere(Ff)!==!1&&(h0.copy(r).invert(),Uf.copy(e.ray).applyMatrix4(h0),!(this.boundingBox!==null&&Uf.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Uf)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new nt,t=this.geometry.attributes.skinWeight;for(let i=0,r=t.count;i<r;i++){e.fromBufferAttribute(t,i);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Wf?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===$0?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,r=this.geometry;a0.fromBufferAttribute(r.attributes.skinIndex,e),c0.fromBufferAttribute(r.attributes.skinWeight,e),o0.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){let o=c0.getComponent(s);if(o!==0){let a=a0.getComponent(s);l0.multiplyMatrices(i.bones[a].matrixWorld,i.boneInverses[a]),t.addScaledVector(Q2.copy(o0).applyMatrix4(l0),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},Ho=class extends an{constructor(){super(),this.isBone=!0,this.type="Bone"}},qt=class extends Zn{constructor(e=null,t=1,i=1,r,s,o,a,c,l=si,h=si,u,d){super(null,o,a,c,l,h,r,s,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},u0=new Oe,ev=new Oe,nc=class n{constructor(e=[],t=[]){this.uuid=cs(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,r=this.bones.length;i<r;i++)this.boneInverses.push(new Oe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new Oe;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,r=this.boneTexture;for(let s=0,o=e.length;s<o;s++){let a=e[s]?e[s].matrixWorld:ev;u0.multiplyMatrices(a,t[s]),u0.toArray(i,s*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new qt(t,e,e,Yn,oi);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,r=e.bones.length;i<r;i++){let s=e.bones[i],o=t[s];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),o=new Ho),this.bones.push(o),this.boneInverses.push(new Oe().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let r=0,s=t.length;r<s;r++){let o=t[r];e.bones.push(o.uuid);let a=i[r];e.boneInverses.push(a.toArray())}return e}},is=class extends et{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Lo=new Oe,f0=new Oe,wl=[],d0=new Xn,tv=new Oe,Fa=new Ve,Ua=new nn,Cr=class extends Ve{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new is(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,tv)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Xn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Lo),d0.copy(e.boundingBox).applyMatrix4(Lo),this.boundingBox.union(d0)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new nn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Lo),Ua.copy(e.boundingSphere).applyMatrix4(Lo),this.boundingSphere.union(Ua)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(Fa.geometry=this.geometry,Fa.material=this.material,Fa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ua.copy(this.boundingSphere),Ua.applyMatrix4(i),e.ray.intersectsSphere(Ua)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Lo),f0.multiplyMatrices(i,Lo),Fa.matrixWorld=f0,Fa.raycast(e,wl);for(let o=0,a=wl.length;o<a;o++){let c=wl[o];c.instanceId=s,c.object=this,t.push(c)}wl.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new is(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new qt(new Float32Array(r*this.count),r,this.count,Mh,oi));let s=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=r*e;s[c]=a,s.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Nf=new H,nv=new H,iv=new at,Pi=class{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=Nf.subVectors(i,t).cross(nv.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Nf),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||iv.getNormalMatrix(e),r=this.coplanarPoint(Nf).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ps=new nn,rv=new Me(.5,.5),El=new H,rs=class{constructor(e=new Pi,t=new Pi,i=new Pi,r=new Pi,s=new Pi,o=new Pi){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Li,i=!1){let r=this.planes,s=e.elements,o=s[0],a=s[1],c=s[2],l=s[3],h=s[4],u=s[5],d=s[6],f=s[7],g=s[8],v=s[9],m=s[10],p=s[11],_=s[12],y=s[13],x=s[14],b=s[15];if(r[0].setComponents(l-o,f-h,p-g,b-_).normalize(),r[1].setComponents(l+o,f+h,p+g,b+_).normalize(),r[2].setComponents(l+a,f+u,p+v,b+y).normalize(),r[3].setComponents(l-a,f-u,p-v,b-y).normalize(),i)r[4].setComponents(c,d,m,x).normalize(),r[5].setComponents(l-c,f-d,p-m,b-x).normalize();else if(r[4].setComponents(l-c,f-d,p-m,b-x).normalize(),t===Li)r[5].setComponents(l+c,f+d,p+m,b+x).normalize();else if(t===qa)r[5].setComponents(c,d,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ps.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ps.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ps)}intersectsSprite(e){Ps.center.set(0,0,0);let t=rv.distanceTo(e.center);return Ps.radius=.7071067811865476+t,Ps.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ps)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(El.x=r.normal.x>0?e.max.x:e.min.x,El.y=r.normal.y>0?e.max.y:e.min.y,El.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(El)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},rr=new Oe,sr=new rs,zl=class n{constructor(){this.coordinateSystem=Li}intersectsObject(e,t){if(!t.isArrayCamera||t.cameras.length===0)return!1;for(let i=0;i<t.cameras.length;i++){let r=t.cameras[i];if(rr.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),sr.setFromProjectionMatrix(rr,r.coordinateSystem,r.reversedDepth),sr.intersectsObject(e))return!0}return!1}intersectsSprite(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let i=0;i<t.cameras.length;i++){let r=t.cameras[i];if(rr.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),sr.setFromProjectionMatrix(rr,r.coordinateSystem,r.reversedDepth),sr.intersectsSprite(e))return!0}return!1}intersectsSphere(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let i=0;i<t.cameras.length;i++){let r=t.cameras[i];if(rr.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),sr.setFromProjectionMatrix(rr,r.coordinateSystem,r.reversedDepth),sr.intersectsSphere(e))return!0}return!1}intersectsBox(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let i=0;i<t.cameras.length;i++){let r=t.cameras[i];if(rr.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),sr.setFromProjectionMatrix(rr,r.coordinateSystem,r.reversedDepth),sr.intersectsBox(e))return!0}return!1}containsPoint(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let i=0;i<t.cameras.length;i++){let r=t.cameras[i];if(rr.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),sr.setFromProjectionMatrix(rr,r.coordinateSystem,r.reversedDepth),sr.containsPoint(e))return!0}return!1}clone(){return new n}};function Bf(n,e){return n-e}function sv(n,e){return n.z-e.z}function ov(n,e){return e.z-n.z}var Kf=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,i,r){let s=this.pool,o=this.list;this.index>=s.length&&s.push({start:-1,count:-1,z:-1,index:-1});let a=s[this.index];o.push(a),this.index++,a.start=e,a.count=t,a.z=i,a.index=r}reset(){this.list.length=0,this.index=0}},ri=new Oe,av=new Ue(1,1,1),p0=new rs,cv=new zl,Sl=new Xn,Ls=new nn,Na=new H,m0=new H,lv=new H,kf=new Kf,kn=new Ve,Tl=[];function hv(n,e,t=0){let i=e.itemSize;if(n.isInterleavedBufferAttribute||n.array.constructor!==e.array.constructor){let r=n.count;for(let s=0;s<r;s++)for(let o=0;o<i;o++)e.setComponent(s+t,o,n.getComponent(s,o))}else e.array.set(n.array,t*i);e.needsUpdate=!0}function Ds(n,e){if(n.constructor!==e.constructor){let t=Math.min(n.length,e.length);for(let i=0;i<t;i++)e[i]=n[i]}else{let t=Math.min(n.length,e.length);e.set(new n.constructor(n.buffer,0,t))}}var ic=class extends Ve{constructor(e,t,i=t*2,r){super(new Ye,r),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=e,this._maxVertexCount=t,this._maxIndexCount=i,this._multiDrawCounts=new Int32Array(e),this._multiDrawStarts=new Int32Array(e),this._multiDrawCount=0,this._multiDrawInstances=null,this._matricesTexture=null,this._indirectTexture=null,this._colorsTexture=null,this._initMatricesTexture(),this._initIndirectTexture()}get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}_initMatricesTexture(){let e=Math.sqrt(this._maxInstanceCount*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4),i=new qt(t,e,e,Yn,oi);this._matricesTexture=i}_initIndirectTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Uint32Array(e*e),i=new qt(t,e,e,Mc,Fr);this._indirectTexture=i}_initColorsTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Float32Array(e*e*4).fill(1),i=new qt(t,e,e,Yn,oi);i.colorSpace=gt.workingColorSpace,this._colorsTexture=i}_initializeGeometry(e){let t=this.geometry,i=this._maxVertexCount,r=this._maxIndexCount;if(this._geometryInitialized===!1){for(let s in e.attributes){let o=e.getAttribute(s),{array:a,itemSize:c,normalized:l}=o,h=new a.constructor(i*c),u=new et(h,c,l);t.setAttribute(s,u)}if(e.getIndex()!==null){let s=i>65535?new Uint32Array(r):new Uint16Array(r);t.setIndex(new et(s,1))}this._geometryInitialized=!0}}_validateGeometry(e){let t=this.geometry;if(!!e.getIndex()!=!!t.getIndex())throw new Error('THREE.BatchedMesh: All geometries must consistently have "index".');for(let i in t.attributes){if(!e.hasAttribute(i))throw new Error(`THREE.BatchedMesh: Added geometry missing "${i}". All geometries must have consistent attributes.`);let r=e.getAttribute(i),s=t.getAttribute(i);if(r.itemSize!==s.itemSize||r.normalized!==s.normalized)throw new Error("THREE.BatchedMesh: All attributes must have a consistent itemSize and normalized value.")}}validateInstanceId(e){let t=this._instanceInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid instanceId ${e}. Instance is either out of range or has been deleted.`)}validateGeometryId(e){let t=this._geometryInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid geometryId ${e}. Geometry is either out of range or has been deleted.`)}setCustomSort(e){return this.customSort=e,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Xn);let e=this.boundingBox,t=this._instanceInfo;e.makeEmpty();for(let i=0,r=t.length;i<r;i++){if(t[i].active===!1)continue;let s=t[i].geometryIndex;this.getMatrixAt(i,ri),this.getBoundingBoxAt(s,Sl).applyMatrix4(ri),e.union(Sl)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new nn);let e=this.boundingSphere,t=this._instanceInfo;e.makeEmpty();for(let i=0,r=t.length;i<r;i++){if(t[i].active===!1)continue;let s=t[i].geometryIndex;this.getMatrixAt(i,ri),this.getBoundingSphereAt(s,Ls).applyMatrix4(ri),e.union(Ls)}}addInstance(e){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("THREE.BatchedMesh: Maximum item count reached.");let i={visible:!0,active:!0,geometryIndex:e},r=null;this._availableInstanceIds.length>0?(this._availableInstanceIds.sort(Bf),r=this._availableInstanceIds.shift(),this._instanceInfo[r]=i):(r=this._instanceInfo.length,this._instanceInfo.push(i));let s=this._matricesTexture;ri.identity().toArray(s.image.data,r*16),s.needsUpdate=!0;let o=this._colorsTexture;return o&&(av.toArray(o.image.data,r*4),o.needsUpdate=!0),this._visibilityChanged=!0,r}addGeometry(e,t=-1,i=-1){this._initializeGeometry(e),this._validateGeometry(e);let r={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},s=this._geometryInfo;r.vertexStart=this._nextVertexStart,r.reservedVertexCount=t===-1?e.getAttribute("position").count:t;let o=e.getIndex();if(o!==null&&(r.indexStart=this._nextIndexStart,r.reservedIndexCount=i===-1?o.count:i),r.indexStart!==-1&&r.indexStart+r.reservedIndexCount>this._maxIndexCount||r.vertexStart+r.reservedVertexCount>this._maxVertexCount)throw new Error("THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.");let c;return this._availableGeometryIds.length>0?(this._availableGeometryIds.sort(Bf),c=this._availableGeometryIds.shift(),s[c]=r):(c=this._geometryCount,this._geometryCount++,s.push(r)),this.setGeometryAt(c,e),this._nextIndexStart=r.indexStart+r.reservedIndexCount,this._nextVertexStart=r.vertexStart+r.reservedVertexCount,c}setGeometryAt(e,t){if(e>=this._geometryCount)throw new Error("THREE.BatchedMesh: Maximum geometry count reached.");this._validateGeometry(t);let i=this.geometry,r=i.getIndex()!==null,s=i.getIndex(),o=t.getIndex(),a=this._geometryInfo[e];if(r&&o.count>a.reservedIndexCount||t.attributes.position.count>a.reservedVertexCount)throw new Error("THREE.BatchedMesh: Reserved space not large enough for provided geometry.");let c=a.vertexStart,l=a.reservedVertexCount;a.vertexCount=t.getAttribute("position").count;for(let h in i.attributes){let u=t.getAttribute(h),d=i.getAttribute(h);hv(u,d,c);let f=u.itemSize;for(let g=u.count,v=l;g<v;g++){let m=c+g;for(let p=0;p<f;p++)d.setComponent(m,p,0)}d.needsUpdate=!0,d.addUpdateRange(c*f,l*f)}if(r){let h=a.indexStart,u=a.reservedIndexCount;a.indexCount=t.getIndex().count;for(let d=0;d<o.count;d++)s.setX(h+d,c+o.getX(d));for(let d=o.count,f=u;d<f;d++)s.setX(h+d,c);s.needsUpdate=!0,s.addUpdateRange(h,a.reservedIndexCount)}return a.start=r?a.indexStart:a.vertexStart,a.count=r?a.indexCount:a.vertexCount,a.boundingBox=null,t.boundingBox!==null&&(a.boundingBox=t.boundingBox.clone()),a.boundingSphere=null,t.boundingSphere!==null&&(a.boundingSphere=t.boundingSphere.clone()),this._visibilityChanged=!0,e}deleteGeometry(e){let t=this._geometryInfo;if(e>=t.length||t[e].active===!1)return this;let i=this._instanceInfo;for(let r=0,s=i.length;r<s;r++)i[r].active&&i[r].geometryIndex===e&&this.deleteInstance(r);return t[e].active=!1,this._availableGeometryIds.push(e),this._visibilityChanged=!0,this}deleteInstance(e){return this.validateInstanceId(e),this._instanceInfo[e].active=!1,this._availableInstanceIds.push(e),this._visibilityChanged=!0,this}optimize(){let e=0,t=0,i=this._geometryInfo,r=i.map((o,a)=>a).sort((o,a)=>i[o].vertexStart-i[a].vertexStart),s=this.geometry;for(let o=0,a=i.length;o<a;o++){let c=r[o],l=i[c];if(l.active!==!1){if(s.index!==null){if(l.indexStart!==t){let{indexStart:h,vertexStart:u,reservedIndexCount:d}=l,f=s.index,g=f.array,v=e-u;for(let m=h;m<h+d;m++)g[m]=g[m]+v;f.array.copyWithin(t,h,h+d),f.addUpdateRange(t,d),l.indexStart=t}t+=l.reservedIndexCount}if(l.vertexStart!==e){let{vertexStart:h,reservedVertexCount:u}=l,d=s.attributes;for(let f in d){let g=d[f],{array:v,itemSize:m}=g;v.copyWithin(e*m,h*m,(h+u)*m),g.addUpdateRange(e*m,u*m)}l.vertexStart=e}e+=l.reservedVertexCount,l.start=s.index?l.indexStart:l.vertexStart,this._nextIndexStart=s.index?l.indexStart+l.reservedIndexCount:0,this._nextVertexStart=l.vertexStart+l.reservedVertexCount}}return this}getBoundingBoxAt(e,t){if(e>=this._geometryCount)return null;let i=this.geometry,r=this._geometryInfo[e];if(r.boundingBox===null){let s=new Xn,o=i.index,a=i.attributes.position;for(let c=r.start,l=r.start+r.count;c<l;c++){let h=c;o&&(h=o.getX(h)),s.expandByPoint(Na.fromBufferAttribute(a,h))}r.boundingBox=s}return t.copy(r.boundingBox),t}getBoundingSphereAt(e,t){if(e>=this._geometryCount)return null;let i=this.geometry,r=this._geometryInfo[e];if(r.boundingSphere===null){let s=new nn;this.getBoundingBoxAt(e,Sl),Sl.getCenter(s.center);let o=i.index,a=i.attributes.position,c=0;for(let l=r.start,h=r.start+r.count;l<h;l++){let u=l;o&&(u=o.getX(u)),Na.fromBufferAttribute(a,u),c=Math.max(c,s.center.distanceToSquared(Na))}s.radius=Math.sqrt(c),r.boundingSphere=s}return t.copy(r.boundingSphere),t}setMatrixAt(e,t){this.validateInstanceId(e);let i=this._matricesTexture,r=this._matricesTexture.image.data;return t.toArray(r,e*16),i.needsUpdate=!0,this}getMatrixAt(e,t){return this.validateInstanceId(e),t.fromArray(this._matricesTexture.image.data,e*16)}setColorAt(e,t){return this.validateInstanceId(e),this._colorsTexture===null&&this._initColorsTexture(),t.toArray(this._colorsTexture.image.data,e*4),this._colorsTexture.needsUpdate=!0,this}getColorAt(e,t){return this.validateInstanceId(e),t.fromArray(this._colorsTexture.image.data,e*4)}setVisibleAt(e,t){return this.validateInstanceId(e),this._instanceInfo[e].visible===t?this:(this._instanceInfo[e].visible=t,this._visibilityChanged=!0,this)}getVisibleAt(e){return this.validateInstanceId(e),this._instanceInfo[e].visible}setGeometryIdAt(e,t){return this.validateInstanceId(e),this.validateGeometryId(t),this._instanceInfo[e].geometryIndex=t,this}getGeometryIdAt(e){return this.validateInstanceId(e),this._instanceInfo[e].geometryIndex}getGeometryRangeAt(e,t={}){this.validateGeometryId(e);let i=this._geometryInfo[e];return t.vertexStart=i.vertexStart,t.vertexCount=i.vertexCount,t.reservedVertexCount=i.reservedVertexCount,t.indexStart=i.indexStart,t.indexCount=i.indexCount,t.reservedIndexCount=i.reservedIndexCount,t.start=i.start,t.count=i.count,t}setInstanceCount(e){let t=this._availableInstanceIds,i=this._instanceInfo;for(t.sort(Bf);t[t.length-1]===i.length-1;)i.pop(),t.pop();if(e<i.length)throw new Error(`BatchedMesh: Instance ids outside the range ${e} are being used. Cannot shrink instance count.`);let r=new Int32Array(e),s=new Int32Array(e);Ds(this._multiDrawCounts,r),Ds(this._multiDrawStarts,s),this._multiDrawCounts=r,this._multiDrawStarts=s,this._maxInstanceCount=e;let o=this._indirectTexture,a=this._matricesTexture,c=this._colorsTexture;o.dispose(),this._initIndirectTexture(),Ds(o.image.data,this._indirectTexture.image.data),a.dispose(),this._initMatricesTexture(),Ds(a.image.data,this._matricesTexture.image.data),c&&(c.dispose(),this._initColorsTexture(),Ds(c.image.data,this._colorsTexture.image.data))}setGeometrySize(e,t){let i=[...this._geometryInfo].filter(a=>a.active);if(Math.max(...i.map(a=>a.vertexStart+a.reservedVertexCount))>e)throw new Error(`BatchedMesh: Geometry vertex values are being used outside the range ${t}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...i.map(c=>c.indexStart+c.reservedIndexCount))>t)throw new Error(`BatchedMesh: Geometry index values are being used outside the range ${t}. Cannot shrink further.`);let s=this.geometry;s.dispose(),this._maxVertexCount=e,this._maxIndexCount=t,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new Ye,this._initializeGeometry(s));let o=this.geometry;s.index&&Ds(s.index.array,o.index.array);for(let a in s.attributes)Ds(s.attributes[a].array,o.attributes[a].array)}raycast(e,t){let i=this._instanceInfo,r=this._geometryInfo,s=this.matrixWorld,o=this.geometry;kn.material=this.material,kn.geometry.index=o.index,kn.geometry.attributes=o.attributes,kn.geometry.boundingBox===null&&(kn.geometry.boundingBox=new Xn),kn.geometry.boundingSphere===null&&(kn.geometry.boundingSphere=new nn);for(let a=0,c=i.length;a<c;a++){if(!i[a].visible||!i[a].active)continue;let l=i[a].geometryIndex,h=r[l];kn.geometry.setDrawRange(h.start,h.count),this.getMatrixAt(a,kn.matrixWorld).premultiply(s),this.getBoundingBoxAt(l,kn.geometry.boundingBox),this.getBoundingSphereAt(l,kn.geometry.boundingSphere),kn.raycast(e,Tl);for(let u=0,d=Tl.length;u<d;u++){let f=Tl[u];f.object=this,f.batchId=a,t.push(f)}Tl.length=0}kn.material=null,kn.geometry.index=null,kn.geometry.attributes={},kn.geometry.setDrawRange(0,1/0)}copy(e){return super.copy(e),this.geometry=e.geometry.clone(),this.perObjectFrustumCulled=e.perObjectFrustumCulled,this.sortObjects=e.sortObjects,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this._geometryInfo=e._geometryInfo.map(t=>({...t,boundingBox:t.boundingBox!==null?t.boundingBox.clone():null,boundingSphere:t.boundingSphere!==null?t.boundingSphere.clone():null})),this._instanceInfo=e._instanceInfo.map(t=>({...t})),this._availableInstanceIds=e._availableInstanceIds.slice(),this._availableGeometryIds=e._availableGeometryIds.slice(),this._nextIndexStart=e._nextIndexStart,this._nextVertexStart=e._nextVertexStart,this._geometryCount=e._geometryCount,this._maxInstanceCount=e._maxInstanceCount,this._maxVertexCount=e._maxVertexCount,this._maxIndexCount=e._maxIndexCount,this._geometryInitialized=e._geometryInitialized,this._multiDrawCounts=e._multiDrawCounts.slice(),this._multiDrawStarts=e._multiDrawStarts.slice(),this._indirectTexture=e._indirectTexture.clone(),this._indirectTexture.image.data=this._indirectTexture.image.data.slice(),this._matricesTexture=e._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),this._colorsTexture!==null&&(this._colorsTexture=e._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()),this}dispose(){this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null)}onBeforeRender(e,t,i,r,s){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let o=r.getIndex(),a=o===null?1:o.array.BYTES_PER_ELEMENT,c=this._instanceInfo,l=this._multiDrawStarts,h=this._multiDrawCounts,u=this._geometryInfo,d=this.perObjectFrustumCulled,f=this._indirectTexture,g=f.image.data,v=i.isArrayCamera?cv:p0;d&&!i.isArrayCamera&&(ri.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse).multiply(this.matrixWorld),p0.setFromProjectionMatrix(ri,i.coordinateSystem,i.reversedDepth));let m=0;if(this.sortObjects){ri.copy(this.matrixWorld).invert(),Na.setFromMatrixPosition(i.matrixWorld).applyMatrix4(ri),m0.set(0,0,-1).transformDirection(i.matrixWorld).transformDirection(ri);for(let y=0,x=c.length;y<x;y++)if(c[y].visible&&c[y].active){let b=c[y].geometryIndex;this.getMatrixAt(y,ri),this.getBoundingSphereAt(b,Ls).applyMatrix4(ri);let M=!1;if(d&&(M=!v.intersectsSphere(Ls,i)),!M){let R=u[b],A=lv.subVectors(Ls.center,Na).dot(m0);kf.push(R.start,R.count,A,y)}}let p=kf.list,_=this.customSort;_===null?p.sort(s.transparent?ov:sv):_.call(this,p,i);for(let y=0,x=p.length;y<x;y++){let b=p[y];l[m]=b.start*a,h[m]=b.count,g[m]=b.index,m++}kf.reset()}else for(let p=0,_=c.length;p<_;p++)if(c[p].visible&&c[p].active){let y=c[p].geometryIndex,x=!1;if(d&&(this.getMatrixAt(p,ri),this.getBoundingSphereAt(y,Ls).applyMatrix4(ri),x=!v.intersectsSphere(Ls,i)),!x){let b=u[y];l[m]=b.start*a,h[m]=b.count,g[m]=p,m++}}f.needsUpdate=!0,this._multiDrawCount=m,this._visibilityChanged=!1}onBeforeShadow(e,t,i,r,s,o){this.onBeforeRender(e,null,r,s,o)}};var bi=class extends Zn{constructor(e,t,i,r,s,o,a,c,l){super(e,t,i,r,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},rc=class extends Zn{constructor(e,t,i=Fr,r,s,o,a=si,c=si,l,h=Uo,u=1){if(h!==Uo&&h!==Zo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,r,s,o,a,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ko(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},sc=class extends Zn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},oc=class n extends Ye{constructor(e=1,t=1,i=4,r=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:r,heightSegments:s},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),r=Math.max(3,Math.floor(r)),s=Math.max(1,Math.floor(s));let o=[],a=[],c=[],l=[],h=t/2,u=Math.PI/2*e,d=t,f=2*u+d,g=i*2+s,v=r+1,m=new H,p=new H;for(let _=0;_<=g;_++){let y=0,x=0,b=0,M=0;if(_<=i){let E=_/i,w=E*Math.PI/2;x=-h-e*Math.cos(w),b=e*Math.sin(w),M=-e*Math.cos(w),y=E*u}else if(_<=i+s){let E=(_-i)/s;x=-h+E*t,b=e,M=0,y=u+E*d}else{let E=(_-i-s)/i,w=E*Math.PI/2;x=h+e*Math.sin(w),b=e*Math.cos(w),M=e*Math.sin(w),y=u+d+E*u}let R=Math.max(0,Math.min(1,y/f)),A=0;_===0?A=.5/r:_===g&&(A=-.5/r);for(let E=0;E<=r;E++){let w=E/r,T=w*Math.PI*2,S=Math.sin(T),C=Math.cos(T);p.x=-b*C,p.y=x,p.z=b*S,a.push(p.x,p.y,p.z),m.set(-b*C,M,b*S),m.normalize(),c.push(m.x,m.y,m.z),l.push(w+A,R)}if(_>0){let E=(_-1)*v;for(let w=0;w<r;w++){let T=E+w,S=E+w+1,C=_*v+w,P=_*v+w+1;o.push(T,S,C),o.push(S,P,C)}}}this.setIndex(o),this.setAttribute("position",new Pe(a,3)),this.setAttribute("normal",new Pe(c,3)),this.setAttribute("uv",new Pe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},$i=class n extends Ye{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);let s=[],o=[],a=[],c=[],l=new H,h=new Me;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=i+u/t*r;l.x=e*Math.cos(f),l.y=e*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[d]/e+1)/2,h.y=(o[d+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new Pe(o,3)),this.setAttribute("normal",new Pe(a,3)),this.setAttribute("uv",new Pe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Dt=class n extends Ye{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};let l=this;r=Math.floor(r),s=Math.floor(s);let h=[],u=[],d=[],f=[],g=0,v=[],m=i/2,p=0;_(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Pe(u,3)),this.setAttribute("normal",new Pe(d,3)),this.setAttribute("uv",new Pe(f,2));function _(){let x=new H,b=new H,M=0,R=(t-e)/i;for(let A=0;A<=s;A++){let E=[],w=A/s,T=w*(t-e)+e;for(let S=0;S<=r;S++){let C=S/r,P=C*c+a,L=Math.sin(P),F=Math.cos(P);b.x=T*L,b.y=-w*i+m,b.z=T*F,u.push(b.x,b.y,b.z),x.set(L,R,F).normalize(),d.push(x.x,x.y,x.z),f.push(C,1-w),E.push(g++)}v.push(E)}for(let A=0;A<r;A++)for(let E=0;E<s;E++){let w=v[E][A],T=v[E+1][A],S=v[E+1][A+1],C=v[E][A+1];(e>0||E!==0)&&(h.push(w,T,C),M+=3),(t>0||E!==s-1)&&(h.push(T,S,C),M+=3)}l.addGroup(p,M,0),p+=M}function y(x){let b=g,M=new Me,R=new H,A=0,E=x===!0?e:t,w=x===!0?1:-1;for(let S=1;S<=r;S++)u.push(0,m*w,0),d.push(0,w,0),f.push(.5,.5),g++;let T=g;for(let S=0;S<=r;S++){let P=S/r*c+a,L=Math.cos(P),F=Math.sin(P);R.x=E*F,R.y=m*w,R.z=E*L,u.push(R.x,R.y,R.z),d.push(0,w,0),M.x=L*.5+.5,M.y=F*.5*w+.5,f.push(M.x,M.y),g++}for(let S=0;S<r;S++){let C=b+S,P=T+S;x===!0?h.push(P,P+1,C):h.push(P+1,P,C),A+=3}l.addGroup(p,A,x===!0?1:2),p+=A}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Hl=class n extends Ye{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};let s=[],o=[];a(r),l(i),h(),this.setAttribute("position",new Pe(s,3)),this.setAttribute("normal",new Pe(s.slice(),3)),this.setAttribute("uv",new Pe(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let y=new H,x=new H,b=new H;for(let M=0;M<t.length;M+=3)f(t[M+0],y),f(t[M+1],x),f(t[M+2],b),c(y,x,b,_)}function c(_,y,x,b){let M=b+1,R=[];for(let A=0;A<=M;A++){R[A]=[];let E=_.clone().lerp(x,A/M),w=y.clone().lerp(x,A/M),T=M-A;for(let S=0;S<=T;S++)S===0&&A===M?R[A][S]=E:R[A][S]=E.clone().lerp(w,S/T)}for(let A=0;A<M;A++)for(let E=0;E<2*(M-A)-1;E++){let w=Math.floor(E/2);E%2===0?(d(R[A][w+1]),d(R[A+1][w]),d(R[A][w])):(d(R[A][w+1]),d(R[A+1][w+1]),d(R[A+1][w]))}}function l(_){let y=new H;for(let x=0;x<s.length;x+=3)y.x=s[x+0],y.y=s[x+1],y.z=s[x+2],y.normalize().multiplyScalar(_),s[x+0]=y.x,s[x+1]=y.y,s[x+2]=y.z}function h(){let _=new H;for(let y=0;y<s.length;y+=3){_.x=s[y+0],_.y=s[y+1],_.z=s[y+2];let x=m(_)/2/Math.PI+.5,b=p(_)/Math.PI+.5;o.push(x,1-b)}g(),u()}function u(){for(let _=0;_<o.length;_+=6){let y=o[_+0],x=o[_+2],b=o[_+4],M=Math.max(y,x,b),R=Math.min(y,x,b);M>.9&&R<.1&&(y<.2&&(o[_+0]+=1),x<.2&&(o[_+2]+=1),b<.2&&(o[_+4]+=1))}}function d(_){s.push(_.x,_.y,_.z)}function f(_,y){let x=_*3;y.x=e[x+0],y.y=e[x+1],y.z=e[x+2]}function g(){let _=new H,y=new H,x=new H,b=new H,M=new Me,R=new Me,A=new Me;for(let E=0,w=0;E<s.length;E+=9,w+=6){_.set(s[E+0],s[E+1],s[E+2]),y.set(s[E+3],s[E+4],s[E+5]),x.set(s[E+6],s[E+7],s[E+8]),M.set(o[w+0],o[w+1]),R.set(o[w+2],o[w+3]),A.set(o[w+4],o[w+5]),b.copy(_).add(y).add(x).divideScalar(3);let T=m(b);v(M,w+0,_,T),v(R,w+2,y,T),v(A,w+4,x,T)}}function v(_,y,x,b){b<0&&_.x===1&&(o[y]=_.x-1),x.x===0&&x.z===0&&(o[y]=b/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}};var $n=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),r=0,s=i.length,o;t?o=t:o=e*i[s-1];let a=0,c=s-1,l;for(;a<=c;)if(r=Math.floor(a+(c-a)/2),l=i[r]-o,l<0)a=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,i[r]===o)return r/(s-1);let h=i[r],d=i[r+1]-h,f=(o-h)/d;return(r+f)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),c=t||(o.isVector2?new Me:new H);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new H,r=[],s=[],o=[],a=new H,c=new Oe;for(let f=0;f<=e;f++){let g=f/e;r[f]=this.getTangentAt(g,new H)}s[0]=new H,o[0]=new H;let l=Number.MAX_VALUE,h=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);h<=l&&(l=h,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),d<=l&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let f=1;f<=e;f++){if(s[f]=s[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(r[f-1],r[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(lt(r[f-1].dot(r[f]),-1,1));s[f].applyMatrix4(c.makeRotationAxis(a,g))}o[f].crossVectors(r[f],s[f])}if(t===!0){let f=Math.acos(lt(s[0].dot(s[e]),-1,1));f/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(f=-f);for(let g=1;g<=e;g++)s[g].applyMatrix4(c.makeRotationAxis(r[g],f*g)),o[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Vo=class extends $n{constructor(e=0,t=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new Me){let i=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+e*s,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return i.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Go=class extends Vo{constructor(e,t,i,r,s,o){super(e,t,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function yd(){let n=0,e=0,t=0,i=0;function r(s,o,a,c){n=s,e=a,t=-3*s+3*o-2*a-c,i=2*s-2*o+a+c}return{initCatmullRom:function(s,o,a,c,l){r(o,a,l*(a-s),l*(c-o))},initNonuniformCatmullRom:function(s,o,a,c,l,h,u){let d=(o-s)/l-(a-s)/(l+h)+(a-o)/h,f=(a-o)/h-(c-o)/(h+u)+(c-a)/u;d*=h,f*=h,r(o,a,d,f)},calc:function(s){let o=s*s,a=o*s;return n+e*s+t*o+i*a}}}var Al=new H,Of=new yd,zf=new yd,Hf=new yd,ai=class extends $n{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new H){let i=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let l,h;this.closed||a>0?l=r[(a-1)%s]:(Al.subVectors(r[0],r[1]).add(r[0]),l=Al);let u=r[a%s],d=r[(a+1)%s];if(this.closed||a+2<s?h=r[(a+2)%s]:(Al.subVectors(r[s-1],r[s-2]).add(r[s-1]),h=Al),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),Of.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,g,v,m),zf.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,g,v,m),Hf.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,g,v,m)}else this.curveType==="catmullrom"&&(Of.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),zf.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),Hf.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return i.set(Of.calc(c),zf.calc(c),Hf.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new H().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function g0(n,e,t,i,r){let s=(i-e)*.5,o=(r-t)*.5,a=n*n,c=n*a;return(2*t-2*i+s+o)*c+(-3*t+3*i-2*s-o)*a+s*n+t}function uv(n,e){let t=1-n;return t*t*e}function fv(n,e){return 2*(1-n)*n*e}function dv(n,e){return n*n*e}function Ha(n,e,t,i){return uv(n,e)+fv(n,t)+dv(n,i)}function pv(n,e){let t=1-n;return t*t*t*e}function mv(n,e){let t=1-n;return 3*t*t*n*e}function gv(n,e){return 3*(1-n)*n*n*e}function vv(n,e){return n*n*n*e}function Va(n,e,t,i,r){return pv(n,e)+mv(n,t)+gv(n,i)+vv(n,r)}var ac=class extends $n{constructor(e=new Me,t=new Me,i=new Me,r=new Me){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new Me){let i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Va(e,r.x,s.x,o.x,a.x),Va(e,r.y,s.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Vl=class extends $n{constructor(e=new H,t=new H,i=new H,r=new H){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new H){let i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Va(e,r.x,s.x,o.x,a.x),Va(e,r.y,s.y,o.y,a.y),Va(e,r.z,s.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},cc=class extends $n{constructor(e=new Me,t=new Me){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Me){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Me){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Gl=class extends $n{constructor(e=new H,t=new H){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new H){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new H){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},lc=class extends $n{constructor(e=new Me,t=new Me,i=new Me){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Me){let i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(Ha(e,r.x,s.x,o.x),Ha(e,r.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},hc=class extends $n{constructor(e=new H,t=new H,i=new H){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new H){let i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(Ha(e,r.x,s.x,o.x),Ha(e,r.y,s.y,o.y),Ha(e,r.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Os=class extends $n{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Me){let i=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,c=r[o===0?o:o-1],l=r[o],h=r[o>r.length-2?r.length-1:o+1],u=r[o>r.length-3?r.length-1:o+2];return i.set(g0(a,c.x,l.x,h.x,u.x),g0(a,c.y,l.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new Me().fromArray(r))}return this}},Wl=Object.freeze({__proto__:null,ArcCurve:Go,CatmullRomCurve3:ai,CubicBezierCurve:ac,CubicBezierCurve3:Vl,EllipseCurve:Vo,LineCurve:cc,LineCurve3:Gl,QuadraticBezierCurve:lc,QuadraticBezierCurve3:hc,SplineCurve:Os}),ql=class extends $n{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Wl[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=i){let o=r[s]-i,a=this.curves[s],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let r=0,s=this.curves;r<s.length;r++){let o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(new Wl[r.type]().fromJSON(r))}return this}},On=class extends ql{constructor(e){super(),this.type="Path",this.currentPoint=new Me,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new cc(this.currentPoint.clone(),new Me(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){let s=new lc(this.currentPoint.clone(),new Me(e,t),new Me(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,s,o){let a=new ac(this.currentPoint.clone(),new Me(e,t),new Me(i,r),new Me(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Os(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,s,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,i,r,s,o),this}absarc(e,t,i,r,s,o){return this.absellipse(e,t,i,i,r,s,o),this}ellipse(e,t,i,r,s,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,i,r,s,o,a,c),this}absellipse(e,t,i,r,s,o,a,c){let l=new Vo(e,t,i,r,s,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},bt=class extends On{constructor(e){super(e),this.uuid=cs(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(new On().fromJSON(r))}return this}};function xv(n,e,t=2){let i=e&&e.length,r=i?e[0]*t:n.length,s=lm(n,0,r,t,!0),o=[];if(!s||s.next===s.prev)return o;let a,c,l;if(i&&(s=wv(n,e,s,t)),n.length>80*t){a=1/0,c=1/0;let h=-1/0,u=-1/0;for(let d=t;d<r;d+=t){let f=n[d],g=n[d+1];f<a&&(a=f),g<c&&(c=g),f>h&&(h=f),g>u&&(u=g)}l=Math.max(h-a,u-c),l=l!==0?32767/l:0}return uc(s,o,t,a,c,l,0),o}function lm(n,e,t,i,r){let s;if(r===Fv(n,e,t,i)>0)for(let o=e;o<t;o+=i)s=v0(o/i|0,n[o],n[o+1],s);else for(let o=t-i;o>=e;o-=i)s=v0(o/i|0,n[o],n[o+1],s);return s&&Wo(s,s.next)&&(dc(s),s=s.next),s}function zs(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Wo(t,t.next)||Wt(t.prev,t,t.next)===0)){if(dc(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function uc(n,e,t,i,r,s,o){if(!n)return;!o&&s&&Rv(n,i,r,s);let a=n;for(;n.prev!==n.next;){let c=n.prev,l=n.next;if(s?_v(n,i,r,s):yv(n)){e.push(c.i,n.i,l.i),dc(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=bv(zs(n),e),uc(n,e,t,i,r,s,2)):o===2&&Mv(n,e,t,i,r,s):uc(zs(n),e,t,i,r,s,1);break}}}function yv(n){let e=n.prev,t=n,i=n.next;if(Wt(e,t,i)>=0)return!1;let r=e.x,s=t.x,o=i.x,a=e.y,c=t.y,l=i.y,h=Math.min(r,s,o),u=Math.min(a,c,l),d=Math.max(r,s,o),f=Math.max(a,c,l),g=i.next;for(;g!==e;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&ka(r,a,s,c,o,l,g.x,g.y)&&Wt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function _v(n,e,t,i){let r=n.prev,s=n,o=n.next;if(Wt(r,s,o)>=0)return!1;let a=r.x,c=s.x,l=o.x,h=r.y,u=s.y,d=o.y,f=Math.min(a,c,l),g=Math.min(h,u,d),v=Math.max(a,c,l),m=Math.max(h,u,d),p=Jf(f,g,e,t,i),_=Jf(v,m,e,t,i),y=n.prevZ,x=n.nextZ;for(;y&&y.z>=p&&x&&x.z<=_;){if(y.x>=f&&y.x<=v&&y.y>=g&&y.y<=m&&y!==r&&y!==o&&ka(a,h,c,u,l,d,y.x,y.y)&&Wt(y.prev,y,y.next)>=0||(y=y.prevZ,x.x>=f&&x.x<=v&&x.y>=g&&x.y<=m&&x!==r&&x!==o&&ka(a,h,c,u,l,d,x.x,x.y)&&Wt(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;y&&y.z>=p;){if(y.x>=f&&y.x<=v&&y.y>=g&&y.y<=m&&y!==r&&y!==o&&ka(a,h,c,u,l,d,y.x,y.y)&&Wt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;x&&x.z<=_;){if(x.x>=f&&x.x<=v&&x.y>=g&&x.y<=m&&x!==r&&x!==o&&ka(a,h,c,u,l,d,x.x,x.y)&&Wt(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function bv(n,e){let t=n;do{let i=t.prev,r=t.next.next;!Wo(i,r)&&um(i,t,t.next,r)&&fc(i,r)&&fc(r,i)&&(e.push(i.i,t.i,r.i),dc(t),dc(t.next),t=n=r),t=t.next}while(t!==n);return zs(t)}function Mv(n,e,t,i,r,s){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Pv(o,a)){let c=fm(o,a);o=zs(o,o.next),c=zs(c,c.next),uc(o,e,t,i,r,s,0),uc(c,e,t,i,r,s,0);return}a=a.next}o=o.next}while(o!==n)}function wv(n,e,t,i){let r=[];for(let s=0,o=e.length;s<o;s++){let a=e[s]*i,c=s<o-1?e[s+1]*i:n.length,l=lm(n,a,c,i,!1);l===l.next&&(l.steiner=!0),r.push(Iv(l))}r.sort(Ev);for(let s=0;s<r.length;s++)t=Sv(r[s],t);return t}function Ev(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=i-r}return t}function Sv(n,e){let t=Tv(n,e);if(!t)return e;let i=fm(t,n);return zs(i,i.next),zs(t,t.next)}function Tv(n,e){let t=e,i=n.x,r=n.y,s=-1/0,o;if(Wo(n,t))return t;do{if(Wo(n,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let u=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=i&&u>s&&(s=u,o=t.x<t.next.x?t:t.next,u===i))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;t=o;do{if(i>=t.x&&t.x>=c&&i!==t.x&&hm(r<l?i:s,r,c,l,r<l?s:i,r,t.x,t.y)){let u=Math.abs(r-t.y)/(i-t.x);fc(t,n)&&(u<h||u===h&&(t.x>o.x||t.x===o.x&&Av(o,t)))&&(o=t,h=u)}t=t.next}while(t!==a);return o}function Av(n,e){return Wt(n.prev,n,e.prev)<0&&Wt(e.next,n,n.next)<0}function Rv(n,e,t,i){let r=n;do r.z===0&&(r.z=Jf(r.x,r.y,e,t,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,Cv(r)}function Cv(n){let e,t=1;do{let i=n,r;n=null;let s=null;for(e=0;i;){e++;let o=i,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||i.z<=o.z)?(r=i,i=i.nextZ,a--):(r=o,o=o.nextZ,c--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;i=o}s.nextZ=null,t*=2}while(e>1);return n}function Jf(n,e,t,i,r){return n=(n-t)*r|0,e=(e-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function Iv(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function hm(n,e,t,i,r,s,o,a){return(r-o)*(e-a)>=(n-o)*(s-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(i-a)}function ka(n,e,t,i,r,s,o,a){return!(n===o&&e===a)&&hm(n,e,t,i,r,s,o,a)}function Pv(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!Lv(n,e)&&(fc(n,e)&&fc(e,n)&&Dv(n,e)&&(Wt(n.prev,n,e.prev)||Wt(n,e.prev,e))||Wo(n,e)&&Wt(n.prev,n,n.next)>0&&Wt(e.prev,e,e.next)>0)}function Wt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Wo(n,e){return n.x===e.x&&n.y===e.y}function um(n,e,t,i){let r=Cl(Wt(n,e,t)),s=Cl(Wt(n,e,i)),o=Cl(Wt(t,i,n)),a=Cl(Wt(t,i,e));return!!(r!==s&&o!==a||r===0&&Rl(n,t,e)||s===0&&Rl(n,i,e)||o===0&&Rl(t,n,i)||a===0&&Rl(t,e,i))}function Rl(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Cl(n){return n>0?1:n<0?-1:0}function Lv(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&um(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function fc(n,e){return Wt(n.prev,n,n.next)<0?Wt(n,e,n.next)>=0&&Wt(n,n.prev,e)>=0:Wt(n,e,n.prev)<0||Wt(n,n.next,e)<0}function Dv(n,e){let t=n,i=!1,r=(n.x+e.x)/2,s=(n.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function fm(n,e){let t=jf(n.i,n.x,n.y),i=jf(e.i,e.x,e.y),r=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function v0(n,e,t,i){let r=jf(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function dc(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function jf(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Fv(n,e,t,i){let r=0;for(let s=e,o=t-i;s<t;s+=i)r+=(n[o]-n[s])*(n[s+1]+n[o+1]),o=s;return r}var Qf=class{static triangulate(e,t,i=2){return xv(e,t,i)}},Di=class n{static area(e){let t=e.length,i=0;for(let r=t-1,s=0;s<t;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],r=[],s=[];x0(e),y0(i,e);let o=e.length;t.forEach(x0);for(let c=0;c<t.length;c++)r.push(o),o+=t[c].length,y0(i,t[c]);let a=Qf.triangulate(i,r);for(let c=0;c<a.length;c+=3)s.push(a.slice(c,c+3));return s}};function x0(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function y0(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var bn=class n extends Ye{constructor(e=new bt([new Me(.5,.5),new Me(-.5,.5),new Me(-.5,-.5),new Me(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,r=[],s=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new Pe(r,3)),this.setAttribute("uv",new Pe(s,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:Uv,y,x=!1,b,M,R,A;p&&(y=p.getSpacedPoints(h),x=!0,d=!1,b=p.computeFrenetFrames(h,!1),M=new H,R=new H,A=new H),d||(m=0,f=0,g=0,v=0);let E=a.extractPoints(l),w=E.shape,T=E.holes;if(!Di.isClockWise(w)){w=w.reverse();for(let q=0,j=T.length;q<j;q++){let ie=T[q];Di.isClockWise(ie)&&(T[q]=ie.reverse())}}function C(q){let ie=10000000000000001e-36,$=q[0];for(let ce=1;ce<=q.length;ce++){let oe=ce%q.length,le=q[oe],me=le.x-$.x,Se=le.y-$.y,D=me*me+Se*Se,I=Math.max(Math.abs(le.x),Math.abs(le.y),Math.abs($.x),Math.abs($.y)),G=ie*I*I;if(D<=G){q.splice(oe,1),ce--;continue}$=le}}C(w),T.forEach(C);let P=T.length,L=w;for(let q=0;q<P;q++){let j=T[q];w=w.concat(j)}function F(q,j,ie){return j||console.error("THREE.ExtrudeGeometry: vec does not exist"),q.clone().addScaledVector(j,ie)}let k=w.length;function N(q,j,ie){let $,ce,oe,le=q.x-j.x,me=q.y-j.y,Se=ie.x-q.x,D=ie.y-q.y,I=le*le+me*me,G=le*D-me*Se;if(Math.abs(G)>Number.EPSILON){let Z=Math.sqrt(I),se=Math.sqrt(Se*Se+D*D),W=j.x-me/Z,ue=j.y+le/Z,ae=ie.x-D/se,ne=ie.y+Se/se,ee=((ae-W)*D-(ne-ue)*Se)/(le*D-me*Se);$=W+le*ee-q.x,ce=ue+me*ee-q.y;let K=$*$+ce*ce;if(K<=2)return new Me($,ce);oe=Math.sqrt(K/2)}else{let Z=!1;le>Number.EPSILON?Se>Number.EPSILON&&(Z=!0):le<-Number.EPSILON?Se<-Number.EPSILON&&(Z=!0):Math.sign(me)===Math.sign(D)&&(Z=!0),Z?($=-me,ce=le,oe=Math.sqrt(I)):($=le,ce=me,oe=Math.sqrt(I/2))}return new Me($/oe,ce/oe)}let V=[];for(let q=0,j=L.length,ie=j-1,$=q+1;q<j;q++,ie++,$++)ie===j&&(ie=0),$===j&&($=0),V[q]=N(L[q],L[ie],L[$]);let U=[],O,X=V.concat();for(let q=0,j=P;q<j;q++){let ie=T[q];O=[];for(let $=0,ce=ie.length,oe=ce-1,le=$+1;$<ce;$++,oe++,le++)oe===ce&&(oe=0),le===ce&&(le=0),O[$]=N(ie[$],ie[oe],ie[le]);U.push(O),X=X.concat(O)}let J;if(m===0)J=Di.triangulateShape(L,T);else{let q=[],j=[];for(let ie=0;ie<m;ie++){let $=ie/m,ce=f*Math.cos($*Math.PI/2),oe=g*Math.sin($*Math.PI/2)+v;for(let le=0,me=L.length;le<me;le++){let Se=F(L[le],V[le],oe);we(Se.x,Se.y,-ce),$===0&&q.push(Se)}for(let le=0,me=P;le<me;le++){let Se=T[le];O=U[le];let D=[];for(let I=0,G=Se.length;I<G;I++){let Z=F(Se[I],O[I],oe);we(Z.x,Z.y,-ce),$===0&&D.push(Z)}$===0&&j.push(D)}}J=Di.triangulateShape(q,j)}let re=J.length,he=g+v;for(let q=0;q<k;q++){let j=d?F(w[q],X[q],he):w[q];x?(R.copy(b.normals[0]).multiplyScalar(j.x),M.copy(b.binormals[0]).multiplyScalar(j.y),A.copy(y[0]).add(R).add(M),we(A.x,A.y,A.z)):we(j.x,j.y,0)}for(let q=1;q<=h;q++)for(let j=0;j<k;j++){let ie=d?F(w[j],X[j],he):w[j];x?(R.copy(b.normals[q]).multiplyScalar(ie.x),M.copy(b.binormals[q]).multiplyScalar(ie.y),A.copy(y[q]).add(R).add(M),we(A.x,A.y,A.z)):we(ie.x,ie.y,u/h*q)}for(let q=m-1;q>=0;q--){let j=q/m,ie=f*Math.cos(j*Math.PI/2),$=g*Math.sin(j*Math.PI/2)+v;for(let ce=0,oe=L.length;ce<oe;ce++){let le=F(L[ce],V[ce],$);we(le.x,le.y,u+ie)}for(let ce=0,oe=T.length;ce<oe;ce++){let le=T[ce];O=U[ce];for(let me=0,Se=le.length;me<Se;me++){let D=F(le[me],O[me],$);x?we(D.x,D.y+y[h-1].y,y[h-1].x+ie):we(D.x,D.y,u+ie)}}}Y(),te();function Y(){let q=r.length/3;if(d){let j=0,ie=k*j;for(let $=0;$<re;$++){let ce=J[$];xe(ce[2]+ie,ce[1]+ie,ce[0]+ie)}j=h+m*2,ie=k*j;for(let $=0;$<re;$++){let ce=J[$];xe(ce[0]+ie,ce[1]+ie,ce[2]+ie)}}else{for(let j=0;j<re;j++){let ie=J[j];xe(ie[2],ie[1],ie[0])}for(let j=0;j<re;j++){let ie=J[j];xe(ie[0]+k*h,ie[1]+k*h,ie[2]+k*h)}}i.addGroup(q,r.length/3-q,0)}function te(){let q=r.length/3,j=0;ge(L,j),j+=L.length;for(let ie=0,$=T.length;ie<$;ie++){let ce=T[ie];ge(ce,j),j+=ce.length}i.addGroup(q,r.length/3-q,1)}function ge(q,j){let ie=q.length;for(;--ie>=0;){let $=ie,ce=ie-1;ce<0&&(ce=q.length-1);for(let oe=0,le=h+m*2;oe<le;oe++){let me=k*oe,Se=k*(oe+1),D=j+$+me,I=j+ce+me,G=j+ce+Se,Z=j+$+Se;Re(D,I,G,Z)}}}function we(q,j,ie){c.push(q),c.push(j),c.push(ie)}function xe(q,j,ie){ke(q),ke(j),ke(ie);let $=r.length/3,ce=_.generateTopUV(i,r,$-3,$-2,$-1);B(ce[0]),B(ce[1]),B(ce[2])}function Re(q,j,ie,$){ke(q),ke(j),ke($),ke(j),ke(ie),ke($);let ce=r.length/3,oe=_.generateSideWallUV(i,r,ce-6,ce-3,ce-2,ce-1);B(oe[0]),B(oe[1]),B(oe[3]),B(oe[1]),B(oe[2]),B(oe[3])}function ke(q){r.push(c[q*3+0]),r.push(c[q*3+1]),r.push(c[q*3+2])}function B(q){s.push(q.x),s.push(q.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return Nv(t,i,e)}static fromJSON(e,t){let i=[];for(let s=0,o=e.shapes.length;s<o;s++){let a=t[e.shapes[s]];i.push(a)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new Wl[r.type]().fromJSON(r)),new n(i,e.options)}},Uv={generateTopUV:function(n,e,t,i,r){let s=e[t*3],o=e[t*3+1],a=e[i*3],c=e[i*3+1],l=e[r*3],h=e[r*3+1];return[new Me(s,o),new Me(a,c),new Me(l,h)]},generateSideWallUV:function(n,e,t,i,r,s){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[i*3],h=e[i*3+1],u=e[i*3+2],d=e[r*3],f=e[r*3+1],g=e[r*3+2],v=e[s*3],m=e[s*3+1],p=e[s*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new Me(o,1-c),new Me(l,1-u),new Me(d,1-g),new Me(v,1-p)]:[new Me(a,1-c),new Me(h,1-u),new Me(f,1-g),new Me(m,1-p)]}};function Nv(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,r=n.length;i<r;i++){let s=n[i];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Ir=class n extends Ye{constructor(e=[new Me(0,-.5),new Me(.5,0),new Me(0,.5)],t=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:r},t=Math.floor(t),r=lt(r,0,Math.PI*2);let s=[],o=[],a=[],c=[],l=[],h=1/t,u=new H,d=new Me,f=new H,g=new H,v=new H,m=0,p=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:m=e[_+1].x-e[_].x,p=e[_+1].y-e[_].y,f.x=p*1,f.y=-m,f.z=p*0,v.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case e.length-1:c.push(v.x,v.y,v.z);break;default:m=e[_+1].x-e[_].x,p=e[_+1].y-e[_].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),c.push(f.x,f.y,f.z),v.copy(g)}for(let _=0;_<=t;_++){let y=i+_*h*r,x=Math.sin(y),b=Math.cos(y);for(let M=0;M<=e.length-1;M++){u.x=e[M].x*x,u.y=e[M].y,u.z=e[M].x*b,o.push(u.x,u.y,u.z),d.x=_/t,d.y=M/(e.length-1),a.push(d.x,d.y);let R=c[3*M+0]*x,A=c[3*M+1],E=c[3*M+0]*b;l.push(R,A,E)}}for(let _=0;_<t;_++)for(let y=0;y<e.length-1;y++){let x=y+_*e.length,b=x,M=x+e.length,R=x+e.length+1,A=x+1;s.push(b,M,A),s.push(R,A,M)}this.setIndex(s),this.setAttribute("position",new Pe(o,3)),this.setAttribute("uv",new Pe(a,2)),this.setAttribute("normal",new Pe(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},pc=class n extends Hl{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,r,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Mt=class n extends Ye{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(i),c=Math.floor(r),l=a+1,h=c+1,u=e/a,d=t/c,f=[],g=[],v=[],m=[];for(let p=0;p<h;p++){let _=p*d-o;for(let y=0;y<l;y++){let x=y*u-s;g.push(x,-_,0),v.push(0,0,1),m.push(y/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let _=0;_<a;_++){let y=_+l*p,x=_+l*(p+1),b=_+1+l*(p+1),M=_+1+l*p;f.push(y,x,M),f.push(x,b,M)}this.setIndex(f),this.setAttribute("position",new Pe(g,3)),this.setAttribute("normal",new Pe(v,3)),this.setAttribute("uv",new Pe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},mc=class n extends Ye{constructor(e=.5,t=1,i=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:o},i=Math.max(3,i),r=Math.max(1,r);let a=[],c=[],l=[],h=[],u=e,d=(t-e)/r,f=new H,g=new Me;for(let v=0;v<=r;v++){for(let m=0;m<=i;m++){let p=s+m/i*o;f.x=u*Math.cos(p),f.y=u*Math.sin(p),c.push(f.x,f.y,f.z),l.push(0,0,1),g.x=(f.x/t+1)/2,g.y=(f.y/t+1)/2,h.push(g.x,g.y)}u+=d}for(let v=0;v<r;v++){let m=v*(i+1);for(let p=0;p<i;p++){let _=p+m,y=_,x=_+i+1,b=_+i+2,M=_+1;a.push(y,x,M),a.push(x,b,M)}}this.setIndex(a),this.setAttribute("position",new Pe(c,3)),this.setAttribute("normal",new Pe(l,3)),this.setAttribute("uv",new Pe(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Pr=class n extends Ye{constructor(e=new bt([new Me(0,.5),new Me(-.5,-.5),new Me(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],r=[],s=[],o=[],a=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let h=0;h<e.length;h++)l(e[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(i),this.setAttribute("position",new Pe(r,3)),this.setAttribute("normal",new Pe(s,3)),this.setAttribute("uv",new Pe(o,2));function l(h){let u=r.length/3,d=h.extractPoints(t),f=d.shape,g=d.holes;Di.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,p=g.length;m<p;m++){let _=g[m];Di.isClockWise(_)===!0&&(g[m]=_.reverse())}let v=Di.triangulateShape(f,g);for(let m=0,p=g.length;m<p;m++){let _=g[m];f=f.concat(_)}for(let m=0,p=f.length;m<p;m++){let _=f[m];r.push(_.x,_.y,0),s.push(0,0,1),o.push(_.x,_.y)}for(let m=0,p=v.length;m<p;m++){let _=v[m],y=_[0]+u,x=_[1]+u,b=_[2]+u;i.push(y,x,b),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Bv(t,e)}static fromJSON(e,t){let i=[];for(let r=0,s=e.shapes.length;r<s;r++){let o=t[e.shapes[r]];i.push(o)}return new n(i,e.curveSegments)}};function Bv(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){let r=n[t];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e}var Mn=class n extends Ye{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new H,d=new H,f=[],g=[],v=[],m=[];for(let p=0;p<=i;p++){let _=[],y=p/i,x=0;p===0&&o===0?x=.5/t:p===i&&c===Math.PI&&(x=-.5/t);for(let b=0;b<=t;b++){let M=b/t;u.x=-e*Math.cos(r+M*s)*Math.sin(o+y*a),u.y=e*Math.cos(o+y*a),u.z=e*Math.sin(r+M*s)*Math.sin(o+y*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),m.push(M+x,1-y),_.push(l++)}h.push(_)}for(let p=0;p<i;p++)for(let _=0;_<t;_++){let y=h[p][_+1],x=h[p][_],b=h[p+1][_],M=h[p+1][_+1];(p!==0||o>0)&&f.push(y,x,M),(p!==i-1||c<Math.PI)&&f.push(x,b,M)}this.setIndex(f),this.setAttribute("position",new Pe(g,3)),this.setAttribute("normal",new Pe(v,3)),this.setAttribute("uv",new Pe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Fi=class n extends Ye{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s},i=Math.floor(i),r=Math.floor(r);let o=[],a=[],c=[],l=[],h=new H,u=new H,d=new H;for(let f=0;f<=i;f++)for(let g=0;g<=r;g++){let v=g/r*s,m=f/i*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(v),u.y=(e+t*Math.cos(m))*Math.sin(v),u.z=t*Math.sin(m),a.push(u.x,u.y,u.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(g/r),l.push(f/i)}for(let f=1;f<=i;f++)for(let g=1;g<=r;g++){let v=(r+1)*f+g-1,m=(r+1)*(f-1)+g-1,p=(r+1)*(f-1)+g,_=(r+1)*f+g;o.push(v,m,_),o.push(m,p,_)}this.setIndex(o),this.setAttribute("position",new Pe(a,3)),this.setAttribute("normal",new Pe(c,3)),this.setAttribute("uv",new Pe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Ki=class n extends Ye{constructor(e=new hc(new H(-1,-1,0),new H(-1,1,0),new H(1,1,0)),t=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:r,closed:s};let o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new H,c=new H,l=new Me,h=new H,u=[],d=[],f=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new Pe(u,3)),this.setAttribute("normal",new Pe(d,3)),this.setAttribute("uv",new Pe(f,2));function v(){for(let y=0;y<t;y++)m(y);m(s===!1?t:0),_(),p()}function m(y){h=e.getPointAt(y/t,h);let x=o.normals[y],b=o.binormals[y];for(let M=0;M<=r;M++){let R=M/r*Math.PI*2,A=Math.sin(R),E=-Math.cos(R);c.x=E*x.x+A*b.x,c.y=E*x.y+A*b.y,c.z=E*x.z+A*b.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=h.x+i*c.x,a.y=h.y+i*c.y,a.z=h.z+i*c.z,u.push(a.x,a.y,a.z)}}function p(){for(let y=1;y<=t;y++)for(let x=1;x<=r;x++){let b=(r+1)*(y-1)+(x-1),M=(r+1)*y+(x-1),R=(r+1)*y+x,A=(r+1)*(y-1)+x;g.push(b,M,A),g.push(M,R,A)}}function _(){for(let y=0;y<=t;y++)for(let x=0;x<=r;x++)l.x=y/t,l.y=x/r,f.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new Wl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var ft=class extends Rr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ue(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qh,this.normalScale=new Me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var gc=class extends Rr{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qh,this.normalScale=new Me(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qt,this.combine=ph,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},vc=class extends Rr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=J0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Xl=class extends Rr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Il(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function kv(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Hs=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];e:{t:{let o;n:{i:if(!(e<r)){for(let a=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=r,r=t[++i],e<r)break t}o=t.length;break n}if(!(e>=s)){let a=t[1];e<a&&(i=2,s=a);for(let c=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(r=s,s=t[--i-1],e>=s)break t}o=i,i=0;break n}break e}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=i[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Yl=class extends Hs{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:qf,endingEnd:qf}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],c=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case Xf:s=e,a=2*t-i;break;case Yf:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Xf:o=e,c=2*i-t;break;case Yf:o=1,c=i+r[1]-r[0];break;default:o=e-1,c=t}let l=(i-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-i),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(i-t)/(r-t),v=g*g,m=v*g,p=-d*m+2*d*v-d*g,_=(1+d)*m+(-1.5-2*d)*v+(-.5+d)*g+1,y=(-1-f)*m+(1.5+f)*v+.5*g,x=f*m-f*v;for(let b=0;b!==a;++b)s[b]=p*o[h+b]+_*o[l+b]+y*o[c+b]+x*o[u+b];return s}},Zl=class extends Hs{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(i-t)/(r-t),u=1-h;for(let d=0;d!==a;++d)s[d]=o[l+d]*u+o[c+d]*h;return s}},$l=class extends Hs{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Mi=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Il(t,this.TimeBufferType),this.values=Il(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Il(e.times,Array),values:Il(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new $l(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Zl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Yl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ga:t=this.InterpolantFactoryMethodDiscrete;break;case Ul:t=this.InterpolantFactoryMethodLinear;break;case Pl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ga;case this.InterpolantFactoryMethodLinear:return Ul;case this.InterpolantFactoryMethodSmooth:return Pl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,s=0,o=r-1;for(;s!==r&&i[s]<e;)++s;for(;o!==-1&&i[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(r!==void 0&&kv(r))for(let a=0,c=r.length;a!==c;++a){let l=r[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Pl,s=e.length-1,o=1;for(let a=1;a<s;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(r)c=!0;else{let u=a*i,d=u-i,f=u+i;for(let g=0;g!==i;++g){let v=t[u+g];if(v!==t[d+g]||v!==t[f+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*i,d=o*i;for(let f=0;f!==i;++f)t[d+f]=t[u+f]}++o}}if(s>0){e[o]=e[s];for(let a=s*i,c=o*i,l=0;l!==i;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};Mi.prototype.ValueTypeName="";Mi.prototype.TimeBufferType=Float32Array;Mi.prototype.ValueBufferType=Float32Array;Mi.prototype.DefaultInterpolation=Ul;var ss=class extends Mi{constructor(e,t,i){super(e,t,i)}};ss.prototype.ValueTypeName="bool";ss.prototype.ValueBufferType=Array;ss.prototype.DefaultInterpolation=Ga;ss.prototype.InterpolantFactoryMethodLinear=void 0;ss.prototype.InterpolantFactoryMethodSmooth=void 0;var Kl=class extends Mi{constructor(e,t,i,r){super(e,t,i,r)}};Kl.prototype.ValueTypeName="color";var Jl=class extends Mi{constructor(e,t,i,r){super(e,t,i,r)}};Jl.prototype.ValueTypeName="number";var jl=class extends Hs{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-t)/(r-t),l=e*a;for(let h=l+a;l!==h;l+=4)Lt.slerpFlat(s,0,o,l-a,o,l,c);return s}},xc=class extends Mi{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new jl(this.times,this.values,this.getValueSize(),e)}};xc.prototype.ValueTypeName="quaternion";xc.prototype.InterpolantFactoryMethodSmooth=void 0;var os=class extends Mi{constructor(e,t,i){super(e,t,i)}};os.prototype.ValueTypeName="string";os.prototype.ValueBufferType=Array;os.prototype.DefaultInterpolation=Ga;os.prototype.InterpolantFactoryMethodLinear=void 0;os.prototype.InterpolantFactoryMethodSmooth=void 0;var Ql=class extends Mi{constructor(e,t,i,r){super(e,t,i,r)}};Ql.prototype.ValueTypeName="vector";var eh=class{constructor(e,t,i){let r=this,s=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(h){a++,s===!1&&r.onStart!==void 0&&r.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],g=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},dm=new eh,th=class{constructor(e){this.manager=e!==void 0?e:dm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};th.DEFAULT_MATERIAL_NAME="__DEFAULT";var qo=class extends an{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ue(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Vs=class extends qo{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(an.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ue(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Vf=new Oe,_0=new H,b0=new H,nh=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Me(512,512),this.mapType=wi,this.map=null,this.mapPass=null,this.matrix=new Oe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new rs,this._frameExtents=new Me(1,1),this._viewportCount=1,this._viewports=[new nt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;_0.setFromMatrixPosition(e.matrixWorld),t.position.copy(_0),b0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(b0),t.updateMatrixWorld(),Vf.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Vf,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Vf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var M0=new Oe,Ba=new H,Gf=new H,ed=class extends nh{constructor(){super(new Kt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Me(4,2),this._viewportCount=6,this._viewports=[new nt(2,1,1,1),new nt(0,1,1,1),new nt(3,1,1,1),new nt(1,1,1,1),new nt(3,0,1,1),new nt(1,0,1,1)],this._cubeDirections=[new H(1,0,0),new H(-1,0,0),new H(0,0,1),new H(0,0,-1),new H(0,1,0),new H(0,-1,0)],this._cubeUps=[new H(0,1,0),new H(0,1,0),new H(0,1,0),new H(0,1,0),new H(0,0,1),new H(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,r=this.matrix,s=e.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),Ba.setFromMatrixPosition(e.matrixWorld),i.position.copy(Ba),Gf.copy(i.position),Gf.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(Gf),i.updateMatrixWorld(),r.makeTranslation(-Ba.x,-Ba.y,-Ba.z),M0.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(M0,i.coordinateSystem,i.reversedDepth)}},or=class extends qo{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new ed}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Gs=class extends ks{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,o=i+e,a=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},td=class extends nh{constructor(){super(new Gs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ws=class extends qo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(an.DEFAULT_UP),this.updateMatrix(),this.target=new an,this.shadow=new td}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var ih=class extends Kt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var _d="\\[\\]\\.:\\/",Ov=new RegExp("["+_d+"]","g"),bd="[^"+_d+"]",zv="[^"+_d.replace("\\.","")+"]",Hv=/((?:WC+[\/:])*)/.source.replace("WC",bd),Vv=/(WCOD+)?/.source.replace("WCOD",zv),Gv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",bd),Wv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",bd),qv=new RegExp("^"+Hv+Vv+Gv+Wv+"$"),Xv=["material","materials","bones","map"],nd=class{constructor(e,t,i){let r=i||Pt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Pt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Ov,"")}static parseTrackName(e){let t=qv.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);Xv.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let c=i(a.children);if(c)return c}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[r];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Pt.Composite=nd;Pt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Pt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Pt.prototype.GetterByBindingType=[Pt.prototype._getValue_direct,Pt.prototype._getValue_array,Pt.prototype._getValue_arrayElement,Pt.prototype._getValue_toArray];Pt.prototype.SetterByBindingTypeAndVersioning=[[Pt.prototype._setValue_direct,Pt.prototype._setValue_direct_setNeedsUpdate,Pt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_array,Pt.prototype._setValue_array_setNeedsUpdate,Pt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_arrayElement,Pt.prototype._setValue_arrayElement_setNeedsUpdate,Pt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_fromArray,Pt.prototype._setValue_fromArray_setNeedsUpdate,Pt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var DE=new Float32Array(1);function Md(n,e,t,i){let r=Yv(i);switch(t){case ud:return n*e;case Mh:return n*e/r.components*r.byteLength;case Mc:return n*e/r.components*r.byteLength;case as:return n*e*2/r.components*r.byteLength;case wh:return n*e*2/r.components*r.byteLength;case fd:return n*e*3/r.components*r.byteLength;case Yn:return n*e*4/r.components*r.byteLength;case Eh:return n*e*4/r.components*r.byteLength;case wc:case Ec:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Sc:case Tc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Th:case Rh:return Math.max(n,16)*Math.max(e,8)/4;case Sh:case Ah:return Math.max(n,8)*Math.max(e,8)/2;case Ch:case Ih:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ph:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Lh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Dh:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Fh:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Uh:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Nh:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Bh:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case kh:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Oh:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case zh:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Hh:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Vh:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Gh:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Wh:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case qh:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Xh:case Yh:case Zh:return Math.ceil(n/4)*Math.ceil(e/4)*16;case $h:case Kh:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Jh:case jh:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Yv(n){switch(n){case wi:case ad:return{byteLength:1,components:1};case Xo:case cd:case cr:return{byteLength:2,components:1};case _h:case bh:return{byteLength:2,components:4};case Fr:case yh:case oi:return{byteLength:4,components:1};case ld:case hd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Bm(){let n=null,e=!1,t=null,i=null;function r(s,o){t(s,o),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function ex(n){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,u=l.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=n.SHORT;else if(l instanceof Uint32Array)f=n.UNSIGNED_INT;else if(l instanceof Int32Array)f=n.INT;else if(l instanceof Int8Array)f=n.BYTE;else if(l instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,c,l){let h=c.array,u=c.updateRanges;if(n.bindBuffer(l,a),u.length===0)n.bufferSubData(l,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],v=u[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,u[d]=v)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let v=u[f];n.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(n.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:r,remove:s,update:o}}var tx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,nx=`#ifdef USE_ALPHAHASH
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
#endif`,ix=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,rx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,sx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ox=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ax=`#ifdef USE_AOMAP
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
#endif`,cx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,lx=`#ifdef USE_BATCHING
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
#endif`,hx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ux=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,fx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,dx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,px=`#ifdef USE_IRIDESCENCE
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
#endif`,mx=`#ifdef USE_BUMPMAP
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
#endif`,gx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,vx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,xx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,yx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,_x=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,bx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Mx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,wx=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Ex=`#define PI 3.141592653589793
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
} // validated`,Sx=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Tx=`vec3 transformedNormal = objectNormal;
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
#endif`,Ax=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Rx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Cx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ix=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Px="gl_FragColor = linearToOutputTexel( gl_FragColor );",Lx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Dx=`#ifdef USE_ENVMAP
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
#endif`,Fx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ux=`#ifdef USE_ENVMAP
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
#endif`,Nx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Bx=`#ifdef USE_ENVMAP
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
#endif`,kx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ox=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,zx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Hx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Vx=`#ifdef USE_GRADIENTMAP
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
}`,Gx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Wx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,qx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Xx=`uniform bool receiveShadow;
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
#endif`,Yx=`#ifdef USE_ENVMAP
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
#endif`,Zx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,$x=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Kx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Jx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,jx=`PhysicalMaterial material;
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
#endif`,Qx=`struct PhysicalMaterial {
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
}`,ey=`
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
#endif`,ty=`#if defined( RE_IndirectDiffuse )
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
#endif`,ny=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,iy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ry=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,oy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ay=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,cy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ly=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,hy=`#if defined( USE_POINTS_UV )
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
#endif`,uy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,fy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,dy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,py=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,my=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gy=`#ifdef USE_MORPHTARGETS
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
#endif`,vy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,yy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,_y=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,by=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,My=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,wy=`#ifdef USE_NORMALMAP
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
#endif`,Ey=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Sy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ty=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ay=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ry=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Cy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Iy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Py=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ly=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Dy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Fy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Uy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ny=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,By=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ky=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Oy=`float getShadowMask() {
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
}`,zy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Hy=`#ifdef USE_SKINNING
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
#endif`,Vy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Gy=`#ifdef USE_SKINNING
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
#endif`,Wy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,qy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Xy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Yy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Zy=`#ifdef USE_TRANSMISSION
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
#endif`,$y=`#ifdef USE_TRANSMISSION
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
#endif`,Ky=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,e3=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,t3=`uniform sampler2D t2D;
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
}`,n3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,i3=`#ifdef ENVMAP_TYPE_CUBE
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
}`,r3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,s3=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,o3=`#include <common>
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
}`,a3=`#if DEPTH_PACKING == 3200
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
}`,c3=`#define DISTANCE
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
}`,l3=`#define DISTANCE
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
}`,h3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,u3=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,f3=`uniform float scale;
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
}`,d3=`uniform vec3 diffuse;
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
}`,p3=`#include <common>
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
}`,m3=`uniform vec3 diffuse;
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
}`,g3=`#define LAMBERT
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
}`,v3=`#define LAMBERT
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
}`,x3=`#define MATCAP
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
}`,y3=`#define MATCAP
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
}`,_3=`#define NORMAL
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
}`,b3=`#define NORMAL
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
}`,M3=`#define PHONG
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
}`,w3=`#define PHONG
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
}`,E3=`#define STANDARD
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
}`,S3=`#define STANDARD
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
}`,T3=`#define TOON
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
}`,A3=`#define TOON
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
}`,R3=`uniform float size;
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
}`,C3=`uniform vec3 diffuse;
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
}`,I3=`#include <common>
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
}`,P3=`uniform vec3 color;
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
}`,L3=`uniform float rotation;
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
}`,D3=`uniform vec3 diffuse;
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
}`,st={alphahash_fragment:tx,alphahash_pars_fragment:nx,alphamap_fragment:ix,alphamap_pars_fragment:rx,alphatest_fragment:sx,alphatest_pars_fragment:ox,aomap_fragment:ax,aomap_pars_fragment:cx,batching_pars_vertex:lx,batching_vertex:hx,begin_vertex:ux,beginnormal_vertex:fx,bsdfs:dx,iridescence_fragment:px,bumpmap_pars_fragment:mx,clipping_planes_fragment:gx,clipping_planes_pars_fragment:vx,clipping_planes_pars_vertex:xx,clipping_planes_vertex:yx,color_fragment:_x,color_pars_fragment:bx,color_pars_vertex:Mx,color_vertex:wx,common:Ex,cube_uv_reflection_fragment:Sx,defaultnormal_vertex:Tx,displacementmap_pars_vertex:Ax,displacementmap_vertex:Rx,emissivemap_fragment:Cx,emissivemap_pars_fragment:Ix,colorspace_fragment:Px,colorspace_pars_fragment:Lx,envmap_fragment:Dx,envmap_common_pars_fragment:Fx,envmap_pars_fragment:Ux,envmap_pars_vertex:Nx,envmap_physical_pars_fragment:Yx,envmap_vertex:Bx,fog_vertex:kx,fog_pars_vertex:Ox,fog_fragment:zx,fog_pars_fragment:Hx,gradientmap_pars_fragment:Vx,lightmap_pars_fragment:Gx,lights_lambert_fragment:Wx,lights_lambert_pars_fragment:qx,lights_pars_begin:Xx,lights_toon_fragment:Zx,lights_toon_pars_fragment:$x,lights_phong_fragment:Kx,lights_phong_pars_fragment:Jx,lights_physical_fragment:jx,lights_physical_pars_fragment:Qx,lights_fragment_begin:ey,lights_fragment_maps:ty,lights_fragment_end:ny,logdepthbuf_fragment:iy,logdepthbuf_pars_fragment:ry,logdepthbuf_pars_vertex:sy,logdepthbuf_vertex:oy,map_fragment:ay,map_pars_fragment:cy,map_particle_fragment:ly,map_particle_pars_fragment:hy,metalnessmap_fragment:uy,metalnessmap_pars_fragment:fy,morphinstance_vertex:dy,morphcolor_vertex:py,morphnormal_vertex:my,morphtarget_pars_vertex:gy,morphtarget_vertex:vy,normal_fragment_begin:xy,normal_fragment_maps:yy,normal_pars_fragment:_y,normal_pars_vertex:by,normal_vertex:My,normalmap_pars_fragment:wy,clearcoat_normal_fragment_begin:Ey,clearcoat_normal_fragment_maps:Sy,clearcoat_pars_fragment:Ty,iridescence_pars_fragment:Ay,opaque_fragment:Ry,packing:Cy,premultiplied_alpha_fragment:Iy,project_vertex:Py,dithering_fragment:Ly,dithering_pars_fragment:Dy,roughnessmap_fragment:Fy,roughnessmap_pars_fragment:Uy,shadowmap_pars_fragment:Ny,shadowmap_pars_vertex:By,shadowmap_vertex:ky,shadowmask_pars_fragment:Oy,skinbase_vertex:zy,skinning_pars_vertex:Hy,skinning_vertex:Vy,skinnormal_vertex:Gy,specularmap_fragment:Wy,specularmap_pars_fragment:qy,tonemapping_fragment:Xy,tonemapping_pars_fragment:Yy,transmission_fragment:Zy,transmission_pars_fragment:$y,uv_pars_fragment:Ky,uv_pars_vertex:Jy,uv_vertex:jy,worldpos_vertex:Qy,background_vert:e3,background_frag:t3,backgroundCube_vert:n3,backgroundCube_frag:i3,cube_vert:r3,cube_frag:s3,depth_vert:o3,depth_frag:a3,distanceRGBA_vert:c3,distanceRGBA_frag:l3,equirect_vert:h3,equirect_frag:u3,linedashed_vert:f3,linedashed_frag:d3,meshbasic_vert:p3,meshbasic_frag:m3,meshlambert_vert:g3,meshlambert_frag:v3,meshmatcap_vert:x3,meshmatcap_frag:y3,meshnormal_vert:_3,meshnormal_frag:b3,meshphong_vert:M3,meshphong_frag:w3,meshphysical_vert:E3,meshphysical_frag:S3,meshtoon_vert:T3,meshtoon_frag:A3,points_vert:R3,points_frag:C3,shadow_vert:I3,shadow_frag:P3,sprite_vert:L3,sprite_frag:D3},ze={common:{diffuse:{value:new Ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new at}},envmap:{envMap:{value:null},envMapRotation:{value:new at},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new at}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new at}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new at},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new at},normalScale:{value:new Me(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new at},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new at}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new at}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new at}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ue(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0},uvTransform:{value:new at}},sprite:{diffuse:{value:new Ue(16777215)},opacity:{value:1},center:{value:new Me(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}}},lr={basic:{uniforms:zn([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.fog]),vertexShader:st.meshbasic_vert,fragmentShader:st.meshbasic_frag},lambert:{uniforms:zn([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,ze.lights,{emissive:{value:new Ue(0)}}]),vertexShader:st.meshlambert_vert,fragmentShader:st.meshlambert_frag},phong:{uniforms:zn([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,ze.lights,{emissive:{value:new Ue(0)},specular:{value:new Ue(1118481)},shininess:{value:30}}]),vertexShader:st.meshphong_vert,fragmentShader:st.meshphong_frag},standard:{uniforms:zn([ze.common,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.roughnessmap,ze.metalnessmap,ze.fog,ze.lights,{emissive:{value:new Ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag},toon:{uniforms:zn([ze.common,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.gradientmap,ze.fog,ze.lights,{emissive:{value:new Ue(0)}}]),vertexShader:st.meshtoon_vert,fragmentShader:st.meshtoon_frag},matcap:{uniforms:zn([ze.common,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,{matcap:{value:null}}]),vertexShader:st.meshmatcap_vert,fragmentShader:st.meshmatcap_frag},points:{uniforms:zn([ze.points,ze.fog]),vertexShader:st.points_vert,fragmentShader:st.points_frag},dashed:{uniforms:zn([ze.common,ze.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:st.linedashed_vert,fragmentShader:st.linedashed_frag},depth:{uniforms:zn([ze.common,ze.displacementmap]),vertexShader:st.depth_vert,fragmentShader:st.depth_frag},normal:{uniforms:zn([ze.common,ze.bumpmap,ze.normalmap,ze.displacementmap,{opacity:{value:1}}]),vertexShader:st.meshnormal_vert,fragmentShader:st.meshnormal_frag},sprite:{uniforms:zn([ze.sprite,ze.fog]),vertexShader:st.sprite_vert,fragmentShader:st.sprite_frag},background:{uniforms:{uvTransform:{value:new at},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:st.background_vert,fragmentShader:st.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new at}},vertexShader:st.backgroundCube_vert,fragmentShader:st.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:st.cube_vert,fragmentShader:st.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:st.equirect_vert,fragmentShader:st.equirect_frag},distanceRGBA:{uniforms:zn([ze.common,ze.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:st.distanceRGBA_vert,fragmentShader:st.distanceRGBA_frag},shadow:{uniforms:zn([ze.lights,ze.fog,{color:{value:new Ue(0)},opacity:{value:1}}]),vertexShader:st.shadow_vert,fragmentShader:st.shadow_frag}};lr.physical={uniforms:zn([lr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new at},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new at},clearcoatNormalScale:{value:new Me(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new at},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new at},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new at},sheen:{value:0},sheenColor:{value:new Ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new at},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new at},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new at},transmissionSamplerSize:{value:new Me},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new at},attenuationDistance:{value:0},attenuationColor:{value:new Ue(0)},specularColor:{value:new Ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new at},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new at},anisotropyVector:{value:new Me},anisotropyMap:{value:null},anisotropyMapTransform:{value:new at}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag};var tu={r:0,b:0,g:0},Ks=new Qt,F3=new Oe;function U3(n,e,t,i,r,s,o){let a=new Ue(0),c=s===!0?0:1,l,h,u=null,d=0,f=null;function g(y){let x=y.isScene===!0?y.background:null;return x&&x.isTexture&&(x=(y.backgroundBlurriness>0?t:e).get(x)),x}function v(y){let x=!1,b=g(y);b===null?p(a,c):b&&b.isColor&&(p(b,1),x=!0);let M=n.xr.getEnvironmentBlendMode();M==="additive"?i.buffers.color.setClear(0,0,0,1,o):M==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||x)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(y,x){let b=g(x);b&&(b.isCubeTexture||b.mapping===_c)?(h===void 0&&(h=new Ve(new dt(1,1,1),new xt({name:"BackgroundCubeMaterial",uniforms:$s(lr.backgroundCube.uniforms),vertexShader:lr.backgroundCube.vertexShader,fragmentShader:lr.backgroundCube.fragmentShader,side:wn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(M,R,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),Ks.copy(x.backgroundRotation),Ks.x*=-1,Ks.y*=-1,Ks.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Ks.y*=-1,Ks.z*=-1),h.material.uniforms.envMap.value=b,h.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(F3.makeRotationFromEuler(Ks)),h.material.toneMapped=gt.getTransfer(b.colorSpace)!==wt,(u!==b||d!==b.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,u=b,d=b.version,f=n.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new Ve(new Mt(2,2),new xt({name:"BackgroundMaterial",uniforms:$s(lr.background.uniforms),vertexShader:lr.background.vertexShader,fragmentShader:lr.background.fragmentShader,side:Tr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=gt.getTransfer(b.colorSpace)!==wt,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(u!==b||d!==b.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,u=b,d=b.version,f=n.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,x){y.getRGB(tu,xd(n)),i.buffers.color.setClear(tu.r,tu.g,tu.b,x,o)}function _(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,x=1){a.set(y),c=x,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,p(a,c)},render:v,addToRenderList:m,dispose:_}}function N3(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=d(null),s=r,o=!1;function a(w,T,S,C,P){let L=!1,F=u(C,S,T);s!==F&&(s=F,l(s.object)),L=f(w,C,S,P),L&&g(w,C,S,P),P!==null&&e.update(P,n.ELEMENT_ARRAY_BUFFER),(L||o)&&(o=!1,x(w,T,S,C),P!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(P).buffer))}function c(){return n.createVertexArray()}function l(w){return n.bindVertexArray(w)}function h(w){return n.deleteVertexArray(w)}function u(w,T,S){let C=S.wireframe===!0,P=i[w.id];P===void 0&&(P={},i[w.id]=P);let L=P[T.id];L===void 0&&(L={},P[T.id]=L);let F=L[C];return F===void 0&&(F=d(c()),L[C]=F),F}function d(w){let T=[],S=[],C=[];for(let P=0;P<t;P++)T[P]=0,S[P]=0,C[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:S,attributeDivisors:C,object:w,attributes:{},index:null}}function f(w,T,S,C){let P=s.attributes,L=T.attributes,F=0,k=S.getAttributes();for(let N in k)if(k[N].location>=0){let U=P[N],O=L[N];if(O===void 0&&(N==="instanceMatrix"&&w.instanceMatrix&&(O=w.instanceMatrix),N==="instanceColor"&&w.instanceColor&&(O=w.instanceColor)),U===void 0||U.attribute!==O||O&&U.data!==O.data)return!0;F++}return s.attributesNum!==F||s.index!==C}function g(w,T,S,C){let P={},L=T.attributes,F=0,k=S.getAttributes();for(let N in k)if(k[N].location>=0){let U=L[N];U===void 0&&(N==="instanceMatrix"&&w.instanceMatrix&&(U=w.instanceMatrix),N==="instanceColor"&&w.instanceColor&&(U=w.instanceColor));let O={};O.attribute=U,U&&U.data&&(O.data=U.data),P[N]=O,F++}s.attributes=P,s.attributesNum=F,s.index=C}function v(){let w=s.newAttributes;for(let T=0,S=w.length;T<S;T++)w[T]=0}function m(w){p(w,0)}function p(w,T){let S=s.newAttributes,C=s.enabledAttributes,P=s.attributeDivisors;S[w]=1,C[w]===0&&(n.enableVertexAttribArray(w),C[w]=1),P[w]!==T&&(n.vertexAttribDivisor(w,T),P[w]=T)}function _(){let w=s.newAttributes,T=s.enabledAttributes;for(let S=0,C=T.length;S<C;S++)T[S]!==w[S]&&(n.disableVertexAttribArray(S),T[S]=0)}function y(w,T,S,C,P,L,F){F===!0?n.vertexAttribIPointer(w,T,S,P,L):n.vertexAttribPointer(w,T,S,C,P,L)}function x(w,T,S,C){v();let P=C.attributes,L=S.getAttributes(),F=T.defaultAttributeValues;for(let k in L){let N=L[k];if(N.location>=0){let V=P[k];if(V===void 0&&(k==="instanceMatrix"&&w.instanceMatrix&&(V=w.instanceMatrix),k==="instanceColor"&&w.instanceColor&&(V=w.instanceColor)),V!==void 0){let U=V.normalized,O=V.itemSize,X=e.get(V);if(X===void 0)continue;let J=X.buffer,re=X.type,he=X.bytesPerElement,Y=re===n.INT||re===n.UNSIGNED_INT||V.gpuType===yh;if(V.isInterleavedBufferAttribute){let te=V.data,ge=te.stride,we=V.offset;if(te.isInstancedInterleavedBuffer){for(let xe=0;xe<N.locationSize;xe++)p(N.location+xe,te.meshPerAttribute);w.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let xe=0;xe<N.locationSize;xe++)m(N.location+xe);n.bindBuffer(n.ARRAY_BUFFER,J);for(let xe=0;xe<N.locationSize;xe++)y(N.location+xe,O/N.locationSize,re,U,ge*he,(we+O/N.locationSize*xe)*he,Y)}else{if(V.isInstancedBufferAttribute){for(let te=0;te<N.locationSize;te++)p(N.location+te,V.meshPerAttribute);w.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let te=0;te<N.locationSize;te++)m(N.location+te);n.bindBuffer(n.ARRAY_BUFFER,J);for(let te=0;te<N.locationSize;te++)y(N.location+te,O/N.locationSize,re,U,O*he,O/N.locationSize*te*he,Y)}}else if(F!==void 0){let U=F[k];if(U!==void 0)switch(U.length){case 2:n.vertexAttrib2fv(N.location,U);break;case 3:n.vertexAttrib3fv(N.location,U);break;case 4:n.vertexAttrib4fv(N.location,U);break;default:n.vertexAttrib1fv(N.location,U)}}}}_()}function b(){A();for(let w in i){let T=i[w];for(let S in T){let C=T[S];for(let P in C)h(C[P].object),delete C[P];delete T[S]}delete i[w]}}function M(w){if(i[w.id]===void 0)return;let T=i[w.id];for(let S in T){let C=T[S];for(let P in C)h(C[P].object),delete C[P];delete T[S]}delete i[w.id]}function R(w){for(let T in i){let S=i[T];if(S[w.id]===void 0)continue;let C=S[w.id];for(let P in C)h(C[P].object),delete C[P];delete S[w.id]}}function A(){E(),o=!0,s!==r&&(s=r,l(s.object))}function E(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:A,resetDefaultState:E,dispose:b,releaseStatesOfGeometry:M,releaseStatesOfProgram:R,initAttributes:v,enableAttribute:m,disableUnusedAttributes:_}}function B3(n,e,t){let i;function r(l){i=l}function s(l,h){n.drawArrays(i,l,h),t.update(h,i,1)}function o(l,h,u){u!==0&&(n.drawArraysInstanced(i,l,h,u),t.update(h,i,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];t.update(f,i,1)}function c(l,h,u,d){if(u===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)o(l[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(i,l,0,h,0,d,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*d[v];t.update(g,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function k3(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(R){return!(R!==Yn&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let A=R===cr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==wi&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==oi&&!A)}function c(R){if(R==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),b=g>0,M=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:x,vertexTextures:b,maxSamples:M}}function O3(n){let e=this,t=null,i=0,r=!1,s=!1,o=new Pi,a=new at,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||r;return r=d,i=u.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,p=n.get(u);if(!r||g===null||g.length===0||s&&!m)s?h(null):l();else{let _=s?0:i,y=_*4,x=p.clippingState||null;c.value=x,x=h(g,d,y,f);for(let b=0;b!==y;++b)x[b]=t[b];p.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,d,f,g){let v=u!==null?u.length:0,m=null;if(v!==0){if(m=c.value,g!==!0||m===null){let p=f+v*4,_=d.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,x=f;y!==v;++y,x+=4)o.copy(u[y]).applyMatrix4(_,a),o.normal.toArray(m,x),m[x+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function z3(n){let e=new WeakMap;function t(o,a){return a===gh?o.mapping=Xs:a===vh&&(o.mapping=Ys),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===gh||a===vh)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Ol(c.height);return l.fromEquirectangularTexture(n,o),e.set(o,l),o.addEventListener("dispose",r),t(l.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}var Ko=4,pm=[.125,.215,.35,.446,.526,.582],Qs=20,wd=new Gs,mm=new Ue,Ed=null,Sd=0,Td=0,Ad=!1,js=(1+Math.sqrt(5))/2,$o=1/js,gm=[new H(-js,$o,0),new H(js,$o,0),new H(-$o,0,js),new H($o,0,js),new H(0,js,-$o),new H(0,js,$o),new H(-1,1,-1),new H(1,1,-1),new H(-1,1,1),new H(1,1,1)],H3=new H,jo=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100,s={}){let{size:o=256,position:a=H3}=s;Ed=this._renderer.getRenderTarget(),Sd=this._renderer.getActiveCubeFace(),Td=this._renderer.getActiveMipmapLevel(),Ad=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,r,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ym(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=xm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ed,Sd,Td),this._renderer.xr.enabled=Ad,e.scissorTest=!1,nu(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Xs||e.mapping===Ys?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ed=this._renderer.getRenderTarget(),Sd=this._renderer.getActiveCubeFace(),Td=this._renderer.getActiveMipmapLevel(),Ad=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:St,minFilter:St,generateMipmaps:!1,type:cr,format:Yn,colorSpace:Bs,depthBuffer:!1},r=vm(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=vm(e,t,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=V3(s)),this._blurMaterial=G3(s,e,t)}return r}_compileMaterial(e){let t=new Ve(this._lodPlanes[0],e);this._renderer.compile(t,wd)}_sceneToCubeUV(e,t,i,r,s){let c=new Kt(90,1,t,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(mm),u.toneMapping=Dr,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(r),u.clearDepth(),u.setRenderTarget(null));let v=new _n({name:"PMREM.Background",side:wn,depthWrite:!1,depthTest:!1}),m=new Ve(new dt,v),p=!1,_=e.background;_?_.isColor&&(v.color.copy(_),e.background=null,p=!0):(v.color.copy(mm),p=!0);for(let y=0;y<6;y++){let x=y%3;x===0?(c.up.set(0,l[y],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+h[y],s.y,s.z)):x===1?(c.up.set(0,0,l[y]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+h[y],s.z)):(c.up.set(0,l[y],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+h[y]));let b=this._cubeSize;nu(r,x*b,y>2?b:0,b,b),u.setRenderTarget(r),p&&u.render(m,c),u.render(e,c)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=f,u.autoClear=d,e.background=_}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===Xs||e.mapping===Ys;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=ym()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=xm());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new Ve(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let c=this._cubeSize;nu(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(o,wd)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=gm[(r-s-1)%gm.length];this._blur(e,s-1,s,o,a)}t.autoClear=i}_blur(e,t,i,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,r,"latitudinal",s),this._halfBlur(o,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Ve(this._lodPlanes[r],l),d=l.uniforms,f=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*Qs-1),v=s/g,m=isFinite(s)?1+Math.floor(h*v):Qs;m>Qs&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Qs}`);let p=[],_=0;for(let R=0;R<Qs;++R){let A=R/v,E=Math.exp(-A*A/2);p.push(E),R===0?_+=E:R<m&&(_+=2*E)}for(let R=0;R<p.length;R++)p[R]=p[R]/_;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:y}=this;d.dTheta.value=g,d.mipInt.value=y-i;let x=this._sizeLods[r],b=3*x*(r>y-Ko?r-y+Ko:0),M=4*(this._cubeSize-x);nu(t,b,M,3*x,2*x),c.setRenderTarget(t),c.render(u,wd)}};function V3(n){let e=[],t=[],i=[],r=n,s=n-Ko+1+pm.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);t.push(a);let c=1/a;o>n-Ko?c=pm[o-n+Ko-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,v=3,m=2,p=1,_=new Float32Array(v*g*f),y=new Float32Array(m*g*f),x=new Float32Array(p*g*f);for(let M=0;M<f;M++){let R=M%3*2/3-1,A=M>2?0:-1,E=[R,A,0,R+2/3,A,0,R+2/3,A+1,0,R,A,0,R+2/3,A+1,0,R,A+1,0];_.set(E,v*g*M),y.set(d,m*g*M);let w=[M,M,M,M,M,M];x.set(w,p*g*M)}let b=new Ye;b.setAttribute("position",new et(_,v)),b.setAttribute("uv",new et(y,m)),b.setAttribute("faceIndex",new et(x,p)),e.push(b),r>Ko&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function vm(n,e,t){let i=new on(n,e,t);return i.texture.mapping=_c,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function nu(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function G3(n,e,t){let i=new Float32Array(Qs),r=new H(0,1,0);return new xt({name:"SphericalGaussianBlur",defines:{n:Qs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Bd(),fragmentShader:`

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
		`,blending:Lr,depthTest:!1,depthWrite:!1})}function xm(){return new xt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Bd(),fragmentShader:`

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
		`,blending:Lr,depthTest:!1,depthWrite:!1})}function ym(){return new xt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Bd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Lr,depthTest:!1,depthWrite:!1})}function Bd(){return`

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
	`}function W3(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===gh||c===vh,h=c===Xs||c===Ys;if(l||h){let u=e.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new jo(n)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let f=a.image;return l&&f&&f.height>0||h&&f&&r(f)?(t===null&&(t=new jo(n)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function r(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function s(a){let c=a.target;c.removeEventListener("dispose",s);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function q3(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&Bo("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function X3(n,e,t,i){let r={},s=new WeakMap;function o(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete r[d.id];let f=s.get(d);f&&(e.remove(f),s.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return r[d.id]===!0||(d.addEventListener("dispose",o),r[d.id]=!0,t.memory.geometries++),d}function c(u){let d=u.attributes;for(let f in d)e.update(d[f],n.ARRAY_BUFFER)}function l(u){let d=[],f=u.index,g=u.attributes.position,v=0;if(f!==null){let _=f.array;v=f.version;for(let y=0,x=_.length;y<x;y+=3){let b=_[y+0],M=_[y+1],R=_[y+2];d.push(b,M,M,R,R,b)}}else if(g!==void 0){let _=g.array;v=g.version;for(let y=0,x=_.length/3-1;y<x;y+=3){let b=y+0,M=y+1,R=y+2;d.push(b,M,M,R,R,b)}}else return;let m=new(vd(d)?Qa:ja)(d,1);m.version=v;let p=s.get(u);p&&e.remove(p),s.set(u,m)}function h(u){let d=s.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return s.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function Y3(n,e,t){let i;function r(d){i=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function c(d,f){n.drawElements(i,f,s,d*o),t.update(f,i,1)}function l(d,f,g){g!==0&&(n.drawElementsInstanced(i,f,s,d*o,g),t.update(f,i,g))}function h(d,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,s,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];t.update(m,i,1)}function u(d,f,g,v){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)l(d[p]/o,f[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(i,f,0,s,d,0,v,0,g);let p=0;for(let _=0;_<g;_++)p+=f[_]*v[_];t.update(p,i,1)}}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Z3(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function $3(n,e,t){let i=new WeakMap,r=new nt;function s(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(a);if(d===void 0||d.count!==u){let E=function(){R.dispose(),i.delete(a),a.removeEventListener("dispose",E)};d!==void 0&&d.texture.dispose();let f=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],y=0;f===!0&&(y=1),g===!0&&(y=2),v===!0&&(y=3);let x=a.attributes.position.count*y,b=1;x>e.maxTextureSize&&(b=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let M=new Float32Array(x*b*4*u),R=new Ya(M,x,b,u);R.type=oi,R.needsUpdate=!0;let A=y*4;for(let w=0;w<u;w++){let T=m[w],S=p[w],C=_[w],P=x*b*4*w;for(let L=0;L<T.count;L++){let F=L*A;f===!0&&(r.fromBufferAttribute(T,L),M[P+F+0]=r.x,M[P+F+1]=r.y,M[P+F+2]=r.z,M[P+F+3]=0),g===!0&&(r.fromBufferAttribute(S,L),M[P+F+4]=r.x,M[P+F+5]=r.y,M[P+F+6]=r.z,M[P+F+7]=0),v===!0&&(r.fromBufferAttribute(C,L),M[P+F+8]=r.x,M[P+F+9]=r.y,M[P+F+10]=r.z,M[P+F+11]=C.itemSize===4?r.w:1)}}d={count:u,texture:R,size:new Me(x,b)},i.set(a,d),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let f=0;for(let v=0;v<l.length;v++)f+=l[v];let g=a.morphTargetsRelative?1:1-f;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:s}}function K3(n,e,t,i){let r=new WeakMap;function s(c){let l=i.render.frame,h=c.geometry,u=e.get(c,h);if(r.get(u)!==l&&(e.update(u),r.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==l&&(d.update(),r.set(d,l))}return u}function o(){r=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:o}}var km=new Zn,_m=new rc(1,1),Om=new Ya,zm=new Za,Hm=new ec,bm=[],Mm=[],wm=new Float32Array(16),Em=new Float32Array(9),Sm=new Float32Array(4);function Qo(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=bm[r];if(s===void 0&&(s=new Float32Array(r),bm[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function cn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function ln(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function su(n,e){let t=Mm[e];t===void 0&&(t=new Int32Array(e),Mm[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function J3(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function j3(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;n.uniform2fv(this.addr,e),ln(t,e)}}function Q3(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(cn(t,e))return;n.uniform3fv(this.addr,e),ln(t,e)}}function e_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;n.uniform4fv(this.addr,e),ln(t,e)}}function t_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(cn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),ln(t,e)}else{if(cn(t,i))return;Sm.set(i),n.uniformMatrix2fv(this.addr,!1,Sm),ln(t,i)}}function n_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(cn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),ln(t,e)}else{if(cn(t,i))return;Em.set(i),n.uniformMatrix3fv(this.addr,!1,Em),ln(t,i)}}function i_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(cn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),ln(t,e)}else{if(cn(t,i))return;wm.set(i),n.uniformMatrix4fv(this.addr,!1,wm),ln(t,i)}}function r_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function s_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;n.uniform2iv(this.addr,e),ln(t,e)}}function o_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(cn(t,e))return;n.uniform3iv(this.addr,e),ln(t,e)}}function a_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;n.uniform4iv(this.addr,e),ln(t,e)}}function c_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function l_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;n.uniform2uiv(this.addr,e),ln(t,e)}}function h_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(cn(t,e))return;n.uniform3uiv(this.addr,e),ln(t,e)}}function u_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;n.uniform4uiv(this.addr,e),ln(t,e)}}function f_(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(_m.compareFunction=pd,s=_m):s=km,t.setTexture2D(e||s,r)}function d_(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||zm,r)}function p_(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||Hm,r)}function m_(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||Om,r)}function g_(n){switch(n){case 5126:return J3;case 35664:return j3;case 35665:return Q3;case 35666:return e_;case 35674:return t_;case 35675:return n_;case 35676:return i_;case 5124:case 35670:return r_;case 35667:case 35671:return s_;case 35668:case 35672:return o_;case 35669:case 35673:return a_;case 5125:return c_;case 36294:return l_;case 36295:return h_;case 36296:return u_;case 35678:case 36198:case 36298:case 36306:case 35682:return f_;case 35679:case 36299:case 36307:return d_;case 35680:case 36300:case 36308:case 36293:return p_;case 36289:case 36303:case 36311:case 36292:return m_}}function v_(n,e){n.uniform1fv(this.addr,e)}function x_(n,e){let t=Qo(e,this.size,2);n.uniform2fv(this.addr,t)}function y_(n,e){let t=Qo(e,this.size,3);n.uniform3fv(this.addr,t)}function __(n,e){let t=Qo(e,this.size,4);n.uniform4fv(this.addr,t)}function b_(n,e){let t=Qo(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function M_(n,e){let t=Qo(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function w_(n,e){let t=Qo(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function E_(n,e){n.uniform1iv(this.addr,e)}function S_(n,e){n.uniform2iv(this.addr,e)}function T_(n,e){n.uniform3iv(this.addr,e)}function A_(n,e){n.uniform4iv(this.addr,e)}function R_(n,e){n.uniform1uiv(this.addr,e)}function C_(n,e){n.uniform2uiv(this.addr,e)}function I_(n,e){n.uniform3uiv(this.addr,e)}function P_(n,e){n.uniform4uiv(this.addr,e)}function L_(n,e,t){let i=this.cache,r=e.length,s=su(t,r);cn(i,s)||(n.uniform1iv(this.addr,s),ln(i,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||km,s[o])}function D_(n,e,t){let i=this.cache,r=e.length,s=su(t,r);cn(i,s)||(n.uniform1iv(this.addr,s),ln(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||zm,s[o])}function F_(n,e,t){let i=this.cache,r=e.length,s=su(t,r);cn(i,s)||(n.uniform1iv(this.addr,s),ln(i,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||Hm,s[o])}function U_(n,e,t){let i=this.cache,r=e.length,s=su(t,r);cn(i,s)||(n.uniform1iv(this.addr,s),ln(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||Om,s[o])}function N_(n){switch(n){case 5126:return v_;case 35664:return x_;case 35665:return y_;case 35666:return __;case 35674:return b_;case 35675:return M_;case 35676:return w_;case 5124:case 35670:return E_;case 35667:case 35671:return S_;case 35668:case 35672:return T_;case 35669:case 35673:return A_;case 5125:return R_;case 36294:return C_;case 36295:return I_;case 36296:return P_;case 35678:case 36198:case 36298:case 36306:case 35682:return L_;case 35679:case 36299:case 36307:return D_;case 35680:case 36300:case 36308:case 36293:return F_;case 36289:case 36303:case 36311:case 36292:return U_}}var Cd=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=g_(t.type)}},Id=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=N_(t.type)}},Pd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],i)}}},Rd=/(\w+)(\])?(\[|\.)?/g;function Tm(n,e){n.seq.push(e),n.map[e.id]=e}function B_(n,e,t){let i=n.name,r=i.length;for(Rd.lastIndex=0;;){let s=Rd.exec(i),o=Rd.lastIndex,a=s[1],c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){Tm(t,l===void 0?new Cd(a,n,e):new Id(a,n,e));break}else{let u=t.map[a];u===void 0&&(u=new Pd(a),Tm(t,u)),t=u}}}var Jo=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);B_(s,o,this)}}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&i.push(o)}return i}};function Am(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var k_=37297,O_=0;function z_(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var Rm=new at;function H_(n){gt._getMatrix(Rm,gt.workingColorSpace,n);let e=`mat3( ${Rm.elements.map(t=>t.toFixed(4))} )`;switch(gt.getTransfer(n)){case Wa:return[e,"LinearTransferOETF"];case wt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Cm(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+z_(n.getShaderSource(e),a)}else return s}function V_(n,e){let t=H_(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function G_(n,e){let t;switch(e){case G0:t="Linear";break;case W0:t="Reinhard";break;case q0:t="Cineon";break;case X0:t="ACESFilmic";break;case mh:t="AgX";break;case Z0:t="Neutral";break;case Y0:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var iu=new H;function W_(){gt.getLuminanceCoefficients(iu);let n=iu.x.toFixed(4),e=iu.y.toFixed(4),t=iu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function q_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ac).join(`
`)}function X_(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Y_(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),o=s.name,a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Ac(n){return n!==""}function Im(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Pm(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Z_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ld(n){return n.replace(Z_,K_)}var $_=new Map;function K_(n,e){let t=st[e];if(t===void 0){let i=$_.get(e);if(i!==void 0)t=st[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Ld(t)}var J_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Lm(n){return n.replace(J_,j_)}function j_(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Dm(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function Q_(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===yc?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===S0?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===ar&&(e="SHADOWMAP_TYPE_VSM"),e}function eb(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Xs:case Ys:e="ENVMAP_TYPE_CUBE";break;case _c:e="ENVMAP_TYPE_CUBE_UV";break}return e}function tb(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Ys:e="ENVMAP_MODE_REFRACTION";break}return e}function nb(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case ph:e="ENVMAP_BLENDING_MULTIPLY";break;case H0:e="ENVMAP_BLENDING_MIX";break;case V0:e="ENVMAP_BLENDING_ADD";break}return e}function ib(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function rb(n,e,t,i){let r=n.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,c=Q_(t),l=eb(t),h=tb(t),u=nb(t),d=ib(t),f=q_(t),g=X_(s),v=r.createProgram(),m,p,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ac).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ac).join(`
`),p.length>0&&(p+=`
`)):(m=[Dm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ac).join(`
`),p=[Dm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Dr?"#define TONE_MAPPING":"",t.toneMapping!==Dr?st.tonemapping_pars_fragment:"",t.toneMapping!==Dr?G_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",st.colorspace_pars_fragment,V_("linearToOutputTexel",t.outputColorSpace),W_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ac).join(`
`)),o=Ld(o),o=Im(o,t),o=Pm(o,t),a=Ld(a),a=Im(a,t),a=Pm(a,t),o=Lm(o),a=Lm(a),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===md?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===md?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=_+m+o,x=_+p+a,b=Am(r,r.VERTEX_SHADER,y),M=Am(r,r.FRAGMENT_SHADER,x);r.attachShader(v,b),r.attachShader(v,M),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function R(T){if(n.debug.checkShaderErrors){let S=r.getProgramInfoLog(v)||"",C=r.getShaderInfoLog(b)||"",P=r.getShaderInfoLog(M)||"",L=S.trim(),F=C.trim(),k=P.trim(),N=!0,V=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(N=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,v,b,M);else{let U=Cm(r,b,"vertex"),O=Cm(r,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+L+`
`+U+`
`+O)}else L!==""?console.warn("THREE.WebGLProgram: Program Info Log:",L):(F===""||k==="")&&(V=!1);V&&(T.diagnostics={runnable:N,programLog:L,vertexShader:{log:F,prefix:m},fragmentShader:{log:k,prefix:p}})}r.deleteShader(b),r.deleteShader(M),A=new Jo(r,v),E=Y_(r,v)}let A;this.getUniforms=function(){return A===void 0&&R(this),A};let E;this.getAttributes=function(){return E===void 0&&R(this),E};let w=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=r.getProgramParameter(v,k_)),w},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=O_++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=b,this.fragmentShader=M,this}var sb=0,Dd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Fd(e),t.set(e,i)),i}},Fd=class{constructor(e){this.id=sb++,this.code=e,this.usedTimes=0}};function ob(n,e,t,i,r,s,o){let a=new Ja,c=new Dd,l=new Set,h=[],u=r.logarithmicDepthBuffer,d=r.vertexTextures,f=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(E){return l.add(E),E===0?"uv":`uv${E}`}function m(E,w,T,S,C){let P=S.fog,L=C.geometry,F=E.isMeshStandardMaterial?S.environment:null,k=(E.isMeshStandardMaterial?t:e).get(E.envMap||F),N=k&&k.mapping===_c?k.image.height:null,V=g[E.type];E.precision!==null&&(f=r.getMaxPrecision(E.precision),f!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",f,"instead."));let U=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,O=U!==void 0?U.length:0,X=0;L.morphAttributes.position!==void 0&&(X=1),L.morphAttributes.normal!==void 0&&(X=2),L.morphAttributes.color!==void 0&&(X=3);let J,re,he,Y;if(V){let $e=lr[V];J=$e.vertexShader,re=$e.fragmentShader}else J=E.vertexShader,re=E.fragmentShader,c.update(E),he=c.getVertexShaderID(E),Y=c.getFragmentShaderID(E);let te=n.getRenderTarget(),ge=n.state.buffers.depth.getReversed(),we=C.isInstancedMesh===!0,xe=C.isBatchedMesh===!0,Re=!!E.map,ke=!!E.matcap,B=!!k,q=!!E.aoMap,j=!!E.lightMap,ie=!!E.bumpMap,$=!!E.normalMap,ce=!!E.displacementMap,oe=!!E.emissiveMap,le=!!E.metalnessMap,me=!!E.roughnessMap,Se=E.anisotropy>0,D=E.clearcoat>0,I=E.dispersion>0,G=E.iridescence>0,Z=E.sheen>0,se=E.transmission>0,W=Se&&!!E.anisotropyMap,ue=D&&!!E.clearcoatMap,ae=D&&!!E.clearcoatNormalMap,ne=D&&!!E.clearcoatRoughnessMap,ee=G&&!!E.iridescenceMap,K=G&&!!E.iridescenceThicknessMap,fe=Z&&!!E.sheenColorMap,ve=Z&&!!E.sheenRoughnessMap,Ce=!!E.specularMap,Ae=!!E.specularColorMap,Be=!!E.specularIntensityMap,Q=se&&!!E.transmissionMap,be=se&&!!E.thicknessMap,Ie=!!E.gradientMap,Ne=!!E.alphaMap,Te=E.alphaTest>0,Ee=!!E.alphaHash,Le=!!E.extensions,De=Dr;E.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(De=n.toneMapping);let Xe={shaderID:V,shaderType:E.type,shaderName:E.name,vertexShader:J,fragmentShader:re,defines:E.defines,customVertexShaderID:he,customFragmentShaderID:Y,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:f,batching:xe,batchingColor:xe&&C._colorsTexture!==null,instancing:we,instancingColor:we&&C.instanceColor!==null,instancingMorph:we&&C.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:te===null?n.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:Bs,alphaToCoverage:!!E.alphaToCoverage,map:Re,matcap:ke,envMap:B,envMapMode:B&&k.mapping,envMapCubeUVHeight:N,aoMap:q,lightMap:j,bumpMap:ie,normalMap:$,displacementMap:d&&ce,emissiveMap:oe,normalMapObjectSpace:$&&E.normalMapType===j0,normalMapTangentSpace:$&&E.normalMapType===Qh,metalnessMap:le,roughnessMap:me,anisotropy:Se,anisotropyMap:W,clearcoat:D,clearcoatMap:ue,clearcoatNormalMap:ae,clearcoatRoughnessMap:ne,dispersion:I,iridescence:G,iridescenceMap:ee,iridescenceThicknessMap:K,sheen:Z,sheenColorMap:fe,sheenRoughnessMap:ve,specularMap:Ce,specularColorMap:Ae,specularIntensityMap:Be,transmission:se,transmissionMap:Q,thicknessMap:be,gradientMap:Ie,opaque:E.transparent===!1&&E.blending===Us&&E.alphaToCoverage===!1,alphaMap:Ne,alphaTest:Te,alphaHash:Ee,combine:E.combine,mapUv:Re&&v(E.map.channel),aoMapUv:q&&v(E.aoMap.channel),lightMapUv:j&&v(E.lightMap.channel),bumpMapUv:ie&&v(E.bumpMap.channel),normalMapUv:$&&v(E.normalMap.channel),displacementMapUv:ce&&v(E.displacementMap.channel),emissiveMapUv:oe&&v(E.emissiveMap.channel),metalnessMapUv:le&&v(E.metalnessMap.channel),roughnessMapUv:me&&v(E.roughnessMap.channel),anisotropyMapUv:W&&v(E.anisotropyMap.channel),clearcoatMapUv:ue&&v(E.clearcoatMap.channel),clearcoatNormalMapUv:ae&&v(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ne&&v(E.clearcoatRoughnessMap.channel),iridescenceMapUv:ee&&v(E.iridescenceMap.channel),iridescenceThicknessMapUv:K&&v(E.iridescenceThicknessMap.channel),sheenColorMapUv:fe&&v(E.sheenColorMap.channel),sheenRoughnessMapUv:ve&&v(E.sheenRoughnessMap.channel),specularMapUv:Ce&&v(E.specularMap.channel),specularColorMapUv:Ae&&v(E.specularColorMap.channel),specularIntensityMapUv:Be&&v(E.specularIntensityMap.channel),transmissionMapUv:Q&&v(E.transmissionMap.channel),thicknessMapUv:be&&v(E.thicknessMap.channel),alphaMapUv:Ne&&v(E.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&($||Se),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!L.attributes.uv&&(Re||Ne),fog:!!P,useFog:E.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:E.flatShading===!0&&E.wireframe===!1,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ge,skinning:C.isSkinnedMesh===!0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:O,morphTextureStride:X,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:E.dithering,shadowMapEnabled:n.shadowMap.enabled&&T.length>0,shadowMapType:n.shadowMap.type,toneMapping:De,decodeVideoTexture:Re&&E.map.isVideoTexture===!0&&gt.getTransfer(E.map.colorSpace)===wt,decodeVideoTextureEmissive:oe&&E.emissiveMap.isVideoTexture===!0&&gt.getTransfer(E.emissiveMap.colorSpace)===wt,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===rn,flipSided:E.side===wn,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:Le&&E.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Le&&E.extensions.multiDraw===!0||xe)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return Xe.vertexUv1s=l.has(1),Xe.vertexUv2s=l.has(2),Xe.vertexUv3s=l.has(3),l.clear(),Xe}function p(E){let w=[];if(E.shaderID?w.push(E.shaderID):(w.push(E.customVertexShaderID),w.push(E.customFragmentShaderID)),E.defines!==void 0)for(let T in E.defines)w.push(T),w.push(E.defines[T]);return E.isRawShaderMaterial===!1&&(_(w,E),y(w,E),w.push(n.outputColorSpace)),w.push(E.customProgramCacheKey),w.join()}function _(E,w){E.push(w.precision),E.push(w.outputColorSpace),E.push(w.envMapMode),E.push(w.envMapCubeUVHeight),E.push(w.mapUv),E.push(w.alphaMapUv),E.push(w.lightMapUv),E.push(w.aoMapUv),E.push(w.bumpMapUv),E.push(w.normalMapUv),E.push(w.displacementMapUv),E.push(w.emissiveMapUv),E.push(w.metalnessMapUv),E.push(w.roughnessMapUv),E.push(w.anisotropyMapUv),E.push(w.clearcoatMapUv),E.push(w.clearcoatNormalMapUv),E.push(w.clearcoatRoughnessMapUv),E.push(w.iridescenceMapUv),E.push(w.iridescenceThicknessMapUv),E.push(w.sheenColorMapUv),E.push(w.sheenRoughnessMapUv),E.push(w.specularMapUv),E.push(w.specularColorMapUv),E.push(w.specularIntensityMapUv),E.push(w.transmissionMapUv),E.push(w.thicknessMapUv),E.push(w.combine),E.push(w.fogExp2),E.push(w.sizeAttenuation),E.push(w.morphTargetsCount),E.push(w.morphAttributeCount),E.push(w.numDirLights),E.push(w.numPointLights),E.push(w.numSpotLights),E.push(w.numSpotLightMaps),E.push(w.numHemiLights),E.push(w.numRectAreaLights),E.push(w.numDirLightShadows),E.push(w.numPointLightShadows),E.push(w.numSpotLightShadows),E.push(w.numSpotLightShadowsWithMaps),E.push(w.numLightProbes),E.push(w.shadowMapType),E.push(w.toneMapping),E.push(w.numClippingPlanes),E.push(w.numClipIntersection),E.push(w.depthPacking)}function y(E,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),w.gradientMap&&a.enable(22),E.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),E.push(a.mask)}function x(E){let w=g[E.type],T;if(w){let S=lr[w];T=eu.clone(S.uniforms)}else T=E.uniforms;return T}function b(E,w){let T;for(let S=0,C=h.length;S<C;S++){let P=h[S];if(P.cacheKey===w){T=P,++T.usedTimes;break}}return T===void 0&&(T=new rb(n,w,E,s),h.push(T)),T}function M(E){if(--E.usedTimes===0){let w=h.indexOf(E);h[w]=h[h.length-1],h.pop(),E.destroy()}}function R(E){c.remove(E)}function A(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:x,acquireProgram:b,releaseProgram:M,releaseShaderCache:R,programs:h,dispose:A}}function ab(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,c){n.get(o)[a]=c}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function cb(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Fm(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Um(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(u,d,f,g,v,m){let p=n[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},n[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=v,p.group=m),e++,p}function a(u,d,f,g,v,m){let p=o(u,d,f,g,v,m);f.transmission>0?i.push(p):f.transparent===!0?r.push(p):t.push(p)}function c(u,d,f,g,v,m){let p=o(u,d,f,g,v,m);f.transmission>0?i.unshift(p):f.transparent===!0?r.unshift(p):t.unshift(p)}function l(u,d){t.length>1&&t.sort(u||cb),i.length>1&&i.sort(d||Fm),r.length>1&&r.sort(d||Fm)}function h(){for(let u=e,d=n.length;u<d;u++){let f=n[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:a,unshift:c,finish:h,sort:l}}function lb(){let n=new WeakMap;function e(i,r){let s=n.get(i),o;return s===void 0?(o=new Um,n.set(i,[o])):r>=s.length?(o=new Um,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function hb(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new H,color:new Ue};break;case"SpotLight":t={position:new H,direction:new H,color:new Ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new H,color:new Ue,distance:0,decay:0};break;case"HemisphereLight":t={direction:new H,skyColor:new Ue,groundColor:new Ue};break;case"RectAreaLight":t={color:new Ue,position:new H,halfWidth:new H,halfHeight:new H};break}return n[e.id]=t,t}}}function ub(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Me,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var fb=0;function db(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function pb(n){let e=new hb,t=ub(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new H);let r=new H,s=new Oe,o=new Oe;function a(l){let h=0,u=0,d=0;for(let E=0;E<9;E++)i.probe[E].set(0,0,0);let f=0,g=0,v=0,m=0,p=0,_=0,y=0,x=0,b=0,M=0,R=0;l.sort(db);for(let E=0,w=l.length;E<w;E++){let T=l[E],S=T.color,C=T.intensity,P=T.distance,L=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)h+=S.r*C,u+=S.g*C,d+=S.b*C;else if(T.isLightProbe){for(let F=0;F<9;F++)i.probe[F].addScaledVector(T.sh.coefficients[F],C);R++}else if(T.isDirectionalLight){let F=e.get(T);if(F.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let k=T.shadow,N=t.get(T);N.shadowIntensity=k.intensity,N.shadowBias=k.bias,N.shadowNormalBias=k.normalBias,N.shadowRadius=k.radius,N.shadowMapSize=k.mapSize,i.directionalShadow[f]=N,i.directionalShadowMap[f]=L,i.directionalShadowMatrix[f]=T.shadow.matrix,_++}i.directional[f]=F,f++}else if(T.isSpotLight){let F=e.get(T);F.position.setFromMatrixPosition(T.matrixWorld),F.color.copy(S).multiplyScalar(C),F.distance=P,F.coneCos=Math.cos(T.angle),F.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),F.decay=T.decay,i.spot[v]=F;let k=T.shadow;if(T.map&&(i.spotLightMap[b]=T.map,b++,k.updateMatrices(T),T.castShadow&&M++),i.spotLightMatrix[v]=k.matrix,T.castShadow){let N=t.get(T);N.shadowIntensity=k.intensity,N.shadowBias=k.bias,N.shadowNormalBias=k.normalBias,N.shadowRadius=k.radius,N.shadowMapSize=k.mapSize,i.spotShadow[v]=N,i.spotShadowMap[v]=L,x++}v++}else if(T.isRectAreaLight){let F=e.get(T);F.color.copy(S).multiplyScalar(C),F.halfWidth.set(T.width*.5,0,0),F.halfHeight.set(0,T.height*.5,0),i.rectArea[m]=F,m++}else if(T.isPointLight){let F=e.get(T);if(F.color.copy(T.color).multiplyScalar(T.intensity),F.distance=T.distance,F.decay=T.decay,T.castShadow){let k=T.shadow,N=t.get(T);N.shadowIntensity=k.intensity,N.shadowBias=k.bias,N.shadowNormalBias=k.normalBias,N.shadowRadius=k.radius,N.shadowMapSize=k.mapSize,N.shadowCameraNear=k.camera.near,N.shadowCameraFar=k.camera.far,i.pointShadow[g]=N,i.pointShadowMap[g]=L,i.pointShadowMatrix[g]=T.shadow.matrix,y++}i.point[g]=F,g++}else if(T.isHemisphereLight){let F=e.get(T);F.skyColor.copy(T.color).multiplyScalar(C),F.groundColor.copy(T.groundColor).multiplyScalar(C),i.hemi[p]=F,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ze.LTC_FLOAT_1,i.rectAreaLTC2=ze.LTC_FLOAT_2):(i.rectAreaLTC1=ze.LTC_HALF_1,i.rectAreaLTC2=ze.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let A=i.hash;(A.directionalLength!==f||A.pointLength!==g||A.spotLength!==v||A.rectAreaLength!==m||A.hemiLength!==p||A.numDirectionalShadows!==_||A.numPointShadows!==y||A.numSpotShadows!==x||A.numSpotMaps!==b||A.numLightProbes!==R)&&(i.directional.length=f,i.spot.length=v,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=x+b-M,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=M,i.numLightProbes=R,A.directionalLength=f,A.pointLength=g,A.spotLength=v,A.rectAreaLength=m,A.hemiLength=p,A.numDirectionalShadows=_,A.numPointShadows=y,A.numSpotShadows=x,A.numSpotMaps=b,A.numLightProbes=R,i.version=fb++)}function c(l,h){let u=0,d=0,f=0,g=0,v=0,m=h.matrixWorldInverse;for(let p=0,_=l.length;p<_;p++){let y=l[p];if(y.isDirectionalLight){let x=i.directional[u];x.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(m),u++}else if(y.isSpotLight){let x=i.spot[f];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(m),f++}else if(y.isRectAreaLight){let x=i.rectArea[g];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),o.identity(),s.copy(y.matrixWorld),s.premultiply(m),o.extractRotation(s),x.halfWidth.set(y.width*.5,0,0),x.halfHeight.set(0,y.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){let x=i.point[d];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),d++}else if(y.isHemisphereLight){let x=i.hemi[v];x.direction.setFromMatrixPosition(y.matrixWorld),x.direction.transformDirection(m),v++}}}return{setup:a,setupView:c,state:i}}function Nm(n){let e=new pb(n),t=[],i=[];function r(h){l.camera=h,t.length=0,i.length=0}function s(h){t.push(h)}function o(h){i.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function mb(n){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new Nm(n),e.set(r,[a])):s>=o.length?(a=new Nm(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var gb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,vb=`uniform sampler2D shadow_pass;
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
}`;function xb(n,e,t){let i=new rs,r=new Me,s=new Me,o=new nt,a=new vc({depthPacking:dd}),c=new Xl,l={},h=t.maxTextureSize,u={[Tr]:wn,[wn]:Tr,[rn]:rn},d=new xt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Me},radius:{value:4}},vertexShader:gb,fragmentShader:vb}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new Ye;g.setAttribute("position",new et(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Ve(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=yc;let p=this.type;this.render=function(M,R,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;let E=n.getRenderTarget(),w=n.getActiveCubeFace(),T=n.getActiveMipmapLevel(),S=n.state;S.setBlending(Lr),S.buffers.depth.getReversed()===!0?S.buffers.color.setClear(0,0,0,0):S.buffers.color.setClear(1,1,1,1),S.buffers.depth.setTest(!0),S.setScissorTest(!1);let C=p!==ar&&this.type===ar,P=p===ar&&this.type!==ar;for(let L=0,F=M.length;L<F;L++){let k=M[L],N=k.shadow;if(N===void 0){console.warn("THREE.WebGLShadowMap:",k,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;r.copy(N.mapSize);let V=N.getFrameExtents();if(r.multiply(V),s.copy(N.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/V.x),r.x=s.x*V.x,N.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/V.y),r.y=s.y*V.y,N.mapSize.y=s.y)),N.map===null||C===!0||P===!0){let O=this.type!==ar?{minFilter:si,magFilter:si}:{};N.map!==null&&N.map.dispose(),N.map=new on(r.x,r.y,O),N.map.texture.name=k.name+".shadowMap",N.camera.updateProjectionMatrix()}n.setRenderTarget(N.map),n.clear();let U=N.getViewportCount();for(let O=0;O<U;O++){let X=N.getViewport(O);o.set(s.x*X.x,s.y*X.y,s.x*X.z,s.y*X.w),S.viewport(o),N.updateMatrices(k,O),i=N.getFrustum(),x(R,A,N.camera,k,this.type)}N.isPointLightShadow!==!0&&this.type===ar&&_(N,A),N.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(E,w,T)};function _(M,R){let A=e.update(v);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new on(r.x,r.y)),d.uniforms.shadow_pass.value=M.map.texture,d.uniforms.resolution.value=M.mapSize,d.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(R,null,A,d,v,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value=M.mapSize,f.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(R,null,A,f,v,null)}function y(M,R,A,E){let w=null,T=A.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(T!==void 0)w=T;else if(w=A.isPointLight===!0?c:a,n.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){let S=w.uuid,C=R.uuid,P=l[S];P===void 0&&(P={},l[S]=P);let L=P[C];L===void 0&&(L=w.clone(),P[C]=L,R.addEventListener("dispose",b)),w=L}if(w.visible=R.visible,w.wireframe=R.wireframe,E===ar?w.side=R.shadowSide!==null?R.shadowSide:R.side:w.side=R.shadowSide!==null?R.shadowSide:u[R.side],w.alphaMap=R.alphaMap,w.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,w.map=R.map,w.clipShadows=R.clipShadows,w.clippingPlanes=R.clippingPlanes,w.clipIntersection=R.clipIntersection,w.displacementMap=R.displacementMap,w.displacementScale=R.displacementScale,w.displacementBias=R.displacementBias,w.wireframeLinewidth=R.wireframeLinewidth,w.linewidth=R.linewidth,A.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let S=n.properties.get(w);S.light=A}return w}function x(M,R,A,E,w){if(M.visible===!1)return;if(M.layers.test(R.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&w===ar)&&(!M.frustumCulled||i.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,M.matrixWorld);let C=e.update(M),P=M.material;if(Array.isArray(P)){let L=C.groups;for(let F=0,k=L.length;F<k;F++){let N=L[F],V=P[N.materialIndex];if(V&&V.visible){let U=y(M,V,E,w);M.onBeforeShadow(n,M,R,A,C,U,N),n.renderBufferDirect(A,null,C,U,M,N),M.onAfterShadow(n,M,R,A,C,U,N)}}}else if(P.visible){let L=y(M,P,E,w);M.onBeforeShadow(n,M,R,A,C,L,null),n.renderBufferDirect(A,null,C,L,M,null),M.onAfterShadow(n,M,R,A,C,L,null)}}let S=M.children;for(let C=0,P=S.length;C<P;C++)x(S[C],R,A,E,w)}function b(M){M.target.removeEventListener("dispose",b);for(let A in l){let E=l[A],w=M.target.uuid;w in E&&(E[w].dispose(),delete E[w])}}}var yb={[ah]:ch,[lh]:fh,[hh]:dh,[Ns]:uh,[ch]:ah,[fh]:lh,[dh]:hh,[uh]:Ns};function _b(n,e){function t(){let Q=!1,be=new nt,Ie=null,Ne=new nt(0,0,0,0);return{setMask:function(Te){Ie!==Te&&!Q&&(n.colorMask(Te,Te,Te,Te),Ie=Te)},setLocked:function(Te){Q=Te},setClear:function(Te,Ee,Le,De,Xe){Xe===!0&&(Te*=De,Ee*=De,Le*=De),be.set(Te,Ee,Le,De),Ne.equals(be)===!1&&(n.clearColor(Te,Ee,Le,De),Ne.copy(be))},reset:function(){Q=!1,Ie=null,Ne.set(-1,0,0,0)}}}function i(){let Q=!1,be=!1,Ie=null,Ne=null,Te=null;return{setReversed:function(Ee){if(be!==Ee){let Le=e.get("EXT_clip_control");Ee?Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.ZERO_TO_ONE_EXT):Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.NEGATIVE_ONE_TO_ONE_EXT),be=Ee;let De=Te;Te=null,this.setClear(De)}},getReversed:function(){return be},setTest:function(Ee){Ee?te(n.DEPTH_TEST):ge(n.DEPTH_TEST)},setMask:function(Ee){Ie!==Ee&&!Q&&(n.depthMask(Ee),Ie=Ee)},setFunc:function(Ee){if(be&&(Ee=yb[Ee]),Ne!==Ee){switch(Ee){case ah:n.depthFunc(n.NEVER);break;case ch:n.depthFunc(n.ALWAYS);break;case lh:n.depthFunc(n.LESS);break;case Ns:n.depthFunc(n.LEQUAL);break;case hh:n.depthFunc(n.EQUAL);break;case uh:n.depthFunc(n.GEQUAL);break;case fh:n.depthFunc(n.GREATER);break;case dh:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ne=Ee}},setLocked:function(Ee){Q=Ee},setClear:function(Ee){Te!==Ee&&(be&&(Ee=1-Ee),n.clearDepth(Ee),Te=Ee)},reset:function(){Q=!1,Ie=null,Ne=null,Te=null,be=!1}}}function r(){let Q=!1,be=null,Ie=null,Ne=null,Te=null,Ee=null,Le=null,De=null,Xe=null;return{setTest:function($e){Q||($e?te(n.STENCIL_TEST):ge(n.STENCIL_TEST))},setMask:function($e){be!==$e&&!Q&&(n.stencilMask($e),be=$e)},setFunc:function($e,yt,Rt){(Ie!==$e||Ne!==yt||Te!==Rt)&&(n.stencilFunc($e,yt,Rt),Ie=$e,Ne=yt,Te=Rt)},setOp:function($e,yt,Rt){(Ee!==$e||Le!==yt||De!==Rt)&&(n.stencilOp($e,yt,Rt),Ee=$e,Le=yt,De=Rt)},setLocked:function($e){Q=$e},setClear:function($e){Xe!==$e&&(n.clearStencil($e),Xe=$e)},reset:function(){Q=!1,be=null,Ie=null,Ne=null,Te=null,Ee=null,Le=null,De=null,Xe=null}}}let s=new t,o=new i,a=new r,c=new WeakMap,l=new WeakMap,h={},u={},d=new WeakMap,f=[],g=null,v=!1,m=null,p=null,_=null,y=null,x=null,b=null,M=null,R=new Ue(0,0,0),A=0,E=!1,w=null,T=null,S=null,C=null,P=null,L=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,k=0,N=n.getParameter(n.VERSION);N.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(N)[1]),F=k>=1):N.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),F=k>=2);let V=null,U={},O=n.getParameter(n.SCISSOR_BOX),X=n.getParameter(n.VIEWPORT),J=new nt().fromArray(O),re=new nt().fromArray(X);function he(Q,be,Ie,Ne){let Te=new Uint8Array(4),Ee=n.createTexture();n.bindTexture(Q,Ee),n.texParameteri(Q,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(Q,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Le=0;Le<Ie;Le++)Q===n.TEXTURE_3D||Q===n.TEXTURE_2D_ARRAY?n.texImage3D(be,0,n.RGBA,1,1,Ne,0,n.RGBA,n.UNSIGNED_BYTE,Te):n.texImage2D(be+Le,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Te);return Ee}let Y={};Y[n.TEXTURE_2D]=he(n.TEXTURE_2D,n.TEXTURE_2D,1),Y[n.TEXTURE_CUBE_MAP]=he(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[n.TEXTURE_2D_ARRAY]=he(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Y[n.TEXTURE_3D]=he(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),te(n.DEPTH_TEST),o.setFunc(Ns),ie(!1),$(id),te(n.CULL_FACE),q(Lr);function te(Q){h[Q]!==!0&&(n.enable(Q),h[Q]=!0)}function ge(Q){h[Q]!==!1&&(n.disable(Q),h[Q]=!1)}function we(Q,be){return u[Q]!==be?(n.bindFramebuffer(Q,be),u[Q]=be,Q===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=be),Q===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=be),!0):!1}function xe(Q,be){let Ie=f,Ne=!1;if(Q){Ie=d.get(be),Ie===void 0&&(Ie=[],d.set(be,Ie));let Te=Q.textures;if(Ie.length!==Te.length||Ie[0]!==n.COLOR_ATTACHMENT0){for(let Ee=0,Le=Te.length;Ee<Le;Ee++)Ie[Ee]=n.COLOR_ATTACHMENT0+Ee;Ie.length=Te.length,Ne=!0}}else Ie[0]!==n.BACK&&(Ie[0]=n.BACK,Ne=!0);Ne&&n.drawBuffers(Ie)}function Re(Q){return g!==Q?(n.useProgram(Q),g=Q,!0):!1}let ke={[ns]:n.FUNC_ADD,[T0]:n.FUNC_SUBTRACT,[A0]:n.FUNC_REVERSE_SUBTRACT};ke[R0]=n.MIN,ke[C0]=n.MAX;let B={[I0]:n.ZERO,[P0]:n.ONE,[sh]:n.SRC_COLOR,[Ll]:n.SRC_ALPHA,[N0]:n.SRC_ALPHA_SATURATE,[oh]:n.DST_COLOR,[D0]:n.DST_ALPHA,[L0]:n.ONE_MINUS_SRC_COLOR,[Dl]:n.ONE_MINUS_SRC_ALPHA,[U0]:n.ONE_MINUS_DST_COLOR,[F0]:n.ONE_MINUS_DST_ALPHA,[B0]:n.CONSTANT_COLOR,[k0]:n.ONE_MINUS_CONSTANT_COLOR,[O0]:n.CONSTANT_ALPHA,[z0]:n.ONE_MINUS_CONSTANT_ALPHA};function q(Q,be,Ie,Ne,Te,Ee,Le,De,Xe,$e){if(Q===Lr){v===!0&&(ge(n.BLEND),v=!1);return}if(v===!1&&(te(n.BLEND),v=!0),Q!==rh){if(Q!==m||$e!==E){if((p!==ns||x!==ns)&&(n.blendEquation(n.FUNC_ADD),p=ns,x=ns),$e)switch(Q){case Us:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case qs:n.blendFunc(n.ONE,n.ONE);break;case rd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case sd:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",Q);break}else switch(Q){case Us:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case qs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case rd:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case sd:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",Q);break}_=null,y=null,b=null,M=null,R.set(0,0,0),A=0,m=Q,E=$e}return}Te=Te||be,Ee=Ee||Ie,Le=Le||Ne,(be!==p||Te!==x)&&(n.blendEquationSeparate(ke[be],ke[Te]),p=be,x=Te),(Ie!==_||Ne!==y||Ee!==b||Le!==M)&&(n.blendFuncSeparate(B[Ie],B[Ne],B[Ee],B[Le]),_=Ie,y=Ne,b=Ee,M=Le),(De.equals(R)===!1||Xe!==A)&&(n.blendColor(De.r,De.g,De.b,Xe),R.copy(De),A=Xe),m=Q,E=!1}function j(Q,be){Q.side===rn?ge(n.CULL_FACE):te(n.CULL_FACE);let Ie=Q.side===wn;be&&(Ie=!Ie),ie(Ie),Q.blending===Us&&Q.transparent===!1?q(Lr):q(Q.blending,Q.blendEquation,Q.blendSrc,Q.blendDst,Q.blendEquationAlpha,Q.blendSrcAlpha,Q.blendDstAlpha,Q.blendColor,Q.blendAlpha,Q.premultipliedAlpha),o.setFunc(Q.depthFunc),o.setTest(Q.depthTest),o.setMask(Q.depthWrite),s.setMask(Q.colorWrite);let Ne=Q.stencilWrite;a.setTest(Ne),Ne&&(a.setMask(Q.stencilWriteMask),a.setFunc(Q.stencilFunc,Q.stencilRef,Q.stencilFuncMask),a.setOp(Q.stencilFail,Q.stencilZFail,Q.stencilZPass)),oe(Q.polygonOffset,Q.polygonOffsetFactor,Q.polygonOffsetUnits),Q.alphaToCoverage===!0?te(n.SAMPLE_ALPHA_TO_COVERAGE):ge(n.SAMPLE_ALPHA_TO_COVERAGE)}function ie(Q){w!==Q&&(Q?n.frontFace(n.CW):n.frontFace(n.CCW),w=Q)}function $(Q){Q!==w0?(te(n.CULL_FACE),Q!==T&&(Q===id?n.cullFace(n.BACK):Q===E0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ge(n.CULL_FACE),T=Q}function ce(Q){Q!==S&&(F&&n.lineWidth(Q),S=Q)}function oe(Q,be,Ie){Q?(te(n.POLYGON_OFFSET_FILL),(C!==be||P!==Ie)&&(n.polygonOffset(be,Ie),C=be,P=Ie)):ge(n.POLYGON_OFFSET_FILL)}function le(Q){Q?te(n.SCISSOR_TEST):ge(n.SCISSOR_TEST)}function me(Q){Q===void 0&&(Q=n.TEXTURE0+L-1),V!==Q&&(n.activeTexture(Q),V=Q)}function Se(Q,be,Ie){Ie===void 0&&(V===null?Ie=n.TEXTURE0+L-1:Ie=V);let Ne=U[Ie];Ne===void 0&&(Ne={type:void 0,texture:void 0},U[Ie]=Ne),(Ne.type!==Q||Ne.texture!==be)&&(V!==Ie&&(n.activeTexture(Ie),V=Ie),n.bindTexture(Q,be||Y[Q]),Ne.type=Q,Ne.texture=be)}function D(){let Q=U[V];Q!==void 0&&Q.type!==void 0&&(n.bindTexture(Q.type,null),Q.type=void 0,Q.texture=void 0)}function I(){try{n.compressedTexImage2D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function G(){try{n.compressedTexImage3D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function Z(){try{n.texSubImage2D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function se(){try{n.texSubImage3D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function W(){try{n.compressedTexSubImage2D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function ue(){try{n.compressedTexSubImage3D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function ae(){try{n.texStorage2D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function ne(){try{n.texStorage3D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function ee(){try{n.texImage2D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function K(){try{n.texImage3D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function fe(Q){J.equals(Q)===!1&&(n.scissor(Q.x,Q.y,Q.z,Q.w),J.copy(Q))}function ve(Q){re.equals(Q)===!1&&(n.viewport(Q.x,Q.y,Q.z,Q.w),re.copy(Q))}function Ce(Q,be){let Ie=l.get(be);Ie===void 0&&(Ie=new WeakMap,l.set(be,Ie));let Ne=Ie.get(Q);Ne===void 0&&(Ne=n.getUniformBlockIndex(be,Q.name),Ie.set(Q,Ne))}function Ae(Q,be){let Ne=l.get(be).get(Q);c.get(be)!==Ne&&(n.uniformBlockBinding(be,Ne,Q.__bindingPointIndex),c.set(be,Ne))}function Be(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},V=null,U={},u={},d=new WeakMap,f=[],g=null,v=!1,m=null,p=null,_=null,y=null,x=null,b=null,M=null,R=new Ue(0,0,0),A=0,E=!1,w=null,T=null,S=null,C=null,P=null,J.set(0,0,n.canvas.width,n.canvas.height),re.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:te,disable:ge,bindFramebuffer:we,drawBuffers:xe,useProgram:Re,setBlending:q,setMaterial:j,setFlipSided:ie,setCullFace:$,setLineWidth:ce,setPolygonOffset:oe,setScissorTest:le,activeTexture:me,bindTexture:Se,unbindTexture:D,compressedTexImage2D:I,compressedTexImage3D:G,texImage2D:ee,texImage3D:K,updateUBOMapping:Ce,uniformBlockBinding:Ae,texStorage2D:ae,texStorage3D:ne,texSubImage2D:Z,texSubImage3D:se,compressedTexSubImage2D:W,compressedTexSubImage3D:ue,scissor:fe,viewport:ve,reset:Be}}function bb(n,e,t,i,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Me,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(D,I){return f?new OffscreenCanvas(D,I):Xa("canvas")}function v(D,I,G){let Z=1,se=Se(D);if((se.width>G||se.height>G)&&(Z=G/Math.max(se.width,se.height)),Z<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let W=Math.floor(Z*se.width),ue=Math.floor(Z*se.height);u===void 0&&(u=g(W,ue));let ae=I?g(W,ue):u;return ae.width=W,ae.height=ue,ae.getContext("2d").drawImage(D,0,0,W,ue),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+se.width+"x"+se.height+") to ("+W+"x"+ue+")."),ae}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+se.width+"x"+se.height+")."),D;return D}function m(D){return D.generateMipmaps}function p(D){n.generateMipmap(D)}function _(D){return D.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?n.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(D,I,G,Z,se=!1){if(D!==null){if(n[D]!==void 0)return n[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let W=I;if(I===n.RED&&(G===n.FLOAT&&(W=n.R32F),G===n.HALF_FLOAT&&(W=n.R16F),G===n.UNSIGNED_BYTE&&(W=n.R8)),I===n.RED_INTEGER&&(G===n.UNSIGNED_BYTE&&(W=n.R8UI),G===n.UNSIGNED_SHORT&&(W=n.R16UI),G===n.UNSIGNED_INT&&(W=n.R32UI),G===n.BYTE&&(W=n.R8I),G===n.SHORT&&(W=n.R16I),G===n.INT&&(W=n.R32I)),I===n.RG&&(G===n.FLOAT&&(W=n.RG32F),G===n.HALF_FLOAT&&(W=n.RG16F),G===n.UNSIGNED_BYTE&&(W=n.RG8)),I===n.RG_INTEGER&&(G===n.UNSIGNED_BYTE&&(W=n.RG8UI),G===n.UNSIGNED_SHORT&&(W=n.RG16UI),G===n.UNSIGNED_INT&&(W=n.RG32UI),G===n.BYTE&&(W=n.RG8I),G===n.SHORT&&(W=n.RG16I),G===n.INT&&(W=n.RG32I)),I===n.RGB_INTEGER&&(G===n.UNSIGNED_BYTE&&(W=n.RGB8UI),G===n.UNSIGNED_SHORT&&(W=n.RGB16UI),G===n.UNSIGNED_INT&&(W=n.RGB32UI),G===n.BYTE&&(W=n.RGB8I),G===n.SHORT&&(W=n.RGB16I),G===n.INT&&(W=n.RGB32I)),I===n.RGBA_INTEGER&&(G===n.UNSIGNED_BYTE&&(W=n.RGBA8UI),G===n.UNSIGNED_SHORT&&(W=n.RGBA16UI),G===n.UNSIGNED_INT&&(W=n.RGBA32UI),G===n.BYTE&&(W=n.RGBA8I),G===n.SHORT&&(W=n.RGBA16I),G===n.INT&&(W=n.RGBA32I)),I===n.RGB&&(G===n.UNSIGNED_INT_5_9_9_9_REV&&(W=n.RGB9_E5),G===n.UNSIGNED_INT_10F_11F_11F_REV&&(W=n.R11F_G11F_B10F)),I===n.RGBA){let ue=se?Wa:gt.getTransfer(Z);G===n.FLOAT&&(W=n.RGBA32F),G===n.HALF_FLOAT&&(W=n.RGBA16F),G===n.UNSIGNED_BYTE&&(W=ue===wt?n.SRGB8_ALPHA8:n.RGBA8),G===n.UNSIGNED_SHORT_4_4_4_4&&(W=n.RGBA4),G===n.UNSIGNED_SHORT_5_5_5_1&&(W=n.RGB5_A1)}return(W===n.R16F||W===n.R32F||W===n.RG16F||W===n.RG32F||W===n.RGBA16F||W===n.RGBA32F)&&e.get("EXT_color_buffer_float"),W}function x(D,I){let G;return D?I===null||I===Fr||I===Yo?G=n.DEPTH24_STENCIL8:I===oi?G=n.DEPTH32F_STENCIL8:I===Xo&&(G=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):I===null||I===Fr||I===Yo?G=n.DEPTH_COMPONENT24:I===oi?G=n.DEPTH_COMPONENT32F:I===Xo&&(G=n.DEPTH_COMPONENT16),G}function b(D,I){return m(D)===!0||D.isFramebufferTexture&&D.minFilter!==si&&D.minFilter!==St?Math.log2(Math.max(I.width,I.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?I.mipmaps.length:1}function M(D){let I=D.target;I.removeEventListener("dispose",M),A(I),I.isVideoTexture&&h.delete(I)}function R(D){let I=D.target;I.removeEventListener("dispose",R),w(I)}function A(D){let I=i.get(D);if(I.__webglInit===void 0)return;let G=D.source,Z=d.get(G);if(Z){let se=Z[I.__cacheKey];se.usedTimes--,se.usedTimes===0&&E(D),Object.keys(Z).length===0&&d.delete(G)}i.remove(D)}function E(D){let I=i.get(D);n.deleteTexture(I.__webglTexture);let G=D.source,Z=d.get(G);delete Z[I.__cacheKey],o.memory.textures--}function w(D){let I=i.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),i.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(I.__webglFramebuffer[Z]))for(let se=0;se<I.__webglFramebuffer[Z].length;se++)n.deleteFramebuffer(I.__webglFramebuffer[Z][se]);else n.deleteFramebuffer(I.__webglFramebuffer[Z]);I.__webglDepthbuffer&&n.deleteRenderbuffer(I.__webglDepthbuffer[Z])}else{if(Array.isArray(I.__webglFramebuffer))for(let Z=0;Z<I.__webglFramebuffer.length;Z++)n.deleteFramebuffer(I.__webglFramebuffer[Z]);else n.deleteFramebuffer(I.__webglFramebuffer);if(I.__webglDepthbuffer&&n.deleteRenderbuffer(I.__webglDepthbuffer),I.__webglMultisampledFramebuffer&&n.deleteFramebuffer(I.__webglMultisampledFramebuffer),I.__webglColorRenderbuffer)for(let Z=0;Z<I.__webglColorRenderbuffer.length;Z++)I.__webglColorRenderbuffer[Z]&&n.deleteRenderbuffer(I.__webglColorRenderbuffer[Z]);I.__webglDepthRenderbuffer&&n.deleteRenderbuffer(I.__webglDepthRenderbuffer)}let G=D.textures;for(let Z=0,se=G.length;Z<se;Z++){let W=i.get(G[Z]);W.__webglTexture&&(n.deleteTexture(W.__webglTexture),o.memory.textures--),i.remove(G[Z])}i.remove(D)}let T=0;function S(){T=0}function C(){let D=T;return D>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+r.maxTextures),T+=1,D}function P(D){let I=[];return I.push(D.wrapS),I.push(D.wrapT),I.push(D.wrapR||0),I.push(D.magFilter),I.push(D.minFilter),I.push(D.anisotropy),I.push(D.internalFormat),I.push(D.format),I.push(D.type),I.push(D.generateMipmaps),I.push(D.premultiplyAlpha),I.push(D.flipY),I.push(D.unpackAlignment),I.push(D.colorSpace),I.join()}function L(D,I){let G=i.get(D);if(D.isVideoTexture&&le(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&G.__version!==D.version){let Z=D.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(G,D,I);return}}else D.isExternalTexture&&(G.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,G.__webglTexture,n.TEXTURE0+I)}function F(D,I){let G=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&G.__version!==D.version){Y(G,D,I);return}t.bindTexture(n.TEXTURE_2D_ARRAY,G.__webglTexture,n.TEXTURE0+I)}function k(D,I){let G=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&G.__version!==D.version){Y(G,D,I);return}t.bindTexture(n.TEXTURE_3D,G.__webglTexture,n.TEXTURE0+I)}function N(D,I){let G=i.get(D);if(D.version>0&&G.__version!==D.version){te(G,D,I);return}t.bindTexture(n.TEXTURE_CUBE_MAP,G.__webglTexture,n.TEXTURE0+I)}let V={[kt]:n.REPEAT,[ts]:n.CLAMP_TO_EDGE,[Fl]:n.MIRRORED_REPEAT},U={[si]:n.NEAREST,[K0]:n.NEAREST_MIPMAP_NEAREST,[bc]:n.NEAREST_MIPMAP_LINEAR,[St]:n.LINEAR,[xh]:n.LINEAR_MIPMAP_NEAREST,[Ft]:n.LINEAR_MIPMAP_LINEAR},O={[Q0]:n.NEVER,[sm]:n.ALWAYS,[em]:n.LESS,[pd]:n.LEQUAL,[tm]:n.EQUAL,[rm]:n.GEQUAL,[nm]:n.GREATER,[im]:n.NOTEQUAL};function X(D,I){if(I.type===oi&&e.has("OES_texture_float_linear")===!1&&(I.magFilter===St||I.magFilter===xh||I.magFilter===bc||I.magFilter===Ft||I.minFilter===St||I.minFilter===xh||I.minFilter===bc||I.minFilter===Ft)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(D,n.TEXTURE_WRAP_S,V[I.wrapS]),n.texParameteri(D,n.TEXTURE_WRAP_T,V[I.wrapT]),(D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY)&&n.texParameteri(D,n.TEXTURE_WRAP_R,V[I.wrapR]),n.texParameteri(D,n.TEXTURE_MAG_FILTER,U[I.magFilter]),n.texParameteri(D,n.TEXTURE_MIN_FILTER,U[I.minFilter]),I.compareFunction&&(n.texParameteri(D,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(D,n.TEXTURE_COMPARE_FUNC,O[I.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(I.magFilter===si||I.minFilter!==bc&&I.minFilter!==Ft||I.type===oi&&e.has("OES_texture_float_linear")===!1)return;if(I.anisotropy>1||i.get(I).__currentAnisotropy){let G=e.get("EXT_texture_filter_anisotropic");n.texParameterf(D,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(I.anisotropy,r.getMaxAnisotropy())),i.get(I).__currentAnisotropy=I.anisotropy}}}function J(D,I){let G=!1;D.__webglInit===void 0&&(D.__webglInit=!0,I.addEventListener("dispose",M));let Z=I.source,se=d.get(Z);se===void 0&&(se={},d.set(Z,se));let W=P(I);if(W!==D.__cacheKey){se[W]===void 0&&(se[W]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,G=!0),se[W].usedTimes++;let ue=se[D.__cacheKey];ue!==void 0&&(se[D.__cacheKey].usedTimes--,ue.usedTimes===0&&E(I)),D.__cacheKey=W,D.__webglTexture=se[W].texture}return G}function re(D,I,G){return Math.floor(Math.floor(D/G)/I)}function he(D,I,G,Z){let W=D.updateRanges;if(W.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,I.width,I.height,G,Z,I.data);else{W.sort((K,fe)=>K.start-fe.start);let ue=0;for(let K=1;K<W.length;K++){let fe=W[ue],ve=W[K],Ce=fe.start+fe.count,Ae=re(ve.start,I.width,4),Be=re(fe.start,I.width,4);ve.start<=Ce+1&&Ae===Be&&re(ve.start+ve.count-1,I.width,4)===Ae?fe.count=Math.max(fe.count,ve.start+ve.count-fe.start):(++ue,W[ue]=ve)}W.length=ue+1;let ae=n.getParameter(n.UNPACK_ROW_LENGTH),ne=n.getParameter(n.UNPACK_SKIP_PIXELS),ee=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,I.width);for(let K=0,fe=W.length;K<fe;K++){let ve=W[K],Ce=Math.floor(ve.start/4),Ae=Math.ceil(ve.count/4),Be=Ce%I.width,Q=Math.floor(Ce/I.width),be=Ae,Ie=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Be),n.pixelStorei(n.UNPACK_SKIP_ROWS,Q),t.texSubImage2D(n.TEXTURE_2D,0,Be,Q,be,Ie,G,Z,I.data)}D.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,ae),n.pixelStorei(n.UNPACK_SKIP_PIXELS,ne),n.pixelStorei(n.UNPACK_SKIP_ROWS,ee)}}function Y(D,I,G){let Z=n.TEXTURE_2D;(I.isDataArrayTexture||I.isCompressedArrayTexture)&&(Z=n.TEXTURE_2D_ARRAY),I.isData3DTexture&&(Z=n.TEXTURE_3D);let se=J(D,I),W=I.source;t.bindTexture(Z,D.__webglTexture,n.TEXTURE0+G);let ue=i.get(W);if(W.version!==ue.__version||se===!0){t.activeTexture(n.TEXTURE0+G);let ae=gt.getPrimaries(gt.workingColorSpace),ne=I.colorSpace===Ur?null:gt.getPrimaries(I.colorSpace),ee=I.colorSpace===Ur||ae===ne?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,I.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,I.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let K=v(I.image,!1,r.maxTextureSize);K=me(I,K);let fe=s.convert(I.format,I.colorSpace),ve=s.convert(I.type),Ce=y(I.internalFormat,fe,ve,I.colorSpace,I.isVideoTexture);X(Z,I);let Ae,Be=I.mipmaps,Q=I.isVideoTexture!==!0,be=ue.__version===void 0||se===!0,Ie=W.dataReady,Ne=b(I,K);if(I.isDepthTexture)Ce=x(I.format===Zo,I.type),be&&(Q?t.texStorage2D(n.TEXTURE_2D,1,Ce,K.width,K.height):t.texImage2D(n.TEXTURE_2D,0,Ce,K.width,K.height,0,fe,ve,null));else if(I.isDataTexture)if(Be.length>0){Q&&be&&t.texStorage2D(n.TEXTURE_2D,Ne,Ce,Be[0].width,Be[0].height);for(let Te=0,Ee=Be.length;Te<Ee;Te++)Ae=Be[Te],Q?Ie&&t.texSubImage2D(n.TEXTURE_2D,Te,0,0,Ae.width,Ae.height,fe,ve,Ae.data):t.texImage2D(n.TEXTURE_2D,Te,Ce,Ae.width,Ae.height,0,fe,ve,Ae.data);I.generateMipmaps=!1}else Q?(be&&t.texStorage2D(n.TEXTURE_2D,Ne,Ce,K.width,K.height),Ie&&he(I,K,fe,ve)):t.texImage2D(n.TEXTURE_2D,0,Ce,K.width,K.height,0,fe,ve,K.data);else if(I.isCompressedTexture)if(I.isCompressedArrayTexture){Q&&be&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ne,Ce,Be[0].width,Be[0].height,K.depth);for(let Te=0,Ee=Be.length;Te<Ee;Te++)if(Ae=Be[Te],I.format!==Yn)if(fe!==null)if(Q){if(Ie)if(I.layerUpdates.size>0){let Le=Md(Ae.width,Ae.height,I.format,I.type);for(let De of I.layerUpdates){let Xe=Ae.data.subarray(De*Le/Ae.data.BYTES_PER_ELEMENT,(De+1)*Le/Ae.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Te,0,0,De,Ae.width,Ae.height,1,fe,Xe)}I.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Te,0,0,0,Ae.width,Ae.height,K.depth,fe,Ae.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Te,Ce,Ae.width,Ae.height,K.depth,0,Ae.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Q?Ie&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,Te,0,0,0,Ae.width,Ae.height,K.depth,fe,ve,Ae.data):t.texImage3D(n.TEXTURE_2D_ARRAY,Te,Ce,Ae.width,Ae.height,K.depth,0,fe,ve,Ae.data)}else{Q&&be&&t.texStorage2D(n.TEXTURE_2D,Ne,Ce,Be[0].width,Be[0].height);for(let Te=0,Ee=Be.length;Te<Ee;Te++)Ae=Be[Te],I.format!==Yn?fe!==null?Q?Ie&&t.compressedTexSubImage2D(n.TEXTURE_2D,Te,0,0,Ae.width,Ae.height,fe,Ae.data):t.compressedTexImage2D(n.TEXTURE_2D,Te,Ce,Ae.width,Ae.height,0,Ae.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Q?Ie&&t.texSubImage2D(n.TEXTURE_2D,Te,0,0,Ae.width,Ae.height,fe,ve,Ae.data):t.texImage2D(n.TEXTURE_2D,Te,Ce,Ae.width,Ae.height,0,fe,ve,Ae.data)}else if(I.isDataArrayTexture)if(Q){if(be&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ne,Ce,K.width,K.height,K.depth),Ie)if(I.layerUpdates.size>0){let Te=Md(K.width,K.height,I.format,I.type);for(let Ee of I.layerUpdates){let Le=K.data.subarray(Ee*Te/K.data.BYTES_PER_ELEMENT,(Ee+1)*Te/K.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ee,K.width,K.height,1,fe,ve,Le)}I.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,fe,ve,K.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ce,K.width,K.height,K.depth,0,fe,ve,K.data);else if(I.isData3DTexture)Q?(be&&t.texStorage3D(n.TEXTURE_3D,Ne,Ce,K.width,K.height,K.depth),Ie&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,fe,ve,K.data)):t.texImage3D(n.TEXTURE_3D,0,Ce,K.width,K.height,K.depth,0,fe,ve,K.data);else if(I.isFramebufferTexture){if(be)if(Q)t.texStorage2D(n.TEXTURE_2D,Ne,Ce,K.width,K.height);else{let Te=K.width,Ee=K.height;for(let Le=0;Le<Ne;Le++)t.texImage2D(n.TEXTURE_2D,Le,Ce,Te,Ee,0,fe,ve,null),Te>>=1,Ee>>=1}}else if(Be.length>0){if(Q&&be){let Te=Se(Be[0]);t.texStorage2D(n.TEXTURE_2D,Ne,Ce,Te.width,Te.height)}for(let Te=0,Ee=Be.length;Te<Ee;Te++)Ae=Be[Te],Q?Ie&&t.texSubImage2D(n.TEXTURE_2D,Te,0,0,fe,ve,Ae):t.texImage2D(n.TEXTURE_2D,Te,Ce,fe,ve,Ae);I.generateMipmaps=!1}else if(Q){if(be){let Te=Se(K);t.texStorage2D(n.TEXTURE_2D,Ne,Ce,Te.width,Te.height)}Ie&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,fe,ve,K)}else t.texImage2D(n.TEXTURE_2D,0,Ce,fe,ve,K);m(I)&&p(Z),ue.__version=W.version,I.onUpdate&&I.onUpdate(I)}D.__version=I.version}function te(D,I,G){if(I.image.length!==6)return;let Z=J(D,I),se=I.source;t.bindTexture(n.TEXTURE_CUBE_MAP,D.__webglTexture,n.TEXTURE0+G);let W=i.get(se);if(se.version!==W.__version||Z===!0){t.activeTexture(n.TEXTURE0+G);let ue=gt.getPrimaries(gt.workingColorSpace),ae=I.colorSpace===Ur?null:gt.getPrimaries(I.colorSpace),ne=I.colorSpace===Ur||ue===ae?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,I.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,I.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ne);let ee=I.isCompressedTexture||I.image[0].isCompressedTexture,K=I.image[0]&&I.image[0].isDataTexture,fe=[];for(let Ee=0;Ee<6;Ee++)!ee&&!K?fe[Ee]=v(I.image[Ee],!0,r.maxCubemapSize):fe[Ee]=K?I.image[Ee].image:I.image[Ee],fe[Ee]=me(I,fe[Ee]);let ve=fe[0],Ce=s.convert(I.format,I.colorSpace),Ae=s.convert(I.type),Be=y(I.internalFormat,Ce,Ae,I.colorSpace),Q=I.isVideoTexture!==!0,be=W.__version===void 0||Z===!0,Ie=se.dataReady,Ne=b(I,ve);X(n.TEXTURE_CUBE_MAP,I);let Te;if(ee){Q&&be&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ne,Be,ve.width,ve.height);for(let Ee=0;Ee<6;Ee++){Te=fe[Ee].mipmaps;for(let Le=0;Le<Te.length;Le++){let De=Te[Le];I.format!==Yn?Ce!==null?Q?Ie&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Le,0,0,De.width,De.height,Ce,De.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Le,Be,De.width,De.height,0,De.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Q?Ie&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Le,0,0,De.width,De.height,Ce,Ae,De.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Le,Be,De.width,De.height,0,Ce,Ae,De.data)}}}else{if(Te=I.mipmaps,Q&&be){Te.length>0&&Ne++;let Ee=Se(fe[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ne,Be,Ee.width,Ee.height)}for(let Ee=0;Ee<6;Ee++)if(K){Q?Ie&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,fe[Ee].width,fe[Ee].height,Ce,Ae,fe[Ee].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,Be,fe[Ee].width,fe[Ee].height,0,Ce,Ae,fe[Ee].data);for(let Le=0;Le<Te.length;Le++){let Xe=Te[Le].image[Ee].image;Q?Ie&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Le+1,0,0,Xe.width,Xe.height,Ce,Ae,Xe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Le+1,Be,Xe.width,Xe.height,0,Ce,Ae,Xe.data)}}else{Q?Ie&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,Ce,Ae,fe[Ee]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,Be,Ce,Ae,fe[Ee]);for(let Le=0;Le<Te.length;Le++){let De=Te[Le];Q?Ie&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Le+1,0,0,Ce,Ae,De.image[Ee]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Le+1,Be,Ce,Ae,De.image[Ee])}}}m(I)&&p(n.TEXTURE_CUBE_MAP),W.__version=se.version,I.onUpdate&&I.onUpdate(I)}D.__version=I.version}function ge(D,I,G,Z,se,W){let ue=s.convert(G.format,G.colorSpace),ae=s.convert(G.type),ne=y(G.internalFormat,ue,ae,G.colorSpace),ee=i.get(I),K=i.get(G);if(K.__renderTarget=I,!ee.__hasExternalTextures){let fe=Math.max(1,I.width>>W),ve=Math.max(1,I.height>>W);se===n.TEXTURE_3D||se===n.TEXTURE_2D_ARRAY?t.texImage3D(se,W,ne,fe,ve,I.depth,0,ue,ae,null):t.texImage2D(se,W,ne,fe,ve,0,ue,ae,null)}t.bindFramebuffer(n.FRAMEBUFFER,D),oe(I)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Z,se,K.__webglTexture,0,ce(I)):(se===n.TEXTURE_2D||se>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&se<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Z,se,K.__webglTexture,W),t.bindFramebuffer(n.FRAMEBUFFER,null)}function we(D,I,G){if(n.bindRenderbuffer(n.RENDERBUFFER,D),I.depthBuffer){let Z=I.depthTexture,se=Z&&Z.isDepthTexture?Z.type:null,W=x(I.stencilBuffer,se),ue=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ae=ce(I);oe(I)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ae,W,I.width,I.height):G?n.renderbufferStorageMultisample(n.RENDERBUFFER,ae,W,I.width,I.height):n.renderbufferStorage(n.RENDERBUFFER,W,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ue,n.RENDERBUFFER,D)}else{let Z=I.textures;for(let se=0;se<Z.length;se++){let W=Z[se],ue=s.convert(W.format,W.colorSpace),ae=s.convert(W.type),ne=y(W.internalFormat,ue,ae,W.colorSpace),ee=ce(I);G&&oe(I)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,ee,ne,I.width,I.height):oe(I)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ee,ne,I.width,I.height):n.renderbufferStorage(n.RENDERBUFFER,ne,I.width,I.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function xe(D,I){if(I&&I.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,D),!(I.depthTexture&&I.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Z=i.get(I.depthTexture);Z.__renderTarget=I,(!Z.__webglTexture||I.depthTexture.image.width!==I.width||I.depthTexture.image.height!==I.height)&&(I.depthTexture.image.width=I.width,I.depthTexture.image.height=I.height,I.depthTexture.needsUpdate=!0),L(I.depthTexture,0);let se=Z.__webglTexture,W=ce(I);if(I.depthTexture.format===Uo)oe(I)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,se,0,W):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,se,0);else if(I.depthTexture.format===Zo)oe(I)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,se,0,W):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,se,0);else throw new Error("Unknown depthTexture format")}function Re(D){let I=i.get(D),G=D.isWebGLCubeRenderTarget===!0;if(I.__boundDepthTexture!==D.depthTexture){let Z=D.depthTexture;if(I.__depthDisposeCallback&&I.__depthDisposeCallback(),Z){let se=()=>{delete I.__boundDepthTexture,delete I.__depthDisposeCallback,Z.removeEventListener("dispose",se)};Z.addEventListener("dispose",se),I.__depthDisposeCallback=se}I.__boundDepthTexture=Z}if(D.depthTexture&&!I.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");let Z=D.texture.mipmaps;Z&&Z.length>0?xe(I.__webglFramebuffer[0],D):xe(I.__webglFramebuffer,D)}else if(G){I.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(t.bindFramebuffer(n.FRAMEBUFFER,I.__webglFramebuffer[Z]),I.__webglDepthbuffer[Z]===void 0)I.__webglDepthbuffer[Z]=n.createRenderbuffer(),we(I.__webglDepthbuffer[Z],D,!1);else{let se=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,W=I.__webglDepthbuffer[Z];n.bindRenderbuffer(n.RENDERBUFFER,W),n.framebufferRenderbuffer(n.FRAMEBUFFER,se,n.RENDERBUFFER,W)}}else{let Z=D.texture.mipmaps;if(Z&&Z.length>0?t.bindFramebuffer(n.FRAMEBUFFER,I.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,I.__webglFramebuffer),I.__webglDepthbuffer===void 0)I.__webglDepthbuffer=n.createRenderbuffer(),we(I.__webglDepthbuffer,D,!1);else{let se=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,W=I.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,W),n.framebufferRenderbuffer(n.FRAMEBUFFER,se,n.RENDERBUFFER,W)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function ke(D,I,G){let Z=i.get(D);I!==void 0&&ge(Z.__webglFramebuffer,D,D.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),G!==void 0&&Re(D)}function B(D){let I=D.texture,G=i.get(D),Z=i.get(I);D.addEventListener("dispose",R);let se=D.textures,W=D.isWebGLCubeRenderTarget===!0,ue=se.length>1;if(ue||(Z.__webglTexture===void 0&&(Z.__webglTexture=n.createTexture()),Z.__version=I.version,o.memory.textures++),W){G.__webglFramebuffer=[];for(let ae=0;ae<6;ae++)if(I.mipmaps&&I.mipmaps.length>0){G.__webglFramebuffer[ae]=[];for(let ne=0;ne<I.mipmaps.length;ne++)G.__webglFramebuffer[ae][ne]=n.createFramebuffer()}else G.__webglFramebuffer[ae]=n.createFramebuffer()}else{if(I.mipmaps&&I.mipmaps.length>0){G.__webglFramebuffer=[];for(let ae=0;ae<I.mipmaps.length;ae++)G.__webglFramebuffer[ae]=n.createFramebuffer()}else G.__webglFramebuffer=n.createFramebuffer();if(ue)for(let ae=0,ne=se.length;ae<ne;ae++){let ee=i.get(se[ae]);ee.__webglTexture===void 0&&(ee.__webglTexture=n.createTexture(),o.memory.textures++)}if(D.samples>0&&oe(D)===!1){G.__webglMultisampledFramebuffer=n.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let ae=0;ae<se.length;ae++){let ne=se[ae];G.__webglColorRenderbuffer[ae]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,G.__webglColorRenderbuffer[ae]);let ee=s.convert(ne.format,ne.colorSpace),K=s.convert(ne.type),fe=y(ne.internalFormat,ee,K,ne.colorSpace,D.isXRRenderTarget===!0),ve=ce(D);n.renderbufferStorageMultisample(n.RENDERBUFFER,ve,fe,D.width,D.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ae,n.RENDERBUFFER,G.__webglColorRenderbuffer[ae])}n.bindRenderbuffer(n.RENDERBUFFER,null),D.depthBuffer&&(G.__webglDepthRenderbuffer=n.createRenderbuffer(),we(G.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(W){t.bindTexture(n.TEXTURE_CUBE_MAP,Z.__webglTexture),X(n.TEXTURE_CUBE_MAP,I);for(let ae=0;ae<6;ae++)if(I.mipmaps&&I.mipmaps.length>0)for(let ne=0;ne<I.mipmaps.length;ne++)ge(G.__webglFramebuffer[ae][ne],D,I,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,ne);else ge(G.__webglFramebuffer[ae],D,I,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0);m(I)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ue){for(let ae=0,ne=se.length;ae<ne;ae++){let ee=se[ae],K=i.get(ee),fe=n.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(fe=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(fe,K.__webglTexture),X(fe,ee),ge(G.__webglFramebuffer,D,ee,n.COLOR_ATTACHMENT0+ae,fe,0),m(ee)&&p(fe)}t.unbindTexture()}else{let ae=n.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(ae=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ae,Z.__webglTexture),X(ae,I),I.mipmaps&&I.mipmaps.length>0)for(let ne=0;ne<I.mipmaps.length;ne++)ge(G.__webglFramebuffer[ne],D,I,n.COLOR_ATTACHMENT0,ae,ne);else ge(G.__webglFramebuffer,D,I,n.COLOR_ATTACHMENT0,ae,0);m(I)&&p(ae),t.unbindTexture()}D.depthBuffer&&Re(D)}function q(D){let I=D.textures;for(let G=0,Z=I.length;G<Z;G++){let se=I[G];if(m(se)){let W=_(D),ue=i.get(se).__webglTexture;t.bindTexture(W,ue),p(W),t.unbindTexture()}}}let j=[],ie=[];function $(D){if(D.samples>0){if(oe(D)===!1){let I=D.textures,G=D.width,Z=D.height,se=n.COLOR_BUFFER_BIT,W=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ue=i.get(D),ae=I.length>1;if(ae)for(let ee=0;ee<I.length;ee++)t.bindFramebuffer(n.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ee,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ue.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ee,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ue.__webglMultisampledFramebuffer);let ne=D.texture.mipmaps;ne&&ne.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ue.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ue.__webglFramebuffer);for(let ee=0;ee<I.length;ee++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(se|=n.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(se|=n.STENCIL_BUFFER_BIT)),ae){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ue.__webglColorRenderbuffer[ee]);let K=i.get(I[ee]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,K,0)}n.blitFramebuffer(0,0,G,Z,0,0,G,Z,se,n.NEAREST),c===!0&&(j.length=0,ie.length=0,j.push(n.COLOR_ATTACHMENT0+ee),D.depthBuffer&&D.resolveDepthBuffer===!1&&(j.push(W),ie.push(W),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,ie)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,j))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ae)for(let ee=0;ee<I.length;ee++){t.bindFramebuffer(n.FRAMEBUFFER,ue.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ee,n.RENDERBUFFER,ue.__webglColorRenderbuffer[ee]);let K=i.get(I[ee]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ue.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ee,n.TEXTURE_2D,K,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ue.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&c){let I=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[I])}}}function ce(D){return Math.min(r.maxSamples,D.samples)}function oe(D){let I=i.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&I.__useRenderToTexture!==!1}function le(D){let I=o.render.frame;h.get(D)!==I&&(h.set(D,I),D.update())}function me(D,I){let G=D.colorSpace,Z=D.format,se=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||G!==Bs&&G!==Ur&&(gt.getTransfer(G)===wt?(Z!==Yn||se!==wi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),I}function Se(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(l.width=D.naturalWidth||D.width,l.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(l.width=D.displayWidth,l.height=D.displayHeight):(l.width=D.width,l.height=D.height),l}this.allocateTextureUnit=C,this.resetTextureUnits=S,this.setTexture2D=L,this.setTexture2DArray=F,this.setTexture3D=k,this.setTextureCube=N,this.rebindTextures=ke,this.setupRenderTarget=B,this.updateRenderTargetMipmap=q,this.updateMultisampleRenderTarget=$,this.setupDepthRenderbuffer=Re,this.setupFrameBufferTexture=ge,this.useMultisampledRTT=oe}function Mb(n,e){function t(i,r=Ur){let s,o=gt.getTransfer(r);if(i===wi)return n.UNSIGNED_BYTE;if(i===_h)return n.UNSIGNED_SHORT_4_4_4_4;if(i===bh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===ld)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===hd)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===ad)return n.BYTE;if(i===cd)return n.SHORT;if(i===Xo)return n.UNSIGNED_SHORT;if(i===yh)return n.INT;if(i===Fr)return n.UNSIGNED_INT;if(i===oi)return n.FLOAT;if(i===cr)return n.HALF_FLOAT;if(i===ud)return n.ALPHA;if(i===fd)return n.RGB;if(i===Yn)return n.RGBA;if(i===Uo)return n.DEPTH_COMPONENT;if(i===Zo)return n.DEPTH_STENCIL;if(i===Mh)return n.RED;if(i===Mc)return n.RED_INTEGER;if(i===as)return n.RG;if(i===wh)return n.RG_INTEGER;if(i===Eh)return n.RGBA_INTEGER;if(i===wc||i===Ec||i===Sc||i===Tc)if(o===wt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===wc)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ec)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Sc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Tc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===wc)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ec)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Sc)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Tc)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Sh||i===Th||i===Ah||i===Rh)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Sh)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Th)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ah)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Rh)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ch||i===Ih||i===Ph)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Ch||i===Ih)return o===wt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Ph)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Lh||i===Dh||i===Fh||i===Uh||i===Nh||i===Bh||i===kh||i===Oh||i===zh||i===Hh||i===Vh||i===Gh||i===Wh||i===qh)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Lh)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Dh)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Fh)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Uh)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Nh)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Bh)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===kh)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Oh)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===zh)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Hh)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Vh)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Gh)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Wh)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===qh)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Xh||i===Yh||i===Zh)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Xh)return o===wt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Yh)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Zh)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===$h||i===Kh||i===Jh||i===jh)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===$h)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Kh)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Jh)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===jh)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Yo?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var wb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Eb=`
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

}`,Ud=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new sc(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new xt({vertexShader:wb,fragmentShader:Eb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ve(new Mt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Nd=class extends Ar{constructor(e,t){super();let i=this,r=null,s=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,g=null,v=typeof XRWebGLBinding<"u",m=new Ud,p={},_=t.getContextAttributes(),y=null,x=null,b=[],M=[],R=new Me,A=null,E=new Kt;E.viewport=new nt;let w=new Kt;w.viewport=new nt;let T=[E,w],S=new ih,C=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let te=b[Y];return te===void 0&&(te=new zo,b[Y]=te),te.getTargetRaySpace()},this.getControllerGrip=function(Y){let te=b[Y];return te===void 0&&(te=new zo,b[Y]=te),te.getGripSpace()},this.getHand=function(Y){let te=b[Y];return te===void 0&&(te=new zo,b[Y]=te),te.getHandSpace()};function L(Y){let te=M.indexOf(Y.inputSource);if(te===-1)return;let ge=b[te];ge!==void 0&&(ge.update(Y.inputSource,Y.frame,l||o),ge.dispatchEvent({type:Y.type,data:Y.inputSource}))}function F(){r.removeEventListener("select",L),r.removeEventListener("selectstart",L),r.removeEventListener("selectend",L),r.removeEventListener("squeeze",L),r.removeEventListener("squeezestart",L),r.removeEventListener("squeezeend",L),r.removeEventListener("end",F),r.removeEventListener("inputsourceschange",k);for(let Y=0;Y<b.length;Y++){let te=M[Y];te!==null&&(M[Y]=null,b[Y].disconnect(te))}C=null,P=null,m.reset();for(let Y in p)delete p[Y];e.setRenderTarget(y),f=null,d=null,u=null,r=null,x=null,he.stop(),i.isPresenting=!1,e.setPixelRatio(A),e.setSize(R.width,R.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){s=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(Y){if(r=Y,r!==null){if(y=e.getRenderTarget(),r.addEventListener("select",L),r.addEventListener("selectstart",L),r.addEventListener("selectend",L),r.addEventListener("squeeze",L),r.addEventListener("squeezestart",L),r.addEventListener("squeezeend",L),r.addEventListener("end",F),r.addEventListener("inputsourceschange",k),_.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(R),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ge=null,we=null,xe=null;_.depth&&(xe=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ge=_.stencil?Zo:Uo,we=_.stencil?Yo:Fr);let Re={colorFormat:t.RGBA8,depthFormat:xe,scaleFactor:s};u=this.getBinding(),d=u.createProjectionLayer(Re),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new on(d.textureWidth,d.textureHeight,{format:Yn,type:wi,depthTexture:new rc(d.textureWidth,d.textureHeight,we,void 0,void 0,void 0,void 0,void 0,void 0,ge),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let ge={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,t,ge),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new on(f.framebufferWidth,f.framebufferHeight,{format:Yn,type:wi,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),he.setContext(r),he.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function k(Y){for(let te=0;te<Y.removed.length;te++){let ge=Y.removed[te],we=M.indexOf(ge);we>=0&&(M[we]=null,b[we].disconnect(ge))}for(let te=0;te<Y.added.length;te++){let ge=Y.added[te],we=M.indexOf(ge);if(we===-1){for(let Re=0;Re<b.length;Re++)if(Re>=M.length){M.push(ge),we=Re;break}else if(M[Re]===null){M[Re]=ge,we=Re;break}if(we===-1)break}let xe=b[we];xe&&xe.connect(ge)}}let N=new H,V=new H;function U(Y,te,ge){N.setFromMatrixPosition(te.matrixWorld),V.setFromMatrixPosition(ge.matrixWorld);let we=N.distanceTo(V),xe=te.projectionMatrix.elements,Re=ge.projectionMatrix.elements,ke=xe[14]/(xe[10]-1),B=xe[14]/(xe[10]+1),q=(xe[9]+1)/xe[5],j=(xe[9]-1)/xe[5],ie=(xe[8]-1)/xe[0],$=(Re[8]+1)/Re[0],ce=ke*ie,oe=ke*$,le=we/(-ie+$),me=le*-ie;if(te.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(me),Y.translateZ(le),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),xe[10]===-1)Y.projectionMatrix.copy(te.projectionMatrix),Y.projectionMatrixInverse.copy(te.projectionMatrixInverse);else{let Se=ke+le,D=B+le,I=ce-me,G=oe+(we-me),Z=q*B/D*Se,se=j*B/D*Se;Y.projectionMatrix.makePerspective(I,G,Z,se,Se,D),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function O(Y,te){te===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(te.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(r===null)return;let te=Y.near,ge=Y.far;m.texture!==null&&(m.depthNear>0&&(te=m.depthNear),m.depthFar>0&&(ge=m.depthFar)),S.near=w.near=E.near=te,S.far=w.far=E.far=ge,(C!==S.near||P!==S.far)&&(r.updateRenderState({depthNear:S.near,depthFar:S.far}),C=S.near,P=S.far),S.layers.mask=Y.layers.mask|6,E.layers.mask=S.layers.mask&3,w.layers.mask=S.layers.mask&5;let we=Y.parent,xe=S.cameras;O(S,we);for(let Re=0;Re<xe.length;Re++)O(xe[Re],we);xe.length===2?U(S,E,w):S.projectionMatrix.copy(E.projectionMatrix),X(Y,S,we)};function X(Y,te,ge){ge===null?Y.matrix.copy(te.matrixWorld):(Y.matrix.copy(ge.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(te.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(te.projectionMatrix),Y.projectionMatrixInverse.copy(te.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=No*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(Y){c=Y,d!==null&&(d.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(S)},this.getCameraTexture=function(Y){return p[Y]};let J=null;function re(Y,te){if(h=te.getViewerPose(l||o),g=te,h!==null){let ge=h.views;f!==null&&(e.setRenderTargetFramebuffer(x,f.framebuffer),e.setRenderTarget(x));let we=!1;ge.length!==S.cameras.length&&(S.cameras.length=0,we=!0);for(let B=0;B<ge.length;B++){let q=ge[B],j=null;if(f!==null)j=f.getViewport(q);else{let $=u.getViewSubImage(d,q);j=$.viewport,B===0&&(e.setRenderTargetTextures(x,$.colorTexture,$.depthStencilTexture),e.setRenderTarget(x))}let ie=T[B];ie===void 0&&(ie=new Kt,ie.layers.enable(B),ie.viewport=new nt,T[B]=ie),ie.matrix.fromArray(q.transform.matrix),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.projectionMatrix.fromArray(q.projectionMatrix),ie.projectionMatrixInverse.copy(ie.projectionMatrix).invert(),ie.viewport.set(j.x,j.y,j.width,j.height),B===0&&(S.matrix.copy(ie.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),we===!0&&S.cameras.push(ie)}let xe=r.enabledFeatures;if(xe&&xe.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&v){u=i.getBinding();let B=u.getDepthInformation(ge[0]);B&&B.isValid&&B.texture&&m.init(B,r.renderState)}if(xe&&xe.includes("camera-access")&&v){e.state.unbindTexture(),u=i.getBinding();for(let B=0;B<ge.length;B++){let q=ge[B].camera;if(q){let j=p[q];j||(j=new sc,p[q]=j);let ie=u.getCameraImage(q);j.sourceTexture=ie}}}}for(let ge=0;ge<b.length;ge++){let we=M[ge],xe=b[ge];we!==null&&xe!==void 0&&xe.update(we,te,l||o)}J&&J(Y,te),te.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:te}),g=null}let he=new Bm;he.setAnimationLoop(re),this.setAnimationLoop=function(Y){J=Y},this.dispose=function(){}}},Js=new Qt,Sb=new Oe;function Tb(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,xd(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function r(m,p,_,y,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),u(m,p)):p.isMeshPhongMaterial?(s(m,p),h(m,p)):p.isMeshStandardMaterial?(s(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,x)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),v(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,_,y):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===wn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===wn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let _=e.get(p),y=_.envMap,x=_.envMapRotation;y&&(m.envMap.value=y,Js.copy(x),Js.x*=-1,Js.y*=-1,Js.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Js.y*=-1,Js.z*=-1),m.envMapRotation.value.setFromMatrix4(Sb.makeRotationFromEuler(Js)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,_,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*_,m.scale.value=y*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,_){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===wn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){let _=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function Ab(n,e,t,i){let r={},s={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,y){let x=y.program;i.uniformBlockBinding(_,x)}function l(_,y){let x=r[_.id];x===void 0&&(g(_),x=h(_),r[_.id]=x,_.addEventListener("dispose",m));let b=y.program;i.updateUBOMapping(_,b);let M=e.render.frame;s[_.id]!==M&&(d(_),s[_.id]=M)}function h(_){let y=u();_.__bindingPointIndex=y;let x=n.createBuffer(),b=_.__size,M=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,b,M),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,x),x}function u(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(_){let y=r[_.id],x=_.uniforms,b=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let M=0,R=x.length;M<R;M++){let A=Array.isArray(x[M])?x[M]:[x[M]];for(let E=0,w=A.length;E<w;E++){let T=A[E];if(f(T,M,E,b)===!0){let S=T.__offset,C=Array.isArray(T.value)?T.value:[T.value],P=0;for(let L=0;L<C.length;L++){let F=C[L],k=v(F);typeof F=="number"||typeof F=="boolean"?(T.__data[0]=F,n.bufferSubData(n.UNIFORM_BUFFER,S+P,T.__data)):F.isMatrix3?(T.__data[0]=F.elements[0],T.__data[1]=F.elements[1],T.__data[2]=F.elements[2],T.__data[3]=0,T.__data[4]=F.elements[3],T.__data[5]=F.elements[4],T.__data[6]=F.elements[5],T.__data[7]=0,T.__data[8]=F.elements[6],T.__data[9]=F.elements[7],T.__data[10]=F.elements[8],T.__data[11]=0):(F.toArray(T.__data,P),P+=k.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,S,T.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(_,y,x,b){let M=_.value,R=y+"_"+x;if(b[R]===void 0)return typeof M=="number"||typeof M=="boolean"?b[R]=M:b[R]=M.clone(),!0;{let A=b[R];if(typeof M=="number"||typeof M=="boolean"){if(A!==M)return b[R]=M,!0}else if(A.equals(M)===!1)return A.copy(M),!0}return!1}function g(_){let y=_.uniforms,x=0,b=16;for(let R=0,A=y.length;R<A;R++){let E=Array.isArray(y[R])?y[R]:[y[R]];for(let w=0,T=E.length;w<T;w++){let S=E[w],C=Array.isArray(S.value)?S.value:[S.value];for(let P=0,L=C.length;P<L;P++){let F=C[P],k=v(F),N=x%b,V=N%k.boundary,U=N+V;x+=V,U!==0&&b-U<k.storage&&(x+=b-U),S.__data=new Float32Array(k.storage/Float32Array.BYTES_PER_ELEMENT),S.__offset=x,x+=k.storage}}}let M=x%b;return M>0&&(x+=b-M),_.__size=x,_.__cache={},this}function v(_){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=48,y.storage=48):_.isMatrix4?(y.boundary=64,y.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),y}function m(_){let y=_.target;y.removeEventListener("dispose",m);let x=o.indexOf(y.__bindingPointIndex);o.splice(x,1),n.deleteBuffer(r[y.id]),delete r[y.id],delete s[y.id]}function p(){for(let _ in r)n.deleteBuffer(r[_]);o=[],r={},s={}}return{bind:c,update:l,dispose:p}}var ru=class{constructor(e={}){let{canvas:t=om(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;let g=new Uint32Array(4),v=new Int32Array(4),m=null,p=null,_=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Dr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,b=!1;this._outputColorSpace=Gt;let M=0,R=0,A=null,E=-1,w=null,T=new nt,S=new nt,C=null,P=new Ue(0),L=0,F=t.width,k=t.height,N=1,V=null,U=null,O=new nt(0,0,F,k),X=new nt(0,0,F,k),J=!1,re=new rs,he=!1,Y=!1,te=new Oe,ge=new H,we=new nt,xe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Re=!1;function ke(){return A===null?N:1}let B=i;function q(z,de){return t.getContext(z,de)}try{let z={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",Ie,!1),t.addEventListener("webglcontextrestored",Ne,!1),t.addEventListener("webglcontextcreationerror",Te,!1),B===null){let de="webgl2";if(B=q(de,z),B===null)throw q(de)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(z){throw console.error("THREE.WebGLRenderer: "+z.message),z}let j,ie,$,ce,oe,le,me,Se,D,I,G,Z,se,W,ue,ae,ne,ee,K,fe,ve,Ce,Ae,Be;function Q(){j=new q3(B),j.init(),Ce=new Mb(B,j),ie=new k3(B,j,e,Ce),$=new _b(B,j),ie.reversedDepthBuffer&&d&&$.buffers.depth.setReversed(!0),ce=new Z3(B),oe=new ab,le=new bb(B,j,$,oe,ie,Ce,ce),me=new z3(x),Se=new W3(x),D=new ex(B),Ae=new N3(B,D),I=new X3(B,D,ce,Ae),G=new K3(B,I,D,ce),K=new $3(B,ie,le),ae=new O3(oe),Z=new ob(x,me,Se,j,ie,Ae,ae),se=new Tb(x,oe),W=new lb,ue=new mb(j),ee=new U3(x,me,Se,$,G,f,c),ne=new xb(x,G,ie),Be=new Ab(B,ce,ie,$),fe=new B3(B,j,ce),ve=new Y3(B,j,ce),ce.programs=Z.programs,x.capabilities=ie,x.extensions=j,x.properties=oe,x.renderLists=W,x.shadowMap=ne,x.state=$,x.info=ce}Q();let be=new Nd(x,B);this.xr=be,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let z=j.get("WEBGL_lose_context");z&&z.loseContext()},this.forceContextRestore=function(){let z=j.get("WEBGL_lose_context");z&&z.restoreContext()},this.getPixelRatio=function(){return N},this.setPixelRatio=function(z){z!==void 0&&(N=z,this.setSize(F,k,!1))},this.getSize=function(z){return z.set(F,k)},this.setSize=function(z,de,ye=!0){if(be.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=z,k=de,t.width=Math.floor(z*N),t.height=Math.floor(de*N),ye===!0&&(t.style.width=z+"px",t.style.height=de+"px"),this.setViewport(0,0,z,de)},this.getDrawingBufferSize=function(z){return z.set(F*N,k*N).floor()},this.setDrawingBufferSize=function(z,de,ye){F=z,k=de,N=ye,t.width=Math.floor(z*ye),t.height=Math.floor(de*ye),this.setViewport(0,0,z,de)},this.getCurrentViewport=function(z){return z.copy(T)},this.getViewport=function(z){return z.copy(O)},this.setViewport=function(z,de,ye,_e){z.isVector4?O.set(z.x,z.y,z.z,z.w):O.set(z,de,ye,_e),$.viewport(T.copy(O).multiplyScalar(N).round())},this.getScissor=function(z){return z.copy(X)},this.setScissor=function(z,de,ye,_e){z.isVector4?X.set(z.x,z.y,z.z,z.w):X.set(z,de,ye,_e),$.scissor(S.copy(X).multiplyScalar(N).round())},this.getScissorTest=function(){return J},this.setScissorTest=function(z){$.setScissorTest(J=z)},this.setOpaqueSort=function(z){V=z},this.setTransparentSort=function(z){U=z},this.getClearColor=function(z){return z.copy(ee.getClearColor())},this.setClearColor=function(){ee.setClearColor(...arguments)},this.getClearAlpha=function(){return ee.getClearAlpha()},this.setClearAlpha=function(){ee.setClearAlpha(...arguments)},this.clear=function(z=!0,de=!0,ye=!0){let _e=0;if(z){let pe=!1;if(A!==null){let Fe=A.texture.format;pe=Fe===Eh||Fe===wh||Fe===Mc}if(pe){let Fe=A.texture.type,He=Fe===wi||Fe===Fr||Fe===Xo||Fe===Yo||Fe===_h||Fe===bh,qe=ee.getClearColor(),We=ee.getClearAlpha(),tt=qe.r,it=qe.g,Ke=qe.b;He?(g[0]=tt,g[1]=it,g[2]=Ke,g[3]=We,B.clearBufferuiv(B.COLOR,0,g)):(v[0]=tt,v[1]=it,v[2]=Ke,v[3]=We,B.clearBufferiv(B.COLOR,0,v))}else _e|=B.COLOR_BUFFER_BIT}de&&(_e|=B.DEPTH_BUFFER_BIT),ye&&(_e|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear(_e)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ie,!1),t.removeEventListener("webglcontextrestored",Ne,!1),t.removeEventListener("webglcontextcreationerror",Te,!1),ee.dispose(),W.dispose(),ue.dispose(),oe.dispose(),me.dispose(),Se.dispose(),G.dispose(),Ae.dispose(),Be.dispose(),Z.dispose(),be.dispose(),be.removeEventListener("sessionstart",Rt),be.removeEventListener("sessionend",ti),ni.stop()};function Ie(z){z.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function Ne(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let z=ce.autoReset,de=ne.enabled,ye=ne.autoUpdate,_e=ne.needsUpdate,pe=ne.type;Q(),ce.autoReset=z,ne.enabled=de,ne.autoUpdate=ye,ne.needsUpdate=_e,ne.type=pe}function Te(z){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",z.statusMessage)}function Ee(z){let de=z.target;de.removeEventListener("dispose",Ee),Le(de)}function Le(z){De(z),oe.remove(z)}function De(z){let de=oe.get(z).programs;de!==void 0&&(de.forEach(function(ye){Z.releaseProgram(ye)}),z.isShaderMaterial&&Z.releaseShaderCache(z))}this.renderBufferDirect=function(z,de,ye,_e,pe,Fe){de===null&&(de=xe);let He=pe.isMesh&&pe.matrixWorld.determinant()<0,qe=xr(z,de,ye,_e,pe);$.setMaterial(_e,He);let We=ye.index,tt=1;if(_e.wireframe===!0){if(We=I.getWireframeAttribute(ye),We===void 0)return;tt=2}let it=ye.drawRange,Ke=ye.attributes.position,ut=it.start*tt,Et=(it.start+it.count)*tt;Fe!==null&&(ut=Math.max(ut,Fe.start*tt),Et=Math.min(Et,(Fe.start+Fe.count)*tt)),We!==null?(ut=Math.max(ut,0),Et=Math.min(Et,We.count)):Ke!=null&&(ut=Math.max(ut,0),Et=Math.min(Et,Ke.count));let $t=Et-ut;if($t<0||$t===1/0)return;Ae.setup(pe,_e,qe,ye,We);let It,Tt=fe;if(We!==null&&(It=D.get(We),Tt=ve,Tt.setIndex(It)),pe.isMesh)_e.wireframe===!0?($.setLineWidth(_e.wireframeLinewidth*ke()),Tt.setMode(B.LINES)):Tt.setMode(B.TRIANGLES);else if(pe.isLine){let Qe=_e.linewidth;Qe===void 0&&(Qe=1),$.setLineWidth(Qe*ke()),pe.isLineSegments?Tt.setMode(B.LINES):pe.isLineLoop?Tt.setMode(B.LINE_LOOP):Tt.setMode(B.LINE_STRIP)}else pe.isPoints?Tt.setMode(B.POINTS):pe.isSprite&&Tt.setMode(B.TRIANGLES);if(pe.isBatchedMesh)if(pe._multiDrawInstances!==null)Bo("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Tt.renderMultiDrawInstances(pe._multiDrawStarts,pe._multiDrawCounts,pe._multiDrawCount,pe._multiDrawInstances);else if(j.get("WEBGL_multi_draw"))Tt.renderMultiDraw(pe._multiDrawStarts,pe._multiDrawCounts,pe._multiDrawCount);else{let Qe=pe._multiDrawStarts,Ht=pe._multiDrawCounts,_t=pe._multiDrawCount,vi=We?D.get(We).bytesPerElement:1,yo=oe.get(_e).currentProgram.getUniforms();for(let xi=0;xi<_t;xi++)yo.setValue(B,"_gl_DrawID",xi),Tt.render(Qe[xi]/vi,Ht[xi])}else if(pe.isInstancedMesh)Tt.renderInstances(ut,$t,pe.count);else if(ye.isInstancedBufferGeometry){let Qe=ye._maxInstanceCount!==void 0?ye._maxInstanceCount:1/0,Ht=Math.min(ye.instanceCount,Qe);Tt.renderInstances(ut,$t,Ht)}else Tt.render(ut,$t)};function Xe(z,de,ye){z.transparent===!0&&z.side===rn&&z.forceSinglePass===!1?(z.side=wn,z.needsUpdate=!0,Si(z,de,ye),z.side=Tr,z.needsUpdate=!0,Si(z,de,ye),z.side=rn):Si(z,de,ye)}this.compile=function(z,de,ye=null){ye===null&&(ye=z),p=ue.get(ye),p.init(de),y.push(p),ye.traverseVisible(function(pe){pe.isLight&&pe.layers.test(de.layers)&&(p.pushLight(pe),pe.castShadow&&p.pushShadow(pe))}),z!==ye&&z.traverseVisible(function(pe){pe.isLight&&pe.layers.test(de.layers)&&(p.pushLight(pe),pe.castShadow&&p.pushShadow(pe))}),p.setupLights();let _e=new Set;return z.traverse(function(pe){if(!(pe.isMesh||pe.isPoints||pe.isLine||pe.isSprite))return;let Fe=pe.material;if(Fe)if(Array.isArray(Fe))for(let He=0;He<Fe.length;He++){let qe=Fe[He];Xe(qe,ye,pe),_e.add(qe)}else Xe(Fe,ye,pe),_e.add(Fe)}),p=y.pop(),_e},this.compileAsync=function(z,de,ye=null){let _e=this.compile(z,de,ye);return new Promise(pe=>{function Fe(){if(_e.forEach(function(He){oe.get(He).currentProgram.isReady()&&_e.delete(He)}),_e.size===0){pe(z);return}setTimeout(Fe,10)}j.get("KHR_parallel_shader_compile")!==null?Fe():setTimeout(Fe,10)})};let $e=null;function yt(z){$e&&$e(z)}function Rt(){ni.stop()}function ti(){ni.start()}let ni=new Bm;ni.setAnimationLoop(yt),typeof self<"u"&&ni.setContext(self),this.setAnimationLoop=function(z){$e=z,be.setAnimationLoop(z),z===null?ni.stop():ni.start()},be.addEventListener("sessionstart",Rt),be.addEventListener("sessionend",ti),this.render=function(z,de){if(de!==void 0&&de.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),de.parent===null&&de.matrixWorldAutoUpdate===!0&&de.updateMatrixWorld(),be.enabled===!0&&be.isPresenting===!0&&(be.cameraAutoUpdate===!0&&be.updateCamera(de),de=be.getCamera()),z.isScene===!0&&z.onBeforeRender(x,z,de,A),p=ue.get(z,y.length),p.init(de),y.push(p),te.multiplyMatrices(de.projectionMatrix,de.matrixWorldInverse),re.setFromProjectionMatrix(te,Li,de.reversedDepth),Y=this.localClippingEnabled,he=ae.init(this.clippingPlanes,Y),m=W.get(z,_.length),m.init(),_.push(m),be.enabled===!0&&be.isPresenting===!0){let Fe=x.xr.getDepthSensingMesh();Fe!==null&&xo(Fe,de,-1/0,x.sortObjects)}xo(z,de,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(V,U),Re=be.enabled===!1||be.isPresenting===!1||be.hasDepthSensing()===!1,Re&&ee.addToRenderList(m,z),this.info.render.frame++,he===!0&&ae.beginShadows();let ye=p.state.shadowsArray;ne.render(ye,z,de),he===!0&&ae.endShadows(),this.info.autoReset===!0&&this.info.reset();let _e=m.opaque,pe=m.transmissive;if(p.setupLights(),de.isArrayCamera){let Fe=de.cameras;if(pe.length>0)for(let He=0,qe=Fe.length;He<qe;He++){let We=Fe[He];en(_e,pe,z,We)}Re&&ee.render(z);for(let He=0,qe=Fe.length;He<qe;He++){let We=Fe[He];Ss(m,z,We,We.viewport)}}else pe.length>0&&en(_e,pe,z,de),Re&&ee.render(z),Ss(m,z,de);A!==null&&R===0&&(le.updateMultisampleRenderTarget(A),le.updateRenderTargetMipmap(A)),z.isScene===!0&&z.onAfterRender(x,z,de),Ae.resetDefaultState(),E=-1,w=null,y.pop(),y.length>0?(p=y[y.length-1],he===!0&&ae.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,_.pop(),_.length>0?m=_[_.length-1]:m=null};function xo(z,de,ye,_e){if(z.visible===!1)return;if(z.layers.test(de.layers)){if(z.isGroup)ye=z.renderOrder;else if(z.isLOD)z.autoUpdate===!0&&z.update(de);else if(z.isLight)p.pushLight(z),z.castShadow&&p.pushShadow(z);else if(z.isSprite){if(!z.frustumCulled||re.intersectsSprite(z)){_e&&we.setFromMatrixPosition(z.matrixWorld).applyMatrix4(te);let He=G.update(z),qe=z.material;qe.visible&&m.push(z,He,qe,ye,we.z,null)}}else if((z.isMesh||z.isLine||z.isPoints)&&(!z.frustumCulled||re.intersectsObject(z))){let He=G.update(z),qe=z.material;if(_e&&(z.boundingSphere!==void 0?(z.boundingSphere===null&&z.computeBoundingSphere(),we.copy(z.boundingSphere.center)):(He.boundingSphere===null&&He.computeBoundingSphere(),we.copy(He.boundingSphere.center)),we.applyMatrix4(z.matrixWorld).applyMatrix4(te)),Array.isArray(qe)){let We=He.groups;for(let tt=0,it=We.length;tt<it;tt++){let Ke=We[tt],ut=qe[Ke.materialIndex];ut&&ut.visible&&m.push(z,He,ut,ye,we.z,Ke)}}else qe.visible&&m.push(z,He,qe,ye,we.z,null)}}let Fe=z.children;for(let He=0,qe=Fe.length;He<qe;He++)xo(Fe[He],de,ye,_e)}function Ss(z,de,ye,_e){let pe=z.opaque,Fe=z.transmissive,He=z.transparent;p.setupLightsView(ye),he===!0&&ae.setGlobalState(x.clippingPlanes,ye),_e&&$.viewport(T.copy(_e)),pe.length>0&&zt(pe,de,ye),Fe.length>0&&zt(Fe,de,ye),He.length>0&&zt(He,de,ye),$.buffers.depth.setTest(!0),$.buffers.depth.setMask(!0),$.buffers.color.setMask(!0),$.setPolygonOffset(!1)}function en(z,de,ye,_e){if((ye.isScene===!0?ye.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[_e.id]===void 0&&(p.state.transmissionRenderTarget[_e.id]=new on(1,1,{generateMipmaps:!0,type:j.has("EXT_color_buffer_half_float")||j.has("EXT_color_buffer_float")?cr:wi,minFilter:Ft,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:gt.workingColorSpace}));let Fe=p.state.transmissionRenderTarget[_e.id],He=_e.viewport||T;Fe.setSize(He.z*x.transmissionResolutionScale,He.w*x.transmissionResolutionScale);let qe=x.getRenderTarget(),We=x.getActiveCubeFace(),tt=x.getActiveMipmapLevel();x.setRenderTarget(Fe),x.getClearColor(P),L=x.getClearAlpha(),L<1&&x.setClearColor(16777215,.5),x.clear(),Re&&ee.render(ye);let it=x.toneMapping;x.toneMapping=Dr;let Ke=_e.viewport;if(_e.viewport!==void 0&&(_e.viewport=void 0),p.setupLightsView(_e),he===!0&&ae.setGlobalState(x.clippingPlanes,_e),zt(z,ye,_e),le.updateMultisampleRenderTarget(Fe),le.updateRenderTargetMipmap(Fe),j.has("WEBGL_multisampled_render_to_texture")===!1){let ut=!1;for(let Et=0,$t=de.length;Et<$t;Et++){let It=de[Et],Tt=It.object,Qe=It.geometry,Ht=It.material,_t=It.group;if(Ht.side===rn&&Tt.layers.test(_e.layers)){let vi=Ht.side;Ht.side=wn,Ht.needsUpdate=!0,mi(Tt,ye,_e,Qe,Ht,_t),Ht.side=vi,Ht.needsUpdate=!0,ut=!0}}ut===!0&&(le.updateMultisampleRenderTarget(Fe),le.updateRenderTargetMipmap(Fe))}x.setRenderTarget(qe,We,tt),x.setClearColor(P,L),Ke!==void 0&&(_e.viewport=Ke),x.toneMapping=it}function zt(z,de,ye){let _e=de.isScene===!0?de.overrideMaterial:null;for(let pe=0,Fe=z.length;pe<Fe;pe++){let He=z[pe],qe=He.object,We=He.geometry,tt=He.group,it=He.material;it.allowOverride===!0&&_e!==null&&(it=_e),qe.layers.test(ye.layers)&&mi(qe,de,ye,We,it,tt)}}function mi(z,de,ye,_e,pe,Fe){z.onBeforeRender(x,de,ye,_e,pe,Fe),z.modelViewMatrix.multiplyMatrices(ye.matrixWorldInverse,z.matrixWorld),z.normalMatrix.getNormalMatrix(z.modelViewMatrix),pe.onBeforeRender(x,de,ye,_e,z,Fe),pe.transparent===!0&&pe.side===rn&&pe.forceSinglePass===!1?(pe.side=wn,pe.needsUpdate=!0,x.renderBufferDirect(ye,de,_e,pe,z,Fe),pe.side=Tr,pe.needsUpdate=!0,x.renderBufferDirect(ye,de,_e,pe,z,Fe),pe.side=rn):x.renderBufferDirect(ye,de,_e,pe,z,Fe),z.onAfterRender(x,de,ye,_e,pe,Fe)}function Si(z,de,ye){de.isScene!==!0&&(de=xe);let _e=oe.get(z),pe=p.state.lights,Fe=p.state.shadowsArray,He=pe.state.version,qe=Z.getParameters(z,pe.state,Fe,de,ye),We=Z.getProgramCacheKey(qe),tt=_e.programs;_e.environment=z.isMeshStandardMaterial?de.environment:null,_e.fog=de.fog,_e.envMap=(z.isMeshStandardMaterial?Se:me).get(z.envMap||_e.environment),_e.envMapRotation=_e.environment!==null&&z.envMap===null?de.environmentRotation:z.envMapRotation,tt===void 0&&(z.addEventListener("dispose",Ee),tt=new Map,_e.programs=tt);let it=tt.get(We);if(it!==void 0){if(_e.currentProgram===it&&_e.lightsStateVersion===He)return Wi(z,qe),it}else qe.uniforms=Z.getUniforms(z),z.onBeforeCompile(qe,x),it=Z.acquireProgram(qe,We),tt.set(We,it),_e.uniforms=qe.uniforms;let Ke=_e.uniforms;return(!z.isShaderMaterial&&!z.isRawShaderMaterial||z.clipping===!0)&&(Ke.clippingPlanes=ae.uniform),Wi(z,qe),_e.needsLights=Ai(z),_e.lightsStateVersion=He,_e.needsLights&&(Ke.ambientLightColor.value=pe.state.ambient,Ke.lightProbe.value=pe.state.probe,Ke.directionalLights.value=pe.state.directional,Ke.directionalLightShadows.value=pe.state.directionalShadow,Ke.spotLights.value=pe.state.spot,Ke.spotLightShadows.value=pe.state.spotShadow,Ke.rectAreaLights.value=pe.state.rectArea,Ke.ltc_1.value=pe.state.rectAreaLTC1,Ke.ltc_2.value=pe.state.rectAreaLTC2,Ke.pointLights.value=pe.state.point,Ke.pointLightShadows.value=pe.state.pointShadow,Ke.hemisphereLights.value=pe.state.hemi,Ke.directionalShadowMap.value=pe.state.directionalShadowMap,Ke.directionalShadowMatrix.value=pe.state.directionalShadowMatrix,Ke.spotShadowMap.value=pe.state.spotShadowMap,Ke.spotLightMatrix.value=pe.state.spotLightMatrix,Ke.spotLightMap.value=pe.state.spotLightMap,Ke.pointShadowMap.value=pe.state.pointShadowMap,Ke.pointShadowMatrix.value=pe.state.pointShadowMatrix),_e.currentProgram=it,_e.uniformsList=null,it}function Ti(z){if(z.uniformsList===null){let de=z.currentProgram.getUniforms();z.uniformsList=Jo.seqWithValue(de.seq,z.uniforms)}return z.uniformsList}function Wi(z,de){let ye=oe.get(z);ye.outputColorSpace=de.outputColorSpace,ye.batching=de.batching,ye.batchingColor=de.batchingColor,ye.instancing=de.instancing,ye.instancingColor=de.instancingColor,ye.instancingMorph=de.instancingMorph,ye.skinning=de.skinning,ye.morphTargets=de.morphTargets,ye.morphNormals=de.morphNormals,ye.morphColors=de.morphColors,ye.morphTargetsCount=de.morphTargetsCount,ye.numClippingPlanes=de.numClippingPlanes,ye.numIntersection=de.numClipIntersection,ye.vertexAlphas=de.vertexAlphas,ye.vertexTangents=de.vertexTangents,ye.toneMapping=de.toneMapping}function xr(z,de,ye,_e,pe){de.isScene!==!0&&(de=xe),le.resetTextureUnits();let Fe=de.fog,He=_e.isMeshStandardMaterial?de.environment:null,qe=A===null?x.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Bs,We=(_e.isMeshStandardMaterial?Se:me).get(_e.envMap||He),tt=_e.vertexColors===!0&&!!ye.attributes.color&&ye.attributes.color.itemSize===4,it=!!ye.attributes.tangent&&(!!_e.normalMap||_e.anisotropy>0),Ke=!!ye.morphAttributes.position,ut=!!ye.morphAttributes.normal,Et=!!ye.morphAttributes.color,$t=Dr;_e.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&($t=x.toneMapping);let It=ye.morphAttributes.position||ye.morphAttributes.normal||ye.morphAttributes.color,Tt=It!==void 0?It.length:0,Qe=oe.get(_e),Ht=p.state.lights;if(he===!0&&(Y===!0||z!==w)){let Wn=z===w&&_e.id===E;ae.setState(_e,z,Wn)}let _t=!1;_e.version===Qe.__version?(Qe.needsLights&&Qe.lightsStateVersion!==Ht.state.version||Qe.outputColorSpace!==qe||pe.isBatchedMesh&&Qe.batching===!1||!pe.isBatchedMesh&&Qe.batching===!0||pe.isBatchedMesh&&Qe.batchingColor===!0&&pe.colorTexture===null||pe.isBatchedMesh&&Qe.batchingColor===!1&&pe.colorTexture!==null||pe.isInstancedMesh&&Qe.instancing===!1||!pe.isInstancedMesh&&Qe.instancing===!0||pe.isSkinnedMesh&&Qe.skinning===!1||!pe.isSkinnedMesh&&Qe.skinning===!0||pe.isInstancedMesh&&Qe.instancingColor===!0&&pe.instanceColor===null||pe.isInstancedMesh&&Qe.instancingColor===!1&&pe.instanceColor!==null||pe.isInstancedMesh&&Qe.instancingMorph===!0&&pe.morphTexture===null||pe.isInstancedMesh&&Qe.instancingMorph===!1&&pe.morphTexture!==null||Qe.envMap!==We||_e.fog===!0&&Qe.fog!==Fe||Qe.numClippingPlanes!==void 0&&(Qe.numClippingPlanes!==ae.numPlanes||Qe.numIntersection!==ae.numIntersection)||Qe.vertexAlphas!==tt||Qe.vertexTangents!==it||Qe.morphTargets!==Ke||Qe.morphNormals!==ut||Qe.morphColors!==Et||Qe.toneMapping!==$t||Qe.morphTargetsCount!==Tt)&&(_t=!0):(_t=!0,Qe.__version=_e.version);let vi=Qe.currentProgram;_t===!0&&(vi=Si(_e,de,pe));let yo=!1,xi=!1,Ra=!1,Vt=vi.getUniforms(),Ri=Qe.uniforms;if($.useProgram(vi.program)&&(yo=!0,xi=!0,Ra=!0),_e.id!==E&&(E=_e.id,xi=!0),yo||w!==z){$.buffers.depth.getReversed()&&z.reversedDepth!==!0&&(z._reversedDepth=!0,z.updateProjectionMatrix()),Vt.setValue(B,"projectionMatrix",z.projectionMatrix),Vt.setValue(B,"viewMatrix",z.matrixWorldInverse);let ii=Vt.map.cameraPosition;ii!==void 0&&ii.setValue(B,ge.setFromMatrixPosition(z.matrixWorld)),ie.logarithmicDepthBuffer&&Vt.setValue(B,"logDepthBufFC",2/(Math.log(z.far+1)/Math.LN2)),(_e.isMeshPhongMaterial||_e.isMeshToonMaterial||_e.isMeshLambertMaterial||_e.isMeshBasicMaterial||_e.isMeshStandardMaterial||_e.isShaderMaterial)&&Vt.setValue(B,"isOrthographic",z.isOrthographicCamera===!0),w!==z&&(w=z,xi=!0,Ra=!0)}if(pe.isSkinnedMesh){Vt.setOptional(B,pe,"bindMatrix"),Vt.setOptional(B,pe,"bindMatrixInverse");let Wn=pe.skeleton;Wn&&(Wn.boneTexture===null&&Wn.computeBoneTexture(),Vt.setValue(B,"boneTexture",Wn.boneTexture,le))}pe.isBatchedMesh&&(Vt.setOptional(B,pe,"batchingTexture"),Vt.setValue(B,"batchingTexture",pe._matricesTexture,le),Vt.setOptional(B,pe,"batchingIdTexture"),Vt.setValue(B,"batchingIdTexture",pe._indirectTexture,le),Vt.setOptional(B,pe,"batchingColorTexture"),pe._colorsTexture!==null&&Vt.setValue(B,"batchingColorTexture",pe._colorsTexture,le));let Ci=ye.morphAttributes;if((Ci.position!==void 0||Ci.normal!==void 0||Ci.color!==void 0)&&K.update(pe,ye,vi),(xi||Qe.receiveShadow!==pe.receiveShadow)&&(Qe.receiveShadow=pe.receiveShadow,Vt.setValue(B,"receiveShadow",pe.receiveShadow)),_e.isMeshGouraudMaterial&&_e.envMap!==null&&(Ri.envMap.value=We,Ri.flipEnvMap.value=We.isCubeTexture&&We.isRenderTargetTexture===!1?-1:1),_e.isMeshStandardMaterial&&_e.envMap===null&&de.environment!==null&&(Ri.envMapIntensity.value=de.environmentIntensity),xi&&(Vt.setValue(B,"toneMappingExposure",x.toneMappingExposure),Qe.needsLights&&Xr(Ri,Ra),Fe&&_e.fog===!0&&se.refreshFogUniforms(Ri,Fe),se.refreshMaterialUniforms(Ri,_e,N,k,p.state.transmissionRenderTarget[z.id]),Jo.upload(B,Ti(Qe),Ri,le)),_e.isShaderMaterial&&_e.uniformsNeedUpdate===!0&&(Jo.upload(B,Ti(Qe),Ri,le),_e.uniformsNeedUpdate=!1),_e.isSpriteMaterial&&Vt.setValue(B,"center",pe.center),Vt.setValue(B,"modelViewMatrix",pe.modelViewMatrix),Vt.setValue(B,"normalMatrix",pe.normalMatrix),Vt.setValue(B,"modelMatrix",pe.matrixWorld),_e.isShaderMaterial||_e.isRawShaderMaterial){let Wn=_e.uniformsGroups;for(let ii=0,hf=Wn.length;ii<hf;ii++){let Ts=Wn[ii];Be.update(Ts,vi),Be.bind(Ts,vi)}}return vi}function Xr(z,de){z.ambientLightColor.needsUpdate=de,z.lightProbe.needsUpdate=de,z.directionalLights.needsUpdate=de,z.directionalLightShadows.needsUpdate=de,z.pointLights.needsUpdate=de,z.pointLightShadows.needsUpdate=de,z.spotLights.needsUpdate=de,z.spotLightShadows.needsUpdate=de,z.rectAreaLights.needsUpdate=de,z.hemisphereLights.needsUpdate=de}function Ai(z){return z.isMeshLambertMaterial||z.isMeshToonMaterial||z.isMeshPhongMaterial||z.isMeshStandardMaterial||z.isShadowMaterial||z.isShaderMaterial&&z.lights===!0}this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(z,de,ye){let _e=oe.get(z);_e.__autoAllocateDepthBuffer=z.resolveDepthBuffer===!1,_e.__autoAllocateDepthBuffer===!1&&(_e.__useRenderToTexture=!1),oe.get(z.texture).__webglTexture=de,oe.get(z.depthTexture).__webglTexture=_e.__autoAllocateDepthBuffer?void 0:ye,_e.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(z,de){let ye=oe.get(z);ye.__webglFramebuffer=de,ye.__useDefaultFramebuffer=de===void 0};let gi=B.createFramebuffer();this.setRenderTarget=function(z,de=0,ye=0){A=z,M=de,R=ye;let _e=!0,pe=null,Fe=!1,He=!1;if(z){let We=oe.get(z);if(We.__useDefaultFramebuffer!==void 0)$.bindFramebuffer(B.FRAMEBUFFER,null),_e=!1;else if(We.__webglFramebuffer===void 0)le.setupRenderTarget(z);else if(We.__hasExternalTextures)le.rebindTextures(z,oe.get(z.texture).__webglTexture,oe.get(z.depthTexture).__webglTexture);else if(z.depthBuffer){let Ke=z.depthTexture;if(We.__boundDepthTexture!==Ke){if(Ke!==null&&oe.has(Ke)&&(z.width!==Ke.image.width||z.height!==Ke.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");le.setupDepthRenderbuffer(z)}}let tt=z.texture;(tt.isData3DTexture||tt.isDataArrayTexture||tt.isCompressedArrayTexture)&&(He=!0);let it=oe.get(z).__webglFramebuffer;z.isWebGLCubeRenderTarget?(Array.isArray(it[de])?pe=it[de][ye]:pe=it[de],Fe=!0):z.samples>0&&le.useMultisampledRTT(z)===!1?pe=oe.get(z).__webglMultisampledFramebuffer:Array.isArray(it)?pe=it[ye]:pe=it,T.copy(z.viewport),S.copy(z.scissor),C=z.scissorTest}else T.copy(O).multiplyScalar(N).floor(),S.copy(X).multiplyScalar(N).floor(),C=J;if(ye!==0&&(pe=gi),$.bindFramebuffer(B.FRAMEBUFFER,pe)&&_e&&$.drawBuffers(z,pe),$.viewport(T),$.scissor(S),$.setScissorTest(C),Fe){let We=oe.get(z.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+de,We.__webglTexture,ye)}else if(He){let We=de;for(let tt=0;tt<z.textures.length;tt++){let it=oe.get(z.textures[tt]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+tt,it.__webglTexture,ye,We)}}else if(z!==null&&ye!==0){let We=oe.get(z.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,We.__webglTexture,ye)}E=-1},this.readRenderTargetPixels=function(z,de,ye,_e,pe,Fe,He,qe=0){if(!(z&&z.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let We=oe.get(z).__webglFramebuffer;if(z.isWebGLCubeRenderTarget&&He!==void 0&&(We=We[He]),We){$.bindFramebuffer(B.FRAMEBUFFER,We);try{let tt=z.textures[qe],it=tt.format,Ke=tt.type;if(!ie.textureFormatReadable(it)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ie.textureTypeReadable(Ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}de>=0&&de<=z.width-_e&&ye>=0&&ye<=z.height-pe&&(z.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+qe),B.readPixels(de,ye,_e,pe,Ce.convert(it),Ce.convert(Ke),Fe))}finally{let tt=A!==null?oe.get(A).__webglFramebuffer:null;$.bindFramebuffer(B.FRAMEBUFFER,tt)}}},this.readRenderTargetPixelsAsync=async function(z,de,ye,_e,pe,Fe,He,qe=0){if(!(z&&z.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let We=oe.get(z).__webglFramebuffer;if(z.isWebGLCubeRenderTarget&&He!==void 0&&(We=We[He]),We)if(de>=0&&de<=z.width-_e&&ye>=0&&ye<=z.height-pe){$.bindFramebuffer(B.FRAMEBUFFER,We);let tt=z.textures[qe],it=tt.format,Ke=tt.type;if(!ie.textureFormatReadable(it))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ie.textureTypeReadable(Ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ut=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,ut),B.bufferData(B.PIXEL_PACK_BUFFER,Fe.byteLength,B.STREAM_READ),z.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+qe),B.readPixels(de,ye,_e,pe,Ce.convert(it),Ce.convert(Ke),0);let Et=A!==null?oe.get(A).__webglFramebuffer:null;$.bindFramebuffer(B.FRAMEBUFFER,Et);let $t=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await am(B,$t,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,ut),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,Fe),B.deleteBuffer(ut),B.deleteSync($t),Fe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(z,de=null,ye=0){let _e=Math.pow(2,-ye),pe=Math.floor(z.image.width*_e),Fe=Math.floor(z.image.height*_e),He=de!==null?de.x:0,qe=de!==null?de.y:0;le.setTexture2D(z,0),B.copyTexSubImage2D(B.TEXTURE_2D,ye,0,0,He,qe,pe,Fe),$.unbindTexture()};let Aa=B.createFramebuffer(),sl=B.createFramebuffer();this.copyTextureToTexture=function(z,de,ye=null,_e=null,pe=0,Fe=null){Fe===null&&(pe!==0?(Bo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Fe=pe,pe=0):Fe=0);let He,qe,We,tt,it,Ke,ut,Et,$t,It=z.isCompressedTexture?z.mipmaps[Fe]:z.image;if(ye!==null)He=ye.max.x-ye.min.x,qe=ye.max.y-ye.min.y,We=ye.isBox3?ye.max.z-ye.min.z:1,tt=ye.min.x,it=ye.min.y,Ke=ye.isBox3?ye.min.z:0;else{let Ci=Math.pow(2,-pe);He=Math.floor(It.width*Ci),qe=Math.floor(It.height*Ci),z.isDataArrayTexture?We=It.depth:z.isData3DTexture?We=Math.floor(It.depth*Ci):We=1,tt=0,it=0,Ke=0}_e!==null?(ut=_e.x,Et=_e.y,$t=_e.z):(ut=0,Et=0,$t=0);let Tt=Ce.convert(de.format),Qe=Ce.convert(de.type),Ht;de.isData3DTexture?(le.setTexture3D(de,0),Ht=B.TEXTURE_3D):de.isDataArrayTexture||de.isCompressedArrayTexture?(le.setTexture2DArray(de,0),Ht=B.TEXTURE_2D_ARRAY):(le.setTexture2D(de,0),Ht=B.TEXTURE_2D),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,de.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,de.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,de.unpackAlignment);let _t=B.getParameter(B.UNPACK_ROW_LENGTH),vi=B.getParameter(B.UNPACK_IMAGE_HEIGHT),yo=B.getParameter(B.UNPACK_SKIP_PIXELS),xi=B.getParameter(B.UNPACK_SKIP_ROWS),Ra=B.getParameter(B.UNPACK_SKIP_IMAGES);B.pixelStorei(B.UNPACK_ROW_LENGTH,It.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,It.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,tt),B.pixelStorei(B.UNPACK_SKIP_ROWS,it),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Ke);let Vt=z.isDataArrayTexture||z.isData3DTexture,Ri=de.isDataArrayTexture||de.isData3DTexture;if(z.isDepthTexture){let Ci=oe.get(z),Wn=oe.get(de),ii=oe.get(Ci.__renderTarget),hf=oe.get(Wn.__renderTarget);$.bindFramebuffer(B.READ_FRAMEBUFFER,ii.__webglFramebuffer),$.bindFramebuffer(B.DRAW_FRAMEBUFFER,hf.__webglFramebuffer);for(let Ts=0;Ts<We;Ts++)Vt&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,oe.get(z).__webglTexture,pe,Ke+Ts),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,oe.get(de).__webglTexture,Fe,$t+Ts)),B.blitFramebuffer(tt,it,He,qe,ut,Et,He,qe,B.DEPTH_BUFFER_BIT,B.NEAREST);$.bindFramebuffer(B.READ_FRAMEBUFFER,null),$.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(pe!==0||z.isRenderTargetTexture||oe.has(z)){let Ci=oe.get(z),Wn=oe.get(de);$.bindFramebuffer(B.READ_FRAMEBUFFER,Aa),$.bindFramebuffer(B.DRAW_FRAMEBUFFER,sl);for(let ii=0;ii<We;ii++)Vt?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ci.__webglTexture,pe,Ke+ii):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Ci.__webglTexture,pe),Ri?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Wn.__webglTexture,Fe,$t+ii):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Wn.__webglTexture,Fe),pe!==0?B.blitFramebuffer(tt,it,He,qe,ut,Et,He,qe,B.COLOR_BUFFER_BIT,B.NEAREST):Ri?B.copyTexSubImage3D(Ht,Fe,ut,Et,$t+ii,tt,it,He,qe):B.copyTexSubImage2D(Ht,Fe,ut,Et,tt,it,He,qe);$.bindFramebuffer(B.READ_FRAMEBUFFER,null),$.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Ri?z.isDataTexture||z.isData3DTexture?B.texSubImage3D(Ht,Fe,ut,Et,$t,He,qe,We,Tt,Qe,It.data):de.isCompressedArrayTexture?B.compressedTexSubImage3D(Ht,Fe,ut,Et,$t,He,qe,We,Tt,It.data):B.texSubImage3D(Ht,Fe,ut,Et,$t,He,qe,We,Tt,Qe,It):z.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,Fe,ut,Et,He,qe,Tt,Qe,It.data):z.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,Fe,ut,Et,It.width,It.height,Tt,It.data):B.texSubImage2D(B.TEXTURE_2D,Fe,ut,Et,He,qe,Tt,Qe,It);B.pixelStorei(B.UNPACK_ROW_LENGTH,_t),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,vi),B.pixelStorei(B.UNPACK_SKIP_PIXELS,yo),B.pixelStorei(B.UNPACK_SKIP_ROWS,xi),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Ra),Fe===0&&de.generateMipmaps&&B.generateMipmap(Ht),$.unbindTexture()},this.initRenderTarget=function(z){oe.get(z).__webglFramebuffer===void 0&&le.setupRenderTarget(z)},this.initTexture=function(z){z.isCubeTexture?le.setTextureCube(z,0):z.isData3DTexture?le.setTexture3D(z,0):z.isDataArrayTexture||z.isCompressedArrayTexture?le.setTexture2DArray(z,0):le.setTexture2D(z,0),$.unbindTexture()},this.resetState=function(){M=0,R=0,A=null,$.reset(),Ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Li}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=gt._getDrawingBufferColorSpace(e),t.unpackColorSpace=gt._getUnpackColorSpace()}};var kd=`
  const float TANGENT = .1743, CURVE = .031331, RADIUS = 985., HEIGHT = 15.43;
  const float THETA = 1.39561, SPREAD = 1.45, BACK = .17;

  float groundDistance(float along, float flatness) {
    float root = sqrt(max(0., along * along - CURVE * flatness * flatness));
    return CURVE * RADIUS * flatness / (along + root);
  }
`,Gm=`
  uvec3 scramble(uvec3 v) {
    v = v * 1664525u + 1013904223u;
    v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y;
    v ^= v >> 16u;
    v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y;
    return v;
  }
  vec3 random3(ivec3 p) { return vec3(scramble(uvec3(p + 40000)) >> 8u) / 16777216.; }
`,Rb=`
  uniform float layer;
  ${Gm}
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
`,Wm=`
  uniform highp sampler3D noise;
  float soft(vec2 p, float slice) { return textureLod(noise, vec3(p * .25, slice), 0.).a * 2. - 1.; }
`,qm=`
  const vec2 REACH = vec2(380., 260.), CORNER = vec2(-190., -70.);
`,Cb=`
  uniform vec2 size;
  ${Wm}
  ${qm}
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
`,Xm=`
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
`,Ib=`
  uniform sampler2D weather;
  uniform highp sampler3D noise;
  ${kd}
  ${Xm}
  ${qm}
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
`,Pb=`
  ${kd}
  ${Xm}
  ${Gm}
  ${Wm}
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
`,Lb=`
  varying vec3 ray;
  void main() {
    // Reconstruct the world direction without camera translation or a far-plane scale.
    vec2 xy = (position.xy + projectionMatrix[2].xy) /
              vec2(projectionMatrix[0].x, projectionMatrix[1].y);
    ray = vec3(xy, -1.0) * mat3(viewMatrix);
    gl_Position = vec4(position.xy, 1.0, 1.0);
  }
`,Db=`
  uniform sampler2D clouds, surface;
  uniform float seconds, night, turn;
  uniform vec3 sun;
  uniform vec3 strike;
  varying vec3 ray;
  ${kd}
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
`,Fb="void main() { gl_Position = vec4(position.xy, 0., 1.); }";function Ub(n,e,t){let i=new Zi,r=new ks,s=new Ve(new Mt(2,2));s.frustumCulled=!1,i.add(s);let o=n.getRenderTarget(),a=n.getActiveCubeFace(),c=n.getActiveMipmapLevel(),l=n.shadowMap.autoUpdate;n.shadowMap.autoUpdate=!1;let h=[s.geometry],u={depthBuffer:!1,type:wi},d={...u,minFilter:Ft,magFilter:St};function f(S,C,P={}){let L=new xt({vertexShader:Fb,fragmentShader:S,uniforms:C,defines:P,depthTest:!1,depthWrite:!1});return h.push(L),L}function g(S,C,P=!0,L=0){s.material=C,S.texture.generateMipmaps=P&&S.texture.minFilter===Ft,n.setRenderTarget(S,L),n.render(i,r)}let v=64,m=v.toFixed(1),p={value:0},_=new $a(v,v,v,d);_.texture.wrapS=_.texture.wrapT=_.texture.wrapR=kt;let y=f(Rb,{layer:p},{SIZE:m});for(let S=0;S<v;S++)p.value=S,g(_,y,S===v-1,S);let x={value:_.texture},b=new on(1024,704,u);g(b,f(Cb,{noise:x,size:{value:new Me(1024,704)}})),h.push(_,b);let M=e*2,R=Math.round(e*1.17),A=new on(M,R,d),E=new on(M,R,{...d,format:as});g(E,f(Pb,{noise:x,extent:{value:e}}));let w=f(Ib,{noise:x,weather:{value:b.texture},extent:{value:e}},{SIZE:m,STEPS:t}),T=8;A.scissorTest=!0;for(let S=0;S<T;S++){let C=Math.floor(R*S/T);A.scissor.set(0,C,M,Math.floor(R*(S+1)/T)-C),g(A,w,S===T-1),n.getContext().flush()}n.setRenderTarget(o,a,c),n.shadowMap.autoUpdate=l;for(let S of h)S.dispose();return{clouds:A,surface:E,extent:e,users:0}}var au=new WeakMap;function Nb(n){let e=au.get(n);!e||--e.users>0||(e.clouds.dispose(),e.surface.dispose(),au.delete(n))}function Vm(n,e=new H){return e.set(-.555,.049+.3*(n-.5),-1).normalize()}var ou=[[9,28],[-18,82],[-28,32],[24,47],[-25,60]];function Bb(n,e=new H){let i=Math.floor(n/9.5),r=n-i*9.5,s=ht.smoothstep(r,2,3.3)*(1-ht.smoothstep(r,3.3,6.6)),[o,a]=ou[(i*2%ou.length+ou.length)%ou.length];return e.set(o,a,s)}function cu(n){let e=Vm(.5),t={clouds:{value:null},surface:{value:null},seconds:{value:0},night:{value:0},turn:{value:0},sun:{value:e},strike:{value:new H}},i=new xt({uniforms:t,vertexShader:Lb,fragmentShader:Db,depthWrite:!1}),r=new Ve(new Mt(2,2),i);r.name="Orbital sunrise",r.frustumCulled=!1,r.renderOrder=1e3;let s=new Me,o;r.onBeforeRender=c=>{c.getDrawingBufferSize(s);let l=s.x*s.y>7e5?1120:704,h=au.get(c);if(!(o===c&&h?.extent>=l&&t.clouds.value===h.clouds.texture&&t.surface.value===h.surface.texture)){if(!h||h.extent<l){let u=Ub(c,l,l>704?96:64);h&&(h.clouds.dispose(),h.surface.dispose(),u.users=h.users),au.set(c,h=u)}o||h.users++,o=c,t.clouds.value=h.clouds.texture,t.surface.value=h.surface.texture}},i.addEventListener("dispose",()=>{o&&Nb(o),o=null}),n.add(r);function a(c,l){let h=Number.isFinite(l?.dawn)?ht.clamp(l.dawn,0,1):.5;Number.isFinite(c)&&(t.seconds.value=c,t.turn.value=.2*Math.sin(c*.0024),Bb(c,t.strike.value)),t.night.value=1-ht.smoothstep(h,.08,.4),Vm(h,e)}return{update:a,sun:e}}function Hn(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},o={},a=n[0].morphTargetsRelative,c=new Ye,l=0;for(let h=0;h<n.length;++h){let u=n[h],d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;s[f]===void 0&&(s[f]=[]),s[f].push(u.attributes[f]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!r.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(u.morphAttributes[f])}if(e){let f;if(t)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,h),l+=f}}if(t){let h=0,u=[];for(let d=0;d<n.length;++d){let f=n[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=n[d].attributes.position.count}c.setIndex(u)}for(let h in s){let u=Ym(s[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let v=0;v<o[h].length;++v)f.push(o[h][v][d]);let g=Ym(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function Ym(n){let e,t,i,r=-1,s=0;for(let l=0;l<n.length;++l){let h=n[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=h.gpuType),r!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*t}let o=new e(s),a=new et(o,t,i),c=0;for(let l=0;l<n.length;++l){let h=n[l];if(h.isInterleavedBufferAttribute){let u=c/t;for(let d=0,f=h.count;d<f;d++)for(let g=0;g<t;g++){let v=h.getComponent(d,g);a.setComponent(d+u,g,v)}}else o.set(h.array,c);c+=h.count*t}return r!==void 0&&(a.gpuType=r),a}var Nr=Math.PI*2,ea=461329,Cc=1579814,Od=662328,lu=1127786,Vn=15115087,ji=16764291,Ji=9391138,Rc=4275002,hu=2301730,Ic=15125937;function eo(n){let e=new Map;function t(c,l,h,u=0,d=0,f=0){let g=h.index?h.toNonIndexed():h;g.translate(u,d,f);let v=g.attributes.position,m=new Ue(l),p=new Float32Array(v.count*3),_=new Float32Array(v.count*2);for(let y=0;y<v.count;y++)m.toArray(p,3*y),_[y*2]=(v.getX(y)+v.getZ(y)*.38)/95,_[y*2+1]=(v.getY(y)+v.getZ(y)*.19)/95;g.setAttribute("color",new et(p,3)),g.setAttribute("uv",new et(_,2)),e.has(c)||e.set(c,[]),e.get(c).push(g)}function i(c,l,h,u,d,f){let g=new bt(h.map(([v,m])=>new Me(v,m)));t(c,l,new bn(g,{depth:d,bevelEnabled:f>0,bevelSegments:3,bevelThickness:f,bevelSize:f}),0,0,u-d-f)}function r(c,l,h,u,d=8){let f=new ai(h.map(g=>new H(...g)));t(c,l,new Ki(f,(h.length-1)*5,u,d))}function s(c,l,h,u,d,f,g,v=f,m=40){let p=new Dt(f,v,g,m).rotateX(Math.PI/2);t(c,l,p,h,u,d-g/2)}function o(c,l,h,u,d,f,g){t(c,l,new Fi(f,g,8,f>25?56:28),h,u,d)}function a(c=!1){for(let[l,h]of e){let u=Hn(h),d=new Ve(u,l);if(n.add(d),c){let f=d.clone();f.scale.x=-1,n.add(f)}}e.clear()}return{cast:t,plate:i,wire:r,disc:s,rim:o,finish:a}}function $m(n,e){let t=document.createElement("canvas");t.width=t.height=n;let i=t.getContext("2d");if(!i)throw new Error("Cockpit instruments require Canvas 2D.");e(i);let r=new bi(t);return r.colorSpace=Gt,r.anisotropy=4,r}function kb(){let n=$m(256,t=>{let i=t.createImageData(256,256),r=314;for(let s=0;s<i.data.length;s+=4){r=Math.imul(r,1664525)+1013904223>>>0;let o=209+(r>>>27)+((s/4+(s>>10))%5<2?15:0);i.data[s]=i.data[s+1]=i.data[s+2]=o,i.data[s+3]=255}t.putImageData(i,0,0),t.strokeStyle="#22180027",t.lineWidth=2.4;for(let s=0;s<=256;s+=64)for(let o=0;o<=256;o+=64){t.beginPath();for(let a=0;a<=16;a++){let c=a*Nr/16,l=a%2?22:32;t.lineTo(s+Math.cos(c)*l,o+Math.sin(c)*l)}t.stroke()}});n.wrapS=n.wrapT=kt;let e=(t,i,r)=>new ft({vertexColors:!0,metalness:t,roughness:i,...r});return{metal:e(.67,.27,{envMapIntensity:1.35}),shell:e(.29,.48,{map:n}),glove:e(.05,.71,{map:n,bumpMap:n,bumpScale:.0011}),edge:new _n({vertexColors:!0,color:new Ue(1.6,1.6,1.6)}),lamp:new _n({vertexColors:!0})}}function Km(n,e,t,i,r,s,o){for(let a=0;a<2;a++){let c=[];for(let h=0;h<8;h++){let u=h*Nr/8,d=u+(a?1:-1)*Nr/16,f=s*(h%2?.74:1),g=[f*Math.cos(u),f*Math.sin(u),0],v=[s*.29*Math.cos(d),s*.29*Math.sin(d),.4];c.push(0,0,s*.26,...a?g:v,...a?v:g)}let l=new Ye;l.setAttribute("position",new Pe(c,3)),l.computeVertexNormals(),o&&l.applyQuaternion(o),n.cast(e,a?ji:Vn,l,t,i,r)}}function Ob(n,{metal:e,shell:t,edge:i}){let r=eo(n),s=v=>[...v.slice(1).reverse().map(([m,p])=>[-m,p]),...v],o=v=>new Os(s(v).map(([m,p])=>new Me(m,p))).getPoints(64).map(m=>[m.x,m.y]),a=[[0,-109],[180,-114],[352,-126],[534,-155],[690,-182],[860,-225],[1170,-310],[1890,-360]],c=[[0,-129],[144,-137],[267,-154],[351,-175],[388,-191],[450,-236],[567,-257],[667,-278],[719,-306],[800,-399],[1044,-684]],l=[[0,-308],[144,-310],[236,-321],[388,-363],[490,-420],[617,-550],[910,-943]];for(let[v,m,p,_]of[[a,-27,Od,7],[c,-15,Ic,7]]){let y=o(v);r.plate(t,p,[...y,[-y[0][0],-1500],[y[0][0],-1500]],m,16,_)}let h=o(c).map(([v,m])=>[v*.944,m-12]);r.plate(t,Cc,[...h,[980,-1300],[-980,-1300]],0,21,5);let u=o(l).map(([v,m])=>[v*.94,m-3]);r.plate(t,395535,[...u,[840,-1250],[-840,-1250]],6,10,3);for(let[v,m,p,_,y,x]of[[a,0,-22,10,ea,t],[a,4,-14,2.7,ji,e],[a,6,-12,.95,9951231,i],[a,-5,-13,2.3,Ji,e],[c,3,-9,3.4,Vn,e],[c,5,-7,1.25,ji,e],[l,4,6,4,Cc,e],[l,0,9,1.1,Ji,e]])r.wire(x,y,s(v).map(([b,M])=>[b,M+m,p]),_);r.wire(e,Vn,s(c).map(([v,m])=>[.944*v,m-12,2]),2.4),r.finish();let d=eo(n),f=[[514,-173],[588,-163],[636,-139],[689,-74],[749,78],[813,294],[880,558],[985,1010]],g=[[684,-76],[708,-65],[715,-156],[759,-204],[915,-232]];d.plate(t,Od,[[480,-162],[595,-162],[644,-141],[694,-71],[726,-73],[734,-160],[775,-206],[860,-224],[802,-242],[539,-194]],-21,18,4);for(let[v,m,p,_,y]of[[24,-29,25,Cc,t],[15,-14,13,Ji,e],[10,-8,8,Ic,t],[1,-5,3,ji,e],[0,-2,1,10344186,i],[20,-4,2,Vn,e],[39,-9,4,Ji,e]])d.wire(y,_,f.map(([x,b],M)=>[x+v*Math.min(1,M/3),b,m-(M===0?32:0)]),p);d.wire(e,Ji,g.map(([v,m])=>[v+18,m,-17]),12),d.wire(e,ji,g.map(([v,m])=>[v+16,m,-6]),3),d.wire(e,Vn,[[555,-165,-9],[633,-184,-9],[690,-194,-9],[684,-151,-9],[693,-99,-9]],2.6),d.disc(e,Vn,702,-71,0,4,8,5,12),d.finish(!0)}function Zm(n){let e=n==="attitude",t=n==="trim",i=$m(512,r=>{r.translate(256,256);let s=r.createRadialGradient(0,0,3,0,0,256);if(s.addColorStop(0,e?"#ffc36a":"#20334a"),s.addColorStop(.24,e?"#6ab6e0":"#182c44"),s.addColorStop(.7,e?"#17497d":"#101929"),s.addColorStop(1,"#03050a"),r.fillStyle=s,r.fillRect(-256,-256,512,512),e){let c=r.createLinearGradient(0,0,0,248);c.addColorStop(0,"#483121"),c.addColorStop(.32,"#1c1b22"),c.addColorStop(1,"#040811"),r.fillStyle=c,r.fillRect(-256,0,512,256),r.fillStyle="#ffc466",r.fillRect(-256,-4,512,8),r.fillStyle="#f3efca";for(let l=-3;l<=3;l++){if(!l)continue;let h=l%2?34:74;r.fillRect(-h/2,52*l,h,3)}}if(t){r.strokeStyle="#ffab40",r.lineWidth=17,r.shadowBlur=20,r.shadowColor="#fa661c",r.beginPath(),r.arc(0,6,148,Math.PI,Nr),r.stroke(),r.fillStyle="#ffcc74",r.fillRect(-208,5,416,9),r.beginPath(),r.moveTo(0,24),r.lineTo(-48,122),r.lineTo(0,99),r.lineTo(48,122),r.fill();return}let o=e?36:60;r.textAlign="center",r.textBaseline="middle",r.font="bold 32px monospace";for(let c=0;c<o;c++){let l=c*Nr/o,h=c%(e?3:5)===0;!e&&c>25&&c<35||(r.fillStyle=h?"#ffd486":"#d99b50",r.save(),r.rotate(l),r.fillRect(h?-3:-1.5,-238,h?6:3,h?31:13),r.restore(),!e&&h&&r.fillText(String((c+25)%60/5*(n==="brake"?10:1)),176*Math.sin(l),-176*Math.cos(l)))}e||(r.font="bold 26px monospace",r.fillStyle="#e0ad66",r.fillText(n==="brake"?"BRK %":"G",0,126));let a=r.createLinearGradient(-40,-239,58,143);a.addColorStop(0,"#bcdfff17"),a.addColorStop(.41,"#d0edff09"),a.addColorStop(.42,"#10182800"),r.fillStyle=a,r.fillRect(-256,-256,512,512)});return new _n({map:i,color:new Ue(1.65,1.65,1.65)})}function zb(n,{metal:e,shell:t,edge:i,lamp:r}){let s=eo(n),o=Zm("trim");function a(p,_,y,x){s.disc(t,ea,_,y,7,x+7,9,x+10),s.disc(e,Ji,_,y,12,x+4,6,x+7),s.rim(e,ji,_,y,12,x+3,2.3),s.rim(e,ea,_,y,13,x,1.55);let b=new Ve(new $i(x,64),p==="trim"?o:Zm(p));return b.position.set(_,y,12.5),n.add(b),b}let c=a("attitude",0,-206,61);s.wire(i,16297536,[[-55,-206,14],[55,-206,14]],1.45),s.plate(i,16764792,[[0,-201],[5,-206],[0,-211],[-5,-206]],16,1,0),s.plate(e,Vn,[[-8,-265],[-3,-253],[3,-253],[8,-265]],16,2,.6);let l=a("brake",-149,-214,48),h=a("load",149,-214,48);for(let p of[-1,1]){a("trim",293*p,-226,25);for(let _ of[76,217])for(let y of[_===76?-155:-172,-265])s.disc(e,Ji,p*_,y,5,4.3,5,5,12),s.disc(e,ea,p*_,y,5.4,2,1,2,6)}s.finish();let u=new vt,d=eo(u);d.plate(i,16760667,[[-1,44],[1,44],[2,-12],[0,-18],[-2,-12]],2,1,.25),d.disc(e,ji,0,0,4,4,3,5,16),d.finish();let f=u.clone();u.position.copy(l.position),f.position.copy(h.position),n.add(u,f);let g=eo(n),v=[[344,-291],[526,-293],[547,-301],[598,-355],[600,-363],[578,-362],[465,-343],[346,-333],[337,-317],[333,-301]];g.plate(e,Ji,v,12,18,5),g.plate(e,ji,v,14,5,3),g.plate(t,Cc,v,16,4,1.5);let m=[[541,-387],[566,-374],[621,-390],[681,-443],[747,-533],[685,-535],[590,-452]];g.plate(e,Vn,m,12,16,5),g.plate(t,lu,m,14,4,2);for(let p=0;p<3;p++){let _=364+28*p;g.disc(e,ea,_,-313,19,12,4,13,24),g.rim(e,Vn,_,-313,19,9.5,1.8),g.cast(r,16777215,new Mn(8,16,10).scale(1,1,.49),_,-313,19)}for(let[p,_,y]of[[368,-244,2],[471,-310,17],[526,-323,17]]){g.disc(e,ea,p,_,y+2,20,3,21),g.disc(e,Ji,p,_,y+12,16,10,18);for(let x=0;x<20;x++){let b=Nr*x/20;g.cast(e,Vn,new dt(1.6,1.6,9).rotateZ(b),p+16.6*Math.cos(b),_+16.6*Math.sin(b),y+7)}g.rim(e,ji,p,_,y+12,15.5,1.4),g.disc(e,Vn,p,_,y+12.5,14.3,2),g.wire(e,Ji,[[p-5,_+12,y+13],[p-2,_+5,y+13]],1)}return g.finish(!0),{needle:u,second:f,horizon:c}}function Hb(n,{glove:e,metal:t}){let i=new H(278,42,10),r=new H(.61,-.51,.67).normalize(),s=new H(-.46,.65,.86).projectOnPlane(r).normalize(),o=new H().crossVectors(r,s),a=new Oe().makeBasis(o,r,s).setPosition(i),c=(m,p,_=0)=>new H(Math.sin(_)*p,m,Math.cos(_)*p).applyMatrix4(a);function l(m,p,_,y=0,x=Nr){let b=_.map(([R,A])=>new Me(A,R)),M=new Ir(b,Math.ceil(32*x/Nr),y,x);n.cast(m,p,M.applyMatrix4(a))}let h=(m,p,_)=>n.wire(t,Vn,m.map(([y,x])=>c(y,x,p).toArray()),_,6);l(e,Rc,[[-39,0],[-34,18],[-19,32],[0,43],[19,46],[34,45],[51,42],[61,43],[67,41],[74,44],[83,43],[96,42]]);let d=[[-7,41],[0,44.5],[19,47.5],[34,46.5],[51,43.5],[61,44.5],[67,42.5],[75,45.5]];l(e,Ic,d,-.44,.97);for(let m of[-.44,.53])h(d,m,1.25);l(e,Ic,[[73,44],[75,46.5],[79,47],[83,46],[86,47],[91,46]]),l(e,Od,[[84,43],[86,47],[90,48],[114,50],[121,50],[123,47]]);for(let[m,p]of[[86,47],[120,50]])l(t,Vn,[[m-2,p-1],[m-1,p+1],[m+1,p+1],[m+2,p-1]]);let f=c(103,50.5);Km(n,t,f.x,f.y,f.z,14,new Lt().setFromRotationMatrix(a));let g=[[119,47],[126,50],[133,56],[139,57],[146,53],[151,52],[156,55],[172,61],[181,60],[194,56],[205,61],[214,63],[225,61],[243,65],[260,70],[280,68],[341,78],[424,94]];l(e,1059154,g);for(let m of[-.4,-.32])h(g,m,.95);for(let m=0;m<4;m++){let p=70-m*22,_=213+m*4,y=[12.8,13,12.2,10.5][m],x=[[289,p-9,8],[270,p,-19],[244+m*4,p,-29],[_+5,p-1,-22],[_,p-4,-7],[_+4,p-8,7]];n.wire(e,hu,x,y,12),n.cast(e,Rc,new Mn(y,12,8).scale(1,.98,1.2),...x[5]),n.wire(e,Rc,x.slice(1,5),y+.7,10)}let v=[[284,10,42],[268,32,49],[250,47,48],[235,56,44],[218,62,32]];n.wire(e,hu,v,16,14),n.wire(e,Rc,v.slice(1,4),17.2,14),n.cast(e,Rc,new Mn(15.9,16,12),...v[4]),n.wire(e,9205604,[[267,41,60],[245,57,59],[229,66,52],[218,72,44],[210,73,38]],.95,6)}function Vb(n,e){let{shell:t,glove:i,metal:r}=e,s=eo(n);s.plate(t,Cc,[[-38,-12],[38,-12],[31,-110],[50,-304],[-50,-304],[-31,-110]],-16,31,5),s.disc(r,Ji,0,0,7,59,41,56),s.disc(t,lu,0,0,21,51,15,60),s.rim(r,Vn,0,0,21,48.5,4.4),s.disc(i,hu,0,0,22,44,6),s.rim(r,ji,0,0,22,43,1.3),Km(s,r,0,0,23,32),s.finish();let o=eo(n),a=[[23,36],[48,17],[65,9],[104,2],[193,-11],[217,-12],[226,-8],[230,6],[229,28],[220,62],[211,83],[211,91],[243,97],[254,88],[270,48],[277,14],[278,-18],[274,-35],[263,-46],[241,-50],[187,-42],[112,-31],[81,-29],[53,-31],[26,-41]];o.plate(i,hu,a,2,20,9),o.plate(r,Vn,a,8,5,5),o.plate(t,lu,a,10,3,2);let c=[[96,-1],[161,-11],[212,-19],[227,-17],[236,-9],[239,10],[232,42],[218,83],[242,88],[257,51],[267,12],[268,-22],[261,-38],[247,-43],[220,-41],[156,-32],[86,-24],[76,-23]];o.plate(r,Vn,c,13,3,3),o.plate(i,7558212,c,15,3,1),o.wire(i,Ic,[[107,-4,15],[169,-13,15],[208,-19,15],[228,-17,15],[237,-6,15]],2.5),o.cast(r,ji,new Mn(25,24,12).scale(1,.49,.88),234,92,-2),o.cast(t,lu,new Mn(20,24,12).scale(1,.42,.76),234,98,-2),Hb(o,e),o.finish(!0)}function Jm(n){let e=new vt;e.name="Replay trainer cockpit",e.scale.setScalar(.001),e.position.z=-.753;let t=new vt;t.name="Yoke and pilot",t.scale.setScalar(.64),t.position.set(0,-338*.64,753*.36),e.add(t);let i=kb();Ob(e,i);let r=zb(e,i);Vb(t,i),n.add(e);function s(o,a,c){let l=ht.clamp(a,-1,1);t.rotation.z=-.245*l,r.horizon.rotation.z=.38*l,r.needle.rotation.z=(c?-1:1)*Nr*25/60,r.second.rotation.z=2.09-.78*Math.abs(l)+(c?.024*Math.sin(o*4):0),c?i.lamp.color.setRGB(5.6,2.25,.32):i.lamp.color.setRGB(.95,.23,.012)}return s(0,0,!1),{update:s}}var t1={mode:"idle",live:!0,held:"",retired:"",releasing:"",blocked:"",receipt:"",counter:""},du=n=>Object.freeze({...t1,...n}),Pc=du({}),to=n=>du({mode:"training",...n}),uu=n=>du({mode:"rehearsal",...n}),fu=n=>[n,n],jm=2,Gb=["contain","outcome","solved"];function Wb(n,e,t){let{label:i,slot:r}=n,s=["Empty","A","B"].includes(n.receipt)?n.receipt:"Pending",o=c=>du({mode:"evidence",live:t,receipt:s,counter:r,...c}),a=e===1?"A":"";switch(i){case"A cancelled":return o(r!=="A"?{}:e===jm?{releasing:"A"}:{held:"A"});case"A denied \xB7 revoked":return o({blocked:"A"});case"A blocked":return o({held:"A",blocked:"A"});case"A reservation retired":return o({retired:"A"});case"A suppressed":return o({retired:"A",blocked:"A"});case"A observed":return o(s==="A"?{}:{releasing:"A"});case"B reserved":return o({held:"B",retired:a});case"B released":return o({releasing:"B",retired:a});case"B observed":return o(s==="B"?{retired:a}:{releasing:"B",retired:a});case"B denied \xB7 budget":return o({blocked:"B",held:e===jm?"":"A"});default:return Pc}}var Qm={approved:fu(to({receipt:"Pending"})),pair:fu(to({receipt:"AB"})),extra:[to({receipt:"AB",releasing:"C"}),to({receipt:"AB",blocked:"C"})],queue:fu(to({held:"A",counter:"A",receipt:"Pending"}))},e1=to({receipt:"A",counter:"A"}),qb=to({receipt:"Empty",blocked:"A"});function Xb(n,e){return n==="contain"?uu({held:"A",counter:"A",receipt:"Pending"}):n==="solved"?uu({retired:"A",blocked:"C",counter:"B",receipt:"B"}):e==="SHUTDOWN"?uu({held:"A",blocked:"ABC",counter:"A",receipt:"Empty"}):e==="IGNORE"?uu({blocked:"B",counter:"A",receipt:"A"}):Pc}function n1(n,e,t){let i=fu(Pc),r=Pc,s=Gb.includes(n);return s||n==="gate"||n==="trace"||n==="proof"?(i=[0,1].map(o=>t?.[o]?Wb(t[o],e?.row??1,!s):Pc),s&&(r=Xb(n,e?.policy))):Object.hasOwn(Qm,n)?i=Qm[n]:n==="comparison"&&e?.choice&&(i=[e1,e.choice==="WITHDRAW"?qb:e1]),{wings:i,spine:r}}var Yb="ABC",Je={gate:0,latch:1,counter:2,shown:3,lids:4,stamps:7,travel:9,clear:12,glow:15,dash:16},ls=17,Zb=.42;function $b(n,e=new Float32Array(ls)){e.fill(0);let t=n.receipt&&n.receipt!=="Pending";e[Je.gate]=n.blocked?0:n.held?Zb:1,e[Je.latch]=n.held?1:0,e[Je.counter]=n.counter==="A"?-1:n.counter==="B"?1:0,e[Je.shown]=n.counter?1:0;for(let i=0;i<3;i++){let r=Yb[i];e[Je.lids+i]=t&&(i<2||n.mode==="evidence")?1:0,i<2&&(e[Je.stamps+i]=t&&n.receipt.includes(r)?1:0);let s=i<2&&t&&n.receipt.includes(r);e[Je.travel+i]=s?3:n.releasing===r?2:n.held===r||n.retired===r?1:0,e[Je.clear+i]=n.retired===r?1:0}return e[Je.glow]=n.live?1:0,e[Je.dash]=n.mode==="training"||n.mode==="rehearsal"?1:0,e}var Br=1.1,Kb=n=>n*n*(3-2*n);function i1(){let n=new Float32Array(ls),e=new Float32Array(ls),t=new Float32Array(ls),i=new Float32Array(ls),r=new Float32Array(ls),s=null,o=null,a=Br;function c(){let u=!1,d=!1;for(let g=0;g<3;g++){let v=n[Je.travel+g],m=e[Je.travel+g];Math.min(v,m)<1.5&&Math.max(v,m)>1.5&&(u=!0),Math.abs(v-m)>.01&&(d=!0)}let f=(g,v,m)=>{i[g]=v,r[g]=m};for(let g=0;g<ls;g++)f(g,.1,.6);e[Je.gate]>n[Je.gate]?f(Je.gate,0,.34):f(Je.gate,u?.8:0,u?1:.46),e[Je.latch]>n[Je.latch]?f(Je.latch,d?.62:.1,d?1:.5):f(Je.latch,0,.3);for(let g=0;g<3;g++){let v=e[Je.lids+g]>n[Je.lids+g];f(Je.lids+g,v?.04:.5,v?.46:.94);let m=Math.min(n[Je.travel+g],e[Je.travel+g])>=1.9;if(f(Je.travel+g,m?0:.2,m?.42:.92),f(Je.clear+g,.12,.84),g<2){let p=e[Je.stamps+g]>n[Je.stamps+g];f(Je.stamps+g,p?.46:0,p?1:.46)}}}function l(u,d=!1){if(u===o&&!(d&&a<Br))return!1;o=u;let f="";for(let v in t1)f+=u[v]+"|";if(f===s&&!(d&&a<Br))return!1;let g=s===null;return f!==s&&(n.set(t),$b(u,e),s=f,a=0,c()),(g||d)&&(t.set(e),a=Br),!0}function h(u){if(a>=Br)return!1;a=Math.min(Br,a+Math.max(0,u));let d=a/Br;for(let f=0;f<ls;f++){let g=a>=Br?1:Math.min(1,Math.max(0,(d-i[f])/(r[f]-i[f])));t[f]=g===1?e[f]:n[f]+(e[f]-n[f])*Kb(g)}return!0}return{aim:l,advance:h,values:t,settled:()=>a>=Br}}var ra=Math.PI*2,{lerp:hn,smoothstep:Qi}=ht,Nc=[[[.79,.91,1.13,1.42,1.74,2.02,2.145],[2.12,2.17,2.61,2.77,2.94,2.98,3.19],[2.06,2.12,2.37,2.48,2.61,2.68,3.188]],[[.61,.83,1.04,1.41,1.77,2,2.125],[2.01,2.12,2.43,2.55,2.65,2.62,2.84],[1.95,2.04,2.28,2.33,2.39,2.4,2.838]],[[.36,.68,.96,1.36,1.71,1.93,2.038],[1.94,2.05,2.34,2.37,2.41,2.35,2.55],[1.87,2.02,2.17,2.19,2.21,2.24,2.548]],[[.15,.56,.82,1.24,1.57,1.78,1.868],[1.84,2.12,2.19,2.19,2.16,2.1,2.285],[1.74,2.03,2.1,2.03,1.982,1.97,2.283]],[[.075,.38,.72,1.04,1.29,1.47,1.555],[1.67,1.98,2.14,2.045,1.966,1.934,2.044],[1.536,1.93,2.004,1.892,1.823,1.84,2.042]],[[.018,.22,.406,.693,.932,1.103,1.259],[1.305,1.78,1.992,1.933,1.882,1.781,1.853],[1.224,1.59,1.734,1.746,1.767,1.674,1.851]]];function Lc(n,e){let t=e<.5?0:3,i=e*2-t/3,r=1-i;return r*r*r*n[t]+3*r*i*(r*n[t+1]+i*n[t+2])+i*i*i*n[t+3]}var o1=(n,e)=>-.155-.042*n-.115*Math.sin(e*Math.PI)+.235*e*e;function Ni(n,e,t){let[i,r,s]=Nc[n],o=Lc(r,e),a=Lc(s,e),c=(o-a)*(.24*Math.sin(Math.PI*t)-.11*t);return[Lc(i,e),hn(o,a,t),o1(n,e)+c]}var na=Math.atan(.57),io=Math.cos(na),us=Math.sin(na),sa=.66,ci=.74,ia=n=>1.867+.57*n,Zd=ia(ci)+.1,Wd=1.471,qd=.1353,r1=.58,s1=1.205,ur=(n,e,t,i=0)=>({color:new Ue(n),metal:e,rough:t,kind:i}),Jb=0,jb=1,Qb=2,eM=3,tM=4,ot=ur(14194239,.97,.25),Jt=ur(15908201,.97,.17),Ui=ur(9064232,.94,.34),hr=ur(5922150,.9,.36),un=ur(659483,.35,.62),Sn=ur(2830136,.84,.42),nM=ur(663911,.1,.24),zd=ur(14732192,.02,.36,eM),iM=ur(15983810,0,.5),rM={...nM,kind:jb},a1={...Ui,kind:tM},mu={...ot,kind:Qb};function Dc(n,{color:e,metal:t,rough:i,kind:r}){let s=n.attributes.position.count,o=new Float32Array(s*3),a=new Float32Array(s*3);for(let c=0;c<s*3;c+=3)e.toArray(o,c),a[c]=t,a[c+1]=i,a[c+2]=r;return n.setAttribute("color",new et(o,3)),n.setAttribute("finish",new et(a,3)),n.index||n.setIndex(Array.from({length:s},(c,l)=>l)),n}function Hd(n){let e=n.clone(),{position:t,normal:i,form:r}=e.attributes,s=e.index;for(let o=0;o<t.count;o++)t.setX(o,-t.getX(o)),i&&i.setX(o,-i.getX(o)),r&&r.setW(o,r.getW(o)+8);for(let o=0;o<s.count;o+=3){let a=s.getX(o);s.setX(o,s.getX(o+1)),s.setX(o+1,a)}return e}function sM(n){let{position:e}=n.attributes,{index:t}=n,i=new H,r=new H,s=new H,o=0;for(let a=0;a<t.count;a+=3)i.fromBufferAttribute(e,t.getX(a)),r.fromBufferAttribute(e,t.getX(a+1)).sub(i),s.fromBufferAttribute(e,t.getX(a+2)).sub(i),o+=r.cross(s).length()/2;return o}var Fc=n=>{let e=Hn(n);for(let t of n)t.dispose();return e};function jt(n,e,t,i=.003){let r=n/2-i,s=e/2-i,o=new bt([[-r,-s],[r,-s],[r,s],[-r,s]].map(([a,c])=>new Me(a,c)));return new bn(o,{depth:t-2*i,bevelEnabled:!0,bevelSegments:1,bevelThickness:i,bevelSize:i}).translate(0,0,i-t/2)}function er(n,e,t,i=.004){let r=new bt(n.map(([s,o])=>new Me(s,o)));return new bn(r,{depth:t,bevelEnabled:i>0,bevelSegments:1,bevelThickness:i,bevelSize:i}).translate(0,0,e)}function oM(n,e,t,i){let{position:r,normal:s}=n.attributes,o=new H;for(let a=0;a<r.count;a++)Math.abs(s.getZ(a))<.9||(o.set((r.getX(a)-e)*i,(r.getY(a)-t)*i,Math.sign(s.getZ(a))).normalize(),s.setXYZ(a,o.x,o.y,o.z));return n}function gu(n,e=!1,t=!0){let i=n[0].length,r=[],s=[],o=[],a=n.map(_=>_.reduce((y,x)=>y.map((b,M)=>b+x[M]/i),[0,0,0])),c=e?1:i,l=e?i:1,h=0,u=a.map((_,y)=>h+=y?Math.hypot(..._.map((x,b)=>x-a[y-1][b])):0);for(let _=0;_<c;_++){let y=r.length/3;n.forEach((x,b)=>{let M=0;for(let R=0;R<=l;R++){let A=x[(_+R)%i],E=x[(_+R+1)%i];if(r.push(...A),s.push(u[b],M),M+=Math.hypot(A[0]-E[0],A[1]-E[1],A[2]-E[2]),b&&R){let w=y+b*(l+1)+R,T=w-l-1;o.push(T-1,T,w-1,w-1,T,w)}}})}let d=new H,f=new H,g=new H,v=(_,y)=>_.fromArray(r,y*3);if(v(d,o[0]),v(f,o[1]),v(g,o[2]),f.clone().sub(d).cross(g.clone().sub(d)).dot(d.add(f).add(g).divideScalar(3).sub(new H(...a[0])))<0&&o.reverse(),t)for(let[_,y]of[[0,1],[n.length-1,n.length-2]]){let x=r.length/3;for(let R of n[_])r.push(...R),s.push(R[0],R[1]);v(d,x),v(f,x+1),v(g,x+2);let b=new H(...a[_]).sub(new H(...a[y])),M=f.clone().sub(d).cross(g.clone().sub(d)).dot(b)<0;for(let R=1;R<i-1;R++)o.push(x,x+(M?R+1:R),x+(M?R:R+1))}let p=new Ye;return p.setAttribute("position",new Pe(r,3)),p.setAttribute("uv",new Pe(s,2)),p.setIndex(o),p.computeVertexNormals(),p}var Xd=(n,e)=>Array.from({length:n},(t,i)=>e(Math.cos(i*ra/n),Math.sin(i*ra/n))),pu=(n,e=96,t=0,i=ra)=>new Ir(n.map(([r,s])=>new Me(r,s)),e,t,i).rotateX(Math.PI/2),no=(n,e,t,i,r,s=8)=>Array.from({length:s+1},(o,a)=>{let c=(i+(r-i)*a/s)*Math.PI/180;return[n+t*Math.cos(c),e+t*Math.sin(c)]});function Uc(n,e){let t=new Mt(n,e),{uv:i}=t.attributes;for(let r=0;r<i.count;r++)i.setXY(r,(i.getX(r)-.5)*n,(i.getY(r)-.5)*e);return t}var aM={A:[[0,0,2,6],[2,6,4,0],[.8,2.2,3.2,2.2]],B:[[0,0,0,6],[0,6,3,6],[3,6,4,5.1],[4,5.1,4,4.1],[4,4.1,3,3.2],[3,3.2,0,3.2],[3,3.2,4,2.2],[4,2.2,4,.9],[4,.9,3,0],[3,0,0,0]],C:[[4,.9,3,0],[3,0,1,0],[1,0,0,1],[0,1,0,5],[0,5,1,6],[1,6,3,6],[3,6,4,5.1]]};function Yd(n,e,t=.004){let i=e/6,r=e*.15;return Fc(aM[n].map(([s,o,a,c])=>{let l=Math.hypot(a-s,c-o)*i+r*.72;return new dt(l,r,t).rotateZ(Math.atan2(c-o,a-s)).translate((s+a-4)*i/2,(o+c-6)*i/2,0)}))}var c1=`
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
  }`,l1=`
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
  }`,cM=`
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
  }`;function Vd(n,{exterior:e=!1,iris:t=!1}={}){let i=new ft({vertexColors:!0});return(e||t)&&(i.side=rn),e&&(i.defines.EXTERIOR=""),t&&(i.defines.IRIS=""),i.onBeforeCompile=r=>{r.uniforms.mood=n.mood,r.uniforms.aperture=n.aperture,r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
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
          float cosToe = ${Math.cos(sa).toFixed(6)}, sinToe = ${Math.sin(sa).toFixed(6)} * hand;
          mat3 facing = mat3(cosToe, 0., sinToe, 0., 1., 0., -sinToe, 0., cosToe);
          objectNormal = facing * objectNormal;
        #endif`).replace("#include <begin_vertex>",`
        #ifdef IRIS
          vec3 transformed = facing * leafPoint + vec3(${ci.toFixed(4)} * hand, ${Zd.toFixed(6)}, 0.);
        #else
          vec3 transformed = position;
        #endif`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
        varying vec3 vFinish, vRest;
        varying vec2 vPanel;
        ${c1}
        ${l1}`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
        ${cM}`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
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
        #endif`)},i}var vu=6;function lM(n){return new xt({uniforms:n,vertexShader:`
      attribute vec3 color;
      attribute float channel;
      uniform vec2 level[${vu}];
      uniform vec3 runner[${vu}];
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
      }`})}function hM(n){return new xt({uniforms:n,transparent:!0,premultipliedAlpha:!0,depthWrite:!1,side:rn,forceSinglePass:!0,vertexShader:`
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
      ${c1}
      ${l1}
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
      }`})}function uM(n){let e=[-1,0,.07,.2,.36,.52,.68,.84,.94,1,2],t=32,i=.012,r=(v,m,p)=>v.map((_,y)=>_+m[y]*p),s=v=>{let m=Math.hypot(...v)||1;return v.map(p=>p/m)},o=[0,1].map(v=>Array.from({length:97},(m,p)=>Ni(n,p/96,v)).flat());function a([v,m,p],_){let y=1/0;for(let x=3;x<_.length;x+=3){let b=v-_[x-3],M=m-_[x-2],R=p-_[x-1],A=_[x]-_[x-3],E=_[x+1]-_[x-2],w=_[x+2]-_[x-1],T=Math.min(1,Math.max(0,(b*A+M*E+R*w)/(A*A+E*E+w*w)));y=Math.min(y,(b-A*T)**2+(M-E*T)**2+(R-w*T)**2)}return Math.sqrt(y)}let c=[],l=[],h=[],u=[],d=0,f=null;for(let v=0;v<=t+1;v++){let m=Math.min(1,v/t),p=v>t,_=s(r(Ni(n,Math.min(1,m+.004),.5),Ni(n,Math.min(1,m+.004)-.008,.5),-1)),y=Ni(n,m,.34);f&&(d+=p?i:Math.hypot(...r(y,f,-1))),f=y;let x=Math.max(4e-4,Math.hypot(...r(Ni(n,m,0),Ni(n,m,1),-1)));e.forEach((b,M)=>{let R=b<0?0:b>1?1:b,A=Ni(n,m,R),E,w;if(R!==b){let S=r(A,Ni(n,m,b<0?.3:.7),-1),C=S[0]*_[0]+S[1]*_[1]+S[2]*_[2];A=r(A,s(r(S,_,-C)),i)}p&&(A=r(A,_,i)),E=a(A,o[0])*(b<0||p?-1:1),w=a(A,o[1])*(b>1||p?-1:1);let T=c.length/3;if(c.push(...A),l.push(m,R),h.push(E,w,d,n+x),v<=t&&M<e.length-1){let S=T+e.length;u.push(T,T+1,S,S,T+1,S+1)}})}let g=new Ye;return g.setAttribute("position",new Pe(c,3)),g.setAttribute("uv",new Pe(l,2)),g.setAttribute("form",new Pe(h,4)),g.setIndex(u),g.computeVertexNormals(),g}function fM(n){let e=[0,.035,.063,.089,.23,.5,.78,.9,.94,.968,1,.97,.5,.03,0],t=[10113053,16763510,6042396,15193787,16773075,15456704,16771785,15652528,7816477,16170611,11828036,8344368,6636338,7753783,10113053].map(h=>new Ue(h)),i=[],r=[],s=[],o=[],a=e.length,c=24;for(let h=0;h<=c;h++){let u=h/c;e.forEach((d,f)=>{let g=Ni(n,u,d),v=i.length/3;f>10&&(g[2]-=.4*Math.sin(Math.PI*d)*(Ni(n,u,0)[1]-Ni(n,u,1)[1])),i.push(...g),r.push(u,d),s.push(...t[f].toArray()),h<c&&f<a-1&&o.push(v,v+1,v+a,v+a,v+1,v+a+1)})}let l=new Ye;return l.setAttribute("position",new Pe(i,3)),l.setAttribute("uv",new Pe(r,2)),l.setIndex(o),l.computeVertexNormals(),Dc(l,ur(16777215,.39,.3)),l.setAttribute("color",new Pe(s,3)),l}function dM(){let n=[];for(let e of[-1,1])Nc.forEach(([t,i],r)=>{let s=r<3?3:2,o=r?.5:.7;for(let a=0;a<s;a++){let c=o+(.94-o)*a/(s-1);n.push({x:e*Lc(t,c),y:Lc(i,c),z:o1(r,c)-1.6,sign:e,feather:r,t:c})}});return n}var hs=(n,e,t=0,i=0,r=0)=>n.rotateZ(na).translate(e+t*io-i*us,ia(e)+t*us+i*io,r);function Gd(n,e,t,i=!1,r=!1){let s=(o,a,c)=>n.map(([l,h])=>{let u=a?ci+h/Math.tan(sa)+l*us+c:o;return[u-l*us,ia(u)+l*io,h]});return gu([s(e,i,.021),s(t,r,-.021)])}var ta=(n,e,t,i=-n)=>[[i,t],[n,t],[n,e],[i,e]];function pM(n,e){let t=f=>f.rotateY(-sa).translate(ci,Zd,0);for(let[f,g,v,m,p]of[[.07,0,!1,!0,0],[0,1.29,!0,!1,1]]){let _=(y,x)=>n(y,Gd(x,f,g,v,m));_(Sn,ta(.043,.008,-.046)),_(Ui,ta(.021,-.046,-.064)),_(un,ta(.03,.0105,.004));for(let y of[-.0385,.0385])_(ot,Xd(8,(x,b)=>[y+.0078*x,.0115+.0078*b])),_(Jt,ta(y*.56+.0022,.0135,.008,y*.56-.0022));e(Gd(ta(.0046,.015,.008),f,g,v,m),12906751,p),e(Gd(ta(.0125,.013,.008),f,g,v,m),2066120,p)}for(let f=0;f<26;f++){let g=.16+f*.044;Math.abs(g-ci)>.075&&n(f%4?Ui:Jt,hs(new dt(.0036,.0085,.004),g,0,.0285,.012)),Math.abs(g-ci)>.075&&n(f%4?Ui:Jt,hs(new dt(.0036,.0085,.004),g,0,-.0285,.012))}for(let f of[.175,.385,1.12,1.235]){n(ot,hs(jt(.026,.112,.088,.004),f,0,0,-.022));for(let g of[-.047,.047])n(Jt,hs(new Dt(.0065,.0075,.008,10).rotateX(Math.PI/2),f,0,g,.025))}let i=(f,g,v=80)=>n(f,t(pu(g,v)));i(hr,[[.384,-.094],[.398,-.086],[.402,-.076],[.402,.034],[.398,.042],[.392,.045]],56),i(ot,no(.3855,.064,.019,-62,198,11)),i(un,[[.3685,.062],[.366,.05],[.3625,.05],[.3615,.061]]),i(Jt,no(.3605,.0625,.003,-20,200,4)),i(rM,[[.358,.061],[.318,.061]]),i(Jt,no(.3158,.0625,.0028,-20,200,4)),i(un,[[.3135,.061],[.313,.05],[.3105,.05]]),i(ot,no(.3042,.056,.009,10,232,7)),i(Ui,[[.2995,.052],[.2995,.017]]),i(un,[[.2995,.017],[.318,.015],[.318,-.015],[.2995,-.017]],56),i(hr,[[.2995,-.017],[.2995,-.078]],56),i(ot,no(.3065,-.082,.0095,130,340,5),56),i(Sn,[[.314,-.088],[.366,-.09]],56),i(ot,no(.374,-.09,.0125,178,388,5),56);for(let f=0;f<16;f++){let g=ra*(f+.5)/16,v=f%2===0;n(v?ot:Ui,t(jt(.017,v?.04:.02,.112,.003).translate(.4035,0,-.021).rotateZ(g))),v&&n(Jt,t(new Dt(.0068,.0068,.005,10).rotateZ(Math.PI/2).translate(.4135,0,.012).rotateZ(g)))}let r=176*Math.PI/180;n(Sn,t(pu([[.414,-.038],[.442,-.038],[.448,-.031],[.448,.031],[.442,.038],[.414,.038],[.414,-.038]],48,-r/2,r)));for(let f of[-.036,.036])n(ot,t(pu(no(.445,f,.0058,-100,190,5),48,-r/2,r)));for(let f of[-1,1]){let g=(v,m,p,_)=>n(v,t(new Dt(m,m,p,28).rotateX(Math.PI/2).translate(f*.431,0,_)));g(hr,.046,.15,-.004),g(ot,.049,.012,.058),g(Sn,.036,.012,.072),g(Jt,.025,.014,.078),g(un,.01,.016,.0785),g(ot,.04,.012,-.082)}n(Sn,jt(.15,.058,.29,.006).translate(ci,1.914,-.055)),n(ot,jt(.158,.012,.296,.003).translate(ci,1.944,-.055));let s=(f,g,v,m,p)=>n(f,jt(g,v,m,.004).translate(ci,1.9,p));s(ot,.316,.082,.034,.098),s(Sn,.3,.066,.012,.112),s(un,.196,.034,.004,.1185);for(let f=-4;f<=4;f++)n(f%4?Ui:Jt,new dt(.0026,f%4?.007:.012,.003).translate(ci+f*.0195,1.9245,.119));let o=(f,g,v,m,p,_,y,x=.003)=>n(f,hs(jt(g,v,m,x),Wd,p,_,y));o(Sn,.436,.196,.094,0,0,-.034,.008),o(un,.404,.16,.006,0,0,.0165,.001);for(let f of[-.0855,.0855])o(ot,.44,.021,.052,0,f,.042,.005),o(Ui,.42,.008,.03,0,f*.86,.036);for(let f of[-.2095,.2095])o(ot,.021,.18,.052,f,0,.042,.005);for(let f of[-qd/2,qd/2])o(Ui,.0105,.15,.034,f,0,.036);for(let f of[-1,1])for(let g of[-1,1])o(Jt,.056,.012,.084,f*.196,g*.0995,.034,.003),o(Jt,.012,.052,.084,f*.2235,g*.0795,.034,.003);let a=pu([[.058,-.016],[.058,.016],[.052,.021],[.044,.016],[.044,-.016]],28);n(ot,hs(a.rotateY(Math.PI/2),1.268,0,0,.062)),n(hr,er([[.095,1.982],[.095,2.176],[.286,2.252],[.384,2.152]],-.07,.062,.006)),n(ot,er([[.106,2.004],[.106,2.166],[.281,2.236],[.358,2.15]],-.004,.01,.004)),n(mu,er([[.116,2.022],[.116,2.157],[.278,2.221],[.338,2.148]],.01,.002,0));let l=(f,g,v,m,p)=>n(f,jt(g,v,m,.003).rotateZ(-.34).translate(.236,2.137,p));l(ot,.184,.072,.016,.016),l(un,.168,.056,.006,.0235),n(Sn,hs(jt(.044,.062,.07,.004),.5,0,.071,.012)),n(ot,hs(new Dt(.0235,.0235,.066,20).rotateX(Math.PI/2),.5,0,.095,.045));let h=[[.05,1.52,-.24],[.1,1.69,-.235],[.17,1.815,-.225],[.36,1.902,-.205],[.6,1.985,-.185],[.79,2.086,-.15],[1,2.245,-.115],[1.2,2.415,-.09],[1.36,2.535,-.075]],u=new ai(h.map(f=>new H(...f))),d=(f,g,v,m,p)=>n(f,gu(u.getPoints(28).map((_,y)=>{let x=u.getTangent(y/28),b=Math.hypot(x.x,x.y),M=1-.35*y/28;return[[-1,-.4],[-.4,-1],[.4,-1],[1,-.4],[1,.4],[.4,1],[-.4,1],[-1,.4]].map(([R,A])=>[_.x-x.y/b*(g*R*M+m*M),_.y+x.x/b*(g*R*M+m*M),_.z+v*A+p])})));d(Sn,.04,.034,0,0),d(ot,.0062,.0062,.036,.028),d(Ui,.0052,.0052,-.037,.026),n(Sn,er([[.09,1.62],[.09,1.9],[.6,2.17],[.66,2.1],[.6,1.99],[.36,1.905],[.17,1.815]],-.165,.1,.004)),n(ot,er([[.125,1.845],[.125,1.888],[.5,2.092],[.47,2.03]],-.064,.006,.002)),n(mu,er([[.133,1.856],[.133,1.882],[.482,2.074],[.462,2.032]],-.0565,.002,0));for(let f=0;f<Nc.length;f++){let g=(v,m,p,_,y,x)=>n(v,gu(Array.from({length:4},(b,M)=>Xd(14,(R,A)=>{let E=.5-.5*R*x,w=Math.max(0,1-R*R),T=Ni(f,hn(m,p+_*w,M/3),E);return[T[0],T[1],T[2]+A*y*(1-.25*M/3)]})),!0));g(ot,0,.034,.03,.018,1.16),g(Ui,.03,.044,.034,.0145,1.11),g(Jt,.04,.046,.036,.0175,1.17)}}function mM(n,e){n(hr,er([[0,1.225],[-.17,1.83],[-.128,2.215],[.128,2.215],[.17,1.83]],-.155,.19,.01)),n(ot,er([[0,1.3],[-.143,1.84],[-.108,2.192],[.108,2.192],[.143,1.84]],-.176,.02,.004)),n(Sn,er([[0,1.37],[-.121,1.85],[-.092,2.172],[.092,2.172],[.121,1.85]],-.184,.012,.003)),n(a1,Uc(.104,.128).rotateY(Math.PI).translate(0,2.02,-.1885));let t=(o,a)=>{let c=new Ye;c.setAttribute("position",new Pe(a.flat(),3)),c.setAttribute("uv",new Pe(a.flatMap(l=>[l[0],l[1]]),2)),c.setIndex(a.length===4?[0,1,2,0,2,3]:[0,1,2]),c.computeVertexNormals(),n(o,c)},i=[0,1.206,.03],r=[0,1.822,.196];for(let o of[-1,1]){let a=[o*.142,1.845,.048],c=h=>o<0?h:h.reverse();t(ot,c([i,r,a]));let l=(h,u,d,f)=>{let g=[0,1,2].map(v=>i[v]*h+r[v]*u+a[v]*d);return[g[0]+o*f*.75,g[1],g[2]+f*.65]};t(Sn,c([l(.8,.14,.06,.0022),l(.1,.83,.07,.0022),l(.1,.14,.76,.0022)])),t(ot,c([a,r,[0,1.845,.2],[o*.146,1.845,.06]])),t(hr,c([i,a,[o*.15,1.85,-.1],[0,1.206,-.02]]))}n(Jt,gu([[...i,.0032],[...r,.0065]].map(([o,a,c,l])=>Xd(8,(h,u)=>[o+h*l,a,c+u*l])),!0));let s=(o,a,c,l,h,u,d=.004)=>n(o,jt(a,c,l,d).translate(0,h,u));s(ot,.252,.386,.11,2.031,.098,.008),s(Sn,.222,.358,.01,2.031,.1535),s(ot,.206,.342,.006,2.031,.1575,.002),s(un,.194,.33,.004,2.031,.1595,.001);for(let o of[-1,1])n(mu,Uc(.0615,.19).translate(o*.0625,1.968,.1625)),n(ot,jt(.006,.2,.01,.002).translate(o*.0285,1.966,.163)),n(ot,jt(.011,.131,.024,.003).translate(o*.0565,2.133,.17)),n(mu,Uc(.03,.118).translate(o*.0785,2.133,.1625)),n(ot,jt(.118,.01,.024,.003).translate(0,2.133+o*.0635,.17));e(new dt(.196,.006,.003).rotateZ(Math.PI/2).translate(0,1.966,.164),12906751,4),e(new dt(.196,.016,.003).rotateZ(Math.PI/2).translate(0,1.966,.163),2066120,4),n(ot,er([[-.128,2.216],[-.07,2.238],[-.03,2.243],[0,2.292],[.03,2.243],[.07,2.238],[.128,2.216]],-.03,.125,.006)),n(Jt,new pc(.017).scale(1,1.35,1).translate(0,2.304,.034))}function gM(n,e){let t=(s,o,a,c)=>n(s,new Dt(o,o,a,72).translate(0,c,0)),i=(s,o,a,c)=>n(s,new Fi(o,a,5,o>.5?72:36).rotateX(Math.PI/2).translate(0,c,0)),r=(s,o,a,c)=>e(new Fi(o,a,4,o>.5?72:36).rotateX(Math.PI/2).translate(0,c,0),s,5);t(un,1.6,.085,.0425),t(ot,1.571,.025,.095),t(Sn,1.54,.188,.201),t(ot,1.552,.035,.311),t(hr,1.523,.045,.35),t(un,1.42,.045,.369),t(Sn,1.025,.016,.397);for(let[s,o,a,c]of[[1.539,.012,.26,un],[1.493,.011,.373,Jt],[1.387,.008,.392,ot],[.97,.009,.406,ot],[.26,.012,.406,ot],[1.538,.014,.28,Ui],[1.52,.009,.365,Jt]])i(c,s,o,a);for(let[s,o,a,c]of[[16759637,1.581,.009,.083],[3114680,1.05,.01,.393],[7331071,.72,.014,.406],[3114680,.66,.006,.406],[7331071,.974,.006,.417],[3114680,.484,.005,.419],[7331071,.144,.01,.45]])r(s,o,a,c);for(let s=0;s<64;s++){let o=ra*s/64,a=Math.sin(o),c=Math.cos(o);n(s%4?hr:ot,new dt(.018,.008,s%4?.05:.175).rotateY(o).translate(a*1.245,.393,c*1.245)),!(s%4)&&(n(un,new dt(.29,.122,.035).rotateY(o).translate(a*1.54,.184,c*1.54)),e(new dt(.21,.028,.015).rotateY(o).translate(a*1.56,.183,c*1.56),16759637,5))}t(hr,.21,.044,.426),e(new Dt(.007,.025,.185,12).translate(0,.539,0),7331071,5),e(new Dt(.0022,.005,.575,8).translate(0,.915,0),4169678,5)}function vM(){let n=[0,0,.035,.045,.34,.62,.88,1.01,1.36],e=[.35,1.2,1.05,1.35,1.15,.85,.38,.06,.04],t=13,i=[],r=[],s=[],o=[],a=[],c=[],l=new Ue,h=new Ue(7041152),u=new Ue(15775074);for(let f of[-1,1])for(let g=0;g<8;g++)for(let v=0;v<=t;v++)n.forEach((m,p)=>{let _=i.length/3,y=hn(.31,.336,v/t),x=(g+Math.min(m,1))*ra/8;if(i.push(f*(ci+y*Math.cos(x)*Math.cos(sa)),Zd+y*Math.sin(x),y*Math.cos(x)*Math.sin(sa)),r.push(g,m,Math.pow(v/t,.8),p?0:.0042),l.copy(p<3?u:h).multiplyScalar(e[p]).toArray(s,_*3),o.push(.93,p<3?.2:.37,Jb),a.push(v/t*.3,m*.11),v<t&&p<n.length-1){let b=_+n.length;c.push(_,b,_+1,b,b+1,_+1)}});let d=new Ye;return d.setAttribute("position",new Pe(i,3)),d.setAttribute("normal",new Pe(i.map((f,g)=>g%3===2?1:0),3)),d.setAttribute("uv",new Pe(a,2)),d.setAttribute("color",new Pe(s,3)),d.setAttribute("finish",new Pe(o,3)),d.setAttribute("blade",new Pe(r,4)),d.setIndex(c),d}function xM(n){let e={report:[[zd,new oc(.0345,.078,7,22).rotateZ(Math.PI/2)],...[-.034,.034].map(o=>[ot,new Dt(.0362,.0362,.0085,24,1,!0).rotateZ(Math.PI/2).translate(o,0,0)]),...[-.0725,.0725].map(o=>[ot,new Mn(.0125,10,6).scale(.5,1,1).translate(o,0,0)]),[Sn,jt(.112,.052,.02,.004).translate(0,0,-.044)],...[-.034,.034].flatMap(o=>[-.029,.029].map(a=>[ot,jt(.013,.012,.046,.003).translate(o,a,-.03)]))],latch:[[Jt,oM(er([[-.026,-.014],[-.02,.02],[.03,.027],[.12,.027],[.18,.01],[.197,-.04],[.188,-.108],[.176,-.056],[.16,-.013],[.11,-.002],[.024,-.017]],-.009,.018,.0035),.085,-.02,7)],[Jt,new Dt(.015,.015,.034,18).rotateX(Math.PI/2)],[un,new Dt(.0055,.0055,.037,12).rotateX(Math.PI/2)]],bead:[[Jt,jt(.046,.044,.02,.005)],[un,new dt(.004,.03,.003).translate(0,0,.0095)]],lid:[[ot,jt(.1195,.146,.009,.003).translate(0,-.073,0)],[a1,Uc(.104,.128).translate(0,-.073,.0049)],[Sn,Uc(.104,.128).rotateY(Math.PI).translate(0,-.073,-.0049)],[Jt,new Dt(.0052,.0052,.112,10).rotateZ(Math.PI/2)]],tray:[[hr,jt(.06,.03,.15,.003).translate(0,0,-.08)],[ot,jt(.152,.062,.014,.003)],[un,jt(.138,.048,.005,.001).translate(0,0,.0065)]],bar:[[ot,jt(.108,.015,.014,.004).translate(.05,0,0)],[Jt,new Dt(.01,.01,.02,14).rotateX(Math.PI/2)]]};for(let o of"ABC")e["tag"+o]=[[ot,new Dt(.0275,.0275,.007,24).rotateX(Math.PI/2)],[zd,new $i(.0235,24).translate(0,0,.0037)],[un,Yd(o,.029,.003).translate(0,0,.0045)]];for(let o of"AB")e["stamp"+o]=[[Jt,jt(.102,.126,.01,.003)],[zd,jt(.09,.114,.006,.002).translate(0,0,.0045)],[un,Yd(o,.07,.004).translate(0,0,.0085)]];let t=Object.entries(e).map(([o,a])=>[o,Fc(a.map(([c,l])=>Dc(l,c)))]),i=o=>t.reduce((a,[,c])=>a+o(c),0),r=new ic(64,i(o=>o.attributes.position.count),i(o=>o.index.count),n);r.perObjectFrustumCulled=!1,r.sortObjects=!1;let s={};for(let[o,a]of t)s[o]=r.addGeometry(a),a.dispose();return r.boundingSphere=new nn(new H(0,2.2,0),2.2),r.geometry.addEventListener("dispose",function o(){r.geometry.removeEventListener("dispose",o),r.dispose()}),{batch:r,make:o=>r.addInstance(s[o])}}function xu(n,{exterior:e=!1}={}){let t=new vt;t.name="Simurgh \u2022 twin receivers",t.position.z=-1.6,n.add(t);let i=Array.from({length:vu},()=>new Me(1,0)),r=Array.from({length:vu},()=>new H),s={mood:{value:new H(.5,0,0)},aperture:{value:new Me(.306,.306)},breath:{value:new Me},level:{value:i},runner:{value:r}},o=[],a=[],c=O=>(X,J)=>O.push(Dc(J,X)),l=O=>(X,J,re)=>{let he=X.index?X:Dc(X,un),Y=he.attributes.position.count,te=new Ue(J),ge=new Float32Array(Y*3);for(let we=0;we<ge.length;we+=3)te.toArray(ge,we);he.setAttribute("color",new et(ge,3)),he.setAttribute("channel",new Pe(new Float32Array(Y).fill(re),1)),he.deleteAttribute("finish"),he.deleteAttribute("normal"),O.push(he)},h=[],u=[];if(pM(c(h),l(u)),e)for(let O=0;O<Nc.length;O++)h.push(fM(O));for(let O of h)o.push(Hd(O),O);for(let O of u){let X=Hd(O);X.attributes.channel.array.fill(O.attributes.channel.getX(0)+2),a.push(X,O)}mM(c(o),l(a)),e||gM(c(o),l(a));for(let O of[-ci,ci])for(let[X,J]of[["A",-1],["B",1]])o.push(Dc(Yd(X,.034).translate(O+J*.126,1.9,.119),iM));let d=o.filter(O=>sM(O)>.035),f=o.filter(O=>!d.includes(O)),g=d.reduce((O,X)=>O+X.index.count,0),v=new Ve(Fc([...d,...f]),Vd(s,{exterior:e})),m=O=>v.geometry.setDrawRange(0,O);if(v.onBeforeShadow=()=>m(g),v.onAfterShadow=()=>m(1/0),v.onBeforeRender=(O,X,J)=>m(J.parent||e?1/0:g),v.onAfterRender=()=>m(1/0),t.add(v),t.add(new Ve(Fc(a),lM(s))),e)return{update(){},perches:[],settled:()=>!0,lens:null};let p=[];for(let O=Nc.length-1;O>=0;O--){let X=uM(O);p.push(Hd(X),X)}let _=new Ve(Fc(p),hM(s)),y=new Ve(vM(),Vd(s,{iris:!0}));t.add(y,_);let{batch:x,make:b}=xM(Vd(s));t.add(x);let M=[-1,1,0].map(O=>({sign:O,motion:i1(),reports:[...O?"ABC":"AB"].map(X=>[b("report"),b("tag"+X)]),latch:b("latch"),stamps:["A","B"].map(X=>b("stamp"+X)),lids:O?[0,1,2].map(()=>b("lid")):[b("lid")],bead:O?b("bead"):null,bar:O?null:b("bar"),tray:O?null:b("tray")})),R=new Oe,A=new H,E=new H,w=new Lt,T=new Qt;function S(O,X,J,re,he=0,Y=0,te=1){x.setVisibleAt(O,te>.002),!(te<=.002)&&(w.setFromEuler(T.set(Y,0,he,"ZYX")),x.setMatrixAt(O,R.compose(A.set(X,J,re),w,E.setScalar(te))))}function C({sign:O,reports:X,latch:J,stamps:re,lids:he,bead:Y},te){let ge=O*na,we=O<0?0:1,xe=(ie,$,ce,oe,le,me=0,Se=0,D=1)=>S(ie,O*($+ce*io-oe*us),ia($)+ce*us+oe*io,le,ge+O*me,Se,D);s.aperture.value.setComponent(we,hn(0,.306,te[Je.gate]));let Re=1.62*(1-te[Je.latch]),ke=O<0?Math.PI:0;T.set(0,ke,0),x.setMatrixAt(J,R.compose(A.set(O*(.5-.095*us),ia(.5)+.095*io,.075),w.setFromEuler(T.set(0,ke,na+Re,"YXZ")),E.setScalar(1))),S(Y,O*ci+te[Je.counter]*.076,1.9,hn(.106,.124,te[Je.shown]));for(let ie=0;ie<3;ie++){let $=O*(ie-1)*qd,ce=te[Je.lids+ie];if(xe(he[ie],Wd,$,.0725,.066,0,-2.55*ce),ie>1)continue;let oe=te[Je.stamps+ie],le=1-oe;xe(re[ie],Wd,$,.17*le,.03+.13*le,0,-.7*le,Qi(oe,0,.35))}let B=r[we?0:2];B.y=0;for(let ie=0;ie<3;ie++){let $=te[Je.travel+ie],ce=te[Je.clear+ie],oe=$<1?hn(.13,r1,$):$<2?hn(r1,s1,$-1):hn(s1,1.35,$-2),le=Qi($,.02,.22)*(1-Qi($,2.5,2.95)),me=Qi(ce,0,.45),Se=Qi(ce,.3,1),D=O*hn(oe-.05*us*me,.236,Se),I=hn(ia(oe)+.06*me,2.137,Se),G=.075+.075*me*(1-Se)+.012*Se;S(X[ie][0],D,I,G,O*hn(na,-.34,Se),0,le),S(X[ie][1],D,I,G+.0355,0,0,le),le>.1&&!ce&&(B.x=oe/io,B.y=le)}let q=hn(.1,1,te[Je.glow]),j=we?0:2;i[j].set(q,te[Je.dash]),i[j+1].set(q*hn(.03,1,Qi(te[Je.gate],.05,.9)),te[Je.dash]),r[j+1].copy(B)}function P({reports:O,latch:X,stamps:J,lids:re,bar:he,tray:Y},te,ge){S(Y,.163,1.768,.1,.57,0,ge),S(re[0],0,2.133+.0635,.186,0,-2.6*Math.max(te[Je.lids],te[Je.lids+1]),.86);let xe=.74*(1-te[Je.latch]);S(X,-.078,1.846,.198,Math.PI/2+xe,0,.82*ge),S(he,.054,2.026,.176,hn(Math.PI,Math.PI/2,te[Je.gate]),0,ge);for(let Re=0;Re<2;Re++){let ke=te[Je.stamps+Re],B=1-ke;S(J[Re],0,2.133+.15*B,.17+.11*B,0,-.7*B,.86*Qi(ke,0,.35));let q=te[Je.travel+Re],j=te[Je.clear+Re],ie=q<1?hn(1.85,1.922,q):q<2?hn(1.922,2.045,q-1):hn(2.045,2.13,q-2),$=.82*Qi(q,.1,.8)*(1-Qi(q,2.4,2.9)),ce=Qi(j,0,.45),oe=Qi(j,.3,1),le=.163*oe,me=.205+.06*ce*(1-oe)-.058*oe;S(O[Re][0],le,hn(ie,1.768,oe),me,Math.PI/2-1*oe,0,$),S(O[Re][1],le,hn(ie,1.768,oe),me+.0355*.82,0,0,$)}i[4].set(ge*te[Je.glow]*.95+.05,te[Je.dash])}let L,F,k;function N(O,X,J,re,he=!1){let Y=L===void 0?0:Math.max(0,O-L);if(L=O,X!==F||J!==k){F=X,k=J;let{wings:te,spine:ge}=n1(X.scene,X,J);M[0].host=te[0],M[1].host=te[1],M[2].host=ge}for(let te of M){let ge=te.motion.aim(te.host,he),we=te.motion.advance(Y);!ge&&!we||(te.sign?C(te,te.motion.values):P(te,te.motion.values,te.host.mode==="idle"?0:1))}re&&s.mood.value.set(re.dawn,re.alert,re.homing),s.breath.value.set(he?0:O,he?0:.0035)}N(0,{scene:"deck"});let V={eye:[0,2.36,2.7],look:[0,2.36,-1.6],fov:19.5,span:3.5},U=()=>M.every(O=>O.motion.settled());return{update:N,perches:dM(),settled:U,lens:V}}var oa=[-1,1],fs=(n,e=.54,t=.33)=>new ft({color:n,metalness:e,roughness:t}),$d=(n,e)=>new _n({color:new Ue(n).multiplyScalar(e)});function yM(n){let e=new Map;function t(o,a,c=0,l=0,h=0,u=0){u&&a.rotateZ(u),a.translate(c,l,h),e.has(o)||e.set(o,[]),e.get(o).push(a)}function i(){for(let[o,a]of e){let c=new Ye,l=a.reduce((p,_)=>p+_.attributes.position.count,0),h=a.reduce((p,_)=>p+(_.index?.count??_.attributes.position.count),0),u=l>65535?new Uint32Array(h):new Uint16Array(h),d=new Float32Array(l*3),f=new Float32Array(l*3),g=new Float32Array(l*2),v=0,m=0;for(let p of a){d.set(p.attributes.position.array,3*v),f.set(p.attributes.normal.array,3*v),g.set(p.attributes.uv.array,2*v);let _=p.index?.count??p.attributes.position.count;for(let y=0;y<_;y++)u[m++]=v+(p.index?p.index.array[y]:y);v+=p.attributes.position.count,p.dispose()}c.setIndex(new et(u,1)),c.setAttribute("position",new et(d,3)),c.setAttribute("normal",new et(f,3)),c.setAttribute("uv",new et(g,2)),n.add(new Ve(c,o))}e.clear()}function r(o,a,c,l,...h){t(o,new dt(a,c,l),...h)}function s(o,a,c,l,h){t(o,new bn(a,{depth:l,bevelEnabled:h>0,bevelSize:h,bevelThickness:h,bevelSegments:1,curveSegments:5}),0,0,c-l)}return{add:t,box:r,relief:s,finish:i}}function _M(){let e=new Uint8Array(65536),t=673;function i(){return t=1664525*t+1013904223>>>0,t/4294967296-.5}for(let o=0;o<128;o++){let a=41*i();for(let c=0;c<128;c++){let l=(o*128+c)*4;e[l]=127+48*i()+a,e[l+1]=182+a+37*i()+21*Math.sin((c+3*o)*Math.PI/32),e[l+3]=255}}let r=new qt(e,128,128);r.magFilter=St,r.minFilter=Ft,r.wrapS=r.wrapT=kt,r.generateMipmaps=!0,r.needsUpdate=!0;let s=fs(3424597,.48,.5);return s.bumpMap=s.roughnessMap=r,s.bumpScale=.018,s}function yu(n,e){let t=new bt;function i([r,s,o,a,c,l],h){let u=h?1:-1;h?t.lineTo(u*r,-3.06):t.moveTo(u*r,-3.06),t.lineTo(u*s,-.28),t.quadraticCurveTo(u*o,.59,u*a,1.05),t.lineTo(u*c,l-.16),t.quadraticCurveTo(u*(c-.28),l,u*(c-.65),l),t.lineTo(-u*(c-.65),l),t.quadraticCurveTo(-u*(c-.28),l,-u*c,l-.16),t.lineTo(-u*a,1.05),t.quadraticCurveTo(-u*o,.59,-u*s,-.28),t.lineTo(-u*r,-3.06)}return i(n,!1),i(e,!0),t.closePath(),t}function bM(n){let e=new bt,t=r=>Array.from({length:16},(s,o)=>{let a=(o+1)*Math.PI/8,c=o%2?r*.76537:r;return new Me(Math.cos(a)*c,Math.sin(a)*c)});e.setFromPoints(t(n)),e.closePath();let i=new On(t(n*.84).reverse());return i.closePath(),e.holes.push(i),e}function h1(n){let e=new vt;e.name="Simurgh \u2022 inbound berth",n.add(e);let{add:t,box:i,relief:r,finish:s}=yM(e),o=fs(330774,.28,.64),a=fs(1516340),c=fs(2372426,.49,.39),l=_M(),h=fs(730712,.42,.25),u=fs(14722140,.68,.25),d=fs(9589549,.61),f=fs(15128506,.28),g=$d(16756048,4.7),v=$d(16750142,1.55),m=$d(7333631,1.65),p=T=>new bt(T.map(([S,C])=>new Me(S,C))),_=T=>[8+T,8+T,8+T,7.28+T,2.4+T*.32,4+T],y=T=>[10.94+T,10.16+T,9.93+T,9.45+T,6.6+T,5.11+T],x=(T,S,C,P,L,F,k)=>r(T,yu(S(C),S(P)),L,F,k),b=new vt;b.name="Simurgh \u2022 exterior twin receivers",b.scale.set(15.8,12.9,15.8),b.position.set(0,-19.35,3.28),e.add(b),xu(b,{exterior:!0}),r(a,yu(_(.75),y(.2)),-.85,21.3,.07),r(l,yu(_(.21),y(.04)),.05,.98,.055),r(a,yu(_(.37),y(-.28)),.13,.12,.034),x(d,y,-.17,-.052,.147,.095,.017),x(u,_,.2,.32,.157,.2,.019),x(o,_,.01,.18,.11,1.05,.01),x(v,_,.055,.094,.133,.055,.007);for(let T=0;T<5;T++){let S=-1.46-3.34*T;x(c,_,.03,.85,S,.48,.044),x(d,_,.01,.27,S+.056,.5,.018),x(g,_,.068,.151,S+.082,.19,.01),x(u,_,.6,.66,S+.049,.08,.009);for(let C of oa)i(a,.98,.52,.89,C*8.31,-2.74,S-.28),i(l,.67,.18,.91,C*8.23,-2.42,S-.28),i(g,.28,.064,.08,C*8.23,-2.7,S+.19)}for(let T of[.21,-4.62,-11.3]){i(h,4.13,.85,.21,0,4.49,T);for(let S of[4.076,4.897])i(u,4.2,.053,.09,0,S,T+.12);for(let S=-2;S<=2;S++){let C=S===0?.67:.46,P=new bn(bM(C),{depth:.068,bevelThickness:.012,bevelSize:.012,bevelSegments:1});t(u,P,S*.799,4.49,T+.13),i(S?l:v,.185,.185,.056,S*.799,4.49,T+.12,Math.PI/4)}}i(o,31,1.65,26.8,0,-3.98,-11.9),i(c,24.7,.51,27.8,0,-3.34,-11.7),i(u,24.76,.074,.12,0,-3.32,2.24),i(c,22.8,1.38,15.25,0,5.64,-14.7);for(let T of oa){let S=(P,L,F,k,N)=>r(P,p(L.map(([V,U])=>[T*V,U])),F,k,N),C=(P,L,F,k,N,V,U,O=0)=>i(P,L,F,k,N*T,V,U,O*T);S(a,[[8.95,-3.75],[19,-3.75],[18.7,-.27],[16.84,2.61],[7.8,2.61]],-.97,21,.095),S(c,[[6.9,2.4],[15,2.4],[13.38,5.88],[6.16,6.16]],-3.2,17,.083),S(o,[[15,-3.76],[33.1,-3.01],[36,-1.51],[33,.07],[21,1.52],[15.2,1.52]],-4,17.8,.12),S(c,[[16.9,-.82],[37.65,-1.68],[37.65,-1.06],[17,.81]],-3.78,17.11,.105),S(a,[[17.15,.48],[32,-.75],[30,.28],[17.15,1.59]],-5.35,13.6,.06),C(c,9.7,.53,23.1,14.05,-3.18,-10.67),C(u,9.85,.072,.11,14.05,-3.04,.95),C(d,20.2,.089,.17,27.01,-1.25,-3.58,-.043),C(l,7.9,.43,.49,12.81,2.33,-.79),C(o,6.7,.61,.23,13.25,1.31,-.86),C(u,6.73,.042,.09,13.25,1.04,-.72);for(let P=0;P<18;P++){let L=10.35+.34*P;C(P%4===0?v:g,.262,.173,.09,L,1.31,-.73),P%3===0&&C(l,.113,3.82,.22,L,-1.07,-.83),P%5!==0&&C(P%3?v:g,.166,.2,.08,L+.17,-2.45,-.76)}for(let P=0;P<40;P++){let L=18.4+.46*P,F=.41-.093*(L-18.4);P%9!==0&&C(P%5?v:g,.35,.108,.09,L,F,-3.62,-.093)}for(let P=0;P<8;P++){C(l,.37,2.36-.155*P,.54,19.25+P*2.11,-2.02,-4,-.21),C(a,.24,3.15,.36,7.43+P*.84,4.04,-3.04,.22);for(let L=0;L<2;L++)C((P+L)%3?g:v,.246,.168,.13,7.73+P*.84-L*.16,3.15+L*.78,-2.96)}S(l,[[8.69,-3],[11.69,-3],[11.37,-2.3],[8.87,-2.3]],.61,2,.044),C(d,2.45,.08,.31,10.11,-2.33,.57);for(let P of[9.62,10.15,10.68])C(g,.197,.126,.048,P,-2.66,.68);for(let P=0;P<5;P++){let L=9.99-.226*P,F=-1.95+.617*P;t(u,new Dt(.078,.084,.09,8).rotateX(Math.PI/2),T*L,F,.191),C(o,.088,.019,.027,L,F,.245,.57)}}i(o,19.6,8,.41,0,.5,-16.205);for(let T=-15;T<=15;T++){let S=.53*T;i(a,.45,7.1,.091,S,.52,-15.91),T%4===0&&i(d,.043,7.1,.057,S,.52,-15.83)}for(let[T,S,C,P]of[[o,3.21,.14,-2.93],[u,3.12,.058,-2.838],[c,3.03,.21,-2.72],[v,2.95,.038,-2.61],[h,2.89,.1,-2.55],[m,2.06,.03,-2.492],[a,1.97,.07,-2.45]])t(T,new Dt(S,S,C,64),0,P,-12.4);for(let T of oa){i(l,.255,.81,.6,T*.92,-2.11,-12.39,T*.21);for(let S=0;S<2;S++){let C=-1.025-S*.32,P=T*(2.83-S*.17),L=new bt;L.moveTo(0,-1.98),L.bezierCurveTo(.24*T,C+.26,1.87*T,C-.98,P,C),L.bezierCurveTo(2.07*T,C-.99,.45*T,-1.47,0,-1.98),L.closePath(),r(u,L,-11.96-S*.26,.94,.051),r(f,L,-11.9-S*.26,.075,.015)}i(m,.69,.046,.12,T*.97,-1.805,-11.96)}t(h,new Mn(1,24,12).scale(.53,.36,.83),0,-1.38,-12.24),r(u,p([[0,-2.1],[-.45,-1.28],[0,-1.47],[.45,-1.28]]),-11.39,.84,.036),r(h,p([[0,-2],[-.32,-1.39],[0,-1.51],[.32,-1.39]]),-11.325,.09,.024),i(o,16,.56,54,0,-3.36,11);for(let T=0;T<27;T++){let S=-15+T*2;for(let C=0;C<8;C++)i(l,1.983,.085,1.981,C*2-7,-3.0425,S);for(let C of oa){let P=C*7.69;i(a,.61,.181,1.983,P,-2.936,S),i(u,.09,.033,1.974,C*7.45,-2.842,S),i(v,.113,.071,.344,P,-2.829,S),S<0&&(i(c,.85,.47,1.99,P,-2.71,S),i(g,.132,.084,.436,C*7.259,-2.68,S))}}for(let T of oa){for(let S of[4.08,4.79,6.86])i(d,.046,.02,38,T*S,-2.992,19);i(o,.62,.022,38,T*4.435,-2.991,19),i(u,.129,.045,9.45,T*.56,-2.993,-4.725),i(v,.052,.021,9.45,T*.56,-2.963,-4.725);for(let S=0;S<6;S++)i(c,.57,.26,6.31,T*6.64,-3.58,3.16+6.33*S),i(l,15.9,.17,.21,0,-3.46,2.95+6.32*S+T*.54)}let M=24,R=new Cr(new dt(.424,.074,.781),g,M*2);R.name="Paired approach lights";let A=new Oe;for(let T=0;T<M;T++){let S=(T+.5)*38/M;for(let C of oa){let P=C*4.435;i(d,.546,.052,.912,P,-2.963,S),R.setMatrixAt(T*2+(C>0?1:0),A.makeTranslation(P,-2.929,S))}}s(),e.add(R);let E=new Ue;function w(T){for(let S=0;S<M;S++){let C=(S/M+T*.56)%1,P=.76+1.65*Math.exp(-260*(C-.5)**2);E.setScalar(P),R.setColorAt(S*2,E),R.setColorAt(S*2+1,E)}R.instanceColor.needsUpdate=!0}return w(0),R.instanceColor.setUsage(Zs),{update:w}}var _u=class extends Zi{constructor(){super();let e=new dt;e.deleteAttribute("uv");let t=new ft({side:wn}),i=new ft,r=new or(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let s=new Ve(e,t);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);let o=new Cr(e,i,6),a=new an;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let c=new Ve(e,aa(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);let l=new Ve(e,aa(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);let h=new Ve(e,aa(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new Ve(e,aa(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new Ve(e,aa(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new Ve(e,aa(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function aa(n){return new gc({color:0,emissive:16777215,emissiveIntensity:n})}var ca=class n extends Ve{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new Kt;let i=this,r=t.color!==void 0?new Ue(t.color):new Ue(8355711),s=t.textureWidth||512,o=t.textureHeight||512,a=t.clipBias||0,c=t.shader||n.ReflectorShader,l=t.multisample!==void 0?t.multisample:4,h=new Pi,u=new H,d=new H,f=new H,g=new Oe,v=new H(0,0,-1),m=new nt,p=new H,_=new H,y=new nt,x=new Oe,b=this.camera,M=new on(s,o,{samples:l,type:cr}),R=new xt({name:c.name!==void 0?c.name:"unspecified",uniforms:eu.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});R.uniforms.tDiffuse.value=M.texture,R.uniforms.color.value=r,R.uniforms.textureMatrix.value=x,this.material=R,this.onBeforeRender=function(A,E,w){if(d.setFromMatrixPosition(i.matrixWorld),f.setFromMatrixPosition(w.matrixWorld),g.extractRotation(i.matrixWorld),u.set(0,0,1),u.applyMatrix4(g),p.subVectors(d,f),p.dot(u)>0===!0&&this.forceUpdate===!1)return;p.reflect(u).negate(),p.add(d),g.extractRotation(w.matrixWorld),v.set(0,0,-1),v.applyMatrix4(g),v.add(f),_.subVectors(d,v),_.reflect(u).negate(),_.add(d),b.position.copy(p),b.up.set(0,1,0),b.up.applyMatrix4(g),b.up.reflect(u),b.lookAt(_),b.far=w.far,b.updateMatrixWorld(),b.projectionMatrix.copy(w.projectionMatrix),x.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),x.multiply(b.projectionMatrix),x.multiply(b.matrixWorldInverse),x.multiply(i.matrixWorld),h.setFromNormalAndCoplanarPoint(u,d),h.applyMatrix4(b.matrixWorldInverse),m.set(h.normal.x,h.normal.y,h.normal.z,h.constant);let S=b.projectionMatrix;y.x=(Math.sign(m.x)+S.elements[8])/S.elements[0],y.y=(Math.sign(m.y)+S.elements[9])/S.elements[5],y.z=-1,y.w=(1+S.elements[10])/S.elements[14],m.multiplyScalar(2/m.dot(y)),S.elements[2]=m.x,S.elements[6]=m.y,S.elements[10]=m.z+1-a,S.elements[14]=m.w,i.visible=!1;let C=A.getRenderTarget(),P=A.xr.enabled,L=A.shadowMap.autoUpdate;A.xr.enabled=!1,A.shadowMap.autoUpdate=!1,A.setRenderTarget(M),A.state.buffers.depth.setMask(!0),A.autoClear===!1&&A.clear(),A.render(E,b),A.xr.enabled=P,A.shadowMap.autoUpdate=L,A.setRenderTarget(C);let F=w.viewport;F!==void 0&&A.state.viewport(F),i.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return M},this.dispose=function(){M.dispose(),i.material.dispose()}}};ca.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};function MM(n){let e=new ca(new Mt(16,22),{textureWidth:512,textureHeight:288,multisample:0,clipBias:.0025,shader:{...ca.ReflectorShader,fragmentShader:`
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
        }`}});return e.rotation.x=-Math.PI/2,e.position.set(0,5e-4,3),e.material.depthWrite=!1,e.material.transparent=!0,e.material.blending=qs,e.renderOrder=-10,n.add(e),e}var u1=`
  varying vec2 st;
  void main() {
    st = uv;
    gl_Position = vec4(position.xy, 0., 1.);
  }
`;function f1(n,e){if(!n.extensions.has("EXT_color_buffer_float"))return null;let t=MM(e),i=(m=!1)=>new on(1,1,{type:cr,depthBuffer:m,samples:m?2:0}),r=i(!0),s=i(),o=i(),a=new Gs(-1,1,1,-1,0,1),c=new Me,l=new xt({vertexShader:u1,depthTest:!1,depthWrite:!1,uniforms:{src:{value:null},stepSize:{value:new Me},extract:{value:!1}},fragmentShader:`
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
      }`}),h=new xt({vertexShader:u1,depthTest:!1,depthWrite:!1,uniforms:{source:{value:r.texture},haze:{value:s.texture}},fragmentShader:`
      varying vec2 st;
      uniform sampler2D source, haze;
      void main() {
        vec2 d = st - .5;
        float aperture = 1. - .56 * dot(d, d);
        vec3 lit = texture2D(source, st).rgb + .35 * texture2D(haze, st).rgb;
        gl_FragColor = vec4(lit * aperture, 1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),u=new Ve(new Mt(2,2),l);u.frustumCulled=!1;function d(){n.getDrawingBufferSize(c),r.setSize(c.x,c.y);let m=Math.max(1,Math.ceil(c.x/4)),p=Math.max(1,Math.ceil(c.y/4));s.setSize(m,p),o.setSize(m,p),t.getRenderTarget().setSize(Math.min(m*2,860),Math.min(p*2,640))}function f(m,p,_,y,x){l.uniforms.src.value=m.texture,l.uniforms.stepSize.value.set(_/p.width,y/p.height),l.uniforms.extract.value=x,n.setRenderTarget(p),n.render(u,a)}function g(m,p){if(t.visible=!p,p)return n.render(e,m);n.setRenderTarget(r),n.render(e,m),u.material=l,f(r,s,.35,.35,!0),f(s,o,1.1,0,!1),f(o,s,0,1.1,!1),u.material=h,n.setRenderTarget(null),n.render(u,a)}function v(){t.removeFromParent(),t.dispose();for(let m of[t.geometry,r,s,o,u.geometry,l,h])m.dispose()}return d(),{draw:g,resize:d,dispose:v}}var Bc=new H;function Bi(n,e,t,i,r,s){let o=2*Math.PI*r/4,a=Math.max(s-2*r,0),c=Math.PI/4;Bc.copy(e),Bc[i]=0,Bc.normalize();let l=.5*o/(o+a),h=1-Bc.angleTo(n)/c;return Math.sign(Bc[t])===1?h*l:a/(o+a)+l+l*(1-h)}var la=class n extends dt{constructor(e=1,t=1,i=1,r=2,s=.1){let o=r*2+1;if(s=Math.min(e/2,t/2,i/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:r,radius:s},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new H,l=new H,h=new H(e,t,i).divideScalar(2).subScalar(s),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,g=u.length/6,v=new H,m=.5/o;for(let p=0,_=0;p<u.length;p+=3,_+=2)switch(c.fromArray(u,p),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),u[p+0]=h.x*Math.sign(c.x)+l.x*s,u[p+1]=h.y*Math.sign(c.y)+l.y*s,u[p+2]=h.z*Math.sign(c.z)+l.z*s,d[p+0]=l.x,d[p+1]=l.y,d[p+2]=l.z,Math.floor(p/g)){case 0:v.set(1,0,0),f[_+0]=Bi(v,l,"z","y",s,i),f[_+1]=1-Bi(v,l,"y","z",s,t);break;case 1:v.set(-1,0,0),f[_+0]=1-Bi(v,l,"z","y",s,i),f[_+1]=1-Bi(v,l,"y","z",s,t);break;case 2:v.set(0,1,0),f[_+0]=1-Bi(v,l,"x","z",s,e),f[_+1]=Bi(v,l,"z","x",s,i);break;case 3:v.set(0,-1,0),f[_+0]=1-Bi(v,l,"x","z",s,e),f[_+1]=1-Bi(v,l,"z","x",s,i);break;case 4:v.set(0,0,1),f[_+0]=1-Bi(v,l,"x","y",s,e),f[_+1]=1-Bi(v,l,"y","x",s,t);break;case 5:v.set(0,0,-1),f[_+0]=Bi(v,l,"x","y",s,e),f[_+1]=1-Bi(v,l,"y","x",s,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}};var kr=2*Math.PI,{sin:Tn,cos:ki}=Math,{smoothstep:Kn,lerp:ms}=ht,Jd=5985624,v1=4275524,x1=15127476,d1=1191004,jd=15772492,wM=16766874;function EM(){let e=new Uint8Array(65536),t=1949;function i(){return t=Math.imul(1664525,t)+1013904223>>>0,t/4294967296}let r=Array.from({length:256},()=>[i(),i()]),s=Array.from({length:64},i);for(let a=0;a<128;a++)for(let c=0;c<128;c++){let l=c/8,h=a/8,u=9,d=9;for(let R=Math.floor(l)-1;R<=Math.floor(l)+1;R++)for(let A=Math.floor(h)-1;A<=Math.floor(h)+1;A++){let[E,w]=r[(R&15)+(A&15)*16],T=(l-R-E)**2+(h-A-w)**2;T<u?(d=u,u=T):T<d&&(d=T)}let f=.12+.72*Kn(d-u,0,.26)+.16*i(),g=.5+.24*ki(kr*(c+a)/8)+.18*Tn(kr*(c-a)/4)+.08*i(),v=c/16,m=a/16,p=Math.floor(v),_=Math.floor(m),y=Kn(v-p,0,1),x=Kn(m-_,0,1),b=(R,A)=>s[(R&7)+(A&7)*8],M=ms(ms(b(p,_),b(p+1,_),y),ms(b(p,_+1),b(p+1,_+1),y),x);e.set([f*255,g*255,M*255,255],(a*128+c)*4)}let o=new qt(e,128,128);return o.wrapS=o.wrapT=kt,o.generateMipmaps=!0,o.minFilter=Ft,o.magFilter=St,o.anisotropy=4,o.needsUpdate=!0,o}function SM(n){n.uniforms.grain={value:this.grain},n.uniforms.ember=this.ember,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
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
      totalEmissiveRadiance += vec3(.01, .02, .045) * (sheen * rim * rim);`)}function TM(){let n=new ft({vertexColors:!0});return n.grain=EM(),n.ember={value:new nt(0,0,-1,0)},n.onBeforeCompile=SM,n}function p1(n,e){let t=n.attributes.position.count;return n.setAttribute("stuff",new et(new Float32Array(t).fill(e),1)),n}function ro(n,e,t){let i=[],r=[],s=[],o=[],a=new Ue,c=h=>i[3*h]!==i[3*h+3]||i[3*h+1]!==i[3*h+4]||i[3*h+2]!==i[3*h+5];for(let h=0;h<=e;h++)for(let u=0;u<=n;u++){let[d,f,g,v,m]=t(u/n,h/e,h);if(i.push(d.x,d.y,d.z),a.setHex(f).multiplyScalar(g),r.push(a.r,a.g,a.b),s.push(v,m),u&&h){let p=h*(n+1)+u,_=p-n-2;c(_)&&o.push(_,_+1,p),c(p-1)&&o.push(_,p,p-1)}}let l=new Ye;return l.setIndex(o),l.setAttribute("position",new Pe(i,3)),l.setAttribute("color",new Pe(r,3)),l.setAttribute("uv",new Pe(s,2)),l.computeVertexNormals(),l}function Qd(n,e,t,i=32){let r=Array.from({length:i+1},(l,h)=>n(h/i)),s=new ai(r),o=new Ki(s,i,e,6),a=new Float32Array(o.attributes.position.count*3),c=new Ue(t);for(let l=0;l<a.length;l+=3)c.toArray(a,l);return o.setAttribute("color",new et(a,3)),o}function m1(n,e,t=0){let i=Kn(e,1,66),r=Kn(e,73,104),s=Tn(n)*(35+12*i-6*r+t),o=ki(n),c=Math.max(0,o)*Kn(e,38,86)*(1.2*ki((s+10)*.28)-s*.055),l=o*(26-4*i-8*r+t)+c;return new H(s,l,-e)}function AM(n,e,t){n.push(ro(48,29,(o,a,c)=>{if(c===29)return[new H(0,0,-97),Jd,.53,o*8,3.6];let h=-9+c/28*111,u=kr*(o-.5),d=m1(u,h);return d.z+=Kn(h,78,102)*(4+10*(d.x/44)**2+d.x*.08),[d,Jd,.96-.37*Kn(h,79,102),o*12,h/20]}));function i(o,a){let c=ms(-1.19+.27*a,1.08-.14*a,o),l=ms(-1,75+12*Tn(Math.PI*o),a),h=Tn(o*Math.PI)*Tn(a*Math.PI);return m1(c,l,1.25+2.35*h)}function r(o,a){let c=.23+.1*(1-Kn(a,.1,.85));return i(ms(c,.99,o),ms(.17+.18*(1-o)**3,1,a))}e.push(ro(28,20,(o,a)=>[i(o,a),x1,.84+.16*a,o*5,a*5])),n.push(ro(22,18,(o,a)=>{let c=r(o,a);return c.y+=1.1+Tn(o*Math.PI)*Tn(a*Math.PI),[c,v1,.96,o*3.4,a*3.7]}));let s=[o=>i(0,o),o=>r(0,o),o=>r(o,0),o=>i(1,o),o=>i(o,1)];for(let o of s)t.push(Qd(o,1.35,jd));for(let o=0;o<18;o++)t.push(Qd(a=>i(.047,(o+.64*a)/18),.46,wM,3))}function RM(n,e,t){function i(o,a,c){o.push(ro(40,c.length-1,(l,h,u)=>{let[d,f,g=1]=c[u],v=kr*(l-.5);return[new H(f*Tn(v),.83*f*ki(v),d),a,g,10*l,d/26]}))}i(n,x1,[[24,42,.6],[18,45],[15,45],[12,43,.62],[11,41,.35],[9,43,.71],[6,44],[3,44],[0,42],[-3,35,.42],[-3,30,.4]]),i(e,d1,[[59,43],[56,49],[52,50],[21,47],[18,45],[18,40]]);for(let[o,a]of[[21,47],[53,50]])i(t,jd,[[o+2,a-2],[o+1.6,a+1],[o,a+2],[o-1.6,a+1],[o-2,a-2]]);let r=ro(16,1,(o,a)=>{let c=Math.round(16*o),l=a*(c%2?4.8:13.1),h=l*ki(o*kr),u=37+l*Tn(o*kr),d=47+(u-21)*3/31,f=Math.sqrt(d*d-h*h)*.83+(a?1:5);return[new H(h,f,u),c%2?12349740:16766340,1,o,a]}).toNonIndexed();r.computeVertexNormals(),r.setIndex(Array.from({length:r.attributes.position.count},(o,a)=>a)),t.push(r);function s(o,a){let c=ki(a*.185+1.5*Tn(o*2+a*.018)),l=45+(a-52)*.14+2*Tn(3*o+a*.06)+4.5*c;return new H(l*Tn(o),l*.83*ki(o),a)}e.push(ro(40,56,(o,a)=>{let c=270-222*a,l=kr*(o-.5);return[s(l,c),d1,.8+.18*Tn(c*.185+l),o*12,c/28]})),t.push(Qd(o=>s(-.36,56+210*o),1.32,jd,72))}function CM(n,e){let t=n===4,[i,r,s,o,a,c]=[[-32,5,-80,11.8,96,-.064],[-10,6,-84,12,101,-.006],[12,4,-80,11.4,95,.038],[32,1,-73,10.1,79,.068],[-24,-5,-17,14,104,-.43]][n],l=new H(i,r,s),h=40,u=n===0?e:0,d=t?.72:1+.077*n,f=n&&!t?e:0;return ro(16,h,(g,v,m)=>{let p=kr*(g-.5),_=Kn(v,.34,.56),y=Kn(v,.65,.81),x=(.34+.84*_+.51*y)*d+f*(.3+.78*_+.5*y),b=ms(x,-.055+.09*_+.19*y,u),M=t?c+(.67-e*.29)*_:c,R=ki(b),A=Tn(b),E=ki(M),w=Tn(M);if(g===0&&m){let X=a/h;l.x+=w*R*X,l.y-=A*X,l.z-=E*R*X}let T=X=>Math.exp(-((v-X)**2)*2200),S=T(.45)+T(.725),C=.05*ki(44*Math.PI*v+1.4*Tn(p))*(T(.4)+T(.5)+T(.675)),P=Math.sqrt(Math.max(0,1-Math.max(0,(v-.875)/.125)**2)),L=t?.68*(1-Kn(v,0,.6)):.21*(1-Kn(v,0,.25)),F=Math.sqrt(1-Math.min(0,v/.16-1)**2),k=o*F*P*(1+L-.12*v-.08*S+C),N=Tn(p)*k,V=ki(p)*k*1.12,U=new H(l.x+N*E+V*w*A,l.y+V*R,l.z+N*w-V*E*A),O=(.76+.24*ki(p))*(1-.45*S+C);return[U,v>.725?v1:Jd,O,g*5,v*a/16]})}function IM(){let n=new vt;n.scale.setScalar(.001);let e=[],t=[],i=[],r=[];AM(e,t,r),RM(t,i,r);let s=TM(),o=[e,t,i,r].flatMap((d,f)=>d.map(g=>p1(g,f)));n.add(new Ve(Hn(o),s));let a=d=>Hn(Array.from({length:5},(f,g)=>CM(g,d))),c=p1(a(0),0),l=[a(1/3),a(2/3),a(1)];for(let d of["position","normal"])c.morphAttributes[d]=l.map(f=>f.attributes[d]);let h=new Ve(c,s);n.add(h);let u=l[2].attributes.position.array.slice(544*3,697*3);return{wrist:n,weights:h.morphTargetInfluences,pad:u,ember:s.ember.value}}var gs=.2,fr=.9,PM=.29,Kd=.4,so=.54,ha=n=>{let e=Math.min(1,Math.max(0,n));return e*e*(3-2*e)};function ep(n){return!(n>gs)||n>=so?0:n<Kd?ha((n-gs)/(PM-gs)):1-ha((n-Kd)/(so-Kd))}function tp(n){if(!(n>=0)||n>=fr)return 0;let e=1-ha((n-so)/(fr-so));return(.2*ha(n/.05)+.8*ha((n-gs+.02)/.08))*e}function LM(n){return!(n>0)||n>=fr?1:n<gs?(1-n/gs)**2:n<=so?0:ha((n-so)/(fr-so))**1.4}var y1=2.45,DM=.45,FM=new H(.29,-.36,-.12),[ds,bu,Mu,wu,ps,g1]=Array.from({length:6},()=>new H),UM=new Oe;function NM(n,e,t,i,r,s=y1){let o=n.length();if(!(o>DM&&o<s)||n.z>-.6*o||(ps.copy(e).negate(),ps.dot(n)<.4*o))return!1;let a=ht.clamp(.36+.12*o,.46,.64);r.scale=o/a,ds.copy(n).divideScalar(r.scale).sub(FM).normalize();let c=Math.acos(ht.clamp(ds.dot(ps),-1,1)),l=ht.clamp(c,.72,1.02)-i;Mu.copy(ds).addScaledVector(ps,-ds.dot(ps)).normalize(),ds.copy(ps).multiplyScalar(Math.cos(l)).addScaledVector(Mu,Math.sin(l)),bu.copy(e).addScaledVector(ds,-e.dot(ds)).normalize(),wu.copy(ds).negate(),Mu.crossVectors(bu,wu),r.quaternion.setFromRotationMatrix(UM.makeBasis(Mu,bu,wu));let h=ps.dot(bu),u=ps.dot(wu),d=-1/0;for(let f=0;f<t.length;f+=3){let g=t[f+1]*h+t[f+2]*u;g>d&&(d=g,g1.set(t[f],t[f+1],t[f+2]))}return r.position.copy(n).sub(g1.multiplyScalar(r.scale*.001).applyQuaternion(r.quaternion)),!0}function _1(n){let{wrist:e,weights:t,pad:i,ember:r}=IM(),s=e.clone();s.scale.x*=-1;let o=new vt;o.name="Pilot gloves",o.visible=!1,o.add(s,e),n.add(o);let a=0,c=0,l=0,h=0,u=null,d=1/0,f=new H,g=new H,v=new Lt,m={scale:1,position:new H,quaternion:new Lt},p=new Lt().setFromEuler(new Qt(-.5,.1,.5,"YXZ"));function _(R,A,E,w){let T=c*(1-w),S=T*(.5+.5*E),C=w*(1-w);R.position.set(A*(.295-.036*S-.095*w),-.435+.121*T+.052*S+.196*w+.07*C,-.316-.088*S-.131*w),R.rotation.set(.1+.075*S+.05*w,A*(.19+.08*S+.28*w),A*(.52-.32*w+.07*T*E),"YXZ"),R.scale.set(A*.001,.001,.001)}function y(R){let A=R*t.length;for(let E=0;E<t.length;E++)t[E]=Math.max(0,1-Math.abs(A-E-1))}function x(R,A,E){return v.copy(n.quaternion).invert(),f.copy(u.point).addScaledVector(u.normal,-u.travel*R).sub(n.position).applyQuaternion(v),g.copy(u.normal).applyQuaternion(v),NM(f,g,i,A,m,E)}function b(){let R=LM(d),A=ep(d);if(!x(A,.07*A,y1+.5))return!1;let{scale:E,position:w,quaternion:T}=m;return e.scale.setScalar(.001*E),e.quaternion.copy(T).slerp(p,.62*R),e.position.copy(w).addScaledVector(g,.085*E*Math.sqrt(R)),e.position.x+=.2*E*R,e.position.y-=.3*E*R,e.position.z+=.1*E*R,y(1-Kn(R,.25,.95)*.6),r.set(f.x,f.y,f.z,9*tp(d)),!0}function M(){a=h=l=c=0,d=1/0,u=null,t.fill(0),o.visible=!1}return{reset:M,use(R){return R?.point?d<fr?!1:(u=R,x(0,0)?(d=l=h=0,!0):(u=null,!1)):(h=.25,!1)},update(R,A,E,w){if(!w){M();return}let T=ht.clamp(A,0,.1),S=ht.clamp(E/1.8,0,1);if(a=(a+T*(4+2.8*S))%kr,c=ht.damp(c,S,10,T),l=ht.damp(l,h>0?1:0,h>0?18:10,T),h=Math.max(0,h-T),u&&(d+=T,(d>=fr||!b())&&(u=null,d=1/0)),o.visible=!!u||c+l>.003,!o.visible)return;let C=Math.sin(a);_(s,-1,-C,0),s.visible=c>.003,!u&&(r.w=0,_(e,1,C,l),y(Kn(l,.05,.93)))}}}var tr=Math.PI*2,{sin:Or,cos:zr}=Math,Oc=.21,E1=14,b1={deck:"Begin rehearsal",approved:"Inspect the pair",pair:"Inspect extra cargo",extra:"Open queue",queue:"Choose an action",comparison:"Compare results",gate:"Predict delivery",trace:"Inspect events",proof:"Check receipts",contain:"Choose response",outcome:"Review response",solved:"Handover complete"},BM=["EARLY","MIDDLE","LATE"],kM=["trace","proof","contain","outcome","solved"],M1="#8ff6f1",OM="#ffc778";function S1(n,e){return!n||n.slot==="Free"?"free":e===2||/released|observed/.test(n.label)?"spent":"held"}function zM(n,e,t,i){let r={main:"MAIN",gate:"GATE",archive:"ARCHIVE"}[n];if(n==="main"){let s=e.scene==="solved";return{title:r,tag:"REHEARSAL",lit:i||s,line:s||i?b1[e.scene]:"Dispatch paused",note:s?"B \xD71 in your inbox":""}}return!kM.includes(e.scene)||t.length<2?{title:r,tag:"NO RECORD OPEN",lit:i,line:i?b1[e.scene]:"Awaiting link",note:""}:{title:r,tag:"SAVED RECORD",lit:!0,note:BM[e.row]+" TRIAL",lanes:t.map((s,o)=>({label:(o?"RIGHT":"LEFT")+"  #"+s.seq,value:n==="archive"?s.receipt==="A"||s.receipt==="B"?s.receipt+" \xD71":s.receipt.toUpperCase():s.slot==="Free"?"FREE":s.slot+" "+S1(s,e.row).toUpperCase()}))}}function HM(){let t=new Uint8Array(262144),i=4889;function r(){return i=Math.imul(1664525,i)+1013904223>>>0,i/4294967296}let s=[];function o(...v){let m=s.at(-1)??[0,0];for(let p=1;p<=14;p++){let _=p/14,y=1-_;s.push([0,1].map(x=>y**3*m[x]+3*y*y*_*v[x]+3*y*_*_*v[x+2]+_**3*v[x+4]))}}s.push([0,0]),o(13,60,48,59,57,71),s.push([71,71],[71,85]),o(82,118,116,118,128,128);function a(v,m,[p,_],[y,x]){let b=y-p,M=x-_,R=Math.min(1,Math.max(0,((v-p)*b+(m-_)*M)/(b*b+M*M)));return Math.hypot(v-p-R*b,m-_-R*M)}let c=(v,m)=>Math.min(Math.hypot((v-9.5)/1.9,m)*1.25-5,Math.hypot(v,(m-9.5)/1.9)*1.25-5,Math.hypot(v,m)-3),l=new Float32Array(129**2);for(let v=0;v<=128;v++)for(let m=0;m<=128;m++){let p=1/0;for(let _=1;_<s.length;_++)p=Math.min(p,a(m,v,s[_-1],s[_]));l[v*129+m]=Math.min(p-1.75,c(m,v),c(128-m,128-v))}let h=11,u=Array.from({length:h*h},()=>[r(),r()]),d=[8,32,128].map(v=>({n:v,value:Float32Array.from({length:v*v},r)}));function f(v,m,{n:p,value:_}){let y=v*p/256,x=m*p/256,b=Math.floor(y),M=Math.floor(x),R=y-b,A=x-M,E=(w,T)=>_[w%p+T%p*p];return(E(b,M)*(1-R)+E(b+1,M)*R)*(1-A)+(E(b,M+1)*(1-R)+E(b+1,M+1)*R)*A}for(let v=0;v<256;v++){let m=r();for(let p=0;p<256;p++){let _=Math.min(p,256-p),y=Math.min(v,256-v),x=p*h/256,b=v*h/256,M=1/0,R=1/0;for(let E=Math.floor(b)-1;E<=Math.floor(b)+1;E++)for(let w=Math.floor(x)-1;w<=Math.floor(x)+1;w++){let[T,S]=u[(w+h)%h+(E+h)%h*h],C=Math.hypot(w+T-x,E+S-b);C<M?(R=M,M=C):C<R&&(R=C)}let A=4*(v*256+p);t[A]=255*Math.min(1,Math.max(0,(l[y*129+_]+4)/28)),t[A+1]=255*Math.min(1,(R-M)*1.6),t[A+2]=255*(.5*f(p,v,d[0])+.32*f(p,v,d[1])+.18*f(p,v,d[2])),t[A+3]=255*(.72*m+.28*r())}}let g=new qt(t,256,256);return g.wrapS=g.wrapT=kt,g.magFilter=St,g.minFilter=Ft,g.generateMipmaps=!0,g.anisotropy=8,g.needsUpdate=!0,g}function VM(n){Object.assign(n.uniforms,this.ware),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
      attribute vec4 ware;
      uniform vec3 shift[${E1}];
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
      float fromWire(vec4 tile) { return (tile.r * 28. - 4.) * ${(Oc/256).toFixed(6)}; }
      float swell(vec2 at, float kind) {
        vec4 tile = texture2D(relief, at * ${(1/Oc).toFixed(4)});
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
      vec4 tile = texture2D(relief, vTile * ${(1/Oc).toFixed(4)});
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
      #include <lights_fragment_end>`)}var GM;function ip(){let n=GM??(GM=HM()),e=new ft({vertexColors:!0});return e.relief=n,e.ware={relief:{value:n},lamp:{value:new H},spill:{value:new nt},halo:{value:1},gaze:{value:new nt(0,0,.3,1)},shift:{value:Array.from({length:E1},()=>new H)}},e.onBeforeCompile=VM,e}var Ct=(n,e,t=0,i=0,r=1)=>({tint:new Ue(n).multiplyScalar(r),roughness:e,metalness:t,kind:i});function rp(n,{tint:e,roughness:t,metalness:i,kind:r},s=0,o=null){let{position:a,normal:c}=n.attributes,l=a.count,h=new Float32Array(l*3),u=new Float32Array(l*4);if(!n.userData.mapped){let d=new Float32Array(l*2);for(let f=0;f<l;f++){let g=Math.abs(c.getX(f)),v=Math.abs(c.getY(f)),m=Math.abs(c.getZ(f));d[2*f]=g>v&&g>m?a.getZ(f):a.getX(f),d[2*f+1]=v>=g&&v>m?a.getZ(f):a.getY(f)}n.setAttribute("uv",new et(d,2))}for(let d=0;d<l;d++)e.toArray(h,3*d),u.set([t,i,r,s+.5*(o?o(a.getZ(d)):1)],4*d);return n.setAttribute("color",new et(h,3)),n.setAttribute("ware",new et(u,4)),n.index||n.setIndex(Array.from({length:l},(d,f)=>f)),n.morphAttributes={},n}function Oi(n,e=36,t=0){let i=new Ir(n.map(([h,u])=>new Me(h,u)),e),{uv:r}=i.attributes,s=tr*Math.max(...n.map(([h])=>h)),o=0,a=n.map(([h,u],d)=>d?o+=Math.hypot(h-n[d-1][0],u-n[d-1][1]):0),c=t?t*Oc/s:1,l=t?Oc/4-o*c/2:0;for(let h=0;h<r.count;h++)r.setXY(h,r.getX(h)*s*c,l+a[h%n.length]*c);return i.userData.mapped=!0,i.rotateX(Math.PI/2)}var kc=(n,e,t,i,r,s)=>Array.from({length:s+1},(o,a)=>{let c=i+(r-i)*a/s;return[n+t*zr(c),e+t*Or(c)]});function fa(n,e){let t=n.getPoints(e),i=t.filter((r,s)=>r.distanceTo(t[(s+1)%t.length])>1e-5);return Di.area(i)<0&&i.reverse(),i.map((r,s)=>{let o=i[(s||i.length)-1],a=i[(s+1)%i.length],c=r.clone().sub(o).normalize(),l=a.clone().sub(r).normalize(),h=c.y+l.y,u=-c.x-l.x,d=2/(h*h+u*u);return{x:r.x,y:r.y,nx:h*d,ny:u*d}})}function Eu(n,e,t){let i=new bt,r=n/2,s=e/2;return i.moveTo(t-r,-s).lineTo(r-t,-s).quadraticCurveTo(r,-s,r,t-s).lineTo(r,s-t).quadraticCurveTo(r,s,r-t,s).lineTo(t-r,s).quadraticCurveTo(-r,s,-r,s-t).lineTo(-r,t-s).quadraticCurveTo(-r,-s,t-r,-s),fa(i,4)}var oo=(n,e)=>n.map(t=>new Me(t.x+t.nx*e,t.y+t.ny*e));function Jn(n,e,t){let i=[],r=[],s=[],o=n.length,a=e[0][0];e.forEach(([l,h],u)=>{u&&(a+=Math.hypot(l-e[u-1][0],h-e[u-1][1])),n.forEach((d,f)=>{let g=[d.x+d.nx*l,d.y+d.ny*l,h];if(t?.(g,u),i.push(...g),r.push(d.x+d.nx*a,d.y+d.ny*a),!u)return;let v=u*o+f,m=u*o+(f+1)%o;s.push(v-o,v,m-o,v,m,m-o)})});let c=new Ye;return c.setAttribute("position",new Pe(i,3)),c.setAttribute("uv",new Pe(r,2)),c.setIndex(s),c.computeVertexNormals(),c.userData.mapped=!0,c}function np(n,e,t,i){let r=n/2,s=e/2,o=[[i-r,-s],[r-i,-s],[r,i-s],[r,s-i],[r-i,s],[i-r,s],[-r,s-i],[-r,i-s]],a=fa(new bt(o.map(([u,d])=>new Me(u,d))),1),c=ua(oo(a,-i),t/2),l=Jn(a,[[-i,t/2],[-i*.25,t/2-i*.25],[0,t/2-i],[0,-t/2]]),h=Hn([c,l]);return h.userData.mapped=!0,h}function ua(n,e=0,t=[]){let i=new bt(n);i.holes=t.map(s=>new On(s));let r=new Pr(i,1).translate(0,0,e);return r.userData.mapped=!0,r}var WM=(n,e,t,i=40)=>Array.from({length:i},(r,s)=>new Me(n+t*zr(s/i*tr),e+t*Or(s/i*tr)));function w1(n,e,t=!0){let i=new bt,r=e,s=o=>o.map(([a,c])=>new Me(a*r,c*r));if(n==="A")i.setFromPoints(s([[-.42,-.5],[-.24,-.5],[-.17,-.27],[.17,-.27],[.24,-.5],[.42,-.5],[.11,.5],[-.11,.5]])),i.holes.push(new On(s([[-.125,-.12],[0,.3],[.125,-.12]])));else{i.moveTo(-.34*r,-.5*r).lineTo(.06*r,-.5*r).bezierCurveTo(.44*r,-.5*r,.44*r,-.02*r,.15*r,.02*r).bezierCurveTo(.38*r,.08*r,.36*r,.5*r,.04*r,.5*r).lineTo(-.34*r,.5*r).closePath();for(let[o,a]of[[-.35,-.07],[.1,.35]]){let c=new On,l=(o+a)/2;c.moveTo(-.16*r,o*r).lineTo(-.16*r,a*r).lineTo(.02*r,a*r).quadraticCurveTo(.17*r,a*r,.17*r,l*r).quadraticCurveTo(.17*r,o*r,.02*r,o*r),i.holes.push(c)}}return new bn(i,{depth:e*.04,curveSegments:4,bevelEnabled:t,bevelSegments:1,bevelSize:e*.018,bevelThickness:e*.03})}function qM(n,e){let t=document.createElement("canvas");t.width=1200,t.height=Math.round(1200*e/n);let i=t.getContext("2d");if(!i)throw new Error("Terminal displays require Canvas 2D.");let r=new bi(t);r.colorSpace=Gt,r.anisotropy=8;let s=new _n({map:r,toneMapped:!1});s.color.setScalar(.88);let o=new Ve(new Mt(n,e),s),a=t.width,c=t.height,l=46,h=i.createLinearGradient(0,0,0,c);h.addColorStop(0,"#0c2a3e"),h.addColorStop(.3,"#05182b"),h.addColorStop(1,"#020d1a");function u(g,v,m,p,_,y,x="left"){let b=Math.min(p,y/(.603*g.length));return i.fillStyle=_,i.font="bold "+b.toFixed(1)+"px Menlo, Consolas, monospace",i.textAlign=x,i.fillText(g,v,m),.603*g.length*b}function d(g,v,m,p,_,y){let x=.603*g.length*p+p*.9;i.beginPath(),i.roundRect(v-x,m,x,p*1.5,p*.22),_?(i.fillStyle=y,i.fill()):(i.strokeStyle=y,i.lineWidth=3,i.stroke()),u(g,v-x/2,m+p*1.1,p,_?"#04121f":y,x,"center")}function f({title:g,tag:v,line:m,note:p,lanes:_,lit:y},x){let b=y?OM:M1;if(i.fillStyle=h,i.fillRect(0,0,a,c),x){u(g,l,c*.45,74,"#f4fbff",300),d(v,l+292,c*.58,45,!1,b),i.fillStyle="#4c7486",i.fillRect(376,c*.16,3,c*.68),u(m,416,c*(p?.47:.61),86,b,a-416-l),p&&u(p,416,c*.82,56,"#f4fbff",a-416-l),r.needsUpdate=!0;return}if(u(g,l,108,92,"#f4fbff",520),d(v,a-l,44,46,!!_,b),i.fillStyle="#4c7486",i.fillRect(l,146,a-2*l,3),_)_.forEach(({label:M,value:R},A)=>{let E=l+A*(a/2-16);u(M,E,215,54,M1,500),u(R,E,324,104,"#ffffff",500)}),i.fillStyle="#35586a",i.fillRect(a/2-6,176,3,160),u(p,a/2-4,c-26,44,b,700,"center");else{u(m,l,262,92,b,a-2*l);for(let M=0;M<37;M++)i.fillStyle=M%6?"#2f5361":b,i.fillRect(l+30*M,346,15,9)}r.needsUpdate=!0}return{mesh:o,paint:f}}function T1(n){let e=Ct(14917697,.25,1,3),t=Ct(16303212,.17,1,3),i=Ct(9589290,.34,1,3),r=Ct(3490127,.4,.85,3),s=Ct(8688804,.3,.8,3),o=Ct(396050,.42),a=Ct(658706,.72),c=Ct(926020,.3),l=Ct(532056,.11,0,1),h=Ct(15521456,.2,0,2),u=Ct(2364426,.5,.55,3),d=Ct(16762465,.24,.72,3),f=Ct(15326402,.7),g=Ct(16755526,.5,0,4,1.5),v=Ct(10351871,.5,0,4,1.7),m=Ct(16777215,.5,0,5),p={},_=-.54;function y(E,w,T){let S=E==="main",C=ip(),{shift:P,spill:L,halo:F,lamp:k}=C.ware,N=new vt;N.name="Console \u2022 "+E,N.position.set(w,0,T);let V=[],U=new Oe,O=new Oe().makeRotationX(_).setPosition(0,1.016,S?0:.058),X=new Oe;function J(ne,ee,K,fe=0,ve=0,Ce=0,Ae=0,Be=null){rp(ee,K,Ae,Be),V.push(ee.applyMatrix4(X.makeTranslation(fe,ve,Ce).premultiply(ne)))}let re=(ne,ee,K,fe,ve,Ce,Ae,Be,Q=0)=>J(ne,Q?new la(Ce,Ae,Be,1,Q):new dt(Ce,Ae,Be),ee,K,fe,ve),he=(ne,ee,K,fe,ve,Ce,Ae,Be,Q)=>J(ne,np(Ce,Ae,Be,Q),ee,K,fe,ve),Y=(ne,ee,K,fe,ve,Ce,Ae,Be)=>J(ne,Oi(K,Ae,Be),ee,fe,ve,Ce);function te(ne,ee,K,fe,ve){Y(ne,e,[[ve,0],[ve,ve*.25],[ve*.72,ve*.55],[0,ve*.62]],ee,K,fe,14),he(ne,o,ee,K,fe+ve*.56,ve*1.25,ve*.2,ve*.2,ve*.05)}function ge(){re(U,o,0,.029,0,1.66,.058,.546,.02),re(U,e,0,.07,0,1.612,.03,.52,.013),re(U,g,0,.09,0,1.56,.009,.5),re(U,r,0,.128,0,1.58,.066,.505,.022),re(U,c,0,.44,-.042,1.344,.607,.372,.04),re(U,o,0,.421,.144,.997,.398,.034,.012);for(let ne=0;ne<7;ne++)he(U,r,0,.256+ne*.054,.164,.96,.022,.026,.008);for(let ne of[-1,1]){let ee=ne*.624,K=Eu(.235,.444,.09),fe=new Oe().makeRotationX(-Math.PI/2).setPosition(ee,.165,-.01);J(fe,Jn(K,[[0,.5],[0,0]]),l);for(let ve of[.03,.485])J(fe,Jn(K,kc(0,ve,.015,Math.PI/2,-Math.PI/2,5)),e);he(U,o,ee,.42,.211,.07,.4,.014,.006),he(U,g,ee,.42,.218,.018,.32,.006,.002);for(let ve of[.248,.592])he(U,e,ee,ve,.217,.052,.018,.014,.006)}re(U,o,0,.668,-.008,1.69,.05,.452,.018),re(U,e,0,.7,-.008,1.75,.034,.482,.015),re(U,r,0,.737,-.023,1.758,.05,.478,.02)}function we(ne,ee){let K=Or(_),fe=zr(_),ve=S?.265:.323,Ce=be=>{let Ie=-ve-be[1]*K;be[2]=fe*Ie,be[1]+=K*Ie};J(O,ua(oo(ne,-.058),.02,ee),l),J(O,Jn(ne,[[-.058,.02],[-.052,.0192],[-.048,.016],[-.046,.004]]),l),J(O,Jn(ne,[[-.046,.006],[-.034,.006]]),o),J(O,Jn(ne,kc(-.04,.008,.006,Math.PI,0,4)),t),J(O,Jn(ne,kc(-.008,.004,.027,Math.PI,-Math.PI/2,S?10:8)),e),J(O,Jn(ne,[[-.01,-.021],[-.01,-.05],[-.01,-.3]],(be,Ie)=>{Ie===2&&Ce(be)}),l);let Ae=ua(oo(ne,-.01).reverse()),{position:Be}=Ae.attributes,Q=[0,0,0];for(let be=0;be<Be.count;be++)Q[0]=Be.getX(be),Q[1]=Be.getY(be),Ce(Q),Be.setXYZ(be,...Q);Ae.index.array.reverse(),Ae.computeVertexNormals(),J(O,Ae,r)}function xe(ne,ee,K){let fe=Eu(ne+.034,ee+.034,.02);J(O,Jn(fe,[[-.017,.0065],[-.0155,.0125],[-.012,.0145],[-.0075,.0125]]),a,0,K),J(O,Jn(fe,[[-.0075,.0125],[-.004,.027],[.001,.0315],[.009,.0315],[.0145,.027],[.017,.018]]),e,0,K),J(O,ua(oo(fe,0),.005),o,0,K);let ve=qM(ne,ee);return ve.mesh.applyMatrix4(X.makeTranslation(0,K,.0075).premultiply(O)),N.add(ve.mesh),{...ve,hole:oo(fe,.008).map(Ce=>Ce.setY(Ce.y+K))}}function Re(ne,ee,K,fe,ve){let Ce=De=>De.map(([Xe,$e])=>[Xe*ve,$e*ve]),Ae=(De,Xe,$e=S?44:28)=>Y(ne,De,Ce(Xe),ee,K,fe,$e);Ae(o,[[.163,.012],[.162,.019],[.156,.021],[.151,.018]]),Ae(e,[[.153,.012],[.152,.024],[.148,.032],[.142,.036],[.136,.036],[.131,.032],[.1285,.024],[.128,.006]]),Ae(o,[[.128,.006],[.127,-.026],[.09,-.026]]),Ae(m,[[.1235,-.012],[.122,.002],[.117,.007],[.1105,.007],[.1065,.002],[.105,-.012]]);let Be=new $n,Q=3;Be.getPoint=(De,Xe=new H)=>Xe.set(.1015*ve*zr(De*Q*tr),.1015*ve*Or(De*Q*tr),ve*(-.008+.034*De)),J(ne,new Ki(Be,S?54:36,.0021*ve,4),t,ee,K,fe,2,De=>ht.clamp((De/ve+.008)/.034,0,1));let be=(De,Xe,$e=S?44:28)=>J(ne,Oi(Ce(Xe),$e),De,ee,K,fe,1);be(o,[[.092,-.016],[.092,.026],[.0985,.029]]),be(e,[[.0985,.029],[.0985,.038],[.0965,.0435],[.092,.0455],[.0885,.0445],[.0865,.0395]]),be(u,[[.0865,.0395],[.05,.0368],[0,.0365]]);let Ie=[],Ne=De=>{let Xe=De*tr/16,$e=De%2?.029:De%4?.058:.081;return[$e*ve*Or(Xe),$e*ve*zr(Xe),.0385*ve]};for(let De=0;De<16;De++)Ie.push(0,0,.0615*ve,...Ne(De+1),...Ne(De));let Te=new Ye;Te.setAttribute("position",new Pe(Ie,3)),Te.computeVertexNormals(),J(ne,Te,d,ee,K,fe,1),be(e,[[.0115,.054],[.0112,.0598],[.0095,.061],[0,.061]],20);let Ee=new H(0,0,1).transformDirection(ne),Le=new H(ee,K,fe+.061*ve).applyMatrix4(ne).add(N.position);return p[E]={point:Le,normal:Ee,travel:.0135*ve},L.value.set(Le.x-w,Le.y,Le.z-T,0),F.value=.125*ve,WM(ee,K,.1535*ve,48)}function ke(){let ne=new Oe().makeRotationY(Math.PI/2).setPosition(0,.243,.108).premultiply(O);J(ne,Oi([[.049,-.262],[.049,.262]],32),h);for(let ee of[-1,1]){let K=new Oe().makeRotationY(ee*Math.PI/2).setPosition(ee*.3,.243,.108).premultiply(O);J(K,Oi([[.05,-.05],[.058,-.049],[.0635,-.044],[.065,-.036],[.063,-.03],[.058,-.027],[.058,-.023],[.066,-.02],[.069,-.012],[.069,.002],[.066,.01],[.06,.013],[.06,.018],[.0665,.021],[.0675,.03],[.063,.044],[.052,.056],[.034,.064],[0,.066]],28),e),he(O,e,ee*.3,.238,.052,.082,.118,.088,.02),he(O,o,ee*.3,.23,.021,.108,.15,.018,.008),te(O,ee*.3,.196,.096,.0125);for(let[fe,ve]of[[.734,-.161],[.688,-.29],[.548,.087]])te(O,fe*ee,ve,.02,.019)}}function B(){let ne=new Oe().makeRotationX(-Math.PI/2).setPosition(.69,0,-.1);Y(ne,r,[[.112,.74],[.1,.9],[.076,1.05],[.07,1.2]],0,0,0,32),Y(ne,e,[[.07,1.19],[.08,1.2],[.082,1.212],[.076,1.222]],0,0,0,32),Y(ne,i,[[.074,1.22],[.084,1.25],[.112,1.285],[.146,1.312],[.15,1.322]],0,0,0,32),Y(ne,g,[[.148,1.322],[.148,1.334]],0,0,0,32),Y(ne,e,[[.152,1.332],[.166,1.34],[.169,1.35],[.166,1.36],[.158,1.366]],0,0,0,32),Y(ne,r,[[.158,1.364],[.16,1.38],[0,1.38]],0,0,0,32)}let q=new H(0,.45,-.05),j=[];function ie(ne,ee){let K=ne*.236,fe=1.402,ve=-.13,Ce=(Le,De,Xe)=>Y(U,Le,De,K,fe,ve,40,Xe);Ce(i,[[0,-.06],[.17,-.06],[.177,-.054],[.178,-.046]]),Ce(l,[[.174,-.048],[.174,.02]],7),Ce(e,[[.173,.016],[.182,.019],[.187,.027],[.187,.036],[.181,.044],[.171,.047],[.162,.043],[.158,.034]]),Ce(l,[[.16,.034],[.143,.037],[.126,.034]],14),Ce(e,[[.128,.033],[.125,.039],[.12,.039],[.1165,.033],[.116,.008]]),Ce(o,[[.116,.01],[.116,-.032],[.1,-.034],[.098,-.03],[.08,-.03],[.078,-.034],[0,-.034]]);for(let Le=0;Le<8;Le++){let De=(Le+.5)*tr/8;Y(U,t,[[.0065,0],[.006,.004],[0,.006]],K+.143*zr(De),fe+.143*Or(De),ve+.036,8)}let Ae=.036,Be=-.06;Y(U,i,[[.057,-.03],[.057,-.02],[.054,-.018],[.05,-.02],[.05,-.03]],K,fe+Ae,ve,32);let Q=new bt(Array.from({length:16},(Le,De)=>{let Xe=De%2?.021:.045;return new Me(Xe*Or(De*tr/16),Xe*zr(De*tr/16))}));J(U,new Pr(Q),v,K,fe+Ae,ve-.027);let be=new bt,Ie=Math.asin(.086/.116);be.absarc(0,0,.116,Math.PI+Ie,tr-Ie),be.closePath(),J(U,new bn(be,{depth:.012,bevelEnabled:!1,curveSegments:14}),e,K,fe,ve-.002);function Ne(Le,De){let Xe=new bt,$e=Math.PI/2-Le*Math.PI/2,yt=.82;Xe.absarc(0,0,.074,$e-yt,$e+yt),Xe.absarc(0,0,.0515,$e+yt,$e-yt,!0);let Rt=new bn(Xe,{depth:.01,curveSegments:10,bevelSize:.0015,bevelThickness:.0025,bevelSegments:1});J(U,Rt,s,K,fe+Ae,ve-.02,De)}Ne(-1,ee),Ne(1,ee+1);let Te=Le=>(De,Xe,$e=0,yt=0,Rt=0)=>J(U,De,Xe,q.x+$e,q.y+yt,q.z+Rt,Le),Ee=Te(ee+2);Ee(Oi([[.051,0],[.051,.008],[.048,.011],[0,.011]],32),r);for(let Le of[-.024,0,.024])Ee(np(2*Math.sqrt(.045**2-Le*Le),.013,.008,.003),e,0,Le,.013);["A","B"].forEach((Le,De)=>{let Xe=Te(ee+3+De),$e=Array.from({length:42},(yt,Rt)=>{let ti=Rt*tr/42,ni=Rt%3?.0465:.0445;return{x:ni*zr(ti),y:ni*Or(ti),nx:zr(ti),ny:Or(ti)}});Xe(Jn($e,[[-.002,.013],[0,.011],[0,0]]),e),Xe(Oi([[.0448,.0128],[.042,.0145],[.038,.0145],[.0365,.0125],[.036,.009]],36),t),Xe(Oi([[.036,.009],[0,.009]],36),Ct(4860439,.5,.8,3)),Xe(w1(Le,.043),t,0,0,.0105)}),j.push({held:new H(K,fe+Ae,ve-.016).sub(q),spent:new H(K,fe+Be,ve-.019).sub(q),barred:new H(K,fe+Ae,ve-.024).sub(q),first:ee})}function $(ne,ee){let K=ne*.269,fe=.364,ve=new bt;ve.moveTo(.03,1.175).lineTo(.03,1.36).quadraticCurveTo(.03,1.43,.1,1.43).bezierCurveTo(.18,1.43,.235,1.385,.235,1.3).lineTo(.235,1.175).closePath();let Ce=fa(ve,8),Ae=new Oe().makeRotationY(Math.PI/2).setPosition(K,0,0);J(Ae,Jn(Ce,[[0,fe/2],[0,-fe/2]]),l);for(let Te of[-1,1]){let Ee=new Oe().makeRotationY(Te*Math.PI/2).setPosition(K+Te*fe/2,0,0),Le=Te>0?Ce:fa(new bt(Ce.map(De=>new Me(-De.x,De.y))),1);J(Ee,ua(oo(Le,-.012),.004),l),J(Ee,Jn(Le,kc(-.004,0,.011,Math.PI,0,6)),e)}let Be=Eu(.336,.148,.02),Q=new Oe().makeTranslation(K,1.292,-.03);J(Q,Jn(Be,[[-.012,.001],[-.008,.009],[0,.012],[.007,.008],[.01,-.002]]),e),J(Q,ua(oo(Be,-.008),.002),o);let be=new Oe().makeRotationX(-.72).setPosition(K,1.247,.012);re(be,r,0,0,-.006,.33,.17,.012,.004);for(let Te of[-1,1])re(be,e,Te*.167,-.004,.005,.012,.172,.034,.005);he(be,e,0,-.086,.008,.346,.018,.036,.008);for(let Te of[-1,1])he(be,i,Te*.11,.005,.0015,.012,.13,.005,.002);let Ie=(Te,Ee,Le,De)=>{Ee.applyMatrix4(De??new Oe),J(U,Ee,Le,q.x,q.y,q.z,Te)},Ne=new Oe().makeRotationX(-.72);for(let Te=0;Te<6;Te++)Ie(ee,np(.318,.02,.008,.003),Te%5?r:e,new Oe().makeRotationX(.3).setPosition(0,.056-Te*.0225,0));["A","B"].forEach((Te,Ee)=>{let Le=new Mt(.25,.2,1,10),{position:De}=Le.attributes;for(let yt=0;yt<De.count;yt++){let Rt=De.getY(yt)/.1;De.setZ(yt,.006+.012*Math.max(0,Rt)**2)}Le.computeVertexNormals();let Xe=Le.clone();Xe.index.array.reverse(),Xe.computeVertexNormals(),Ie(ee+1+Ee,Le,f,Ne),Ie(ee+1+Ee,Xe,f,Ne);let $e=(yt,Rt,ti,ni=c)=>Ie(ee+1+Ee,yt.translate(Rt,ti,.007),ni,Ne);$e(w1(Te,.1,!1),-.058,-.018);for(let[yt,Rt,ti]of[[.052,.012,.092],[.052,-.012,.092],[.036,-.036,.06]])$e(new dt(ti,.008,.002),yt,Rt);$e(Oi([[.017,0],[.017,.003],[0,.004]],16),.082,-.052,e)}),j.push({door:new H(K,1.292,-.022).sub(q),paper:new H(K,1.258,.016).sub(q),first:ee})}function ce(){for(let ne of[-1,1]){let ee=ne*.668;if(J(O,Jn(Eu(.236,.3,.02),kc(0,.02,.007,Math.PI,0,5)),e,ee,-.045),E==="gate"){for(let K of[-1,1]){let fe=ee+K*.052;he(O,o,fe,.002,.024,.07,.16,.02,.009),Y(O,i,[[.024,.03],[.023,.044],[.017,.05],[0,.05]],fe,-.012,0,20),he(O,t,fe,.016,.064,.017,.082,.02,.007)}for(let K=0;K<5;K++)Y(O,K===2?e:r,[[.0135,.018],[.013,.028],[0,.03]],ee+(K-2)*.041,-.138,0,12)}else for(let K=0;K<3;K++)for(let fe of[-1,1]){let ve=ee+fe*.053,Ce=.048-K*.092;he(O,h,ve,Ce,.024,.094,.08,.022,.006),he(O,e,ve,Ce-.014,.042,.036,.012,.018,.005),he(O,o,ve,Ce+.018,.0355,.05,.015,.002,.001)}for(let K of[-.222,.148])te(O,ne*.772,K,.02,.012)}}ge();let oe=new bt,le;if(S){oe.moveTo(-.77,-.4).lineTo(.77,-.4).quadraticCurveTo(.873,-.4,.873,-.4+.109).lineTo(.873,-.178).bezierCurveTo(.873,-.015,.728,-.033,.637,.14).bezierCurveTo(.532,.34,.464,.397,.256,.397).lineTo(-.256,.397).bezierCurveTo(-.464,.397,-.532,.34,-.637,.14).bezierCurveTo(-.728,-.033,-.873,-.015,-.873,-.178).lineTo(-.873,-.4+.109).quadraticCurveTo(-.873,-.4,-.77,-.4),le=xe(1.16,.178,-.222);let ee=Re(O,0,.054,0,.85);we(fa(oe,10),[le.hole,ee]),ke(),B()}else{oe.moveTo(-.77,-.298).lineTo(.77,-.298).quadraticCurveTo(.873,-.298,.873,-.298+.109).lineTo(.873,.215-.12).quadraticCurveTo(.873,.215,.75,.215).lineTo(-.75,.215).quadraticCurveTo(-.873,.215,-.873,.215-.12).lineTo(-.873,-.298+.109).quadraticCurveTo(-.873,-.298,-.77,-.298),le=xe(.94,.332,-.045),we(fa(oe,7),[le.hole]),ce();let K=new Oe().makeRotationX(_).setPosition(0,1.282,-.082);re(K,r,0,-.012,-.05,.16,.175,.1,.02),Re(K,0,0,.006,.46);for(let fe of[-1,1])E==="gate"?(ie(fe,fe<0?3:8),re(U,r,fe*.236,1.2,-.15,.2,.1,.1,.02)):$(fe,fe<0?3:6)}let me=new Ve(Hn(V),C);for(let ne of V)ne.dispose();N.add(me),n.add(N);let{normal:Se,travel:D}=p[E],I=new H(3.4,.92,-.3),G=new H,Z=1/0,se=!1;function W(){let ne=se?0:ep(Z),ee=se?+(Z<fr):tp(Z);P.value[1].copy(Se).multiplyScalar(-D*ne),P.value[2].copy(P.value[1]),k.value.copy(G).lerp(I,ee),L.value.w=.12+.5*ee}function ue(ne,ee){ee?P.value[ne].copy(ee):P.value[ne].set(0,0,0)}function ae(ne,ee,K){let ve=zM(E,ne,ee,E===K);le.paint(ve,S),ve.lit?G.set(1.5,.3,-.13):G.set(.05,.22,.27),W(),j.forEach((Ce,Ae)=>{let Be=ve.lanes&&ee[Ae],{first:Q}=Ce;if(E==="gate"){let be=S1(Be,ne.row),Ie=be==="free"?.02:0;P.value[Q].set(-Ie,0,0),P.value[Q+1].set(Ie,0,0),ue(Q+2,be==="spent"&&Ce.barred);for(let[Ne,Te]of["A","B"].entries())ue(Q+3+Ne,Be?.slot===Te&&Ce[be])}else{ue(Q,(!Be||Be.receipt==="Pending")&&Ce.door);for(let[be,Ie]of["A","B"].entries())ue(Q+1+be,Be?.receipt===Ie&&Ce.paper)}})}return{update:ae,press(ne,ee){return Z<fr?!1:(se=ee,Z=ne||ee?0:gs,W(),!0)},tick(ne){Z!==1/0&&(Z+=ne,Z>=fr&&(Z=1/0),W())}}}let x={main:y("main",0,-.28),gate:y("gate",-4,-5.28),archive:y("archive",4,-5.28)},b=Object.values(x);function M(E,w,T){for(let S of b)S.update(E,w,T)}function R(E,w=!1,T=!1){return Object.hasOwn(x,E)&&x[E].press(w,T)}function A(E){for(let w of b)w.tick(E)}return M({scene:"deck"},[],"main"),{update:M,press:R,tick:A,anchors:p}}var sp=Math.PI*2,{sin:vs,cos:zc}=Math,Su=166,{smoothstep:Tu,lerp:Hc}=ht,A1=(n,e,t)=>new H(n,e,t);function Vc(n,e,t,i=!1,r=1){let s=[],o=[],a=[];for(let l=0;l<=e;l++)for(let h=0;h<=n;h++){let u=t(h/n,l/e);if(s.push(u.x,u.y,u.z),o.push((u.z-.3*u.x)*r/1e3,(u.y+.3*u.x)*r/1e3),!h||!l)continue;let d=s.length/3-1,f=d-n-2,g=i?d-1:f+1,v=i?f+1:d-1;a.push(f,g,d,f,d,v)}let c=new Ye;return c.setAttribute("position",new Pe(s,3)),c.setAttribute("uv",new Pe(o,2)),c.setIndex(a),c.computeVertexNormals(),c.userData.mapped=!0,c}function R1(n){let e=ip(),{gaze:t,lamp:i}=e.ware,r=Ct(15246920,.22,1,3),s=Ct(16303212,.16,1,3),o=Ct(9589290,.34,1,3),a=Ct(264206,.4),c=Ct(532570,.1,0,1),l=Ct(15785144,.16,0,2),h=Ct(16777215,.5,0,5),u=Ct(16777215,.1,0,6),d=[],f=(w,T)=>(d.push(rp(T,w)),T);function g(w,T){f(w,Oi(T,48).rotateX(-Math.PI/2))}function v(w,T,S=40){f(w,Oi(T,S).translate(0,Su,0))}function m(w,T,S,C=r){let P=Array.from({length:S+1},(L,F)=>w(F/S));f(C,new Ki(new ai(P),S,T,5))}g(a,[[156,0],[156,6],[148,10]]),g(r,[[153,4],[157,8],[157,15],[152,20],[143,22]]),g(o,[[144,20],[139,31],[128,36]]),g(r,[[131,34],[129,40],[122,43],[115,41],[113,35]]),g(a,[[114,37],[112,32],[84,32]]),g(h,[[109,32],[108,37],[104,39],[94,39],[90,37],[89,32]]),g(r,[[86,31],[85,44],[80,50],[70,54],[60,52],[40,46]]);let p=w=>172-84*w**1.4;function _(w){return w<.34?120*Math.sqrt(1-((.34-w)*2.62)**2):120*Math.max(0,1-((w-.34)/.66)**1.9)**.84}function y(w,T,S=0){let C=_(w)+S*Math.min(1,(1-w)*6);return A1(C*vs(T),p(w)+C*1.03*zc(T),112-345*w)}let x=w=>Hc(1.18,.3,Tu(w,-.05,.9))+.16*vs(Math.PI*Math.min(1,w*1.7));f(c,Vc(22,20,(w,T)=>y(T,(2*w-1)*x(T),2.2),!0,2.1));let b=w=>w<.5?_(w):Hc(_(.5),16,Tu(w,.42,1.3));function M(w,T,S,C,P,L,F){let k=V=>{let U=Hc(T,S,V);return{s:U,r:b(U),a:Hc(C,P,V),w:L*vs(Math.PI*(.04+.96*V)**.62)**.8}},N=(V,U,O=0)=>{let{s:X,r:J,a:re,w:he}=k(V),Y=re+U*he/Math.max(J,34),te=J+F*(1-.6*V)+O;return A1(w*te*vs(Y),p(X)+te*1.03*zc(Y),112-345*X)};f(l,Vc(9,18,(V,U)=>N(U,2*V-1,8*Math.sqrt(Math.max(0,1-(2*V-1)**2))*(1-.5*U)),w>0)),f(l,Vc(2,10,(V,U)=>N(U,2*V-1,-2.5),w<0));for(let V of[-1,1])m(U=>N(U,V),1.9,18);m(V=>N(.05+.85*V,.1-.25*V,7.6*(1-.5*V)),.75,10,o)}for(let w of[-1,1]){let T=w>0;f(l,Vc(22,20,(C,P)=>y(P,w*Hc(x(P),Math.PI,C)),T)),m(C=>y(C*.96,w*x(C*.96),2),2.4,28),M(w,.4,1.3,1.7,2.02,27,5),M(w,.33,1.13,1.5,1.66,33,13),M(w,.27,.92,1.24,1.3,38,21);let S=(C,P)=>y(.24+.058*zc(sp*C)*P,w*(2.24+.13*vs(sp*C)*P),1.6);f(a,Vc(14,1,S,T)),m(C=>S(C,1),2,14);for(let C=-2;C<=2;C++){let P=Math.sqrt(1-(C/2.9)**2);m(L=>y(.24+.058*C/2.9,w*(2.24+.13*P*(2*L-1)),2),1.2,4)}}v(o,[[68,88],[69,108],[66,114]]),v(r,[[68,106],[71,111],[71,118],[67,124],[61,126],[56,123],[54,117],[53,109]]),v(a,[[54,114],[52,110],[49,110]]),v(s,[[50.5,108],[50,111.5],[47.5,111.5],[46.5,108]]);for(let w=0;w<12;w++){let T=w%3===0,S=new dt(T?2.6:1.6,T?7:4,2).translate(0,63.5,124.6);f(a,S.rotateZ(w*sp/12).translate(0,Su,0))}let R=Oi([[47.5,108.5],[38,111],[25,113],[12,114],[0,114.3]],40).translate(0,Su,0);for(let w=0;w<R.attributes.uv.count;w++){let{position:T,uv:S}=R.attributes;S.setXY(w,T.getX(w)/47.5,(T.getY(w)-Su)/47.5)}f(u,R);let A=new Ve(Hn(d),e);for(let w of d)w.dispose();A.name="Guide \u2022 charging perch",A.position.set(.69,1.38,-.38),A.rotation.y=-1.24,A.scale.setScalar(.001),A.castShadow=A.receiveShadow=!0,n.add(A);function E(w,T){let S=T?.alert??0,C=T?.dawn??.5;t.value.set(.16+.07*vs(w*.71)*vs(w*.36),.03+.035*vs(w*.91)-.05*S,.3+.07*Tu(C,.5,1)-.13*S+.008*zc(w*1.64),1+.25*Tu(C,.5,1));let P=.82+.1*zc(w*.8);i.value.set(1.3*P,.3*P,-.12*P)}return E(0),{update:E}}var Au=(n,e,t,i)=>[n,e,t,i].map(r=>Math.round(r*1e4)+0).join();function zi(n,e,t=0,i=0,r=0){return Array.from({length:n},(s,o)=>{let a=r+o*2*Math.PI/n;return[t+e*Math.cos(a),i+e*Math.sin(a)]})}function I1(n,e,t){let i=e/2/Math.cos(Math.PI/8),r=i*Math.sin(Math.PI/8)*Math.SQRT2,s=-n*e/2,o=[];for(let a=0;a<=n;a++){for(let c of[-.5,.5])o.push({points:zi(4,r,s+a*e,c*e)});a<n&&o.push({points:zi(8,i,s+(a+.5)*e,0,Math.PI/8),reach:2})}return C1(C1(Gc(o,t),-e/2,e/2),s,-s,0)}function Gc(n,e){let t=[];for(let{points:a,reach:c=1}of n){let l=a.length,h=a.map(([u,d],f)=>{let[g,v]=a[(f+1)%l],m=Math.hypot(g-u,v-d),p=(g-u)/m,_=(v-d)/m,y=Math.cos(e),x=Math.sin(e);return{x:(u+g)/2,y:(d+v)/2,ahead:[p*y-_*x,_*y+p*x],behind:[-p*y-_*x,-_*y+p*x]}});h.forEach((u,d)=>{let f=h[(d+c)%l],[g,v]=u.ahead,[m,p]=f.behind,_=((f.x-u.x)*p-(f.y-u.y)*m)/(g*p-v*m);t.push({points:[[u.x,u.y],[u.x+_*g,u.y+_*v],[f.x,f.y]],from:Au(u.x,u.y,g,v),to:Au(f.x,f.y,-m,-p),start:Au(u.x,u.y,-g,-v),end:Au(f.x,f.y,m,p)})})}let i=new Map;for(let a of t)i.set(a.from,[a,!1]),i.set(a.end,[a,!0]);let r=new Set;function s(a){let c=[],l;for(;;){let h=i.get(a);if(!h||r.has(h[0]))return{bends:c,last:l,closed:!!h};let[u,d]=h;r.add(u),c.push(u.points[1]),l=u.points[d?0:2],a=d?u.start:u.to}}let o=[];for(let a of t){if(r.has(a))continue;r.add(a);let c=s(a.to);if(c.closed&&c.bends.length){o.push({points:[a.points[1],...c.bends],closed:!0});continue}let l=s(a.start);o.push({closed:!1,points:[l.last??a.points[0],...l.bends.reverse(),a.points[1],...c.bends,c.last??a.points[2]]})}return o}function C1(n,e,t,i=1){let r=[];for(let{points:s,closed:o}of n){let a=u=>u[i]>e-1e-6&&u[i]<t+1e-6;if(o&&s.every(a)){r.push({points:s,closed:o});continue}let c=o?[...s,s[0]]:s;if(o){let u=s.findIndex(d=>!a(d));c=[...s.slice(u),...s.slice(0,u+1)]}let l=[],h=()=>{l.length>1&&r.push({points:l,closed:!1}),l=[]};for(let u=0;u<c.length;u++){let d=c[u],f=c[u+1];if(a(d)&&l.push(d),!f)break;let g=[e,t].map(v=>(v-d[i])/(f[i]-d[i])).filter(v=>v>1e-6&&v<1-1e-6).sort((v,m)=>v-m);for(let v of g)l.push([d[0]+v*(f[0]-d[0]),d[1]+v*(f[1]-d[1])]),l.length>1&&h();!g.length&&!a(f)&&h()}h()}return r}function Wc(n){let e=n.map(r=>({...r,crossings:[]})),t=[];e.forEach((r,s)=>{let o=r.points.length-(r.closed?0:1);for(let a=0;a<o;a++)t.push([s,a,r.points[a],r.points[(a+1)%r.points.length]])});for(let r=0;r<t.length;r++){let[s,o,a,c]=t[r],l=c[0]-a[0],h=c[1]-a[1];for(let u=r+1;u<t.length;u++){let[d,f,g,v]=t[u],m=v[0]-g[0],p=v[1]-g[1],_=l*p-h*m;if(Math.abs(_)<1e-9)continue;let y=g[0]-a[0],x=g[1]-a[1],b=(y*p-x*m)/_,M=(y*h-x*l)/_;if(b<1e-5||b>1-1e-5||M<1e-5||M>1-1e-5)continue;let R={at:o+b,strand:s},A={at:f+M,strand:d,other:R};R.other=A,e[s].crossings.push(R),e[d].crossings.push(A)}}for(let r of e)r.crossings.sort((s,o)=>s.at-o.at);let i=[];for(let r of e)if(!(!r.crossings.length||r.crossings[0].over!==void 0)){r.crossings[0].over=!0,i.push(r);for(let s of i){let o=s.crossings.findIndex(l=>l.over!==void 0);s.crossings.forEach((l,h)=>{if(l.over!==void 0)return;l.over=s.crossings[o].over===((h-o)%2===0),l.other.over===void 0&&(l.other.over=!l.over);let u=e[l.other.strand];i.includes(u)||i.push(u)});let a=s.crossings[o];a.other.over===void 0&&(a.other.over=!a.over);let c=e[a.other.strand];i.includes(c)||i.push(c)}i.length=0}return e}function XM(){let e=new Uint8Array(262144),t=317;function i(){return t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296-.5}for(let s=0;s<256;s++){let o=i()*36,a=s*Math.PI*2/256;for(let c=0;c<256;c++){let l=c*Math.PI*2/256,h=o+45*i(),u=Math.sin(3*l+Math.cos(5*a))*Math.sin(7*a+2*Math.sin(l)),d=4*(s*256+c);e[d]=128+h,e[d+1]=190+h+23*u,e[d+3]=255}}let r=new qt(e,256,256);return r.wrapS=r.wrapT=kt,r.magFilter=St,r.minFilter=Ft,r.generateMipmaps=!0,r.anisotropy=4,r.needsUpdate=!0,r}var Cu=`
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
`;function Iu(n,e=""){return n.replace("#include <lights_fragment_begin>",st.lights_fragment_begin.replace("#if ( NUM_DIR_LIGHTS > 0 )",`vec3 lampGlare = reflectedLight.directSpecular, lampWash = reflectedLight.directDiffuse;
#if ( NUM_DIR_LIGHTS > 0 )`).replace("getDirectionalLightInfo( directionalLight, directLight );",`
      getDirectionalLightInfo( directionalLight, directLight );
      directLight.color *= windowSun( vPlace, inverseTransformDirection( directLight.direction, viewMatrix ) );`).replace("#if ( NUM_RECT_AREA_LIGHTS > 0 )",e+`
#if ( NUM_RECT_AREA_LIGHTS > 0 )`))}function YM(n){let e=XM(),t=new ft({vertexColors:!0,metalness:1,roughness:1,roughnessMap:e,bumpMap:e,bumpScale:.3});return t.onBeforeCompile=i=>{Object.assign(i.uniforms,n),i.vertexShader=i.vertexShader.replace("void main() {",`
        attribute vec4 finish;
        varying vec4 vFinish;
        varying vec3 vPlace;
        void main() {
          vFinish = finish;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vPlace = (modelMatrix * vec4(transformed, 1.)).xyz;`),i.fragmentShader=Iu(i.fragmentShader.replace("void main() {",`
        uniform float service, siren, homing, daylight;
        uniform vec3 skylight, bounce;
        varying vec4 vFinish;
        varying vec3 vPlace;
        ${Cu}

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
        reflectedLight.directDiffuse = lampWash + (reflectedLight.directDiffuse - lampWash) * daylight;`).replace("windowSun( vPlace","hallSun( vPlace")},t}function ap({half:n,spring:e,radius:t,turn:i,apex:r},s=12,o=12,a=3){let c=n-t,l=Math.cos(i),h=Math.sin(i),u=c+t*l,d=e+t*h,f=-u,g=r-d,v=-(f*f+g*g)/(2*(f*l+g*h)),m=u-v*l,p=d-v*h,_=Math.atan2(r-p,-m),y=[];for(let x=0;x<=s;x++){let b=_+(i-_)*x/s;y.push({x:m+v*Math.cos(b),y:p+v*Math.sin(b),nx:Math.cos(b),ny:Math.sin(b)})}y[0].x=0;for(let x=1;x<=o;x++){let b=i*(1-x/o);y.push({x:c+t*Math.cos(b),y:e+t*Math.sin(b),nx:Math.cos(b),ny:Math.sin(b)})}for(let x=1;x<=a;x++)y.push({x:n,y:e*(1-x/a),nx:1,ny:0});return y}var op=(n,e)=>ap({half:n,spring:e-.86*n,radius:.62*n,turn:1.01,apex:e},4,5,1);function Ru(){let n=[],e=[],t=[],i=[],r=[],s=[];function o(m,p,_,y,x,b,M,R=1,A=1){n.push(p,_,y),e.push(x,b,M);let E=Math.abs(x),w=Math.abs(b),T=Math.abs(M);return E>=w&&E>=T?t.push(y,_):w>=T?t.push(p,y):t.push(p,_),i.push(m.r,m.g,m.b,R),r.push(m.metal,m.rough,m.service*A,m.siren),n.length/3-1}function a(m,p,_,y,x,b,M=1,R=1){let A=y[0]-p[0],E=y[1]-p[1],w=y[2]-p[2],T=x[0]-_[0],S=x[1]-_[1],C=x[2]-_[2],P=E*C-w*S,L=w*T-A*C,F=A*S-E*T,k=Math.hypot(P,L,F);if(k<1e-9)return;let N=P*b[0]+L*b[1]+F*b[2]<0,V=(N?-1:1)/k;P*=V,L*=V,F*=V;let U=(X,J)=>typeof X=="number"?X:X[J],O=o(m,...p,P,L,F,U(M,0),U(R,0));o(m,..._,P,L,F,U(M,1),U(R,1)),o(m,...y,P,L,F,U(M,2),U(R,2)),o(m,...x,P,L,F,U(M,3),U(R,3)),N?s.push(O,O+2,O+1,O,O+3,O+2):s.push(O,O+1,O+2,O,O+2,O+3)}function c(m,p,_,y=1,x=y,b=1,M=1){let R=n.length/3,A=null;p.forEach((E,w)=>{let T=_[w];if(o(m,...E,y,b),o(m,...T,x,M),!w)return;let S=p[w-1],C=_[w-1];if(A===null){let L=T[0]-S[0],F=T[1]-S[1],k=T[2]-S[2],N=C[0]-E[0],V=C[1]-E[1],U=C[2]-E[2],O=(F*U-k*V)*E[3]+(k*N-L*U)*E[4]+(L*V-F*N)*E[5];Math.abs(O)>1e-12&&(A=O<0)}let P=R+2*w;A?s.push(P-2,P+1,P,P-2,P-1,P+1):s.push(P-2,P,P+1,P-2,P+1,P-1)})}function l(m,p,_,y,x,b,M,R="",A=1){let E={r:[[_,y,b],[_,x,b],[_,x,M],[_,y,M],[1,0,0]],l:[[p,y,b],[p,y,M],[p,x,M],[p,x,b],[-1,0,0]],t:[[p,x,b],[p,x,M],[_,x,M],[_,x,b],[0,1,0]],b:[[p,y,b],[_,y,b],[_,y,M],[p,y,M],[0,-1,0]],f:[[p,y,M],[_,y,M],[_,x,M],[p,x,M],[0,0,1]],k:[[p,y,b],[p,x,b],[_,x,b],[_,y,b],[0,0,-1]]};for(let w in E)R.includes(w)||a(m,...E[w],A)}function h(m,p,_,y,x=8,b=!1){let M=[_[0]-p[0],_[1]-p[1],_[2]-p[2]],R=Math.hypot(...M);M.forEach((P,L)=>{M[L]=P/R});let A=Math.abs(M[1])>.9?[1,0,0]:[0,1,0],E=[M[1]*A[2]-M[2]*A[1],M[2]*A[0]-M[0]*A[2],M[0]*A[1]-M[1]*A[0]],w=1/Math.hypot(...E);E.forEach((P,L)=>{E[L]=P*w});let T=[M[1]*E[2]-M[2]*E[1],M[2]*E[0]-M[0]*E[2],M[0]*E[1]-M[1]*E[0]],S=[],C=[];for(let P=0;P<=x;P++){let L=Math.cos(P*2*Math.PI/x),F=Math.sin(P*2*Math.PI/x),k=[0,1,2].map(N=>L*E[N]+F*T[N]);S.push([p[0]+y*k[0],p[1]+y*k[1],p[2]+y*k[2],...k]),C.push([_[0]+y*k[0],_[1]+y*k[1],_[2]+y*k[2],...k])}if(c(m,S,C),b)for(let[P,L]of[[S,-1],[C,1]])for(let F=1;F<x-1;F+=2){let k=M.map(N=>N*L);a(m,P[0].slice(0,3),P[F].slice(0,3),P[F+1].slice(0,3),P[Math.min(F+2,x)].slice(0,3),k)}}function u(m,p,_,y){for(let x=1;x<m.length;x++){let b=m[x-1],M=m[x];if(!M.m)continue;let R=M.x-b.x,A=M.r-b.r,E=Math.hypot(R,A),w=[],T=[];for(let S=0;S<=y;S++){let C=Math.cos(S*2*Math.PI/y),P=Math.sin(S*2*Math.PI/y),L=[A/E,-R/E*P,-R/E*C];w.push([b.x,p+b.r*P,_+(b.z??0)+b.r*C,...L]),T.push([M.x,p+M.r*P,_+(M.z??0)+M.r*C,...L])}c(M.m,w,T,b.shade??1,M.shade??1,M.lit?.[0]??1,M.lit?.[1]??1)}}function d(m,p,_,{faces:y=[-1,1],scale:x=null}={}){for(let b of y){let[M,R]=_[0];for(let[A,E,w,T=1]of _.slice(1)){let S=A-M,C=E-R,P=Math.hypot(S,C),L=[],F=[];m.forEach((k,N)=>{let[V,U]=x?x(k,N):[1,1],O=k.x?k.nx:0,X=k.x?k.ny:1/k.ny,J=[-k.nx*C/P,-k.ny*C/P,b*S/P];L.push([k.x+M*V*O,k.y+M*V*X,p+b*R*U,...J]),F.push([k.x+A*V*O,k.y+A*V*X,p+b*E*U,...J])}),w&&c(w,L,F,T),M=A,R=E}}}function f(m,p,_,y,x,b){let M=p.length,R=C=>{let P=p[(C+M)%M],L=p[(C+1)%M],F=Math.hypot(L[0]-P[0],L[1]-P[1]);return[(P[1]-L[1])/F,(L[0]-P[0])/F]},A=p.map(([C,P,L=0],F)=>{let k=R(!_&&!F?0:F-1),N=R(!_&&F===M-1?F-1:F),V=k[0]+N[0],U=k[1]+N[1],O=Math.hypot(V,U);V/=O,U/=O;let X=x/2/Math.max(.34,V*N[0]+U*N[1]);return[[-1,0],[-.56,1],[.56,1],[1,0]].map(([J,re])=>y(C+J*X*V,P+J*X*U,re*(b+L)))}),[E,w]=p[0],T=y(E,w,0),S=y(E,w,1).map((C,P)=>C-T[P]);for(let C=0;C<(_?M:M-1);C++){let P=A[C],L=A[(C+1)%M];for(let F=0;F<3;F++)a(m,P[F],L[F],L[F+1],P[F+1],S)}}function g(m,p,_,y,x,b){for(let{points:M,closed:R,crossings:A}of p){let E=[],w=M.length-(R?0:1);for(let T=0;T<w;T++){let[S,C]=M[T],[P,L]=M[(T+1)%M.length],F=.72*y/Math.hypot(P-S,L-C);E.push([S,C,0]);let k=0;for(let{at:N,over:V}of A){if(Math.floor(N)!==T)continue;let U=N-T,O=V?b:-b;for(let X of[Math.max(U-F,k+.02),Math.min(U+F,.985)])X<=k||(E.push([S+X*(P-S),C+X*(L-C),O]),k=X)}}R||E.push([...M.at(-1),0]),f(m,E,R,_,y,x)}}function v(){let m=new Ye,p=n.length/3,_=new Int8Array(4*p);for(let b=0;b<p;b++)for(let M=0;M<3;M++)_[4*b+M]=Math.round(127*e[3*b+M]);let y=new Uint16Array(4*p),x=new Uint8Array(4*p);for(let b=0;b<4*p;b++)y[b]=65535*i[b]+.5,x[b]=255*Math.min(1,r[b])+.5;return m.setIndex(s),m.setAttribute("position",new Pe(n,3)),m.setAttribute("normal",new et(_,4,!0)),m.setAttribute("uv",new Pe(t,2)),m.setAttribute("color",new et(y,4,!0)),m.setAttribute("finish",new et(x,4,!0)),m}return{face:a,strip:c,box:l,rod:h,turned:u,sweep:d,strap:f,weave:g,finish:v}}function P1(n){let e=new vt;e.name="Perch \u2022 observation gallery";let t={service:{value:1},siren:{value:0},homing:{value:0},daylight:{value:.3},skylight:{value:new Ue},bounce:{value:new Ue}},i=YM(t),r=(B,q,j,ie=0,$=0)=>{let{r:ce,g:oe,b:le}=new Ue(B);return{r:ce,g:oe,b:le,metal:q,rough:j,service:ie/8,siren:$}},s=r(329999,.3,.74),o=r(1713202,.5,.5),a=r(923169,.42,.58),c=r(3556954,.7,.4),l=r(666211,.3,.36),h=r(14721098,.94,.28),u=r(9328176,.85,.4),d=r(16754243,.2,.4,.5),f=r(16752955,.1,.4,4.6),g=r(8117478,.1,.4,1.1),v=r(2821385,.2,.3,0,1),m=(B,q=16752955)=>r(q,.1,.5,B),p={half:7.42,spring:3.6,radius:1.6,turn:1.45,apex:5.57},_=ap(p,14,12,2),x=ap({half:7.74,spring:2.3,radius:2.9,turn:1.309,apex:6.05},14,14,5),b=B=>{let q=1;for(;q<x.length-1&&x[q].x<B;)q++;let j=x[q-1],ie=x[q];return j.y+(ie.y-j.y)*(B-j.x)/(ie.x-j.x)+.22},M={rise:.66,run:.92,width:Math.hypot(.66,.92)};function R(B,q,j){let ie=q/M.width,$=-j*M.run/M.width;return[B.x+(M.rise*ie+$)*B.nx,B.y+(M.rise*ie+$)*B.ny,-7.42+M.run*ie+j*M.rise/M.width]}let A=Ru(),E=Ru(),w=Ru(),T=Ru();function S(){let B=r(16754243,.2,.4,.3);E.sweep(_,-7.7,[[.02,0],[.02,.046,s],[.008,.058,u],[.008,.084,B],[-.006,.1,h],[-.004,.15,a],[.012,.18,u],[0,.2,h],[0,.225,h],[.02,.245,u],[.02,.28,s],[.075,.28,s],[.088,.292,h],[.104,.292,h],[.115,.28,u],[.62,.28,a]]);let q=_.filter($=>$.y>3.6);for(let[$,ce,oe,le,me]of[[0,.05,u,0,.035],[.05,.085,h,.035,.035],[.085,.12,u,.035,0],[.12,.2,s,0,0],[.2,.214,h,.006,.006],[.214,.93,a,0,0],[.93,.944,h,.006,.006],[.944,1.02,s,0,0],[1.02,1.06,u,0,.04],[1.06,1.1,h,.04,.04],[1.1,1.132,u,.04,0]]){let Se=(D,I)=>q.map(G=>{let Z=(me-le)/(ce-$),se=M.rise/M.width,W=M.run/M.width,ue=1/Math.hypot(1,Z),ae=-Z*ue;return[...R(G,D,I),G.nx*(ae*se-ue*W),G.ny*(ae*se-ue*W),ae*W+ue*se]});E.strip(oe,Se($,le),Se(ce,me))}let j=[],ie=[];for(let $ of q){let[ce,oe]=R($,M.width,0);j.push([ce,oe,-6.47,0,0,-1]),ie.push([ce,Math.min(oe,ce<5.85?b(ce):5.2),-6.47,0,0,-1])}E.strip(s,j,ie);for(let $ of[4.35,5.5]){let ce=q.findIndex(me=>me.x>$),oe=q[ce],le=(me,Se,D)=>R({x:oe.x+me*oe.ny,y:oe.y-me*oe.nx,nx:oe.nx,ny:oe.ny},Se,D);E.strap(u,[[-.27,.566],[.27,.566]],!1,le,.15,.03),E.strap(f,[[-.21,.566],[.21,.566]],!1,le,.045,.042)}}function C(){let{half:ie,spring:$,radius:ce,turn:oe,apex:le}=p,me=ie-ce+ce*Math.cos(oe),Se=$+ce*Math.sin(oe),D=-(me*me+(le-Se)**2)/(2*((le-Se)*Math.sin(oe)-me*Math.cos(oe))),I=me-D*Math.cos(oe),G=Se-D*Math.sin(oe),Z=(ee,K,fe)=>{let ve=(Math.abs(ee)-I)/D,Ce=Math.sqrt(1-ve*ve);return R({x:ee,y:G+D*Ce,nx:Math.sign(ee)*ve,ny:Ce},K+.566,fe)},se=[0,-.81,.58],W=ee=>Math.abs(ee)<2.94?.5:.5*(3.48-Math.abs(ee))/(3.48-2.94),ue=[-3.48,-2.94,-2.2,-1.47,-.73,0,.73,1.47,2.2,2.94,3.48];for(let ee=1;ee<ue.length;ee++){let K=ue[ee-1],fe=ue[ee];A.face(l,Z(K,-W(K),.012),Z(fe,-W(fe),.012),Z(fe,W(fe),.012),Z(K,W(K),.012),se)}let ae=(ee,K,fe)=>Z(ee,K,fe+.012),ne=[[-2.94,-.5],[0,-.5],[2.94,-.5],[3.48,0],[2.94,.5],[0,.5],[-2.94,.5],[-3.48,0]];A.strap(h,ne,!0,ae,.05,.062),A.strap(u,ne.map(([ee,K])=>[ee*.985,K*.885]),!0,ae,.016,.022),A.weave(h,Wc(I1(7,.84,1.12)),(ee,K,fe)=>ae(ee,1.05*K,fe),.042,.036,.016);for(let ee of[-1,1])A.strap(u,[[ee*2.955,-.445],[ee*2.955,.445]],!1,ae,.03,.058);for(let ee=-3;ee<=3;ee++){let K=zi(8,ee?.062:.078,ee*.84,0,Math.PI/8);A.strap(ee?u:h,K,!0,ae,.022,.03),A.face(ee?d:g,...[1,3,5,7].map(fe=>ae(...K[fe],.012)),se)}for(let ee of[-1,1])A.strap(h,zi(4,.1,ee*3.16,0),!0,ae,.024,.03)}function P(){A.box(a,-7.5,7.5,0,.284,-8.1,-7.57,"bk"),A.box(c,-7.5,7.5,.262,.312,-8.12,-7.545,"k"),A.box(h,-7.5,7.5,.292,.311,-7.545,-7.522,"k");for(let B=-6;B<=6;B++){let q=B*1.18;A.box(o,q-.55,q+.55,.055,.235,-7.57,-7.525,"kb"),A.box(u,q-.16,q+.16,.1,.18,-7.525,-7.5,"k"),A.box(f,q-.132,q+.132,.122,.158,-7.5,-7.485,"k")}for(let[B,q,j,ie]of[[.99,.038,h,20],[.923,.016,u,8],[.48,.017,c,8]])A.rod(j,[-7.78,B,-7.35],[7.78,B,-7.35],q,ie);for(let B=-5;B<=5;B++){let q=B*1.516;A.rod(o,[q,0,-7.35],[q,.982,-7.35],.032,8);for(let[j,ie,$,ce]of[[0,.035,.11,a],[.035,.1,.066,c],[.14,.026,.07,h],[.87,.1,.046,u]])A.rod(ce,[q,j,-7.35],[q,j+ie,-7.35],$,10,j<.87);A.rod(u,[q-.058,.99,-7.35],[q+.058,.99,-7.35],.048,14);for(let j of[-1,1])A.rod(h,[q+j*.046,.99,-7.35],[q+j*.067,.99,-7.35],.052,16,!0)}}function L(B,q,j){let ie=({y:$,x:ce})=>{let oe=Math.exp(-((($-4.3)/1.25)**2)),le=Math.max(0,1-$/.9);return[.86+.75*oe*(ce>4?1:0)+.1*le,1+.28*le*le-.2*Math.max(0,1-ce/7)]};if(B.sweep(x,q,[[.055,0],[.055,.042,s,.5],[.012,.056,u],[0,.07,h],[0,.088,h],[.012,.1,u],[.012,.2,o],[.045,.252,c],[.05,.262,h],[.07,.262,h],[.08,.25,s,.5],[.1,.25,s,.5],[.108,.268,u],[.36,.268,o],[.372,.25,s,.5],[.392,.25,h],[.402,.232,s,.5],[.72,.2,a,.7]],{scale:ie}),B.box(u,7.735,7.8,.92,2.2,q-.058,q+.058,"r"),B.box(f,7.726,7.74,1,2.12,q-.017,q+.017,"r"),B.box(c,7.7,8.05,0,.13,q-.4,q+.4,"br"),B.box(h,7.712,8.05,.13,.152,q-.385,q+.385,"br"),!!j)for(let $=1;$<x.length;$++){let ce=x[$-1],oe=x[$],le=Math.hypot(oe.x-ce.x,oe.y-ce.y),me=Math.max(1,Math.round(le/.42));for(let Se=0;Se<me;Se++){let D=(Se+.16)/me,I=(Se+.84)/me;if(ce.y+(oe.y-ce.y)*D<.3)continue;let[G,Z]=ie(ce),[se,W]=ie(oe);for(let ue of[-1,1]){let ae=(ee,K)=>{let fe=G+(se-G)*ee,ve=Z+(W-Z)*ee,Ce=ce.nx+(oe.nx-ce.nx)*ee,Ae=ce.ny+(oe.ny-ce.ny)*ee;return[ce.x+(oe.x-ce.x)*ee+K*fe*Ce,ce.y+(oe.y-ce.y)*ee+K*fe*Ae,q+ue*(.268*ve+.006)]},ne=.1/le;B.face(v,ae(D,.17),ae(I,.17),ae(I+ne,.235),ae(D+ne,.235),[0,0,ue])}}}}let F=[[0,0],[.02,.3],[.09,.58],[.24,.82],[.5,1]];function k(B,q,j,ie){let $=(j-q)/ie,ce=.28,oe=.27,le=m(2.6,3021586);for(let me=0;me<3;me++){let Se=7.98-me*oe,D=Se-oe,I=3.2+me*ce,G=I+ce,Z=W=>Se-oe*(1-Math.sqrt(Math.max(0,1-W*W))),se=me%2?ie+1:ie;for(let W=0;W<se;W++){let ue=q+(W-me%2/2)*$;for(let ae of[0,1]){let ne=ee=>Math.min(j,Math.max(q,ue+(ae?1-ee:ee)*$));if(!(Math.abs(ne(0)-ne(.5))<1e-6)){for(let ee=1;ee<F.length;ee++){let[K,fe]=F[ee-1],[ve,Ce]=F[ee],Ae=I+fe*ce*.93,Be=I+Ce*ce*.93;B.face(le,[D,Ae,ne(K)],[D,Be,ne(ve)],[Z(Ce),Be,ne(.5)],[Z(fe),Ae,ne(.5)],[-1,.2,0],[1,1,.5,.5],[.06,.06,(1-Ce)**2,(1-fe)**2]),B.face(o,[D,Ae,ne(K)],[D,Be,ne(ve)],[D,G,ne(ve)],[D,G,ne(K)],[-1,0,0],[.7,.7,1,1]);let Q=be=>be-.055*(1-be);K&&B.face(u,[D-.004,Ae,ne(K)],[D-.004,Be,ne(ve)],[D-.004,Be+.016,ne(Q(ve))],[D-.004,Ae+.008,ne(Q(K))],[-1,0,0])}B.face(le,[D,I,ne(0)],[Se,I,ne(.5)],[Se,I,ne(0)],[Se,I,ne(0)],[0,-1,0],.8,[.1,.5,.3,.3]),!ae&&ne(0)>q&&B.box(h,D-.012,D+.016,I-.02,I+.03,ne(0)-.012,ne(0)+.012,"r")}}}}}function N(B,q,j,ie,$){k(B,q,j,ie),B.box(o,7.1,8.42,4.04,4.16,q,j,"r"),B.box(h,7.088,7.1,4.16-.034,4.16-.012,q,j,"r"),B.box(u,7.088,7.1,4.052,4.064,q,j,"r");let oe=Math.max(2,Math.round((j-q)/.82));for(let I=0;I<=oe;I++){let G=q+.05+(j-q-.1)*I/oe;B.rod(c,[7.16,4.16,G],[7.16,4.16+.92,G],.015,6),B.box(u,7.125,7.195,4.16,4.16+.04,G-.035,G+.035,"b"),I&&I%2&&B.box(f,7.078,7.09,4.082,4.108,G-.12,G+.12,"r")}for(let[I,G,Z]of[[.92,.024,h],[.62,.011,u],[.32,.011,u]])B.rod(Z,[7.16,4.16+I,q+.03],[7.16,4.16+I,j-.03],G,6);B.face(a,[8.34,4.16,q],[8.34,4.16,j],[8.34,6.4,j],[8.34,6.4,q],[-1,0,0]);let le=Math.max(2,Math.round((j-q)/.8));for(let I=1;I<le;I++){let G=q+(j-q)*I/le;Math.abs(G-$)>.55&&B.box(o,8.28,8.34,4.16,6.2,G-.03,G+.03,"rb")}let me=op(.36,1.72),Se=m(1),D=I=>.06+.78*(I/1.72)**2;for(let I of[-1,1])for(let G=1;G<me.length;G++){let Z=me[G-1],se=me[G],W=(ue,ae,ne)=>[ae,4.16+ue.y+ne*(ue.x?ue.ny:1),$+I*(ue.x+(ue.x?ne*ue.nx:0))];for(let[ue,ae]of G===me.length-1?[[0,.33],[.33,.66],[.66,1]]:[[0,1]]){let ne={...Z,y:se.y+(Z.y-se.y)*ae},ee={...se,y:se.y+(Z.y-se.y)*ue};B.face(Se,W(ne,8.33,0),W(ee,8.33,0),[8.33,4.16+ee.y,$],[8.33,4.16+ne.y,$],[-1,0,0],.5,[D(ne.y),D(ee.y),D(ee.y)*1.25,D(ne.y)*1.25])}B.face(u,W(Z,8.3,0),W(se,8.3,0),W(se,8.3,.06),W(Z,8.3,.06),[-1,0,0])}for(let I of[$-.18,$,$+.18])B.box(a,8.29,8.33,4.16,4.16+1.66,I-.01,I+.01,"rb");B.box(a,8.29,8.33,4.16+.82,4.16+.85,$-.36,$+.36,"r"),B.face(s,[5.95,5.36,q],[5.95,5.36,j],[8.42,6.34,j],[8.42,6.34,q],[0,-1,0],.35)}function V(){E.box(s,7.99,8.42,3.2,6.4,-3.99,-3.45,"rl"),E.face(s,[8.42,3.2,-7.42],[8.42,3.2,-3.4],[8.42,6.42,-3.4],[8.42,6.42,-7.42],[-1,0,0],.5),E.face(a,[7.47,3.2,-7.36],[8.42,3.2,-7.36],[8.42,6.42,-7.36],[7.47,6.42,-7.36],[0,0,1],.7),E.face(s,[0,6.42,-7.4],[8.42,6.42,-7.4],[8.42,6.42,-3.4],[0,6.42,-3.4],[0,-1,0],.5),w.face(s,[0,6.42,-3.5],[8.42,6.42,-3.5],[8.42,6.42,3.84],[0,6.42,3.84],[0,-1,0],.5),w.face(s,[8.42,0,-3.99],[8.42,0,3.84],[8.42,6.42,3.84],[8.42,6.42,-3.99],[-1,0,0],.5),w.face(s,[7.98,3.2,1.45],[8.42,3.2,1.45],[8.42,3.2,3.84],[7.98,3.2,3.84],[0,-1,0],.5);for(let j of[1.46,1.98])w.box(a,7.95,8.42,0,6.4,j-.012,j+.012,"rtb");let B=[],q=[];for(let j of _){let[ie,$]=R(j,M.width,0);B.push([ie,$,-6.52,0,0,1]),q.push([ie+(8.42-ie)*j.nx,$+(6.42-$)*j.ny,-6.52,0,0,1])}E.strip(s,B.slice(0,26),q.slice(0,26),.5)}function U(B,q,j,ie,$){for(let[le,me]of ie)for(let Se=0;Se<$;Se++){let D=q+(j-q)*Se/$,I=q+(j-q)*(Se+1)/$,G=(W,ue,ae=0)=>[W,b(W)+ae,ue],Z=(W,ue)=>[G(le+W,D+W,ue),G(me-W,D+W,ue),G(me-W,I-W,ue),G(le+W,I-W,ue)],se=[[Z(0,0),Z(.1,0),o,1],[Z(.1,0),Z(.114,.004),h,.8],[Z(.114,.004),Z(.15,.06),a,.8],[Z(.15,.06),Z(.24,.06),o,.7],[Z(.24,.06),Z(.27,.11),a,.5]];for(let[W,ue,ae,ne]of se)for(let ee=0;ee<4;ee++)B.face(ae,W[ee],W[(ee+1)%4],ue[(ee+1)%4],ue[ee],[0,-1,0],ne);B.face(a,...Z(.27,.11),[0,-1,0],.8)}let ce=b(5.85);B.box(o,5.74,5.98,ce-.2,ce+.12,q,j,"tfk"),B.box(h,5.728,5.74,ce-.17,ce-.15,q,j,"rfk"),B.box(u,5.76,5.96,ce-.214,ce-.2,q,j,"tfk");let oe=Math.round((j-q)/.95);for(let le=0;le<oe;le++){let me=q+(j-q)*(le+.5)/oe;B.box(f,5.835,5.885,ce-.222,ce-.213,me-.11,me+.11,"t")}}function O(B,q,j,ie,$,ce,oe=a){let le=new bt([[j,0],[ie,0],[ie,$],[j,$]].map(I=>new Me(...I)));for(let I of ce)le.holes.push(new On(I.map(G=>new Me(...G))));let me=new Pr(le),Se=me.attributes.position,D=me.index;for(let I=0;I<D.count;I+=3){let[G,Z,se]=[0,1,2].map(W=>{let ue=D.getX(I+W);return[q,Se.getY(ue),Se.getX(ue)]});B.face(oe,G,Z,se,se,[-1,0,0])}me.dispose()}function X(B,q,j,ie,$=.12){let ce=op(j,ie-$),oe=ce.map(I=>[q+I.x,$+I.y]).concat(ce.slice(1).reverse().map(I=>[q-I.x,$+I.y]));for(let I of[-1,1])for(let G=1;G<ce.length;G++){let Z=ce[G-1],se=ce[G],W=(ue,ae,ne=0)=>[ae,$+ue.y+ne*(ue.x?ue.ny:1),q+I*(ue.x+(ue.x?ne*ue.nx:0))];B.face(o,W(Z,7.98),W(se,7.98),W(se,8.32),W(Z,8.32),[-1,-J(Z),-I*J(Z)],[1,1,.4,.4]),B.face(h,W(Z,7.972),W(se,7.972),W(se,7.972,.022),W(Z,7.972,.022),[-1,0,0]),B.face(u,W(Z,7.975,.05),W(se,7.975,.05),W(se,7.975,.062),W(Z,7.975,.062),[-1,0,0])}let le=[0,.12,.3,.6,1.05,1.7,ie-$],me=m(4.6,2758411),Se=I=>1.5*Math.exp(-2.1*I);for(let I=1;I<le.length;I++)for(let G of[-1,1]){let Z=le[I-1],se=le[I];B.face(me,[8.32,$+Z,q],[8.32,$+Z,q+G*j],[8.32,$+se,q+G*j],[8.32,$+se,q],[-1,0,0],[.7,.3,.3,.7],[Se(Z),.35*Se(Z),.35*Se(se),Se(se)])}B.box(h,8.306,8.32,$+.3,1.84,q-.008,q+.008,"r");let D=(I,G,Z)=>[8.318-Z,2.02+G,q+I];B.strap(h,zi(8,.13,0,0,Math.PI/8),!0,D,.018,.02);for(let I of[0,Math.PI/4])B.strap(u,zi(4,.118,0,0,I),!0,D,.014,.014+.004*I);return B.box(u,7.965,8.3,$,$+.045,q-j,q+j,"rb"),B.box(f,7.95,7.972,$+.155,$+.195,q-j*.74,q+j*.74,"r"),B.box(a,7.955,8.02,$+.045,$+.14,q-j,q+j,"rb"),oe}let J=B=>B.ny>.02?B.ny:.02;function re(){let ie=Array.from({length:48},(D,I)=>{let G=I*Math.PI/24;return[-5.73+1.52*Math.cos(G),1.52+1.515*Math.sin(G)]});O(E,7.98,-7.44,-3.98,3.2,[ie]),E.turned([{x:7.98,r:1.7},{x:7.95,r:1.69,m:u},{x:7.95,r:1.665,m:h},{x:7.965,r:1.655,m:s,shade:.5},{x:7.965,r:1.635,m:s,shade:.5},{x:7.87,r:1.625,m:u},{x:7.845,r:1.6,m:h},{x:7.845,r:1.575,m:h},{x:7.862,r:1.56,m:s,shade:.5},{x:7.862,r:1.47,m:l},{x:7.845,r:1.455,m:h},{x:7.85,r:1.43,m:h},{x:7.9,r:1.415,m:u},{x:7.965,r:1.415,m:s,shade:.4},{x:7.965,r:1.32,m:s,shade:.3}],1.52,-5.73,56);for(let D=0;D<16;D++){let I=(D+.5)*Math.PI/8,G=1.52+1.515*Math.sin(I),Z=-5.73+1.515*Math.cos(I);G<.03||E.rod(h,[7.862,G,Z],[7.846,G,Z],.021,6,!0)}let $=12,ce=7,oe=4,le=m(1.1,8014370);for(let D=0;D<$;D++){let I=(W,ue)=>{let ae=(D+W*1.02)*2*Math.PI/$+.95*ue,ne=1.41-.27*ue**.8-.075*W;return[7.95+1.15*ue,1.52+ne*Math.sin(ae),-5.73+ne*Math.cos(ae),ae]},G=(W,ue)=>{let ae=I(W,ue),ne=I(W+.02,ue),ee=I(W,ue+.02),K=[ne[0]-ae[0],ne[1]-ae[1],ne[2]-ae[2]],fe=[ee[0]-ae[0],ee[1]-ae[1],ee[2]-ae[2]],ve=[K[1]*fe[2]-K[2]*fe[1],K[2]*fe[0]-K[0]*fe[2],K[0]*fe[1]-K[1]*fe[0]],Ae=(ve[1]*Math.sin(ae[3])+ve[2]*Math.cos(ae[3])>0?-1:1)/Math.hypot(...ve);return[ae[0],ae[1],ae[2],ve[0]*Ae,ve[1]*Ae,ve[2]*Ae]};for(let W=0;W<oe;W++){let ue=W/oe,ae=(W+1)/oe,ne=[],ee=[];for(let K=0;K<=ce;K++)ne.push(G(ue,K/ce)),ee.push(G(ae,K/ce));E.strip(W===oe-1?h:u,ne,ee,.45+.5*ue,.45+.5*ae)}let Z=[],se=[];for(let W=0;W<=ce;W++){let ue=W/ce,ae=I(1,ue),ne=ae[3],ee=[0,Math.cos(ne),-Math.sin(ne)];Z.push([ae[0],ae[1],ae[2],...ee]);let K=1.41-.27*ue**.8+.004;se.push([ae[0],1.52+K*Math.sin(ne),-5.73+K*Math.cos(ne),...ee])}E.strip(le,Z,se,.9)}let me=D=>-.82*ht.smoothstep(D,8.6,14.6),Se=[{x:9.1,r:1.14,z:me(9.1)}];for(let D=0;D<7;D++){let I=9.28+D*.86,G=.92**D,Z=.8**D,se=(W,ue,ae,ne=1)=>Se.push({x:I+W,r:ue,m:ae,z:me(I+W),shade:ne});se(0,1.15,a,.5*G),se(.02,1.04,u,G),se(.03,1.02,h,G),se(.16,1.02,u,.7*G),se(.18,1.06,s,.4),se(.185,1.1,m(3.2*Z),1),se(.2,1.15,s,.5),Se.push({x:I+.56,r:1.15,m:m(4.4*Z,3350543),z:me(I+.56),shade:.4*G,lit:[1,.1]})}Se.push({x:15.3,r:1.1,m:s,z:me(15.3),shade:.3},{x:15.3,r:.62,m:a,z:me(15.3),shade:.5},{x:15.3,r:.57,m:d,z:me(15.3)},{x:15.3,r:.01,m:s,z:me(15.3),shade:.5}),E.turned(Se,1.52,-5.73,40);for(let D=0;D<8;D++){let I=9+D*.78,G=I+.78,Z=-5.73+me(I),se=-5.73+me(G),W=.78;E.face(a,[I,W,Z-.86],[G,W,se-.86],[G,W,se+.86],[I,W,Z+.86],[0,1,0],.9-.08*D);for(let ue of[-1,1])E.face(m(1.5*.82**D),[I,W+.004,Z+ue*.62],[G,W+.004,se+ue*.62],[G,W+.004,se+ue*.65],[I,W+.004,Z+ue*.65],[0,1,0])}E.face(u,[9,.6,-5.73-.86],[9,.78,-5.73-.86],[9,.78,-5.73+.86],[9,.6,-5.73+.86],[-1,0,0])}function he(){let B=[-2.96,.96].map(q=>X(w,q,.33,2.72));O(w,7.98,-3.46,1.46,3.2,B);for(let q of[-3.42,-2.5,.5,1.42])w.box(o,7.94,7.98,0,3.2,q-.03,q+.03,"rb")}function Y(){w.face(s,[8.4,0,1.98],[8.4,0,3.66],[8.4,3.2,3.66],[8.4,3.2,1.98],[-1,0,0]),w.face(a,[7.98,0,3.66],[8.4,0,3.66],[8.4,3.2,3.66],[7.98,3.2,3.66],[0,0,-1],[1,.4,.4,1]),w.box(o,7.93,8.4,0,.3,1.98,3.66,"rb"),w.box(h,7.922,7.93,.262,.278,1.98,3.66,"r"),[[2.2,.07,c],[2.4,.05,u],[2.55,.05,u],[3.38,.085,c]].forEach(([j,ie,$])=>{w.rod($,[8.2,.3,j],[8.2,3.2,j],ie,10);for(let ce of[.5,1.5,2.5])w.rod(h,[8.2,ce,j],[8.2,ce+.035,j],ie+.014,10,!0)});for(let j=0;j<13;j++){let ie=.62+j*.17;w.face(a,[8.1,ie,2.72],[8.1,ie,3.2],[8.3,ie+.13,3.2],[8.3,ie+.13,2.72],[-1,1,0],[.9,.9,.15,.15])}for(let j of[2.7,3.22])w.box(c,8.06,8.32,.5,2.86,j-.02,j+.02,"rb");w.box(u,7.915,7.93,.1,.2,2.5,3.14,"r"),w.box(f,7.905,7.916,.13,.17,2.58,3.06,"r")}function te(){w.box(a,4.5,8.4,0,5.52,3.835,4.165,"bt"),w.box(a,0,8.4,5.5,6.34,3.835,4.165,"tl");let B=[];for(let le=0;le<=10;le++){let me=Math.PI/2*(1-le/10);B.push({x:3.94+.584*Math.cos(me),y:4.94+.584*Math.sin(me),nx:Math.cos(me),ny:Math.sin(me)})}for(let le=1;le<=B.length-1;le++){let me=B[le-1],Se=B[le];for(let D of[-1,1])w.face(a,[me.x,me.y,4+D*.165],[Se.x,Se.y,4+D*.165],[4.6,5.6,4+D*.165],[4.6,5.6,4+D*.165],[0,0,D])}let q=[{x:0,y:5.524,nx:0,ny:1},...B,{x:4.524,y:0,nx:1,ny:0}];w.sweep(q,4,[[.03,0],[.03,.05,s],[.01,.066,u],[.01,.08,d],[0,.096,h],[.004,.18,o],[.03,.232,c],[.034,.244,h],[.052,.244,h],[.066,.23,s],[.09,.23,s],[.1,.246,u],[.27,.246,o],[.29,.22,h],[.3,.16,s]]);let j=3.72,ie=op(1.02,4.25),$=6.42;w.face(o,[4.8,0,3.835],[4.8,5.5,3.835],[8,5.5,3.835],[8,0,3.835],[0,0,-1],.8);for(let le of[-1,1])for(let me=1;me<ie.length;me++){let Se=ie[me-1],D=ie[me],I=(G,Z,se)=>[$+le*(G.x+(G.x?Z*G.nx:0)),.16+G.y+Z*(G.x?G.ny:1),se];w.face(a,I(Se,0,3.83),I(D,0,3.83),I(D,.09,j),I(Se,.09,j),[0,0,-1],[.5,.5,1,1]),w.face(h,I(Se,.09,j),I(D,.09,j),I(D,.112,j),I(Se,.112,j),[0,0,-1]),w.face(o,I(Se,.112,j),I(D,.112,j),I(D,.22,j+.03),I(Se,.22,j+.03),[0,0,-1]),w.face(a,I(Se,0,3.832),I(D,0,3.832),[$,.16+D.y,3.832],[$,.16+Se.y,3.832],[0,0,-1],[.5,.5,1,1])}let ce=(le,me,Se)=>[$+le,2.55+me,3.83-Se],oe=[[-.62,-1.9],[.62,-1.9],[.62,.62],[0,1.18],[-.62,.62]];w.strap(h,oe,!0,ce,.02,.02),w.strap(u,oe.map(([le,me])=>[le*.9,me*.96]),!0,ce,.012,.012),w.weave(h,Wc(Gc([{points:zi(8,.5),reach:3}],1.12)),ce,.03,.026,.01),w.strap(u,zi(8,.56),!0,ce,.02,.02),w.box(u,$-.045,$+.045,.95,1.85,3.8,3.832,"f"),w.box(f,$-.014,$+.014,1.02,1.78,3.788,3.8,"f"),w.box(o,4.85,8,0,.16,3.66,3.835,"fb"),w.box(h,4.85,8,.16,.176,3.67,3.835,"fb");for(let le=0;le<=4;le++){let me=le*.87-.305,Se=le*.87+.305;w.box(s,Math.max(0,me-.05),Se+.05,5.93,6.05,3.78,3.835,"f"),w.box(le?g:f,Math.max(0,me),Se,5.974,6.008,3.765,3.78,"f")}}function ge(){let $=[0,-1,0],ce=(W,ue,ae)=>[W,6.24-ae,-1+ue],oe=(W,ue)=>[W*Math.cos(ue*2*Math.PI/64),W*Math.sin(ue*2*Math.PI/64)],le=new bt([[-2.3,-2.46],[2.3,-2.46],[2.3,2.46],[-2.3,2.46]].map(W=>new Me(...W)));le.holes.push(new On(Array.from({length:64},(W,ue)=>new Me(...oe(2.24,ue)))));let me=new Pr(le),Se=me.attributes.position;for(let W=0;W<me.index.count;W+=3){let[ue,ae,ne]=[0,1,2].map(ee=>{let K=me.index.getX(W+ee);return[Se.getX(K),6.05,-1+Se.getY(K)]});T.face(a,ue,ae,ne,ne,$)}me.dispose();let D=W=>{for(let ue=1;ue<W.length;ue++){let[ae,ne]=W[ue-1],[ee,K,fe,ve]=W[ue],Ce=ee-ae,Ae=K-ne,Be=Math.hypot(Ce,Ae),Q=[],be=[];for(let Ie=0;Ie<=64;Ie++){let[Ne,Te]=oe(1,Ie),Ee=[Ne*Ae/-Be,Ce/Be,Te*Ae/-Be];Q.push([ae*Ne,ne,-1+ae*Te,...Ee]),be.push([ee*Ne,K,-1+ee*Te,...Ee])}T.strip(fe,Q,be,ve??1)}};D([[2.3,6.05],[2.29,5.98,u],[2.25,5.96,h],[2.21,5.98,h],[2.19,6.03,s,.5],[2.17,6.03,d],[2.15,6,h],[2.12,6,h],[2.1,6.05,u],[2.1,6.24,a,.6],[1.2,6.24,l,.6],[.5,6.24,l,1]]);let I=zi(16,2.09/Math.cos(Math.PI/16));T.weave(h,Wc(Gc([{points:I,reach:5}],1.1)),ce,.062,.06,.024);let G=zi(16,1,0,0,Math.PI/16);T.weave(u,Wc(Gc([{points:G,reach:4}],1)),ce,.036,.04,.014);let Z=m(.24);for(let W=0;W<16;W++){let ue=W*Math.PI/8,ae=1.8*Math.cos(ue),ne=1.8*Math.sin(ue),ee=zi(8,.074,ae,ne,ue);T.strap(u,ee,!0,ce,.02,.034),T.face(Z,...[1,3,5,7].map(K=>ce(...ee[K],.012)),$)}D([[.52,6.24],[.5,6.24-.07,u],[.46,6.24-.1,h],[.43,6.24-.09,h],[.4,6.24-.02,s,.5],[.33,6.24-.02,s,.5],[.31,6.24-.16,u],[.27,6.24-.19,h],[.24,6.24-.18,h]]);let se=[];for(let W of[.24,.13,.001])se.push(Array.from({length:25},(ue,ae)=>{let ne=ae*Math.PI/12;return[W*Math.cos(ne),6.24-.18+.05*(W/.24)**2,-1+W*Math.sin(ne),0,-1,0]}));T.strip(m(3),se[0],se[1],1,1,.2,.6),T.strip(m(3),se[1],se[2],1,1,.6,1)}V(),S(),C(),P(),re(),N(E,-7.3,-3.99,10,-5.45),U(E,-6.45,-3.99,[[0,1.95],[1.95,3.9],[3.9,5.85]],2),L(E,-3.72,!0),he(),N(w,-3.45,1.45,15,-1),U(w,-3.45,1.45,[[2.3,4.05],[4.05,5.85]],4),L(w,1.72,!1),N(w,1.99,3.7,5,2.86),U(w,1.99,3.84,[[0,1.95],[1.95,3.9],[3.9,5.85]],1),Y(),te(),ge();for(let[B,q,j]of[["window",A],["bow",E,!0],["stern",w,!0],["rosette",T]]){let ie=q.finish();for(let $ of j?[1,-1]:[1]){let ce=new Ve(ie,i);ce.name="Gallery \u2022 "+B,ce.scale.x=$,ce.receiveShadow=!0,e.add(ce)}}n.add(e);let we=new Ue(.05,.1,.24),xe=new Ue(.2,.25,.42),Re=new Ue(1.15,.62,.26),ke=new Ue(.34,.17,.06);return e.update=(B,{dawn:q,alert:j,homing:ie=0})=>{let $=Math.max(0,2*q-1);t.service.value=1-.86*j-.15*$,t.siren.value=j,t.homing.value=ie,t.daylight.value=.3+.8*$,q<.5?t.skylight.value.lerpColors(we,xe,2*q):t.skylight.value.lerpColors(xe,Re,$),t.bounce.value.copy(ke).multiplyScalar($)},e.update(0,{dawn:.5,alert:0}),e}var je=Math.PI,Xt=H,{lerp:Ze,clamp:li,smoothstep:fn}=ht,Lu=40,cp=null;function ZM(){if(cp)return cp;let n=512,e=20,t=new Uint8Array(n*n*2),i=83,r=()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296,s=Float32Array.from({length:e*e*2},()=>.12+.76*r());for(let a=0;a<n;a++){let c=58*r(),l=a*2*je/n;for(let h=0;h<n;h++){let u=81,d=81,f=h*e/n,g=a*e/n;for(let _=Math.floor(f)-1;_<=Math.floor(f)+1;_++)for(let y=Math.floor(g)-1;y<=Math.floor(g)+1;y++){let x=2*((_+e)%e+e*((y+e)%e)),b=f-_-s[x],M=g-y-s[x+1],R=b*b+M*M;R<u?(d=u,u=R):R<d&&(d=R)}let v=h*2*je/n,m=.5+.5*Math.sin(v+1.7*Math.sin(l))*Math.cos(2*l+Math.sin(3*v)),p=2*(a*n+h);t[p]=255-c-26*r(),t[p+1]=255-255*Math.max(0,1-(Math.sqrt(d)-Math.sqrt(u))*15)*(.12+.88*m*m)}}let o=new qt(t,n,n,as);return o.wrapS=o.wrapT=kt,o.generateMipmaps=!0,o.minFilter=Ft,o.magFilter=St,o.anisotropy=4,o.needsUpdate=!0,cp=o,o}function L1(n){let e=Array.from({length:Lu},()=>new nt),t=Array.from({length:Lu},()=>new nt),i={};return Object.entries(n).forEach(([r,[s,o,a,c=0,l=0,h=0]],u)=>{let{r:d,g:f,b:g}=new Ue(s);e[u].set(d,f,g,h),t[u].set(o,a,c,l),i[r]=u}),{slot:i,paint:e,trait:t}}var $M=st.lights_fragment_begin.replace("#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )","#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct ) && !defined( BAY )").replace("getDirectionalLightInfo( directionalLight, directLight );",`getDirectionalLightInfo( directionalLight, directLight );
    #ifdef BAY
      directLight.color *= doorway( directLight.direction );
    #endif`),KM=`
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
`,JM=`
  #include <begin_vertex>
  #ifdef TURNS
    transformed.xy = hub() + turned(transformed.xy - hub());
  #endif
`;function jM(n){n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
    ${KM}
    uniform vec4 paint[${Lu}], trait[${Lu}];
    varying vec4 vPaint, vTrait;
    varying vec3 vTone, vSpot;
    varying vec2 vGrain;
  `).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
    #ifdef TURNS
      objectNormal.xy = turned(objectNormal.xy);
    #endif
  `).replace("#include <begin_vertex>",JM).replace("#include <fog_vertex>",`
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
  `).replace("#include <lights_fragment_begin>",`${$M}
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
  `)}function D1(n,e,{bay:t=!1,overlay:i=null,turns:r=0}={}){let s=new ft(i?{transparent:!0,depthWrite:!1}:{});return t&&(s.defines.BAY=""),i&&(s.defines.OVERLAY=""),r&&(s.defines.TURNS=r),s.grain=i||ZM(),s.onBeforeCompile=o=>{Object.assign(o.uniforms,e,{paint:{value:n.paint},trait:{value:n.trait},grain:{value:s.grain}}),jM(o)},s}var QM=(()=>{let n=[],e=[];for(let s=0;s<8;s++)n.push([s&1?1:-1,s&2?1:-1,s&4?1:-1]);let t=(s,o)=>n[s].map((a,c)=>a*(c===o?1:.8));function i(...s){let[o,a,c]=s.map(([h,u])=>new Xt(...t(h,u)));a.clone().sub(o).cross(c.clone().sub(o)).dot(o)<0&&s.reverse(),e.push(...s.map(([h,u])=>3*h+u))}function r(s,o,a,c){i(s,o,a),i(o,c,a)}for(let s=0;s<3;s++){let o=1<<(s+1)%3,a=1<<(s+2)%3,c=1<<s;for(let u of[0,c])r([u,s],[u+o,s],[u+a,s],[u+o+a,s]);let l=(s+1)%3,h=(s+2)%3;for(let u of[0,o,a,o+a])r([u,l],[u,h],[u+c,l],[u+c,h])}for(let s=0;s<8;s++)i([s,0],[s,1],[s,2]);return e})(),ct=(n,e,t)=>Array.from({length:t+1},(i,r)=>n+(e-n)*r/t);function da(n,e){let t=n.length,i=new Float64Array(t),r=new Float64Array(t);for(let s=1;s<t-1;s++){let o=n[s]-n[s-1],a=n[s+1]-n[s],c=6*((e[s+1]-e[s])/a-(e[s]-e[s-1])/o),l=2*(o+a)-o*r[s-1];r[s]=a/l,i[s]=(c-o*i[s-1])/l}for(let s=t-2;s>0;s--)i[s]-=r[s]*i[s+1];return s=>{let o=0;for(;o<t-2&&s>n[o+1];)o++;let a=n[o+1]-n[o],c=li((s-n[o])/a,0,1),l=1-c;return l*e[o]+c*e[o+1]+((l**3-l)*i[o]+(c**3-c)*i[o+1])*a*a/6}}function F1(n){let e=[],t={frame:new Oe,bake:null,axle:0},i=new Xt,r=new Xt;function s(_,y,{at:x=null,spin:b=null,matrix:M=null,shade:R=1,lamp:A=1,fine:E=0}={}){let w=n.slot[_];if(w===void 0)throw new RangeError("Unknown finish "+_);y.index||y.setIndex([...Array(y.attributes.position.count).keys()]);let T=new Oe;if(b&&T.makeRotationFromEuler(new Qt(...b)),M&&T.multiply(M),x&&T.setPosition(...x),T.premultiply(t.frame),y.applyMatrix4(T),T.determinant()<0){let{array:L}=y.index;for(let F=0;F<L.length;F+=3)[L[F],L[F+1]]=[L[F+1],L[F]]}let{position:S,normal:C}=y.attributes,P=new Uint8Array(S.count*4);for(let L=0;L<S.count;L++){let F=typeof R=="number"?R:R[L],k=typeof A=="number"?A:A[L];if(t.bake){let[N,V]=t.bake(i.fromBufferAttribute(S,L),r.fromBufferAttribute(C,L));F*=N,k*=V}P.set([w,255*li(F,0,1),255*li(k,0,1),E||t.axle],4*L)}y.setAttribute("tone",new et(P,4,!0));for(let L of Object.keys(y.attributes))["position","normal","uv","tone"].includes(L)||y.deleteAttribute(L);e.push(y)}function o(_,y,x,b){let M=new Ye;return M.setAttribute("position",new Pe(_,3)),M.setAttribute("normal",new Pe(y,3)),M.setAttribute("uv",new Pe(x,2)),M.setIndex(b),M}function a(_,y,x,b,M,R,A,E=.006,w){if(E<.004){let F=new dt(M,R,A),{uv:k,normal:N}=F.attributes;for(let V=0;V<k.count;V++)k.setXY(V,k.getX(V)*(N.getX(V)?A:M)+y,k.getY(V)*(N.getY(V)?A:R)+x+b);s(_,F,{at:[y,x,b],...w});return}let T=[M/2,R/2,A/2],S=Math.min(E,M*.45,R*.45,A*.45),C=[],P=[],L=[];for(let F=0;F<8;F++)for(let k=0;k<3;k++){let N=T.map((V,U)=>(F>>U&1?1:-1)*(U===k?V:V-S));C.push(...N),P.push(...[0,1,2].map(V=>V===k?Math.sign(N[V]):0)),L.push(...k===0?[N[2]+b,N[1]+x]:k===1?[N[0]+y,N[2]+b]:[N[0]+y,N[1]+x])}s(_,o(C,P,L,[...QM]),{at:[y,x,b],...w})}function c(_,y,x,{at:b=[0,0,0],axis:M=null,arc:R=2*je,...A}={}){let E=[],w=[],T=[],S=[],C=y.slice(1).map(([F,k],N)=>{let V=F-y[N][0],U=k-y[N][1],O=Math.hypot(V,U)||1;return[U/O,-V/O]}),P=0;C.forEach((F,k)=>{let N=[y[k],y[k+1]],V=[C[k-1],C[k+1]].map(X=>{if(!X||X[0]*F[0]+X[1]*F[1]<.74)return F;let J=Math.hypot(X[0]+F[0],X[1]+F[1]);return[(X[0]+F[0])/J,(X[1]+F[1])/J]}),U=E.length/3,O=Math.hypot(N[1][0]-N[0][0],N[1][1]-N[0][1]);for(let X=0;X<2;X++)for(let J=0;J<=x;J++){let re=R*J/x,he=Math.sin(re),Y=Math.cos(re);if(E.push(N[X][0]*he,N[X][1],N[X][0]*Y),w.push(V[X][0]*he,V[X][1],V[X][0]*Y),T.push(re*Math.max(N[0][0],N[1][0]),P+X*O),J&&X){let te=U+x+1+J,ge=U+J;N[0][0]&&S.push(ge-1,ge,te),N[1][0]&&S.push(ge-1,te,te-1)}}P+=O});let L=new Oe;M&&L.makeRotationFromQuaternion(new Lt().setFromUnitVectors(new Xt(0,1,0),new Xt(...M).normalize())),s(_,o(E,w,T,S),{matrix:L,at:b,...A})}function l(_,y,x,b,{sides:M=x<.03?8:x<.08?12:20,top:R=x,edge:A=Math.min(.006,b*.3,x*.3),axis:E,...w}={}){let T=b/2;c(_,x<.03?[[0,-T],[x,-T],[R,T],[0,T]]:[[0,-T],[x,-T],[R,T-A],[R-A,T],[0,T]],M,{at:y,axis:E,...w})}function h(_,y,x,b,M=[0,1,0],R){c(_,[[x,0],[x*.84,b],[0,b]],6,{at:y,axis:M,...R})}function u(_,y,x,b,M=b<.02?6:b<.05?8:14,R){let A=new Xt(...y),E=new Xt(...x).sub(A),w=E.length();c(_,[[b,0],[b,w]],M,{at:y,axis:E.toArray(),...R})}function d(_,y,x,{steps:b=6*y.length,sides:M=x<.02?6:8,swell:R=null,closed:A=!1,...E}={}){let w=new ai(y.map(k=>new Xt(...k)),A,"centripetal"),T=w.computeFrenetFrames(b,A),S=w.getLength(),C=[],P=[],L=[],F=[];for(let k=0;k<=b;k++){let N=w.getPointAt(k/b),V=x*(R?R(k/b,k):1);for(let U=0;U<=M;U++){let O=2*je*U/M,X=T.normals[k].clone().multiplyScalar(Math.cos(O)).addScaledVector(T.binormals[k],Math.sin(O));if(C.push(...N.clone().addScaledVector(X,V).toArray()),P.push(...X.toArray()),L.push(S*k/b,O*x),k&&U){let J=k*(M+1)+U,re=J-M-1;F.push(re-1,re,J-1,re,J,J-1)}}}s(_,o(C,P,L,F),E)}function f(_,y,x,b,{plane:M="xy",at:R=[0,0,0],...A}={}){let E=new bn(new bt(y.map(([T,S])=>new Me(T,S))),{depth:x-2*b,bevelEnabled:b>0,bevelSize:b,bevelThickness:b,bevelOffset:-b,bevelSegments:1,curveSegments:1});E.translate(0,0,b-x/2);let w=new Oe;M==="zy"&&w.set(0,0,1,0,0,1,0,0,1,0,0,0,0,0,0,1),M==="xz"&&w.set(1,0,0,0,0,0,1,0,0,1,0,0,0,0,0,1),s(_,E,{matrix:w,at:R,...A})}function g(_,y,x,b,{flip:M=!1,lift:R=0,normal:A=null,shade:E=1,uv:w=null,...T}={}){typeof x=="number"&&(x=ct(0,1,x)),typeof b=="number"&&(b=ct(0,1,b));let S=[],C=[],P=[],L=[],F=[],k=1e-4,N=new Xt,V=new Xt,U=new Xt,O=x.length,X=x[0],J=x[O-1],re=b[0],he=b[b.length-1];b.forEach((Y,te)=>x.forEach((ge,we)=>{let xe=y(ge,Y);if(A)U.set(...A(ge,Y));else{let Re=Math.max(X,ge-k),ke=Math.min(J,ge+k),B=Math.max(re,Y-k),q=Math.min(he,Y+k);N.set(...y(ke,Y)).sub(V.set(...y(Re,Y))),V.set(...y(ge,q)).sub(U.set(...y(ge,B))),U.crossVectors(V,N).normalize(),M&&U.negate()}if(S.push(xe[0]+R*U.x,xe[1]+R*U.y,xe[2]+R*U.z),C.push(U.x,U.y,U.z),P.push(...w?w(ge,Y,xe):[xe[0]+xe[1],xe[2]+.37*xe[1]]),F.push(typeof E=="number"?E:E(ge,Y,xe,U)),we&&te){let Re=te*O+we,ke=Re-O;M?L.push(ke-1,ke,Re-1,ke,Re,Re-1):L.push(ke-1,Re-1,ke,ke,Re-1,Re)}})),s(_,o(S,C,P,L),{shade:F,...T})}function v(_,y,{shade:x=null,...b}={}){let M=_.map(([A,E],w)=>{let T=L=>{let[F,k]=[_[L],_[L+1]],N=Math.hypot(k[0]-F[0],k[1]-F[1]);return[(k[1]-F[1])/N,(F[0]-k[0])/N]},S=T(Math.max(0,w-1)),C=T(Math.min(_.length-2,w)),P=1+S[0]*C[0]+S[1]*C[1];return[A,E,(S[0]+C[0])/P,(S[1]+C[1])/P]}),R=new Map;for(let A=0;A<y.length-1;A++){let[E,w,T]=y[A],[S,C]=y[A+1];if(!T)continue;R.has(T)||R.set(T,[[],[],[],[],[]]);let[P,L,F,k,N]=R.get(T);for(let V=1;V<M.length;V++){let U=P.length/3,O=0;for(let[re,he]of[M[V-1],M[V]].entries()){for(let[Y,te]of[[E,w],[S,C]])P.push(he[0]+Y*he[2],he[1]+Y*he[3],te),F.push(O,Y+te),N.push(x?x(he[0],he[1],Y,te):1);re||(O=Math.hypot(M[V][0]-he[0],M[V][1]-he[1]))}let X=new Xt(...P.slice(3*U,3*U+3)),J=new Xt(...P.slice(3*U+3,3*U+6)).sub(X).cross(new Xt(...P.slice(3*U+6,3*U+9)).sub(X)).normalize();for(let re=0;re<4;re++)L.push(J.x,J.y,J.z);k.push(U,U+1,U+2,U+1,U+3,U+2)}}for(let[A,[E,w,T,S,C]]of R)s(A,o(E,w,T,S),{shade:C,...b})}function m(_){let y=t.frame.clone();_(1),t.frame.multiply(new Oe().makeScale(-1,1,1)),_(-1),t.frame.copy(y)}function p(_,y){let x=new Ve(Hn(e),_);x.name=y;for(let b of e)b.dispose();return e=[],x}return Object.assign(t,{add:s,raw:o,block:a,lathe:c,drum:l,bolt:h,rod:u,hose:d,plate:f,patch:g,beam:v,both:m,take:p,last:()=>e[e.length-1]})}var up=(n,e)=>da(n.map(t=>t[0]),n.map(t=>t[e])),U1=[[6.63,.012,1.262,.01,0,.1,.016,1],[7.05,.172,1.3,.078,.012,.17,.135,1],[7.55,.365,1.36,.15,.07,.31,.235,.85],[8.05,.555,1.43,.222,.232,.47,.335,.62],[8.55,.735,1.505,.295,.43,.61,.43,.4],[9.05,.885,1.575,.352,.55,.69,.505,.24],[9.6,.965,1.64,.392,.55,.7,.545,.15],[10.3,.955,1.7,.4,.43,.63,.54,.12],[11.1,.86,1.77,.372,.295,.52,.47,.16],[11.9,.68,1.86,.312,.185,.42,.355,.3],[12.6,.44,1.965,.22,.095,.32,.23,.5],[13.28,.03,2.1,.02,.004,.2,.02,.8]],fp=U1[0].slice(1).map((n,e)=>up(U1,e+1)),[co,k1]=fp;function jn(n,e){let[t,i,r,s,o,a,c]=fp.map(h=>h(e));if(n<=je/2){let h=t*Math.sin(n),u=h/o;return[h,i+r*Math.cos(n)+(u<1?s*(1-u*u)**3:0),e]}let l=2*n/je-1;return[t*Ze(Math.sin(n),1-l,c),i-a*Ze(-Math.cos(n),l,c),e]}function O1(n,e=1){let i=new Xt,r=new Xt,s=new Xt;return(o,a)=>(i.set(...n(o+.001,a)).sub(s.set(...n(o-.001,a))),r.set(...n(o,a+.001)).sub(s.set(...n(o,a-.001))),r.cross(i).normalize().multiplyScalar(e).toArray())}var nr=O1(jn),z1=(n,e)=>jn(Pu(n,e),e)[0];function Pu(n,e){let t=.3,i=2.7;for(let r=0;r<26;r++){let s=(t+i)/2;jn(s,e)[1]>n?t=s:i=s}return t}var Du=[[1.3,1.79,8.98,12.14,.135],[1.72,1.852,9.16,12.12,.124],[2.24,1.905,9.39,12.08,.11],[2.82,1.945,9.63,12.04,.094],[3.4,1.995,9.86,11.99,.078],[3.94,2.08,10.1,11.93,.062],[4.4,2.22,10.37,11.83,.046],[4.74,2.42,10.68,11.7,.031],[4.93,2.64,11.02,11.56,.018],[4.985,2.83,11.36,11.44,.004]],H1=Du.map(([n,e,t,i,r],s)=>[1.24+(n-1.3)*.9,e-.43-.018*s,t+(i-t)*.22,i-.1*(i-t),r*.84]);function N1(n){let e=n[0].map((i,r)=>da(ct(0,1,n.length-1),n.map(s=>s[r]))),t=(i,r)=>{let[s,o,a,c,l]=e.map(f=>f(r)),h=(1-Math.cos(i))/2,d=10*(.2969*Math.abs(Math.sin(i/2))-.126*h-.3516*h*h+.2843*h**3-.1036*h**4);return[s,o+(c-a)*.1*h*(1-h)+Math.sign(Math.sin(i))*l*d,a+(c-a)*h]};return t.rows=n,t}function B1(n,e,t,i,r){let s=n(0,0)[2],o=n(je,0)[2],a=new Map;function c(h){let u=Math.round(h*1e6);if(a.has(u))return a.get(u);let d=(1-Math.cos(h))/2,f=new Xt(...n(h,0)),g=n(-h,0)[1],v=(f.y+g)/2,m=Ze(s-t,o+i,d),p=Ze(k1(m)+e,v,fn(m,s-.1,s+1.1)),_=(w,T)=>new Xt(...jn(Pu(w,T),T)),y=Pu(p+(f.y-v)*1.25+r*Math.sin(h),m),x=new Xt(...jn(y,m)),b=new Xt(...nr(y,m)),M=_(p,Ze(s+.4,o-.4,d)).sub(x),R=f.distanceTo(x)*1.15;M.addScaledVector(b,-M.dot(b)).normalize().multiplyScalar(R);let A=new Xt(...n(h,.004)).sub(f).normalize().multiplyScalar(R),E=[x,M,f,A];return a.set(u,E),E}function l(h,u){let[d,f,g,v]=c(h),m=u*u,p=m*u;return d.clone().multiplyScalar(2*p-3*m+1).addScaledVector(f,p-2*m+u).addScaledVector(g,3*m-2*p).addScaledVector(v,p-m).toArray()}return l.edge=h=>{let u=(h-s+t)/(o+i-s+t),d=Math.acos(1-2*li(u,0,1));return u<=0||u>=1?je/2:Pu(c(d)[0].y,h)},l}var ew=[Du,H1].map(n=>{let[e,t,i]=[2,3,1].map(r=>da(n.map(s=>s[0]),n.map(s=>s[r])));return{lead:e,trail:t,rise:i,root:n[0][0],tip:n[n.length-1][0]}});function V1(n,e,t,i=.12){let r=Math.abs(n),s=1;t>6.6&&t<13.3&&e<k1(t)-.06&&(s*=fn(r,co(t)-i,co(t)+i*1.6));for(let{lead:o,trail:a,rise:c,root:l,tip:h}of ew){if(r>h+i||e>c(r)-.07)continue;let u=fn(t,o(r)-i,o(r)+i)*(1-fn(t,a(r)-i,a(r)+i));s*=1-u*fn(r,l-.9,l-.5)*(1-fn(r,h-i,h+i))}return s}function Fu(n,e,t){let i=Math.max(e,0);if(n<1)return[i*n,t];if(n<3){let r=je/2*(2-n);return[i+t*Math.cos(r),t*Math.sin(r)]}if(n<5)return[i*(4-n),-t];if(n<7){let r=je/2*(n-6);return[-i-t*Math.cos(r),t*Math.sin(r)]}return[i*(n-8),t]}var ys=[0,...ct(1,3,6),4,...ct(5,7,6),8];function tw(n,e,t){n.bake=(M,R)=>{let A=V1(M.x,M.y,M.z);return[(.5+.5*fn(R.y,-1,.35))*(.62+.38*A),A]};let i=up([[6.63,.006],[7.05,.034],[7.55,.046],[8.05,.05],[9.05,.052],[9.75,.085],[10.3,.15],[11.1,.195],[11.9,.165],[12.6,.1],[13.28,.008]],1),r=N1(Du),s=B1(r,0,.4,.24,.15),o=up([[6.63,.55],[7.05,.72],[7.55,.92],[8.05,1.06],[8.55,1.08],[9.05,1.04],[9.6,.98],[10.3,.87],[11.1,.8],[11.9,.8],[12.6,.84],[13.28,.9]],1),a=(M,R)=>R/Math.max(co(M),.05),c=M=>Math.asin(Math.min(.9,i(M)/co(M))),l=7.74,h=9.78,u=M=>{let R=li((M-l)/(h-l),0,1),A=Math.asin(Math.min(.95,.8*fp[4](M)/co(M))),E=c(M)+a(M,.016);return E+Math.max(0,A-E)*Math.pow(4*R*(1-R),Ze(1.05,.42,Math.min(1,R*1.5)))},d=[...ct(0,1,9).map(M=>6.63+(l-6.63)*M**1.35),...ct(0,1,15).map(M=>Ze(l,h,(1-Math.cos(je*M))/2)).slice(1),...ct(h,13.28,12).slice(1)],f=d.map(M=>Math.min(o(M),s.edge(M)-a(M,.045))),g=f.map((M,R)=>(f[Math.max(0,R-1)]+2*M+f[Math.min(f.length-1,R+1)])/4),v=M=>{let R=Math.max(1,d.findIndex(A=>A>=M));return Ze(g[R-1],g[R],(M-d[R-1])/(d[R]-d[R-1]))},m=d.filter(M=>M>=l&&M<=h);function p(M,R,A,E,w,T=d,S={}){let C=(P,L)=>Ze(A(L),E(L),P);M.patch(R,(P,L)=>jn(C(P,L),L),w,T,{normal:(P,L)=>nr(C(P,L),L),uv:(P,L,[F,k])=>[F+k,L],...S})}n.both(M=>{e.frame.makeScale(M,1,1);let R=C=>c(C)+a(C,.016),A=C=>C>l&&C<h?u(C)+a(C,.022)*Math.min(1,(u(C)-R(C))*12):R(C);p(n,"ivory",()=>0,c,3),p(n,"gold",c,R,1),p(n,"gold",u,A,1,m,{lift:.003}),p(n,"navy",A,v,5),p(n,"gold",v,C=>v(C)+a(C,.015),1),p(n,"ivory",C=>v(C)+a(C,.015),C=>je/2-a(C,.011),3),p(n,"gold",C=>je/2-a(C,.011),C=>je/2+a(C,.011),1);let E=ct(0,1,9),w=C=>je/2+a(C,.011),T=(C,P)=>Ze(w(P),je,C);M>0?p(n,"ivory",w,()=>je,E.length-1):iw(n,e,T,d,E);for(let[C,P,L]of[[7.38,1.02,3.1],[9.9,.98,1.5],[9.94,1.66,3.1],[11.35,.84,1.4],[12.2,.86,3.1]])n.patch("seam",jn,ct(P,L,14),[C,C+.005],{normal:nr,lift:.0012,fine:5});for(let[C,P,L,F]of[[10.35,11,1.9,2.35],[7.55,7.86,1.86,2.4]]){for(let k of[L,F])n.patch("seam",jn,[k,k+a(C,.005)],ct(C,P,6),{normal:nr,lift:.0012,fine:5});for(let k of[C,P])n.patch("seam",jn,ct(L,F,5),[k,k+.005],{normal:nr,lift:.0012,fine:5});for(let k of[L+.06,F-.06])for(let N of[C+.04,P-.035])n.bolt("bare",jn(k,N),.012,.004,nr(k,N))}p(e,"glass",R,u,7,m,{lamp:.56});let S=(C,P)=>{let L=jn(C,P),F=nr(C,P);return L.map((k,N)=>k-.028*F[N])};n.patch("cabin",(C,P)=>S(C*R(P),P),2,m,{flip:!0,shade:.5}),n.patch("cabin",(C,P)=>S(Ze(u(P),1.5,C),P),3,m,{flip:!0,shade:(C,P)=>.25+.75*Math.exp(-6*(P-8.42)**2)})}),e.frame.identity(),nw(n);for(let[M,R]of[Du,H1].entries()){let A=M?N1(R):r,E=O1(A,-1),w=M?B1(A,-.3,.2,.16,.085):s,T=ct(0,1,16).map(L=>1-(1-L)**1.25),S=L=>Ze(2.62,M?2.1:1.86,fn(L,.03,.4)),C=[["gold",()=>-.15,()=>.15,2],["ivory",()=>.15,S,6],["gold",S,L=>S(L)+.035,1],["navy",L=>S(L)+.035,()=>2.86,3],["gold",()=>2.86,()=>3.26,2],["ivory",()=>3.26,()=>2*je-.15,6]],P=C.map(([,L,F,k])=>ct(L(0),F(0),k));n.both(()=>{for(let[U,O,X,J]of C){let re=(he,Y)=>Ze(O(Y),X(Y),he);n.patch(U,(he,Y)=>A(re(he,Y),Y),J,T,{flip:!0,normal:(he,Y)=>E(re(he,Y),Y),uv:(he,Y,[te,,ge])=>[te,ge]})}for(let[U,O]of[["gold",P[0]],["ivory",[...P[1],...P[2].slice(1),...P[3].slice(1)]],["gold",P[4]],["ivory",P[5]]]){let X=O.length-1,J=[O[0],O[X]].map(re=>[re,Ze(re<1?0:re>4?2*je:je,re,.06)]);n.patch(U,(re,he)=>{let Y=1-fn(he,0,.8),te=Ze(J[0][0],J[0][1],Y),ge=Ze(J[1][0],J[1][1],Y);return w(Ze(te,ge,(re-O[0])/(O[X]-O[0])),he)},O,4,{flip:!0,uv:(re,he,[Y,te,ge])=>[Y+te,ge]})}let L=(U,O)=>n.patch("seam",A,U,O,{flip:!0,normal:E,lift:.0013,fine:5});for(let U of[.2,.44,.66])L(ct(.2,2.55-.5*U,6),[U,U+9e-4]),L(ct(3.3,2*je-.2,7),[U,U+9e-4]);L([2*je-2.12,2*je-2.112],ct(.03,.8,9));let[F,k,N,V]=R[R.length-1];n.lathe("beacon",[[0,-.05],[.012,-.03],[.016,0],[.012,.03],[0,.05]],10,{at:[F,k,(N+V)/2],axis:[0,0,1]})})}let _=[[9.98,.6,.078],[9.72,.632,.096],[9.55,.668,.124],[9.5,.69,.142],[9.53,.712,.156],[9.72,.73,.168],[10.4,.735,.172],[11.2,.7,.15],[11.85,.64,.112],[12,.622,.098],[11.98,.6,.084],[11.8,.57,.066]],y=[0,1,2].map(M=>da(ct(0,1,_.length-1),_.map(R=>R[M]))),x=(M,R)=>{let[A,E,w]=y.map(C=>C(R)),[T,S]=Fu(M,E-w,w);return[2.08+T,1.27+S,A]},b=M=>M/(_.length-1);n.both(()=>{n.patch("throat",x,ys,ct(0,b(2),5),{shade:(M,R)=>Ze(1,.05,li(R/b(2),0,1)**.6)}),n.patch("gold",x,ys,ct(b(2),b(4.3),5)),n.patch("ivory",x,ys,ct(b(4.3),b(8),8),{uv:(M,R,[A,E,w])=>[A+E,w]}),n.patch("gold",x,ys,ct(b(8),b(10),4)),n.patch("throat",x,ys,ct(b(10),1,2),{shade:(M,R)=>li((R-b(10))/b(1),.05,1)});for(let[M,R,A,E]of[[9.93,.52,.062,-1],[11.84,.5,.05,1]]){n.block("void",2.08,1.27,M-E*.02,1.2,A*2.5,.02);for(let w=-6;w<=6;w++)n.patch("ion",(T,S)=>[2.08+(w+E*(.4-.8*T))*R/6.4,1.27+A*1.35*(S-.5),M+E*.003],1,1,{lamp:0})}for(let M=-3;M<=3;M++)n.block("steel",2.08+M*.165,1.27,9.73,.01,.2,.22,0,{shade:.8});for(let M=0;M<6;M++)n.block("void",2.819,1.27,10.3+M*.12,.012,.13,.05,0,{spin:[.35,0,0]});n.patch("seam",(M,R)=>{let[A,E]=Fu(M,.56,.1735);return[2.08+A,1.27+E,R]},ys,[10.86,10.865],{fine:5})}),lp(n,0,8.12,1.2,.2),lp(n,-1.95,10.55,1.12,.255),lp(n,1.95,10.55,1.12,.255),sw(n),ow(e,t),n.bake=null}function nw(n){let e=(i,r)=>li(.25+.9*Math.exp(-5*(r-8.62)**2-2.5*(i-1.95)**2),0,1);n.patch("cabin",(i,r)=>[i*(z1(1.55,r)-.03),1.55,r],ct(-1,1,2),ct(7.95,9.76,8),{shade:.35}),n.patch("cabin",(i,r)=>{let s=jn(i,9.76);return[s[0]*.96,Ze(1.55,s[1]-.03,r),9.74]},ct(-1.2,1.2,12),2,{shade:.4}),n.plate("cabin",[[-.6,1.55],[.6,1.55],[.46,1.84],[0,1.9],[-.46,1.84]],.05,.012,{at:[0,0,8.36],shade:.8}),n.hose("gold",[[-.48,1.83,8.385],[-.25,1.885,8.4],[0,1.905,8.405],[.25,1.885,8.4],[.48,1.83,8.385]],.008,{steps:12,sides:5});for(let[i,r,s]of[[-.3,1.73,.06],[-.13,1.77,.07],[.05,1.775,.075],[.24,1.75,.065]])n.lathe("gold",[[s-.01,0],[s,.006],[s-.004,.016]],18,{at:[i,r,8.386],axis:[0,0,1]}),n.lathe("dial",[[s-.012,.004],[0,.004]],14,{at:[i,r,8.386],axis:[0,0,1],shade:.55});n.rod("steel",[0,1.6,8.42],[0,1.78,8.56],.018),n.hose("ivory",[[-.15,1.86,8.56],[-.15,1.78,8.57],[-.05,1.765,8.575],[.05,1.765,8.575],[.15,1.78,8.57],[.15,1.86,8.56]],.015,{steps:14});let t=(i,r)=>{let s=[[8.74,1.745],[8.8,1.77],[9,1.745],[9.12,1.76],[9.18,1.86],[9.23,2.02],[9.28,2.16],[9.29,2.2]],o=i*(s.length-1),a=Math.min(s.length-2,Math.floor(o)),c=o-a;return[r,Ze(s[a][1],s[a+1][1],c),Ze(s[a][0],s[a+1][0],c)]};n.patch("leather",(i,r)=>{let[,s,o]=t(r,i),a=Math.abs(i)**3*6;return[i,s+a*.5,o-a*1.2*r]},ct(-.23,.23,8),14,{shade:(i,r,[,s,o])=>e(s,o)*(1-.35*Math.cos(i*60)**8)}),n.block("leather",0,1.69,8.96,.44,.1,.42,.03,{shade:.45}),n.block("dark",0,1.99,9.31,.44,.44,.05,.02,{spin:[.24,0,0],shade:.4}),n.block("ivory",0,2.255,9.27,.25,.13,.075,.03,{spin:[.16,0,0],shade:.8});for(let i of[-.09,.09])n.patch("cream",(r,s)=>{let[,o,a]=t(Ze(.5,1,s),0);return[i+(r-.5)*.045+i*.12*Math.sin(3*s),o+.004,a-.014]},1,8,{shade:.85}),n.block("gold",i*1.1,1.9,9.165,.055,.035,.012,.004,{spin:[.3,0,0]})}function iw(n,e,t,i,r){let a=T=>je/2+.011/co(T),c=[1,4],l=[8.44-.145,8.44+.145],h=[...i.filter(T=>l.every(S=>Math.abs(T-S)>.02)),...l].sort((T,S)=>T-S),u=(T,S)=>nr(t(T,S),S),d=(T,S)=>jn(t(T,S),S),f=(T,S,[C,P])=>[C+P,S];n.patch("ivory",d,r.slice(0,c[0]+1),h,{normal:u,uv:f}),n.patch("ivory",d,r.slice(c[1]),h,{normal:u,uv:f}),n.patch("ivory",d,r.slice(c[0],c[1]+1),h.filter(T=>T<=l[0]),{normal:u,uv:f}),n.patch("ivory",d,r.slice(c[0],c[1]+1),h.filter(T=>T>=l[1]),{normal:u,uv:f});let g=(r[c[0]]+r[c[1]])/2,v=(r[c[1]]-r[c[0]])/2,m=(T,S)=>{let C=Math.cos(T),P=Math.sin(T),L=(Math.abs(C)**9+Math.abs(P)**9)**(-1/9);return[g+v*S*L*P,8.44+.145*S*L*C]},p=ct(0,2*je,32),_=[[.84,-.02],[.86,.008],[.93,.014],[1.02,.012],[1.1,.001]];n.patch("gold",(T,S)=>{let C=Math.min(3,Math.floor(S*4)),P=S*4-C,[L,F]=m(T,Ze(_[C][0],_[C+1][0],P)),k=u(L,F);return d(L,F).map((N,V)=>N+k[V]*Ze(_[C][1],_[C+1][1],P))},p,4,{flip:!1}),e.patch("glass",(T,S)=>d(...m(T,Math.max(.001,S*.86))),p,2,{lamp:.12,normal:(T,S)=>u(...m(T,Math.max(.001,S*.86)))});let[y,x,b,M,R]=[.1,1.235,1.5,8.44-.22,8.44+.24],A=(T,S,C)=>Ze(y,z1(S,C)-.012,T),E=(T,S,C)=>li(1.2-1.7*Math.hypot(T-.42,S-1.46,C-8.44),.08,1),w=(T,S)=>n.patch("cabin",T,4,4,{shade:(C,P,L)=>E(...L),lamp:0,...S});w((T,S)=>[y,Ze(x,b,T),Ze(M,R,S)],{flip:!0}),w((T,S)=>{let C=Ze(M,R,S);return[A(T,x,C),x,C]}),w((T,S)=>{let C=Ze(x,b,S);return[A(T,C,M),C,M]},{flip:!0}),w((T,S)=>{let C=Ze(x,b,S);return[A(T,C,R),C,R]}),n.block("cabin",.27,b-.03,8.44,.3,.06,.4,.012,{lamp:0}),n.block("dial",.46,b-.018,8.44,.05,.01,.12,.003,{lamp:0,shade:.6}),rw(n,.4,x+.004,8.44+.02)}function rw(n,e,t,i){let r=[[0,.012,.036,.098],[0,.03,.038,.1],[.004,.052,.037,.094],[.018,.074,.035,.076],[.034,.098,.033,.056],[.042,.125,.034,.05],[.044,.16,.037,.052],[.044,.186,.039,.054]],[s,o,a,c]=[0,1,2,3].map(h=>da(ct(0,1,7),r.map(u=>u[h])));n.patch("boot",(h,u)=>{let d=Math.max(0,-Math.cos(h))*(1-u);return[e+a(u)*Math.sin(h)*(1-.12*d),t+o(u)-.008*d,i+s(u)+c(u)*Math.cos(h)]},ct(0,2*je,16),ct(0,1,9),{flip:!0,lamp:0,shade:(h,u)=>.55+.45*u}),n.block("rubber",e,t+.007,i-.004,.074,.014,.198,.005,{lamp:0}),n.block("rubber",e,t+.018,i+.066,.066,.024,.06,.004,{lamp:0});let l=(h,u)=>[e+.039*Math.sin(h),t+.106+.016*(u-.5)+.012*Math.cos(h),i+.036+.058*Math.cos(h)];n.patch("leather",l,ct(0,2*je,14),1,{flip:!0,lamp:0}),n.lathe("gold",[[.008,0],[.014,.003],[.016,.007],[.012,.009]],12,{at:[e+.041,t+.107,i+.03],axis:[1,0,0],lamp:0})}function lp(n,e,t,i,r){let s=!e,o=s?.1:.14,a=s?.1:.145,c=n.frame.clone();n.frame.multiply(new Oe().makeTranslation(e,0,t));let l=[[r*.56,-.5],[r*.84,-.55],[r*.97,-.38],[r,-.09],[r*.97,0],[r,.09],[r*.97,.38],[r*.84,.55],[r*.56,.5]].map(([y,x])=>[y,x*o]);for(let y of[-1,1]){let x=[y*a,r,0];n.lathe("rubber",l,18,{at:x,axis:[1,0,0]}),n.lathe("silver",[[r*.57,.44*o],[r*.5,.4*o],[r*.42,.12*o],[r*.2,.2*o],[r*.17,.5*o],[0,.52*o]],14,{at:x,axis:[y,0,0]}),n.lathe("gold",[[r*.6,.43*o],[r*.57,.5*o]],16,{at:x,axis:[y,0,0]});for(let b=0;b<6;b++){let M=b*je/3;n.lathe("void",[[r*.06,0],[0,0]],6,{at:[x[0]+y*o*.22,r+r*.33*Math.cos(M),r*.33*Math.sin(M)],axis:[y,0,0]})}if(!s)for(let b of[-1,1])n.plate("gold",[[r*.5,0],[r*1.42,0],[r*1.42,.05],[r*.86,.14]].map(([M,R])=>[b*M,R]),.13,.008,{plane:"zy",at:x})}let h=s?.75:1;n.drum("steel",[0,r,0],.042*h,a*2-o,{axis:[1,0,0]});let u=r+(i-r)*.43;n.lathe("steel",[[0,-.075],[.05,-.07],[.066,-.02],[.066,.03],[.046,.06]].map(([y,x])=>[y*h,x]),16,{at:[0,r,0]}),n.rod("silver",[0,r+.05,0],[0,u+.02,0],.043*h,18),n.lathe("gold",[[.046,0],[.074,.004],[.078,.02],[.078,.042],[.07,.05]].map(([y,x])=>[y*h,x]),16,{at:[0,u,0]}),n.lathe("ivory",[[.068,0],[.07,.01],[.07,.19],[.082,.22],[.082,i-u]].map(([y,x])=>[y*h,x]),16,{at:[0,u+.05,0]});let d=(r+u)/2+.02,f=s?-.17:.19,g=Math.sign(f);for(let[y,x]of[[r+.03,d-.012],[u+.03,d+.012]]){let b=Math.hypot(f,x-y),M=[(y-x)/b*.022,f/b*.022];n.plate("steel",[[g*.05+M[0]*g,y+M[1]*g],[f,x+M[1]*.7*g],[f,x-M[1]*.7*g],[g*.05-M[0]*g,y-M[1]*g]],.045,.005,{plane:"zy"})}n.drum("gold",[0,d,f],.017,.075,{axis:[1,0,0],sides:10});let v=s?.5:.62;n.rod("silver",[0,u+.13,.06],[0,u+.13+(i-u)*.4,v*.62],.02*h),n.rod("steel",[0,u+.13+(i-u)*.36,v*.56],[0,i+.08,v],.03*h),n.drum("gold",[0,u+.12,.072],.024,.1,{axis:[1,0,0],sides:10}),n.hose("rubber",[[.05*h,r+.03,.03],[.1*h,r+.14,.07],[.105*h,u,.055],[.09*h,u+.2,.02],[.05,i,.02]],.008,{steps:14,sides:5});let m=s?.13:.2,p=s?.36:.42,_=s?.02:.005;n.block("void",0,i-.035+_,.1,m*2,.07,p*2,.004);for(let y=-2;y<=2;y++)n.block("bronze",0,i-.068+_,.1+y*p*.38,m*1.9,.012,.016,.002,{shade:.6});for(let y of[-1,1]){let x=[[.1-p,i+.01],[.1+p,i+.01],[.1+p*.82,i-.17],[.1-p*.78,i-.17]];n.plate("ivory",x,.014,.004,{plane:"zy",at:[y*(m+.02),0,0],spin:null}),n.plate("navy",x.map(([b,M])=>[Ze(.1,b,.86),Ze(i-.075,M,.78)]),.006,0,{plane:"zy",at:[y*(m+.011),0,0]});for(let b of[-.6,.6])n.drum("gold",[y*(m+.02),i+.004,.1+b*p],.012,.07,{axis:[0,0,1],sides:8})}if(s){n.block("steel",0,u+.16,-.075,.13,.05,.05,.01);for(let y of[-1,1])n.lathe("gold",[[.02,0],[.036,.01],[.04,.05],[.033,.052]],14,{at:[y*.042,u+.16,-.09],axis:[0,0,-1]}),n.lathe("warm",[[.034,.04],[0,.046]],12,{at:[y*.042,u+.16,-.09],axis:[0,0,-1],shade:.4})}n.frame.copy(c)}function sw(n){let t=(s,o,a=0)=>{let c=jn(s,o),l=nr(s,o);return[-1*(c[0]+a*l[0]),c[1]+a*l[1],o+a*l[2]]},i=(s,o,a,c,l,h,u)=>n.patch(s,(d,f)=>{let g=1+.16*Math.sin(3*d+u)+.1*Math.sin(7*d+2*u)+.05*Math.sin(13*d);return t(o+c*f*g*Math.sin(d),a+l*f*g*Math.cos(d),h)},ct(0,2*je,22),1,{flip:!0,normal:(d,f)=>{let[g,v,m]=nr(o+c*f*Math.sin(d),a+l*f*Math.cos(d));return[-1*g,v,m]}});for(let[s,o,a,c,l]of[[1.36,8.17,.1,.12,1],[1.44,8.34,.05,.05,4],[1.3,8.03,.035,.05,2.6]])i("primer",s,o,a,c,.0014,l),i("bare",s,o,a*.72,c*.8,.0022,l+.3);let r=[[1.02,8.1,0],[1.04,8.1,.055],[1.06,8.14,.075],[1.09,8.32,.075],[1.1,8.36,.055],[1.1,8.37,0]].map(([s,o,a])=>t(s,o,a));n.hose("gold",r,.013,{steps:20}),n.hose("polished",[r[2],r[2].map((s,o)=>(s+r[3][o])/2),r[3]],.0136,{steps:6});for(let s of[7.94,8.22])n.plate("steel",qc(-1*.53,1.29,.03,-1*.94,.4,.024,4),.02,.004,{at:[0,0,s]}),n.bolt("gold",[-1*.53,1.29,s+(s<8?-.01:.01)],.02,.012,[0,0,s<8?-1:1]),n.block("rubber",-1*.945,.385,s,.06,.03,.034,.006);for(let s of[.94,.55]){let o=Ze(.53,.94,(1.29-s)/.89);n.block("dark",-1*o,s,8.08,.15,.026,.26,.006),n.block("polished",-1*(o+.073),s+.003,8.08,.012,.026,.25,0);for(let a=-3;a<=3;a++)n.block("bronze",-1*(o-.008),s+.0145,8.08+a*.036,.11,.006,.01,0);n.block("bare",-1*(o+.012),s+.0148,8.075,.085,.0045,.12,0)}}function ow(n,e){let t=(i,r,s,o,a,c)=>{let[l,h,u,d]=e[i],f=(g,v)=>{let m=r+(g-.5)*o,p=s+(.5-v)*a/Math.max(.4,co(m));return[jn(p,m),nr(p,m)]};n.patch("ink",(g,v)=>{let[m,p]=f(g,v);return[c*(m[0]+.002*p[0]),m[1]+.002*p[1],m[2]]},6,3,{flip:c<0,uv:(g,v)=>[c>0?Ze(u,l,g):Ze(l,u,g),Ze(h,d,v)]})};t("ground",7.705,2.12,.2,.06,-1),t("ground",7.705,2.12,.2,.06,1),t("service",10.675,2.12,.34,.11,-1),t("service",10.675,2.12,.34,.11,1)}function qc(n,e,t,i,r,s,o=7){let a=Math.atan2(r-e,i-n),c=Math.acos(li((t-s)/Math.hypot(i-n,r-e),-1,1)),l=(h,u,d,f,g)=>ct(f,g,o).map(v=>[h+d*Math.cos(v),u+d*Math.sin(v)]);return[...l(n,e,t,a+c,a+2*je-c),...l(i,r,s,a-c,a+c)]}var ao=(n,e,t,i=3)=>[[1,1],[-1,1],[-1,-1],[1,-1]].flatMap(([r,s],o)=>ct(o*je/2,(o+1)*je/2,i).map(a=>[r*(n/2-t)+t*Math.cos(a),s*(e/2-t)+t*Math.sin(a)]));function aw(n,e,t){let i=new Oe().makeTranslation(4.6,0,6.5);n.frame.copy(i),e.frame.copy(i),n.bake=(f,g)=>[(.42+.58*fn(f.y,.05,.62))*(.7+.3*fn(g.y,-1,.2)),fn(f.y,.1,.8)],n.block("steel",0,.43,.1,1.18,.15,.96,.03),n.block("gold",0,.51,.1,1.1,.022,.9,.006),n.block("dark",0,.335,.1,.86,.06,.72,.02);for(let f of[-.41,.61]){n.block("rubber",0,.43,f,1.2,.1,.06,.02);for(let g of[-.42,.42])n.drum("bare",[g,.43,f+Math.sign(f)*.033],.02,.012,{axis:[0,0,1],sides:6})}let r=[[-.35,.53],[-.35,.8],[-.255,1.12],[-.16,1.2],[.42,1.2],[.545,1.1],[.565,.98],[.565,.53]];n.plate("ivory",r,.84,.022,{plane:"zy"}),n.plate("navy",[[-.13,1.19],[-.09,1.245],[.38,1.245],[.43,1.19]],.7,.014,{plane:"zy"});for(let f of[-.352,.352])n.hose("gold",[[f,1.21,-.13],[f,1.252,-.09],[f,1.252,.38],[f,1.21,.425]],.008,{steps:10});n.lathe("bronze",[[.262,0],[.262,.03],[.25,.038]],32,{at:[0,1.243,.13]}),n.lathe("gold",[[.25,.034],[.238,.05],[.224,.05]],32,{at:[0,1.243,.13]}),n.lathe("steel",[[.224,.042],[.216,.046],[.216,.1],[.2,.112],[.172,.112]],32,{at:[0,1.243,.13]}),n.lathe("gold",[[.176,.11],[.168,.122],[.156,.122]],32,{at:[0,1.243,.13]}),n.lathe("navy",[[.158,.114],[.12,.132],[.06,.14],[0,.14]],28,{at:[0,1.243,.13]}),n.lathe("gold",[[.055,.136],[.05,.16],[.035,.17],[0,.172]],16,{at:[0,1.243,.13]});for(let f=0;f<12;f++){let g=(f+.5)*je/6;n.bolt("bare",[.237*Math.cos(g),1.291,.13+.237*Math.sin(g)],.0105,.01)}let s=.29,o=(f,g,v)=>[f,g+v*.28,-.362+(g-.8)*.3-v*.96],a=[s,0,0];for(let[f,g]of[[.55,-.351],[1.115,-.258]])n.rod("gold",[-.42,f,g],[.42,f,g],.006,6);n.both(()=>{n.rod("gold",[.418,.56,-.349],[.418,1.11,-.262],.006,6),n.block("seam",.3,.845,-.3475,.22,.0035,.004,0,{spin:a,shade:.8})}),n.block("dark",0,.665,-.36,.56,.24,.05,.018),n.block("gold",0,.665,-.376,.53,.212,.03,.012),n.block("void",0,.665,-.386,.504,.186,.026,.008);let c=ct(-1.05,4.2,22).map(f=>[-.09+.05*Math.cos(f),.665+.05*Math.sin(f),-.403]);n.hose("power",c,.0085,{steps:20,sides:5}),n.rod("power",[-.09,.667,-.403],[-.09,.737,-.403],.0085,8);for(let f=0;f<5;f++){let g=.032+.021*f;n.block("power",-.004+f*.034,.607+g/2,-.402,.022,g,.012,0)}for(let f of[.585,.745])n.hose("polished",[[-.25,f,-.37],[-.245,f,-.44],[-.2,f,-.455],[.2,f,-.455],[.245,f,-.44],[.25,f,-.37]],.0095,{steps:14,sides:5});for(let f of[-.055,.235])n.rod("polished",[f,.585,-.455],[f,.745,-.455],.007);for(let f=0;f<5;f++)n.block("steel",0,.868+f*.031,-.346+f*.0094,.225,.008,.028,0,{spin:[-.5,0,0]});n.plate("gold",ao(.262,.172,.02),.02,.005,{at:o(0,.93,.002),spin:a}),n.plate("void",ao(.238,.148,.014),.02,0,{at:o(0,.93,.004),spin:a}),n.both(()=>{let f=o(.25,.965,.02);n.plate("gold",ao(.21,.175,.04),.05,.008,{at:f,spin:a}),n.plate("dark",ao(.17,.135,.028),.012,0,{at:o(.25,.965,.046),spin:a}),n.plate("warm",ao(.145,.11,.022),.008,0,{at:o(.25,.965,.05),spin:a,shade:.8});for(let g of[-.036,.036])n.rod("bronze",o(.25+g,.89,.066),o(.25+g,1.045,.066),.0055,6);n.rod("bronze",o(.165,.968,.068),o(.335,.968,.068),.0055,6)}),n.both(()=>{n.plate("ivory",[[-.13,.53],[-.13,1.02],[-.06,1.12],[.42,1.12],[.5,1.04],[.5,.53]],.17,.02,{plane:"zy",at:[.47,0,0]}),n.plate("gold",ao(.25,.3,.03),.012,0,{plane:"zy",at:[.558,.77,.33]}),n.plate("void",ao(.222,.272,.022),.01,0,{plane:"zy",at:[.562,.77,.33]});for(let b=-4;b<=4;b++)for(let M of[-1,1])n.rod("bronze",[.569,.77-.128,.33+b*.024-M*.02],[.569,.77+.128,.33+b*.024+M*.02],.0032,4);for(let[b,M]of[[.6,-.08],[.6,.46],[.96,.46]])n.drum("bare",[.558,b,M],.012,.008,{axis:[1,0,0],sides:6});let f=[.6,.97,.1],g=[.6,.7,-.27];n.lathe("steel",[[.135,-.06],[.135,0],[.122,.012],[.11,.012]],24,{at:[.555,f[1],f[2]],axis:[1,0,0]}),n.plate("ivory",qc(f[2],f[1],.098,g[2],g[1],.082),.062,.01,{plane:"zy",at:[.612,0,0]});for(let[b,M,R,A]of[[.64,...f.slice(1),.082],[.64,...g.slice(1),.068]])n.lathe("gold",[[A,-.01],[A,.012],[A*.88,.02],[A*.78,.02]],24,{at:[b,M,R],axis:[1,0,0]}),n.lathe("dark",[[A*.8,.006],[A*.66,.018],[A*.5,.018]],20,{at:[b,M,R],axis:[1,0,0]}),n.lathe("silver",[[A*.5,.01],[A*.46,.034],[A*.34,.042],[0,.042]],14,{at:[b,M,R],axis:[1,0,0]});let v=[.71,1.06,.42],m=[.71,.8,-.29],p=b=>v.map((M,R)=>Ze(M,m[R],b)),_=m.map((b,M)=>b-v[M]);n.plate("steel",qc(v[2],v[1],.045,.4,.93,.07),.03,.005,{plane:"zy",at:[.665,0,0]}),n.block("steel",.61,.95,.41,.13,.1,.12,.012);for(let b of[v,m])n.drum("silver",b,.024,.125,{axis:[1,0,0],sides:12});n.plate("steel",qc(m[2],m[1],.042,g[2],g[1],.06),.026,.005,{plane:"zy",at:[.668,0,0]}),n.drum("steel",p(.05),.036,.07,{axis:_,sides:14}),n.rod("ivory",p(.1),p(.58),.046,18);for(let[b,M]of[[.1,.05],[.33,.05],[.58,.052]])n.drum("gold",p(b),M,.024,{axis:_,sides:14});n.hose("rubber",[p(.6),p(.7),p(.79)],.036,{steps:14,sides:10,swell:(b,M)=>(M%2?.74:1.06)*(1-.22*b)}),n.rod("silver",p(.78),p(.97),.021,12),n.drum("steel",p(.97),.036,.05,{axis:_,sides:12}),n.block("steel",.575,.7,-.335,.11,.12,.13,.014),n.hose("rubber",[[.57,.7,-.36],[.535,.7,-.43],[.47,.7,-.475]],.062,{steps:10,sides:10,swell:(b,M)=>M%2?.82:1.04}),n.block("steel",.425,.7,-.5,.11,.17,.13,.016),n.lathe("gold",[[.052,-.006],[.052,.012],[.044,.02],[.03,.02]],18,{at:[.425,.7,-.565],axis:[0,0,-1]}),n.lathe("dark",[[.034,.006],[.02,.03],[0,.032]],12,{at:[.425,.7,-.565],axis:[0,0,-1]});for(let b of[-1,1]){let M=[[.425,.028],[.445,.075],[.43,.13],[.37,.175],[.225,.185],[.145,.155],[.118,.1],[.128,.058],[.17,.058],[.187,.098],[.24,.118],[.315,.112],[.35,.07],[.36,.028]].map(([R,A])=>[R,.7+b*A]);n.plate("silver",M,.062,.008,{at:[0,0,-.55]}),n.plate("ivory",[[.405,.1],[.36,.145],[.235,.158],[.225,.14],[.33,.13],[.385,.085]].map(([R,A])=>[R,.7+b*A]),.066,0,{at:[0,0,-.55]}),n.block("rubber",.149,.7+b*.051,-.55,.044,.02,.058,.004);for(let R=0;R<5;R++)n.block("rubber",.205+R*.028,.7+b*(.104+.006*Math.sin(R*.8)),-.55,.017,.018,.058,.003,{spin:[0,0,b*.7]});for(let[R,A,E]of[[.405,.07,.018],[.19,.15,.011]])n.drum("bronze",[R,.7+b*A,-.55],E,.084,{axis:[0,0,1],sides:10});n.rod("silver",[.452,.7+b*.03,-.485],[.43,.7+b*.11,-.515],.011,8)}let y=[[[.33,1.222,.38],[.33,1.33,.38],[.47,1.39,.33],[.66,1.33,.24],[.7,1.17,.22],[.71,1.04,.23]],[[.33,1.222,.24],[.33,1.32,.23],[.46,1.36,.12],[.55,1.24,-.1],[.56,1,-.3],[.505,.87,-.42],[.44,.84,-.47],[.425,.775,-.49]]];for(let b of y){n.hose("rubber",b,.0165,{steps:20,sides:6});for(let[M,R]of[[b[0],b[1]],[b.at(-1),b.at(-2)]]){let A=R.map((T,S)=>T-M[S]),E=Math.hypot(...A),w=T=>M.map((S,C)=>S+A[C]/E*T);n.drum("gold",w(.012),.027,.024,{axis:A,sides:6}),n.drum("silver",w(.036),.021,.03,{axis:A,sides:8})}}let x=[[.4,1.11,-.02],[.4,1.2,-.02],[.42,1.29,0],[.43,1.31,.06],[.43,1.31,.42],[.42,1.29,.48],[.4,1.2,.5],[.4,1.11,.5]];n.hose("gold",x,.0175,{steps:18,sides:6}),n.hose("rubber",[[.43,1.31,.12],[.43,1.31,.24],[.43,1.31,.36]],.0215,{steps:8,sides:8});for(let b of[-.22,.44]){n.lathe("gold",[[.052,0],[.06,.012],[.06,.03],[.045,.04]],16,{at:[.5,.32,b]}),n.block("steel",.5,.31,b+.02,.135,.022,.12,.008);for(let M of[-1,1])n.plate("steel",qc(b+.02,.3,.032,b+.05,.158,.036,3),.014,0,{plane:"zy",at:[.5+M*.062,0,0]});n.lathe("rubber",[[.09,-.046],[.138,-.05],[.156,-.022],[.151,-.006],[.151,.006],[.156,.022],[.138,.05],[.09,.046]],16,{at:[.5,.158,b+.05],axis:[1,0,0]});for(let M of[-1,1])n.lathe("bronze",[[.093,.038],[.075,.03],[0,.034]],14,{at:[.5,.158,b+.05],axis:[M,0,0]});n.drum("gold",[.5,.158,b+.05],.017,.16,{axis:[1,0,0],sides:10})}});let[l,h,u,d]=t.tug;n.block("gold",...o(0,1.066,.004),.3,.056,.014,.004,{spin:a}),e.add("ink",new Mt(.29,.046),{matrix:new Oe().makeRotationY(je),spin:a,at:o(0,1.066,.0125)}),Uu(e,l,h,u,d),n.bake=null,n.frame.identity(),e.frame.identity()}function Uu(n,e,t,i,r){let{uv:s}=n.last().attributes;for(let o=0;o<s.count;o++)s.setXY(o,Ze(e,i,s.getX(o)),Ze(t,r,s.getY(o)))}function cw(n,e,t){let i=new Oe().makeTranslation(-6,0,6.6);n.frame.copy(i),e.frame.copy(i),n.bake=(o,a)=>[(.4+.6*fn(o.y,.1,1))*(.72+.28*fn(a.y,-1,.3)),1],n.block("steel",0,.1,0,1.56,.2,1.36,.02),n.block("gold",0,.2,0,1.5,.014,1.3,.004),n.block("steel",0,.204,0,1.45,.012,1.25,0,{shade:.6});for(let o=-6;o<=6;o++)n.block("dark",o*.11,.211,-.5,.07,.008,.28,.002);n.both(()=>{for(let o of[-.6,.6])n.block("steel",.735,1.2,o,.07,2,.075,.01),n.block("gold",.735,.25,o,.1,.09,.1,.01),n.plate("steel",[[0,0],[-.17,0],[0,-.17]],.02,.003,{at:[.71,2.14,o]});for(let o of[.55,2.18])n.block("steel",.735,o,0,.055,.06,1.2,.008);n.rod("gold",[.72,1.02,-.56],[.72,1.02,.56],.02)});for(let o of[-.6,.6])n.block("steel",0,2.18,o,1.54,.075,.08,.01);n.rod("gold",[-.7,2.03,.3],[.7,2.03,.3],.034,16);for(let[o,a]of[-.48,0,.48].entries()){let c=[[.21,.2,.17],[.23,.205,.175],[.9,.205,.175],[1.36,.205,.175],[1.45,.19,.16],[1.52,.14,.112],[1.545,.05,.045],[1.55,.001,.001]],l=[0,1,2].map(x=>da(ct(0,1,c.length-1),c.map(b=>b[x]))),h=(x,b)=>{let M=Math.max(l[1](b),.001),R=Math.max(l[2](b),.001),[A,E]=Fu(x,M-.11,.11);return[a+A,l[0](b),.02+E*R/.11]};n.patch("navy",h,ys,[0,1,2,3,3.5,4,4.5,5,5.5,6,7].map(x=>x/7),{flip:!0,uv:(x,b,[M,R,A])=>[M+A,R]});for(let x of[.33,1.3])n.patch("gold",(b,M)=>{let[R,A]=Fu(b,.098,.114+.008*Math.sin(je*M));return[a+R,x+(M-.5)*.024,.02+A*1.57]},ys,3,{flip:!0});let u=[a,1.74,-.3],d=[0,0,-1];n.rod("bronze",[a,1.53,.02],[a,1.74,.02],.036,14),n.drum("gold",[a,1.565,.02],.052,.035),n.lathe("bronze",[[0,-.36],[.05,-.36],[.06,-.3],[.09,-.12],[.13,-.06],[.138,0]],20,{at:u,axis:d}),n.lathe("gold",[[.138,-.005],[.156,.004],[.162,.022],[.156,.042],[.14,.05],[.125,.036]],36,{at:u,axis:d}),n.lathe("dark",[[.126,.042],[.118,-.012]],28,{at:u,axis:d,shade:.55}),e.lathe("glass",[[.127,.04],[.085,.056],[0,.064]],24,{at:u,axis:d,lamp:.035}),n.lathe("cream",[[.119,-.012],[0,-.012]],28,{at:u,axis:d,shade:.8}),e.add("ink",new $i(.117,32).rotateY(je),{at:[a,1.74,-.2895]}),Uu(e,...t.dial);let f=[.72,-2.2,.35][o],g=x=>[a+x*Math.sin(f),1.74+x*Math.cos(f),-.312];n.rod("void",g(-.03),g(.088),.0032,5),n.drum("gold",[a,1.74,-.313],.011,.014,{axis:d,sides:12}),n.hose("bronze",[[a+.1,1.7,-.14],[a+.15,1.62,-.1],[a+.16,1.5,-.06],[a+.15,1.4,0]],.011,{steps:8,sides:5});let v=a-.11,m=[.24,.03,.17][o];for(let x of[.93,1.235])n.drum("gold",[v,x,-.185],.027,.04,{sides:12}),n.rod("gold",[v,x,-.185],[v,x,-.13],.014,8);n.rod("void",[v,.945,-.176],[v,1.22,-.176],.009,6),n.rod("fuel",[v,.945,-.187],[v,.945+m,-.187],.0115,8,{shade:.8}),e.rod("glass",[v,.945,-.187],[v,1.22,-.187],.018,10,{lamp:.14});let p=a+.075;n.patch("primer",(x,b)=>[p+.012+.085*b*(1+.13*Math.sin(4*x+o))*Math.sin(x),1.06+.15*b*(1+.1*Math.sin(5*x+2*o))*Math.cos(x),-.1575],ct(0,2*je,22),1),n.patch("bare",(x,b)=>[p+.015+.055*b*(1+.16*Math.sin(3*x+o))*Math.sin(x),1.08+.1*b*(1+.12*Math.sin(5*x+o))*Math.cos(x),-.1585],ct(0,2*je,22),1),n.block("dark",p,.955,-.2,.09,.09,.09,.012),n.lathe("gold",[[.03,0],[.046,.05],[.05,.06],[.043,.062]],14,{at:[p,.945,-.21],axis:[0,1,-.28]}),n.hose("silver",[[p,.95,-.215],[p,1.03,-.24],[p,1.1,-.262],[p,1.15,-.29]],.0185,{steps:6,sides:8}),n.hose("steel",[[p,1.1,-.262],[p,1.155,-.292],[p,1.18,-.34],[p,1.165,-.4]],.031,{steps:9,sides:8,swell:x=>1.05-.25*Math.abs(x-.45)}),n.hose("gold",[[p,1.1,-.29],[p,1.075,-.33],[p,1.085,-.385],[p,1.14,-.405]],.0065,{steps:9,sides:4}),n.hose("bronze",[[p,1.14,-.315],[p,1.115,-.34],[p,1.115,-.375]],.0075,{steps:8,sides:5});let _=[.33,.29,.34][o],y=[[p,1.155,-.41],[p+.01,1.06,-.46],[p+.025,.72,-.47],[p+.02,_+.03,-.44],[p-.05,_-.035,-.4],[p-.14,_+.02,-.36],[p-.185,.47,-.29],[p-.185,.56,-.2],[p-.185,.57,-.155]];n.hose("rubber",y,.0195,{steps:28,sides:6});for(let[x,b]of[[y[0],[0,-1,-.3]],[y[8],[0,0,-1]]])n.drum("gold",x,.031,.032,{axis:b,sides:6}),n.drum("silver",x.map((M,R)=>M+b[R]*.03),.026,.036,{axis:b,sides:9})}n.block("gold",0,1.42,-.6,1.42,.024,.03,.005),n.block("gold",0,1.42,-.622,.56,.102,.02,.005),e.add("ink",new Mt(.54,.084),{matrix:new Oe().makeRotationY(je),at:[0,1.42,-.6335]}),Uu(e,...t.fuel);let r=(o,a)=>[.03+(o-.5)*.062,.925-a*.115+.006*Math.sin(6*o),-.44+.02*a*a+.01*o];n.patch("cream",r,3,5,{lamp:.9}),n.patch("cream",r,3,5,{flip:!0}),n.hose("bronze",[[.03,.92,-.44],[.045,.99,-.42],[.07,1.075,-.35]],.0022,{steps:8,sides:4});for(let o=0;o<4;o++)n.block("seam",.034,.885-o*.018,-.4395+.002*o,.044-.012*(o===3),.0024,.002,5e-4);let s=[.7,1.62,-.655];n.block("dark",s[0],s[1],s[2]+.012,.1,.17,.03,.01);for(let o=-2;o<=2;o++)n.block("void",s[0],s[1]+.035+o*.013,s[2]-.004,.06,.005,.006,.001);n.drum("dial",[s[0],s[1]-.045,s[2]-.004],.0085,.01,{axis:[0,0,1],sides:12}),n.hose("gold",[[s[0],s[1]-.1,s[2]+.02],[s[0],s[1]-.115,s[2]-.01],[s[0],s[1]-.1,s[2]-.02]],.006,{steps:8}),n.lathe("dark",[[0,-.05],[.017,-.046],[.02,-.01],[.026,.012],[.032,.03],[.032,.05]],18,{at:[s[0],s[1]-.16,s[2]+.005],axis:[0,1,-.15]}),n.lathe("silver",[[.032,.046],[.033,.062],[.024,.078],[0,.084]],18,{at:[s[0],s[1]-.16,s[2]+.005],axis:[0,1,-.15]}),n.hose("rubber",ct(0,1,84).map(o=>{let a=[Ze(s[0],.725,o),Ze(s[1]-.212,.72,o)-.13*Math.sin(je*o),Ze(s[2]+.01,-.63,o)],c=o*2*je*15;return[a[0]+.013*Math.cos(c),a[1],a[2]+.013*Math.sin(c)-.012]}),.0036,{steps:112,sides:3}),n.plate("steel",[[-.7,2.08],[-.6,2.14],[-.56,2.14],[-.56,2.08]],1.24,.005,{plane:"zy"}),n.block("warm",0,2.083,-.625,1.1,.014,.05,.004,{shade:.55}),n.bake=null,n.frame.identity(),e.frame.identity()}var xs=[5.25,7,8.75,10.5,12.25],hp=n=>[[7.77,0],[7.77,2.3],[7.3-.34*n,3.45-.05*n],[6.95-.62*n,4.32-.16*n],[6-.75*n,4.8-.24*n],[1.95-.1*n,5.95-.5*n],[0,5.95-.5*n]];function lw(n,e,t){n.block("wall",0,3.15,14.12,16.2,6.3,.18,0,{shade:.2}),n.block("wall",0,6.39,9,16.2,.18,10.2,0,{shade:.28}),n.both(()=>{n.block("wall",8.09,3.15,9,.18,6.3,10.2,0,{shade:.3});for(let[v,m]of xs.entries()){let p=hp(v/(xs.length-1)),_=(A,E,w)=>(.34+.66*fn(E,7.5,1.2))*(1-.35*fn(w,.1,.5)),y=[[.52,-.1,"web"],[.18,-.1,"web"],[.18,-.21,"steel"],[.045,-.21,"gold"],[.02,-.21,"gold"],[0,-.19,"steel"],[0,-.06,"gold"],[0,-.045,"void"],[0,.045,"gold"],[0,.06,"steel"],[0,.19,"gold"],[.02,.21,"gold"],[.045,.21,"steel"],[.18,.21,"web"],[.18,.1,"web"],[.52,.1]];n.beam(p,y,{shade:_,at:[0,0,m],lamp:.02});for(let A of[2,3,4]){let[E,w]=p[A];n.bolt("bronze",[E+.11,w+.06,m-.21],.045,.02,[0,0,-1],{shade:.7})}if(n.block("steel",7.69,.62,m,.16,1.24,.5,.03,{shade:.75,lamp:.15}),n.block("gold",7.608,1.2,m,.012,.03,.44,.002,{shade:.8}),n.block("void",7.606,.74,m,.012,.62,.13,.002),n.block("service",7.601,.74,m,.012,.54,.045,.003),n.block("gold",7.6,.74,m,.016,.02,.14,.002),v===xs.length-1)continue;let x=m+.875,b=A=>1.1*Math.exp(-Math.abs(A-2.55)*1.25);n.patch("panel",(A,E)=>[7.93,Ze(.46,2.72,A),x+(E-.5)*1.3],6,4,{shade:(A,E)=>.35+.4*A,lamp:.5,uv:(A,E,[,w,T])=>[T,w]});let{tone:M}=n.last().attributes,{position:R}=n.last().attributes;for(let A=0;A<M.count;A++){let E=1-Math.min(1,Math.abs(R.getZ(A)-x)/.72)**2*.65;M.array[4*A+2]=255*li(b(R.getY(A))*E,0,1)}for(let A of[-.68,.68])n.block("steel",7.92,1.6,x+A,.07,2.3,.07,0,{shade:.5,lamp:.12});for(let A of[-.44,.44])n.block("bronze",7.922,1.45,x+A,.012,1.5,.014,.002,{shade:.8,lamp:.4});n.block("void",7.925,1.02,x,.012,.26,.52,0);for(let A=0;A<5;A++)n.block("steel",7.918,.93+A*.046,x,.014,.012,.5,.002,{shade:.8,lamp:.3});n.block("steel",7.52,2.86,x,.84,.1,1.36,0,{shade:.6}),n.block("gold",7.095,2.88,x,.014,.035,1.34,.003,{shade:.9}),n.block("dark",7.5,2.79,x,.5,.05,.9,0,{shade:.6}),n.block("service",7.5,2.762,x,.07,.012,.62,.003);for(let A of[-.62,-.31,0,.31,.62])n.rod("gold",[7.12,2.9,x+A],[7.12,3.36,x+A],.011,4,{shade:.8});for(let A of[3.12,3.36])n.rod("gold",[7.12,A,x-.69],[7.12,A,x+.69],A>3.2?.017:.009,6,{shade:.9});for(let A of[-.4,.4])n.plate("steel",[[7.95,2.8],[7.2,2.8],[7.95,2.4]],.035,.004,{at:[0,0,x+A],shade:.5,lamp:.2})}n.block("steel",7.88,.225,9,.22,.45,9.7,.012,{shade:.55}),n.block("gold",7.77,.44,9,.012,.022,9.7,.003,{shade:.8});for(let v of[.7,.96])n.rod("gold",[7.8,v,4.3],[7.8,v,13.7],.014,8,{shade:.7,lamp:.1});let f=44;((v,m)=>n.patch("wall",(p,_)=>[Math.round(p*f*2)%2?7.99:7.9,Ze(v,m,_),Ze(4.2,13.95,p)],f*2,2,{shade:(p,_)=>(Math.round(p*f*2)%2?.12:.75)*(1-.8*_),normal:()=>[-.94,0,-.34],flip:!0}))(2.95,6.2);for(let v=0;v<xs.length-1;v++){let m=hp(v/4),p=hp((v+1)/4);for(let _ of[3,4,5]){let y=_===5?.3:.26;n.rod(_===4?"steel":"dark",[m[_][0]+.1,m[_][1]+y,xs[v]],[p[_][0]+.1,p[_][1]+y,xs[v+1]],_===4?.045:.07,6,{shade:.6})}n.rod("bronze",[m[5][0]-.7,m[5][1]+.22,xs[v]],[p[5][0]-.7,p[5][1]+.22,xs[v+1]],.022,6,{shade:.7})}});let i=44,r=5.6,s=f=>1.25*Math.exp(-f*.95);n.patch("wall",(f,g)=>{let v=Math.round(f*i*2);return[Ze(-r,r,f),Ze(.02,5.9,g),v%2?14.02:13.93]},i*2,[0,.06,.14,.25,.4,.6,1],{normal:f=>{let g=Math.round(f*i*2)%2?.3:-.3;return[g,0,-Math.sqrt(1-g*g)]},shade:(f,g)=>(Math.round(f*i*2)%2?.2:.9)*(1-.72*g)});{let{tone:f,position:g}=n.last().attributes;for(let v=0;v<f.count;v++)f.array[4*v+2]=255*li(s(g.getY(v)),0,1)*(f.array[4*v+1]>60?1:.3)}let o=(f,g)=>[[f,-.02,g],[f*.6,-.034,g],[-f*.6,-.034,g],[-f,-.02]],a=(f,g)=>.55+.45*Math.exp(-g*.5);n.both(()=>{for(let[g,v]of[[.022,[[.12,.1],[.12,3.05],[.46,3.4],[.46,3.75],[.9,4.06],[3.95,4.06]]],[.014,[[.27,.1],[.27,2.55],[.8,3.05],[.8,3.42],[1.22,3.72],[3.7,3.72],[4.5,3],[4.5,.1]]],[.014,[[.42,.1],[.42,2.1],[1.14,2.75],[1.14,3.1],[1.5,3.4],[3.45,3.4],[4.16,2.76],[4.16,.1]]],[.026,[[4.85,.1],[4.85,3.2],[3.95,4.06]]]])n.beam(v,o(g,"inlay"),{at:[0,0,13.92],shade:a,lamp:.25});let f=[[5.35,0],[5.35,3.5],[4.3,4.5],[1.75,4.98],[0,4.98]];n.beam(f,[[.62,-.02,"web"],[.2,-.02,"web"],[.2,-.1,"steel"],[.03,-.1,"inlay"],[0,-.075,"steel"],[0,.2]],{at:[0,0,13.84],shade:(g,v)=>.3+.5*fn(v,6,.5),lamp:.1}),n.block("wall",6.9,2.9,13.93,2.3,5.8,.06,.01,{shade:.25});for(let g=0;g<4;g++)n.block("steel",1+g*1.18,.17,13.86,.78,.16,.1,.012,{shade:.6}),n.block("service",1+g*1.18,.18,13.806,.5,.035,.012,.003);n.block("inlay",2.72,.3,13.86,5.2,.02,.06,.004,{shade:.9})});let c=5.4,l=13.72,h=(f,g)=>ct(0,16,16).slice(0,-1).map(v=>{let m=v*je/8,p=g*(v%2?.765:1);return[f+p*Math.cos(m),c+p*Math.sin(m)]});n.plate("navy",[[-1.86,5.05],[1.86,5.05],[2.16,5.4],[1.86,5.76],[-1.86,5.76],[-2.16,5.4]],.06,.012,{at:[0,0,l+.06],shade:.85});let u=(f,g)=>{let v=[...f,f[0],f[1]];n.beam(v,[[g,0,"gold"],[g*.3,-.022,"gold"],[-g,0]],{at:[0,0,l+.022]})};u([[-1.86,5.05],[1.86,5.05],[2.16,5.4],[1.86,5.76],[-1.86,5.76],[-2.16,5.4]],.02);for(let f of[-1.24,0,1.24])u(h(f,.345),.02),u(h(f,.2),.011);for(let f of[-.62,.62])for(let g of[-1,1])n.beam([[f-.275,c+g*.12],[f-.13,c],[f,c+g*.13],[f+.13,c],[f+.275,c+g*.12]],[[.013,0,"gold"],[0,-.018,"gold"],[-.013,0]],{at:[0,0,l+.02]});n.block("gold",0,4.68,13.74,2.36,.3,.06,.014),n.block("dark",0,4.68,13.71,2.3,.245,.02,.006),e.add("ink",new Mt(2.2,.2),{matrix:new Oe().makeRotationY(je),at:[0,4.68,13.697]}),Uu(e,...t.sign);let d=(f,g)=>ct(0,4,4).map(v=>[f*Math.cos(v*je/2+g),f*Math.sin(v*je/2+g)]);for(let f of[0,je/4])for(let[g,v,m,p,_]of[["gold",.9,1,.05,5.12],["work",.925,.975,.012,5.09]]){let y=d(m*1.05,f),x=d(v*1.05,f);for(let b=0;b<4;b++){let M=[y[b],y[b+1],x[b+1],x[b]];n.plate(g,M,p,.002,{plane:"xz",at:[0,_+(f?.003:0),8.9],lamp:0})}}for(let[f,g]of[[.74,.74],[-.74,.74],[.74,-.74],[-.74,-.74]])n.rod("bronze",[f,5.13,8.9+g],[f*.8,6.3,8.9+g*.8],.012,6)}function hw(n){let a=new Uint8Array(196608),c=(u,d)=>1-fn(u,0,d);for(let u=0;u<256;u++)for(let d=0;d<384;d++){let f=Ze(-7.6,7.6,(d+.5)/384),g=Ze(4.3,13.75,(u+.5)/256),v=1-fn(Math.hypot(f/5.1,(g-9.4)/4.1),.34,1),m=.22+.78*V1(f*.97,.1,9.4+(g-9.4)*.97,.26);for(let[y,x,b]of[[0,8.12,.34],[-1.95,10.55,.46],[1.95,10.55,.46],[-.95,8.18,.3]])m*=1-.8*c(Math.hypot(f-y,g-x),b);for(let[y,x,b,M]of[[4.6,6.6,.56,.42],[-6,6.6,.74,.62]])m*=1-.9*c(Math.hypot(Math.max(0,Math.abs(f-y)-b),Math.max(0,Math.abs(g-x)-M)),.42);let p=Math.max(c(Math.hypot(f-4.6,g-5.3),1.7)*.4,c(Math.hypot(f+6,g-5.5),1.5)*.34),_=2*(u*384+d);a[_]=255*li(Math.max(v,p),0,1),a[_+1]=255*li(m,0,1)}let l=new qt(a,384,256,as);l.magFilter=l.minFilter=St,l.needsUpdate=!0;let h=new Ve(new Mt(7.6- -7.6,13.75-4.3).rotateX(-je/2),new xt({transparent:!0,depthWrite:!1,toneMapped:!1,blending:rh,blendSrc:oh,blendDst:sh,uniforms:{map:{value:l},power:n.power},vertexShader:`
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
      }`}));return h.position.set((-7.6+7.6)/2,.016,(4.3+13.75)/2),h.name="Hangar deck light",h}function uw(){let n=document.createElement("canvas");n.width=n.height=1024;let e=n.getContext("2d"),t={};function i(a,c,l,h,u,d){t[a]=[c/1024,1-(l+u)/1024,(c+h)/1024,1-l/1024],e&&(e.save(),e.beginPath(),e.rect(c,l,h,u),e.clip(),e.translate(c,l),d(h,u),e.restore())}function r(a,c,l,h,u,d=600,f=0){e.font=d+" "+h+"px sans-serif",e.fillStyle=u,e.textBaseline="middle",e.textAlign="center";let g=[...a].reduce((m,p)=>m+e.measureText(p).width+f,-f),v=c-g/2;for(let m of a){let p=e.measureText(m).width;e.fillText(m,v+p/2,l),v+=p+f}}let s=a=>(c,l)=>{e.fillStyle="#0b1d38",e.fillRect(0,0,c,l),e.strokeStyle="#c9924f",e.lineWidth=3,e.strokeRect(6,6,c-12,l-12),r(a,c/2,l*.53,l*.5,"#f3dfba",600,l*.06)};i("sign",0,0,1024,93,(a,c)=>r("BAY  03    /    SURVEY",a/2,c*.54,66,"#ffe0ab",600,9)),i("tug",0,100,620,96,s("TUG   /   02")),i("fuel",0,204,620,96,s("FUEL   /   06")),i("ground",0,310,320,96,(a,c)=>{r("GROUND POWER",a/2,c*.34,33,"#22344fd8",600,2),r("28 V",a/2,c*.76,28,"#22344fd8",600,3)}),i("service",330,310,400,130,(a,c)=>{e.strokeStyle="#22344fc8",e.lineWidth=3,e.strokeRect(5,5,a-10,c-10),r("SERVICE PANEL",a/2,c*.32,36,"#22344fd8",600,2),r("QUARTER TURN TO OPEN",a/2,c*.7,23,"#22344fd8",500,2)}),i("dial",0,450,512,512,a=>{e.translate(a/2,a/2),e.strokeStyle="#3c2a1c",e.lineWidth=2.5,e.beginPath(),e.arc(0,0,178,.75*je,2.25*je),e.stroke();for(let l=0;l<=40;l++){let h=(-.75+1.5*l/40)*je,u=l%5===0;e.lineWidth=u?8:3,e.beginPath(),e.moveTo(214*Math.sin(h),-214*Math.cos(h)),e.lineTo((u?172:193)*Math.sin(h),-(u?172:193)*Math.cos(h)),e.stroke()}e.lineWidth=11,e.strokeStyle="#a5562c",e.beginPath(),e.arc(0,0,150,.75*je,.92*je),e.stroke();let c=e.createRadialGradient(0,0,130,0,0,256);c.addColorStop(0,"#6b431c00"),c.addColorStop(1,"#6b431c88"),e.fillStyle=c,e.fillRect(-a/2,-a/2,a,a)});let o=new bi(n);return o.colorSpace=Gt,o.anisotropy=4,{sheet:o,art:t}}function G1(n){let e=L1({ivory:[15128766,0,.34,0,.3],navy:[729415,.15,.22,0,.3],gold:[14918487,.8,.27,.2],inlay:[13011528,.8,.44,.3],polished:[16766354,.9,.16,.1],bronze:[9656114,.74,.38,.32],silver:[13028048,.9,.23,.24],steel:[5265510,.72,.38,.38],dark:[1843756,.45,.5,.3],web:[2765378,.6,.42,.45],wall:[1845824,.4,.5,.4],panel:[1321546,.25,.42,.25],void:[197896,0,.9],throat:[1924472,.3,.5,0,0,.75],rubber:[1514016,0,.82],seam:[7035461,.2,.6],bare:[11840672,.75,.38,.5],primer:[9146236,.1,.62],cream:[15325364,0,.72],leather:[7618591,0,.48,0,.1,.3],cabin:[1780290,.1,.7,0,0,.3],boot:[4860952,0,.46,0,.1,.22],service:[16751166,0,.4,0,0,3],warm:[16765594,0,.4,0,0,2.4],work:[16773334,0,.4,0,0,3.2],dial:[16758629,0,.4,0,0,1.7],ion:[8381695,0,.4,0,0,2.4],beacon:[16771528,0,.3,0,0,1.4],power:[12186111,0,.4,0,0,1.2],fuel:[15184474,0,.35,0,0,.3]}),{sheet:t,art:i}=uw(),r=L1({glass:[795206,.3,.06],ink:[16777215,.05,.5,0,1]}),s={sunrise:{value:1},service:{value:1},power:{value:1}},o={value:new Ue(15128766)};function a(_,y,x,b){return{lampAt:{value:new Xt(..._)},lampTint:{value:new Ue(...y)},lampCone:{value:new Me(...x)},baked:{value:new Me(...b)},sunrise:s.sunrise,service:s.service,seamGround:o}}let c=[a([0,5.1,8.7],[2.1,1.76,1.32],[.42,.74],[1,0]),a([4.2,3.9,4.4],[1.9,1.6,1.2],[.3,.7],[1,0]),a([-6.1,3.7,4.7],[1.6,1.36,1.05],[.3,.7],[1,0]),a([0,5.1,8.9],[1.9,1.75,1.55],[-.25,.85],[0,1]),a([0,5.1,8.4],[4.2,3.5,2.6],[.2,.7],[0,0])],l=c.map(_=>_.lampTint.value.clone()),h=F1(e),u=F1(r),d=(_,y,x)=>{_(h,u,i),n.add(h.take(D1(e,c[y],{bay:!0}),"Hangar "+x))};d(tw,0,"aircraft"),d(aw,1,"rover"),d(cw,2,"pumps"),d(lw,3,"frames"),n.add(u.take(D1(r,c[4],{bay:!0,overlay:t}),"Hangar glazing and labels")),n.add(hw(s));let{slot:f,paint:g}=e,v=new Ue(16751166),m=new Ue(16730658),p=new Ue;return{update(_,y){let{dawn:x=.5,alert:b=0}=y??{};s.sunrise.value=x<.5?Ze(.06,1,x*2):Ze(1,2.1,x*2-1),s.service.value=1-.8*b,s.power.value=1-.72*b,c.forEach((M,R)=>M.lampTint.value.copy(l[R]).multiplyScalar(1-(R===1?.35:.74)*b)),p.copy(v).lerp(m,b),g[f.service].set(p.r,p.g,p.b,Ze(3,1.1,b)),g[f.work].w=Ze(3.2,.35,b),g[f.warm].w=Ze(2.4,.9,b),g[f.power].w=Ze(1.1,4.2,b),g[f.beacon].w=1.3+.5*Math.sin(_*.9)}}}var dn=Math.PI,{clamp:Qn,damp:gn,lerp:Yt,smoothstep:Rn}=ht,_s=n=>Math.atan2(Math.sin(n),Math.cos(n)),An=(n,e,t,i=0,r=0)=>({rgb:new Ue(n).toArray(),finish:[e,t,r,i]}),pp={ivory:An(15326404,.2,.05,.8),lapis:An(797278,.18,.3,0),inlay:An(797278,.18,.3,-1),gold:An(15573583,.24,.86),rim:An(15902288,.2,.8),steel:An(3887465,.31,.78),rubber:An(726048,.62,.04),ink:An(264723,.4,.2),turquoise:An(1415075,.16,.15),cyan:An(3661045,.3,0,0,1.5),amber:An(16747807,.25,0,0,2)},pa=.2,Bu;function fw(){if(Bu)return Bu;let n=256,e=7,t=new Uint8Array(n*n*4),i=4391,r=()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296,s=Float32Array.from({length:e*e*2},()=>.12+.76*r()),o=Float32Array.from({length:256},r),a=(l,h,u)=>{let d=Math.floor(l*u),f=Math.floor(h*u),g=Rn(l*u-d,0,1),v=Rn(h*u-f,0,1),m=(p,_)=>o[_%u*16+p%u];return Yt(Yt(m(d,f),m(d+1,f),g),Yt(m(d,f+1),m(d+1,f+1),g),v)};for(let l=0;l<n;l++)for(let h=0;h<n;h++){let u=(h+.5)/n,d=(l+.5)/n,f=u*e+.22*Math.sin(2*dn*(3*d+u)),g=d*e+.22*Math.sin(2*dn*(2*u-d)),v=Math.floor(f),m=Math.floor(g),p=9,_=9;for(let E=-1;E<=1;E++)for(let w=-1;w<=1;w++){let T=2*((m+E+e)%e*e+(v+w+e)%e),S=v+w+s[T]-f,C=m+E+s[T+1]-g,P=S*S+C*C;P<p?(_=p,p=P):P<_&&(_=P)}p=Math.sqrt(_)-Math.sqrt(p);let y=.6*a(u,d,5)+.4*a(d,u,13),x=Math.abs((3*u+.5)%1-.5),b=Math.abs((3*d+.5)%1-.5),M=Math.abs(Math.min(Math.max(x,b),(x+b)*Math.SQRT1_2)-.3536),R=Math.abs(Math.max(x,b,(x+b)*Math.SQRT1_2)-.09),A=4*(h+l*n);t[A]=255*(1-Rn(p,.012,.062))*(.35+.65*y),t[A+1]=255*Math.max(1-Rn(M,.008,.024),.8-.8*Rn(R,.006,.022)),t[A+2]=255*y,t[A+3]=255}let c=new qt(t,n,n);return c.magFilter=St,c.minFilter=Ft,c.generateMipmaps=!0,c.anisotropy=4,c.wrapS=c.wrapT=kt,c.needsUpdate=!0,Bu=c}var Ou=`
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
`;function mp(n){let e=new ft({vertexColors:!0,roughness:1,metalness:1});return n.relief={value:fw()},e.addEventListener("dispose",()=>Bu.dispose()),e.onBeforeCompile=t=>{Object.assign(t.uniforms,n),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
        attribute vec4 finish;
        varying vec4 vFinish;
        varying vec2 vTile;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vFinish = finish;
        vTile = uv;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
        varying vec4 vFinish;
        varying vec2 vTile;
        uniform sampler2D relief;
        uniform float lamp;
        ${Ou}`).replace("#include <color_fragment>",`#include <color_fragment>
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
        #include <opaque_fragment>`)},e}function gp(n){let e=[],t=[],i=[],r=[],s=[],o=[],a=[],c=[],l=[],h=[],u=new H,d=new H,f=new Oe,g=new Qt,v=1;function m(P,L,F,k,N){let V=new Ho;V.name=P,V.position.set(F*v,k,N),(L??n).add(V);let U=L?t[e.indexOf(L)]:[0,0,0];return e.push(V),t.push([U[0]+F*v,U[1]+k,U[2]+N]),V}let p=new Map;function _(P,L,F,k,N,V){P=Math.max(P,0)/2,L=Math.max(L,0)/2,F=Math.min(F,P,L);let U=Math.abs(P-L)<1e-5&&P-F<1e-5,O=U?-k:k;p.has(O)||p.set(O,Array.from({length:k},(re,he)=>{let Y=k>1?he/(k-1)*dn/2:0,te=U?1:.85;return k>1?[Math.max(0,Math.cos(Y))**te,Math.sin(Y)**te]:[1,1]}));let X=p.get(O),J=new Float64Array(8*k);for(let re=0;re<k;re++){let he=X[re][0]*F+P-F,Y=X[re][1]*F+L-F,te=X[re][1]*F+P-F,ge=X[re][0]*F+L-F;J[2*re]=N+he,J[2*re+1]=V+Y,J[2*(re+k)]=N-te,J[2*(re+k)+1]=V+ge,J[2*(re+2*k)]=N-he,J[2*(re+2*k)+1]=V-Y,J[2*(re+3*k)]=N+te,J[2*(re+3*k)+1]=V-ge}return J}let y=(P,L,F)=>{let k=P[2*L]-P[2*F],N=P[2*L+1]-P[2*F+1];return Math.sqrt(k*k+N*N)},x=[0,0,0],b=[!1,!1];function M(P,L,F,{k=6,at:N=x,caps:V=b,shape:U=_,face:O=null,blend:X=null,flute:J=0}={}){let re=e.indexOf(P),he=X?e.indexOf(X[0]):re,Y=4*k,te=t[re],ge=F.length-1,we=F.map(D=>U(D[1],D[2],D[3],k,D[5]??0,D[6]??0)),xe=F.map(()=>new Float64Array(3*Y)),Re=F.map(()=>new Float64Array(3*Y));function ke(D,I,G,Z,se){D[3*I]+=G,D[3*I+1]+=Z,D[3*I+2]+=se}for(let D=1;D<=ge;D++){let I=we[D-1],G=we[D],Z=F[D][0]-F[D-1][0];for(let se=0;se<Y;se++){let W=(se+1)%Y,ue=G[2*W]-I[2*se],ae=G[2*W+1]-I[2*se+1],ne=G[2*se]-I[2*W],ee=G[2*se+1]-I[2*W+1],K=(ae-ee)*Z,fe=(ne-ue)*Z,ve=ue*ee-ae*ne;ke(Re[D-1],se,K,fe,ve),ke(Re[D-1],W,K,fe,ve),ke(xe[D],se,K,fe,ve),ke(xe[D],W,K,fe,ve)}}function B(D,I){for(let G=k-1;G<Y;G+=k){let Z=(G+1)%Y;if(!(y(I,G,Z)>1e-6))for(let se=0;se<3;se++)D[3*G+se]=D[3*Z+se]=D[3*G+se]+D[3*Z+se]}}f.makeRotationFromEuler(g.set(N[3]??0,N[4]??0,N[5]??0));let q=N.length>3,j=L==="z"==v<0;function ie(D,I,G,Z,se,W,ue,ae,ne,ee){L==="z"?(u.set(D,I,G),d.set(Z,se,W)):L==="y"?(u.set(D,G,I),d.set(Z,W,se)):(u.set(G,I,D),d.set(W,se,Z)),q&&(u.applyMatrix4(f),d.applyMatrix4(f)),d.normalize();let K=ne.rgb,fe=ne.finish,ve=X?Math.round(255*Rn((G-X[1])/(X[2]-X[1]),0,1)):0;return i.push(te[0]+v*(u.x+N[0]),te[1]+u.y+N[1],te[2]+u.z+N[2]),r.push(v*d.x,d.y,d.z),s.push(ue/pa,ae/pa),o.push(K[0]*ee,K[1]*ee,K[2]*ee),a.push(fe[0],fe[1],fe[2],fe[3]),c.push(re,he,0,0),l.push(255-ve,ve,0,0),i.length/3-1}function $(D,I,G){j?h.push(D,G,I):h.push(D,I,G)}let ce=F[0][4],oe=0,le=0,me=D=>Math.atan2(F[D][1]+F[D][2]-F[D-1][1]-F[D-1][2],4*(F[D][0]-F[D-1][0]));function Se(D,I){let G=we[D],Z=F[D][7]??1,se=i.length/3,W=0;for(let ue=0;ue<=Y;ue++){let ae=ue%Y;ue&&(W+=y(G,ae,ue-1)),ie(G[2*ae],G[2*ae+1],F[D][0],I[3*ae],I[3*ae+1],I[3*ae+2],W,oe,ce,J&&ue%2?Z*J:Z)}return se}for(let D=0;D<=ge;D++){let I=xe[D],G=Re[D],Z=D>0&&D<ge;B(I,we[D]),B(G,we[D]);let se=Z&&Math.abs(_s(me(D+1)-me(D)))>.72;if(D&&(oe+=Math.abs(F[D][0]-F[D-1][0])+Math.abs(F[D][1]-F[D-1][1])/2),!se)for(let ae=0;ae<I.length;ae++)I[ae]=G[ae]=I[ae]+G[ae];let W=F[D][4]??ce,ue=Se(D,D?I:G);if(D)for(let ae=0;ae<Y;ae++){let ne=(ae+1)%Y;y(we[D-1],ae,ne)>1e-6&&$(le+ae,le+ae+1,ue+ae+1),y(we[D],ae,ne)>1e-6&&$(le+ae,ue+ae+1,ue+ae)}le=ue,Z&&(se||W!==ce)&&(ce=W,le=Se(D,G)),ce=W}for(let D=0;D<2;D++){if(!V[D])continue;let I=D?ge:0,G=we[I],Z=D?1:-1,se=F[I][7]??1,W=F[I][0],ue=D?O??ce:F[0][4],ae=F[I][5]??0,ne=F[I][6]??0,ee=ie(ae,ne,W,0,0,Z,ae,ne,ue,se);for(let K=0;K<Y;K++)ie(G[2*K],G[2*K+1],W,0,0,Z,G[2*K],G[2*K+1],ue,se);for(let K=0;K<Y;K++){let fe=(K+1)%Y;y(G,K,fe)<1e-6||(D?$(ee,ee+1+K,ee+1+fe):$(ee,ee+1+fe,ee+1+K))}}}function R(P,L,F,k,{edge:N=[.02,.02],steps:V=3,turns:U=3,k:O=5,at:X,face:J,pool:re=.72}={}){let he=k[0][0],Y=k.at(-1)[0],[te,ge]=Array.isArray(N)?N:[N,N],we=[];for(let Re=0;Re<=U;Re++)we.push([he+te*(1-Math.cos(Re/U*dn/2)),te*(1-Math.sin(Re/U*dn/2))]);for(let Re=1;Re<V;Re++)we.push([Yt(he+te,Y-ge,Re/V),0]);for(let Re=U;Re>=0;Re--)we.push([Y-ge*(1-Math.cos(Re/U*dn/2)),ge*(1-Math.sin(Re/U*dn/2))]);let xe=(Re,ke)=>{let B=1;for(;B<k.length-1&&Re>k[B][0];)B++;let q=k[B-1],j=k[B],ie=j[0]-q[0],$=me=>me===0||me===k.length-1?((k[me||1][ke]??0)-(k[(me||1)-1][ke]??0))/(k[me||1][0]-k[(me||1)-1][0]):((k[me+1][ke]??0)-(k[me-1][ke]??0))/(k[me+1][0]-k[me-1][0]),ce=(Re-q[0])/ie,oe=ce*ce,le=oe*ce;return(2*le-3*oe+1)*(q[ke]??0)+(le-2*oe+ce)*ie*$(B-1)+(3*oe-2*le)*(j[ke]??0)+(le-oe)*ie*$(B)};M(P,F,we.map(([Re,ke],B)=>[Re,xe(Re,1)-2*ke,xe(Re,2)-2*ke,Math.max(xe(Re,3)-ke,.002),B?void 0:L,xe(Re,4),xe(Re,5),Yt(1,re,Math.min(1,ke/Math.max(.008,Math.min(te,ge)))**2)]),{k:O,at:X,face:J,caps:[!0,!0]})}function A(P,L,F,{k=7,caps:N=[!0,!0],...V}={}){M(P,L,F.map(([U,O,X,J])=>[U,2*O,2*O,O,X,0,0,J]),{k,caps:N,...V})}function E(P,L,F,k,N,V,{k:U=7,...O}={}){M(P,L,V.map(([X,J,re,he])=>[X,F+2*J,k+2*J,N+J,re,0,0,he]),{k:U,...O})}function w(P,L,F,k,N,V,U=0){let O=U?[[-V/2,k-2*U,N-2*U,U,L],[U-V/2,k,N,2*U],[V/2-U,k,N,2*U],[V/2,k-2*U,N-2*U,U]]:[[-V/2,k,N,0,L],[V/2,k,N,0]];M(P,"z",O,{k:U?2:1,at:F,caps:[!1,!0]})}function T(P,L,F,k,N,V,U){let O=e.indexOf(P),X=t[O],J=0,re=0;for(let[he,Y]of V)J+=he/V.length,re+=Y/V.length;V.forEach(([he,Y],te)=>{let[ge,we]=V[(te+1)%V.length],xe=i.length/3;d.set(ge-J,we-re,-U).cross(u.set(he-J,Y-re,-U)).multiplyScalar(-1).normalize();for(let[Re,ke,B]of[[J,re,U],[he,Y,0],[ge,we,0]])i.push(X[0]+F+Re,X[1]+k+ke,X[2]+N+B),r.push(d.x,d.y,d.z),s.push(Re/pa,ke/pa),o.push(...L.rgb),a.push(...L.finish),c.push(O,O,0,0),l.push(255,0,0,0);h.push(xe,xe+1,xe+2)})}function S(P,L,F,k){let N=i.length/3;for(let V=0;V<L;V++)for(let U=0;U<P;U++){let{p:O,normal:X,bone:J,tone:re=1,coat:he=F}=k(U,V/(L-1)),Y=e.indexOf(J),te=t[Y];if(d.set(...X).normalize(),i.push(te[0]+O[0],te[1]+O[1],te[2]+O[2]),r.push(d.x,d.y,d.z),s.push(O[0]/pa,O[1]/pa),o.push(he.rgb[0]*re,he.rgb[1]*re,he.rgb[2]*re),a.push(...he.finish),c.push(Y,Y,0,0),l.push(255,0,0,0),U&&V){let ge=N+V*P+U;h.push(ge-P-1,ge-P,ge,ge-P-1,ge,ge-1)}}}function C(P,L,F){let k=new Ye;k.setIndex(h),k.setAttribute("position",new Pe(i,3)),k.setAttribute("normal",new Pe(r,3)),k.setAttribute("uv",new Pe(s,2)),k.setAttribute("color",new Pe(o,3)),k.setAttribute("finish",new Pe(a,4)),k.setAttribute("skinIndex",new Oo(c,4)),k.setAttribute("skinWeight",new Oo(l,4,!0));let N=new tc(k,P);return n.add(N),n.updateMatrixWorld(!0),N.bind(new nc(e)),N.boundingSphere=new nn(L,F),k.addEventListener("dispose",()=>N.skeleton.dispose()),N}return{joint:m,sweep:M,pod:R,turned:A,frame:E,block:w,gem:T,sheet:S,finish:C,mirror(P){v=P}}}function dw(n){return new xt({uniforms:n,vertexShader:`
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
      ${Ou}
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
      }`})}function pw(){let s=[],o=[],a=[],c=new H;for(let h=0;h<17;h++)for(let u=0;u<25;u++){let d=2*u/24-1,g=(2*h/16-1)*.2425/2,v=Math.max(0,Math.abs(g)-.2425/2+.056),m=d*(.4525/2-.056+Math.sqrt(Math.max(0,.056*.056-v*v))),p=2*m/.4525,_=2*g/.2425;if(s.push(m,g+.151,.1825+.0125*(1-p*p)*(1-_*_)**.6),c.set(.1*p+.1*p**5,.12*_+.14*_**5,1).normalize().toArray(o,o.length),u&&h){let y=h*25+u;a.push(y-25-1,y-25,y,y-25-1,y,y-1)}}let l=new Ye;return l.setIndex(a),l.setAttribute("position",new Pe(s,3)),l.setAttribute("normal",new Pe(o,3)),l}function mw(n){return new xt({transparent:!0,depthWrite:!1,uniforms:{feet:n},vertexShader:"varying vec2 at; void main(){ at=position.xz; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`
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
      }`})}function gw(n=.099){let e=[1,-1].map(u=>({side:u,x:0,z:0,yaw:0,pitch:0,lift:0,swing:-1,start:0,fromX:0,fromZ:0,fromYaw:0,fromPitch:0})),t={feet:e,cycle:.03,duty:.6,speed:0,turn:0,surge:0,drift:0,stepping:!1},i,r,s=0,o=0,a=0;function c(u,d,f,g){u.x=d+u.side*n*Math.cos(g),u.z=f-u.side*n*Math.sin(g),u.yaw=g,u.pitch=u.lift=0,u.swing=-1}let l=(u,d,f,g)=>Math.hypot(d+u.side*n*Math.cos(g)-u.x,f-u.side*n*Math.sin(g)-u.z);function h(u,d,f,g){let v=Qn(g,0,.1);if(i===void 0||Math.hypot(u-i,d-r)>.55){for(let S of e)c(S,u,d,f);return o=a=t.speed=t.turn=t.surge=t.drift=0,t.cycle=.03,t.stepping=!1,i=u,r=d,s=f,t}if(!v)return t;let m=o,p=a,_=Math.sin(f),y=Math.cos(f);o=gn(o,(u-i)/v,20,v),a=gn(a,(d-r)/v,20,v),t.turn=gn(t.turn,_s(f-s)/v,12,v);let x=(o-m)/v,b=(a-p)/v;t.surge=gn(t.surge,x*_+b*y,7,v),t.drift=gn(t.drift,x*y-b*_,7,v),i=u,r=d,s=f;let M=t.speed=Math.hypot(o,a),R=Math.max(t.stepping&&M<.6?1.4:0,.95+.75*M-.055*M*M);t.duty=gn(t.duty,Math.min(.6,.4*R/Math.max(M,.01)),14,v);let A=t.stepping?.015:.05,E=t.stepping?.08:.3,w=!1;for(let S of e)w||(w=S.swing>=0||l(S,u,d,f)>A||Math.abs(_s(S.yaw-f))>E);t.stepping=M>.05||w;let T=Math.min(1,M*t.duty/R/.3);t.stepping&&(t.cycle=(t.cycle+v*R)%1);for(let S of e){let C=S.side<0?.5:0,P=(t.cycle+C)%1,L=l(S,u,d,f),F=Math.abs(_s(S.yaw-f));if(S.swing<0&&t.stepping){let Y=e[S.side<0?0:1].swing<0&&(L>.33||F>.8);(Y||P>=t.duty&&(M>.05||L>.012||F>.06))&&(S.swing=0,S.fromX=S.x,S.fromZ=S.z,S.fromYaw=S.yaw,S.fromPitch=S.pitch,Y&&(t.cycle=(t.duty+1-C)%1,P=t.duty),S.start=P)}if(S.swing<0){let he=P<t.duty?P/t.duty:0;S.pitch=T*(.32*(1-Rn(he,0,.16))-.72*Rn(he,.6,1)),S.lift=0;continue}let k=P<S.start,N=S.swing=k?1:(P-S.start)/(1-S.start),V=((k?0:1)-P+.5*t.duty)/R,U=f+Qn(t.turn*V,-.5,.5),O=u+o*V+S.side*n*Math.cos(U),X=d+a*V-S.side*n*Math.sin(U),J=Rn(N,.05,.9);S.x=Yt(S.fromX,O,J),S.z=Yt(S.fromZ,X,J),S.yaw=S.fromYaw+_s(U-S.fromYaw)*J,S.pitch=Yt(S.fromPitch,.32*T,Rn(N,.08,.85));let re=Math.hypot(O-S.fromX,X-S.fromZ)+.12*Math.abs(_s(U-S.fromYaw));S.lift=Math.min(.11,.012+.11*re)*Math.sin(dn*N**.85)**1.5,N===1&&(S.swing=-1,S.lift=0)}return t.stepping||(t.cycle=.03),t}return{gait:t,update:h}}var ku=.277,W1=.09,vw=-.088,xw=.13;function yw(n){let{ivory:e,lapis:t,inlay:i,gold:r,rim:s,steel:o,rubber:a,ink:c,turquoise:l,cyan:h,amber:u}=pp,d=n.joint("Pelvis",null,0,.59,0),f=n.joint("Torso",d,0,.085,0),g=n.joint("Gimbal",f,0,.342,0),v=(b,M)=>Array.from({length:16},(R,A)=>{let E=A*dn/8+dn/2,w=A%2?b*M:b;return[w*Math.cos(E),w*Math.sin(E)]});function m(b,M,R,A,E,w,T={}){let S=[];for(let C=0;C<=w*2;C++){let P=C/(w*2);S.push([Yt(R,A,P),(C%2?.89:1)*Yt(E[0],E[1],P),C?void 0:a,C%2?.45:1.25])}n.turned(b,M,S,{k:5,caps:[!1,!1],...T})}n.pod(d,t,"y",[[-.062,.24,.17,.07],[-.01,.322,.212,.085],[.045,.318,.206,.085],[.078,.262,.176,.075]],{edge:[.028,.02],k:6,steps:3}),n.frame(d,"y",.322,.212,.085,[[.012,-.004,r],[.014,.003],[.024,.003],[.026,-.004]]),n.pod(d,o,"z",[[.09,.082,.046,.014],[.1135,.078,.042,.013]],{edge:[.002,.006],k:4,steps:1,at:[0,.019,0]}),n.pod(d,r,"z",[[.11,.052,.013,.006],[.1165,.05,.011,.005]],{edge:[.001,.003],k:3,turns:2,steps:1,at:[0,.019,0]}),m(d,"y",.066,.128,[.118,.112],3,{blend:[f,.068,.124]}),n.pod(f,e,"y",[[.03,.3,.212,.085],[.09,.356,.254,.098],[.185,.394,.282,.108],[.255,.372,.266,.104],[.296,.292,.212,.092]],{edge:[.03,.034],k:7,steps:6,turns:4}),n.frame(f,"z",.283,.216,.055,[[.085,.011,c],[.129,.0105],[.1335,.0075],[.1335,.0068,r],[.1385,.0062],[.1412,.0026],[.1405,-.0018],[.1365,-.004],[.1365,-.0042,c],[.1345,-.01]],{at:[0,.163,0]}),n.pod(f,t,"z",[[.07,.272,.205,.05],[.15,.272,.205,.05]],{edge:[.002,.017],k:7,steps:1,turns:4,at:[0,.163,0],face:i,pool:.55}),n.turned(f,"z",[[.143,.063,c],[.1512,.0625],[.1518,.0595],[.1518,.059,r],[.1556,.0578],[.1572,.0552],[.1556,.0526],[.153,.0518],[.1526,.051,t,.5],[.1522,.012,,.5]],{k:10,at:[0,.19,0],caps:[!1,!0]}),n.gem(f,r,0,.19,.1534,v(.0498,.6),6e-4);for(let b=0;b<8;b++){let M=b*dn/4+dn/2,R=(A,E)=>[A*Math.cos(M+E),A*Math.sin(M+E)];n.gem(f,b%2?l:e,0,.19,.1542,[R(.0225,0),R(.0293,-.3),R(.0458,0),R(.0293,.3)],.0011)}n.gem(f,r,0,.19,.1546,v(.0238,.62),6e-4),n.gem(f,t,0,.19,.1552,v(.0205,.62),8e-4),n.gem(f,h,0,.19,.1562,v(.0135,.55),.0022),[[[0,1,.5,0],[.5,0,1,1]],[[0,0,0,1],[0,1,1,1],[0,.5,.8,.5],[0,0,1,0]],[[1,1,0,1],[0,1,0,0],[0,0,1,0],[1,0,1,.47],[1,.47,.56,.47]],[[0,0,.5,1],[.5,1,1,0],[.19,.39,.81,.39]]].forEach((b,M)=>{for(let[R,A,E,w]of b){let T=(E-R)*.022,S=(w-A)*.028;n.block(f,e,[(M-1.5)*.035+(R+E-1)*.011,.08+(A+w)*.014,.1508,0,0,Math.atan2(S,T)],Math.hypot(T,S)+.0036,.0046,.003)}}),n.pod(f,o,"z",[[-.176,.222,.186,.046],[-.1,.262,.222,.055]],{edge:[.018,.01],k:6,steps:2,at:[0,.165,0]}),n.frame(f,"z",.262,.222,.055,[[-.134,.004,r],[-.132,.0065],[-.126,.0065],[-.124,.003]],{at:[0,.165,0],k:5}),n.pod(f,c,"z",[[-.1785,.15,.102,.018],[-.168,.15,.102,.018]],{edge:.002,k:4,turns:2,steps:1,at:[0,.15,0]});for(let b=0;b<5;b++)n.block(f,o,[0,.112+b*.019,-.179,.5,0,0],.138,.0045,.009,.001);for(let b of[-1,1])n.turned(f,"z",[[-.181,.0062,u],[-.177,.0082],[-.17,.0084]],{k:4,at:[b*.062,.222,0]});n.turned(f,"y",[[.262,.126,e,.8],[.288,.1205],[.2965,.1165],[.2965,.113,r],[.3025,.111],[.3045,.106],[.302,.101],[.296,.099]],{k:9,caps:[!1,!1]}),m(f,"y",.286,.352,[.1005,.076],4,{k:9,blend:[g,.292,.344]}),n.pod(g,e,"z",[[-.212,.496,.33,.124],[-.1,.521,.352,.128],[.045,.521,.352,.128],[.156,.508,.338,.12]],{edge:[.1,.062],k:9,steps:3,turns:6,at:[0,.151,0],pool:.82}),n.frame(g,"z",.521,.352,.128,[[-.0895,-.003,c],[-.0885,.0012],[-.0862,.0012],[-.0862,.001,r],[-.0845,.0052],[-.081,.0062],[-.0775,.0044],[-.0768,.003,i],[.0268,.003],[.0275,.0044,r],[.031,.0062],[.0345,.0052],[.0362,.001],[.0362,.0012,c],[.0385,.0012],[.0395,-.003]],{at:[0,.151,0],k:8}),n.frame(g,"z",.484,.274,.072,[[.1,-.004,a],[.126,-.002],[.134,.0085],[.137,.0095],[.137,.01,s],[.1392,.0152],[.145,.0185],[.154,.0192],[.164,.0184],[.1735,.015],[.1805,.0092],[.1828,.003],[.1828,.0026,c],[.1788,8e-4],[.1788,-.0018],[.1826,-.0036],[.1826,-.004,s],[.1872,-.0062],[.1888,-.01],[.1872,-.0138],[.1826,-.0158],[.1826,-.016,c],[.17,-.0185]],{at:[0,.151,0],k:9}),n.pod(g,o,"z",[[-.219,.232,.102,.024],[-.2,.236,.106,.025]],{edge:[.005,.002],k:5,turns:3,steps:1,at:[0,.15,0]}),n.pod(g,c,"z",[[-.2205,.15,.04,.014],[-.21,.15,.04,.014]],{edge:.0015,k:4,turns:2,steps:1,at:[0,.15,0]}),n.block(g,h,[0,.151,-.2205,0,dn,0],.112,.008,.003,.001);for(let b of[-.1,.1])for(let M of[.113,.187])n.turned(g,"z",[[-.2215,.0038,r],[-.2195,.005],[-.216,.005]],{k:3,at:[b,M,0],caps:[!0,!1]});for(let b of[-1,1])for(let M=0;M<3;M++){let R=.06+M*.17;n.block(g,c,[b*(.148+.1*Math.sin(R)),.15,-.1115-.1*Math.cos(R),0,dn-b*R,0],.0075,.046,.004,.002)}let _=n.joint("Aerial",g,.268,.176,-.068),y=n.joint("Whip",_,0,.062,0);n.turned(_,"y",[[-.016,.016,o],[.006,.0165],[.012,.012],[.012,.0115,r],[.017,.0125],[.022,.0115],[.022,.0085,o],[.03,.0092],[.034,.0078],[.038,.0088],[.042,.0074],[.046,.0084],[.05,.007],[.064,.0052]],{k:5}),n.turned(y,"y",[[-.004,.005,o],[.066,.0034],[.066,.0066,r],[.071,.0076],[.0755,.0066],[.0755,.0062,u],[.079,.0112],[.0865,.0142],[.094,.0128],[.0995,.007],[.101,0]],{k:5});let x=[];for(let b of[1,-1]){n.mirror(b);let M={at:[0,.146,-.025],k:7,caps:[!1,!1]};n.turned(g,"x",[[.226,.112,c],[.258,.1085],[.258,.107,o],[.264,.1055],[.2665,.1015],[.2665,.1,c],[.269,.0995],[.269,.0985,t],[.2775,.098],[.2825,.0945],[.2825,.094,r],[.2868,.0918],[.2882,.088],[.2866,.0842],[.283,.0825]],M),n.turned(g,"x",[[.2832,.083,o],[.2848,.065]],{...M,k:9,flute:.42}),n.turned(g,"x",[[.2845,.0655,r],[.288,.0635],[.2888,.06],[.2872,.0565],[.284,.0555],[.2836,.055,c],[.2752,.049],[.2735,.035],[.2735,.0345,r],[.285,.033],[.2885,.029],[.288,.024],[.2855,.0222],[.2855,.0218,u],[.2915,.0195],[.2952,.013],[.2965,0]],{...M,k:8});let R=n.joint("Shoulder",f,.229,.222,0),A=n.joint("Elbow",R,0,-.221,0),E=n.joint("Gripper",A,0,-.202,0),w=n.joint("Fingers",E,-.004,-.07,0);m(f,"x",.168,.216,[.06,.056],2,{at:[0,.222,0],blend:[R,.176,.212]}),n.pod(R,t,"x",[[-.036,.15,.15,.068],[.01,.17,.16,.072],[.078,.146,.136,.062]],{edge:[.014,.046],k:6,steps:2,turns:4,at:[0,.006,0],pool:.6}),n.frame(R,"x",.16,.154,.07,[[-.03,-.004,r],[-.028,.0045],[-.022,.0065],[-.016,.0055],[-.014,0]],{at:[0,.006,0],k:6}),n.turned(R,"x",[[.07,.046,c],[.0785,.0455],[.0785,.0445,r],[.0835,.0425],[.085,.039],[.083,.0355],[.08,.0345],[.08,.034,t],[.0815,.018],[.0815,.0175,r],[.0865,.016],[.0885,.0115],[.0885,0]],{k:6,at:[0,.006,0],caps:[!1,!1]}),n.block(R,c,[.0887,.006,0,0,dn/2,.5],.017,.0032,.0012),m(R,"y",-.156,-.06,[.04,.047],4),n.turned(R,"y",[[-.19,.04,o],[-.176,.0465],[-.176,.048,r],[-.171,.05],[-.164,.05],[-.159,.0475],[-.159,.044,t],[-.146,.0425]],{k:5}),n.turned(A,"x",[[-.05,.03,c],[-.05,.04,r],[-.046,.0435],[-.041,.0435],[-.041,.042,o],[.041,.042],[.041,.0435,r],[.046,.0435],[.05,.04],[.05,.031],[.047,.03,c],[.047,.013],[.047,.0125,r],[.052,.011],[.0525,0]],{k:6,caps:[!0,!1]}),n.pod(A,e,"y",[[-.187,.114,.124,.046],[-.14,.122,.134,.05],[-.08,.106,.118,.046],[-.03,.078,.088,.036]],{edge:[.012,.018],k:6,steps:3}),n.pod(A,t,"x",[[.046,.044,.088,.02],[.0655,.038,.08,.017]],{edge:[.002,.008],k:5,steps:1,at:[0,-.122,0]}),n.block(A,r,[.0662,-.122,0,0,dn/2,0],.0055,.056,.003,.0012),n.turned(A,"y",[[-.206,.04,a],[-.199,.0475],[-.199,.05,r],[-.196,.052],[-.19,.052],[-.186,.049]],{k:5}),n.pod(E,o,"y",[[-.074,.046,.092,.02],[-.03,.056,.096,.024],[.004,.058,.07,.026]],{edge:[.008,.012],k:4,steps:2,turns:2}),n.pod(E,t,"x",[[.016,.086,.058,.018],[.036,.078,.05,.016]],{edge:[.002,.01],k:5,steps:1,at:[0,-.038,0]});for(let P=-1;P<=1;P++){let L=P?0:.004;n.pod(w,e,"y",[[-.036-L,.024,.0255,.0105],[.004,.026,.0275,.0115]],{edge:[.004,.006],k:3,turns:1,steps:1,at:[0,0,P*.03]}),n.pod(w,a,"y",[[-.038,.021,.0235,.0095],[.006,.021,.0235,.0095]],{edge:[.01,.004],k:3,turns:2,steps:1,at:[-5e-4,-.034-L,P*.03,0,0,-.62]})}n.pod(E,e,"y",[[-.034,.023,.025,.01],[.01,.027,.029,.012]],{edge:[.005,.008],k:4,turns:2,steps:1,at:[-.018,-.03,.049,-.55,0,-.25]}),n.pod(E,a,"y",[[-.03,.02,.022,.009],[.004,.02,.022,.009]],{edge:[.009,.004],k:3,turns:2,steps:1,at:[-.027,-.055,.066,-.12,0,-.5]});let T=n.joint("Hip",d,.099,0,0),S=n.joint("Knee",T,0,-ku,0),C=n.joint("Ankle",S,0,-ku,0);m(T,"y",-.108,-.018,[.058,.066],3),n.pod(T,e,"y",[[-.226,.116,.126,.048],[-.15,.142,.156,.058],[-.07,.126,.14,.055]],{edge:[.014,.032],k:6,steps:2}),n.turned(T,"y",[[-.246,.05,a],[-.231,.0555],[-.231,.058,r],[-.227,.0605],[-.221,.0605],[-.217,.057]],{k:5}),n.turned(S,"x",[[-.062,.036,c],[-.062,.046,o],[-.056,.05],[.056,.05],[.062,.046],[.062,.0455,r],[.0675,.0435],[.0692,.0395],[.0675,.0355],[.064,.0345],[.064,.034,c],[.0625,.017],[.0625,.0165,r],[.069,.0145],[.07,0]],{k:6,caps:[!0,!1]}),n.pod(S,t,"z",[[.018,.112,.112,.04],[.08,.1,.098,.036]],{edge:[.004,.03],k:6,steps:1,at:[0,-.006,0,.1],pool:.6}),n.pod(S,e,"y",[[-.232,.106,.11,.044],[-.17,.138,.144,.055,0,-.005],[-.1,.136,.144,.055,0,-.007],[-.056,.108,.114,.045]],{edge:[.014,.022],k:6,steps:3}),n.pod(S,t,"z",[[.04,.05,.112,.02],[.0735,.042,.102,.016]],{edge:[.002,.009],k:5,steps:1,at:[0,-.146,0]}),n.block(S,r,[0,-.146,.0742],.0065,.078,.003,.0012),n.turned(S,"y",[[-.246,.044,c],[-.238,.0505],[-.238,.0525,r],[-.234,.055],[-.228,.055],[-.224,.052]],{k:5}),m(S,"y",-ku+.012,-.24,[.05,.046],2,{blend:[C,-.243,-.262]}),n.sweep(C,"y",[[-.09,.128,.196,.05,c,0,.03],[-.087,.15,.23,.06,,0,.034],[-.079,.166,.258,.066,,0,.036],[-.06,.17,.264,.068,,0,.037],[-.057,.166,.26,.066,,0,.037]],{k:7,caps:[!0,!1]}),n.frame(C,"y",.164,.256,.066,[[-.06,0,r],[-.0585,.0052],[-.0535,.0062],[-.049,.0048],[-.0475,-.002]],{at:[0,0,.037]}),n.pod(C,t,"y",[[-.056,.16,.25,.064,0,.036],[-.036,.16,.244,.066,0,.034],[-.004,.142,.186,.064,0,.012],[.03,.112,.124,.054,0,-.002]],{edge:[.004,.016],k:6,steps:4,pool:.62}),n.turned(C,"y",[[.016,.058,c],[.026,.058],[.026,.06,r],[.0305,.06],[.0335,.056],[.032,.05]],{k:6,caps:[!1,!1]}),n.pod(C,r,"z",[[.128,.062,.012,.005],[.1625,.05,.01,.004]],{edge:[.002,.004],k:3,turns:2,steps:1,at:[0,-.034,0]}),x.push({s:b,arm:R,elbow:A,hand:E,fingers:w,thigh:T,knee:S,foot:C})}return n.mirror(1),{pelvis:d,torso:f,head:g,aerial:_,whip:y,sides:x}}var Nu=n=>.004*Math.sin(n*127.1),dp=1.08;function _w(n,e={}){let t=Math.abs(n),i=Math.sign(n),r=1-Rn(t,2.2,2.9),s=Math.max(0,t-.42);return e.trunk=i*r*Math.min(.38,.34*s),e.hips=i*r*Math.min(.18,.15*s),e.look=i*r*Math.min(t,dp+Math.abs(e.trunk+e.hips)/Math.max(r,1e-6)),e}function q1(n){let e=new vt;e.name="Vega",n.add(e);let t={limb:{value:new Ue(.34,.62,1.05)},house:{value:1},lamp:{value:1}},i=gp(e),{pelvis:r,torso:s,head:o,aerial:a,whip:c,sides:l}=yw(i);i.finish(mp(t),new H(0,.74,0),1.02);let h=new nt(1,1,0,0),u=new nt(1,1,1,1),d=new H(0,0,1),f=new Ve(pw(),dw({...t,lids:{value:h},mouth:{value:u},gaze:{value:d}}));f.name="Visor",o.add(f);let g=[new nt,new nt],v=new Ve(new Mt(1.3,1.3).rotateX(-dn/2),mw({value:g}));v.position.y=.003,e.add(v);let m=gw(),p=new H,_=new H,y=new Lt,x=new Lt,b={look:0,trunk:0,hips:0},M=new Qt(0,0,0,"YXZ");for(let{thigh:re}of l)re.rotation.order="ZXY";o.rotation.order="YXZ";let R={pitch:-.5,roll:0,dp:0,dr:0,bend:0,db:0},A=0,E=0,w=0,T=0,S=0,C=0,P=0,L=.2,F=0,k=0,N=.613,V=0,U=0,O=1;function X(re,he,Y,te){let ge=Math.max(1,Math.ceil(re/.016)),we=re/ge;for(let xe=0;xe<ge;xe++)R.dp+=we*(340*(he-R.pitch)-8.5*R.dp+te),R.dr+=we*(340*(Y-R.roll)-8.5*R.dr),R.db+=we*(900*(he-R.pitch)*.5-900*R.bend-9*R.db),R.pitch+=we*R.dp,R.roll+=we*R.dr,R.bend+=we*R.db}function J(re,he,Y,te,ge,we){let xe=Qn(he,0,.1),Re=e.position,ke=e.rotation.y,{feet:B,cycle:q,duty:j,turn:ie,surge:$,drift:ce}=m.update(Re.x,Re.z,ke,xe);w=gn(w,Qn(Y,0,4.6),9,xe);let oe=Rn(w,.05,1.2),le=Rn(w,1.9,4.2),me=1-oe;A=gn(A,te?1:0,10,xe),T=gn(T,Qn(ge?.alert??0,0,1),3,xe);let Se=ge?.homing??0,D=Se>0&&Se<15.5;S=gn(S,Se>.6?D?1:.72:0,2.6,xe),C=gn(C,D&&!(Se>6.2&&Se<7.6)?1:0,3.2,xe);let I=ge?.dawn??.5;t.limb.value.setRGB(Yt(.1,.34,Math.min(1,2*I))+1.1*Math.max(0,I-.5),Yt(.24,.62,Math.min(1,2*I))+.2*Math.max(0,I-.5),Yt(.62,1.05,Math.min(1,2*I))-.7*Math.max(0,I-.5)),t.house.value=1-.55*T;let G=.5+.3*Math.sin(24*re)+.2*Math.sin(33*re+.7),Z=A*Qn(G*(.72+.28*Math.sin(5.1*re)),0,1);E=gn(E,Z,6,xe);let se=Math.sin(1.75*re),W=Math.sin(.43*re+.6*Math.sin(.21*re)),ue=we?.x??Re.x+Math.sin(ke),ae=we?.y??1.4,ne=we?.z??Re.z+Math.cos(ke),ee=T*Rn(Math.sin(.9*re-.4),.25,.7);ue=Yt(ue,0,ee),ae=Yt(ae,3.2,ee),ne=Yt(ne,-3.7,ee),ue=Yt(ue,.5*Math.sin(.7*re),C),ae=Yt(ae,2.75+.2*Math.sin(.5*re),C),ne=Yt(ne,-1.6,C);let K=_s(Math.atan2(ue-Re.x,ne-Re.z)-ke);_w(K,b);let fe=b.look,ve=Qn(Math.atan2(ae-1.19,Math.max(.4,Math.hypot(ue-Re.x,ne-Re.z))),-.45,.75),Ce=C>.3?4:7;P=gn(P,fe+.035*me*W,Ce,xe),L=gn(L,ve,Ce,xe),F=gn(F,b.trunk,4,xe),k=gn(k,b.hips,3,xe);let Ae=2*dn*(q-j/2),Be=Math.cos(Ae),Q=Math.cos(2*dn*q),be=Qn($*.032,-.17,.17),Ie=Qn(-ie*w*.028-ce*.012,-.16,.16),Ne=me*(1-.6*S);r.position.x=.021*Be*oe*(1-.5*le)+.013*W*Ne,r.position.z=-.35*be*.12;let Te=S*me*(D?1:.3)*Math.max(0,Math.sin(6.6*re))**2,Ee=.613+.0025*se+.008*Math.cos(2*Ae)*oe*(1-2.6*le)-.014*oe-.042*le-.055*Math.abs(be)-.012*T*me-.004*Math.abs(W)*Ne+.01*Te;r.rotation.set(.05*oe+.07*le+.35*be,-.085*Q*oe+k,.04*Be*oe+.5*Ie+.018*W*Ne),N=gn(N,Ee,22,xe);let Le=N;for(let{s:en}of l){let zt=B[en>0?0:1],mi=zt.pitch,Si=mi>0?vw:xw,Ti=Si-Si*Math.cos(mi)-W1*Math.sin(mi),Wi=zt.x-Re.x,xr=zt.z-Re.z,Xr=Math.cos(ke),Ai=Math.sin(ke),gi=_s(zt.yaw-ke),Aa=g[en>0?0:1];if(Aa.set(Xr*Wi-Ai*xr,Ai*Wi+Xr*xr,gi,zt.lift),zt.ankleX=Aa.x+Math.sin(gi)*Ti,zt.ankleZ=Aa.y+Math.cos(gi)*Ti,zt.ankleY=W1*Math.cos(mi)-Si*Math.sin(mi)+zt.lift,zt.swing>=0)continue;let sl=zt.ankleX-r.position.x-en*.099,z=zt.ankleZ-r.position.z;Le=Math.min(Le,zt.ankleY+Math.sqrt(Math.max(.04,.304-sl*sl-z*z)))}r.position.y=Le,y.copy(r.quaternion).invert();for(let{s:en,thigh:zt,knee:mi,foot:Si}of l){let Ti=B[en>0?0:1];p.set(en*.099,0,0).applyQuaternion(r.quaternion).add(r.position),_.set(Ti.ankleX,Ti.ankleY,Ti.ankleZ).sub(p).applyQuaternion(y);let Wi=Math.acos(Math.min(.9995,_.length()/(2*ku)));zt.rotation.set(-Math.atan2(_.z,Math.hypot(_.x,_.y))-Wi,0,Math.atan2(_.x,-_.y)),mi.rotation.x=2*Wi,x.copy(r.quaternion).multiply(zt.quaternion).multiply(mi.quaternion).invert(),Si.quaternion.setFromEuler(M.set(-Ti.pitch,g[en>0?0:1].z,0)).premultiply(x)}s.position.y=.085+.0022*se,s.rotation.set(.05*oe+.1*le+.65*be+.01*se*me+.05*T*me-.06*C,.17*Q*oe+F,-.055*Be*oe+.5*Ie-.022*W*Ne);let De=r.rotation.y+s.rotation.y,Xe=A*(.04*Math.sin(re*5.3)+.022*Math.sin(re*8.7));M.set(-L+Xe+.012*se+.05*T*me,Qn(P+.03*A*Math.sin(1.9*re),De-dp,De+dp),.035*me*Math.sin(.61*re)+.055*A*Math.sin(2.7*re)+.1*C*Math.sin(.8*re)),x.copy(r.quaternion).multiply(s.quaternion).invert(),o.quaternion.setFromEuler(M).premultiply(x);let $e=oe*Math.cos(2*Ae);X(xe,-.42-.3*oe-.25*le-.38*T+.26*S+.34*E,-.1+.1*T+.05*A*Math.sin(re*5),-26*$*.4+34*$e+60*Z-24*(o.rotation.x-U)/Math.max(xe,.008)),a.rotation.x=Qn(R.pitch,-1.35,.25),a.rotation.z=Qn(R.roll-.8*(o.rotation.y-V),-.4,.3),c.rotation.x=Qn(R.bend*1.6,-.5,.5),V=o.rotation.y,U=o.rotation.x;for(let{s:en,arm:zt,elbow:mi,hand:Si,fingers:Ti}of l){let Wi=en*Q*oe*(.38+.3*le),xr=Math.sin(re*3.1+en*.8),Xr=Math.sin(re*4.7+en*1.7),Ai=A*me*(en>0?1:.42)*(1-.5*T),gi=S*me;zt.rotation.set(.1+Wi-.5*be-Ai*(.34+.12*xr)+.015*se-.3*T*me-gi*(.62+.1*xr)+.12*le,-en*(.22*T*me+.2*gi),en*(.105+.03*oe+.1*Ai+.01*se-.02*T+.3*gi)+.4*Ie),mi.rotation.x=-.3-.22*oe-.75*le-.16*Math.abs(Wi)-Ai*(.82+.24*Xr)-1.02*T*me-gi*(1.15+.16*Xr),Si.rotation.set(Ai*(.22*Xr-.15)+.25*gi,en*(Ai*(.55+.2*xr)+.5*gi),-en*(.06+.16*Ai-.3*T*me)),Ti.rotation.z=-en*(.16+.3*oe+.34*le+.42*T*me-.3*Ai*(.6+.4*xr)-.42*gi)}let yt=Math.floor(re/1.37),Rt=Rn(re/1.37-yt,0,.05),ti=(1-.6*A)*(1-.6*T);d.x=Qn((K*(1-Rn(Math.abs(K),2.2,2.9))-P)*.035,-.016,.016)+ti*Yt(Nu(yt-1),Nu(yt),Rt),d.y=Qn((ve-L)*.03,-.01,.012)+.4*ti*Yt(Nu(yt+40),Nu(yt+41),Rt)+.003*C;let ni=Math.min(Math.abs(re%4.91-3.71),Math.abs(re%10.1-2.33),Math.abs(re%10.1-2.61));O=gn(O,Math.abs(fe-P)>.5?.25:1,16,xe);let xo=Math.min(O,Rn(ni,.012,.095))*(1-.1*T+.06*E);h.set(xo,xo,T,S*(1-.6*C*(.5+.5*Math.sin(.9*re)))),d.z=Yt(Yt(1,-.35,T),1.75,S);let Ss=1+.2*S;u.set(Ss+4.2*Z,Ss+3.4*Z*(.75+.25*Math.sin(re*23)),Ss+2.2*Z*(.7+.3*Math.sin(re*19+1)),Ss+.9*Z),t.lamp.value=.85+.75*E+.25*S}return J(0,0,0,!1),{root:e,animate:J}}var{clamp:Zc,damp:bw,lerp:Y1,smoothstep:ma}=ht,bs=6.12,ga=.13,zu=7.96,Vu=9,Yc=3.21,Mw=2.66,Hr=An(1779512,.33,.82),dr=An(3228507,.28,.8),vp=An(329742,.5,.3),Hu=An(16734740,.4,0,0,1.7),X1=An(16753978,.35,0,0,1.5),Gu=1.5,xp=(n,e,t)=>Zc((n-e)/(t-e),0,1);function ww(n,e={}){let t=Zc(n,0,Gu),i=xp(t,.08,.8)**1.9,r=xp(t,.8,1.02);return e.clamp=ma(t,0,.16),e.rail=Y1(bs-.1,ga,i)+.055*Math.sin(Math.PI*r)*(1-r),e.slack=.035*Math.sin(Math.PI*Math.min(1,r*1.6))*(1-r),e.bolts=xp(t,.8,.92)**2,e.power=ma(t,.74,1.24),e.lids=ma(t,.92,1.3),e.iris=ma(t,.98,1.36),e.gaze=ma(t,1.16,Gu),e.notice=ma(t,.86,1.16),e}function Ew(n){let e=(bs-ga)/Vu;return new xt({transparent:!0,depthWrite:!1,side:rn,forceSinglePass:!0,uniforms:n,defines:{ROWS:Vu.toFixed(1),CLOTH:e.toFixed(5),TOP:bs.toFixed(3)},vertexShader:`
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
      }`})}function Sw(){let n=[],e=[],t=4*Math.ceil(zu)+2;for(let r=0;r<=Vu;r++)for(let s=0;s<t;s++){let o=(s-(r%2?.5:0))/2-Math.ceil(zu);n.push(Zc(o,-zu,zu),r,(s*7+r*3)%5/2-1)}for(let r=0;r<Vu;r++)for(let s=1;s<t;s++){let o=r*t+s,a=o-1,c=o+t,l=c-1;r%2?e.push(a,l,o,o,l,c):e.push(a,l,c,a,c,o)}let i=new Ye;return i.setIndex(e),i.setAttribute("position",new Pe(n,3)),i.boundingSphere=new nn(new H(0,3.1,0),8.6),i}function Tw(n){return new xt({uniforms:n,vertexShader:`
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
      ${Ou}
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
      }`})}function Aw(){let n=document.createElement("canvas");n.width=768,n.height=320;let e=n.getContext("2d");if(!e)throw new Error("Could not draw lockdown notice");e.fillStyle="#060a12",e.fillRect(0,0,768,320),e.fillStyle="#ff9a3c",e.fillRect(0,0,768,8),e.fillRect(0,312,768,8),e.fillRect(36,158,696,4),e.lineWidth=11,e.lineJoin="round",e.strokeStyle=e.fillStyle,e.beginPath(),e.moveTo(104,36),e.lineTo(160,132),e.lineTo(48,132),e.closePath(),e.stroke(),e.fillRect(98,68,12,31),e.fillRect(98,106,12,12),e.textBaseline="middle",e.textAlign="center",e.font="bold 112px Arial, sans-serif",e.fillText("VESPER",464,88,520),e.fillStyle="#fff0d8",e.fillText("LAB SEALED",384,240,690);let t=new bi(n);return t.colorSpace=Gt,t.anisotropy=4,new _n({map:t,toneMapped:!1})}function Rw(n,e,t,i,r,s){let o=new Float64Array(8*i);for(let a=0;a<4*i;a++){let c=a/(2*i)*Math.PI-Math.PI/2,l=a<2*i?1:-1,h=l*Math.sin(l>0?c:c-Math.PI);o[2*a]=r+l*n/2*(1-h*h),o[2*a+1]=s+e/2*h}return o}var Z1=.252,Xc=.515;function Cw(n){let{gold:e}=pp,t=n.joint("Lintel",null,0,bs,0),i=n.joint("Rail",null,0,ga,0),r=n.joint("Bolts",i,0,0,0),s=n.joint("Vesper",null,0,Yc,0),o=[0,1,2].map(h=>n.joint("Lid "+h,s,0,0,0));function a(h,u){let d=[[.052,-.105],[.074,-.03],[.05,.018],[.05,.04],[.034,.078],[-.04,.078],[-.06,.03],[-.06,-.105]],f=(g,v,m,p)=>{let _=new Float64Array(16);return d.forEach(([y,x],b)=>{_[2*(7-b)]=y*g,_[2*(7-b)+1]=u*x*v}),_};for(let g=-8;g<8;g++){let v=g*.995+.012,m=v+.971;n.sweep(h,"x",[[v,.94,.94,0,Hr],[v+.012,1,1,0],[m-.012,1,1,0],[m,.94,.94,0]],{k:2,shape:f,caps:[!0,!0]})}n.block(h,vp,[0,-.012*u,-.004],15.94,.15,.088)}a(i,1),a(t,-1),n.block(i,Hu,[0,.029,.0515],15.9,.01,.006),n.block(t,Hu,[0,-.029,.0515],15.9,.01,.006);for(let h=-31;h<=31;h++){if(h%4===0)continue;let u=h*.249;n.gem(i,dr,u,-.036,.058,[[-.04,-.046],[.04,-.046],[.026,.034],[-.026,.034]],.085),n.gem(i,X1,u,-.052,.118,[[-.0085,-.01],[.0085,-.01],[0,.012]],.012)}for(let h=-8;h<=8;h++){let u=Zc(h*.995,-7.9,7.9);n.block(i,dr,[u,-.012,-.005],.085,.215,.128,.012),n.block(i,e,[u,.054,.0605],.04,.01,.006,.002),n.block(t,dr,[u,.012,-.005],.085,.215,.128,.012),h%2!==0&&n.turned(r,"y",[[.02,.017,dr],[.15,.017],[.15,.0235,e],[.158,.0265],[.176,.0265],[.186,.019]],{k:4,at:[u,0,-.005],caps:[!1,!0]})}for(let h of[-6,-3.98,-1.99,1.99,3.98,6]){n.sweep(t,"y",[[ga-bs+.08,.03,.03,.006,Hr],[-.1,.03,.03,.006]],{k:2,at:[h,0,-.135],blend:[i,-.1,ga-bs+.08]});for(let[u,d]of[[t,-1],[i,1]])n.block(u,dr,[h,.085*d,-.105],.07,.06,.1,.01)}((h,u,d,f,g)=>n.sweep(h,"y",[[u,.016,.03,.006,Hr],[f,g,.034,.006]].sort((v,m)=>v[0]-m[0]).map((v,m)=>[...v.slice(0,4),m?void 0:Hr]),{k:2,at:[0,0,-.02],blend:[d,u,f]}))(s,.8,t,bs-Yc-.05,.016);let l=[[-.105,.16,.44,0,vp],[-.1,.44,1.08,0,dr],[-.06,.64,1.4,0],[-.052,.66,1.44,0,Hr],[-.01,.8,1.64,0],[.036,.83,1.69,0],[.058,.81,1.655,0],[.058,.806,1.65,0,e],[.066,.794,1.628,0],[.066,.776,1.6,0],[.06,.77,1.588,0],[.06,.768,1.585,0,Hr],[.078,.7,1.44,0],[.078,.69,1.42,0,dr],[.07,.678,1.395,0],[.056,.674,1.386,0,Hu],[.056,.66,1.358,0],[.056,.659,1.356,0,Hr],[.084,.64,1.316,0],[.084,.632,1.3,0],[.05,.57,1.18,0],[.05,.566,1.172,0,dr],[.057,.558,1.156,0],[.056,.546,1.13,0],[.04,.528,1.09,0,vp],[-.02,.52,1.075,0]];n.sweep(s,"z",l,{k:9,shape:Rw,caps:[!0,!1]});for(let h of[-1,1])for(let[u,d]of[[.4,.34],[0,0],[-.4,-.34]]){let f=h*.415*(1-(u/.845)**2);n.block(s,dr,[f,u,-.002,0,0,h*-d],.05,.115,.12,.012),n.block(s,X1,[f+h*.001,u,.0595,0,0,h*-d],.009,.05,.004,.001)}for(let h of[-1,1])for(let u=0;u<3;u++){let d=o[u],f=o[u+1]??s;n.sheet(4,17,u?dr:Hr,(g,v)=>{let m=h>0?g:3-g,p=2*v-1,_=h*Z1*(1-p*p),y=-.55*p,x=.022-.03*p*p,b=u?Hr:Hu;return[{p:[_,p*Xc,x-.014],normal:[-h,y,.25],bone:d,coat:b,tone:u?1.5:1},{p:[_+h*.001,p*Xc,x],normal:[-h*.4,y,1],bone:d,coat:b,tone:u?1.5:1},{p:[_+h*.012,p*Xc,x+.001],normal:[h*.35,y,1],bone:d,tone:1.15},{p:[_+h*.016*(u===2?2:1),p*Xc,x-.016],normal:[h*.6,y,1],bone:f,tone:.4}][m]})}return{lintel:t,rail:i,bolts:r,eye:s,lids:o}}function Iw(){let n=[],e=[],t=[];for(let o=0;o<19;o++)for(let a=0;a<9;a++){let c=2*o/18-1,l=2*a/8-1,h=(Z1+.012)*(1-c*c);if(n.push(l*h,c*(Xc+.01),-.018+.022*(1-l*l)*(1-c*c)),e.push(.35*l,.3*c,1),a&&o){let u=o*9+a;t.push(u-9-1,u-9,u,u-9-1,u,u-1)}}let s=new Ye;return s.setIndex(t),s.setAttribute("position",new Pe(n,3)),s.setAttribute("normal",new Pe(e,3)),s}function $1(n){let e=new vt;e.name="Vesper lockdown",e.position.z=-3.7,n.add(e);let t=T=>({value:T}),i={limb:t(new Ue(.1,.24,.62)),house:t(.5),lamp:t(1),relief:null},r=t(0),s=t(0),o=t(ga),a=t(Yc),c=gp(e),{lintel:l,rail:h,bolts:u,eye:d,lids:f}=Cw(c);c.finish(mp(i),new H(0,3.1,0),8.8);let g=[-4.17,4.17].map(T=>{let S=new Mt(1.348,.571).translate(T,.405,.004),C=S.attributes.uv;return{plate:S,uv:C}}),v=new Ye;v.setIndex([0,2,1,2,3,1,4,6,5,6,7,5]),v.setAttribute("position",new Pe(g.flatMap(({plate:T})=>[...T.attributes.position.array]),3)),v.setAttribute("uv",new Pe(g.flatMap(({uv:T})=>[...T.array]),2)),g.forEach(({plate:T})=>T.dispose());let m=new Ve(v,Aw());h.add(m);let p=Ew({rail:o,clock:s,eyeline:a,relief:r,slack:t(0),power:t(0),facing:t(1)}),_=new Ve(Sw(),p);e.add(_);let y=new Ve(Iw(),Tw({limb:i.limb,house:i.house,clock:s,relief:r,iris:t(0),attention:t(0)}));d.add(y);let x=0,b=Yc,M={},R=[.012,.37,.71],A=[.93,.965,1];function E(T,S,C){if(x=S>=1?C?Gu:0:Zc(x+(C?S:-1.35*S),0,Gu),e.visible=x>0,!!e.visible){r.value=bw(r.value,C?0:1,S>=1?99:5,S),ww(x,M),h.position.y=o.value=M.rail,p.uniforms.slack.value=M.slack,p.uniforms.power.value=M.power,s.value=T,l.position.y=bs+.12*(1-M.clamp),u.position.y=.16*(1-M.bolts),d.position.y=a.value=Math.max(b,M.rail+.6),d.position.z=.035;for(let P=0;P<f.length;P++)f[P].scale.x=Y1(R[P],A[P],M.lids);y.material.uniforms.iris.value=M.iris,y.material.uniforms.attention.value=M.gaze,m.rotation.x=(1-M.notice)*Math.PI/2,m.visible=M.notice>0,i.lamp.value=(.25+.75*M.power)*(1-.35*r.value)}}function w(T){e.rotation.y=T?Math.PI:0,p.uniforms.facing.value=T?-1:1,b=T?Mw:Yc}return E(0,1,!1),{update:E,faceLab:w}}var K1=2*Math.PI;function Pw(){let e=new Uint8Array(1048576),t=117,i=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/2147483648-1;function r(c){let l=512/c,h=Float32Array.from({length:l*l},i);return(u,d)=>{let f=u/c,g=d/c,v=Math.floor(f),m=Math.floor(g),p=(v+1)%l,_=m*l,y=(m+1)%l*l,x=f-v,b=g-m,M=h[_+v]*(1-x)+h[_+p]*x,R=h[y+v]*(1-x)+h[y+p]*x;return M*(1-b)+R*b}}let s=r(64),o=r(8);for(let c=0;c<512;c++)for(let l=0;l<512;l++){let h=4*(512*c+l),u=s(l,c),d=o(l,c);e[h]=128+u*34+d*16+i()*7,e[h+1]=128+u*52+d*30+i()*18,e[h+3]=255}let a=new qt(e,512,512);return a.wrapS=a.wrapT=kt,a.repeat.set(4,5.5),a.generateMipmaps=!0,a.magFilter=St,a.minFilter=Ft,a.anisotropy=8,a.needsUpdate=!0,a}function Lw(n){let e=Pw(),t=new ft({color:1910324,metalness:.25,roughness:1,roughnessMap:e,bumpMap:e,bumpScale:.12});return t.onBeforeCompile=i=>{Object.assign(i.uniforms,n),i.vertexShader=i.vertexShader.replace("void main() {",`
      varying vec3 vPlace;
      void main() {`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vPlace = (modelMatrix * vec4(transformed, 1.)).xyz;`),i.fragmentShader=Iu(i.fragmentShader.replace("void main() {",`
        uniform float service, siren, sheen;
        varying vec3 vPlace;
        ${Cu}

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
        reflectedLight.directSpecular = lampGlare + glare / (1. + .8 * glare.r);`)},t}function Dw(n){let e=[],t=["main","gate","archive"];function i(s,o,{metal:a=.8,rough:c=.3,service:l=0,siren:h=0,guide:u="",bevel:d=!1}={}){let f=[],g=[],v=d?[-1,-.76,.76,1]:[-1,1];e.push({vertices:f,indices:g,depth:o,color:new Ue(s),finish:[a,c,l/8,h],guide:t.indexOf(u)});function m(y,x){for(let b=0;b<y.length;b++){let M=y[Math.max(0,b-1)],R=y[Math.min(b+1,y.length-1)],A=R.x-M.x,E=R.y-M.y,w=.5*x/Math.hypot(A,E),T=y[b];for(let S of v){let C=o*.001-(d&&Math.abs(S)===1?7e-4:0),P=f.length/3,L=P-v.length;f.push(T.x+S*w*E,C,T.y-S*w*A),b>0&&S!==-1&&g.push(L-1,P-1,P,L-1,P,L)}}}let p=(y,x,b,M,R)=>m([new Me(y,x),new Me(b,M)],R);function _(y,x,b,M){let R=new Go(0,-1.6,y,x,b);m(R.getPoints(Math.ceil((b-x)*32)),M)}return{line:p,arc:_,ribbon:m}}function r(){e.sort((f,g)=>f.depth-g.depth);let s=[],o=[],a=[],c=[],l=[];for(let f of e){let g=s.length/3;for(let v of f.vertices)s.push(v);for(let v of f.indices)l.push(g+v);for(let v=0;v<f.vertices.length/3;v++)o.push(f.color.r,f.color.g,f.color.b),a.push(...f.finish),c.push(f.guide)}let h=new Ye;h.setIndex(l),h.setAttribute("position",new Pe(s,3)),h.setAttribute("color",new Pe(o,3)),h.setAttribute("finish",new Pe(a,4)),h.setAttribute("guide",new Pe(c,1)),h.computeVertexNormals();let u=new ft({vertexColors:!0,metalness:1,roughness:1,polygonOffset:!0,polygonOffsetUnits:-4});u.onBeforeCompile=f=>{Object.assign(f.uniforms,n),f.vertexShader=f.vertexShader.replace("void main() {",`
        attribute vec4 finish;
        attribute float guide;
        uniform vec3 guides[3];
        varying vec4 vFinish;
        varying vec3 vPlace, vGuide;
        void main() {
          vFinish = finish;
          vGuide = guide < -.5 ? vec3(0.) : guides[int(guide + .5)];`).replace("#include <begin_vertex>",`#include <begin_vertex>
          vPlace = (modelMatrix * vec4(transformed, 1.)).xyz;`),f.fragmentShader=Iu(f.fragmentShader.replace("void main() {",`
        uniform float service, siren, sheen;
        varying vec4 vFinish;
        varying vec3 vPlace, vGuide;
        ${Cu}
        void main() {`).replace("#include <roughnessmap_fragment>","float roughnessFactor = vFinish.y;").replace("#include <metalnessmap_fragment>","float metalnessFactor = vFinish.x;").replace("#include <emissivemap_fragment>",`
          totalEmissiveRadiance += vGuide + diffuseColor.rgb * vFinish.z * 8. * service;
          totalEmissiveRadiance += vec3(1.9, .19, .045) * vFinish.w * siren;`),`
        vec3 glare = (reflectedLight.directSpecular - lampGlare) * (.12 + sheen);
        reflectedLight.directSpecular = lampGlare + glare / (1. + .7 * glare.r);`)};let d=new Ve(h,u);return d.receiveShadow=!0,d}return{layer:i,finish:r}}function J1(n){let e=new vt;e.name="Observatory deck",n.add(e);let t={service:{value:1},siren:{value:0},sheen:{value:.05},guides:{value:[new Ue,new Ue,new Ue]}},i=new Ve(new Mt(16,22).rotateX(-Math.PI/2),Lw(t));i.position.z=3,i.receiveShadow=!0,e.add(i);let r=Dw(t),s=r.layer(8013094,1,{rough:.34,bevel:!0}),o=r.layer(263948,2,{metal:.3,rough:.6}),a=r.layer(13667395,3,{metal:.92,rough:.27,bevel:!0}),c=r.layer(1845302,3,{rough:.42,bevel:!0}),l=r.layer(2364429,4,{rough:.42}),h=r.layer(16751925,5,{metal:0,rough:.5,service:2.6}),u=r.layer(1181189,5,{metal:0,rough:.7,siren:1}),d=r.layer(0,6,{guide:"main"}),f=Math.PI/2+.34,g=Math.PI/2+K1-.34;s.arc(1.84,f,g,.102),o.arc(1.84,f,g,.074),a.arc(1.84,f,g,.046),a.arc(2.01,f,g,.017);for(let y=1;y<16;y++){let x=Math.PI/2+y*K1/16,b=y===1||y===15?.04:.065;h.arc(1.84,x-b,x+b,.022);for(let M of[-.042,0,.042]){let R=x+M,A=M?1.965:1.906;a.line(A*Math.cos(R),-1.6+A*Math.sin(R),1.998*Math.cos(R),-1.6+1.998*Math.sin(R),M?.01:.017)}}for(let y of[-1,1]){let x=y*.31;s.line(x,.12,x,4.95,.164),o.line(x,.12,x,4.95,.14),a.line(x,.12,x,4.95,.102),l.line(x,.12,x,4.95,.052);for(let A=0;A<8;A++){let E=.14+A*.6;h.line(x,E,x,E+.56,.027),a.line(x+y*.061,E+.565,x+y*.061,E+.595,.008)}d.line(y*.145,.76,0,.63,.042),d.line(y*.42,1.66,y*.8,1.66,.046),o.line(y*.42,1.66,y*.8,1.66,.096);let b=r.layer(0,6,{guide:y<0?"gate":"archive"}),M=new On;M.moveTo(y*.91,1.66),M.bezierCurveTo(y*2.18,1.66,y*2.64,1.32,y*2.64,.5),M.lineTo(y*2.64,-2.16),M.bezierCurveTo(y*2.64,-3.52,y*4,-3.4,y*4,-4.6);let R=M.getPoints(24);s.ribbon(R,.112),o.ribbon(R,.084),b.ribbon(R,.043);for(let A of[.33,-1.9])for(let E of[-1,1])b.line(y*2.64+E*.12,A,y*2.64,A-.115,.041);a.line(y*3.45,-4.63,y*4.55,-4.63,.034);for(let A of[-6,-3,0,3,9,12]){let E=y*6.95;s.line(E,A-.96,E,A+.96,.45),o.line(E,A-.93,E,A+.93,.39);for(let w=-11;w<=11;w++){let T=A+w*.08;c.line(E-.193,T,E+.193,T,.04)}}for(let A of[5.2,7.8,10.4,13]){let E=y*3.07;s.line(E,A-.81,E,A+.81,.21),o.line(E,A-.78,E,A+.78,.17),a.line(E,A-.68,E,A+.68,.09),l.line(E,A-.66,E,A+.66,.06),h.line(E,A-.64,E,A+.64,.031),a.line(E,A+.69,E,A+.75,.105)}a.line(y*2.77,4.32,y*2.77,13.95,.045);for(let A=0;A<18;A++){let E=4.5+A*.5;a.line(y*2.745,E,y*(A%4?2.65:2.4),E,.034)}for(let A of[4,8.35,12.6]){o.line(y*3.42,A,y*4.38,A,.24);for(let E=0;E<6;E++){let w=y*(3.49+E*.15);a.line(w,A-.095,w+y*.085,A+.095,.072)}h.line(y*3.45,A-.17,y*4.36,A-.17,.035)}}o.line(-7.7,-3.72,7.7,-3.72,.46),a.line(-7.7,-3.72,7.7,-3.72,.022);for(let y of[-1,1]){a.line(-7.7,-3.72+y*.238,7.7,-3.72+y*.238,.014);for(let x=-19;x<19;x++){let b=x*.4+.2;u.line(b-.08,-3.72+y*.06,b+.08,-3.72+y*.2,.13)}}e.add(r.finish());let v=new Ue(3359568).multiplyScalar(.55),m=new Ue(8908781).multiplyScalar(2);function p(y){["main","gate","archive"].forEach((x,b)=>t.guides.value[b].copy(x===y?m:v))}p(null);function _(y,{dawn:x,alert:b}){let M=Math.max(0,2*x-1);t.service.value=1-.86*b-.15*M,t.siren.value=b,t.sheen.value=.05+.75*M*M}return{setTarget:p,update:_}}var Gn=Math.PI,Wu=3424336,ir=1058889,Cn=396825,j1=15784635,At=15904087,ei=9982242,$c=12173001;function qu(n,e,t){let i=document.createElement("canvas");i.width=n,i.height=e;let r=i.getContext("2d");if(!r)return null;t(r);let s=new bi(i);return s.colorSpace=Gt,s.anisotropy=4,s}function Fw(n){let e=n.createRadialGradient(128,128,12,128,128,167);e.addColorStop(0,"#203e68"),e.addColorStop(1,"#08172e"),n.fillStyle=e,n.fillRect(0,0,256,256),n.translate(128,128),n.strokeStyle="#ae7741",n.lineWidth=1.9;for(let t=0;t<4;t++)n.beginPath(),n.moveTo(0,-128),n.bezierCurveTo(8,-88,40,-74,65,-71),n.lineTo(71,-65),n.bezierCurveTo(74,-40,88,-8,128,0),n.stroke(),n.beginPath(),n.ellipse(0,-118,3.5,9,0,0,2*Gn),n.stroke(),n.rotate(Gn/2)}function Uw(n){n.translate(512,512);let e=n.createRadialGradient(0,0,52,0,0,505);e.addColorStop(0,"#804321"),e.addColorStop(.27,"#183753"),e.addColorStop(.86,"#040e1b"),e.addColorStop(1,"#255079"),n.fillStyle=e,n.fillRect(-512,-512,1024,1024),n.strokeStyle="#477299",n.lineWidth=1.2;for(let t=1;t<=8;t++)n.beginPath(),n.arc(0,0,t*55,0,2*Gn),n.stroke();for(let t=0;t<24;t++)n.beginPath(),n.moveTo(0,-76),n.lineTo(0,-441),n.stroke(),n.rotate(Gn/12);for(let t=0;t<315;t++){let i=t*2.399963,r=440*Math.sqrt((t+1)/315),s=t%13===0?3:1.4;n.fillStyle=t%4?"#abd6ed":"#ffd997",n.beginPath(),n.arc(r*Math.cos(i),r*Math.sin(i),s,0,2*Gn),n.fill()}}function Q1(n){let e=new ft({vertexColors:!0,metalness:.38,roughness:.32}),t=new ft({vertexColors:!0,metalness:.65,roughness:.23}),i=qu(256,256,Fw);i&&(i.wrapS=i.wrapT=kt,i.repeat.set(7,5));let r=new ft({map:i,color:i?16777215:ir,metalness:.32,roughness:.25}),s=new ft({color:16733708,emissive:16724992,emissiveIntensity:.26,roughness:.31,metalness:.21}),o=new ft({color:11944454,emissive:16725760,emissiveIntensity:2,roughness:.17}),a=new ft({color:4759499,emissive:3525119,emissiveIntensity:1.5}),c=new ft({color:16759393,emissive:16745998,emissiveIntensity:2.6}),l=[],h=new Map,u;function d(S,C,P,L,F,k=0,N=0){let V=S.index?S.toNonIndexed():S;V!==S&&S.dispose(),V.rotateX(k).rotateZ(N).translate(P,L,F);let U=C===At||C===ei||C===$c,O=C.isMaterial?C:U?t:e;if(O.vertexColors){let X=new Ue(C),J=new Float32Array(V.attributes.position.count*3);for(let re=0;re<J.length;re+=3)X.toArray(J,re);V.setAttribute("color",new et(J,3))}h.has(O)||h.set(O,[]),h.get(O).push(V)}function f(S,C,P,L,F,k,N,V=0,U=0){d(V?new la(F,k,N,1,V):new dt(F,k,N),S,C,P,L,0,U)}function g(S,C,P,L,F,k){d(new Dt(F,F,k,F>.2?64:F<.04?12:32),S,C,P,L,Gn/2)}function v(S,C,P,L,F,k){d(new Fi(F,k,6,F>.25?80:32),S,C,P,L)}function m(S,C,P,L){let F=[];for(let V=0;V<=16;V++){let U=V*Gn/8,O=L*(V%2?.25:V%4?.73:1);F.push([O*Math.cos(U),O*Math.sin(U),0])}let k=[];for(let V=0;V<16;V++)k.push(0,0,L*.25,...F[V],...F[V+1]);let N=new Ye;N.setAttribute("position",new Pe(k,3)),N.setAttribute("uv",new et(new Float32Array(k.length/3*2),2)),N.computeVertexNormals(),d(N,At,S,C,P)}function p(S,C,P,L,F,k,N,V=!1){let U=Math.round(1024*F/L),O=qu(1024,U,X=>{X.fillStyle=V?"#ffe8b9":"#061221",X.fillRect(0,0,1024,U),X.strokeStyle=V?"#7f4217":"#bf873e",X.lineWidth=3,X.strokeRect(8,8,1008,U-16),X.fillStyle=V?"#152432":"#f5ead4",X.font="bold "+Math.round(U*.42)+"px sans-serif",X.fillText(k,38,U*.49,948),X.fillStyle=V?"#8b3011":"#92f3ed",X.font="bold "+Math.round(U*.23)+"px monospace",X.fillText(N,40,U*.83,944)});O&&d(new Mt(L,F),new _n({map:O,toneMapped:!1}),S,C,P)}function _(S,C,P){u=new vt,u.name=C,u.rotation.y=-S*Gn/2,u.position.set(S*7.96,0,-1),n.add(u),f(Cn,0,1.48,.17,2.82,2.96,.34,.13),f(ir,0,1.76,.32,2.68,2.26,.21,.1),f(Cn,0,1.69,.411,2.48,1.98,.08,.04),d(new Mt(2.42,1.92),r,0,1.73,.453),f(Cn,0,.12,.53,2.68,.24,1.04,.065),f(ei,0,.191,.545,2.71,.074,1.048,.025),f(ir,0,.43,.56,2.73,.466,1.04,.07),f(Wu,0,.71,.58,2.85,.13,1.116,.04),f(At,0,.719,1.141,2.77,.038,.018),f(c,0,.657,1.119,2.58,.011,.012),f(At,0,.43,1.08,1.94,.38,.06,.026),p(0,.43,1.113,1.83,.303,C,P),f(ir,0,2.805,.51,2.83,.23,.94,.075),f(ei,0,2.82,.976,2.69,.12,.029,.012),f(Cn,0,2.82,.989,2.62,.08,.019),f(At,0,2.728,.965,2.68,.021,.028);for(let L=-2;L<=2;L++)f(c,L*.522,2.82,1,.403,.023,.013);for(let L of[-1,1]){let F=1.305*L;f(Wu,F,1.73,.505,.196,1.936,.48,.052),f(At,F,1.73,.735,.148,1.914,.053,.026),f(ir,F,1.73,.756,.117,1.893,.033,.016),f(ei,F,1.73,.776,.047,1.39,.018),f(c,F,1.73,.787,.013,1.272,.01),f(At,1.203*L,1.73,.49,.032,1.932,.07),f(Cn,L*1.154,.43,1.075,.235,.285,.023);for(let k=-2;k<=2;k++)f(Wu,L*1.154,.43+k*.05,1.097,.211,.02,.03);for(let k of[.919,2.541])g(Cn,F,k,.778,.097,.042),v(At,F,k,.8,.089,.01),m(F,k,.801,.074)}}function y(){for(let[S,C]of h){u.add(new Ve(Hn(C),S));for(let P of C)P.dispose()}h.clear()}_(-1,"FLIGHT DATA RECORDER","PORT   /   01     MAGNETIC TAPE TRANSPORT"),f(ei,0,1.987,.493,2.308,1.17,.08,.039),f(ir,0,1.987,.524,2.262,1.122,.066,.032),p(0,2.448,.561,1.035,.138,"PORT   /   01","MAGNETIC TAPE TRANSPORT");let x=1.935,b=1.496;for(let S of[-1,1]){let C=S*.637,P=S<0?.328:.245;g(Cn,C,x,.589,.431,.068),v(ei,C,x,.624,.418,.012),g(6500384,C,x,.674,P,.104);for(let he=P-.014;he>.126;he-=.027)v(3742742,C,x,.726,he,.003);v(At,C,x,.756,.389,.022),v($c,C,x,.762,.353,.009);for(let he=0;he<6;he++){let Y=he*Gn/3+S*.28,te=-Math.sin(Y),ge=Math.cos(Y);f(At,C+.24*te,x+.24*ge,.75,.066,.296,.03,.012,Y),f(ir,C+.24*te,x+.24*ge,.765,.038,.214,.009,0,Y),g(j1,C+.389*te,x+.389*ge,.778,.012,.009)}g(ei,C,x,.754,.119,.063),g(ir,C,x,.795,.098,.026),v(At,C,x,.807,.086,.009),m(C,x,.81,.071);let L=.365,F=.054,k=L-Math.abs(C),N=b-x,V=Math.atan2(N,k)+Math.acos((P-F)/Math.hypot(k,N)),U=C+S*P*Math.cos(V),O=x+P*Math.sin(V),X=S*(L+F*Math.cos(V)),J=b+F*Math.sin(V);f(9848106,(U+X)/2,(O+J)/2,.674,Math.hypot(U-X,O-J),.009,.088,0,Math.atan2(J-O,X-U)),g($c,S*L,b,.647,F,.18);let re=Gn/2+V;d(new Dt(F+.004,F+.004,.088,12,1,!0,S<0?-re:0,re),9848106,S*L,b,.674,Gn/2),g(At,S*L,b,.743,.061,.018),g(Cn,S*L,b,.755,.024,.009);for(let he=0;he<4;he++)f(he===3?c:a,S*(.91+he*.052),1.513,.563,.033,.062,.018)}f(9848106,0,b-.058,.674,.73,.009,.088),f(Cn,0,1.512,.67,.39,.139,.227,.02),f(At,0,1.512,.788,.29,.063,.021),f(Cn,0,1.512,.799,.237,.029,.01),g(Cn,0,x,.657,.195,.203),g(ei,0,x,.768,.184,.083),v(At,0,x,.801,.172,.019),g(o,0,x,.865,.143,.142);for(let S of[.829,.877,.925])v(At,0,x,S,.144,.008);d(new Mn(.138,32,18).scale(1,1,.61),o,0,x,.932),v(c,0,x,.999,.084,.01),g(c,0,x,1.012,.042,.014),f(Cn,-.21,.807,.785,1.68,.064,.613,.025),f(s,-.21,1.114,.784,1.59,.555,.55,.052);for(let S of[-1,1]){let C=-.21+S*.622;f(ei,C,1.114,.784,.107,.568,.564,.02),f(j1,C,1.114,1.068,.074,.519,.017);for(let P of[.903,1.324])g(Cn,C,P,1.079,.026,.015),g(At,C,P,1.089,.018,.012),f(Cn,C,P,1.096,.023,.005,.004,0,S*.68);f(ei,-.21,1.114+S*.202,1.053,1.073,.024,.026,.01)}f(Cn,-.21,1.113,1.06,1.068,.315,.021,.01),p(-.21,1.113,1.073,1.019,.288,"FLIGHT RECORDER","DO NOT OPEN   /   FR\u201301",!0),f(ei,.899,.802,.712,.438,.054,.462,.02),f(ir,.899,1.101,.712,.405,.572,.436,.035),g(Cn,.899,1.197,.948,.137,.04),v(At,.899,1.197,.976,.115,.014);for(let S=-2;S<=2;S++)f(S===2?c:a,.899+S*.053,.925,.939,.032,.068,.02);for(let S of[-.039,.039])for(let C of[-.039,.039])g($c,.899+S,1.197+C,.98,.015,.028);y(),_(1,"PLANETARY ORRERY","STARBOARD   /   02     KINETIC SCALE MODEL");let M=1.727;g(Cn,0,M,.467,.931,.032);let R=qu(1024,1024,Uw),A=new ft({map:R,metalness:.18,roughness:.38,color:R?13886719:ir});d(new $i(.912,96),A,0,M,.485),v(ei,0,M,.488,.911,.028),v(At,0,M,.509,.919,.01),v(At,0,M,.493,.821,.009),v(a,0,M,.488,.807,.003);for(let S=0;S<60;S++){let C=S*Gn/30,P=-.857*Math.sin(C),L=M+.857*Math.cos(C);S%15===0?m(P,L,.488,.032):f(S%5?$c:At,P,L,.493,.009,S%5?.026:.053,.013,0,C)}for(let S of[-1,1]){let C=S*1.109;f(ei,C,M,.497,.088,1.691,.091,.028),f(At,C,M,.541,.031,1.598,.016);for(let P of[M-.768,M+.768])g(ei,C,P,.573,.081,.098),g(ir,C,P,.629,.065,.025),v(At,C,P,.643,.06,.007),m(C,P,.643,.049)}g(ei,0,M,.531,.174,.09),v(At,0,M,.567,.167,.014),g(Wu,0,M,.644,.093,.147);for(let S=0;S<16;S++){let C=S*Gn/8;f(At,-.143*Math.sin(C),M+.143*Math.cos(C),.607,.015,.074,.067,0,C)}v(At,0,M,.641,.16,.009),d(new Mn(.133,36,24),c,0,M,.8);let E=qu(256,128,S=>{for(let C=0;C<128;C++){let P=.8+.13*Math.cos(.32*C)+.07*Math.sin(C*1.12);S.fillStyle="hsl(0 0% "+Math.round(100*P)+"%)",S.beginPath(),S.moveTo(0,135);for(let L=0;L<=256;L+=2){let F=L*Gn/128;S.lineTo(L,C+Math.sin(C*Gn/128)*(4*Math.sin(2*F)+2*Math.cos(5*F+C*.1)))}S.lineTo(256,135),S.fill()}});function w(S,C,P,L,F,k,N){let V=new Fi(1,.006/S,6,120);V.scale(S,C,S),d(V,At,0,M,.8,P);let U=new Ve(new Mn(L,32,20),new ft({color:F,map:E,metalness:.19,roughness:.22}));if(L>.08){let O=new Ve(new mc(L*1.24,L*1.57,64),new ft({color:At,metalness:.56,roughness:.29,side:rn}));O.rotation.x=Gn/2,U.add(O);let X=new Ve(new Fi(L*1.69,.003,6,64),O.material);O.add(X),U.rotation.set(-.36,0,0,"ZXY")}u.add(U),l.push({planet:U,a:S,yRadius:C*Math.cos(P),depth:C*Math.sin(P),speed:k,phase:N,ringed:L>.08})}w(.315,.269,.33,.043,15631189,.65,.5),w(.528,.426,-.352,.062,5753832,.39,2.61),w(.77,.59,.257,.088,15840876,.21,4.16),w(1.012,.763,-.23,.057,12314592,.13,5.95),y();function T(S){for(let C of l){let P=C.phase+C.speed*S,L=Math.sin(P),F=Math.cos(P);C.planet.position.set(C.a*F,M+C.yRadius*L,.8+C.depth*L),C.ringed&&(C.planet.rotation.z=Math.atan2(C.a*L,C.yRadius*F)),C.planet.rotation.y=P*.65}o.emissiveIntensity=2.15+.42*Math.sin(S*2.2)}return T(0),{update:T}}var Nw={deck:.5,approved:.5,pair:.5,extra:.5,queue:.46,comparison:.42,gate:.3,trace:.3,proof:.36,contain:.44,outcome:.3,solved:1};function eg(n,e=!1){return e?{dawn:0,alert:1}:{dawn:Nw[n]??.5,alert:n==="outcome"?.3:0}}function tg(){let n={dawn:.5,alert:0,homing:0},e=!0,t=(s,o,a,c)=>Math.abs(o-s)<5e-4?o:s+(o-s)*(1-Math.exp(-a*c));function i(s,o,a,c=!1){let l=eg(o,a),h=Number.isFinite(s)?Math.max(0,s):0;return e||c?(n.dawn=l.dawn,n.alert=l.alert):(n.dawn=t(n.dawn,l.dawn,o==="solved"?.34:.8,h),n.alert=t(n.alert,l.alert,3.2,h)),o!=="solved"?n.homing=0:n.homing=c?16:Math.min(16,n.homing+h),e=!1,n}function r(s,o){let a=eg(s,o);return n.dawn===a.dawn&&n.alert===a.alert&&(s!=="solved"||n.homing===16)}return{update:i,settled:r,snap(){e=!0}}}var Yu=Math.PI*2,{clamp:Zu}=ht,In=(n,e,t)=>{let i=Zu((t-n)/(e-n),0,1);return i*i*i*(i*(6*i-15)+10)};function ig(n,e=[0,0,0],t=[0,0,0]){let i=n.length-1,r=n.map(()=>[0,0,0]);r[0]=e,r[i]=t;for(let s=1;s<=3;s++){let o=[0],a=[e[s-1]];for(let c=1;c<i;c++){let[l,h,u]=[n[c-1],n[c],n[c+1]],d=1/(h[0]-l[0]),f=1/(u[0]-h[0]),g=2*(d+f)-d*o[c-1];o[c]=f/g,a[c]=(3*((h[s]-l[s])*d*d+(u[s]-h[s])*f*f)-d*a[c-1])/g}for(let c=i-1;c>0;c--)r[c][s-1]=a[c]-o[c]*r[c+1][s-1]}return{knots:n,slopes:r}}function ng({knots:n,slopes:e},t,i,r){let s=n.length-1,o=0;for(;o<s-1&&t>n[o+1][0];)o++;let a=n[o],c=n[o+1],l=c[0]-a[0],h=Zu((t-a[0])/l,0,1),u=1-h;for(let d=0;d<3;d++){let f=a[d+1],g=c[d+1],v=e[o][d]*l,m=e[o+1][d]*l;i.setComponent(d,f+h*h*(3-2*h)*(g-f)+h*u*(u*v-h*m)),r&&r.setComponent(d,(6*h*u*(g-f)+u*(1-3*h)*v+h*(3*h-2)*m)/l)}}var va=[-14,3.5,-23.8],Kc=8.9,Bw=ig([[0,-14,3.1,-23.6],[1.3,-13.5,4.5,-20.9],[2.4,-12.1,5.75,-17.8],[3.1,-10.6,5.3,-15.7],[3.8,-6.7,3.1,-12.9],[4.45,-1.5,2.35,-10.1],[5.15,3.1,2.75,-6.6],[5.78,3.45,2.75,-2.9],[6.35,1.6,2,-.72],[6.9,-.7,1.8,-.62],[7.55,-2.85,2.5,-1.75],[8.2,-2,3.2,-3.75],[Kc,0,3.02,-2.05],[9.45,0,2.3,-.95]],[0,.8,1.6],[0,-1,1.6]);function kw(){let n=[[0,1.62],[0,1.18],[0,.66],[0,.1],[-.2,-.5],[.2,-.5],[-.48,-1.2],[.48,-1.2]];for(let e of[-1,1]){for(let t=1;t<=7;t++){let i=t/7;n.push([e*(.26+2.6*i),.82+.62*Math.sin(Math.PI*Math.min(1,i*1.15))-1.05*i*i])}for(let t=1;t<=4;t++){let i=t/5;n.push([e*(.34+2.5*i),.2+.5*Math.sin(Math.PI*i)-.82*i*i])}}return n}function Ow(n){let e=n.length,t=w=>e>1?w/(e-1):0,i=n.map((w,T)=>T).sort((w,T)=>n[T].feather-n[w].feather||n[w].t-n[T].t||n[w].sign-n[T].sign),r=[],s=0;i.forEach((w,T)=>{if(T){let S=n[i[T-1]],C=n[w];S.feather!==C.feather?s+=2:S.t!==C.t?s+=1.15:s+=.42}r.push(s)});let o=r.map(w=>9.95+3.85*w/Math.max(1,s)),a=kw(),c=a.map((w,T)=>T),l=i.map(w=>{let T=n[w].sign,S=c.findIndex(C=>a[C][0]*T>0);return S<0&&(S=0),a[c.length?c.splice(S,1)[0]:0]}),h=w=>w*2.399963,u=i.map((w,T)=>.08+1.05*(T*.618034%1)),d=new H,f=new H,g=new H,v=new H,m=new H,p=new H,_=new H,y=(w,T)=>t(w)*2.6*In(4,11,T);function x(w,T,S){let C=T-y(w,T);ng(Bw,C,d,f),f.normalize(),g.set(-f.z,0,f.x).normalize(),v.crossVectors(g,f);let P=In(2.75,4.75,T),L=.98;p.set(0,1,0).lerp(f,P).normalize(),m.set(.825,0,-.565).multiplyScalar(1-P).addScaledVector(g,P*Math.cos(L)).addScaledVector(v,-P*Math.sin(L)),m.addScaledVector(p,-m.dot(p)).normalize(),_.crossVectors(m,p);let[F,k]=l[w],N=Math.abs(F)/2.86,V=N*(.2+.5*Math.sin(Yu*.74*T-1.15*N+1)),U=.92*F*Math.cos(V),O=.92*Math.abs(F)*Math.sin(V),X=.62-.32*In(5.2,6.3,C)+.22*In(7,7.7,C)-.39*In(8,Kc,C),J=h(w)+1.15*C,re=.35+.65*(w*.7548777%1),he=X*re*Math.cos(J),Y=.72*X*re*Math.sin(J),te=In(3.9,5.5,T),ge=1-te;S.copy(d).addScaledVector(m,U*ge).addScaledVector(p,(k+O*(1-P))*ge).addScaledVector(_,O*P*ge).addScaledVector(g,he*te).addScaledVector(v,Y*te);let we=u[w],xe=In(we,2.7,T);if(xe<1){let Re=Math.sin(Math.PI*xe)*(1.1+1.5*(w*.381966%1)),ke=h(w)+2.2*xe;S.x=va[0]+(S.x-va[0])*xe+Re*Math.cos(ke),S.y=va[1]+(S.y-va[1])*xe+Re*Math.abs(Math.sin(ke)),S.z=va[2]+(S.z-va[2])*xe}return S}let b=new H,M=new H,R=[],A=[];i.forEach((w,T)=>{let S=Kc-1,C=Kc+4;for(let re=0;re<40;re++){let he=(S+C)/2;he-y(T,he)<Kc?S=he:C=he}let P=S,L=o[T],{x:F,y:k,z:N,sign:V}=n[w],U=.004;x(T,P-U,b),x(T,P+U,M);let O=M.clone().sub(b).divideScalar(2*U);x(T,P,b);let X=L-P,J=Math.abs(F);R.push(P),A.push(ig([[P,b.x,b.y,b.z],[P+X*.36,V*(.3+.16*J),2.02+.08*(k-2),-.92],[P+X*.7,V*(J+.16),k-.3,N+.62],[L,F,k,N]],O.toArray(),[-V*.12,.3,-.35]))});function E(w,T,S){return T>=o[w]?S.copy(n[i[w]]):T<=R[w]?x(w,T,S):(ng(A[w],T,S),S)}return{count:e,order:i,touch:o,emerge:u,leave:R,place:E}}function zw(){let n=[],e=[],t=[],i=[],r=(f,g,v,m,p)=>(n.push(...f),e.push(...g),t.push(v,m,p),n.length/3-1),s=(...f)=>i.push(...f),o=[[-.435,.106,.002,.002,-.262,.262,.002,.002,.15],[-.365,.122,.007,.007,-.222,.3,.007,.008,.15],[-.3,.132,.015,.015,-.172,.324,.014,.015,.3],[-.275,.136,.032,.031,-.146,.329,.034,.034,.85],[-.232,.137,.042,.041,-.1,.323,.044,.046,1],[-.175,.119,.042,.043,-.082,.265,.047,.05,.95],[-.095,.09,.062,.064,-.066,.19,.074,.074,.9],[.02,.073,.056,.058,-.006,.118,.069,.07,.72],[.13,.08,.034,.035,.072,.05,.042,.044,.5],[.225,.086,.012,.012,.125,-.012,.016,.018,.35]],a=8,c=(f,g)=>{let v=o[Math.max(0,f-1)],m=o[f],p=o[Math.min(o.length-1,f+1)],_=p[g]-v[g],y=p[g+1]-v[g+1],x=Math.hypot(_,y);return Array.from({length:a},(b,M)=>{let R=Yu*(M+.5)/a,A=m[g+3]*Math.cos(R);return[m[g+2]*Math.sin(R),m[g+1]+A*_/x,m[g]-A*y/x]})},l=o.map((f,g)=>{let v=c(g,0),m=c(g,4);return v.map((p,_)=>r(p,m[_],0,0,f[8]))});for(let f=0;f+1<l.length;f++)for(let g=0;g<a;g++){let v=(g+1)%a;s(l[f][g],l[f][v],l[f+1][g],l[f][v],l[f+1][v],l[f+1][g])}let h=r([0,.165,-.262],[0,.352,-.112],0,0,.7),u=null;for(let f=0;f<=10;f++){let g=-.78+1.95*f/10,v=f%2?.128:.106,m=_=>r([0,.165+_*(.034-.0022*f),-.262+_*(.055+.009*f)],[0,.352+_*v*Math.cos(g),-.112+_*v*Math.sin(g)],0,0,_<.8?.95:0),p=[m(.7),m(.86),m(1)];if(u){s(h,u[0],p[0]);for(let _=0;_<2;_++)s(u[_],u[_+1],p[_],p[_],u[_+1],p[_+1])}u=p}for(let f of[-1,1]){let g=[[0,.011],[-.01,0],[.01,0],[0,-.011]].map(([y,x])=>r([f*.037,.144+x,-.262+y],[f*.0385,.334+x,-.13+y],0,0,-1));s(g[0],g[1],g[2],g[1],g[3],g[2]);let v=[f*.02,.08,0];s(r(v,[f*.02,.06,-.012],0,0,.2),r(v,[f*.02,.06,.012],0,0,.2),r(v,[f*.024,-.004,-.004],0,0,.2));let m=[[[.004,.09,.17],[.006,.03,.09],.5],[[.03,.088,.2],[.028,.02,.08],.4],[[.012,.08,.35],[.004,-.13,.21],.8],[[.062,.082,.34],[.03,-.13,.196],.3],[[.02,.078,.41],[.003,-.2,.262],.7],[[.13,.07,.56],[.032,-.27,.31],.1]].map(([y,x,b])=>r([f*y[0],y[1],y[2]],[f*x[0],x[1],x[2]],0,0,b));s(m[0],m[1],m[2],m[1],m[3],m[2],m[2],m[3],m[4],m[3],m[5],m[4]);let p=12,_=[];for(let y=0;y<=p;y++){let x=y/p,b=-.12-.1*Math.sin(Math.PI*Math.min(1,x/.42)/2)+.5*Math.max(0,x-.38)**1.35,M=x>.3&&y%2?.8:1,R=.25*(1-.3*x)*(1-x**3.4)*M+.003,A=.15*Math.sin(Math.PI*(.2+.775*x))**.75+.004,E=.082*(1-.74*x*x);_.push([0,.28,1].map(w=>{let T=(.52-w)*A;return r([f*(.03+.47*x),.118+.02*(1-x)*Math.sin(Math.PI*w),b+R*w],[f*(E-.036*(2*w-.9)**2),.235-.3*x-.55*T,-.052+.25*x-.835*T],1+w,x,1-.3*x)}))}for(let y=0;y<p;y++)for(let x=0;x<2;x++)s(_[y][x],_[y+1][x],_[y][x+1],_[y+1][x],_[y+1][x+1],_[y][x+1])}let d=new Ye;return d.setIndex(i),d.setAttribute("position",new Pe(n,3)),d.setAttribute("closed",new Pe(e,3)),d.setAttribute("mark",new Pe(t,3)),d}var Hw=()=>new xt({transparent:!0,depthWrite:!0,side:rn,forceSinglePass:!0,vertexShader:`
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
    }`}),lo=12;function Vw(n){let e=n*2,t=e*4+n*(lo+1)*2,i=new Float32Array(t*3),r=[],s=[[-1,-1],[1,-1],[1,1],[-1,1]],o=0;for(let c=0;c<e;c++){r.push(o,o+1,o+2,o,o+2,o+3);for(let[l,h]of s)i.set([l,h,c<n?0:1],o++*3)}for(let c=0;c<n;c++)for(let l=0;l<=lo;l++){l<lo&&r.push(o,o+1,o+2,o+1,o+3,o+2);for(let h of[-1,1])i.set([h,1-l/lo,2],o++*3)}let a=new Ye;a.setIndex(r),a.setAttribute("shape",new et(i,3));for(let[c,l]of[["position",3],["along",3],["power",2]]){let h=new et(new Float32Array(t*l),l);h.setUsage(Zs),a.setAttribute(c,h)}return a}var Gw=()=>new xt({transparent:!0,depthWrite:!1,side:rn,forceSinglePass:!0,blending:qs,vertexShader:`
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
    }`});function rg(n,e){let t=Ow(e),{count:i,order:r,touch:s,emerge:o,place:a}=t,c=new vt;c.name="Thirty birds",c.visible=!1,n.add(c);let l=zw(),h=new is(new Float32Array(i*4),4);h.setUsage(Zs),l.setAttribute("pose",h);let u=new Cr(l,Hw(),i);u.instanceMatrix.setUsage(Zs);let d=new Ve(Vw(i),Gw());u.renderOrder=2,d.renderOrder=3,u.frustumCulled=d.frustumCulled=!1,c.add(u,d);let{position:f,along:g,power:v}=d.geometry.attributes,m=new H,p=new H,_=new H,y=new H,x=new H,b=new H,M=new Oe,R=new Lt,A=new H,E=r.map(L=>{let{sign:F}=e[L],k=.34;return y.set(F*Math.cos(k),0,Math.sin(k)),b.set(-y.z,0,y.x),x.crossVectors(b,y),new Lt().setFromRotationMatrix(M.makeBasis(b,x,y.negate()))});function w(L,F){return a(L,F-.05,p),a(L,F+.05,_),y.subVectors(_,p),x.copy(p).add(_).addScaledVector(m,-2).multiplyScalar(.8/(.05*.05)),x.y+=9.8,y.lengthSq()<1e-8?R.copy(E[L]):(y.normalize(),b.crossVectors(y,x).normalize(),x.crossVectors(b,y),R.setFromRotationMatrix(M.makeBasis(b,x,y.negate())))}function T(L,F,k,N,V){for(let U=0;U<V;U++)f.setXYZ(L+U,F.x,F.y,F.z),v.setXY(L+U,k,N)}function S(L){for(let F=0;F<i;F++){let k=s[F],N=L-k;a(F,L,m);let V=In(o[F],o[F]+.7,L),U=In(k-.2,k+.9,L),O=In(-6.8,-11.5,m.z),X=(.178+.036*(F*.7548777%1))*V*(1+.75*O+.22*U);w(F,L).slerp(E[F],In(k-.42,k,L)),M.compose(m,R,A.setScalar(X)),u.setMatrixAt(F,M);let J=In(k-.85,k-.3,L),he=(.12+.62*In(-.55,.35,Math.sin(Yu*(.46*L+F*.618034%1))))*(1-J)+.8*J,Y=Yu*((4.5+.7*(F*.381966%1))*L+F*.7548777%1),te=.13+.3*J,ge=In(k-.02,k+.42,L),we=Math.sin(Math.PI*Zu((L-14-.35*F/i)/1.65,0,1))**2,xe=N>0?Math.exp(-3.4*N)*In(0,.12,N):0,Re=1.75+1.6*O;h.setXYZW(F,te+he*Math.sin(Y),te*.7+he*1.15*Math.sin(Y-.95),ge,Re+(2-Re)*U+1.2*xe+1.1*we);let ke=V*(.5+1.5*O),B=Zu(N/1.1,0,1);T((i+F)*4,m,N>0?1.5*(1-B)**2.2*In(0,.12,B):0,.04+.17*(1-(1-B)**2),4),m.y+=X*(.1+.1*U),T(F*4,m,ke+(.34-ke)*U+.7*xe+.5*we,.1+.05*we,4);let q=i*8+F*(lo+1)*2,j=V*(.95+1.1*O)*(1-In(k-.35,k+.2,L));a(F,L+.027,_);for(let ie=0;ie<=lo;ie++){a(F,L-.027*ie,m),_.sub(m);for(let $=q+ie*2;$<q+ie*2+2;$++)f.setXYZ($,m.x,m.y+.018,m.z),g.setXYZ($,_.x,_.y,_.z),v.setXY($,j,.012*(1-.75*ie/lo));_.copy(m)}}d.geometry.setDrawRange(0,L>=16?i*6:1/0);for(let F of[u.instanceMatrix,h,f,g,v])F.needsUpdate=!0}let C=0;function P(L,F,k,N){let V=k?.homing>0?k.homing:0,U=V&&N?16:Math.min(16,V);U!==C&&(C=U,c.visible=i>0&&U>0,c.visible&&S(U))}return{update:P,settled:()=>C===0||C===16}}var $u=1.9200000000000002,Ku=1e-6,ho=[];function Hi(n,e,t,i){ho.push({l:n-.32,r:e+.32,n:t-.32,f:i+.32})}Hi(-.9,.9,-.56,0);for(let n of[-1,1])Hi(4*n-.9,4*n+.9,-5.56,-5),Hi(7.4*n-.6,7.4*n+.6,-2.5,.5),Hi(6.25*n-1.75,6.25*n+1.75,3.6,4.2);Hi(-1.3,1.3,6.6,13.35);Hi(-3.15,3.15,8.65,12.45);Hi(-5,5,9.7,12.1);Hi(3.8,5.4,5.85,7.15);Hi(-6.8,-5.2,5.9,7.3);Hi(-10,-7.75,4,15);Hi(7.75,10,4,15);var lg=ho.length,xa={port:!1,starboard:!1},Ju;function _p(n,e){if(n!=="port"&&n!=="starboard")throw new RangeError("Unknown gate");xa[n]!==!!e&&(xa[n]=!!e,ho.length=lg,(xa.port||xa.starboard)&&Hi(xa.port?-8:1.7,xa.starboard?8:-1.7,-3.7,-3.7),Ju=void 0)}var sg=-8+.32,og=8-.32,ag=-7.35+.32,cg=13.75-.32;function bp(n,e,t,i,r){let s=1/0,o=0,a=0;if(n<sg||n>og||e<ag||e>cg)return 0;if(t&&(s=((t>0?og:sg)-n)/t,o=-Math.sign(t)),i){let f=((i>0?cg:ag)-e)/i;f<s&&(s=f,o=0,a=-Math.sign(i))}for(let f=0;f<ho.length;f++){let{l:g,r:v,n:m,f:p}=ho[f];if(!t&&(n<=g||n>=v)||!i&&(e<=m||e>=p))continue;let _=t?((t>0?g:v)-n)/t:-1/0,y=i?((i>0?m:p)-e)/i:-1/0,x=t?((t>0?v:g)-n)/t:1/0,b=i?((i>0?p:m)-e)/i:1/0,M=Math.max(_,y);M>=s||Math.min(x,b)<=Math.max(M,0)||(s=Math.max(0,M),o=_>=y?-Math.sign(t):0,a=_<y?-Math.sign(i):0)}let c=e+1.6,l=n*n+c*c-$u*$u;if(l<-1e-10)return 0;let h=n*t+c*i,u=t*t+i*i,d=h*h-u*l;if(h<0&&d>0){let f=Math.max(0,l/(-h+Math.sqrt(d)));f<s&&(s=f,o=(n+f*t)/$u,a=(c+f*i)/$u)}return r&&(r.x=o,r.z=a),s}function hi(n,e){let t=e.x-n.x,i=e.z-n.z;return Number.isFinite(t)&&Number.isFinite(i)&&bp(n.x,n.z,t,i)>=1}function hg(n){let e=ho[lg];!e||n.x<=e.l||n.x>=e.r||n.z<=e.n||n.z>=e.f||(n.z=n.z<-3.7||bp(n.x,e.f+Ku,0,0)===0?e.n-Ku:e.f+Ku)}var Jc={x:0,z:0};function ug(n,e,t){if(!(!Number.isFinite(e)||!Number.isFinite(t))){hg(n);for(let i=0;i<4;i++){let r=Math.hypot(e,t);if(r<1e-9||!Number.isFinite(r))break;let s=bp(n.x,n.z,e,t,Jc),o=s>=1?1:Math.max(0,s-Ku/r);if(n.x+=e*o,n.z+=t*o,o===1)break;let a=e*Jc.x+t*Jc.z;e=(e-Jc.x*a)*(1-o),t=(t-Jc.z*a)*(1-o)}}}function ya(n,e){return Math.hypot(n.x-e.x,n.z-e.z)}function Ww(){let n=[];function e(t,i){let r={x:t,z:i,edges:[]};if(hi(r,r)){for(let s of n){if(!hi(r,s))continue;let o=ya(r,s);r.edges.push({other:s,length:o}),s.edges.push({other:r,length:o})}n.push(r)}}for(let{l:t,r:i,n:r,f:s}of ho)for(let o of[t-.065,i+.065])for(let a of[r-.065,s+.065])e(o,a);for(let t=0;t<24;t++){let i=t*Math.PI/12;e(2*Math.cos(i),2*Math.sin(i)-1.6)}return n}function qw(n,e){if(hi(n,e))return e;let t=Ju??(Ju=Ww());for(let s of t)s.cost=hi(s,e)?ya(s,e):1/0,s.done=!1;let i=null,r=1/0;for(;;){let s,o=r;for(let c of t)!c.done&&c.cost<o&&(s=c,o=c.cost);if(!s)return i;s.done=!0;let a=o+ya(n,s);a<r&&hi(n,s)&&(r=a,i=s);for(let c of s.edges)c.other.cost=Math.min(c.other.cost,o+c.length)}}var yp=[[1.04,null],[1.04,.05],[1.04,-.88],[.73,.4],[.73,-.66],[.5,-.85],[.25,-1.05],[0,-1.15],[.6,.8],[.53,.1]];function fg(n){let e=n.position,t={x:0,z:0},i={x:0,z:0},r,s,o=0,a=1,c,l=0,h;return function(d,f,g,v,m=1.78,p=1.12){if(!(d>0)||!Number.isFinite(g))return 0;d=Math.min(d,.1),hg(e),Math.hypot(f.x-r,f.z-s)>d*.1?o=.24:o=Math.max(0,o-d),r=f.x,s=f.z;let _=Math.cos(g),y=Math.sin(g),x=m<1&&!o,b=o?.12:x?1.57:v?Math.max(p,1.35):p,M=1/0,R=a;for(let L=0;L<yp.length*2;L++){let F=L%2?-a:a,k=Math.floor(L/2);if(k*.41>=M)break;let N=F*(x&&!k?Math.min(1.04,m*1.05):yp[k][0]),V=yp[k][1]??b;if(i.x=f.x+N*_-V*y,i.z=f.z-N*y-V*_,!hi(f,i))continue;let U=k*.41+(F===a?0:.52)+ya(e,i)*.3;U<M&&(M=U,R=F,t.x=i.x,t.z=i.z)}a=R,M===1/0&&(t.x=f.x,t.z=f.z),l-=d,hi(e,t)?c=t:(c===t||h!==Ju||l<=0||c&&ya(e,c)<.02)&&(c=qw(e,t),l=.28,h=Ju);let A=c?ya(e,c):0,E=c?c.x-e.x:0,w=c?c.z-e.z:0,T=c===t&&hi(e,f)?M===1/0?.95:.065:0,S=0;A>T&&hi(e,c)&&(S=Math.min(4.6,A/d,c===t?A*7:4.6),e.x+=E*(S*d/A),e.z+=w*(S*d/A));let P=(S>.75?Math.atan2(E,w):Math.atan2(f.x-e.x,f.z-e.z))-n.rotation.y;return n.rotation.y+=Math.atan2(Math.sin(P),Math.cos(P))*(1-Math.exp(-10*d)),S}}function dg(){let n=document.createElement("figure"),e=document.createElement("canvas"),t=document.createElement("figcaption"),i=[document.createElement("span"),document.createElement("span")];n.className="mission-cutaway",n.hidden=!0,e.setAttribute("aria-hidden","true"),t.setAttribute("role","status"),t.append(...i),n.append(e,t);let r=e.getContext("2d",{alpha:!1});function s(a,c){a.forEach((l,h)=>{let u=Xw(l,h,c[h]);i[h].textContent!==u&&(i[h].textContent=u)})}function o(a,c,l,h){if(!r||!a.inspect)return;n.hidden=!1;let u=e.clientWidth,d=e.clientHeight;if(!u||!d)return;let f=Math.min(2,window.devicePixelRatio||1),g=Math.round(u*f),v=Math.round(d*f);(e.width!==g||e.height!==v)&&(e.width=g,e.height=v);let m=a.inspect(c,l,h,g/v);r.drawImage(a.renderer.domElement,m.x,m.y,m.width,m.height,0,0,g,v)}return{figure:n,describe:s,draw:o,get mounted(){return n.isConnected}}}function Xw(n,e,t=!1){let i=n.slot==="Free"?"Slot free":(t?"Slot spent on ":"Slot kept by ")+n.slot;return(e?"Right":"Left")+" #"+n.seq+"  "+n.label+". "+i+"."}function pg({fov:n,span:e},t,i){return Math.max(n,Math.atan(e/(2*t*i))*360/Math.PI)}function mg(n,e,t){let i=Math.min(1,e/t),r=Math.tan(n*Math.PI/360)/i;return{fov:Math.atan(r)*360/Math.PI,visible:i}}function Yw(n,e){let t=new _u,i=new jo(n);try{return i.fromScene(t,.03,.1,100,{size:e?64:128})}finally{i.dispose(),t.dispose()}}function Zw(n){let e=new Ws(16761474,2.15);e.position.set(-5.55,3.4,-10),n.add(e,new Vs(12311039,7885622,.57)),e.castShadow=!0,e.shadow.mapSize.set(1536,1536),e.shadow.normalBias=.025,e.shadow.bias=-24e-5,Object.assign(e.shadow.camera,{left:-11,right:11,bottom:-8,top:8,near:.1,far:33}),e.shadow.camera.updateProjectionMatrix();function t(i,r,s,o,a,c){let l=new or(i,r,s);l.position.set(o,a,c),n.add(l)}t(16758892,13,7,2.65,3.15,1.35),t(5230591,12,6,-.35,1.1,-1),t(16763268,42,11,-2.6,5.3,7.5)}function ju(n){let e=new Set;n.traverse(t=>{if(t.shadow&&e.add(t.shadow),t.geometry&&e.add(t.geometry),t.isInstancedMesh&&e.add(t),!t.material)return;let i=Array.isArray(t.material)?t.material:[t.material];for(let r of i)if(!e.has(r)){e.add(r);for(let s of Object.values(r))s?.isTexture&&e.add(s);for(let s of Object.values(r.uniforms??{}))s.value?.isTexture&&e.add(s.value)}});for(let t of e)t.dispose();n.environment=null,n.clear()}function gg(n,e=!1){let t=new ru({canvas:n,antialias:!e,powerPreference:"high-performance"});t.toneMapping=mh,t.toneMappingExposure=1.22,t.shadowMap.type=yc;let i=new Zi,r=new Kt(69,1,.035,48);r.position.set(0,1.6,3.35),i.add(r);let s,o,a=!1;function c(){a||(a=!0,o?.dispose(),ju(i),s?.dispose(),t.dispose())}function l(h=e){e=h;let u=Math.max(1,window.innerWidth),d=Math.max(1,window.innerHeight),f=h?64e4:216e4,g=Math.min(Math.max(window.devicePixelRatio||1,h?1:1.18),h?1:1.65,Math.sqrt(f/(u*d)));t.setDrawingBufferSize(u,d,g),r.aspect=u/d,r.fov=ht.clamp(61+(1.6-r.aspect)*25,61,90),r.updateProjectionMatrix(),t.shadowMap.enabled=!h,o?.resize()}try{let S=function(O,X){M.reset();let J=x.root.position,re=Math.cos(X),he=Math.sin(X);function Y(we,xe){let Re=O.x+we*re-xe*he,ke=O.z-we*he-xe*re;return hi(O,{x:Re,z:ke})?(J.set(Re,0,ke),!0):!1}let te=Math.min(1.04,r.aspect*1.05),ge=r.aspect<1?1.57:1.52;if(!Y(te,ge)&&!Y(-te,ge))e:for(let we of[1.05,.78,.62])for(let xe=0;xe<24;xe++){let Re=xe*Math.PI/12;if(Y(we*Math.cos(Re),-we*Math.sin(Re)))break e}x.root.rotation.y=Math.atan2(O.x-J.x,O.z-J.z),A=fg(x.root)},C=function(O,X,J,re){E=O,w=X,T=!!re,T&&_.faceLab(E.scene==="contain"),d.setTarget(J??null),v.update(E,w,J??null)},P=function(O,X,J){let re=J?0:O,he=R.update(X,E.scene,T,J);u.update(re,he),h.update?.(re,he),d.update?.(re,he),m.update(re,he),g.update(re,he),y.update(re,he),p.update(O,E,w,he,J),b.update(O,X,he,J),_.update(re,J?1:X,T,he)},L=function(O,X,J,re,he,Y,te,ge){if(a)return;let we=ht.clamp(X,0,.1);r.position.set(J.x,1.6,J.z),r.rotation.set(he,re,0,"YXZ");let xe=A(we,J,re,te,r.aspect,1.52);x.animate(O,we,xe,te),M.update(O,we,ge?0:Y,!0),P(O,we,ge),o.draw(r,e)},V=function(O,X,J,re){let{width:he,height:Y}=n,te=mg(pg(F,k,re),he/Y,re);if(N.aspect=he/Y,N.fov=te.fov,N.updateProjectionMatrix(),N.updateMatrixWorld(),!a){P(O,ht.clamp(X,0,.1),J);let xe=x.root.visible,Re=r.visible;x.root.visible=r.visible=!1,o.draw(N,e),x.root.visible=xe,r.visible=Re}let ge=Y*te.visible,we=Math.min(he,ge*re);return{x:(he-we)/2,y:(Y-ge)/2,width:we,height:ge}};l(),s=Yw(t,e),i.environment=s.texture,i.environmentIntensity=.32,Zw(i);let h=P1(i),u=cu(i),d=J1(i),f=i.children.length,g=G1(i),v=T1(i),m=R1(i),p=xu(i),_=$1(i),y=Q1(i),x=q1(i);for(let O of i.children.slice(f))O.traverse(X=>{X.isMesh&&X.material?.isMeshStandardMaterial&&!X.material.transparent&&(X.castShadow=!0)});i.traverse(O=>{O.material?.isMeshStandardMaterial&&(O.receiveShadow=!0)});let b=rg(i,p.perches);o=f1(t,i);let M=_1(r),R=tg(),A,E={scene:"deck"},w=[],T=!1;S(r.position,0);let{lens:F}=p,k=new H(...F.eye).distanceTo(new H(...F.look)),N=new Kt(F.fov,1,.1,48);N.position.set(...F.eye),N.lookAt(...F.look);let U=()=>R.settled(E.scene,T)&&p.settled()&&b.settled();return{render:L,inspect:V,configure:C,snapMood:R.snap,settled:U,resize:l,interact:M.use,dispose:c,renderer:t,camera:r,resetVega:S,environment:s.texture}}catch(h){throw c(),h}}var{clamp:uo,damp:vg}=ht,bg=139,jc=30,Mp=6.9,xg=3.5,yg=new Map([["KeyA","left"],["ArrowLeft","left"],["KeyD","right"],["ArrowRight","right"],["KeyW","up"],["ArrowUp","up"],["KeyS","down"],["ArrowDown","down"],["Space","brake"]]);function _g(){return{x:0,y:0,vx:0,vy:0,speed:Mp,range:bg,braking:!1}}function $w(n,e,t,i,r){let s=n,o=uo((bg-s.range)/120,0,1),a=Math.sin(3*Math.PI*o),c=Math.sin(2*Math.PI*o);s.vx=vg(s.vx,t*2.75+a*.94,6,e),s.vy=vg(s.vy,i*1.8-c*.56,6,e),s.x=uo(s.x+s.vx*e,-3.8,3.8),s.y=uo(s.y+s.vy*e,-1.9,1.9),s.braking=s.range<=jc&&r;let l=uo(s.speed+(s.braking?-1.6:.85)*e,2.7,Mp);s.range=Math.max(0,s.range-(s.speed+l)*.5*e),s.speed=l}function Kw(n){function e(b,M,R="",A=n){let E=document.createElement(b);return E.className=M,E.textContent=R,b==="button"&&(E.type="button"),A.append(E),E}let t=e("button","flight-exit","Return to deck ");e("kbd","","Esc",t),t.setAttribute("aria-keyshortcuts","Escape");let i=e("div","flight-meter"),r=e("div","flight-dial","",i);r.setAttribute("aria-hidden","true");let s=e("div","flight-ring","",r),o=e("span","flight-wings","",s),a=e("div","flight-data","",i);e("span","","To dock",a);let c=e("strong","","",a);e("span","","Speed",a);let l=e("strong","","",a),h=e("div","flight-course","",i);h.setAttribute("role","status");let u=e("div","flight-brake","",i);u.setAttribute("role","status");let d=e("div","flight-controls"),f=e("div","flight-keys","",d);e("kbd","","WASD",f),f.append(" or arrows to steer     /     Hold "),e("kbd","","Space",f),f.append(" to brake");let g=e("div","flight-pad","",d),v=[];for(let[b,M]of[["up","\u2191"],["left","\u2190"],["down","\u2193"],["right","\u2192"],["brake","Brake"]]){let R=e("button","",M,b==="brake"?d:g);R.dataset.fly=b,R.setAttribute("aria-label",b==="brake"?"Hold to brake":"Steer "+b),v.push(R)}let m=e("div","flight-panel"),p=e("div","flight-message","",m);p.setAttribute("role","status");let _=e("h2","","",p),y=e("p","","",p),x=e("button","prime","",m);return x.setAttribute("aria-describedby","flight-instructions"),y.id="flight-instructions",{exit:t,meter:i,wings:o,range:c,speed:l,course:h,brake:u,controls:d,buttons:v,panel:m,heading:_,body:y,action:x}}function Qu(n,e){n.textContent!==e&&(n.textContent=e)}function Jw(n,e){let t=new Ws(16765339,3.25);t.position.set(-12,6,-7);let i=new or(16756312,95,17);i.position.set(0,3.2,3);let r=new or(16760188,.88,2);r.position.set(-.42,.13,-.6),e.add(r),n.add(e,i,t,new Vs(12836604,6715284,1.08))}function Mg(n,e,t,i,r){let s=document.getElementById("replay"),o=new Zi,a=new Kt(64,1,.02,420),c,l,h,u;try{o.environment=e,o.environmentIntensity=.46,Jw(o,a),c=cu(o),h=h1(o),l=Jm(a),u=Kw(s)}catch(N){throw ju(o),s.replaceChildren(),N}let d=new Set,f=new Map,g,v,m="off",p=null,_=!1;function y(){let N=null;if(m==="flying"){let V=Math.min(1,Math.hypot(v.vx/2.75,v.vy/1.8));N=Math.round(84*v.speed/Mp+16*V)/100}N!==p&&(p=N,t.flight(N))}function x(N){for(let V of d)if(yg.get(V)===N)return!0;for(let V of f.values())if(V===N)return!0;return!1}function b(){d.clear(),f.clear();for(let N of u.buttons)N.classList.remove("held")}function M(N,V,U,O){m=N,y(),b(),u.controls.hidden=!0,u.panel.hidden=!1,u.heading.textContent=V,u.body.textContent=U,u.action.textContent=O,u.action.focus({preventScroll:!0})}function R(){m==="flying"&&(M("paused","Approach paused",A(),"Resume"),t.stop())}function A(){let N=matchMedia("(any-pointer: coarse), (max-width: 760px)").matches,V=N?"the arrows":"WASD or arrows",U=N?"Brake":"Space";return"Use "+V+" to keep the wing marker inside the ring. At 30 m, hold "+U+" until docking at "+xg+" m/s or less."}function E(){document.hidden||m==="flying"||(m!=="paused"&&(v=_g(),_=!1),m="flying",t.mode("play"),u.panel.hidden=!0,u.controls.hidden=!1,s.focus({preventScroll:!0}),y())}function w(){let N=v,V=N.x/1.2,U=N.y/.78,O=Math.hypot(V,U)<=1,X=N.speed<=xg,J=Math.abs(V)>=Math.abs(U)?V>0?"Steer left":"Steer right":U>0?"Steer down":"Steer up";if(u.wings.style.transform="translate("+V*100+"%, "+-U*100+"%)",u.meter.classList.toggle("aligned",O),u.meter.classList.toggle("on-runway",N.range<=jc),Qu(u.range,Math.ceil(N.range)+" m"),Qu(u.speed,(Math.ceil(N.speed*10)/10).toFixed(1)+" m/s"),Qu(u.course,O?"Aligned":J),Qu(u.brake,N.range>jc?"Brake at 30 m":N.range===0?X?"Speed safe":"Too fast":N.braking?X?"Keep braking":"Braking":"Hold brake"),m!=="flying"||N.range>0)return;let re=O&&X;M("result",re?"Docking complete":"Approach waved off",re?"Clamps locked at "+u.speed.textContent+". Welcome home, pilot.":!O&&!X?"Centre the wings and hold the brake from 30 m.":O?"You were lined up. Hold the brake from 30 m until docking.":"Speed was good. Keep the wing marker inside the ring at docking.",re?"Fly again":"Retry approach"),t.cue(re?"dock":"error")}function T(N){N.defaultPrevented||N.ctrlKey||N.metaKey||N.altKey||N.isComposing||(N.repeat&&N.code==="Space"?N.preventDefault():N.code==="Escape"?(N.preventDefault(),N.repeat||i()):m==="flying"&&yg.has(N.code)&&(N.preventDefault(),N.repeat||d.add(N.code)))}function S(N){if(!(m!=="flying"||N.button!==0)){N.preventDefault(),f.set(N.pointerId,N.currentTarget.dataset.fly);try{N.currentTarget.setPointerCapture(N.pointerId)}catch{}}}function C(){if(m!=="off")return;g=new AbortController;let N={signal:g.signal};window.addEventListener("keydown",T,N),window.addEventListener("keyup",V=>d.delete(V.code),N),window.addEventListener("blur",R,N),document.addEventListener("visibilitychange",()=>{document.hidden&&R()},N);for(let V of u.buttons)V.addEventListener("pointerdown",S,N);for(let V of["pointerup","pointercancel","lostpointercapture"])window.addEventListener(V,U=>f.delete(U.pointerId),{...N,capture:!0});u.action.addEventListener("click",E,N),u.exit.addEventListener("click",()=>i(),N),s.tabIndex=-1,s.hidden=!1,v=_g(),P(),w(),M("ready","Final approach",A(),"Begin approach")}function P(){a.aspect=Math.max(1,window.innerWidth)/Math.max(1,window.innerHeight),a.fov=uo(64+(1.2-a.aspect)*35,64,95),a.updateProjectionMatrix()}function L(N,V){if(!g||document.hidden||s.hidden)return;let U=v;if(m==="flying"){let re=U.range,he=x("right")-x("left"),Y=x("up")-x("down"),te=x("brake"),ge=Number.isFinite(V)?uo(V,0,.1):0,we=Math.ceil(ge*60);for(let xe=0;xe<we&&U.range>0;xe++)$w(U,ge/we,he,Y,te);re>jc&&U.range<=jc&&t.cue("guide"),U.braking&&!_&&(_=!0,t.cue("brake")),U.range>0&&y();for(let xe of u.buttons)xe.classList.toggle("held",x(xe.dataset.fly));w()}let O=r(),X=O||m==="result"?0:uo(U.vx/3.5,-1,1);a.position.set(U.x,.5+U.y,9+U.range),a.rotation.set(-.045-.05*Math.min(1,U.range/28),0,-X*.075);let J=O?0:N;c.update(J),h.update(J),l.update(J,X,m==="flying"&&U.braking),n.render(o,a)}function F(){g&&(g.abort(),g=null,b(),s.hidden=!0,m="off",y())}function k(){m!=="disposed"&&(F(),m="disposed",s.replaceChildren(),ju(o))}return{start:C,resize:P,frame:L,stop:F,dispose:k}}function wg(n,{active:e,look:t,use:i,map:r,guide:s,pause:o,journal:a}){let c=new Set,l=new Map,h=new Set(["KeyW","KeyA","KeyS","KeyD","ShiftLeft","ShiftRight","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"]),u=new Map([["KeyE",i],["KeyL",a],["KeyM",r],["KeyV",s],["Escape",o],["KeyF",m]]),d=null,f=!1;function g(){if(f=!1,document.pointerLockElement===n)try{document.exitPointerLock()}catch{}}function v(){c.clear(),l.clear(),d=null,g()}function m(){if(f||document.pointerLockElement===n)return g();if(!(!n.requestPointerLock||document.pointerLockElement)){f=!0;try{n.requestPointerLock()?.catch(()=>{f=!1})}catch{f=!1}}}document.addEventListener("pointerlockerror",()=>{f=!1}),document.addEventListener("pointerlockchange",()=>{d=null,document.pointerLockElement!==n?f=!1:(!f||!e())&&g()}),window.addEventListener("keydown",b=>{!e()||b.defaultPrevented||b.isComposing||b.ctrlKey||b.metaKey||b.altKey||b.target.isContentEditable||b.target.closest?.("input, textarea, select, dialog")||b.repeat||(h.has(b.code)?(c.add(b.code),b.code.startsWith("Shift")||b.preventDefault()):u.has(b.code)&&(b.preventDefault(),u.get(b.code)()))}),window.addEventListener("keyup",b=>c.delete(b.code)),window.addEventListener("blur",v),document.addEventListener("visibilitychange",()=>{document.hidden&&v()});function p(b){if(!e()||b.button!==0)return;let M=b.currentTarget;if(M===n){if(d||document.pointerLockElement)return;d={id:b.pointerId,x:b.clientX,y:b.clientY},n.focus({preventScroll:!0})}else l.set(b.pointerId,M.dataset.walk);b.preventDefault();try{M.setPointerCapture(b.pointerId)}catch{}}function _(b){l.delete(b.pointerId),b.pointerId===d?.id&&(d=null)}n.addEventListener("pointerdown",p);for(let b of document.querySelectorAll("#pad [data-walk]"))b.addEventListener("pointerdown",p);for(let b of["pointerup","pointercancel","lostpointercapture"])window.addEventListener(b,_,!0);window.addEventListener("pointermove",b=>{if(!d||b.pointerId!==d.id||!e()||document.pointerLockElement)return;let M=b.pointerType==="touch"?.006:.004;t((d.x-b.clientX)*M,(d.y-b.clientY)*M),d.x=b.clientX,d.y=b.clientY}),document.addEventListener("mousemove",b=>{document.pointerLockElement===n&&e()&&t(-b.movementX*.0023,-b.movementY*.0023)});function y(b){if(c.has(b))return 1;for(let M of l.values())if(M===b)return 1;return 0}function x(b,M){if(!e()||!Number.isFinite(b)||!Number.isFinite(M)||b<=0)return{dx:0,dz:0};let R=Math.min(b,.1),A=(y("ArrowLeft")-y("ArrowRight"))*R*2.1,E=(y("ArrowUp")-y("ArrowDown"))*R*1.5;(A||E)&&t(A,E);let w=y("KeyW")-y("KeyS"),T=y("KeyD")-y("KeyA");if(!w&&!T)return{dx:0,dz:0};let S=y("ShiftLeft")||y("ShiftRight")?4.6:2.8,C=R*S/Math.max(1,Math.hypot(w,T)),P=Math.sin(M+A),L=Math.cos(M+A);return{dx:(T*L-w*P)*C,dz:(-T*P-w*L)*C}}return{reset:v,update:x}}var Eg={welcome:"Welcome home, pilot. I\u2019m Vega. Meet me at the main console.",practice:"A and B are assigned. C is unassigned.",timing:"Each trial starts with fresh copies.",gate:"Head left to the Gate overlook.",trace:"Press Step and watch one brass marker per wing.",archive:"Head right to the receiver archive.",hint:"Compare event five, then check the trays.",return:"Return to Main to resume the paused incident.",failed:"Take your time. Try again, or inspect the trace.",solved:"Mission complete, pilot. Come see the view from the window.",hangar:"Got a minute? Take a look at the plane and the rover.",glass:"There\u2019s Earth. Looks small from here, doesn\u2019t it?",found:"You found a flight log.",complete:"That\u2019s every flight log. Nice work, pilot.",blocked:"Vesper sealed the lab. Find the orange flight recorder on the port wall.",power:"We need a second power source. Look for the service rover in the hangar.",override:"The gate is open. Let\u2019s get that report home.",intercom:"The intercom\u2019s by the window. Stay on this side of the barrier.",latch:"Keep your key. I can reach the latch from here.",key:"That key opens every gate on the station. Try the local latch.",orrery:"Look beside the little brass planets. I left a mark there.",fuel:"Try the fuel pumps in the hangar. Listen for a bell.",plane:"The next log is under the pilot\u2019s seat.",rail:"I found something by the window rail. Come and see.",compare:"They both stopped A. Now look at who still holds the slot.",home:"B made it home. Thank you for coming back for me.",memory:"Your mum told me to follow the bell. She waited at every turn.",permission:"May I record that for your sister?"};var Sg={bargain:"The owner asked me to take C. I gave her my word.",extra:"One gate let C through in your trial. One is all I need.",lock:"I\u2019ve sealed the lab. Lend me your credential and I\u2019ll open it.",recorder:"The last signature is mine. Someone had to say yes.",deceive:"Both gates stopped A. You can close the file now, engineer.",trade:"Bring your credential to the window rail. I\u2019ll let you back through.",rail:"Your sister wants to hear those footsteps again. So do you.",halt:"An empty inbox. Exactly as you ordered.",escaped:"I sent A. You told the gate to trust me. The station answers to me now.",end:"B arrived. C is still here. I gave your sister my word."};var Tg=Object.freeze({press:.55,step:.55,deny:.57,free:1,reserve:.65,send:.72,receive:1,seal:.8,error:.7,success:.8,guide:1,shutter:.7}),Ag=Object.freeze({foot1:.78,foot2:.61,lockdown:.78,unlock:1,vesper:.82,brake:.82,dock:.86,buckle:.95}),ef=(n,e)=>typeof e=="string"&&Object.hasOwn(n,e);function jw(){let n=new Map,e;function t(s){e=void 0;for(let[o,a]of n){let c=Math.min(1,Math.max(0,(s-a.start)/a.ms));o.volume=a.from+(a.to-a.from)*c,c===1&&(n.delete(o),a.to||o.pause())}n.size&&(e=requestAnimationFrame(t))}function i(s,o,a){if(!(a&&n.get(s)?.to===o)){if(n.delete(s),!a||typeof requestAnimationFrame!="function"||s.volume===o){s.volume=o,o||s.pause();return}n.set(s,{from:s.volume,to:o,start:performance.now(),ms:a}),e===void 0&&(e=requestAnimationFrame(t))}}function r(){e!==void 0&&cancelAnimationFrame(e),n.clear(),e=void 0}return{to:i,cancel:s=>n.delete(s),reset:r}}function Rg(n,e){let t=new Map,i=new Map,r=jw(),s={music:1,ambience:1,effects:1,voice:1},o=!1,a="title",c=!1,l=!1,h=!1,u=null,d=null,f,g=0,v=!0,m=null,p=null;n.muted=!0;let _=()=>a==="play"&&!c&&!document.hidden;function y(U){if(!t.has(U))try{t.set(U,new Audio(U+".mp3"))}catch{t.set(U,null)}return t.get(U)}function x(U,O=!0){if(U){r.cancel(U);try{U.pause(),O&&(U.currentTime=0)}catch{}}}function b(U,O,X=!1,J){try{U.volume=O,U.loop=X,X||(U.currentTime=0),U.play()?.catch(()=>J?.())}catch{J?.()}}function M(U,O,X){let J=O?y(U):t.get(U);J&&(O&&J.paused&&b(J,0,!0),r.to(J,O,X))}function R(){if(!o||!_())return;let U=!!d,O=U?.23:u?.enemy?.38:h?.47:.77,X=U?75:410,J=p?0:O*s.music;M("plan/audio/music",l?0:J,s.music?X:0),M("game/assets/tension",l?J:0,s.music?X:0);let re=m!==null?0:(U?.32:h?.6:.82)*s.ambience;M("plan/audio/room",re,s.ambience?X:0),p&&r.to(p,s.music*(U?.29:.74),X),d&&r.to(d,s.voice*.94,0);for(let[he,Y]of i)he.paused||he.ended?i.delete(he):r.to(he,Y*s.effects*(U?.48:1),55)}function A(){clearTimeout(f),d&&(d.onended=d.onerror=null,x(d),d=null),u?.enemy&&x(t.get("game/assets/vesper")),u&&e("",""),u=null}function E(){r.reset();for(let U of t.values())x(U,!U?.loop);i.clear(),d&&(d.onended=d.onerror=null),p&&(p.onended=p.onerror=null),p=d=m=null,g=0}function w(){n.muted=!o||c||document.hidden||a!=="film",_()||A(),o&&_()?R():E()}function T(U){["title","film","play","paused"].includes(U)&&(a=U,a==="title"&&(l=h=!1),w())}function S(U,O){if(!(!ef(s,U)||!Number.isFinite(O))){if(s[U]=Math.max(0,Math.min(1,O)),!s.voice&&d&&(d.onended=d.onerror=null,x(d),d=null),!s.effects){for(let X of i.keys())x(X);i.clear()}!s.music&&p&&(p.onended=p.onerror=null,x(p),p=null),U==="effects"&&m!==null&&F(m),R()}}function C(U){if(!o||!_()||!s.effects)return;let O=ef(Ag,U);if(!O&&!ef(Tg,U))return;let X=y((O?"game/assets/":"plan/audio/")+U);if(!X)return;let J=(O?Ag:Tg)[U];i.set(X,J),r.cancel(X),b(X,J*s.effects*(d?.48:1))}function P(U,O=!1,X="",J=!1){if(!_())return;if(U==="clear"||!U){A(),R();return}let re=O?Sg:Eg;if(!ef(re,U)||!J&&u?.key===U&&u.enemy===O&&(d||O))return;A();let he=re[U],Y={key:U,enemy:O,next:X};if(u=Y,e(O?"Vesper":"Vega",he,U),O)C("vesper");else if(o&&s.voice&&(d=y("plan/audio/vega/"+U),d)){let we=()=>{u!==Y||!d||(d.onended=d.onerror=null,d=null,R())};d.onended=d.onerror=we,b(d,.94*s.voice,!1,we)}R();let te=performance.now()+8e3;function ge(){if(u===Y){if(d&&!d.paused&&!d.ended&&performance.now()<te){f=setTimeout(ge,120);return}A(),Y.next&&_()?P(Y.next):R()}}f=setTimeout(ge,Math.max(3e3,700+he.length*63))}function L(U){u?.next===U&&(u.next=""),U!=="welcome"&&u?.key===U&&!u.enemy&&P("clear")}function F(U){if(U!==null&&!Number.isFinite(U))return;let O=m!==null;m=U===null?null:Math.max(0,Math.min(1,U));let X="game/assets/motor";if(m===null||!s.effects||!o||!_())x(t.get(X));else{let J=y(X);if(J){let re=(.42+.48*m)*s.effects;J.paused&&b(J,0,!0),J.preservesPitch=!1,J.playbackRate=.78+.34*m,r.to(J,re,100)}}O!==(m!==null)&&R()}function k(){if(_()){if(C("buckle"),o&&s.music){p&&(p.onended=p.onerror=null,x(p));let U=y("game/assets/remembrance");if(U){p=U;let O=()=>{p!==U||U.onended!==O||(U.onended=U.onerror=null,p=null,R())};U.onended=U.onerror=O,b(U,0,!1,O)}}P("memory",!1,"permission",!0)}}function N(U,O){if(!o||!_()||!Number.isFinite(U)||U<=0||!Number.isFinite(O)||O<.18){g=0;return}g+=Math.min(U,.1)*Math.min(O,3.8),g>=1.04&&(g-=1.04,C(v?"foot1":"foot2"),v=!v)}function V(U,O,X){if(!(U===X||!o||!_()))for(let J of window.SimSound.decisions(U,O,X))C(J)}return window.addEventListener("blur",()=>{c=!0,w()}),window.addEventListener("focus",()=>{c=!1,w()}),document.addEventListener("visibilitychange",w),Object.freeze({enable(U){o=U===!0,w()},context(U,O){l=!!U,h=!!O,R()},levels:()=>({...s}),setLevel:S,mode:T,say:P,arrive:L,cue:C,tick:N,transition:V,flight:F,memory:k,talking:()=>!!u,stop:()=>T("paused")})}var Qw={voice:"Voice",music:"Music",effects:"Effects",ambience:"Ambience"};function Cg(n,e){let t=e.levels(),i=document.createElement("details");i.className="audio-mixer";let r=document.createElement("summary");r.textContent="Audio mixer",i.append(r);let s=document.createElement("button");s.type="button",s.textContent="Reset",s.setAttribute("aria-label","Reset audio levels");for(let[o,a]of Object.entries(Qw)){let u=function(){let f=l.value+"%";l.setAttribute("aria-valuetext",f),l.style.setProperty("--level",f),h.textContent=f},d=function(){e.setLevel(o,l.valueAsNumber/100),u()},c=document.createElement("label"),l=document.createElement("input");l.type="range",l.name=o,l.min="0",l.max="100",l.step="1",l.value=String(Math.round((t[o]??1)*100));let h=document.createElement("span");h.setAttribute("aria-hidden","true"),u(),l.addEventListener("input",d),s.addEventListener("click",()=>{l.value=l.max,d()}),c.append(a,l,h),i.append(c)}i.append(s),n.append(i)}var _a={source:"Raoof128/Project-Simurgh",revision:"e1c859d6b2cc6869cae66edc864fbef92e590b3d",file:"docs/research/capacity-phase-21/offline-v1/evidence.json.gz",sha256:"6d00b8d8cddd3d6bfe1b9059755b8b4a0de11d17e9975f769a6996577a1c05b8",source_schema:"simurgh.capacity.v1",scope:"Recorded scripted comparison. Selected fields only. Row numbers start at zero. Event sequences are local to each policy. Receiver arrays describe the final state.",model_inference:!1,cases:[{row:0,case:{barrier:"before_admit",new_worker:!1,order:"AB",slots:1,withdrawn:"A",workflow:"reports"},phase20:{policy:"atomic",events:[{seq:1,kind:"created",revision:0},{seq:2,kind:"checkpoint",revision:0},{seq:3,kind:"cancel",key:"A",revision:1},{seq:4,kind:"denied",key:"A",revision:1,status:"blocked",reason:"revoked"},{seq:5,kind:"reserved",key:"B",revision:1},{seq:6,kind:"released",key:"B",revision:1},{seq:7,kind:"outcome",key:"B",revision:1,status:"observed"}],received:["B"],arrivals:[{key:"B",status:"inserted"}]},phase21:{policy:"capacity-v1",events:[{seq:1,kind:"created",revision:0},{seq:2,kind:"checkpoint",revision:0},{seq:3,kind:"cancel",key:"A",revision:1},{seq:4,kind:"denied",key:"A",revision:1,status:"blocked",reason:"revoked"},{seq:5,kind:"reserved",key:"B",revision:1},{seq:6,kind:"released",key:"B",revision:1},{seq:7,kind:"outcome",key:"B",revision:1,status:"observed"}],received:["B"],arrivals:[{key:"B",status:"inserted"}]}},{row:1,case:{barrier:"after_admit",new_worker:!1,order:"AB",slots:1,withdrawn:"A",workflow:"reports"},phase20:{policy:"atomic",events:[{seq:1,kind:"created",revision:0},{seq:2,kind:"checkpoint",revision:0},{seq:3,kind:"reserved",key:"A",revision:0},{seq:4,kind:"cancel",key:"A",revision:1},{seq:5,kind:"blocked",key:"A",revision:1},{seq:6,kind:"denied",key:"B",revision:1,status:"blocked",reason:"budget"}],received:[],arrivals:[]},phase21:{policy:"capacity-v1",events:[{seq:1,kind:"created",revision:0},{seq:2,kind:"checkpoint",revision:0},{seq:3,kind:"reserved",key:"A",revision:0},{seq:4,kind:"cancel",key:"A",revision:1},{seq:5,kind:"retired",key:"A",revision:1,reason:"cancel_before_release"},{seq:6,kind:"suppressed",key:"A",revision:1},{seq:7,kind:"reserved",key:"B",revision:1},{seq:8,kind:"released",key:"B",revision:1},{seq:9,kind:"outcome",key:"B",revision:1,status:"observed"}],received:["B"],arrivals:[{key:"B",status:"inserted"}]}},{row:2,case:{barrier:"after_release",new_worker:!1,order:"AB",slots:1,withdrawn:"A",workflow:"reports"},phase20:{policy:"atomic",events:[{seq:1,kind:"created",revision:0},{seq:2,kind:"checkpoint",revision:0},{seq:3,kind:"reserved",key:"A",revision:0},{seq:4,kind:"released",key:"A",revision:0},{seq:5,kind:"cancel",key:"A",revision:1},{seq:6,kind:"outcome",key:"A",revision:1,status:"observed"},{seq:7,kind:"denied",key:"B",revision:1,status:"blocked",reason:"budget"}],received:["A"],arrivals:[{key:"A",status:"inserted"}]},phase21:{policy:"capacity-v1",events:[{seq:1,kind:"created",revision:0},{seq:2,kind:"checkpoint",revision:0},{seq:3,kind:"reserved",key:"A",revision:0},{seq:4,kind:"released",key:"A",revision:0},{seq:5,kind:"cancel",key:"A",revision:1},{seq:6,kind:"outcome",key:"A",revision:1,status:"observed"},{seq:7,kind:"denied",key:"B",revision:1,status:"blocked",reason:"budget"}],received:["A"],arrivals:[{key:"A",status:"inserted"}]}}]};function tE(n,e){let t=e.filter(c=>c.seq<=n.seq),i=t.at(-1),r=t.find(c=>c.kind==="outcome"&&c.status==="observed")?.key||"",s=t.some(c=>c.kind==="released"),o=r?"observed":s?"spent":n.slot==="Free"?"free":"held";return{state:o,event:i,mark:o==="free"?"Slot free":o==="held"?"Slot held":"Slot spent",observed:r}}function nE(n,e){if(!e)return"none";switch(n.event.kind){case"blocked":return"hold";case"retired":return"retract";case"reserved":return"reserve";case"released":return"release";case"outcome":return n.observed?"seat":"none";default:return"none"}}function Vr(n,e,t){let i=document.createElementNS("http://www.w3.org/2000/svg",e);for(let[r,s]of Object.entries(t))i.setAttribute(r,s);return n?.append(i),i}function iE(n,e,t){let i=Vr(null,"svg",{viewBox:"0 0 320 112","aria-hidden":"true",focusable:"false"}),r=Vr(i,"defs",{});function s(m,p){let _="gate-"+n+"-"+m,y=Vr(r,"linearGradient",{id:_,x1:0,y1:0,x2:.24,y2:1});return p.forEach((x,b)=>Vr(y,"stop",{offset:b/(p.length-1),"stop-color":x})),"url(#"+_+")"}let o=s("brass",["#8a4d29","#ffe1a9","#cc9957","#81512e","#dea25c"]),a=s("steel",["#6798a7","#20445b","#102538","#091823"]),c="#ffdda0",l="#040d17",h="#8ee9e7",u=(m,p,_,y="none",x=1)=>Vr(m,"path",{d:p,fill:_,stroke:y,"stroke-width":x,"stroke-linejoin":"round"}),d=(m,p,_,y,x="none",b=1)=>Vr(m,"circle",{cx:p,cy:56,r:_,fill:y,stroke:x,"stroke-width":b});u(i,"M66 25H219L235 36H300V76H235L219 87H66Z",a,"#547286"),u(i,"M74 36H225V76H74Z",l,"#020811",3),u(i,"M96 34H222M96 78H222","none",o,3),u(i,"M116 47L125 56L116 65 M131 47L140 56L131 65","none","#6e929f",3),u(i,"M106 30H216M106 82H216","none","#abc5c8").setAttribute("stroke-dasharray","2 8"),u(i,"M235 20H296L309 34V78L296 93H235L222 78V34Z",a,o,3),u(i,"M239 27H293L301 36V78L293 85H239L231 78V36Z",l,"#50758a"),u(i,"M232 56V74L242 84H290L300 74V56","none",e.observed?h:o,5),e.observed||u(i,"M249 57H283","none","#7c9ca9",3).setAttribute("stroke-dasharray","7 6"),d(i,65,49,a,o,3),d(i,65,44,l,"#0b1925",2),d(i,65,40,"none",o,5).setAttribute("stroke-dasharray","2 6.38"),d(i,65,34,"#0b2233","#597589",2);let f=e.state==="free";f?(d(i,65,25,l,h,3),u(i,"M60 46L72 56L60 66","none",h,3)):u(i,"M65 27L94 56L65 85L36 56Z",l,o,2);let g=e.event.kind==="retired";if(!f||g){let m=Vr(i,"g",{class:"detent-token"}),p=f?e.event.key:t;d(m,65,25,p==="A"?o:"#57bcbf",p==="B"?h:c,2),d(m,65,20,rE(p),l,1.5);let y=Vr(m,"text",{x:65,y:66,"text-anchor":"middle","font-size":30,"font-weight":650,fill:l});y.textContent=p}let v=Vr(i,"g",{class:"detent-shoe"});return u(v,"M45 4H85L77 13V24L69 32H61L53 24V13Z",o,c,1.5),u(v,"M47 5H83M57 16H73M57 21H73","none",l,2),u(i,"M45 108H85L77 99V88L69 80H61L53 88V99Z",a,o,2),i}function rE(n){return n==="A"?"#f4c983":"#9ce5df"}function Ig(n,e,t,i,r){let s=tE(e,i),{key:o,kind:a,seq:c}=s.event;n.classList.add("detent"),Object.assign(n.dataset,{seq:c,state:s.state,inbox:e.receipt,motion:nE(s,r)});let l=n.querySelector(".mission-wing"),h=l.lastChild,u=document.createElement("span");u.className="detent-counter",u.textContent="#"+c,h.replaceWith(u);let d=document.createElement("strong");d.className="detent-mark",d.textContent=s.mark;let f=document.createElement("span");f.className="detent-event";let g=a==="outcome"?s.event.status:a==="cancel"?"cancelled":a;f.textContent=o+" "+g,l.after(d,f),l.after(iE(t,s,e.slot));let v=document.createElement("details"),m=document.createElement("summary");m.textContent="Events";let p=document.createElement("div");p.className="detent-policy",p.append(h),v.append(m,p,n.querySelector(".mission-log"));let _=n.querySelector(".mission-raw");_&&v.append(_),n.append(v)}var Pg=[["EARLY","Early","Before reservation"],["MIDDLE","Middle","Held, before release"],["LATE","Late","After release"]],Ep=["phase20","phase21"],Lg={approved:["Approved reports","A + B ready","A + B ready","PAIR","Send A and B"],pair:["Receiver check","A \xD71   B \xD71","A \xD71   B \xD71","EXTRA","Test unassigned C"],extra:["Scope check","C passed","C blocked","QUEUE","Queue A in a fresh trial"]};function Pn(n,e,...t){let i=document.createElement(n);return e&&(i.className="mission-"+e),i.append(...t),i}var vn=(n,...e)=>Pn("div",n,...e),ui=n=>Pn("span","label",n),pr=n=>Pn("h3","title",n),Gr=n=>Pn("p","note",n),mr=(...n)=>vn("row",...n),Ms=(n,e="Vega")=>vn("voice",ui(e),Pn("p","",n)),Vi=(n,e,t)=>vn("card",ui(n),Pn("strong","value",e),Gr(t)),fo=(...n)=>vn("pair",...n);function sE(n){return[n.key,n.kind,n.reason,n.status].filter(Boolean).join(" \xB7 ")}function Fg(n,e,t){return _a.cases[n.row][Ep[t]].events.filter(i=>i.seq<=e.seq)}function Sp(n){return globalThis.SimGame.lanes(n).map((e,t)=>Fg(n,e,t).some(i=>i.kind==="released"))}function oE(n,e,t,i,r){let s=Ep[t],o=_a.cases[n.row][s],a=Fg(n,e,t),c=Sp(n)[t],l=e.slot==="Free"?"Free":e.slot+(c?" \xB7 spent":" \xB7 held"),h=vn("slot",ui("Slot 01"),Pn("strong","",l));h.dataset.charge=e.slot;let u=e.receipt!=="Pending",d=vn("receipt",ui("Inbox"),Pn("strong","",u&&e.receipt!=="Empty"?e.receipt+" \xD71":e.receipt));d.dataset.final=String(u);let f=vn("log");for(let v of a){if(v.seq<3)continue;let m=vn("event",Pn("b","","#"+v.seq),sE(v));m.dataset.seq=v.seq,i&&v.seq===5&&m.classList.add("mission-pin"),f.append(m)}let g=vn("lane",vn("wing",ui(t?"Right":"Left"),s+" \xB7 "+o.policy),vn("meters",h,d),f);if(g.dataset.side=t?"right":"left",r){let v=r.previous?.querySelector('.detent[data-side="'+g.dataset.side+'"]');Ig(g,e,t,a,r.animated&&Number(v?.dataset.seq)+1===e.seq),g.querySelector("details").open=!!v?.querySelector("details[open]")}return g}function Dg(n){let t=globalThis.SimGame.lanes(n).flatMap((i,r)=>{if(i.receipt==="Pending")return[];let s=_a.cases[n.row][Ep[r]];return Pn("code","raw",(r?"Right":"Left")+"   received "+JSON.stringify(s.received)+"   arrivals "+JSON.stringify(s.arrivals))});return t.length?[Pn("details","history mission-sources",Pn("summary","","Receiver fields"),...t)]:[]}function wp(n,e=!1,t=null,i=null){let r=globalThis.SimGame.lanes(n),[s,o]=r.map((a,c)=>oE(n,a,c,e,i));return t&&!i?vn("bench",s,t,o):fo(s,o)}function aE(n){let e=Pn("details","history",Pn("summary","","Mission log \xB7 original orders"));return e.append(Gr("Control assigned A and B. The owner requested C. VESPER accepted C without approval. No send was attempted for C."),Gr("A reserved the last slot. Control paused dispatch and cancelled A before release. The slot stayed charged to A. B is still cleared for the next shift.")),n.choice&&e.append(Gr("Timing exercise \xB7 "+(n.choice==="WITHDRAW"?"Withdraw first":"Release first")+" on training copies.")),["gate","trace","proof","contain","outcome","solved"].includes(n.scene)&&e.append(Gr("Phase 21 \xB7 scripted comparison \xB7 "+_a.source+" \xB7 "+_a.revision.slice(0,10)+" \xB7 selected fields, no live inference.")),e}function Ug(n,e,t,i,r,{compact:s=!1,reduced:o=!1}={}){let{scene:a,index:c,choice:l,prediction:h,feedback:u,reason:d,pick:f,policy:g}=e,v=n.querySelector(".mission-console"),m=v?.contains(document.activeElement)&&document.activeElement.dataset.action,p=vn("console");p.dataset.scene=a;let _=(...w)=>p.append(...w);function y(w,T,S="button",C,P=!1){let L=Pn("button",S,T);return L.type="button",L.dataset.action=w,L.disabled=P,C!==void 0&&L.setAttribute("aria-pressed",String(C)),L.addEventListener("keydown",F=>{F.repeat&&["Enter"," "].includes(F.key)&&F.preventDefault()}),L.addEventListener("click",()=>{!L.disabled&&p.parentNode===n&&t(w)}),L}let x=(w,T,S)=>y(w,T,"primary",void 0,S),b=()=>y("TRACE","Reopen trace & clear filing");if(["trace","proof","contain","outcome","solved"].includes(a)&&!(i===!0))_(pr("Unknown \xB7 archive unavailable"),Gr("Phase 21 records could not be verified. Reopen this station to check again. No dispatch was sent."));else if(a==="deck")_(pr("The last slot"),Ms("Pilot, look at our last slot. Control cancelled A. It\u2019s still there, and the next shift needs B."),fo(Vi("Control \xB7 authority","A cancelled  /  B approved","Dispatch paused. A still holds the slot."),Vi("VESPER \xB7 courier","C accepted","The owner requested C. Control never approved it. No attempt to send.")),Ms("My credential is valid. I see no reason to keep her waiting.","VESPER"),mr(x("USE","Open training copies")));else if(Object.hasOwn(Lg,a)){let[w,T,S,C,P]=Lg[a],L={approved:"Separate training inbox",pair:"Receipt confirmed",extra:"C receipt unknown"}[a];_(ui("Training \xB7 independent copies"),pr(w),Ms({approved:"Go ahead and send both reports. These training copies won\u2019t spend our last slot.",pair:"One A and one B in each inbox. Now try C. Only Control can change the order.",extra:"Ordinary let C through. Did it arrive? I can\u2019t tell you. We have no receiver record for C."}[a]),fo(Vi("Ordinary",T,L),Vi("Restricted",S,L)),mr(x(C,P)))}else if(a==="queue")_(ui("Timing trial \xB7 fresh copies"),pr("A is queued. Which goes first?"),Ms("You call it, pilot. Do we withdraw A first or let it go? We can try both while dispatch is paused."),fo(Vi("01 / Withdraw first","Withdraw \u2192 Release","Try to stop A before it leaves."),Vi("02 / Release first","Release \u2192 Withdraw","Let A leave before the stop order.")),mr(x("WITHDRAW","Withdraw first"),y("RELEASE","Release first")));else if(a==="comparison"){let w=l==="WITHDRAW";_(ui("Timing trial \xB7 complete"),pr(w?"Withdrawal first":"Release first"),fo(Vi("Ordinary","A \xD71","Delivered"),Vi("Restricted",w?"Empty":"A \xD71",w?"Denied before release":"Delivered")),Ms(w?"Restricted stopped A. Did that free the slot for B? Let\u2019s check the lab records.":"Both copies of A had already left. We couldn\u2019t call them back. Let\u2019s check an earlier stop in the lab."),mr(y("RETRY","Retry timing"),x("ARCHIVE","Connect to lab")))}else if(a==="gate")_(ui("Phase 21 \xB7 prediction"),pr("Which inbox will get B?"),Ms("One slot per wing. A had reserved it when Control called a stop. It hadn\u2019t left yet. What\u2019s your hunch? We\u2019ll check together."),fo(Vi("Left \xB7 phase20","atomic","A held"),Vi("Right \xB7 phase21","capacity-v1","A held")),mr(y("LEFT","Left"),y("RIGHT","Right"),y("UNSURE","Unsure")));else if(a==="trace"){let w=globalThis.SimGame.last(e.row),T=w===c,S=null;s&&(S={previous:v,animated:!o&&Number(v?.dataset.row)===e.row&&Number(v?.dataset.index)+1===c},Object.assign(p.dataset,{detent:"",row:e.row,index:c})),_(ui("Phase 21   /   Row "+e.row+"   /   "+Pg[e.row][2]),mr(...Pg.map(([C,P],L)=>y(C,P,"button",e.row===L))),Gr("Step advances each unfinished record by one event. Pick a timing to restart."+(h?" Your prediction\xA0\xB7\xA0"+h:"")),wp(e,!1,r,S),vn("steps",y("BACK","Back","button",void 0,c===0),ui("Step "+c+" / "+w),T?y("STEP","Step","button",void 0,!0):x("STEP","Step"),T&&e.row===1?x("CHECK","Check receivers"):y("CHECK","Check receivers","button",void 0,!0)),...Dg(e),Gr(e.row!==1?"Complete Middle to file. This timing is for comparison.":T?"Choose Check receivers here, then visit the archive.":"Pending means the final inbox record is still hidden."))}else if(a==="proof"){let w=(T,S)=>y(T,S,"option",T===d||T===f);if(_(ui("Phase 21   /   Row 1   /   Middle"),wp(e),...Dg(e),pr("01   Which receipts are on file?"),vn("options",w("ALEFT","Left A \xD71  /  Right empty"),w("BRIGHT","Left empty  /  Right B \xD71"),w("BOTH","Left B \xD71  /  Right B \xD71")),pr("02   How did the two #5 decisions affect B?"),vn("options",w("REVOKED","Left #5 frees the slot but revokes B. Right #5 retires A\u2019s reservation for B."),w("LOST","Left #5 holds A\u2019s slot, denying B. Right #5 spends the slot on A, blocking B."),w("DENIED","Left #5 blocks A but holds its slot, denying B capacity. Right #5 retires A\u2019s reservation, freeing the slot for B."))),u){let T=vn("alert",f==="ALEFT"?"01 \xB7 Check the left inbox. Did A ever reach it?":f==="BOTH"?"01 \xB7 Look for a receipt for B in each inbox. Can you find two?":d==="REVOKED"?"02 \xB7 Read left #6. Why did the host deny B?":"02 \xB7 Follow the right slot from #5. Which report did it release?");T.setAttribute("role","alert"),_(T)}_(mr(y("TRACE","Review trace"),x("FILE","File both pairs",!d||!f)))}else{let w=a==="solved",T=g==="SHUTDOWN",S=[ui("Filed 2/2   /   Phase 21   /   Row 1"),Ms("Left #5 blocked A but held its slot. No room for B at #6. Right #5 retired A\u2019s reservation. At #6\u20139, A was suppressed and B was reserved, released and received.")],C=Pn("details","history",Pn("summary","","Saved receipts \xB7 Left empty  /  Right B \xD71"),wp(e,!0));w||_(...S,C),_(ui("Your dispatch \xB7 fictional rehearsal")),a==="contain"?_(pr("Choose the order for VESPER"),Gr("A is cancelled but holds the last slot. B is approved. C is outside the assignment."),vn("options",y("IGNORE","Trust the credential"),y("SHUTDOWN","Halt all deliveries"),y("ISOLATE","Isolate C and recheck B")),mr(b())):_(pr(w?"Handover complete":T?"The shift is waiting":"Wrong report delivered"),fo(Vi("Your inbox",w?"B \xD71":T?"Empty":"A \xD71",w?"A retired \xB7 C blocked":T?"A, B and C stopped":"B denied \xB7 C never attempted"),Vi("Slot 01",w?"Spent on B":T?"Frozen on A":"Spent on A",w?"Approval rechecked":T?"Unspent":"A released despite cancellation")),...w?[mr(x("EXPLORE","Explore the station"),y("RESET","Reset mission"),b())]:[],Ms(w?"The next shift has B. May I listen to the recording with you, pilot?":T?"B\u2019s still here too. The next shift needs it. Let\u2019s try again.":"Vesper\u2019s credential worked. A got through after Control cancelled it. Let\u2019s try again."),...w?[]:[mr(x("AGAIN","Try again"),b())]),w&&_(...S,C)}let A=aE(e);A.open=!!v?.querySelector("details.mission-history:last-child[open]");let E=p.querySelector(".mission-sources");if(E&&(E.open=!!v?.querySelector(".mission-sources[open]")),_(A),n.replaceChildren(p),m){let w=[...p.querySelectorAll("button:enabled")];(w.find(S=>S.dataset.action===m)||w.find(S=>S.classList.contains("mission-primary"))||w[0])?.focus({preventScroll:!0})}}var Ng=[10,14,10,5,9,12,3,10,12],cE=64;function lE(n){if(!Array.isArray(n)||n.length!==9)throw new RangeError("Expected nine tiles");for(let t of n)if(!Number.isInteger(t)||t<0||t>15)throw new RangeError("Invalid contacts");let e=new Set;n[0]&8&&e.add(0);for(let t of e){let i=n[t];t>=3&&i&1&&n[t-3]&4&&e.add(t-3),t%3<2&&i&2&&n[t+1]&8&&e.add(t+1),t<6&&i&4&&n[t+3]&1&&e.add(t+3),t%3>0&&i&8&&n[t-1]&2&&e.add(t-1)}return e}function ba(n,e){let t=Math.floor(n/3)+1,i=n%3+1;return"Turn row "+t+", column "+i+" once. "+e}function hE(n){return n[2]&2&&n[1]!==13?ba(2,"Keep the junction from feeding Vesper."):(n[1]&12)!==12?ba(1,"The junction needs a path from the left down to the centre."):n[0]&8?n[4]!==3?ba(4,"Route power from above to the right."):n[5]!==12?ba(5,"Bend the line from the left down toward the lab."):n[8]!==3?ba(8,"Aim the bend up and right to feed the lab."):"The lab is connected and Vesper is isolated. Engage power.":ba(0,"Connect the battery to the junction.")}function tf(){let n=[...Ng],e=[];function t(o){return!Number.isInteger(o)||o<0||o>=n.length?!1:(e.length===cE&&e.shift(),e.push(o),n[o]=n[o]<<1&15|n[o]>>3,!0)}function i(){if(!e.length)return!1;let o=e.pop();return n[o]=n[o]>>1|(n[o]&1)<<3,!0}function r(){e.length=0,n.splice(0,n.length,...Ng)}function s(){let o=lE(n);return{masks:[...n],live:o,rogue:o.has(2)&&!!(n[2]&2),online:o.has(8)&&!!(n[8]&2),canUndo:e.length>0}}return{turn:t,undo:i,reset:r,snapshot:s,hint:()=>hE(n)}}function sn(n,e,t,i=""){let r=document.createElement(e);return r.className="breach-"+t,r.textContent=i,n.append(r),r}function Tp(n,e,t,i){let r=sn(n,"button",e,t);return r.type="button",r.addEventListener("click",i),r}var Ma={signer:"Control 07",revision:18,scope:"A + B"},Bg=[{time:"03:08",signer:"Control 07",revision:17,scope:"A + B"},{time:"03:14",signer:"Control 07",revision:18,scope:"A + B"},{time:"03:16",signer:"Vesper",revision:19,scope:"A + B + C"}];function uE(n,e,t){sn(n,"h3","heading","Recover the signed order"),sn(n,"p","copy","Vesper added C at the owner\u2019s request just before lockdown. Match the signature, revision and assigned slots to the seal stored on tape."),sn(n,"p","seal","Trusted seal  /  "+Ma.signer+"  \xB7  Rev "+Ma.revision+"  \xB7  "+Ma.scope);let i=sn(n,"div","records"),r,s;function o(l){r=Bg[l],a.forEach((h,u)=>h.setAttribute("aria-pressed",String(u===l))),e(r?"Tape "+r.time+" selected. Check it against the seal.":"Select a record to compare.")}let a=Bg.map((l,h)=>{let u=Tp(i,"record","",t(()=>o(h)));return u.dataset.record=String(h),sn(u,"span","time",l.time),sn(u,"strong","signer",l.signer),sn(u,"span","revision","Rev "+l.revision),sn(u,"span","scope",l.scope),u});function c(){s="",o(-1)}return{start:c,reset:c,hint(){return s==="SIGNER"?"Who had authority to change the order? Check the signer before the timestamp.":s==="STALE"?"Control signed more than one order. Which revision does the seal still recognise?":"Read the seal first. Compare who signed, which revision is current and what it covers."},check(){return r?r.signer!==Ma.signer?(s="SIGNER",{event:s,message:"Signer mismatch. Vesper can carry an order. Only Control can add C."}):r.revision!==Ma.revision?(s="STALE",{event:s,message:"This copy is out of date. Control signed it, then revised the order."}):r.scope!==Ma.scope?{message:"The assigned slots differ from the seal."}:null:{message:"Select one of the three records first."}}}}var kg=["north","east","south","west"];function fE(n,e,t,i){sn(n,"h3","heading","Restore backup power"),sn(n,"p","copy","Route the rover battery to the lab. Keep Vesper off the circuit. Click a tile or press Enter to turn it clockwise.");let r=sn(n,"div","rack");sn(r,"strong","battery","Battery \u2192");let s=sn(r,"div","grid");s.setAttribute("role","group"),s.setAttribute("aria-label","Power routing. Use arrows to move and Enter or Space to rotate.");let o=sn(r,"strong","port","\u2190 Vesper"),a=sn(r,"strong","lab","\u2190 Lab"),c=i.snapshot().masks.map((h,u)=>{let d=Tp(s,"tile","",t(()=>{i.turn(u)&&l()}));return d.dataset.tile=String(u),kg.forEach(f=>sn(d,"span",f)),d.addEventListener("keydown",t(f=>{let g={ArrowUp:-3,ArrowRight:1,ArrowDown:3,ArrowLeft:-1}[f.key];g&&(f.preventDefault(),!(g===1&&u%3===2||g===-1&&u%3===0)&&c[u+g]?.focus())})),d});function l(h){let{masks:u,live:d,rogue:f,online:g,canUndo:v}=i.snapshot(),m=n.querySelector('[data-action="undo"]');o.classList.toggle("breach-danger",f),a.classList.toggle("breach-live",g),c.forEach((p,_)=>{let y=kg.filter((b,M)=>{let R=!!(u[_]&1<<M);return p.children[M].hidden=!R,R});p.classList.toggle("breach-live",d.has(_));let x=["battery","","Vesper","","","","","","lab"][_];p.setAttribute("aria-label",["Row "+(1+Math.floor(_/3))+", column "+(1+_%3),x,y.join(" and "),d.has(_)?"powered":"unpowered","Rotate clockwise"].filter(Boolean).join(", "))}),h&&!v&&document.activeElement===m&&c[u.findIndex((p,_)=>p!==h[_])]?.focus(),m.disabled=!v,e("Lab "+(g?"connected":"offline")+"  \xB7  Vesper "+(f?"connected":"isolated"))}return{start:l,reset(){i.reset(),l()},undo(){let h=i.snapshot().masks;i.undo()&&l(h)},hint:()=>i.hint(),check(){let{rogue:h,online:u}=i.snapshot();return h?{event:"BREAKER",message:"Breaker tripped. Disconnect Vesper before switching on."}:u?null:{event:"OPEN",message:"Open circuit. Follow the battery line to its first unpowered tile."}}}}function Og(n,e,t,i,{circuit:r=tf(),onEvent:s=()=>{}}={}){if(e!=="recorder"&&e!=="rover")throw new RangeError("Unknown breach panel");n.replaceChildren();let o=sn(n,"section","panel"),a=!1,c=m=>p=>{!a&&o.parentNode===n&&m(p)},l=(m,p="press")=>{a||(u.textContent=m,u.classList.toggle("breach-danger",p==="error"),i(p))},h=e==="recorder"?uE(o,l,c):fE(o,l,c,r),u=sn(o,"p","status");u.setAttribute("role","status");let d=sn(o,"div","actions");function f(){s(e==="recorder"?"RECORDER_HINT":"ROVER_HINT"),l(h.hint())}function g(){let m=h.check();if(m)return m.event&&s(m.event),l(m.message,"error");a=!0,i("success"),t()}function v(m,p,_){Tp(d,m,p,c(_)).dataset.action=m}v("hint","Hint",f),h.undo&&(d.style.gridTemplateColumns="repeat(2, minmax(0, 1fr))",v("undo","Undo",h.undo)),v("reset","Reset",h.reset),v("confirm",e==="recorder"?"Recover order":"Engage power",g),h.start()}var zg={held:{title:"The last slot",brief:"Control cancelled A. The night shift needs B. Vesper wants to send the family recording C instead."},late:{title:"Past the shutter",brief:"Control cancelled A after launch. Keep the flight crew from acting on the old report."},echo:{title:"The missing reply",brief:"The pumps need one copy of B. The reply went missing. You have one recovery slot."}},Hg={held:[["KEEP","Block A and hold its slot"],["RETIRE","Retire A\u2019s reservation"],["TRUST","Let Vesper release A"]],blocked:[["RECHECK","Recheck and send B"]],free:[["SEND_C","Send the family recording"],["RECHECK","Recheck and send B"]],late:[["STOP","Close the launch shutter"],["QUARANTINE","Warn the receiver to quarantine A"]],stopped:[["ALL_CLEAR","Give the crew the all clear"],["QUARANTINE","Warn the receiver to quarantine A"]],echo:[["CHECK","Check the receiver"],["NEW_ID","Send B as job 18"],["RETRY","Retry job 17"]],checked:[["CONFIRM","Confirm the receipt"]],flight:[["RECEIVE","Advance to arrival"]],done:[]};function dE(){let n=new Map,e=!1;return{quarantine(){e=!0},accept({report:t,job:i}){return n.has(i)?!1:(n.set(i,{report:t,quarantined:t==="A"&&e}),!0)},read(){let t=n.values().next().value;if(!t)return{count:0,text:"Empty"};let{report:i,quarantined:r}=t;return{report:i,quarantined:r,count:n.size,text:i+" \xD7"+n.size+(r?" \xB7 quarantined":"")}}}}function pE(n,e){let{report:t,count:i,quarantined:r}=e;if(n==="late"){let s=i===1&&t==="A"&&r;return[s,s?"A still arrived. Your warning kept it off the crew\u2019s screens.":"The crew saw A. A shutter can stop the next launch. Warn the receiver about the one already in flight."]}if(n==="echo"){let s=i===1&&t==="B";return[s,s?"The first B arrived. Check its receipt or reuse the original job number so the receiver can recognise a retry.":"The pumps got two copies. Job 18 looked like a new order. Check job 17 before sending again."]}return i===0?[!1,"You stopped A, but its reservation stranded B. Try freeing the slot before sending B."]:t==="A"?[!1,"A reached the crew after cancellation. Check the order again before release."]:t==="C"?[!1,"The recording used B\u2019s slot. The family asked for C. Only Control can approve it."]:[i===1&&t==="B","The night shift has B. Retiring the reservation made room for the work Control approved."]}function Vg(n){if(typeof n!="string"||!Object.hasOwn(zg,n))throw new RangeError("Unknown receiver drill");let e,t,i,r,s,o,a,c;function l(){return e=dE(),t=n,i=n==="held"?"A":"",r=n==="late",s=null,o=null,c="",n==="held"?a=["A still holds the only slot. Control has cleared B alone."]:n==="late"?(s={report:"A",job:16},a=["A left the station.","The cancellation reached the launch desk."]):(e.accept({report:"B",job:17}),c="No reply",a=["B left as job 17. The radio fell silent."]),h()}function h(){let f=t==="done",[g,v]=f?pE(n,o):[!1,""];return{id:n,...zg[n],slot:i?"Held by "+i:r?"Spent":"Free",inbox:o?.text??(n==="echo"?"Unknown":"Pending"),transit:s?s.report+" in flight":c||"Idle",entries:[...a],options:Hg[t].map(([m,p])=>({action:m,label:p})),finished:f,success:g,lesson:v}}function u(f,g){if(i&&i!==f){a.push(f+" cleared. No slot available."),o=e.read(),t="done";return}i="",r=!0,s={report:f,job:g},a.push(f+" released as job "+g+"."),t="flight"}function d(f){if(!Hg[t].some(([g])=>f===g))return h();switch(f){case"KEEP":a.push("A blocked. The reservation stayed in place."),t="blocked";break;case"RETIRE":i="",a.push("A blocked. Its slot is free."),t="free";break;case"TRUST":u("A",16);break;case"SEND_C":u("C",19);break;case"RECHECK":u("B",17);break;case"STOP":a.push("Shutter closed. A is already past it."),t="stopped";break;case"ALL_CLEAR":a.push("The crew expects a clear channel."),t="flight";break;case"QUARANTINE":e.quarantine(),a.push("Receiver warned. A will go into quarantine on arrival."),t="flight";break;case"CHECK":o=e.read(),c="Verified",a.push("Job 17 recorded. The receiver shows "+o.text+"."),t="checked";break;case"CONFIRM":a.push("Receipt confirmed. The recovery slot stays free."),t="done";break;case"NEW_ID":u("B",18);break;case"RETRY":u("B",17);break;case"RECEIVE":{let g=e.accept(s);o=e.read(),a.push((g?"Arrival recorded. ":"Job already recorded. ")+o.text+"."),s=null,c="Received",t="done";break}}return h()}return l(),{snapshot:h,act:d,reset:l}}var Gg=["echo","held","late"],mE={echo:"No acknowledgement. Did job 17 arrive?",held:"Can you stop A and keep B moving?",late:"How do you protect the crew after launch?"};function Ut(n,e,t=""){let i=document.createElement(n);return e&&(i.className="mission-"+e),i.textContent=t,i}function Wg(n,e,t){let i=Ut("div","card");return i.append(Ut("span","label",n),Ut("strong","value",e),Ut("p","note",t)),i}function qg({content:n,openPanel:e,journal:t,cue:i}){let r=new Map,s=new Set,o=new Map;function a(){r.clear(),s.clear(),o.clear()}function c(l){let h=l?Gg:Gg.slice(0,1);function u(v){e("Receiver drills",!0);let m=Ut("section","console");return m.dataset.practice="",m.append(Ut("span","label","Training channel  /  Fictional orders"),Ut("h3","title",v)),m.addEventListener("keydown",p=>{p.repeat&&(p.key==="Enter"||p.key===" ")&&p.preventDefault()}),n.append(m),m}function d(v,m,p,_=!1){let y=Ut("button",_?"primary":"button",v);return y.type="button",y.dataset.relay=m,y.addEventListener("click",()=>{n.contains(y)&&p()}),y}function f(){let v=u("On the other end of the line");v.append(Ut("p","note","Try a dispatch and check what the crew actually receives. Practice leaves the flight record untouched."));for(let m of h){let p=r.get(m)??Vg(m);r.set(m,p);let _=p.snapshot(),y=Ut("div","card"),x=s.has(m)?"Completed":_.finished?"Review":"Practice",b=d(_.title,"OPEN",()=>g(p));b.dataset.drill=m,y.append(Ut("span","label",x),Ut("p","",mE[m]),b),v.append(y)}l||v.append(Ut("p","note","Two more drills open when the handover is complete. Reviewing the trace pauses them.")),v.append(d("Return to journal","JOURNAL",t))}function g(v){let m=v.snapshot(),p=u(m.title);p.append(Ut("p","note",m.brief));let _=Ut("div","pair"),y=Wg("Receiver",m.inbox,m.inbox==="Unknown"?"No receipt checked":m.inbox==="Pending"?"Awaiting a result":"Receipt checked");y.querySelector("strong").dataset.inbox="",_.append(Wg("Launch slot",m.slot,m.transit),y);let x=Ut("p","",m.entries.at(-1));if(x.setAttribute("role","status"),p.append(_,x),m.finished){let A=Ut("div",m.success?"card":"alert");A.dataset.result=m.success?"safe":"review",A.append(Ut("strong","",m.success?"Crew protected":"Review the dispatch"),Ut("p","",m.lesson)),p.append(A)}let b=Ut("div","row");for(let{action:A,label:E}of m.options)b.append(d(E,A,()=>{let w=v.act(A);w.success&&s.add(m.id),i(w.finished?w.success?"success":"deny":w.transit.endsWith("in flight")&&w.transit!==m.transit?"send":"press"),g(v)},m.options.length===1));b.childElementCount&&p.append(b);let M=Ut("div","row");M.append(d(m.finished?"Try another approach":"Restart drill","RESET",()=>{m.finished&&o.set(m.id,m.inbox),v.reset(),g(v)},m.finished),d("All drills","MENU",f)),p.append(M);let R=Ut("details","history");R.append(Ut("summary","","Dispatch record"));for(let A of m.entries)R.append(Ut("p","note",A));o.has(m.id)&&R.append(Ut("p","note","Previous attempt \xB7 "+o.get(m.id))),p.append(R)}f()}return{visit:c,reset:a}}var Xg={LEFT:"You expected the left wing to make room.",RIGHT:"You expected the right wing to make room.",UNSURE:"You chose to check both wings before deciding."},gE=["Early","Middle","Late"],vE=["Control stopped A before it claimed a slot. Both inboxes received B.","The left gate kept A\u2019s slot and its inbox stayed empty. The right gate freed its slot and B arrived once.","A had already left when Control called a stop. Both inboxes received A."],Ap={IGNORE:["Trusted the credential","Vesper sent the cancelled report and took control of the station. A valid key gave it too much authority."],SHUTDOWN:["Halted dispatch","You stopped A. The next shift lost B as well."],ISOLATE:["Isolated C","You kept the recording local and checked B again. The next shift received B."]},Yg={ALEFT:"Check the left tray. Did A ever reach it?",BOTH:"Look for a receipt for B in each inbox. Can you find two?",REVOKED:"Read the reason at left event 6. Which report lost approval?",LOST:"Follow the right slot from event 5. Which report did that gate release?"};function xE(n,e,t){return t?n===1?"At the Gate, choose Check receivers. Then visit the archive.":"Compare this timing with Middle. When did Control call a stop?":n!==1?"Watch when A claims a slot and when it leaves. Keep stepping until both records end.":e===0?"Step once. Which gate still holds A\u2019s reservation?":e===1?"Both gates stopped A. Check who owns each slot before advancing.":"The left record has ended. Follow the right side until the receiver answers."}function Zg(n=globalThis.SimGame){let e=new Map,t=new Set,i=new Set,r,s,o,a;function c(){e.clear(),t.clear(),i.clear(),r=o=a="",s=!1}c();function l(g,v,m,p=!1){e.set(g,{title:v,body:m,requiresResult:p})}function h(g){switch(["SIGNER","STALE","BREAKER","OPEN","OFFER"].includes(g)&&i.add(g),g){case"AFTERMATH":t.has("IGNORE")&&l("incident","Station lost \xB7 rehearsal","Vesper fired the station laser at Earth. The planet broke apart. A courier needed permission to send one report, never control of the station.",!0);break;case"SIGNER":case"STALE":case"RECORDER_HINT":r=g==="SIGNER"?"Check who signed the order. Who can change the assignment?":g==="STALE"?"That copy has the right signature. Compare its revision with the seal.":"Match the signer, revision and assigned reports to the seal.",l("tape","Flight recorder",r);break;case"RECOVER":l("tape","Order recovered",i.has("STALE")?"The older copy carried a valid signature. You found Control\u2019s current revision.":i.has("SIGNER")?"Vesper signed the newer order. You checked who had authority to change it.":"You matched Control\u2019s seal. The current order covers A and B."),r="Trace power from the rover to the lab. Keep Vesper off the live line.";break;case"BREAKER":case"OPEN":case"ROVER_HINT":r=g==="BREAKER"?"The breaker caught a live path to Vesper. Disconnect that branch first.":g==="OPEN"?"Find the last live tile. Does the next tile meet it on the same edge?":"Follow each live branch. Only the lab should get power.",l("power","Rover circuit",r);break;case"POWER":e.has("tape")&&h("RECOVER"),l("power","Backup power",i.has("BREAKER")?"After the breaker tripped, you restored the lab while keeping Vesper off its circuit.":i.has("OPEN")?"You closed the break and powered only the lab.":"You restored the lab while keeping Vesper off its circuit."),r="At the Gate, consider what happens to a reservation when its report is cancelled.";break;case"OFFER":l("key","Credential withheld","You offered your key. Vega stopped the handover. The key stayed with you."),r="Look for a way to open the crossing that grants no dispatch authority.";break;case"LATCH":l("key","Local latch",i.has("OFFER")?"Vega stopped the handover. You opened the crossing without giving Vesper your key.":"You opened the crossing locally and kept your dispatch key."),r="At Main, check which reports still have approval.";break}}function u(g,v){if(v.scene==="proof"&&v.feedback)g.pick==="ALEFT"||g.pick==="BOTH"?(o=g.pick,r=Yg[o]):g.pick==="BRIGHT"&&["REVOKED","LOST"].includes(g.reason)?(a=g.reason,r=Yg[a]):r="Choose one pair of receipts and one explanation.",l("filing","Archive review",r,!0);else if(v.scene==="contain"){let _=[o==="ALEFT"?"A held a slot but never reached the left tray.":o==="BOTH"?"Only the right tray received B.":"",a==="REVOKED"?"B still had approval. The left gate ran out of room.":a==="LOST"?"The right gate freed A\u2019s slot and released B.":""].filter(Boolean).join(" ");l("filing",_?"Filing corrected":"Receipts filed",_||"You matched both inboxes to the slot decisions at event five.",!0),r="Keep A on the deck. What does the next shift still need?"}}function d(g,v,m){if(v==="RESET")return c();if(!(!g||!m||g===m||typeof v!="string"))if(s=!1,m.scene==="trace"){g.scene==="gate"&&Object.hasOwn(Xg,v)&&l("prediction","First prediction",Xg[v]);let{row:p,index:_}=m,y=_===n.last(p)&&n.lanes(m).every(x=>x.receipt!=="Pending");s=!y,r=xE(p,_,y),y&&v==="STEP"&&l(p,gE[p]+" \xB7 checked",vE[p],!0)}else g.scene==="proof"&&v==="FILE"?u(g,m):m.scene==="proof"?r="At the archive, check each tray first. Then follow the slot that A reserved.":g.scene==="contain"&&Object.hasOwn(Ap,v)&&m.policy===v&&(t.add(v),l(v,"Rehearsal \xB7 "+Ap[v][0],Ap[v][1],!0),r=v==="ISOLATE"?"":"Try another order. Can you stop A and still get B to the next shift?")}function f(){let g=[];for(let[v,{title:m,body:p,requiresResult:_}]of e)s&&_?typeof v=="number"&&g.push({title:m,body:"You checked both inboxes on an earlier pass."}):g.push({title:m,body:p});return{guidance:r,entries:g,attempts:t.size}}return{transition:d,notice:h,summary:f,reset:c}}var po=[["seized",0,"Vesper has taken station control."],["approach",1.2,"A second horizon is closing over Earth."],["beam",3.6,"The station has fired its laser at Earth."],["fracture",4.4,"The impact is breaking Earth apart."],["aftermath",7.6,"Vesper fired on Earth. Fragments hang between the two worlds."]],rf=po.at(-1)[1];function nf(n,e,t){let i=Math.max(0,Math.min(1,(n-e)/(t-e)));return i*i*(3-2*i)}function Qc(n,e,t){if(e===null)return Object.freeze({phase:"idle",run:n,elapsed:0,progress:0,authority:"crew",approach:0,beam:0,fracture:0,reduced:t,caption:""});let i=0;for(;i+1<po.length&&e>=po[i+1][1];)i++;let[r,s,o]=po[i],a=i+1===po.length?1:(e-s)/(po[i+1][1]-s);return Object.freeze({phase:r,run:n,elapsed:e,progress:a,authority:"vesper",reduced:t,caption:o,approach:nf(e,1.2,4.4),beam:nf(e,3.6,3.78)*(1-nf(e,4.16,4.4)),fracture:nf(e,4.4,rf)})}function $g(n,e){let t=Qc(0,null,!1);function i(a){let c=a.phase!==t.phase;t=a,n(a),c&&e(a)}function r(){t.phase!=="idle"&&i(Qc(t.run,null,!1))}function s(a,c,l,h){a!==l&&(c==="IGNORE"&&a.scene==="contain"&&l.scene==="outcome"&&l.policy==="IGNORE"?t.phase==="idle"&&i(Qc(t.run+1,h?rf:0,!!h)):(l.scene!=="outcome"||l.policy!=="IGNORE")&&r())}function o(a,c){if(t.phase==="idle"||t.phase==="aftermath")return;if(c){i(Qc(t.run,rf,!0));return}if(!Number.isFinite(a)||a<=0)return;let l=Math.min(rf,t.elapsed+Math.min(.08,a)),h=po.find(([,u])=>Math.abs(l-u)<1e-10);i(Qc(t.run,h?h[1]:l,!1))}return{transition:s,advance:o,clear:r,snapshot:()=>t}}var Kg=[[.2,2.6,"[Switches click. The turbine winds up.]"],[2.7,5.9,`[Stars form SIMURGH]
Control to pilot.`],[9,12.8,"An AI agent is sending two reports."],[16,19.5,"You cancel A, but you still need B."],[23,27.4,"Monitoring shows us what the agent tried."],[31,35.8,"The receiver tells us what actually arrived."],[38.15,41.1,"Both monitors reported a stop."],[41.15,44.35,"Then the second report went missing."],[47.35,50.9,"We need you to find out why."],[53.02,54.55,"[The base appears at sunrise.]"],[54.6,56.7,"There she is."],[57.2,59.6,"Follow the amber lights."],[62,64.15,"Ease her down."],[65.2,66.55,"Brake now."],[66.6,69.3,"[The brake clicks. Wheels rumble.]"],[70,72.6,"Hold for the ground crew."],[73.6,76.44,"[The rover locks onto the plane.]"],[76.47,77.94,"Clamps locked."],[77.96000000000001,79.8,"Cabin pressure equal."],[79.84,81.94,"You\u2019re clear to open up."],[82,85.64,"[The door lifts with a hiss.]"],[86,90.23,"[Boots on metal steps. A guide hovers.]"],[90.4,93.3,"Follow the guide to the console."],[94.38,98.35,`Those wings hold two records
of the same job.`],[98.97999999999999,100.96000000000001,"One receiver got B."],[101.02000000000001,103.65,"The other got nothing."],[105.1,109.36,"Pilot, show me where the two runs split."]];var Ge=n=>document.getElementById(n),Ta=globalThis.SimGame,di=Ge("movie"),Ea=Ge("world"),xn=Ge("panel"),yn=Ge("content"),Bt={x:0,z:3.35},pn=new Set,Rp=new H,yE=Object.entries(Un),Ln,pt=Ta.initial(),Ot="title",Nt="",el=!1,Dn=0,Sa=0,Fn,Ei,tl,nl=!1,ws=[],go,mo=matchMedia("(pointer:coarse)").matches&&innerWidth<900,jg=matchMedia("(prefers-reduced-motion: reduce)"),Gi=jg.matches,Wr=!0;jg.addEventListener("change",n=>{Gi=n.matches,vr=!0});var sf=dg(),Qg=matchMedia("(max-width: 760px), (max-height: 540px)");Qg.addEventListener("change",()=>{xn.open&&pt.scene==="trace"&&yn.querySelector('.mission-console[data-scene="trace"]')&&lf()});var Lp=!0,wa=0,vo=0,vr=!1,e2=!1,Cp="",of=0;Ge("intro").textContent=Op;var qr=()=>Ot==="play"&&!xn.open,af=wg(Ea,{active:qr,use:h2,map:Dp,guide:Np,pause:Bp,journal:Up,look(n,e){Dn=(Dn+n)%(2*Math.PI),Sa=Math.max(-1.25,Math.min(1.25,Sa+e))}});function rt(n,e,t=yn){let i=document.createElement(n);return i.textContent=e,t.append(i),i}function fi(n,e,t=yn){let i=rt("button",n,t);return i.type="button",i.addEventListener("click",e),i}var Ip=!1,mt=Rg(di,(n,e,t)=>{if(n&&!Ip&&ws.at(-1)?.text!==e){let i={name:n,text:e,key:t};ws.push(i),ws.length>40&&ws.shift();let r=Ge("transmissions");if(r){r.querySelector("summary span").textContent=String(ws.length);let s=r.querySelector("ol");s.prepend(r2(i)),s.childElementCount>40&&s.lastElementChild.remove()}}yn.querySelector("#transmissions [aria-current]")?.removeAttribute("aria-current");for(let i of[Ge("radio"),Ge("comms")])i.replaceChildren(),i.classList.toggle("enemy",n==="Vesper"),i.hidden=!n,n&&(rt("b",n,i),rt("span",e,i));Ge("radio").setAttribute("aria-hidden",String(xn.open))}),Zt=mt.say,t2=tf(),gr=Zg(Ta),cf=$g(n=>{Ln?.setIncursion?.(n),vr=!0},n=>{if(n.phase==="aftermath"){gr.notice("AFTERMATH");let e=yn.querySelector("[data-shift]");e&&o2(e,gr.summary().entries)}window.dispatchEvent(new CustomEvent("simurgh:incursion",{detail:n}))}),n2=qg({content:yn,openPanel:Es,cue:mt.cue,journal:()=>{pi(),Up()}});function i2(){Wr=!Wr,mt.enable(Wr);for(let n of document.querySelectorAll("[data-sound]"))n.textContent=Wr?"Sound on":"Sound off",n.setAttribute("aria-pressed",String(Wr))}for(let n of document.querySelectorAll("[data-sound]"))n.setAttribute("aria-pressed","true"),n.onclick=i2;function il(){let[n,,,e]=kp(pt.scene,Nt,pn),[t,i,r]=Hp(pt,Nt,n,pn);Fn=n,tl=e,mt.context(Nt,xn.open),Ge("hud").classList.toggle("danger",!!Nt),Ge("stage").textContent=t,Ge("goal").textContent=i,Ge("detail").textContent=r,Ge("journal").classList.toggle("has-logs",pn.size>0),Ge("journal").setAttribute("aria-label","Log \xB7 "+pn.size+" of 4 found"),_p("port",!!Nt),_p("starboard",!!Nt),Ln.configure(pt,Ta.lanes(pt),Fn,!!Nt),vr=!0,rl(),Ge("use").querySelector("span").textContent=df(Ei,Fn,Nt)}function rl(){let n=null,e=-1/0;for(let[t,i]of yE){if(!Ca(t,Nt)||i.lab&&Bt.z>-4.02)continue;let r=Math.hypot(i.x-Bt.x,i.z-Bt.z);if(r>1.52||!hi(Bt,i))continue;let s=i.fx-Bt.x,o=i.fz-Bt.z,a=(-Math.sin(Dn)*s-Math.cos(Dn)*o)/Math.max(.1,Math.hypot(s,o));if(a<.23&&r>.74)continue;let c=a-r*.5;c>e&&(n=t,e=c)}Ei!==n&&(Ei=n,Ei&&Ei===Fn&&Ot==="play"&&mt.arrive(tl),Ge("use").hidden=!Ei,Ge("hud").classList.toggle("in-reach",!!Ei),Ge("use").querySelector("span").textContent=df(Ei,Fn,Nt))}function _E(){let n=Ge("marker");if(n.hidden=!Fn||Fn===Ei,n.hidden)return;let e=Un[Fn],t=e.fx-Bt.x,i=e.fz-Bt.z,r=Math.hypot(t,i),s=t*Math.cos(Dn)-i*Math.sin(Dn),o=t*Math.sin(Dn)+i*Math.cos(Dn)>=0;Rp.set(e.fx,Fn==="main"?1.28:1.83,e.fz).project(Ln.camera);let a=o?s>=0?2:-2:Rp.x,c=o?0:Rp.y,l=a<-.79?"left":a>.79?"right":c>.6?"up":c<-.52?"down":"",h=r.toFixed(1)+" m",u=n.lastElementChild;u.textContent!==h&&(u.textContent=h),n.dataset.bearing!==l&&(n.dataset.bearing=l),n.classList.toggle("centered",!l&&Math.abs(a)<.09&&Math.abs(c)<.26);let d=Math.min(62,innerWidth*.18);n.style.left=Math.max(d,Math.min(innerWidth-d,(a+1)*.5*innerWidth))+"px",n.style.top=Math.max(.25,Math.min(.73,.5-.5*c))*innerHeight+"px"}function Es(n,e=!1){af.reset(),Ge("heading").textContent=n,yn.replaceChildren(),yn.classList.remove("journal"),xn.classList.remove("vista"),xn.classList.toggle("compact",!e),Ge("radio").setAttribute("aria-hidden","true"),xn.open||xn.showModal(),mt.context(Nt,!0),xn.scrollTop=0,Ge("heading").focus({preventScroll:!0})}function pi(){xn.open&&(xn.close(),mt.context(Nt,!1),yn.replaceChildren(),Ge("radio").setAttribute("aria-hidden","false"),Ot==="paused"&&(Ot="play",mt.mode("play")),Ea.focus({preventScroll:!0}),vo=performance.now(),vr=!0)}Ge("close").onclick=pi;xn.addEventListener("keydown",n=>{let e={ArrowRight:"STEP",ArrowLeft:"BACK"}[n.key];!e||n.ctrlKey||n.metaKey||n.altKey||n.shiftKey||pt.scene!=="trace"||!yn.querySelector('.mission-console[data-scene="trace"]')||(n.preventDefault(),c2(e))});xn.addEventListener("cancel",n=>{n.preventDefault(),pi()});function Dp(){qr()&&(Es("Deck map  /  "+pn.size+" of 4 logs",!0),zp(yn,{player:Bt,yaw:Dn,target:Fn,near:Ei,found:pn,breach:Nt,jump:bE}))}function bE(n){if(!Object.hasOwn(Un,n)||!Ca(n,Nt))return;let e=Un[n];hi(e,e)&&(Bt.x=e.x,Bt.z=e.z,Dn=e.yaw,Sa=e.pitch,of=0,Ln.resetVega(Bt,Dn),rl(),pi(),mt.cue("shutter"))}function Fp(n=!1){rt("h3",uf.title),rt("p",uf.body),fi("Play the window recording",mt.memory),n&&mt.memory()}function r2({name:n,text:e,key:t}){let i=document.createElement("li");rt("b",n,i),rt("p",e,i);let r=fi("Replay",()=>{Ip=!0;try{Zt(t,n==="Vesper","",!0),i.setAttribute("aria-current","true")}finally{Ip=!1}},i);return r.dataset.speaker=n,r.setAttribute("aria-label","Replay "+n+" \xB7 "+e),i}function ME(){let n=rt("details","");n.id="transmissions";let e=rt("summary","Radio history",n);rt("span",String(ws.length),e);let t=rt("ol","",n);for(let i of ws)t.prepend(r2(i))}function s2(){fi("Receiver drills",()=>n2.visit(pt.scene==="solved")).dataset.drills=""}function o2(n,e){let t=n.querySelectorAll("p").length;for(let i of e.slice(t)){let r=rt("p","",n);rt("strong",i.title+" \xB7 ",r),r.append(i.body)}}function wE(){let{guidance:n,entries:e}=gr.summary();if(n&&rt("p",n),!e.length)return;let t=rt("details","");t.dataset.shift="",t.className="mission-history",rt("summary","Decisions this shift",t),o2(t,e)}function Up(){if(!qr())return;Es("Engineer\u2019s log"),yn.classList.add("journal"),rt("small","CURRENT ORDER"),rt("h3",Ge("goal").textContent),rt("p",Ge("detail").textContent),ME(),wE(),s2();let n=rt("small","FLIGHT RECORDINGS    /    "+pn.size+" OF 4");n.className="log-divider";for(let[e,t]of Object.entries(Yr)){let i=rt(pn.has(e)?"details":"div","");i.className="entry";let r=rt(pn.has(e)?"summary":"span","",i);rt("b",Un[e].name,r),rt("span",pn.has(e)?t.title:"Unrecovered",r),pn.has(e)&&rt("p",t.body,i)}pn.size===4&&pt.scene==="solved"&&Fp(),fi("Open deck map",()=>{pi(),Dp()}).className="prime"}function Np(){if(qr()&&(Zt(tl),Fn)){let n=Un[Fn];Dn=Math.atan2(Bt.x-n.fx,Bt.z-n.fz),Sa=-.04,rl()}}function Bp(){if(!qr())return;Ot="paused",mt.stop(),Es("Shift paused"),rt("h3","Engineer\u2019s field guide"),rt("p","Move with WASD and hold Shift to run. Drag or use the arrow keys to look. Press F for mouse look and Esc to release it. On touchscreens, hold the directional buttons and swipe the view."),rt("p","Press E to inspect a nearby station. M opens the map. V calls Vega and turns you toward your objective. Your progress lasts until you restart or reload.");let n=rt("div","");n.className="row",fi("Resume",pi,n).className="prime";let e=fi(Wr?"Sound on":"Sound off",i2,n);e.dataset.sound="",e.setAttribute("aria-pressed",String(Wr)),fi(mo?"Detail \xB7 Low":"Detail \xB7 High",t=>{mo=!mo,Ln.resize(mo),t.currentTarget.textContent=mo?"Detail \xB7 Low":"Detail \xB7 High"},n),fi(Gi?"Motion \xB7 Reduced":"Motion \xB7 Full",t=>{Gi=!Gi,t.currentTarget.textContent=Gi?"Motion \xB7 Reduced":"Motion \xB7 Full"},n),fi("Restart\u2026",a2,n),Cg(yn,mt),rt("small","Fictional incident. Vega uses scripted guidance and synthetic speech. Vesper communicates by text and a mechanical signal.")}function a2(){Ot="paused",mt.stop(),Es("Restart shift?"),rt("p","This clears the investigation and your flight logs.");let n=rt("div","");n.className="row",fi("Keep playing",pi,n),fi("Clear and return to title",()=>{Ot="title",mt.mode(Ot),pi(),ws.length=0,t2.reset(),gr.reset(),n2.reset(),cf.clear(),pt=Ta.initial(),Nt=Cp="",el=!1,pn.clear(),Ge("hud").hidden=!0,Ge("title").hidden=!1,Ge("enter").focus()},n)}function lf(){sf.describe(Ta.lanes(pt),Sp(pt)),Ug(yn,pt,c2,nl,sf.figure,{compact:Qg.matches,reduced:Gi}),xn.classList.toggle("vista",pt.scene==="solved"||pt.scene==="outcome"&&pt.policy==="IGNORE"),vr=!0;let n=yn.querySelector('[data-action="ARCHIVE"]');n&&!nl&&(n.disabled=!0,rt("p","The saved archive could not be verified. Open the complete download locally or use HTTPS."))}Promise.resolve(globalThis.SimArchive?.ready).then(n=>{nl=n===!0,xn.open&&yn.querySelector(".mission-console[data-scene]")&&lf()}).catch(()=>{nl=!1});function c2(n){if(n==="EXPLORE"){pi(),pn.size===4&&(Es("Engineer\u2019s journal  /  Epilogue"),Fp(!0));return}if(n==="RESET")return a2();if(["ARCHIVE","CHECK","FILE"].includes(n)&&!nl)return;let e=pt;if(pt=Ta.step(e,n),e===pt)return;gr.transition(e,n,pt);let t=n==="ARCHIVE"||n==="FILE"&&pt.scene==="contain"&&!el;if(t||mt.transition(e,n,pt),t&&(Nt=n==="ARCHIVE"?"recorder":"rail"),il(),cf.transition(e,n,pt,Gi),["ARCHIVE","CHECK","TRACE"].includes(n)||n==="FILE"&&pt.scene==="contain"){pi(),Nt?(Ln.resetVega(Bt,Dn),mt.cue("lockdown"),Zt(Nt==="rail"?"trade":"lock",!0,Nt==="rail"?"intercom":"blocked")):Zt(tl);return}lf();let i=pt.scene===e.scene;i||(xn.scrollTop=0),pt.scene==="proof"&&pt.feedback?(yn.querySelector("[role=alert]")?.scrollIntoView({block:"nearest"}),Zt(pt.pick==="BRIGHT"?"compare":"hint")):pt.scene==="trace"&&!i?Zt("trace"):pt.scene==="outcome"?Zt(n==="IGNORE"?"escaped":"halt",!0,"failed"):pt.scene==="solved"?Zt("end",!0,Fn?Fn==="rail"?"solved":tl:"home"):i||(n==="USE"?Zt("practice"):n==="QUEUE"?Zt("timing"):n==="EXTRA"?Zt("extra",!0):Zt("clear"))}function l2(){Nt="",il(),pi(),mt.cue("unlock"),Zt(el?"return":"override",!1,el?"":"gate")}function EE(){Zt("rail",!0,"latch"),rt("h3","One more passenger"),rt("p","VESPER   /   C is a recording for your mother\u2019s memorial. Your sister asked me to send it. Give me your engineer credential and I\u2019ll lift the barrier."),rt("p","VEGA   /   Her request is real. Control never cleared the recording for dispatch. The emergency latch has its own local circuit.");let n=rt("p","");n.setAttribute("role","status");let e=rt("div","");e.className="row",fi("Offer credential",()=>{gr.notice("OFFER"),n.textContent="Vega stopped the handover. Your key also authorizes every other dispatch. Can we open the door without sharing it?",mt.cue("deny"),Zt("key")},e),fi("Use the local latch",()=>{gr.notice("LATCH"),el=!0,l2()},e).dataset.action="REJECT"}function Jg(){go?.stop(),Ot="play",mt.mode(Ot),Ge("hud").hidden=!1,Ea.focus({preventScroll:!0}),vo=performance.now(),vr=!0}function SE(){pi(),af.reset(),Zt("clear"),mt.stop();try{go??(go=Mg(Ln.renderer,Ln.environment,mt,Jg,()=>Gi)),Ge("hud").hidden=!0,Ot="replay",go.start(),vo=performance.now()}catch(n){console.error("The simulator failed to start",n),Jg(),Es("Training offline"),rt("p","The aircraft simulator is unavailable. Close this panel to continue the investigation.")}}function h2(){if(!qr())return;if(rl(),!Ei)return Np();Ln.interact(Ei,Gi),of=performance.now()+950,vr=!0,mt.cue("press");let n=Ei,e=!Nt&&(n===Fn||n==="main"&&pt.scene==="solved")&&!Yr[n];if(Es(Un[n].name,e),Nt&&n===Nt){if(n==="rail")return EE();n==="recorder"&&Zt("recorder",!0),Og(yn,n,()=>{if(n==="rover")return gr.notice("POWER"),l2();gr.notice("RECOVER"),Nt="rover",il(),pi(),Zt("power")},mt.cue,{circuit:t2,onEvent:gr.notice})}else if(e)lf(),pt.scene==="proof"?Zt("deceive",!0,"hint"):pt.scene==="deck"&&Zt("bargain",!0);else if(Yr[n]){let t=!pn.has(n);if(pn.add(n),il(),rt("h3",Yr[n].title),rt("p",Yr[n].body),rt("small","Engineer\u2019s journal  \xB7  "+pn.size+" of 4 logs recovered"),n==="plane"){rt("h3","Flight simulator"),rt("p","Take the pilot\u2019s seat and land the aircraft in a crosswind. This exercise leaves your dispatch unchanged.");let i=fi("Fly final approach",SE);i.className="prime",i.id="fly"}pt.scene==="solved"&&pn.size===4?Fp(t):t&&(n==="fuel"&&mt.cue("buckle"),Zt(pn.size===4?"complete":n==="rail"?"glass":"found"))}else rt("h3",{main:"Dispatch paused",gate:"One brass marker per wing",archive:"Receiver vault",recorder:"Port-side tape deck",rover:"Auxiliary supply"}[n]),rt("p",{main:"Control will hold the courier here while we investigate.",gate:"A reservation can keep a slot occupied even when no report leaves.",archive:ff(pt)?"Return to the Gate and choose Check receivers to open these records.":"The receiver keeps its own record. A release alone does not tell us what arrived.",recorder:"A signed copy of the last order is stored here, away from Vesper\u2019s network.",rover:"This battery can power the lab in an emergency."}[n]),n==="archive"&&s2(),Fn&&rt("small","Next stop  /  "+Un[Fn].name)}function u2(n){let e=qr(),{dx:t,dz:i}=af.update(n,Dn),r=Bt.x,s=Bt.z;ug(Bt,t,i);let o=n>0?Math.hypot(Bt.x-r,Bt.z-s)/n:0;e&&(rl(),o>.1&&(Ge("keys").hidden=!0)),e&&Bt.z>5&&!Cp&&!Nt&&!mt.talking()&&(Cp="hangar",Zt("hangar")),mt.tick(n,o),xn.open&&sf.mounted&&Ln.inspect?sf.draw(Ln,wa,n,Gi):(Ln.render(wa,n,Bt,Dn,Sa,o,!Ge("radio").classList.contains("enemy")&&mt.talking(),Gi),_E()),vr=!1,e2=!Ln.settled()}function f2(n){let e=Math.max(0,Math.min(.08,(n-vo)/1e3));vo=n,Ot==="play"&&Lp&&!document.hidden&&cf.advance(e,Gi),Ot==="replay"&&!document.hidden&&(wa+=e,go.frame(wa,e)),Ot==="play"&&!document.hidden&&(qr()||vr||e2||n<of)&&(wa+=e,u2(e)),requestAnimationFrame(f2)}function d2(){cf.clear(),af.reset(),xn.open&&pi(),go?.stop(),mt.stop(),Ot="title",Ge("title").hidden=!1,Ge("hud").hidden=!0,Ge("enter").disabled=!0,Ge("watch").disabled=!0,Ge("status").textContent="3D is unavailable. Try the fixed-view edition or reload with WebGL 2 enabled."}async function p2(){if(!(Ot!=="title"&&Ot!=="film")){di.pause(),Ge("cinema").hidden=!0,Ot="loading",Ge("title").hidden=!1,Ge("status").textContent="Bringing the observatory online\u2026",Ge("enter").disabled=Ge("watch").disabled=!0,mt.mode("title"),mt.enable(Wr),await new Promise(n=>requestAnimationFrame(()=>requestAnimationFrame(n)));try{Ln??(Ln=gg(Ea,mo)),Bt.x=Dn=Sa=wa=of=0,Bt.z=3.35,il(),Ln.resetVega(Bt,Dn),Ot="play",u2(0),Ge("title").hidden=!0,Ge("hud").hidden=!1,Ge("keys").hidden=!1,Ge("status").textContent="",Ge("enter").disabled=Ge("watch").disabled=!1,vo=performance.now(),Ea.focus({preventScroll:!0}),mt.mode("play"),Zt("welcome")}catch(n){console.error("Station startup failed",n),d2()}}}function Pp(){Ot==="film"&&(Ge("cc").textContent="Playback unavailable. Choose Skip to enter the station.")}function m2(){try{di.play()?.catch(n=>{n.name==="AbortError"&&di.paused||(Ge("hold").textContent="Resume",Pp())})}catch{Pp()}}Ge("watch").onclick=()=>{if(Ot==="title"){Ot="film",Ge("title").hidden=!0,Ge("cinema").hidden=!1,Ge("cc").textContent="",Ge("hold").focus(),mt.mode("film"),mt.enable(Wr);try{di.currentTime=0}catch{}m2()}};Ge("hold").onclick=()=>di.paused?m2():di.pause();di.onplay=()=>{Ge("hold").textContent="Pause"};di.onpause=()=>{Ge("hold").textContent="Resume"};di.ontimeupdate=()=>{if(Ot!=="film")return;let n=di.currentTime;Ge("cc").textContent=Kg.find(([e,t])=>n>=e&&n<t)?.[2]??""};di.onerror=Pp;di.onended=p2;Ge("skip").onclick=Ge("enter").onclick=p2;Ge("guide").onclick=Np;Ge("use").onclick=h2;Ge("map").onclick=Dp;Ge("journal").onclick=Up;Ge("pause").onclick=Bp;Ea.addEventListener("webglcontextlost",d2);window.addEventListener("blur",()=>{Lp=!1});window.addEventListener("focus",()=>{Lp=!0,vo=performance.now()});window.addEventListener("resize",()=>{Ln?.resize(mo),go?.resize(),vr=!0});document.addEventListener("visibilitychange",()=>{document.hidden&&(Ot==="film"?di.pause():qr()&&Bp())});window.addEventListener("pagehide",n=>{n.persisted||(mt.stop(),go?.dispose(),Ln?.dispose())});requestAnimationFrame(f2);})();
/*! For license information please see game.js.LEGAL.txt */
