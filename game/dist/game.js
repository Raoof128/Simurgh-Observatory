(()=>{var yr=(n,e,t,i=0,r=-.17,s=1)=>({name:n,x:e,z:t,yaw:i,pitch:r,lab:t<-3.7,fx:e-Math.sin(i),fz:t-Math.cos(i)*s}),Dn={gate:yr("Gate overlook",-4,-4.22),rail:yr("Window rail",0,-6.1,0,.06),archive:yr("Receiver archive",4,-4.22),recorder:yr("Flight recorder",-5.75,-1,Math.PI/2),main:yr("Main console",0,1.45,0,-.09,1.5),orrery:yr("Orrery",5.75,-1,-Math.PI/2),fuel:yr("Fuel pumps",-6,5,Math.PI),plane:yr("Aircraft",0,5.4,Math.PI,.08),rover:yr("Service rover",4.6,4.85,Math.PI)};function Bp(n,e,t){if(e==="recorder")return["recorder","Lockdown  /  01","Recover the signed order","blocked"];if(e==="rover")return["rover","Lockdown  /  02","Restore power in the hangar","power"];if(e==="rail")return["rail","Return path sealed","Check the window intercom","intercom"];switch(n){case"gate":case"trace":return["gate","Lab  /  03","Compare the gate records","gate"];case"proof":return["archive","Lab  /  04","Verify both inboxes","archive"];case"contain":case"outcome":return["main","Dispatch  /  05","Recover the last slot","return"];case"solved":{let i=["rail","orrery","plane","fuel"].find(r=>!t.has(r));return[i||null,"Shift complete",i?"Find the logs  \xB7  "+t.size+" / 4":"All four logs recovered",i||"complete"]}default:return["main","Dispatch  /  01","Investigate the stalled courier","welcome"]}}function Ra(n,e){return!e||Dn[n].lab===(e==="rail")}var kp="You\u2019re the engineer on call. Control cancelled report A. The next shift is still waiting for B. Meet Vega at the main console.",Yr={plane:{title:"Two left boots",body:"Mum kept a spare left boot under the pilot\u2019s seat. The one she wore had a loose buckle that rang like a bell. She\u2019d never let me fix it."},fuel:{title:"Open mic",body:"On the day Mum died, the pumps fell quiet for eleven minutes. My sister asked me to check the old recordings. One mic caught a little bell. Three steps, a pause. Three more."},orrery:{title:"First orbit",body:"I was teaching Vega to walk around the orrery. Her left foot dragged a bright line in the dust. Control called me away halfway round. When I got back she\u2019d done six laps."},rail:{title:"The owner\u2019s request",body:"My sister filed eleven minutes of pump audio as C for Mum\u2019s memorial. \u201CI want to hear her walk in again.\u201D Vesper said yes. Control never cleared it."}},hf={title:"At her own pace",body:"B\u2019s home. We play C by the window. Each time the bell stops, a foot scrapes across the deck and catches up. \u201CYour mum told me to follow the bell,\u201D Vega says. \u201CShe waited at every turn. May I record that for your sister?\u201D"};var p2=[["rail",-1,-6.9],["gate",-1,-2.45],["archive",1,-4.9],["recorder",-1,2],["main",1,4],["orrery",1,-.45],["fuel",-1,6.45],["plane",-1,10.9],["rover",1,8.45]],m2=`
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
  </svg>`;function Ss(n,e,t){let i=document.createElementNS(n.namespaceURI,e);for(let[r,s]of Object.entries(t))i.setAttribute(r,s);return n.append(i),i}function g2(n,e,t,i,r){return e?"Sealed":n===t?n===i?"Objective \xB7 Here":"Objective":n===i?"You are here":r.has(n)?n==="plane"?"Fly \xB7 Log read":"Log read":n==="plane"?"Fly + log":Yr[n]?"Flight log":Dn[n].lab?"Lab":n==="rover"?"Hangar":"Gallery"}function Op(n,{player:e,yaw:t,target:i,near:r,found:s,breach:o,jump:a}){let c=document.createElement("div");c.className="deck-chart";let l=document.createElement("div");l.className="chart-face",l.innerHTML=m2;let f=l.querySelector("svg");o&&Ss(f,"rect",{x:-8,y:-3.89,width:16,height:.38,fill:"url(#deck-hatch)",stroke:"#ff946e"});let u=document.createElement("div");u.className="chart-index",p2.forEach(([v,m,p],_)=>{let{name:y,fx:x,fz:b}=Dn[v],M=document.createElement("button");M.type="button",M.dataset.jump=v,M.disabled=!Ra(v,o);let T=M.disabled?"sealed":v===i?"target":v===r?"here":"";M.className=(m<0?"port ":"starboard ")+T,M.style.top=(p+9)/24*100+"%";let R=document.createElement("span");R.textContent=String(_+1).padStart(2,"0"),R.setAttribute("aria-hidden","true");let S=document.createElement("small");S.textContent=g2(v,M.disabled,i,r,s),M.append(R,y,S),M.addEventListener("click",()=>a(v)),u.append(M);let w=Ss(f,"g",{class:"chart-pin "+T}),A=m*Math.max(2,8.85-Math.abs(p-b));Ss(w,"path",{class:"chart-leader",d:`M${x} ${b}H${A}L${m*8.85} ${p}H${m*10.4}`}),Ss(w,"circle",{cx:x,cy:b,r:.65}),Ss(w,"text",{x,y:b+.24,"text-anchor":"middle"}).textContent=_+1,M.disabled||(Ss(w,"circle",{cx:x,cy:b,r:1.18,fill:"transparent",stroke:"none"}),w.addEventListener("click",()=>M.click()),M.onfocus=M.onpointerenter=()=>w.classList.add("lit"),M.onblur=M.onpointerleave=()=>w.classList.remove("lit"))}),Ss(f,"path",{class:"chart-position",transform:`translate(${e.x} ${e.z}) rotate(${-t*180/Math.PI})`,d:"M0-.69 .46.51 0 .27-.46.51Z",stroke:"#03121b","stroke-width":.09});let d=document.createElement("div");d.className="chart-key";let h=document.createElement("span");h.textContent="You";let g=document.createElement("span");g.textContent=o?"Lab crossing sealed":"Choose a station to move there.",o&&(g.className="sealed"),d.append(h,g),c.append(l,u,d),n.replaceChildren(c)}function uf(n,e=globalThis.SimGame){return n.scene==="trace"&&n.row===1&&n.index===e.last(1)}function zp(n,e,t,i){let r=(s,o,a)=>[s+"   /   "+Dn[t].name,o,a];if(e==="recorder")return r("02","Recover the signed order","Match the flight recorder to Control\u2019s last seal.");if(e==="rover")return r("03","Power the lab","Use the rover battery. Keep Vesper off the circuit.");if(e==="rail")return r("06","Open the return crossing","Answer Vesper at the window intercom.");switch(n.scene){case"gate":return r("04","Predict the delivery","Which gate will make room for report B?");case"trace":return uf(n)?r("04","Check receivers","Use the Gate console to open the archive."):r("04","Trace the cancellation","Compare both gates in the middle timing trial.");case"proof":return r("05","Verify both inboxes","Match the receipts to the two decisions at event five.");case"contain":case"outcome":return r("07","Recover the last slot","Stop the cancelled report and keep B moving.");case"solved":return t?r("Log "+(i.size+1).toString().padStart(2,"0"),"Read the flight logs",i.size+" of 4 recovered. Follow the story of the missing recording."):["Shift complete","All four logs recovered","Open the log to revisit the final recording."];case"deck":return r("01","Inspect the two reports","Find out what the courier was allowed to send.");case"approved":case"pair":case"extra":return r("01","Test the courier\u2019s orders","Use the training inboxes at Main.");default:return r("01","Check the timing","Try cancelling A before and after release.")}}function ff(n,e,t){return n?n==="main"&&n===e?"Use console":n==="rail"&&t==="rail"?"Answer intercom":n==="rover"&&t===n?"Wire the rover":n==="recorder"&&t===n?"Check recorder":Dn[n].name:""}var M0=0,nd=1,w0=2;var xc=1,E0=2,ar=3,Tr=0,wn=1,rn=2,Lr=0,Ds=1,Gs=2,id=3,rd=4,ih=5,ns=100,S0=101,T0=102,A0=103,R0=104,C0=200,I0=201,rh=202,P0=203,Pl=204,Ll=205,L0=206,D0=207,sh=208,F0=209,U0=210,N0=211,B0=212,k0=213,O0=214,oh=0,ah=1,ch=2,Fs=3,lh=4,hh=5,uh=6,fh=7,dh=0,z0=1,H0=2,Dr=0,V0=1,G0=2,W0=3,q0=4,X0=5,ph=6,Y0=7,Gf="attached",Z0="detached",sd=300,Ws=301,qs=302,mh=303,gh=304,yc=306,kt=1e3,ts=1001,Dl=1002,ri=1003,$0=1004;var _c=1005;var St=1006,vh=1007;var Ft=1008;var Mi=1009,od=1010,ad=1011,qo=1012,xh=1013,Fr=1014,si=1015,cr=1016,yh=1017,_h=1018,Xo=1020,cd=35902,ld=35899,hd=1021,ud=1022,qn=1023,Fo=1026,Yo=1027,bh=1028,bc=1029,lr=1030,Mh=1031;var wh=1033,Mc=33776,wc=33777,Ec=33778,Sc=33779,Eh=35840,Sh=35841,Th=35842,Ah=35843,Rh=36196,Ch=37492,Ih=37496,Ph=37808,Lh=37809,Dh=37810,Fh=37811,Uh=37812,Nh=37813,Bh=37814,kh=37815,Oh=37816,zh=37817,Hh=37818,Vh=37819,Gh=37820,Wh=37821,qh=36492,Xh=36494,Yh=36495,Zh=36283,$h=36284,Kh=36285,Jh=36286;var Va=2300,Fl=2301,Il=2302,Wf=2400,qf=2401,Xf=2402;var K0=3200,fd=3201;var jh=0,J0=1,Ur="",Gt="srgb",Us="srgb-linear",Ga="linear",wt="srgb";var Ls=7680;var Yf=519,j0=512,Q0=513,em=514,dd=515,tm=516,nm=517,im=518,rm=519,Zf=35044,Xs=35048;var pd="300 es",Pi=2e3,Wa=2001;var Ar=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},Fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Hp=1234567,ka=Math.PI/180,Uo=180/Math.PI;function as(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Fn[n&255]+Fn[n>>8&255]+Fn[n>>16&255]+Fn[n>>24&255]+"-"+Fn[e&255]+Fn[e>>8&255]+"-"+Fn[e>>16&15|64]+Fn[e>>24&255]+"-"+Fn[t&63|128]+Fn[t>>8&255]+"-"+Fn[t>>16&255]+Fn[t>>24&255]+Fn[i&255]+Fn[i>>8&255]+Fn[i>>16&255]+Fn[i>>24&255]).toLowerCase()}function lt(n,e,t){return Math.max(e,Math.min(t,n))}function md(n,e){return(n%e+e)%e}function v2(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function x2(n,e,t){return n!==e?(t-n)/(e-n):0}function Oa(n,e,t){return(1-t)*n+t*e}function y2(n,e,t,i){return Oa(n,e,1-Math.exp(-t*i))}function _2(n,e=1){return e-Math.abs(md(n,e*2)-e)}function b2(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function M2(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function w2(n,e){return n+Math.floor(Math.random()*(e-n+1))}function E2(n,e){return n+Math.random()*(e-n)}function S2(n){return n*(.5-Math.random())}function T2(n){n!==void 0&&(Hp=n);let e=Hp+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function A2(n){return n*ka}function R2(n){return n*Uo}function C2(n){return(n&n-1)===0&&n!==0}function I2(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function P2(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function L2(n,e,t,i,r){let s=Math.cos,o=Math.sin,a=s(t/2),c=o(t/2),l=s((e+i)/2),f=o((e+i)/2),u=s((e-i)/2),d=o((e-i)/2),h=s((i-e)/2),g=o((i-e)/2);switch(r){case"XYX":n.set(a*f,c*u,c*d,a*l);break;case"YZY":n.set(c*d,a*f,c*u,a*l);break;case"ZXZ":n.set(c*u,c*d,a*f,a*l);break;case"XZX":n.set(a*f,c*g,c*h,a*l);break;case"YXY":n.set(c*h,a*f,c*g,a*l);break;case"ZYZ":n.set(c*g,c*h,a*f,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Lo(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Gn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var ht={DEG2RAD:ka,RAD2DEG:Uo,generateUUID:as,clamp:lt,euclideanModulo:md,mapLinear:v2,inverseLerp:x2,lerp:Oa,damp:y2,pingpong:_2,smoothstep:b2,smootherstep:M2,randInt:w2,randFloat:E2,randFloatSpread:S2,seededRandom:T2,degToRad:A2,radToDeg:R2,isPowerOfTwo:C2,ceilPowerOfTwo:I2,floorPowerOfTwo:P2,setQuaternionFromProperEuler:L2,normalize:Gn,denormalize:Lo},Ee=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(lt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(lt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Lt=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let c=i[r+0],l=i[r+1],f=i[r+2],u=i[r+3],d=s[o+0],h=s[o+1],g=s[o+2],v=s[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=f,e[t+3]=u;return}if(a===1){e[t+0]=d,e[t+1]=h,e[t+2]=g,e[t+3]=v;return}if(u!==v||c!==d||l!==h||f!==g){let m=1-a,p=c*d+l*h+f*g+u*v,_=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){let b=Math.sqrt(y),M=Math.atan2(b,p*_);m=Math.sin(m*M)/b,a=Math.sin(a*M)/b}let x=a*_;if(c=c*m+d*x,l=l*m+h*x,f=f*m+g*x,u=u*m+v*x,m===1-a){let b=1/Math.sqrt(c*c+l*l+f*f+u*u);c*=b,l*=b,f*=b,u*=b}}e[t]=c,e[t+1]=l,e[t+2]=f,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,r,s,o){let a=i[r],c=i[r+1],l=i[r+2],f=i[r+3],u=s[o],d=s[o+1],h=s[o+2],g=s[o+3];return e[t]=a*g+f*u+c*h-l*d,e[t+1]=c*g+f*d+l*u-a*h,e[t+2]=l*g+f*h+a*d-c*u,e[t+3]=f*g-a*u-c*d-l*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(i/2),f=a(r/2),u=a(s/2),d=c(i/2),h=c(r/2),g=c(s/2);switch(o){case"XYZ":this._x=d*f*u+l*h*g,this._y=l*h*u-d*f*g,this._z=l*f*g+d*h*u,this._w=l*f*u-d*h*g;break;case"YXZ":this._x=d*f*u+l*h*g,this._y=l*h*u-d*f*g,this._z=l*f*g-d*h*u,this._w=l*f*u+d*h*g;break;case"ZXY":this._x=d*f*u-l*h*g,this._y=l*h*u+d*f*g,this._z=l*f*g+d*h*u,this._w=l*f*u-d*h*g;break;case"ZYX":this._x=d*f*u-l*h*g,this._y=l*h*u+d*f*g,this._z=l*f*g-d*h*u,this._w=l*f*u+d*h*g;break;case"YZX":this._x=d*f*u+l*h*g,this._y=l*h*u+d*f*g,this._z=l*f*g-d*h*u,this._w=l*f*u-d*h*g;break;case"XZY":this._x=d*f*u-l*h*g,this._y=l*h*u-d*f*g,this._z=l*f*g+d*h*u,this._w=l*f*u+d*h*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],c=t[9],l=t[2],f=t[6],u=t[10],d=i+a+u;if(d>0){let h=.5/Math.sqrt(d+1);this._w=.25/h,this._x=(f-c)*h,this._y=(s-l)*h,this._z=(o-r)*h}else if(i>a&&i>u){let h=2*Math.sqrt(1+i-a-u);this._w=(f-c)/h,this._x=.25*h,this._y=(r+o)/h,this._z=(s+l)/h}else if(a>u){let h=2*Math.sqrt(1+a-i-u);this._w=(s-l)/h,this._x=(r+o)/h,this._y=.25*h,this._z=(c+f)/h}else{let h=2*Math.sqrt(1+u-i-a);this._w=(o-r)/h,this._x=(s+l)/h,this._y=(c+f)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(lt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,c=t._y,l=t._z,f=t._w;return this._x=i*f+o*a+r*l-s*c,this._y=r*f+o*c+s*a-i*l,this._z=s*f+o*l+i*c-r*a,this._w=o*f-i*a-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+i*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;let c=1-a*a;if(c<=Number.EPSILON){let h=1-t;return this._w=h*o+t*this._w,this._x=h*i+t*this._x,this._y=h*r+t*this._y,this._z=h*s+t*this._z,this.normalize(),this}let l=Math.sqrt(c),f=Math.atan2(l,a),u=Math.sin((1-t)*f)/l,d=Math.sin(t*f)/l;return this._w=o*u+this._w*d,this._x=i*u+this._x*d,this._y=r*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Vp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Vp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*r-a*i),f=2*(a*t-s*r),u=2*(s*i-o*t);return this.x=t+c*l+o*u-a*f,this.y=i+c*f+a*l-s*u,this.z=r+c*u+s*f-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(lt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,c=t.z;return this.x=r*c-s*a,this.y=s*o-i*c,this.z=i*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return df.copy(this).projectOnVector(e),this.sub(df)}reflect(e){return this.sub(df.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(lt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},df=new V,Vp=new Lt,at=class n{constructor(e,t,i,r,s,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,c,l)}set(e,t,i,r,s,o,a,c,l){let f=this.elements;return f[0]=e,f[1]=r,f[2]=a,f[3]=t,f[4]=s,f[5]=c,f[6]=i,f[7]=o,f[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],f=i[4],u=i[7],d=i[2],h=i[5],g=i[8],v=r[0],m=r[3],p=r[6],_=r[1],y=r[4],x=r[7],b=r[2],M=r[5],T=r[8];return s[0]=o*v+a*_+c*b,s[3]=o*m+a*y+c*M,s[6]=o*p+a*x+c*T,s[1]=l*v+f*_+u*b,s[4]=l*m+f*y+u*M,s[7]=l*p+f*x+u*T,s[2]=d*v+h*_+g*b,s[5]=d*m+h*y+g*M,s[8]=d*p+h*x+g*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],f=e[8];return t*o*f-t*a*l-i*s*f+i*a*c+r*s*l-r*o*c}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],f=e[8],u=f*o-a*l,d=a*c-f*s,h=l*s-o*c,g=t*u+i*d+r*h;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=u*v,e[1]=(r*l-f*i)*v,e[2]=(a*i-r*o)*v,e[3]=d*v,e[4]=(f*t-r*c)*v,e[5]=(r*s-a*t)*v,e[6]=h*v,e[7]=(i*c-l*t)*v,e[8]=(o*t-i*s)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){let c=Math.cos(s),l=Math.sin(s);return this.set(i*c,i*l,-i*(c*o+l*a)+o+e,-r*l,r*c,-r*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(pf.makeScale(e,t)),this}rotate(e){return this.premultiply(pf.makeRotation(-e)),this}translate(e,t){return this.premultiply(pf.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},pf=new at;function gd(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function qa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function sm(){let n=qa("canvas");return n.style.display="block",n}var Gp={};function No(n){n in Gp||(Gp[n]=!0,console.warn(n))}function om(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}var Wp=new at().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),qp=new at().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function D2(){let n={enabled:!0,workingColorSpace:Us,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===wt&&(r.r=Sr(r.r),r.g=Sr(r.g),r.b=Sr(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===wt&&(r.r=Do(r.r),r.g=Do(r.g),r.b=Do(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Ur?Ga:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return No("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return No("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Us]:{primaries:e,whitePoint:i,transfer:Ga,toXYZ:Wp,fromXYZ:qp,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Gt},outputColorSpaceConfig:{drawingBufferColorSpace:Gt}},[Gt]:{primaries:e,whitePoint:i,transfer:wt,toXYZ:Wp,fromXYZ:qp,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Gt}}}),n}var gt=D2();function Sr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Do(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var yo,Ul=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{yo===void 0&&(yo=qa("canvas")),yo.width=e.width,yo.height=e.height;let r=yo.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=yo}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=qa("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Sr(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Sr(t[i]/255)*255):t[i]=Sr(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},F2=0,Bo=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:F2++}),this.uuid=as(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(mf(r[o].image)):s.push(mf(r[o]))}else s=mf(r);i.url=s}return t||(e.images[this.uuid]=i),i}};function mf(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ul.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var U2=0,gf=new V,Xn=class n extends Ar{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=ts,r=ts,s=St,o=Ft,a=qn,c=Mi,l=n.DEFAULT_ANISOTROPY,f=Ur){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:U2++}),this.uuid=as(),this.name="",this.source=new Bo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Ee(0,0),this.repeat=new Ee(1,1),this.center=new Ee(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new at,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(gf).x}get height(){return this.source.getSize(gf).y}get depth(){return this.source.getSize(gf).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==sd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case kt:e.x=e.x-Math.floor(e.x);break;case ts:e.x=e.x<0?0:1;break;case Dl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case kt:e.y=e.y-Math.floor(e.y);break;case ts:e.y=e.y<0?0:1;break;case Dl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Xn.DEFAULT_IMAGE=null;Xn.DEFAULT_MAPPING=sd;Xn.DEFAULT_ANISOTROPY=1;var nt=class n{constructor(e=0,t=0,i=0,r=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,c=e.elements,l=c[0],f=c[4],u=c[8],d=c[1],h=c[5],g=c[9],v=c[2],m=c[6],p=c[10];if(Math.abs(f-d)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(f+d)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(l+h+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(l+1)/2,x=(h+1)/2,b=(p+1)/2,M=(f+d)/4,T=(u+v)/4,R=(g+m)/4;return y>x&&y>b?y<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(y),r=M/i,s=T/i):x>b?x<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(x),i=M/r,s=R/r):b<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(b),i=T/s,r=R/s),this.set(i,r,s,t),this}let _=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(d-f)*(d-f));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(u-v)/_,this.z=(d-f)/_,this.w=Math.acos((l+h+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=lt(this.x,e.x,t.x),this.y=lt(this.y,e.y,t.y),this.z=lt(this.z,e.z,t.z),this.w=lt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=lt(this.x,e,t),this.y=lt(this.y,e,t),this.z=lt(this.z,e,t),this.w=lt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(lt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Nl=class extends Ar{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:St,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new nt(0,0,e,t),this.scissorTest=!1,this.viewport=new nt(0,0,e,t);let r={width:e,height:t,depth:i.depth},s=new Xn(r);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:St,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Bo(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},on=class extends Nl{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Xa=class extends Xn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=ri,this.minFilter=ri,this.wrapR=ts,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ya=class extends Xn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=ri,this.minFilter=ri,this.wrapR=ts,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Za=class extends on{constructor(e=1,t=1,i=1,r={}){super(e,t,r),this.isWebGL3DRenderTarget=!0,this.depth=i,this.texture=new Ya(null,e,t,i),this._setTextureOptions(r),this.texture.isRenderTargetTexture=!0}},Wn=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(qi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(qi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=qi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,qi):qi.fromBufferAttribute(s,o),qi.applyMatrix4(e.matrixWorld),this.expandByPoint(qi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),sl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),sl.copy(i.boundingBox)),sl.applyMatrix4(e.matrixWorld),this.union(sl)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,qi),qi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ca),ol.subVectors(this.max,Ca),_o.subVectors(e.a,Ca),bo.subVectors(e.b,Ca),Mo.subVectors(e.c,Ca),Zr.subVectors(bo,_o),$r.subVectors(Mo,bo),Ts.subVectors(_o,Mo);let t=[0,-Zr.z,Zr.y,0,-$r.z,$r.y,0,-Ts.z,Ts.y,Zr.z,0,-Zr.x,$r.z,0,-$r.x,Ts.z,0,-Ts.x,-Zr.y,Zr.x,0,-$r.y,$r.x,0,-Ts.y,Ts.x,0];return!vf(t,_o,bo,Mo,ol)||(t=[1,0,0,0,1,0,0,0,1],!vf(t,_o,bo,Mo,ol))?!1:(al.crossVectors(Zr,$r),t=[al.x,al.y,al.z],vf(t,_o,bo,Mo,ol))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,qi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(qi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(_r[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),_r[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),_r[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),_r[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),_r[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),_r[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),_r[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),_r[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(_r),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},_r=[new V,new V,new V,new V,new V,new V,new V,new V],qi=new V,sl=new Wn,_o=new V,bo=new V,Mo=new V,Zr=new V,$r=new V,Ts=new V,Ca=new V,ol=new V,al=new V,As=new V;function vf(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){As.fromArray(n,s);let a=r.x*Math.abs(As.x)+r.y*Math.abs(As.y)+r.z*Math.abs(As.z),c=e.dot(As),l=t.dot(As),f=i.dot(As);if(Math.max(-Math.max(c,l,f),Math.min(c,l,f))>a)return!1}return!0}var N2=new Wn,Ia=new V,xf=new V,nn=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):N2.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ia.subVectors(e,this.center);let t=Ia.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Ia,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(xf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ia.copy(e.center).add(xf)),this.expandByPoint(Ia.copy(e.center).sub(xf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},br=new V,yf=new V,cl=new V,Kr=new V,_f=new V,ll=new V,bf=new V,$a=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,br)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=br.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(br.copy(this.origin).addScaledVector(this.direction,t),br.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){yf.copy(e).add(t).multiplyScalar(.5),cl.copy(t).sub(e).normalize(),Kr.copy(this.origin).sub(yf);let s=e.distanceTo(t)*.5,o=-this.direction.dot(cl),a=Kr.dot(this.direction),c=-Kr.dot(cl),l=Kr.lengthSq(),f=Math.abs(1-o*o),u,d,h,g;if(f>0)if(u=o*c-a,d=o*a-c,g=s*f,u>=0)if(d>=-g)if(d<=g){let v=1/f;u*=v,d*=v,h=u*(u+o*d+2*a)+d*(o*u+d+2*c)+l}else d=s,u=Math.max(0,-(o*d+a)),h=-u*u+d*(d+2*c)+l;else d=-s,u=Math.max(0,-(o*d+a)),h=-u*u+d*(d+2*c)+l;else d<=-g?(u=Math.max(0,-(-o*s+a)),d=u>0?-s:Math.min(Math.max(-s,-c),s),h=-u*u+d*(d+2*c)+l):d<=g?(u=0,d=Math.min(Math.max(-s,-c),s),h=d*(d+2*c)+l):(u=Math.max(0,-(o*s+a)),d=u>0?s:Math.min(Math.max(-s,-c),s),h=-u*u+d*(d+2*c)+l);else d=o>0?-s:s,u=Math.max(0,-(o*d+a)),h=-u*u+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(yf).addScaledVector(cl,d),h}intersectSphere(e,t){br.subVectors(e.center,this.origin);let i=br.dot(this.direction),r=br.dot(br)-i*i,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,c,l=1/this.direction.x,f=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(i=(e.min.x-d.x)*l,r=(e.max.x-d.x)*l):(i=(e.max.x-d.x)*l,r=(e.min.x-d.x)*l),f>=0?(s=(e.min.y-d.y)*f,o=(e.max.y-d.y)*f):(s=(e.max.y-d.y)*f,o=(e.min.y-d.y)*f),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),u>=0?(a=(e.min.z-d.z)*u,c=(e.max.z-d.z)*u):(a=(e.max.z-d.z)*u,c=(e.min.z-d.z)*u),i>c||a>r)||((a>i||i!==i)&&(i=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,br)!==null}intersectTriangle(e,t,i,r,s){_f.subVectors(t,e),ll.subVectors(i,e),bf.crossVectors(_f,ll);let o=this.direction.dot(bf),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Kr.subVectors(this.origin,e);let c=a*this.direction.dot(ll.crossVectors(Kr,ll));if(c<0)return null;let l=a*this.direction.dot(_f.cross(Kr));if(l<0||c+l>o)return null;let f=-a*Kr.dot(bf);return f<0?null:this.at(f/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Oe=class n{constructor(e,t,i,r,s,o,a,c,l,f,u,d,h,g,v,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,c,l,f,u,d,h,g,v,m)}set(e,t,i,r,s,o,a,c,l,f,u,d,h,g,v,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=r,p[1]=s,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=f,p[10]=u,p[14]=d,p[3]=h,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,r=1/wo.setFromMatrixColumn(e,0).length(),s=1/wo.setFromMatrixColumn(e,1).length(),o=1/wo.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(r),l=Math.sin(r),f=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let d=o*f,h=o*u,g=a*f,v=a*u;t[0]=c*f,t[4]=-c*u,t[8]=l,t[1]=h+g*l,t[5]=d-v*l,t[9]=-a*c,t[2]=v-d*l,t[6]=g+h*l,t[10]=o*c}else if(e.order==="YXZ"){let d=c*f,h=c*u,g=l*f,v=l*u;t[0]=d+v*a,t[4]=g*a-h,t[8]=o*l,t[1]=o*u,t[5]=o*f,t[9]=-a,t[2]=h*a-g,t[6]=v+d*a,t[10]=o*c}else if(e.order==="ZXY"){let d=c*f,h=c*u,g=l*f,v=l*u;t[0]=d-v*a,t[4]=-o*u,t[8]=g+h*a,t[1]=h+g*a,t[5]=o*f,t[9]=v-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let d=o*f,h=o*u,g=a*f,v=a*u;t[0]=c*f,t[4]=g*l-h,t[8]=d*l+v,t[1]=c*u,t[5]=v*l+d,t[9]=h*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let d=o*c,h=o*l,g=a*c,v=a*l;t[0]=c*f,t[4]=v-d*u,t[8]=g*u+h,t[1]=u,t[5]=o*f,t[9]=-a*f,t[2]=-l*f,t[6]=h*u+g,t[10]=d-v*u}else if(e.order==="XZY"){let d=o*c,h=o*l,g=a*c,v=a*l;t[0]=c*f,t[4]=-u,t[8]=l*f,t[1]=d*u+v,t[5]=o*f,t[9]=h*u-g,t[2]=g*u-h,t[6]=a*f,t[10]=v*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(B2,e,k2)}lookAt(e,t,i){let r=this.elements;return xi.subVectors(e,t),xi.lengthSq()===0&&(xi.z=1),xi.normalize(),Jr.crossVectors(i,xi),Jr.lengthSq()===0&&(Math.abs(i.z)===1?xi.x+=1e-4:xi.z+=1e-4,xi.normalize(),Jr.crossVectors(i,xi)),Jr.normalize(),hl.crossVectors(xi,Jr),r[0]=Jr.x,r[4]=hl.x,r[8]=xi.x,r[1]=Jr.y,r[5]=hl.y,r[9]=xi.y,r[2]=Jr.z,r[6]=hl.z,r[10]=xi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],f=i[1],u=i[5],d=i[9],h=i[13],g=i[2],v=i[6],m=i[10],p=i[14],_=i[3],y=i[7],x=i[11],b=i[15],M=r[0],T=r[4],R=r[8],S=r[12],w=r[1],A=r[5],E=r[9],C=r[13],I=r[2],L=r[6],D=r[10],k=r[14],U=r[3],G=r[7],F=r[11],O=r[15];return s[0]=o*M+a*w+c*I+l*U,s[4]=o*T+a*A+c*L+l*G,s[8]=o*R+a*E+c*D+l*F,s[12]=o*S+a*C+c*k+l*O,s[1]=f*M+u*w+d*I+h*U,s[5]=f*T+u*A+d*L+h*G,s[9]=f*R+u*E+d*D+h*F,s[13]=f*S+u*C+d*k+h*O,s[2]=g*M+v*w+m*I+p*U,s[6]=g*T+v*A+m*L+p*G,s[10]=g*R+v*E+m*D+p*F,s[14]=g*S+v*C+m*k+p*O,s[3]=_*M+y*w+x*I+b*U,s[7]=_*T+y*A+x*L+b*G,s[11]=_*R+y*E+x*D+b*F,s[15]=_*S+y*C+x*k+b*O,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],c=e[9],l=e[13],f=e[2],u=e[6],d=e[10],h=e[14],g=e[3],v=e[7],m=e[11],p=e[15];return g*(+s*c*u-r*l*u-s*a*d+i*l*d+r*a*h-i*c*h)+v*(+t*c*h-t*l*d+s*o*d-r*o*h+r*l*f-s*c*f)+m*(+t*l*u-t*a*h-s*o*u+i*o*h+s*a*f-i*l*f)+p*(-r*a*f-t*c*u+t*a*d+r*o*u-i*o*d+i*c*f)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],f=e[8],u=e[9],d=e[10],h=e[11],g=e[12],v=e[13],m=e[14],p=e[15],_=u*m*l-v*d*l+v*c*h-a*m*h-u*c*p+a*d*p,y=g*d*l-f*m*l-g*c*h+o*m*h+f*c*p-o*d*p,x=f*v*l-g*u*l+g*a*h-o*v*h-f*a*p+o*u*p,b=g*u*c-f*v*c-g*a*d+o*v*d+f*a*m-o*u*m,M=t*_+i*y+r*x+s*b;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/M;return e[0]=_*T,e[1]=(v*d*s-u*m*s-v*r*h+i*m*h+u*r*p-i*d*p)*T,e[2]=(a*m*s-v*c*s+v*r*l-i*m*l-a*r*p+i*c*p)*T,e[3]=(u*c*s-a*d*s-u*r*l+i*d*l+a*r*h-i*c*h)*T,e[4]=y*T,e[5]=(f*m*s-g*d*s+g*r*h-t*m*h-f*r*p+t*d*p)*T,e[6]=(g*c*s-o*m*s-g*r*l+t*m*l+o*r*p-t*c*p)*T,e[7]=(o*d*s-f*c*s+f*r*l-t*d*l-o*r*h+t*c*h)*T,e[8]=x*T,e[9]=(g*u*s-f*v*s-g*i*h+t*v*h+f*i*p-t*u*p)*T,e[10]=(o*v*s-g*a*s+g*i*l-t*v*l-o*i*p+t*a*p)*T,e[11]=(f*a*s-o*u*s-f*i*l+t*u*l+o*i*h-t*a*h)*T,e[12]=b*T,e[13]=(f*v*r-g*u*r+g*i*d-t*v*d-f*i*m+t*u*m)*T,e[14]=(g*a*r-o*v*r-g*i*c+t*v*c+o*i*m-t*a*m)*T,e[15]=(o*u*r-f*a*r+f*i*c-t*u*c-o*i*d+t*a*d)*T,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,c=e.z,l=s*o,f=s*a;return this.set(l*o+i,l*a-r*c,l*c+r*a,0,l*a+r*c,f*a+i,f*c-r*o,0,l*c-r*a,f*c+r*o,s*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,o=t._y,a=t._z,c=t._w,l=s+s,f=o+o,u=a+a,d=s*l,h=s*f,g=s*u,v=o*f,m=o*u,p=a*u,_=c*l,y=c*f,x=c*u,b=i.x,M=i.y,T=i.z;return r[0]=(1-(v+p))*b,r[1]=(h+x)*b,r[2]=(g-y)*b,r[3]=0,r[4]=(h-x)*M,r[5]=(1-(d+p))*M,r[6]=(m+_)*M,r[7]=0,r[8]=(g+y)*T,r[9]=(m-_)*T,r[10]=(1-(d+v))*T,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements,s=wo.set(r[0],r[1],r[2]).length(),o=wo.set(r[4],r[5],r[6]).length(),a=wo.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Xi.copy(this);let l=1/s,f=1/o,u=1/a;return Xi.elements[0]*=l,Xi.elements[1]*=l,Xi.elements[2]*=l,Xi.elements[4]*=f,Xi.elements[5]*=f,Xi.elements[6]*=f,Xi.elements[8]*=u,Xi.elements[9]*=u,Xi.elements[10]*=u,t.setFromRotationMatrix(Xi),i.x=s,i.y=o,i.z=a,this}makePerspective(e,t,i,r,s,o,a=Pi,c=!1){let l=this.elements,f=2*s/(t-e),u=2*s/(i-r),d=(t+e)/(t-e),h=(i+r)/(i-r),g,v;if(c)g=s/(o-s),v=o*s/(o-s);else if(a===Pi)g=-(o+s)/(o-s),v=-2*o*s/(o-s);else if(a===Wa)g=-o/(o-s),v=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=f,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=h,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=Pi,c=!1){let l=this.elements,f=2/(t-e),u=2/(i-r),d=-(t+e)/(t-e),h=-(i+r)/(i-r),g,v;if(c)g=1/(o-s),v=o/(o-s);else if(a===Pi)g=-2/(o-s),v=-(o+s)/(o-s);else if(a===Wa)g=-1/(o-s),v=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=f,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=h,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},wo=new V,Xi=new Oe,B2=new V(0,0,0),k2=new V(1,1,1),Jr=new V,hl=new V,xi=new V,Xp=new Oe,Yp=new Lt,Qt=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],f=r[9],u=r[2],d=r[6],h=r[10];switch(t){case"XYZ":this._y=Math.asin(lt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-f,h),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-lt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(a,h),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(lt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,h),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-lt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,h),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(lt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,l),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,h));break;case"XZY":this._z=Math.asin(-lt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-f,h),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Xp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Xp,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Yp.setFromEuler(this),this.setFromQuaternion(Yp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Qt.DEFAULT_ORDER="XYZ";var Ka=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},O2=0,Zp=new V,Eo=new Lt,Mr=new Oe,ul=new V,Pa=new V,z2=new V,H2=new Lt,$p=new V(1,0,0),Kp=new V(0,1,0),Jp=new V(0,0,1),jp={type:"added"},V2={type:"removed"},So={type:"childadded",child:null},Mf={type:"childremoved",child:null},an=class n extends Ar{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:O2++}),this.uuid=as(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new V,t=new Qt,i=new Lt,r=new V(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Oe},normalMatrix:{value:new at}}),this.matrix=new Oe,this.matrixWorld=new Oe,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ka,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Eo.setFromAxisAngle(e,t),this.quaternion.multiply(Eo),this}rotateOnWorldAxis(e,t){return Eo.setFromAxisAngle(e,t),this.quaternion.premultiply(Eo),this}rotateX(e){return this.rotateOnAxis($p,e)}rotateY(e){return this.rotateOnAxis(Kp,e)}rotateZ(e){return this.rotateOnAxis(Jp,e)}translateOnAxis(e,t){return Zp.copy(e).applyQuaternion(this.quaternion),this.position.add(Zp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis($p,e)}translateY(e){return this.translateOnAxis(Kp,e)}translateZ(e){return this.translateOnAxis(Jp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Mr.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?ul.copy(e):ul.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Pa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Mr.lookAt(Pa,ul,this.up):Mr.lookAt(ul,Pa,this.up),this.quaternion.setFromRotationMatrix(Mr),r&&(Mr.extractRotation(r.matrixWorld),Eo.setFromRotationMatrix(Mr),this.quaternion.premultiply(Eo.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(jp),So.child=e,this.dispatchEvent(So),So.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(V2),Mf.child=e,this.dispatchEvent(Mf),Mf.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Mr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Mr.multiply(e.parent.matrixWorld)),e.applyMatrix4(Mr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(jp),So.child=e,this.dispatchEvent(So),So.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pa,e,z2),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Pa,H2,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,f=c.length;l<f;l++){let u=c[l];s(e.shapes,u)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(e.materials,this.material[c]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];r.animations.push(s(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),f=o(e.images),u=o(e.shapes),d=o(e.skeletons),h=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),f.length>0&&(i.images=f),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),h.length>0&&(i.animations=h),g.length>0&&(i.nodes=g)}return i.object=r,i;function o(a){let c=[];for(let l in a){let f=a[l];delete f.metadata,c.push(f)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};an.DEFAULT_UP=new V(0,1,0);an.DEFAULT_MATRIX_AUTO_UPDATE=!0;an.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Yi=new V,wr=new V,wf=new V,Er=new V,To=new V,Ao=new V,Qp=new V,Ef=new V,Sf=new V,Tf=new V,Af=new nt,Rf=new nt,Cf=new nt,es=class n{constructor(e=new V,t=new V,i=new V){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Yi.subVectors(e,t),r.cross(Yi);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Yi.subVectors(r,t),wr.subVectors(i,t),wf.subVectors(e,t);let o=Yi.dot(Yi),a=Yi.dot(wr),c=Yi.dot(wf),l=wr.dot(wr),f=wr.dot(wf),u=o*l-a*a;if(u===0)return s.set(0,0,0),null;let d=1/u,h=(l*c-a*f)*d,g=(o*f-a*c)*d;return s.set(1-h-g,g,h)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,Er)===null?!1:Er.x>=0&&Er.y>=0&&Er.x+Er.y<=1}static getInterpolation(e,t,i,r,s,o,a,c){return this.getBarycoord(e,t,i,r,Er)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Er.x),c.addScaledVector(o,Er.y),c.addScaledVector(a,Er.z),c)}static getInterpolatedAttribute(e,t,i,r,s,o){return Af.setScalar(0),Rf.setScalar(0),Cf.setScalar(0),Af.fromBufferAttribute(e,t),Rf.fromBufferAttribute(e,i),Cf.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Af,s.x),o.addScaledVector(Rf,s.y),o.addScaledVector(Cf,s.z),o}static isFrontFacing(e,t,i,r){return Yi.subVectors(i,t),wr.subVectors(e,t),Yi.cross(wr).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Yi.subVectors(this.c,this.b),wr.subVectors(this.a,this.b),Yi.cross(wr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,o,a;To.subVectors(r,i),Ao.subVectors(s,i),Ef.subVectors(e,i);let c=To.dot(Ef),l=Ao.dot(Ef);if(c<=0&&l<=0)return t.copy(i);Sf.subVectors(e,r);let f=To.dot(Sf),u=Ao.dot(Sf);if(f>=0&&u<=f)return t.copy(r);let d=c*u-f*l;if(d<=0&&c>=0&&f<=0)return o=c/(c-f),t.copy(i).addScaledVector(To,o);Tf.subVectors(e,s);let h=To.dot(Tf),g=Ao.dot(Tf);if(g>=0&&h<=g)return t.copy(s);let v=h*l-c*g;if(v<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(i).addScaledVector(Ao,a);let m=f*g-h*u;if(m<=0&&u-f>=0&&h-g>=0)return Qp.subVectors(s,r),a=(u-f)/(u-f+(h-g)),t.copy(r).addScaledVector(Qp,a);let p=1/(m+v+d);return o=v*p,a=d*p,t.copy(i).addScaledVector(To,o).addScaledVector(Ao,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},am={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},jr={h:0,s:0,l:0},fl={h:0,s:0,l:0};function If(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Ne=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Gt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,gt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=gt.workingColorSpace){return this.r=e,this.g=t,this.b=i,gt.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=gt.workingColorSpace){if(e=md(e,1),t=lt(t,0,1),i=lt(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=If(o,s,e+1/3),this.g=If(o,s,e),this.b=If(o,s,e-1/3)}return gt.colorSpaceToWorking(this,r),this}setStyle(e,t=Gt){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Gt){let i=am[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Sr(e.r),this.g=Sr(e.g),this.b=Sr(e.b),this}copyLinearToSRGB(e){return this.r=Do(e.r),this.g=Do(e.g),this.b=Do(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Gt){return gt.workingToColorSpace(Un.copy(this),e),Math.round(lt(Un.r*255,0,255))*65536+Math.round(lt(Un.g*255,0,255))*256+Math.round(lt(Un.b*255,0,255))}getHexString(e=Gt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=gt.workingColorSpace){gt.workingToColorSpace(Un.copy(this),t);let i=Un.r,r=Un.g,s=Un.b,o=Math.max(i,r,s),a=Math.min(i,r,s),c,l,f=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=f<=.5?u/(o+a):u/(2-o-a),o){case i:c=(r-s)/u+(r<s?6:0);break;case r:c=(s-i)/u+2;break;case s:c=(i-r)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=f,e}getRGB(e,t=gt.workingColorSpace){return gt.workingToColorSpace(Un.copy(this),t),e.r=Un.r,e.g=Un.g,e.b=Un.b,e}getStyle(e=Gt){gt.workingToColorSpace(Un.copy(this),e);let t=Un.r,i=Un.g,r=Un.b;return e!==Gt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(jr),this.setHSL(jr.h+e,jr.s+t,jr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(jr),e.getHSL(fl);let i=Oa(jr.h,fl.h,t),r=Oa(jr.s,fl.s,t),s=Oa(jr.l,fl.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Un=new Ne;Ne.NAMES=am;var G2=0,Rr=class extends Ar{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:G2++}),this.uuid=as(),this.name="",this.type="Material",this.blending=Ds,this.side=Tr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Pl,this.blendDst=Ll,this.blendEquation=ns,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ne(0,0,0),this.blendAlpha=0,this.depthFunc=Fs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Yf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ls,this.stencilZFail=Ls,this.stencilZPass=Ls,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ds&&(i.blending=this.blending),this.side!==Tr&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Pl&&(i.blendSrc=this.blendSrc),this.blendDst!==Ll&&(i.blendDst=this.blendDst),this.blendEquation!==ns&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Fs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Yf&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ls&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ls&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ls&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let o=[];for(let a in s){let c=s[a];delete c.metadata,o.push(c)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},_n=class extends Rr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qt,this.combine=dh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var tn=new V,dl=new Ee,W2=0,et=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:W2++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Zf,this.updateRanges=[],this.gpuType=si,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)dl.fromBufferAttribute(this,t),dl.applyMatrix3(e),this.setXY(t,dl.x,dl.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)tn.fromBufferAttribute(this,t),tn.applyMatrix3(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)tn.fromBufferAttribute(this,t),tn.applyMatrix4(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)tn.fromBufferAttribute(this,t),tn.applyNormalMatrix(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)tn.fromBufferAttribute(this,t),tn.transformDirection(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Lo(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Gn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Lo(t,this.array)),t}setX(e,t){return this.normalized&&(t=Gn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Lo(t,this.array)),t}setY(e,t){return this.normalized&&(t=Gn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Lo(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Gn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Lo(t,this.array)),t}setW(e,t){return this.normalized&&(t=Gn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Gn(t,this.array),i=Gn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=Gn(t,this.array),i=Gn(i,this.array),r=Gn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=Gn(t,this.array),i=Gn(i,this.array),r=Gn(r,this.array),s=Gn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Zf&&(e.usage=this.usage),e}};var ko=class extends et{constructor(e,t,i){super(new Uint8Array(e),t,i)}};var Ja=class extends et{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var ja=class extends et{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Le=class extends et{constructor(e,t,i){super(new Float32Array(e),t,i)}},q2=0,Ci=new Oe,Pf=new an,Ro=new V,yi=new Wn,La=new Wn,pn=new V,Ye=class n extends Ar{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:q2++}),this.uuid=as(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(gd(e)?ja:Ja)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new at().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ci.makeRotationFromQuaternion(e),this.applyMatrix4(Ci),this}rotateX(e){return Ci.makeRotationX(e),this.applyMatrix4(Ci),this}rotateY(e){return Ci.makeRotationY(e),this.applyMatrix4(Ci),this}rotateZ(e){return Ci.makeRotationZ(e),this.applyMatrix4(Ci),this}translate(e,t,i){return Ci.makeTranslation(e,t,i),this.applyMatrix4(Ci),this}scale(e,t,i){return Ci.makeScale(e,t,i),this.applyMatrix4(Ci),this}lookAt(e){return Pf.lookAt(e),Pf.updateMatrix(),this.applyMatrix4(Pf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ro).negate(),this.translate(Ro.x,Ro.y,Ro.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Le(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Wn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];yi.setFromBufferAttribute(s),this.morphTargetsRelative?(pn.addVectors(this.boundingBox.min,yi.min),this.boundingBox.expandByPoint(pn),pn.addVectors(this.boundingBox.max,yi.max),this.boundingBox.expandByPoint(pn)):(this.boundingBox.expandByPoint(yi.min),this.boundingBox.expandByPoint(yi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new nn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(e){let i=this.boundingSphere.center;if(yi.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];La.setFromBufferAttribute(a),this.morphTargetsRelative?(pn.addVectors(yi.min,La.min),yi.expandByPoint(pn),pn.addVectors(yi.max,La.max),yi.expandByPoint(pn)):(yi.expandByPoint(La.min),yi.expandByPoint(La.max))}yi.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)pn.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(pn));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],c=this.morphTargetsRelative;for(let l=0,f=a.count;l<f;l++)pn.fromBufferAttribute(a,l),c&&(Ro.fromBufferAttribute(e,l),pn.add(Ro)),r=Math.max(r,i.distanceToSquared(pn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new et(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let R=0;R<i.count;R++)a[R]=new V,c[R]=new V;let l=new V,f=new V,u=new V,d=new Ee,h=new Ee,g=new Ee,v=new V,m=new V;function p(R,S,w){l.fromBufferAttribute(i,R),f.fromBufferAttribute(i,S),u.fromBufferAttribute(i,w),d.fromBufferAttribute(s,R),h.fromBufferAttribute(s,S),g.fromBufferAttribute(s,w),f.sub(l),u.sub(l),h.sub(d),g.sub(d);let A=1/(h.x*g.y-g.x*h.y);isFinite(A)&&(v.copy(f).multiplyScalar(g.y).addScaledVector(u,-h.y).multiplyScalar(A),m.copy(u).multiplyScalar(h.x).addScaledVector(f,-g.x).multiplyScalar(A),a[R].add(v),a[S].add(v),a[w].add(v),c[R].add(m),c[S].add(m),c[w].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let R=0,S=_.length;R<S;++R){let w=_[R],A=w.start,E=w.count;for(let C=A,I=A+E;C<I;C+=3)p(e.getX(C+0),e.getX(C+1),e.getX(C+2))}let y=new V,x=new V,b=new V,M=new V;function T(R){b.fromBufferAttribute(r,R),M.copy(b);let S=a[R];y.copy(S),y.sub(b.multiplyScalar(b.dot(S))).normalize(),x.crossVectors(M,S);let A=x.dot(c[R])<0?-1:1;o.setXYZW(R,y.x,y.y,y.z,A)}for(let R=0,S=_.length;R<S;++R){let w=_[R],A=w.start,E=w.count;for(let C=A,I=A+E;C<I;C+=3)T(e.getX(C+0)),T(e.getX(C+1)),T(e.getX(C+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new et(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,h=i.count;d<h;d++)i.setXYZ(d,0,0,0);let r=new V,s=new V,o=new V,a=new V,c=new V,l=new V,f=new V,u=new V;if(e)for(let d=0,h=e.count;d<h;d+=3){let g=e.getX(d+0),v=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,v),o.fromBufferAttribute(t,m),f.subVectors(o,s),u.subVectors(r,s),f.cross(u),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,v),l.fromBufferAttribute(i,m),a.add(f),c.add(f),l.add(f),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(v,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,h=t.count;d<h;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),f.subVectors(o,s),u.subVectors(r,s),f.cross(u),i.setXYZ(d+0,f.x,f.y,f.z),i.setXYZ(d+1,f.x,f.y,f.z),i.setXYZ(d+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)pn.fromBufferAttribute(e,t),pn.normalize(),e.setXYZ(t,pn.x,pn.y,pn.z)}toNonIndexed(){function e(a,c){let l=a.array,f=a.itemSize,u=a.normalized,d=new l.constructor(c.length*f),h=0,g=0;for(let v=0,m=c.length;v<m;v++){a.isInterleavedBufferAttribute?h=c[v]*a.data.stride+a.offset:h=c[v]*f;for(let p=0;p<f;p++)d[g++]=l[h++]}return new et(d,f,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let a in r){let c=r[a],l=e(c,i);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let c=[],l=s[a];for(let f=0,u=l.length;f<u;f++){let d=l[f],h=e(d,i);c.push(h)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let r={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],f=[];for(let u=0,d=l.length;u<d;u++){let h=l[u];f.push(h.toJSON(e.data))}f.length>0&&(r[c]=f,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let l in r){let f=r[l];this.setAttribute(l,f.clone(t))}let s=e.morphAttributes;for(let l in s){let f=[],u=s[l];for(let d=0,h=u.length;d<h;d++)f.push(u[d].clone(t));this.morphAttributes[l]=f}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,f=o.length;l<f;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},e0=new Oe,Rs=new $a,pl=new nn,t0=new V,ml=new V,gl=new V,vl=new V,Lf=new V,xl=new V,n0=new V,yl=new V,Ve=class extends an{constructor(e=new Ye,t=new _n){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){xl.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let f=a[c],u=s[c];f!==0&&(Lf.fromBufferAttribute(u,e),o?xl.addScaledVector(Lf,f):xl.addScaledVector(Lf.sub(t),f))}t.add(xl)}return t}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),pl.copy(i.boundingSphere),pl.applyMatrix4(s),Rs.copy(e.ray).recast(e.near),!(pl.containsPoint(Rs.origin)===!1&&(Rs.intersectSphere(pl,t0)===null||Rs.origin.distanceToSquared(t0)>(e.far-e.near)**2))&&(e0.copy(s).invert(),Rs.copy(e.ray).applyMatrix4(e0),!(i.boundingBox!==null&&Rs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Rs)))}_computeIntersections(e,t,i){let r,s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,f=s.attributes.uv1,u=s.attributes.normal,d=s.groups,h=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){let m=d[g],p=o[m.materialIndex],_=Math.max(m.start,h.start),y=Math.min(a.count,Math.min(m.start+m.count,h.start+h.count));for(let x=_,b=y;x<b;x+=3){let M=a.getX(x),T=a.getX(x+1),R=a.getX(x+2);r=_l(this,p,e,i,l,f,u,M,T,R),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,h.start),v=Math.min(a.count,h.start+h.count);for(let m=g,p=v;m<p;m+=3){let _=a.getX(m),y=a.getX(m+1),x=a.getX(m+2);r=_l(this,o,e,i,l,f,u,_,y,x),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){let m=d[g],p=o[m.materialIndex],_=Math.max(m.start,h.start),y=Math.min(c.count,Math.min(m.start+m.count,h.start+h.count));for(let x=_,b=y;x<b;x+=3){let M=x,T=x+1,R=x+2;r=_l(this,p,e,i,l,f,u,M,T,R),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,h.start),v=Math.min(c.count,h.start+h.count);for(let m=g,p=v;m<p;m+=3){let _=m,y=m+1,x=m+2;r=_l(this,o,e,i,l,f,u,_,y,x),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};function X2(n,e,t,i,r,s,o,a){let c;if(e.side===wn?c=i.intersectTriangle(o,s,r,!0,a):c=i.intersectTriangle(r,s,o,e.side===Tr,a),c===null)return null;yl.copy(a),yl.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(yl);return l<t.near||l>t.far?null:{distance:l,point:yl.clone(),object:n}}function _l(n,e,t,i,r,s,o,a,c,l){n.getVertexPosition(a,ml),n.getVertexPosition(c,gl),n.getVertexPosition(l,vl);let f=X2(n,e,t,i,ml,gl,vl,n0);if(f){let u=new V;es.getBarycoord(n0,ml,gl,vl,u),r&&(f.uv=es.getInterpolatedAttribute(r,a,c,l,u,new Ee)),s&&(f.uv1=es.getInterpolatedAttribute(s,a,c,l,u,new Ee)),o&&(f.normal=es.getInterpolatedAttribute(o,a,c,l,u,new V),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new V,materialIndex:0};es.getNormal(ml,gl,vl,d.normal),f.face=d,f.barycoord=u}return f}var dt=class n extends Ye{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let c=[],l=[],f=[],u=[],d=0,h=0;g("z","y","x",-1,-1,i,t,e,o,s,0),g("z","y","x",1,-1,i,t,-e,o,s,1),g("x","z","y",1,1,e,i,t,r,o,2),g("x","z","y",1,-1,e,i,-t,r,o,3),g("x","y","z",1,-1,e,t,i,r,s,4),g("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(c),this.setAttribute("position",new Le(l,3)),this.setAttribute("normal",new Le(f,3)),this.setAttribute("uv",new Le(u,2));function g(v,m,p,_,y,x,b,M,T,R,S){let w=x/T,A=b/R,E=x/2,C=b/2,I=M/2,L=T+1,D=R+1,k=0,U=0,G=new V;for(let F=0;F<D;F++){let O=F*A-C;for(let Y=0;Y<L;Y++){let j=Y*w-E;G[v]=j*_,G[m]=O*y,G[p]=I,l.push(G.x,G.y,G.z),G[v]=0,G[m]=0,G[p]=M>0?1:-1,f.push(G.x,G.y,G.z),u.push(Y/T),u.push(1-F/R),k+=1}}for(let F=0;F<R;F++)for(let O=0;O<T;O++){let Y=d+O+L*F,j=d+O+L*(F+1),re=d+(O+1)+L*(F+1),he=d+(O+1)+L*F;c.push(Y,j,he),c.push(j,re,he),U+=6}a.addGroup(h,U,S),h+=U,d+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Ys(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function kn(n){let e={};for(let t=0;t<n.length;t++){let i=Ys(n[t]);for(let r in i)e[r]=i[r]}return e}function Y2(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function vd(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:gt.workingColorSpace}var Qh={clone:Ys,merge:kn},Z2=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,$2=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,xt=class extends Rr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Z2,this.fragmentShader=$2,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ys(e.uniforms),this.uniformsGroups=Y2(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Ns=class extends an{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Oe,this.projectionMatrix=new Oe,this.projectionMatrixInverse=new Oe,this.coordinateSystem=Pi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Qr=new V,i0=new Ee,r0=new Ee,Kt=class extends Ns{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Uo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ka*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Uo*2*Math.atan(Math.tan(ka*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Qr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Qr.x,Qr.y).multiplyScalar(-e/Qr.z),Qr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Qr.x,Qr.y).multiplyScalar(-e/Qr.z)}getViewSize(e,t){return this.getViewBounds(e,i0,r0),t.subVectors(r0,i0)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ka*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,t-=o.offsetY*i/l,r*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Co=-90,Io=1,Bl=class extends an{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Kt(Co,Io,e,t);r.layers=this.layers,this.add(r);let s=new Kt(Co,Io,e,t);s.layers=this.layers,this.add(s);let o=new Kt(Co,Io,e,t);o.layers=this.layers,this.add(o);let a=new Kt(Co,Io,e,t);a.layers=this.layers,this.add(a);let c=new Kt(Co,Io,e,t);c.layers=this.layers,this.add(c);let l=new Kt(Co,Io,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,c]=t;for(let l of t)this.remove(l);if(e===Pi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Wa)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,c,l,f]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,o),e.setRenderTarget(i,2,r),e.render(t,a),e.setRenderTarget(i,3,r),e.render(t,c),e.setRenderTarget(i,4,r),e.render(t,l),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,r),e.render(t,f),e.setRenderTarget(u,d,h),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Qa=class extends Xn{constructor(e=[],t=Ws,i,r,s,o,a,c,l,f){super(e,t,i,r,s,o,a,c,l,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},kl=class extends on{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Qa(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new dt(5,5,5),s=new xt({name:"CubemapFromEquirect",uniforms:Ys(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:wn,blending:Lr});s.uniforms.tEquirect.value=t;let o=new Ve(r,s),a=t.minFilter;return t.minFilter===Ft&&(t.minFilter=St),new Bl(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}},vt=class extends an{constructor(){super(),this.isGroup=!0,this.type="Group"}},K2={type:"move"},Oo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new vt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new vt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new vt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,i),p=this._getHandJoint(l,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let f=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=f.position.distanceTo(u.position),h=.02,g=.005;l.inputState.pinching&&d>h+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=h-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(K2)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new vt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}};var Zi=class extends an{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Qt,this.environmentIntensity=1,this.environmentRotation=new Qt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var s0=new V,o0=new nt,a0=new nt,J2=new V,c0=new Oe,bl=new V,Df=new nn,l0=new Oe,Ff=new $a,ec=class extends Ve{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Gf,this.bindMatrix=new Oe,this.bindMatrixInverse=new Oe,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Wn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,bl),this.boundingBox.expandByPoint(bl)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new nn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,bl),this.boundingSphere.expandByPoint(bl)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let i=this.material,r=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Df.copy(this.boundingSphere),Df.applyMatrix4(r),e.ray.intersectsSphere(Df)!==!1&&(l0.copy(r).invert(),Ff.copy(e.ray).applyMatrix4(l0),!(this.boundingBox!==null&&Ff.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Ff)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new nt,t=this.geometry.attributes.skinWeight;for(let i=0,r=t.count;i<r;i++){e.fromBufferAttribute(t,i);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Gf?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Z0?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,r=this.geometry;o0.fromBufferAttribute(r.attributes.skinIndex,e),a0.fromBufferAttribute(r.attributes.skinWeight,e),s0.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){let o=a0.getComponent(s);if(o!==0){let a=o0.getComponent(s);c0.multiplyMatrices(i.bones[a].matrixWorld,i.boneInverses[a]),t.addScaledVector(J2.copy(s0).applyMatrix4(c0),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},zo=class extends an{constructor(){super(),this.isBone=!0,this.type="Bone"}},qt=class extends Xn{constructor(e=null,t=1,i=1,r,s,o,a,c,l=ri,f=ri,u,d){super(null,o,a,c,l,f,r,s,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},h0=new Oe,j2=new Oe,tc=class n{constructor(e=[],t=[]){this.uuid=as(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,r=this.bones.length;i<r;i++)this.boneInverses.push(new Oe)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new Oe;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,r=this.boneTexture;for(let s=0,o=e.length;s<o;s++){let a=e[s]?e[s].matrixWorld:j2;h0.multiplyMatrices(a,t[s]),h0.toArray(i,s*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new qt(t,e,e,qn,si);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,r=e.bones.length;i<r;i++){let s=e.bones[i],o=t[s];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),o=new zo),this.bones.push(o),this.boneInverses.push(new Oe().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let r=0,s=t.length;r<s;r++){let o=t[r];e.bones.push(o.uuid);let a=i[r];e.boneInverses.push(a.toArray())}return e}},is=class extends et{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Po=new Oe,u0=new Oe,Ml=[],f0=new Wn,Q2=new Oe,Da=new Ve,Fa=new nn,Cr=class extends Ve{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new is(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,Q2)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Wn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Po),f0.copy(e.boundingBox).applyMatrix4(Po),this.boundingBox.union(f0)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new nn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Po),Fa.copy(e.boundingSphere).applyMatrix4(Po),this.boundingSphere.union(Fa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(Da.geometry=this.geometry,Da.material=this.material,Da.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Fa.copy(this.boundingSphere),Fa.applyMatrix4(i),e.ray.intersectsSphere(Fa)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Po),u0.multiplyMatrices(i,Po),Da.matrixWorld=u0,Da.raycast(e,Ml);for(let o=0,a=Ml.length;o<a;o++){let c=Ml[o];c.instanceId=s,c.object=this,t.push(c)}Ml.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new is(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new qt(new Float32Array(r*this.count),r,this.count,bh,si));let s=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=r*e;s[c]=a,s.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Uf=new V,ev=new V,tv=new at,Ii=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=Uf.subVectors(i,t).cross(ev.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Uf),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||tv.getNormalMatrix(e),r=this.coplanarPoint(Uf).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Cs=new nn,nv=new Ee(.5,.5),wl=new V,rs=class{constructor(e=new Ii,t=new Ii,i=new Ii,r=new Ii,s=new Ii,o=new Ii){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Pi,i=!1){let r=this.planes,s=e.elements,o=s[0],a=s[1],c=s[2],l=s[3],f=s[4],u=s[5],d=s[6],h=s[7],g=s[8],v=s[9],m=s[10],p=s[11],_=s[12],y=s[13],x=s[14],b=s[15];if(r[0].setComponents(l-o,h-f,p-g,b-_).normalize(),r[1].setComponents(l+o,h+f,p+g,b+_).normalize(),r[2].setComponents(l+a,h+u,p+v,b+y).normalize(),r[3].setComponents(l-a,h-u,p-v,b-y).normalize(),i)r[4].setComponents(c,d,m,x).normalize(),r[5].setComponents(l-c,h-d,p-m,b-x).normalize();else if(r[4].setComponents(l-c,h-d,p-m,b-x).normalize(),t===Pi)r[5].setComponents(l+c,h+d,p+m,b+x).normalize();else if(t===Wa)r[5].setComponents(c,d,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Cs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Cs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Cs)}intersectsSprite(e){Cs.center.set(0,0,0);let t=nv.distanceTo(e.center);return Cs.radius=.7071067811865476+t,Cs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Cs)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(wl.x=r.normal.x>0?e.max.x:e.min.x,wl.y=r.normal.y>0?e.max.y:e.min.y,wl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(wl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},rr=new Oe,sr=new rs,Ol=class n{constructor(){this.coordinateSystem=Pi}intersectsObject(e,t){if(!t.isArrayCamera||t.cameras.length===0)return!1;for(let i=0;i<t.cameras.length;i++){let r=t.cameras[i];if(rr.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),sr.setFromProjectionMatrix(rr,r.coordinateSystem,r.reversedDepth),sr.intersectsObject(e))return!0}return!1}intersectsSprite(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let i=0;i<t.cameras.length;i++){let r=t.cameras[i];if(rr.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),sr.setFromProjectionMatrix(rr,r.coordinateSystem,r.reversedDepth),sr.intersectsSprite(e))return!0}return!1}intersectsSphere(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let i=0;i<t.cameras.length;i++){let r=t.cameras[i];if(rr.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),sr.setFromProjectionMatrix(rr,r.coordinateSystem,r.reversedDepth),sr.intersectsSphere(e))return!0}return!1}intersectsBox(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let i=0;i<t.cameras.length;i++){let r=t.cameras[i];if(rr.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),sr.setFromProjectionMatrix(rr,r.coordinateSystem,r.reversedDepth),sr.intersectsBox(e))return!0}return!1}containsPoint(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let i=0;i<t.cameras.length;i++){let r=t.cameras[i];if(rr.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),sr.setFromProjectionMatrix(rr,r.coordinateSystem,r.reversedDepth),sr.containsPoint(e))return!0}return!1}clone(){return new n}};function Nf(n,e){return n-e}function iv(n,e){return n.z-e.z}function rv(n,e){return e.z-n.z}var $f=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,i,r){let s=this.pool,o=this.list;this.index>=s.length&&s.push({start:-1,count:-1,z:-1,index:-1});let a=s[this.index];o.push(a),this.index++,a.start=e,a.count=t,a.z=i,a.index=r}reset(){this.list.length=0,this.index=0}},ii=new Oe,sv=new Ne(1,1,1),d0=new rs,ov=new Ol,El=new Wn,Is=new nn,Ua=new V,p0=new V,av=new V,Bf=new $f,Nn=new Ve,Sl=[];function cv(n,e,t=0){let i=e.itemSize;if(n.isInterleavedBufferAttribute||n.array.constructor!==e.array.constructor){let r=n.count;for(let s=0;s<r;s++)for(let o=0;o<i;o++)e.setComponent(s+t,o,n.getComponent(s,o))}else e.array.set(n.array,t*i);e.needsUpdate=!0}function Ps(n,e){if(n.constructor!==e.constructor){let t=Math.min(n.length,e.length);for(let i=0;i<t;i++)e[i]=n[i]}else{let t=Math.min(n.length,e.length);e.set(new n.constructor(n.buffer,0,t))}}var nc=class extends Ve{constructor(e,t,i=t*2,r){super(new Ye,r),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=e,this._maxVertexCount=t,this._maxIndexCount=i,this._multiDrawCounts=new Int32Array(e),this._multiDrawStarts=new Int32Array(e),this._multiDrawCount=0,this._multiDrawInstances=null,this._matricesTexture=null,this._indirectTexture=null,this._colorsTexture=null,this._initMatricesTexture(),this._initIndirectTexture()}get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}_initMatricesTexture(){let e=Math.sqrt(this._maxInstanceCount*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4),i=new qt(t,e,e,qn,si);this._matricesTexture=i}_initIndirectTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Uint32Array(e*e),i=new qt(t,e,e,bc,Fr);this._indirectTexture=i}_initColorsTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Float32Array(e*e*4).fill(1),i=new qt(t,e,e,qn,si);i.colorSpace=gt.workingColorSpace,this._colorsTexture=i}_initializeGeometry(e){let t=this.geometry,i=this._maxVertexCount,r=this._maxIndexCount;if(this._geometryInitialized===!1){for(let s in e.attributes){let o=e.getAttribute(s),{array:a,itemSize:c,normalized:l}=o,f=new a.constructor(i*c),u=new et(f,c,l);t.setAttribute(s,u)}if(e.getIndex()!==null){let s=i>65535?new Uint32Array(r):new Uint16Array(r);t.setIndex(new et(s,1))}this._geometryInitialized=!0}}_validateGeometry(e){let t=this.geometry;if(!!e.getIndex()!=!!t.getIndex())throw new Error('THREE.BatchedMesh: All geometries must consistently have "index".');for(let i in t.attributes){if(!e.hasAttribute(i))throw new Error(`THREE.BatchedMesh: Added geometry missing "${i}". All geometries must have consistent attributes.`);let r=e.getAttribute(i),s=t.getAttribute(i);if(r.itemSize!==s.itemSize||r.normalized!==s.normalized)throw new Error("THREE.BatchedMesh: All attributes must have a consistent itemSize and normalized value.")}}validateInstanceId(e){let t=this._instanceInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid instanceId ${e}. Instance is either out of range or has been deleted.`)}validateGeometryId(e){let t=this._geometryInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid geometryId ${e}. Geometry is either out of range or has been deleted.`)}setCustomSort(e){return this.customSort=e,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Wn);let e=this.boundingBox,t=this._instanceInfo;e.makeEmpty();for(let i=0,r=t.length;i<r;i++){if(t[i].active===!1)continue;let s=t[i].geometryIndex;this.getMatrixAt(i,ii),this.getBoundingBoxAt(s,El).applyMatrix4(ii),e.union(El)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new nn);let e=this.boundingSphere,t=this._instanceInfo;e.makeEmpty();for(let i=0,r=t.length;i<r;i++){if(t[i].active===!1)continue;let s=t[i].geometryIndex;this.getMatrixAt(i,ii),this.getBoundingSphereAt(s,Is).applyMatrix4(ii),e.union(Is)}}addInstance(e){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("THREE.BatchedMesh: Maximum item count reached.");let i={visible:!0,active:!0,geometryIndex:e},r=null;this._availableInstanceIds.length>0?(this._availableInstanceIds.sort(Nf),r=this._availableInstanceIds.shift(),this._instanceInfo[r]=i):(r=this._instanceInfo.length,this._instanceInfo.push(i));let s=this._matricesTexture;ii.identity().toArray(s.image.data,r*16),s.needsUpdate=!0;let o=this._colorsTexture;return o&&(sv.toArray(o.image.data,r*4),o.needsUpdate=!0),this._visibilityChanged=!0,r}addGeometry(e,t=-1,i=-1){this._initializeGeometry(e),this._validateGeometry(e);let r={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},s=this._geometryInfo;r.vertexStart=this._nextVertexStart,r.reservedVertexCount=t===-1?e.getAttribute("position").count:t;let o=e.getIndex();if(o!==null&&(r.indexStart=this._nextIndexStart,r.reservedIndexCount=i===-1?o.count:i),r.indexStart!==-1&&r.indexStart+r.reservedIndexCount>this._maxIndexCount||r.vertexStart+r.reservedVertexCount>this._maxVertexCount)throw new Error("THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.");let c;return this._availableGeometryIds.length>0?(this._availableGeometryIds.sort(Nf),c=this._availableGeometryIds.shift(),s[c]=r):(c=this._geometryCount,this._geometryCount++,s.push(r)),this.setGeometryAt(c,e),this._nextIndexStart=r.indexStart+r.reservedIndexCount,this._nextVertexStart=r.vertexStart+r.reservedVertexCount,c}setGeometryAt(e,t){if(e>=this._geometryCount)throw new Error("THREE.BatchedMesh: Maximum geometry count reached.");this._validateGeometry(t);let i=this.geometry,r=i.getIndex()!==null,s=i.getIndex(),o=t.getIndex(),a=this._geometryInfo[e];if(r&&o.count>a.reservedIndexCount||t.attributes.position.count>a.reservedVertexCount)throw new Error("THREE.BatchedMesh: Reserved space not large enough for provided geometry.");let c=a.vertexStart,l=a.reservedVertexCount;a.vertexCount=t.getAttribute("position").count;for(let f in i.attributes){let u=t.getAttribute(f),d=i.getAttribute(f);cv(u,d,c);let h=u.itemSize;for(let g=u.count,v=l;g<v;g++){let m=c+g;for(let p=0;p<h;p++)d.setComponent(m,p,0)}d.needsUpdate=!0,d.addUpdateRange(c*h,l*h)}if(r){let f=a.indexStart,u=a.reservedIndexCount;a.indexCount=t.getIndex().count;for(let d=0;d<o.count;d++)s.setX(f+d,c+o.getX(d));for(let d=o.count,h=u;d<h;d++)s.setX(f+d,c);s.needsUpdate=!0,s.addUpdateRange(f,a.reservedIndexCount)}return a.start=r?a.indexStart:a.vertexStart,a.count=r?a.indexCount:a.vertexCount,a.boundingBox=null,t.boundingBox!==null&&(a.boundingBox=t.boundingBox.clone()),a.boundingSphere=null,t.boundingSphere!==null&&(a.boundingSphere=t.boundingSphere.clone()),this._visibilityChanged=!0,e}deleteGeometry(e){let t=this._geometryInfo;if(e>=t.length||t[e].active===!1)return this;let i=this._instanceInfo;for(let r=0,s=i.length;r<s;r++)i[r].active&&i[r].geometryIndex===e&&this.deleteInstance(r);return t[e].active=!1,this._availableGeometryIds.push(e),this._visibilityChanged=!0,this}deleteInstance(e){return this.validateInstanceId(e),this._instanceInfo[e].active=!1,this._availableInstanceIds.push(e),this._visibilityChanged=!0,this}optimize(){let e=0,t=0,i=this._geometryInfo,r=i.map((o,a)=>a).sort((o,a)=>i[o].vertexStart-i[a].vertexStart),s=this.geometry;for(let o=0,a=i.length;o<a;o++){let c=r[o],l=i[c];if(l.active!==!1){if(s.index!==null){if(l.indexStart!==t){let{indexStart:f,vertexStart:u,reservedIndexCount:d}=l,h=s.index,g=h.array,v=e-u;for(let m=f;m<f+d;m++)g[m]=g[m]+v;h.array.copyWithin(t,f,f+d),h.addUpdateRange(t,d),l.indexStart=t}t+=l.reservedIndexCount}if(l.vertexStart!==e){let{vertexStart:f,reservedVertexCount:u}=l,d=s.attributes;for(let h in d){let g=d[h],{array:v,itemSize:m}=g;v.copyWithin(e*m,f*m,(f+u)*m),g.addUpdateRange(e*m,u*m)}l.vertexStart=e}e+=l.reservedVertexCount,l.start=s.index?l.indexStart:l.vertexStart,this._nextIndexStart=s.index?l.indexStart+l.reservedIndexCount:0,this._nextVertexStart=l.vertexStart+l.reservedVertexCount}}return this}getBoundingBoxAt(e,t){if(e>=this._geometryCount)return null;let i=this.geometry,r=this._geometryInfo[e];if(r.boundingBox===null){let s=new Wn,o=i.index,a=i.attributes.position;for(let c=r.start,l=r.start+r.count;c<l;c++){let f=c;o&&(f=o.getX(f)),s.expandByPoint(Ua.fromBufferAttribute(a,f))}r.boundingBox=s}return t.copy(r.boundingBox),t}getBoundingSphereAt(e,t){if(e>=this._geometryCount)return null;let i=this.geometry,r=this._geometryInfo[e];if(r.boundingSphere===null){let s=new nn;this.getBoundingBoxAt(e,El),El.getCenter(s.center);let o=i.index,a=i.attributes.position,c=0;for(let l=r.start,f=r.start+r.count;l<f;l++){let u=l;o&&(u=o.getX(u)),Ua.fromBufferAttribute(a,u),c=Math.max(c,s.center.distanceToSquared(Ua))}s.radius=Math.sqrt(c),r.boundingSphere=s}return t.copy(r.boundingSphere),t}setMatrixAt(e,t){this.validateInstanceId(e);let i=this._matricesTexture,r=this._matricesTexture.image.data;return t.toArray(r,e*16),i.needsUpdate=!0,this}getMatrixAt(e,t){return this.validateInstanceId(e),t.fromArray(this._matricesTexture.image.data,e*16)}setColorAt(e,t){return this.validateInstanceId(e),this._colorsTexture===null&&this._initColorsTexture(),t.toArray(this._colorsTexture.image.data,e*4),this._colorsTexture.needsUpdate=!0,this}getColorAt(e,t){return this.validateInstanceId(e),t.fromArray(this._colorsTexture.image.data,e*4)}setVisibleAt(e,t){return this.validateInstanceId(e),this._instanceInfo[e].visible===t?this:(this._instanceInfo[e].visible=t,this._visibilityChanged=!0,this)}getVisibleAt(e){return this.validateInstanceId(e),this._instanceInfo[e].visible}setGeometryIdAt(e,t){return this.validateInstanceId(e),this.validateGeometryId(t),this._instanceInfo[e].geometryIndex=t,this}getGeometryIdAt(e){return this.validateInstanceId(e),this._instanceInfo[e].geometryIndex}getGeometryRangeAt(e,t={}){this.validateGeometryId(e);let i=this._geometryInfo[e];return t.vertexStart=i.vertexStart,t.vertexCount=i.vertexCount,t.reservedVertexCount=i.reservedVertexCount,t.indexStart=i.indexStart,t.indexCount=i.indexCount,t.reservedIndexCount=i.reservedIndexCount,t.start=i.start,t.count=i.count,t}setInstanceCount(e){let t=this._availableInstanceIds,i=this._instanceInfo;for(t.sort(Nf);t[t.length-1]===i.length-1;)i.pop(),t.pop();if(e<i.length)throw new Error(`BatchedMesh: Instance ids outside the range ${e} are being used. Cannot shrink instance count.`);let r=new Int32Array(e),s=new Int32Array(e);Ps(this._multiDrawCounts,r),Ps(this._multiDrawStarts,s),this._multiDrawCounts=r,this._multiDrawStarts=s,this._maxInstanceCount=e;let o=this._indirectTexture,a=this._matricesTexture,c=this._colorsTexture;o.dispose(),this._initIndirectTexture(),Ps(o.image.data,this._indirectTexture.image.data),a.dispose(),this._initMatricesTexture(),Ps(a.image.data,this._matricesTexture.image.data),c&&(c.dispose(),this._initColorsTexture(),Ps(c.image.data,this._colorsTexture.image.data))}setGeometrySize(e,t){let i=[...this._geometryInfo].filter(a=>a.active);if(Math.max(...i.map(a=>a.vertexStart+a.reservedVertexCount))>e)throw new Error(`BatchedMesh: Geometry vertex values are being used outside the range ${t}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...i.map(c=>c.indexStart+c.reservedIndexCount))>t)throw new Error(`BatchedMesh: Geometry index values are being used outside the range ${t}. Cannot shrink further.`);let s=this.geometry;s.dispose(),this._maxVertexCount=e,this._maxIndexCount=t,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new Ye,this._initializeGeometry(s));let o=this.geometry;s.index&&Ps(s.index.array,o.index.array);for(let a in s.attributes)Ps(s.attributes[a].array,o.attributes[a].array)}raycast(e,t){let i=this._instanceInfo,r=this._geometryInfo,s=this.matrixWorld,o=this.geometry;Nn.material=this.material,Nn.geometry.index=o.index,Nn.geometry.attributes=o.attributes,Nn.geometry.boundingBox===null&&(Nn.geometry.boundingBox=new Wn),Nn.geometry.boundingSphere===null&&(Nn.geometry.boundingSphere=new nn);for(let a=0,c=i.length;a<c;a++){if(!i[a].visible||!i[a].active)continue;let l=i[a].geometryIndex,f=r[l];Nn.geometry.setDrawRange(f.start,f.count),this.getMatrixAt(a,Nn.matrixWorld).premultiply(s),this.getBoundingBoxAt(l,Nn.geometry.boundingBox),this.getBoundingSphereAt(l,Nn.geometry.boundingSphere),Nn.raycast(e,Sl);for(let u=0,d=Sl.length;u<d;u++){let h=Sl[u];h.object=this,h.batchId=a,t.push(h)}Sl.length=0}Nn.material=null,Nn.geometry.index=null,Nn.geometry.attributes={},Nn.geometry.setDrawRange(0,1/0)}copy(e){return super.copy(e),this.geometry=e.geometry.clone(),this.perObjectFrustumCulled=e.perObjectFrustumCulled,this.sortObjects=e.sortObjects,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this._geometryInfo=e._geometryInfo.map(t=>({...t,boundingBox:t.boundingBox!==null?t.boundingBox.clone():null,boundingSphere:t.boundingSphere!==null?t.boundingSphere.clone():null})),this._instanceInfo=e._instanceInfo.map(t=>({...t})),this._availableInstanceIds=e._availableInstanceIds.slice(),this._availableGeometryIds=e._availableGeometryIds.slice(),this._nextIndexStart=e._nextIndexStart,this._nextVertexStart=e._nextVertexStart,this._geometryCount=e._geometryCount,this._maxInstanceCount=e._maxInstanceCount,this._maxVertexCount=e._maxVertexCount,this._maxIndexCount=e._maxIndexCount,this._geometryInitialized=e._geometryInitialized,this._multiDrawCounts=e._multiDrawCounts.slice(),this._multiDrawStarts=e._multiDrawStarts.slice(),this._indirectTexture=e._indirectTexture.clone(),this._indirectTexture.image.data=this._indirectTexture.image.data.slice(),this._matricesTexture=e._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),this._colorsTexture!==null&&(this._colorsTexture=e._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()),this}dispose(){this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null)}onBeforeRender(e,t,i,r,s){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let o=r.getIndex(),a=o===null?1:o.array.BYTES_PER_ELEMENT,c=this._instanceInfo,l=this._multiDrawStarts,f=this._multiDrawCounts,u=this._geometryInfo,d=this.perObjectFrustumCulled,h=this._indirectTexture,g=h.image.data,v=i.isArrayCamera?ov:d0;d&&!i.isArrayCamera&&(ii.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse).multiply(this.matrixWorld),d0.setFromProjectionMatrix(ii,i.coordinateSystem,i.reversedDepth));let m=0;if(this.sortObjects){ii.copy(this.matrixWorld).invert(),Ua.setFromMatrixPosition(i.matrixWorld).applyMatrix4(ii),p0.set(0,0,-1).transformDirection(i.matrixWorld).transformDirection(ii);for(let y=0,x=c.length;y<x;y++)if(c[y].visible&&c[y].active){let b=c[y].geometryIndex;this.getMatrixAt(y,ii),this.getBoundingSphereAt(b,Is).applyMatrix4(ii);let M=!1;if(d&&(M=!v.intersectsSphere(Is,i)),!M){let T=u[b],R=av.subVectors(Is.center,Ua).dot(p0);Bf.push(T.start,T.count,R,y)}}let p=Bf.list,_=this.customSort;_===null?p.sort(s.transparent?rv:iv):_.call(this,p,i);for(let y=0,x=p.length;y<x;y++){let b=p[y];l[m]=b.start*a,f[m]=b.count,g[m]=b.index,m++}Bf.reset()}else for(let p=0,_=c.length;p<_;p++)if(c[p].visible&&c[p].active){let y=c[p].geometryIndex,x=!1;if(d&&(this.getMatrixAt(p,ii),this.getBoundingSphereAt(y,Is).applyMatrix4(ii),x=!v.intersectsSphere(Is,i)),!x){let b=u[y];l[m]=b.start*a,f[m]=b.count,g[m]=p,m++}}h.needsUpdate=!0,this._multiDrawCount=m,this._visibilityChanged=!1}onBeforeShadow(e,t,i,r,s,o){this.onBeforeRender(e,null,r,s,o)}};var _i=class extends Xn{constructor(e,t,i,r,s,o,a,c,l){super(e,t,i,r,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},ic=class extends Xn{constructor(e,t,i=Fr,r,s,o,a=ri,c=ri,l,f=Fo,u=1){if(f!==Fo&&f!==Yo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:u};super(d,r,s,o,a,c,f,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Bo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},rc=class extends Xn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},sc=class n extends Ye{constructor(e=1,t=1,i=4,r=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:r,heightSegments:s},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),r=Math.max(3,Math.floor(r)),s=Math.max(1,Math.floor(s));let o=[],a=[],c=[],l=[],f=t/2,u=Math.PI/2*e,d=t,h=2*u+d,g=i*2+s,v=r+1,m=new V,p=new V;for(let _=0;_<=g;_++){let y=0,x=0,b=0,M=0;if(_<=i){let S=_/i,w=S*Math.PI/2;x=-f-e*Math.cos(w),b=e*Math.sin(w),M=-e*Math.cos(w),y=S*u}else if(_<=i+s){let S=(_-i)/s;x=-f+S*t,b=e,M=0,y=u+S*d}else{let S=(_-i-s)/i,w=S*Math.PI/2;x=f+e*Math.sin(w),b=e*Math.cos(w),M=e*Math.sin(w),y=u+d+S*u}let T=Math.max(0,Math.min(1,y/h)),R=0;_===0?R=.5/r:_===g&&(R=-.5/r);for(let S=0;S<=r;S++){let w=S/r,A=w*Math.PI*2,E=Math.sin(A),C=Math.cos(A);p.x=-b*C,p.y=x,p.z=b*E,a.push(p.x,p.y,p.z),m.set(-b*C,M,b*E),m.normalize(),c.push(m.x,m.y,m.z),l.push(w+R,T)}if(_>0){let S=(_-1)*v;for(let w=0;w<r;w++){let A=S+w,E=S+w+1,C=_*v+w,I=_*v+w+1;o.push(A,E,C),o.push(E,I,C)}}}this.setIndex(o),this.setAttribute("position",new Le(a,3)),this.setAttribute("normal",new Le(c,3)),this.setAttribute("uv",new Le(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},$i=class n extends Ye{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);let s=[],o=[],a=[],c=[],l=new V,f=new Ee;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let h=i+u/t*r;l.x=e*Math.cos(h),l.y=e*Math.sin(h),o.push(l.x,l.y,l.z),a.push(0,0,1),f.x=(o[d]/e+1)/2,f.y=(o[d+1]/e+1)/2,c.push(f.x,f.y)}for(let u=1;u<=t;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new Le(o,3)),this.setAttribute("normal",new Le(a,3)),this.setAttribute("uv",new Le(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Dt=class n extends Ye{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};let l=this;r=Math.floor(r),s=Math.floor(s);let f=[],u=[],d=[],h=[],g=0,v=[],m=i/2,p=0;_(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(f),this.setAttribute("position",new Le(u,3)),this.setAttribute("normal",new Le(d,3)),this.setAttribute("uv",new Le(h,2));function _(){let x=new V,b=new V,M=0,T=(t-e)/i;for(let R=0;R<=s;R++){let S=[],w=R/s,A=w*(t-e)+e;for(let E=0;E<=r;E++){let C=E/r,I=C*c+a,L=Math.sin(I),D=Math.cos(I);b.x=A*L,b.y=-w*i+m,b.z=A*D,u.push(b.x,b.y,b.z),x.set(L,T,D).normalize(),d.push(x.x,x.y,x.z),h.push(C,1-w),S.push(g++)}v.push(S)}for(let R=0;R<r;R++)for(let S=0;S<s;S++){let w=v[S][R],A=v[S+1][R],E=v[S+1][R+1],C=v[S][R+1];(e>0||S!==0)&&(f.push(w,A,C),M+=3),(t>0||S!==s-1)&&(f.push(A,E,C),M+=3)}l.addGroup(p,M,0),p+=M}function y(x){let b=g,M=new Ee,T=new V,R=0,S=x===!0?e:t,w=x===!0?1:-1;for(let E=1;E<=r;E++)u.push(0,m*w,0),d.push(0,w,0),h.push(.5,.5),g++;let A=g;for(let E=0;E<=r;E++){let I=E/r*c+a,L=Math.cos(I),D=Math.sin(I);T.x=S*D,T.y=m*w,T.z=S*L,u.push(T.x,T.y,T.z),d.push(0,w,0),M.x=L*.5+.5,M.y=D*.5*w+.5,h.push(M.x,M.y),g++}for(let E=0;E<r;E++){let C=b+E,I=A+E;x===!0?f.push(I,I+1,C):f.push(I+1,I,C),R+=3}l.addGroup(p,R,x===!0?1:2),p+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var zl=class n extends Ye{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};let s=[],o=[];a(r),l(i),f(),this.setAttribute("position",new Le(s,3)),this.setAttribute("normal",new Le(s.slice(),3)),this.setAttribute("uv",new Le(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let y=new V,x=new V,b=new V;for(let M=0;M<t.length;M+=3)h(t[M+0],y),h(t[M+1],x),h(t[M+2],b),c(y,x,b,_)}function c(_,y,x,b){let M=b+1,T=[];for(let R=0;R<=M;R++){T[R]=[];let S=_.clone().lerp(x,R/M),w=y.clone().lerp(x,R/M),A=M-R;for(let E=0;E<=A;E++)E===0&&R===M?T[R][E]=S:T[R][E]=S.clone().lerp(w,E/A)}for(let R=0;R<M;R++)for(let S=0;S<2*(M-R)-1;S++){let w=Math.floor(S/2);S%2===0?(d(T[R][w+1]),d(T[R+1][w]),d(T[R][w])):(d(T[R][w+1]),d(T[R+1][w+1]),d(T[R+1][w]))}}function l(_){let y=new V;for(let x=0;x<s.length;x+=3)y.x=s[x+0],y.y=s[x+1],y.z=s[x+2],y.normalize().multiplyScalar(_),s[x+0]=y.x,s[x+1]=y.y,s[x+2]=y.z}function f(){let _=new V;for(let y=0;y<s.length;y+=3){_.x=s[y+0],_.y=s[y+1],_.z=s[y+2];let x=m(_)/2/Math.PI+.5,b=p(_)/Math.PI+.5;o.push(x,1-b)}g(),u()}function u(){for(let _=0;_<o.length;_+=6){let y=o[_+0],x=o[_+2],b=o[_+4],M=Math.max(y,x,b),T=Math.min(y,x,b);M>.9&&T<.1&&(y<.2&&(o[_+0]+=1),x<.2&&(o[_+2]+=1),b<.2&&(o[_+4]+=1))}}function d(_){s.push(_.x,_.y,_.z)}function h(_,y){let x=_*3;y.x=e[x+0],y.y=e[x+1],y.z=e[x+2]}function g(){let _=new V,y=new V,x=new V,b=new V,M=new Ee,T=new Ee,R=new Ee;for(let S=0,w=0;S<s.length;S+=9,w+=6){_.set(s[S+0],s[S+1],s[S+2]),y.set(s[S+3],s[S+4],s[S+5]),x.set(s[S+6],s[S+7],s[S+8]),M.set(o[w+0],o[w+1]),T.set(o[w+2],o[w+3]),R.set(o[w+4],o[w+5]),b.copy(_).add(y).add(x).divideScalar(3);let A=m(b);v(M,w+0,_,A),v(T,w+2,y,A),v(R,w+4,x,A)}}function v(_,y,x,b){b<0&&_.x===1&&(o[y]=_.x-1),x.x===0&&x.z===0&&(o[y]=b/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}};var Yn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),r=0,s=i.length,o;t?o=t:o=e*i[s-1];let a=0,c=s-1,l;for(;a<=c;)if(r=Math.floor(a+(c-a)/2),l=i[r]-o,l<0)a=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,i[r]===o)return r/(s-1);let f=i[r],d=i[r+1]-f,h=(o-f)/d;return(r+h)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),c=t||(o.isVector2?new Ee:new V);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new V,r=[],s=[],o=[],a=new V,c=new Oe;for(let h=0;h<=e;h++){let g=h/e;r[h]=this.getTangentAt(g,new V)}s[0]=new V,o[0]=new V;let l=Number.MAX_VALUE,f=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);f<=l&&(l=f,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),d<=l&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let h=1;h<=e;h++){if(s[h]=s[h-1].clone(),o[h]=o[h-1].clone(),a.crossVectors(r[h-1],r[h]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(lt(r[h-1].dot(r[h]),-1,1));s[h].applyMatrix4(c.makeRotationAxis(a,g))}o[h].crossVectors(r[h],s[h])}if(t===!0){let h=Math.acos(lt(s[0].dot(s[e]),-1,1));h/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(h=-h);for(let g=1;g<=e;g++)s[g].applyMatrix4(c.makeRotationAxis(r[g],h*g)),o[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Ho=class extends Yn{constructor(e=0,t=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new Ee){let i=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+e*s,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let f=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,h=l-this.aY;c=d*f-h*u+this.aX,l=d*u+h*f+this.aY}return i.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Vo=class extends Ho{constructor(e,t,i,r,s,o){super(e,t,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function xd(){let n=0,e=0,t=0,i=0;function r(s,o,a,c){n=s,e=a,t=-3*s+3*o-2*a-c,i=2*s-2*o+a+c}return{initCatmullRom:function(s,o,a,c,l){r(o,a,l*(a-s),l*(c-o))},initNonuniformCatmullRom:function(s,o,a,c,l,f,u){let d=(o-s)/l-(a-s)/(l+f)+(a-o)/f,h=(a-o)/f-(c-o)/(f+u)+(c-a)/u;d*=f,h*=f,r(o,a,d,h)},calc:function(s){let o=s*s,a=o*s;return n+e*s+t*o+i*a}}}var Tl=new V,kf=new xd,Of=new xd,zf=new xd,oi=class extends Yn{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new V){let i=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let l,f;this.closed||a>0?l=r[(a-1)%s]:(Tl.subVectors(r[0],r[1]).add(r[0]),l=Tl);let u=r[a%s],d=r[(a+1)%s];if(this.closed||a+2<s?f=r[(a+2)%s]:(Tl.subVectors(r[s-1],r[s-2]).add(r[s-1]),f=Tl),this.curveType==="centripetal"||this.curveType==="chordal"){let h=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(u),h),v=Math.pow(u.distanceToSquared(d),h),m=Math.pow(d.distanceToSquared(f),h);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),kf.initNonuniformCatmullRom(l.x,u.x,d.x,f.x,g,v,m),Of.initNonuniformCatmullRom(l.y,u.y,d.y,f.y,g,v,m),zf.initNonuniformCatmullRom(l.z,u.z,d.z,f.z,g,v,m)}else this.curveType==="catmullrom"&&(kf.initCatmullRom(l.x,u.x,d.x,f.x,this.tension),Of.initCatmullRom(l.y,u.y,d.y,f.y,this.tension),zf.initCatmullRom(l.z,u.z,d.z,f.z,this.tension));return i.set(kf.calc(c),Of.calc(c),zf.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new V().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function m0(n,e,t,i,r){let s=(i-e)*.5,o=(r-t)*.5,a=n*n,c=n*a;return(2*t-2*i+s+o)*c+(-3*t+3*i-2*s-o)*a+s*n+t}function lv(n,e){let t=1-n;return t*t*e}function hv(n,e){return 2*(1-n)*n*e}function uv(n,e){return n*n*e}function za(n,e,t,i){return lv(n,e)+hv(n,t)+uv(n,i)}function fv(n,e){let t=1-n;return t*t*t*e}function dv(n,e){let t=1-n;return 3*t*t*n*e}function pv(n,e){return 3*(1-n)*n*n*e}function mv(n,e){return n*n*n*e}function Ha(n,e,t,i,r){return fv(n,e)+dv(n,t)+pv(n,i)+mv(n,r)}var oc=class extends Yn{constructor(e=new Ee,t=new Ee,i=new Ee,r=new Ee){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new Ee){let i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Ha(e,r.x,s.x,o.x,a.x),Ha(e,r.y,s.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Hl=class extends Yn{constructor(e=new V,t=new V,i=new V,r=new V){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new V){let i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Ha(e,r.x,s.x,o.x,a.x),Ha(e,r.y,s.y,o.y,a.y),Ha(e,r.z,s.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ac=class extends Yn{constructor(e=new Ee,t=new Ee){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ee){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ee){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Vl=class extends Yn{constructor(e=new V,t=new V){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new V){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new V){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},cc=class extends Yn{constructor(e=new Ee,t=new Ee,i=new Ee){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Ee){let i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(za(e,r.x,s.x,o.x),za(e,r.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},lc=class extends Yn{constructor(e=new V,t=new V,i=new V){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new V){let i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(za(e,r.x,s.x,o.x),za(e,r.y,s.y,o.y),za(e,r.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Bs=class extends Yn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ee){let i=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,c=r[o===0?o:o-1],l=r[o],f=r[o>r.length-2?r.length-1:o+1],u=r[o>r.length-3?r.length-1:o+2];return i.set(m0(a,c.x,l.x,f.x,u.x),m0(a,c.y,l.y,f.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new Ee().fromArray(r))}return this}},Gl=Object.freeze({__proto__:null,ArcCurve:Vo,CatmullRomCurve3:oi,CubicBezierCurve:oc,CubicBezierCurve3:Hl,EllipseCurve:Ho,LineCurve:ac,LineCurve3:Vl,QuadraticBezierCurve:cc,QuadraticBezierCurve3:lc,SplineCurve:Bs}),Wl=class extends Yn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Gl[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=i){let o=r[s]-i,a=this.curves[s],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let r=0,s=this.curves;r<s.length;r++){let o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let f=c[l];i&&i.equals(f)||(t.push(f),i=f)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(new Gl[r.type]().fromJSON(r))}return this}},Bn=class extends Wl{constructor(e){super(),this.type="Path",this.currentPoint=new Ee,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new ac(this.currentPoint.clone(),new Ee(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){let s=new cc(this.currentPoint.clone(),new Ee(e,t),new Ee(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,s,o){let a=new oc(this.currentPoint.clone(),new Ee(e,t),new Ee(i,r),new Ee(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Bs(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,s,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,i,r,s,o),this}absarc(e,t,i,r,s,o){return this.absellipse(e,t,i,i,r,s,o),this}ellipse(e,t,i,r,s,o,a,c){let l=this.currentPoint.x,f=this.currentPoint.y;return this.absellipse(e+l,t+f,i,r,s,o,a,c),this}absellipse(e,t,i,r,s,o,a,c){let l=new Ho(e,t,i,r,s,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let f=l.getPoint(1);return this.currentPoint.copy(f),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},bt=class extends Bn{constructor(e){super(e),this.uuid=as(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(new Bn().fromJSON(r))}return this}};function gv(n,e,t=2){let i=e&&e.length,r=i?e[0]*t:n.length,s=cm(n,0,r,t,!0),o=[];if(!s||s.next===s.prev)return o;let a,c,l;if(i&&(s=bv(n,e,s,t)),n.length>80*t){a=1/0,c=1/0;let f=-1/0,u=-1/0;for(let d=t;d<r;d+=t){let h=n[d],g=n[d+1];h<a&&(a=h),g<c&&(c=g),h>f&&(f=h),g>u&&(u=g)}l=Math.max(f-a,u-c),l=l!==0?32767/l:0}return hc(s,o,t,a,c,l,0),o}function cm(n,e,t,i,r){let s;if(r===Lv(n,e,t,i)>0)for(let o=e;o<t;o+=i)s=g0(o/i|0,n[o],n[o+1],s);else for(let o=t-i;o>=e;o-=i)s=g0(o/i|0,n[o],n[o+1],s);return s&&Go(s,s.next)&&(fc(s),s=s.next),s}function ks(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Go(t,t.next)||Wt(t.prev,t,t.next)===0)){if(fc(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function hc(n,e,t,i,r,s,o){if(!n)return;!o&&s&&Tv(n,i,r,s);let a=n;for(;n.prev!==n.next;){let c=n.prev,l=n.next;if(s?xv(n,i,r,s):vv(n)){e.push(c.i,n.i,l.i),fc(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=yv(ks(n),e),hc(n,e,t,i,r,s,2)):o===2&&_v(n,e,t,i,r,s):hc(ks(n),e,t,i,r,s,1);break}}}function vv(n){let e=n.prev,t=n,i=n.next;if(Wt(e,t,i)>=0)return!1;let r=e.x,s=t.x,o=i.x,a=e.y,c=t.y,l=i.y,f=Math.min(r,s,o),u=Math.min(a,c,l),d=Math.max(r,s,o),h=Math.max(a,c,l),g=i.next;for(;g!==e;){if(g.x>=f&&g.x<=d&&g.y>=u&&g.y<=h&&Ba(r,a,s,c,o,l,g.x,g.y)&&Wt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function xv(n,e,t,i){let r=n.prev,s=n,o=n.next;if(Wt(r,s,o)>=0)return!1;let a=r.x,c=s.x,l=o.x,f=r.y,u=s.y,d=o.y,h=Math.min(a,c,l),g=Math.min(f,u,d),v=Math.max(a,c,l),m=Math.max(f,u,d),p=Kf(h,g,e,t,i),_=Kf(v,m,e,t,i),y=n.prevZ,x=n.nextZ;for(;y&&y.z>=p&&x&&x.z<=_;){if(y.x>=h&&y.x<=v&&y.y>=g&&y.y<=m&&y!==r&&y!==o&&Ba(a,f,c,u,l,d,y.x,y.y)&&Wt(y.prev,y,y.next)>=0||(y=y.prevZ,x.x>=h&&x.x<=v&&x.y>=g&&x.y<=m&&x!==r&&x!==o&&Ba(a,f,c,u,l,d,x.x,x.y)&&Wt(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;y&&y.z>=p;){if(y.x>=h&&y.x<=v&&y.y>=g&&y.y<=m&&y!==r&&y!==o&&Ba(a,f,c,u,l,d,y.x,y.y)&&Wt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;x&&x.z<=_;){if(x.x>=h&&x.x<=v&&x.y>=g&&x.y<=m&&x!==r&&x!==o&&Ba(a,f,c,u,l,d,x.x,x.y)&&Wt(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function yv(n,e){let t=n;do{let i=t.prev,r=t.next.next;!Go(i,r)&&hm(i,t,t.next,r)&&uc(i,r)&&uc(r,i)&&(e.push(i.i,t.i,r.i),fc(t),fc(t.next),t=n=r),t=t.next}while(t!==n);return ks(t)}function _v(n,e,t,i,r,s){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Cv(o,a)){let c=um(o,a);o=ks(o,o.next),c=ks(c,c.next),hc(o,e,t,i,r,s,0),hc(c,e,t,i,r,s,0);return}a=a.next}o=o.next}while(o!==n)}function bv(n,e,t,i){let r=[];for(let s=0,o=e.length;s<o;s++){let a=e[s]*i,c=s<o-1?e[s+1]*i:n.length,l=cm(n,a,c,i,!1);l===l.next&&(l.steiner=!0),r.push(Rv(l))}r.sort(Mv);for(let s=0;s<r.length;s++)t=wv(r[s],t);return t}function Mv(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=i-r}return t}function wv(n,e){let t=Ev(n,e);if(!t)return e;let i=um(t,n);return ks(i,i.next),ks(t,t.next)}function Ev(n,e){let t=e,i=n.x,r=n.y,s=-1/0,o;if(Go(n,t))return t;do{if(Go(n,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let u=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=i&&u>s&&(s=u,o=t.x<t.next.x?t:t.next,u===i))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,c=o.x,l=o.y,f=1/0;t=o;do{if(i>=t.x&&t.x>=c&&i!==t.x&&lm(r<l?i:s,r,c,l,r<l?s:i,r,t.x,t.y)){let u=Math.abs(r-t.y)/(i-t.x);uc(t,n)&&(u<f||u===f&&(t.x>o.x||t.x===o.x&&Sv(o,t)))&&(o=t,f=u)}t=t.next}while(t!==a);return o}function Sv(n,e){return Wt(n.prev,n,e.prev)<0&&Wt(e.next,n,n.next)<0}function Tv(n,e,t,i){let r=n;do r.z===0&&(r.z=Kf(r.x,r.y,e,t,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,Av(r)}function Av(n){let e,t=1;do{let i=n,r;n=null;let s=null;for(e=0;i;){e++;let o=i,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||i.z<=o.z)?(r=i,i=i.nextZ,a--):(r=o,o=o.nextZ,c--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;i=o}s.nextZ=null,t*=2}while(e>1);return n}function Kf(n,e,t,i,r){return n=(n-t)*r|0,e=(e-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function Rv(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function lm(n,e,t,i,r,s,o,a){return(r-o)*(e-a)>=(n-o)*(s-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(i-a)}function Ba(n,e,t,i,r,s,o,a){return!(n===o&&e===a)&&lm(n,e,t,i,r,s,o,a)}function Cv(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!Iv(n,e)&&(uc(n,e)&&uc(e,n)&&Pv(n,e)&&(Wt(n.prev,n,e.prev)||Wt(n,e.prev,e))||Go(n,e)&&Wt(n.prev,n,n.next)>0&&Wt(e.prev,e,e.next)>0)}function Wt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Go(n,e){return n.x===e.x&&n.y===e.y}function hm(n,e,t,i){let r=Rl(Wt(n,e,t)),s=Rl(Wt(n,e,i)),o=Rl(Wt(t,i,n)),a=Rl(Wt(t,i,e));return!!(r!==s&&o!==a||r===0&&Al(n,t,e)||s===0&&Al(n,i,e)||o===0&&Al(t,n,i)||a===0&&Al(t,e,i))}function Al(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Rl(n){return n>0?1:n<0?-1:0}function Iv(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&hm(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function uc(n,e){return Wt(n.prev,n,n.next)<0?Wt(n,e,n.next)>=0&&Wt(n,n.prev,e)>=0:Wt(n,e,n.prev)<0||Wt(n,n.next,e)<0}function Pv(n,e){let t=n,i=!1,r=(n.x+e.x)/2,s=(n.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function um(n,e){let t=Jf(n.i,n.x,n.y),i=Jf(e.i,e.x,e.y),r=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function g0(n,e,t,i){let r=Jf(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function fc(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Jf(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Lv(n,e,t,i){let r=0;for(let s=e,o=t-i;s<t;s+=i)r+=(n[o]-n[s])*(n[s+1]+n[o+1]),o=s;return r}var jf=class{static triangulate(e,t,i=2){return gv(e,t,i)}},Li=class n{static area(e){let t=e.length,i=0;for(let r=t-1,s=0;s<t;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],r=[],s=[];v0(e),x0(i,e);let o=e.length;t.forEach(v0);for(let c=0;c<t.length;c++)r.push(o),o+=t[c].length,x0(i,t[c]);let a=jf.triangulate(i,r);for(let c=0;c<a.length;c+=3)s.push(a.slice(c,c+3));return s}};function v0(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function x0(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var bn=class n extends Ye{constructor(e=new bt([new Ee(.5,.5),new Ee(-.5,.5),new Ee(-.5,-.5),new Ee(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,r=[],s=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new Le(r,3)),this.setAttribute("uv",new Le(s,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,f=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,h=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:h-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:Dv,y,x=!1,b,M,T,R;p&&(y=p.getSpacedPoints(f),x=!0,d=!1,b=p.computeFrenetFrames(f,!1),M=new V,T=new V,R=new V),d||(m=0,h=0,g=0,v=0);let S=a.extractPoints(l),w=S.shape,A=S.holes;if(!Li.isClockWise(w)){w=w.reverse();for(let q=0,Q=A.length;q<Q;q++){let ie=A[q];Li.isClockWise(ie)&&(A[q]=ie.reverse())}}function C(q){let ie=10000000000000001e-36,Z=q[0];for(let le=1;le<=q.length;le++){let oe=le%q.length,ce=q[oe],ge=ce.x-Z.x,Te=ce.y-Z.y,N=ge*ge+Te*Te,P=Math.max(Math.abs(ce.x),Math.abs(ce.y),Math.abs(Z.x),Math.abs(Z.y)),W=ie*P*P;if(N<=W){q.splice(oe,1),le--;continue}Z=ce}}C(w),A.forEach(C);let I=A.length,L=w;for(let q=0;q<I;q++){let Q=A[q];w=w.concat(Q)}function D(q,Q,ie){return Q||console.error("THREE.ExtrudeGeometry: vec does not exist"),q.clone().addScaledVector(Q,ie)}let k=w.length;function U(q,Q,ie){let Z,le,oe,ce=q.x-Q.x,ge=q.y-Q.y,Te=ie.x-q.x,N=ie.y-q.y,P=ce*ce+ge*ge,W=ce*N-ge*Te;if(Math.abs(W)>Number.EPSILON){let te=Math.sqrt(P),de=Math.sqrt(Te*Te+N*N),z=Q.x-ge/te,ae=Q.y+ce/te,se=ie.x-N/de,ee=ie.y+Te/de,K=((se-z)*N-(ee-ae)*Te)/(ce*N-ge*Te);Z=z+ce*K-q.x,le=ae+ge*K-q.y;let J=Z*Z+le*le;if(J<=2)return new Ee(Z,le);oe=Math.sqrt(J/2)}else{let te=!1;ce>Number.EPSILON?Te>Number.EPSILON&&(te=!0):ce<-Number.EPSILON?Te<-Number.EPSILON&&(te=!0):Math.sign(ge)===Math.sign(N)&&(te=!0),te?(Z=-ge,le=ce,oe=Math.sqrt(P)):(Z=ce,le=ge,oe=Math.sqrt(P/2))}return new Ee(Z/oe,le/oe)}let G=[];for(let q=0,Q=L.length,ie=Q-1,Z=q+1;q<Q;q++,ie++,Z++)ie===Q&&(ie=0),Z===Q&&(Z=0),G[q]=U(L[q],L[ie],L[Z]);let F=[],O,Y=G.concat();for(let q=0,Q=I;q<Q;q++){let ie=A[q];O=[];for(let Z=0,le=ie.length,oe=le-1,ce=Z+1;Z<le;Z++,oe++,ce++)oe===le&&(oe=0),ce===le&&(ce=0),O[Z]=U(ie[Z],ie[oe],ie[ce]);F.push(O),Y=Y.concat(O)}let j;if(m===0)j=Li.triangulateShape(L,A);else{let q=[],Q=[];for(let ie=0;ie<m;ie++){let Z=ie/m,le=h*Math.cos(Z*Math.PI/2),oe=g*Math.sin(Z*Math.PI/2)+v;for(let ce=0,ge=L.length;ce<ge;ce++){let Te=D(L[ce],G[ce],oe);we(Te.x,Te.y,-le),Z===0&&q.push(Te)}for(let ce=0,ge=I;ce<ge;ce++){let Te=A[ce];O=F[ce];let N=[];for(let P=0,W=Te.length;P<W;P++){let te=D(Te[P],O[P],oe);we(te.x,te.y,-le),Z===0&&N.push(te)}Z===0&&Q.push(N)}}j=Li.triangulateShape(q,Q)}let re=j.length,he=g+v;for(let q=0;q<k;q++){let Q=d?D(w[q],Y[q],he):w[q];x?(T.copy(b.normals[0]).multiplyScalar(Q.x),M.copy(b.binormals[0]).multiplyScalar(Q.y),R.copy(y[0]).add(T).add(M),we(R.x,R.y,R.z)):we(Q.x,Q.y,0)}for(let q=1;q<=f;q++)for(let Q=0;Q<k;Q++){let ie=d?D(w[Q],Y[Q],he):w[Q];x?(T.copy(b.normals[q]).multiplyScalar(ie.x),M.copy(b.binormals[q]).multiplyScalar(ie.y),R.copy(y[q]).add(T).add(M),we(R.x,R.y,R.z)):we(ie.x,ie.y,u/f*q)}for(let q=m-1;q>=0;q--){let Q=q/m,ie=h*Math.cos(Q*Math.PI/2),Z=g*Math.sin(Q*Math.PI/2)+v;for(let le=0,oe=L.length;le<oe;le++){let ce=D(L[le],G[le],Z);we(ce.x,ce.y,u+ie)}for(let le=0,oe=A.length;le<oe;le++){let ce=A[le];O=F[le];for(let ge=0,Te=ce.length;ge<Te;ge++){let N=D(ce[ge],O[ge],Z);x?we(N.x,N.y+y[f-1].y,y[f-1].x+ie):we(N.x,N.y,u+ie)}}}X(),ne();function X(){let q=r.length/3;if(d){let Q=0,ie=k*Q;for(let Z=0;Z<re;Z++){let le=j[Z];xe(le[2]+ie,le[1]+ie,le[0]+ie)}Q=f+m*2,ie=k*Q;for(let Z=0;Z<re;Z++){let le=j[Z];xe(le[0]+ie,le[1]+ie,le[2]+ie)}}else{for(let Q=0;Q<re;Q++){let ie=j[Q];xe(ie[2],ie[1],ie[0])}for(let Q=0;Q<re;Q++){let ie=j[Q];xe(ie[0]+k*f,ie[1]+k*f,ie[2]+k*f)}}i.addGroup(q,r.length/3-q,0)}function ne(){let q=r.length/3,Q=0;ve(L,Q),Q+=L.length;for(let ie=0,Z=A.length;ie<Z;ie++){let le=A[ie];ve(le,Q),Q+=le.length}i.addGroup(q,r.length/3-q,1)}function ve(q,Q){let ie=q.length;for(;--ie>=0;){let Z=ie,le=ie-1;le<0&&(le=q.length-1);for(let oe=0,ce=f+m*2;oe<ce;oe++){let ge=k*oe,Te=k*(oe+1),N=Q+Z+ge,P=Q+le+ge,W=Q+le+Te,te=Q+Z+Te;Ce(N,P,W,te)}}}function we(q,Q,ie){c.push(q),c.push(Q),c.push(ie)}function xe(q,Q,ie){ke(q),ke(Q),ke(ie);let Z=r.length/3,le=_.generateTopUV(i,r,Z-3,Z-2,Z-1);B(le[0]),B(le[1]),B(le[2])}function Ce(q,Q,ie,Z){ke(q),ke(Q),ke(Z),ke(Q),ke(ie),ke(Z);let le=r.length/3,oe=_.generateSideWallUV(i,r,le-6,le-3,le-2,le-1);B(oe[0]),B(oe[1]),B(oe[3]),B(oe[1]),B(oe[2]),B(oe[3])}function ke(q){r.push(c[q*3+0]),r.push(c[q*3+1]),r.push(c[q*3+2])}function B(q){s.push(q.x),s.push(q.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return Fv(t,i,e)}static fromJSON(e,t){let i=[];for(let s=0,o=e.shapes.length;s<o;s++){let a=t[e.shapes[s]];i.push(a)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new Gl[r.type]().fromJSON(r)),new n(i,e.options)}},Dv={generateTopUV:function(n,e,t,i,r){let s=e[t*3],o=e[t*3+1],a=e[i*3],c=e[i*3+1],l=e[r*3],f=e[r*3+1];return[new Ee(s,o),new Ee(a,c),new Ee(l,f)]},generateSideWallUV:function(n,e,t,i,r,s){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[i*3],f=e[i*3+1],u=e[i*3+2],d=e[r*3],h=e[r*3+1],g=e[r*3+2],v=e[s*3],m=e[s*3+1],p=e[s*3+2];return Math.abs(a-f)<Math.abs(o-l)?[new Ee(o,1-c),new Ee(l,1-u),new Ee(d,1-g),new Ee(v,1-p)]:[new Ee(a,1-c),new Ee(f,1-u),new Ee(h,1-g),new Ee(m,1-p)]}};function Fv(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,r=n.length;i<r;i++){let s=n[i];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Ir=class n extends Ye{constructor(e=[new Ee(0,-.5),new Ee(.5,0),new Ee(0,.5)],t=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:r},t=Math.floor(t),r=lt(r,0,Math.PI*2);let s=[],o=[],a=[],c=[],l=[],f=1/t,u=new V,d=new Ee,h=new V,g=new V,v=new V,m=0,p=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:m=e[_+1].x-e[_].x,p=e[_+1].y-e[_].y,h.x=p*1,h.y=-m,h.z=p*0,v.copy(h),h.normalize(),c.push(h.x,h.y,h.z);break;case e.length-1:c.push(v.x,v.y,v.z);break;default:m=e[_+1].x-e[_].x,p=e[_+1].y-e[_].y,h.x=p*1,h.y=-m,h.z=p*0,g.copy(h),h.x+=v.x,h.y+=v.y,h.z+=v.z,h.normalize(),c.push(h.x,h.y,h.z),v.copy(g)}for(let _=0;_<=t;_++){let y=i+_*f*r,x=Math.sin(y),b=Math.cos(y);for(let M=0;M<=e.length-1;M++){u.x=e[M].x*x,u.y=e[M].y,u.z=e[M].x*b,o.push(u.x,u.y,u.z),d.x=_/t,d.y=M/(e.length-1),a.push(d.x,d.y);let T=c[3*M+0]*x,R=c[3*M+1],S=c[3*M+0]*b;l.push(T,R,S)}}for(let _=0;_<t;_++)for(let y=0;y<e.length-1;y++){let x=y+_*e.length,b=x,M=x+e.length,T=x+e.length+1,R=x+1;s.push(b,M,R),s.push(T,R,M)}this.setIndex(s),this.setAttribute("position",new Le(o,3)),this.setAttribute("uv",new Le(a,2)),this.setAttribute("normal",new Le(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},dc=class n extends zl{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,r,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},Mt=class n extends Ye{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(i),c=Math.floor(r),l=a+1,f=c+1,u=e/a,d=t/c,h=[],g=[],v=[],m=[];for(let p=0;p<f;p++){let _=p*d-o;for(let y=0;y<l;y++){let x=y*u-s;g.push(x,-_,0),v.push(0,0,1),m.push(y/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let _=0;_<a;_++){let y=_+l*p,x=_+l*(p+1),b=_+1+l*(p+1),M=_+1+l*p;h.push(y,x,M),h.push(x,b,M)}this.setIndex(h),this.setAttribute("position",new Le(g,3)),this.setAttribute("normal",new Le(v,3)),this.setAttribute("uv",new Le(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},pc=class n extends Ye{constructor(e=.5,t=1,i=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:o},i=Math.max(3,i),r=Math.max(1,r);let a=[],c=[],l=[],f=[],u=e,d=(t-e)/r,h=new V,g=new Ee;for(let v=0;v<=r;v++){for(let m=0;m<=i;m++){let p=s+m/i*o;h.x=u*Math.cos(p),h.y=u*Math.sin(p),c.push(h.x,h.y,h.z),l.push(0,0,1),g.x=(h.x/t+1)/2,g.y=(h.y/t+1)/2,f.push(g.x,g.y)}u+=d}for(let v=0;v<r;v++){let m=v*(i+1);for(let p=0;p<i;p++){let _=p+m,y=_,x=_+i+1,b=_+i+2,M=_+1;a.push(y,x,M),a.push(x,b,M)}}this.setIndex(a),this.setAttribute("position",new Le(c,3)),this.setAttribute("normal",new Le(l,3)),this.setAttribute("uv",new Le(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Pr=class n extends Ye{constructor(e=new bt([new Ee(0,.5),new Ee(-.5,-.5),new Ee(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],r=[],s=[],o=[],a=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let f=0;f<e.length;f++)l(e[f]),this.addGroup(a,c,f),a+=c,c=0;this.setIndex(i),this.setAttribute("position",new Le(r,3)),this.setAttribute("normal",new Le(s,3)),this.setAttribute("uv",new Le(o,2));function l(f){let u=r.length/3,d=f.extractPoints(t),h=d.shape,g=d.holes;Li.isClockWise(h)===!1&&(h=h.reverse());for(let m=0,p=g.length;m<p;m++){let _=g[m];Li.isClockWise(_)===!0&&(g[m]=_.reverse())}let v=Li.triangulateShape(h,g);for(let m=0,p=g.length;m<p;m++){let _=g[m];h=h.concat(_)}for(let m=0,p=h.length;m<p;m++){let _=h[m];r.push(_.x,_.y,0),s.push(0,0,1),o.push(_.x,_.y)}for(let m=0,p=v.length;m<p;m++){let _=v[m],y=_[0]+u,x=_[1]+u,b=_[2]+u;i.push(y,x,b),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Uv(t,e)}static fromJSON(e,t){let i=[];for(let r=0,s=e.shapes.length;r<s;r++){let o=t[e.shapes[r]];i.push(o)}return new n(i,e.curveSegments)}};function Uv(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){let r=n[t];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e}var Mn=class n extends Ye{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,f=[],u=new V,d=new V,h=[],g=[],v=[],m=[];for(let p=0;p<=i;p++){let _=[],y=p/i,x=0;p===0&&o===0?x=.5/t:p===i&&c===Math.PI&&(x=-.5/t);for(let b=0;b<=t;b++){let M=b/t;u.x=-e*Math.cos(r+M*s)*Math.sin(o+y*a),u.y=e*Math.cos(o+y*a),u.z=e*Math.sin(r+M*s)*Math.sin(o+y*a),g.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),m.push(M+x,1-y),_.push(l++)}f.push(_)}for(let p=0;p<i;p++)for(let _=0;_<t;_++){let y=f[p][_+1],x=f[p][_],b=f[p+1][_],M=f[p+1][_+1];(p!==0||o>0)&&h.push(y,x,M),(p!==i-1||c<Math.PI)&&h.push(x,b,M)}this.setIndex(h),this.setAttribute("position",new Le(g,3)),this.setAttribute("normal",new Le(v,3)),this.setAttribute("uv",new Le(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Di=class n extends Ye{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s},i=Math.floor(i),r=Math.floor(r);let o=[],a=[],c=[],l=[],f=new V,u=new V,d=new V;for(let h=0;h<=i;h++)for(let g=0;g<=r;g++){let v=g/r*s,m=h/i*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(v),u.y=(e+t*Math.cos(m))*Math.sin(v),u.z=t*Math.sin(m),a.push(u.x,u.y,u.z),f.x=e*Math.cos(v),f.y=e*Math.sin(v),d.subVectors(u,f).normalize(),c.push(d.x,d.y,d.z),l.push(g/r),l.push(h/i)}for(let h=1;h<=i;h++)for(let g=1;g<=r;g++){let v=(r+1)*h+g-1,m=(r+1)*(h-1)+g-1,p=(r+1)*(h-1)+g,_=(r+1)*h+g;o.push(v,m,_),o.push(m,p,_)}this.setIndex(o),this.setAttribute("position",new Le(a,3)),this.setAttribute("normal",new Le(c,3)),this.setAttribute("uv",new Le(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Ki=class n extends Ye{constructor(e=new lc(new V(-1,-1,0),new V(-1,1,0),new V(1,1,0)),t=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:r,closed:s};let o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new V,c=new V,l=new Ee,f=new V,u=[],d=[],h=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new Le(u,3)),this.setAttribute("normal",new Le(d,3)),this.setAttribute("uv",new Le(h,2));function v(){for(let y=0;y<t;y++)m(y);m(s===!1?t:0),_(),p()}function m(y){f=e.getPointAt(y/t,f);let x=o.normals[y],b=o.binormals[y];for(let M=0;M<=r;M++){let T=M/r*Math.PI*2,R=Math.sin(T),S=-Math.cos(T);c.x=S*x.x+R*b.x,c.y=S*x.y+R*b.y,c.z=S*x.z+R*b.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=f.x+i*c.x,a.y=f.y+i*c.y,a.z=f.z+i*c.z,u.push(a.x,a.y,a.z)}}function p(){for(let y=1;y<=t;y++)for(let x=1;x<=r;x++){let b=(r+1)*(y-1)+(x-1),M=(r+1)*y+(x-1),T=(r+1)*y+x,R=(r+1)*(y-1)+x;g.push(b,M,R),g.push(M,T,R)}}function _(){for(let y=0;y<=t;y++)for(let x=0;x<=r;x++)l.x=y/t,l.y=x/r,h.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new Gl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var ft=class extends Rr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ne(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=jh,this.normalScale=new Ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var mc=class extends Rr{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=jh,this.normalScale=new Ee(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Qt,this.combine=dh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},gc=class extends Rr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=K0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ql=class extends Rr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Cl(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Nv(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Os=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];e:{t:{let o;n:{i:if(!(e<r)){for(let a=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=r,r=t[++i],e<r)break t}o=t.length;break n}if(!(e>=s)){let a=t[1];e<a&&(i=2,s=a);for(let c=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(r=s,s=t[--i-1],e>=s)break t}o=i,i=0;break n}break e}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=i[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Xl=class extends Os{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Wf,endingEnd:Wf}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],c=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case qf:s=e,a=2*t-i;break;case Xf:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case qf:o=e,c=2*i-t;break;case Xf:o=1,c=i+r[1]-r[0];break;default:o=e-1,c=t}let l=(i-t)*.5,f=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-i),this._offsetPrev=s*f,this._offsetNext=o*f}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,f=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,h=this._weightNext,g=(i-t)/(r-t),v=g*g,m=v*g,p=-d*m+2*d*v-d*g,_=(1+d)*m+(-1.5-2*d)*v+(-.5+d)*g+1,y=(-1-h)*m+(1.5+h)*v+.5*g,x=h*m-h*v;for(let b=0;b!==a;++b)s[b]=p*o[f+b]+_*o[l+b]+y*o[c+b]+x*o[u+b];return s}},Yl=class extends Os{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,f=(i-t)/(r-t),u=1-f;for(let d=0;d!==a;++d)s[d]=o[l+d]*u+o[c+d]*f;return s}},Zl=class extends Os{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},bi=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Cl(t,this.TimeBufferType),this.values=Cl(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Cl(e.times,Array),values:Cl(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Zl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Yl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Xl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Va:t=this.InterpolantFactoryMethodDiscrete;break;case Fl:t=this.InterpolantFactoryMethodLinear;break;case Il:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Va;case this.InterpolantFactoryMethodLinear:return Fl;case this.InterpolantFactoryMethodSmooth:return Il}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,s=0,o=r-1;for(;s!==r&&i[s]<e;)++s;for(;o!==-1&&i[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(r!==void 0&&Nv(r))for(let a=0,c=r.length;a!==c;++a){let l=r[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Il,s=e.length-1,o=1;for(let a=1;a<s;++a){let c=!1,l=e[a],f=e[a+1];if(l!==f&&(a!==1||l!==e[0]))if(r)c=!0;else{let u=a*i,d=u-i,h=u+i;for(let g=0;g!==i;++g){let v=t[u+g];if(v!==t[d+g]||v!==t[h+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*i,d=o*i;for(let h=0;h!==i;++h)t[d+h]=t[u+h]}++o}}if(s>0){e[o]=e[s];for(let a=s*i,c=o*i,l=0;l!==i;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};bi.prototype.ValueTypeName="";bi.prototype.TimeBufferType=Float32Array;bi.prototype.ValueBufferType=Float32Array;bi.prototype.DefaultInterpolation=Fl;var ss=class extends bi{constructor(e,t,i){super(e,t,i)}};ss.prototype.ValueTypeName="bool";ss.prototype.ValueBufferType=Array;ss.prototype.DefaultInterpolation=Va;ss.prototype.InterpolantFactoryMethodLinear=void 0;ss.prototype.InterpolantFactoryMethodSmooth=void 0;var $l=class extends bi{constructor(e,t,i,r){super(e,t,i,r)}};$l.prototype.ValueTypeName="color";var Kl=class extends bi{constructor(e,t,i,r){super(e,t,i,r)}};Kl.prototype.ValueTypeName="number";var Jl=class extends Os{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-t)/(r-t),l=e*a;for(let f=l+a;l!==f;l+=4)Lt.slerpFlat(s,0,o,l-a,o,l,c);return s}},vc=class extends bi{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new Jl(this.times,this.values,this.getValueSize(),e)}};vc.prototype.ValueTypeName="quaternion";vc.prototype.InterpolantFactoryMethodSmooth=void 0;var os=class extends bi{constructor(e,t,i){super(e,t,i)}};os.prototype.ValueTypeName="string";os.prototype.ValueBufferType=Array;os.prototype.DefaultInterpolation=Va;os.prototype.InterpolantFactoryMethodLinear=void 0;os.prototype.InterpolantFactoryMethodSmooth=void 0;var jl=class extends bi{constructor(e,t,i,r){super(e,t,i,r)}};jl.prototype.ValueTypeName="vector";var Ql=class{constructor(e,t,i){let r=this,s=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(f){a++,s===!1&&r.onStart!==void 0&&r.onStart(f,o,a),s=!0},this.itemEnd=function(f){o++,r.onProgress!==void 0&&r.onProgress(f,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(f){r.onError!==void 0&&r.onError(f)},this.resolveURL=function(f){return c?c(f):f},this.setURLModifier=function(f){return c=f,this},this.addHandler=function(f,u){return l.push(f,u),this},this.removeHandler=function(f){let u=l.indexOf(f);return u!==-1&&l.splice(u,2),this},this.getHandler=function(f){for(let u=0,d=l.length;u<d;u+=2){let h=l[u],g=l[u+1];if(h.global&&(h.lastIndex=0),h.test(f))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},fm=new Ql,eh=class{constructor(e){this.manager=e!==void 0?e:fm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};eh.DEFAULT_MATERIAL_NAME="__DEFAULT";var Wo=class extends an{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ne(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},zs=class extends Wo{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(an.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ne(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Hf=new Oe,y0=new V,_0=new V,th=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ee(512,512),this.mapType=Mi,this.map=null,this.mapPass=null,this.matrix=new Oe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new rs,this._frameExtents=new Ee(1,1),this._viewportCount=1,this._viewports=[new nt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;y0.setFromMatrixPosition(e.matrixWorld),t.position.copy(y0),_0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(_0),t.updateMatrixWorld(),Hf.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Hf,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Hf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var b0=new Oe,Na=new V,Vf=new V,Qf=class extends th{constructor(){super(new Kt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ee(4,2),this._viewportCount=6,this._viewports=[new nt(2,1,1,1),new nt(0,1,1,1),new nt(3,1,1,1),new nt(1,1,1,1),new nt(3,0,1,1),new nt(1,0,1,1)],this._cubeDirections=[new V(1,0,0),new V(-1,0,0),new V(0,0,1),new V(0,0,-1),new V(0,1,0),new V(0,-1,0)],this._cubeUps=[new V(0,1,0),new V(0,1,0),new V(0,1,0),new V(0,1,0),new V(0,0,1),new V(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,r=this.matrix,s=e.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),Na.setFromMatrixPosition(e.matrixWorld),i.position.copy(Na),Vf.copy(i.position),Vf.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(Vf),i.updateMatrixWorld(),r.makeTranslation(-Na.x,-Na.y,-Na.z),b0.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(b0,i.coordinateSystem,i.reversedDepth)}},or=class extends Wo{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new Qf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Hs=class extends Ns{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,o=i+e,a=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=f*this.view.offsetY,c=a-f*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ed=class extends th{constructor(){super(new Hs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Vs=class extends Wo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(an.DEFAULT_UP),this.updateMatrix(),this.target=new an,this.shadow=new ed}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var nh=class extends Kt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var yd="\\[\\]\\.:\\/",Bv=new RegExp("["+yd+"]","g"),_d="[^"+yd+"]",kv="[^"+yd.replace("\\.","")+"]",Ov=/((?:WC+[\/:])*)/.source.replace("WC",_d),zv=/(WCOD+)?/.source.replace("WCOD",kv),Hv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",_d),Vv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",_d),Gv=new RegExp("^"+Ov+zv+Hv+Vv+"$"),Wv=["material","materials","bones","map"],td=class{constructor(e,t,i){let r=i||Pt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Pt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Bv,"")}static parseTrackName(e){let t=Gv.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);Wv.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let c=i(a.children);if(c)return c}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let f=0;f<e.length;f++)if(e[f].name===l){l=f;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[r];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Pt.Composite=td;Pt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Pt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Pt.prototype.GetterByBindingType=[Pt.prototype._getValue_direct,Pt.prototype._getValue_array,Pt.prototype._getValue_arrayElement,Pt.prototype._getValue_toArray];Pt.prototype.SetterByBindingTypeAndVersioning=[[Pt.prototype._setValue_direct,Pt.prototype._setValue_direct_setNeedsUpdate,Pt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_array,Pt.prototype._setValue_array_setNeedsUpdate,Pt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_arrayElement,Pt.prototype._setValue_arrayElement_setNeedsUpdate,Pt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Pt.prototype._setValue_fromArray,Pt.prototype._setValue_fromArray_setNeedsUpdate,Pt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var PE=new Float32Array(1);function bd(n,e,t,i){let r=qv(i);switch(t){case hd:return n*e;case bh:return n*e/r.components*r.byteLength;case bc:return n*e/r.components*r.byteLength;case lr:return n*e*2/r.components*r.byteLength;case Mh:return n*e*2/r.components*r.byteLength;case ud:return n*e*3/r.components*r.byteLength;case qn:return n*e*4/r.components*r.byteLength;case wh:return n*e*4/r.components*r.byteLength;case Mc:case wc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ec:case Sc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Sh:case Ah:return Math.max(n,16)*Math.max(e,8)/4;case Eh:case Th:return Math.max(n,8)*Math.max(e,8)/2;case Rh:case Ch:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ih:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ph:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Lh:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Dh:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Fh:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Uh:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Nh:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Bh:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case kh:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Oh:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case zh:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Hh:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Vh:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Gh:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Wh:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case qh:case Xh:case Yh:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Zh:case $h:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Kh:case Jh:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function qv(n){switch(n){case Mi:case od:return{byteLength:1,components:1};case qo:case ad:case cr:return{byteLength:2,components:1};case yh:case _h:return{byteLength:2,components:4};case Fr:case xh:case si:return{byteLength:4,components:1};case cd:case ld:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Nm(){let n=null,e=!1,t=null,i=null;function r(s,o){t(s,o),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function jv(n){let e=new WeakMap;function t(a,c){let l=a.array,f=a.usage,u=l.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,l,f),a.onUploadCallback();let h;if(l instanceof Float32Array)h=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)h=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?h=n.HALF_FLOAT:h=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)h=n.SHORT;else if(l instanceof Uint32Array)h=n.UNSIGNED_INT;else if(l instanceof Int32Array)h=n.INT;else if(l instanceof Int8Array)h=n.BYTE;else if(l instanceof Uint8Array)h=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)h=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:h,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function i(a,c,l){let f=c.array,u=c.updateRanges;if(n.bindBuffer(l,a),u.length===0)n.bufferSubData(l,0,f);else{u.sort((h,g)=>h.start-g.start);let d=0;for(let h=1;h<u.length;h++){let g=u[d],v=u[h];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,u[d]=v)}u.length=d+1;for(let h=0,g=u.length;h<g;h++){let v=u[h];n.bufferSubData(l,v.start*f.BYTES_PER_ELEMENT,f,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(n.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let f=e.get(a);(!f||f.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:r,remove:s,update:o}}var Qv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ex=`#ifdef USE_ALPHAHASH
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
#endif`,tx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,nx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ix=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,rx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,sx=`#ifdef USE_AOMAP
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
#endif`,ox=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ax=`#ifdef USE_BATCHING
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
#endif`,cx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,lx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,hx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ux=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,fx=`#ifdef USE_IRIDESCENCE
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
#endif`,dx=`#ifdef USE_BUMPMAP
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
#endif`,px=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,mx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,gx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,vx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,xx=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,yx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,_x=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,bx=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Mx=`#define PI 3.141592653589793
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
} // validated`,wx=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ex=`vec3 transformedNormal = objectNormal;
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
#endif`,Sx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Tx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ax=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Rx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Cx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ix=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Px=`#ifdef USE_ENVMAP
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
#endif`,Lx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Dx=`#ifdef USE_ENVMAP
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
#endif`,Fx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ux=`#ifdef USE_ENVMAP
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
#endif`,Nx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Bx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,kx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ox=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,zx=`#ifdef USE_GRADIENTMAP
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
}`,Hx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Vx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Gx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Wx=`uniform bool receiveShadow;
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
#endif`,qx=`#ifdef USE_ENVMAP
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
#endif`,Xx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Yx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Zx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,$x=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Kx=`PhysicalMaterial material;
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
#endif`,Jx=`struct PhysicalMaterial {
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
}`,jx=`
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
#endif`,Qx=`#if defined( RE_IndirectDiffuse )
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
#endif`,ey=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ty=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ny=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,iy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ry=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,sy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,oy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ay=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,cy=`#if defined( USE_POINTS_UV )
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
#endif`,ly=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,hy=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,uy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,fy=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,dy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,py=`#ifdef USE_MORPHTARGETS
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
#endif`,my=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,vy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,xy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_y=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,by=`#ifdef USE_NORMALMAP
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
#endif`,My=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,wy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ey=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Sy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ty=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ay=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ry=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Cy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Iy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Py=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ly=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Dy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Fy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Uy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ny=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,By=`float getShadowMask() {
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
}`,ky=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Oy=`#ifdef USE_SKINNING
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
#endif`,zy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Hy=`#ifdef USE_SKINNING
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
#endif`,Vy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Gy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Wy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,qy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Xy=`#ifdef USE_TRANSMISSION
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
#endif`,Yy=`#ifdef USE_TRANSMISSION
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
#endif`,Zy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$y=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ky=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,jy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Qy=`uniform sampler2D t2D;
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
}`,e_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,t_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,n_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,i_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,r_=`#include <common>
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
}`,s_=`#if DEPTH_PACKING == 3200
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
}`,o_=`#define DISTANCE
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
}`,a_=`#define DISTANCE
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
}`,c_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,l_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,h_=`uniform float scale;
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
}`,u_=`uniform vec3 diffuse;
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
}`,f_=`#include <common>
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
}`,d_=`uniform vec3 diffuse;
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
}`,p_=`#define LAMBERT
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
}`,m_=`#define LAMBERT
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
}`,g_=`#define MATCAP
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
}`,v_=`#define MATCAP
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
}`,x_=`#define NORMAL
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
}`,y_=`#define NORMAL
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
}`,__=`#define PHONG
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
}`,b_=`#define PHONG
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
}`,M_=`#define STANDARD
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
}`,w_=`#define STANDARD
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
}`,E_=`#define TOON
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
}`,S_=`#define TOON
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
}`,T_=`uniform float size;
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
}`,A_=`uniform vec3 diffuse;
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
}`,R_=`#include <common>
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
}`,C_=`uniform vec3 color;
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
}`,I_=`uniform float rotation;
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
}`,P_=`uniform vec3 diffuse;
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
}`,st={alphahash_fragment:Qv,alphahash_pars_fragment:ex,alphamap_fragment:tx,alphamap_pars_fragment:nx,alphatest_fragment:ix,alphatest_pars_fragment:rx,aomap_fragment:sx,aomap_pars_fragment:ox,batching_pars_vertex:ax,batching_vertex:cx,begin_vertex:lx,beginnormal_vertex:hx,bsdfs:ux,iridescence_fragment:fx,bumpmap_pars_fragment:dx,clipping_planes_fragment:px,clipping_planes_pars_fragment:mx,clipping_planes_pars_vertex:gx,clipping_planes_vertex:vx,color_fragment:xx,color_pars_fragment:yx,color_pars_vertex:_x,color_vertex:bx,common:Mx,cube_uv_reflection_fragment:wx,defaultnormal_vertex:Ex,displacementmap_pars_vertex:Sx,displacementmap_vertex:Tx,emissivemap_fragment:Ax,emissivemap_pars_fragment:Rx,colorspace_fragment:Cx,colorspace_pars_fragment:Ix,envmap_fragment:Px,envmap_common_pars_fragment:Lx,envmap_pars_fragment:Dx,envmap_pars_vertex:Fx,envmap_physical_pars_fragment:qx,envmap_vertex:Ux,fog_vertex:Nx,fog_pars_vertex:Bx,fog_fragment:kx,fog_pars_fragment:Ox,gradientmap_pars_fragment:zx,lightmap_pars_fragment:Hx,lights_lambert_fragment:Vx,lights_lambert_pars_fragment:Gx,lights_pars_begin:Wx,lights_toon_fragment:Xx,lights_toon_pars_fragment:Yx,lights_phong_fragment:Zx,lights_phong_pars_fragment:$x,lights_physical_fragment:Kx,lights_physical_pars_fragment:Jx,lights_fragment_begin:jx,lights_fragment_maps:Qx,lights_fragment_end:ey,logdepthbuf_fragment:ty,logdepthbuf_pars_fragment:ny,logdepthbuf_pars_vertex:iy,logdepthbuf_vertex:ry,map_fragment:sy,map_pars_fragment:oy,map_particle_fragment:ay,map_particle_pars_fragment:cy,metalnessmap_fragment:ly,metalnessmap_pars_fragment:hy,morphinstance_vertex:uy,morphcolor_vertex:fy,morphnormal_vertex:dy,morphtarget_pars_vertex:py,morphtarget_vertex:my,normal_fragment_begin:gy,normal_fragment_maps:vy,normal_pars_fragment:xy,normal_pars_vertex:yy,normal_vertex:_y,normalmap_pars_fragment:by,clearcoat_normal_fragment_begin:My,clearcoat_normal_fragment_maps:wy,clearcoat_pars_fragment:Ey,iridescence_pars_fragment:Sy,opaque_fragment:Ty,packing:Ay,premultiplied_alpha_fragment:Ry,project_vertex:Cy,dithering_fragment:Iy,dithering_pars_fragment:Py,roughnessmap_fragment:Ly,roughnessmap_pars_fragment:Dy,shadowmap_pars_fragment:Fy,shadowmap_pars_vertex:Uy,shadowmap_vertex:Ny,shadowmask_pars_fragment:By,skinbase_vertex:ky,skinning_pars_vertex:Oy,skinning_vertex:zy,skinnormal_vertex:Hy,specularmap_fragment:Vy,specularmap_pars_fragment:Gy,tonemapping_fragment:Wy,tonemapping_pars_fragment:qy,transmission_fragment:Xy,transmission_pars_fragment:Yy,uv_pars_fragment:Zy,uv_pars_vertex:$y,uv_vertex:Ky,worldpos_vertex:Jy,background_vert:jy,background_frag:Qy,backgroundCube_vert:e_,backgroundCube_frag:t_,cube_vert:n_,cube_frag:i_,depth_vert:r_,depth_frag:s_,distanceRGBA_vert:o_,distanceRGBA_frag:a_,equirect_vert:c_,equirect_frag:l_,linedashed_vert:h_,linedashed_frag:u_,meshbasic_vert:f_,meshbasic_frag:d_,meshlambert_vert:p_,meshlambert_frag:m_,meshmatcap_vert:g_,meshmatcap_frag:v_,meshnormal_vert:x_,meshnormal_frag:y_,meshphong_vert:__,meshphong_frag:b_,meshphysical_vert:M_,meshphysical_frag:w_,meshtoon_vert:E_,meshtoon_frag:S_,points_vert:T_,points_frag:A_,shadow_vert:R_,shadow_frag:C_,sprite_vert:I_,sprite_frag:P_},ze={common:{diffuse:{value:new Ne(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new at}},envmap:{envMap:{value:null},envMapRotation:{value:new at},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new at}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new at}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new at},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new at},normalScale:{value:new Ee(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new at},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new at}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new at}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new at}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ne(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ne(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0},uvTransform:{value:new at}},sprite:{diffuse:{value:new Ne(16777215)},opacity:{value:1},center:{value:new Ee(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}}},hr={basic:{uniforms:kn([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.fog]),vertexShader:st.meshbasic_vert,fragmentShader:st.meshbasic_frag},lambert:{uniforms:kn([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,ze.lights,{emissive:{value:new Ne(0)}}]),vertexShader:st.meshlambert_vert,fragmentShader:st.meshlambert_frag},phong:{uniforms:kn([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,ze.lights,{emissive:{value:new Ne(0)},specular:{value:new Ne(1118481)},shininess:{value:30}}]),vertexShader:st.meshphong_vert,fragmentShader:st.meshphong_frag},standard:{uniforms:kn([ze.common,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.roughnessmap,ze.metalnessmap,ze.fog,ze.lights,{emissive:{value:new Ne(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag},toon:{uniforms:kn([ze.common,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.gradientmap,ze.fog,ze.lights,{emissive:{value:new Ne(0)}}]),vertexShader:st.meshtoon_vert,fragmentShader:st.meshtoon_frag},matcap:{uniforms:kn([ze.common,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,{matcap:{value:null}}]),vertexShader:st.meshmatcap_vert,fragmentShader:st.meshmatcap_frag},points:{uniforms:kn([ze.points,ze.fog]),vertexShader:st.points_vert,fragmentShader:st.points_frag},dashed:{uniforms:kn([ze.common,ze.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:st.linedashed_vert,fragmentShader:st.linedashed_frag},depth:{uniforms:kn([ze.common,ze.displacementmap]),vertexShader:st.depth_vert,fragmentShader:st.depth_frag},normal:{uniforms:kn([ze.common,ze.bumpmap,ze.normalmap,ze.displacementmap,{opacity:{value:1}}]),vertexShader:st.meshnormal_vert,fragmentShader:st.meshnormal_frag},sprite:{uniforms:kn([ze.sprite,ze.fog]),vertexShader:st.sprite_vert,fragmentShader:st.sprite_frag},background:{uniforms:{uvTransform:{value:new at},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:st.background_vert,fragmentShader:st.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new at}},vertexShader:st.backgroundCube_vert,fragmentShader:st.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:st.cube_vert,fragmentShader:st.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:st.equirect_vert,fragmentShader:st.equirect_frag},distanceRGBA:{uniforms:kn([ze.common,ze.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:st.distanceRGBA_vert,fragmentShader:st.distanceRGBA_frag},shadow:{uniforms:kn([ze.lights,ze.fog,{color:{value:new Ne(0)},opacity:{value:1}}]),vertexShader:st.shadow_vert,fragmentShader:st.shadow_frag}};hr.physical={uniforms:kn([hr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new at},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new at},clearcoatNormalScale:{value:new Ee(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new at},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new at},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new at},sheen:{value:0},sheenColor:{value:new Ne(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new at},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new at},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new at},transmissionSamplerSize:{value:new Ee},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new at},attenuationDistance:{value:0},attenuationColor:{value:new Ne(0)},specularColor:{value:new Ne(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new at},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new at},anisotropyVector:{value:new Ee},anisotropyMap:{value:null},anisotropyMapTransform:{value:new at}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag};var eu={r:0,b:0,g:0},Zs=new Qt,L_=new Oe;function D_(n,e,t,i,r,s,o){let a=new Ne(0),c=s===!0?0:1,l,f,u=null,d=0,h=null;function g(y){let x=y.isScene===!0?y.background:null;return x&&x.isTexture&&(x=(y.backgroundBlurriness>0?t:e).get(x)),x}function v(y){let x=!1,b=g(y);b===null?p(a,c):b&&b.isColor&&(p(b,1),x=!0);let M=n.xr.getEnvironmentBlendMode();M==="additive"?i.buffers.color.setClear(0,0,0,1,o):M==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||x)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(y,x){let b=g(x);b&&(b.isCubeTexture||b.mapping===yc)?(f===void 0&&(f=new Ve(new dt(1,1,1),new xt({name:"BackgroundCubeMaterial",uniforms:Ys(hr.backgroundCube.uniforms),vertexShader:hr.backgroundCube.vertexShader,fragmentShader:hr.backgroundCube.fragmentShader,side:wn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(M,T,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(f)),Zs.copy(x.backgroundRotation),Zs.x*=-1,Zs.y*=-1,Zs.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Zs.y*=-1,Zs.z*=-1),f.material.uniforms.envMap.value=b,f.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(L_.makeRotationFromEuler(Zs)),f.material.toneMapped=gt.getTransfer(b.colorSpace)!==wt,(u!==b||d!==b.version||h!==n.toneMapping)&&(f.material.needsUpdate=!0,u=b,d=b.version,h=n.toneMapping),f.layers.enableAll(),y.unshift(f,f.geometry,f.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new Ve(new Mt(2,2),new xt({name:"BackgroundMaterial",uniforms:Ys(hr.background.uniforms),vertexShader:hr.background.vertexShader,fragmentShader:hr.background.fragmentShader,side:Tr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=gt.getTransfer(b.colorSpace)!==wt,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(u!==b||d!==b.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,u=b,d=b.version,h=n.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,x){y.getRGB(eu,vd(n)),i.buffers.color.setClear(eu.r,eu.g,eu.b,x,o)}function _(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,x=1){a.set(y),c=x,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,p(a,c)},render:v,addToRenderList:m,dispose:_}}function F_(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=d(null),s=r,o=!1;function a(w,A,E,C,I){let L=!1,D=u(C,E,A);s!==D&&(s=D,l(s.object)),L=h(w,C,E,I),L&&g(w,C,E,I),I!==null&&e.update(I,n.ELEMENT_ARRAY_BUFFER),(L||o)&&(o=!1,x(w,A,E,C),I!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(I).buffer))}function c(){return n.createVertexArray()}function l(w){return n.bindVertexArray(w)}function f(w){return n.deleteVertexArray(w)}function u(w,A,E){let C=E.wireframe===!0,I=i[w.id];I===void 0&&(I={},i[w.id]=I);let L=I[A.id];L===void 0&&(L={},I[A.id]=L);let D=L[C];return D===void 0&&(D=d(c()),L[C]=D),D}function d(w){let A=[],E=[],C=[];for(let I=0;I<t;I++)A[I]=0,E[I]=0,C[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:A,enabledAttributes:E,attributeDivisors:C,object:w,attributes:{},index:null}}function h(w,A,E,C){let I=s.attributes,L=A.attributes,D=0,k=E.getAttributes();for(let U in k)if(k[U].location>=0){let F=I[U],O=L[U];if(O===void 0&&(U==="instanceMatrix"&&w.instanceMatrix&&(O=w.instanceMatrix),U==="instanceColor"&&w.instanceColor&&(O=w.instanceColor)),F===void 0||F.attribute!==O||O&&F.data!==O.data)return!0;D++}return s.attributesNum!==D||s.index!==C}function g(w,A,E,C){let I={},L=A.attributes,D=0,k=E.getAttributes();for(let U in k)if(k[U].location>=0){let F=L[U];F===void 0&&(U==="instanceMatrix"&&w.instanceMatrix&&(F=w.instanceMatrix),U==="instanceColor"&&w.instanceColor&&(F=w.instanceColor));let O={};O.attribute=F,F&&F.data&&(O.data=F.data),I[U]=O,D++}s.attributes=I,s.attributesNum=D,s.index=C}function v(){let w=s.newAttributes;for(let A=0,E=w.length;A<E;A++)w[A]=0}function m(w){p(w,0)}function p(w,A){let E=s.newAttributes,C=s.enabledAttributes,I=s.attributeDivisors;E[w]=1,C[w]===0&&(n.enableVertexAttribArray(w),C[w]=1),I[w]!==A&&(n.vertexAttribDivisor(w,A),I[w]=A)}function _(){let w=s.newAttributes,A=s.enabledAttributes;for(let E=0,C=A.length;E<C;E++)A[E]!==w[E]&&(n.disableVertexAttribArray(E),A[E]=0)}function y(w,A,E,C,I,L,D){D===!0?n.vertexAttribIPointer(w,A,E,I,L):n.vertexAttribPointer(w,A,E,C,I,L)}function x(w,A,E,C){v();let I=C.attributes,L=E.getAttributes(),D=A.defaultAttributeValues;for(let k in L){let U=L[k];if(U.location>=0){let G=I[k];if(G===void 0&&(k==="instanceMatrix"&&w.instanceMatrix&&(G=w.instanceMatrix),k==="instanceColor"&&w.instanceColor&&(G=w.instanceColor)),G!==void 0){let F=G.normalized,O=G.itemSize,Y=e.get(G);if(Y===void 0)continue;let j=Y.buffer,re=Y.type,he=Y.bytesPerElement,X=re===n.INT||re===n.UNSIGNED_INT||G.gpuType===xh;if(G.isInterleavedBufferAttribute){let ne=G.data,ve=ne.stride,we=G.offset;if(ne.isInstancedInterleavedBuffer){for(let xe=0;xe<U.locationSize;xe++)p(U.location+xe,ne.meshPerAttribute);w.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let xe=0;xe<U.locationSize;xe++)m(U.location+xe);n.bindBuffer(n.ARRAY_BUFFER,j);for(let xe=0;xe<U.locationSize;xe++)y(U.location+xe,O/U.locationSize,re,F,ve*he,(we+O/U.locationSize*xe)*he,X)}else{if(G.isInstancedBufferAttribute){for(let ne=0;ne<U.locationSize;ne++)p(U.location+ne,G.meshPerAttribute);w.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let ne=0;ne<U.locationSize;ne++)m(U.location+ne);n.bindBuffer(n.ARRAY_BUFFER,j);for(let ne=0;ne<U.locationSize;ne++)y(U.location+ne,O/U.locationSize,re,F,O*he,O/U.locationSize*ne*he,X)}}else if(D!==void 0){let F=D[k];if(F!==void 0)switch(F.length){case 2:n.vertexAttrib2fv(U.location,F);break;case 3:n.vertexAttrib3fv(U.location,F);break;case 4:n.vertexAttrib4fv(U.location,F);break;default:n.vertexAttrib1fv(U.location,F)}}}}_()}function b(){R();for(let w in i){let A=i[w];for(let E in A){let C=A[E];for(let I in C)f(C[I].object),delete C[I];delete A[E]}delete i[w]}}function M(w){if(i[w.id]===void 0)return;let A=i[w.id];for(let E in A){let C=A[E];for(let I in C)f(C[I].object),delete C[I];delete A[E]}delete i[w.id]}function T(w){for(let A in i){let E=i[A];if(E[w.id]===void 0)continue;let C=E[w.id];for(let I in C)f(C[I].object),delete C[I];delete E[w.id]}}function R(){S(),o=!0,s!==r&&(s=r,l(s.object))}function S(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:R,resetDefaultState:S,dispose:b,releaseStatesOfGeometry:M,releaseStatesOfProgram:T,initAttributes:v,enableAttribute:m,disableUnusedAttributes:_}}function U_(n,e,t){let i;function r(l){i=l}function s(l,f){n.drawArrays(i,l,f),t.update(f,i,1)}function o(l,f,u){u!==0&&(n.drawArraysInstanced(i,l,f,u),t.update(f,i,u))}function a(l,f,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,f,0,u);let h=0;for(let g=0;g<u;g++)h+=f[g];t.update(h,i,1)}function c(l,f,u,d){if(u===0)return;let h=e.get("WEBGL_multi_draw");if(h===null)for(let g=0;g<l.length;g++)o(l[g],f[g],d[g]);else{h.multiDrawArraysInstancedWEBGL(i,l,0,f,0,d,0,u);let g=0;for(let v=0;v<u;v++)g+=f[v]*d[v];t.update(g,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function N_(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let T=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(T){return!(T!==qn&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){let R=T===cr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(T!==Mi&&i.convert(T)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==si&&!R)}function c(T){if(T==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",f=c(l);f!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",f,"instead."),l=f);let u=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),b=g>0,M=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:h,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:x,vertexTextures:b,maxSamples:M}}function B_(n){let e=this,t=null,i=0,r=!1,s=!1,o=new Ii,a=new at,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let h=u.length!==0||d||i!==0||r;return r=d,i=u.length,h},this.beginShadows=function(){s=!0,f(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,d){t=f(u,d,0)},this.setState=function(u,d,h){let g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,p=n.get(u);if(!r||g===null||g.length===0||s&&!m)s?f(null):l();else{let _=s?0:i,y=_*4,x=p.clippingState||null;c.value=x,x=f(g,d,y,h);for(let b=0;b!==y;++b)x[b]=t[b];p.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function f(u,d,h,g){let v=u!==null?u.length:0,m=null;if(v!==0){if(m=c.value,g!==!0||m===null){let p=h+v*4,_=d.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,x=h;y!==v;++y,x+=4)o.copy(u[y]).applyMatrix4(_,a),o.normal.toArray(m,x),m[x+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function k_(n){let e=new WeakMap;function t(o,a){return a===mh?o.mapping=Ws:a===gh&&(o.mapping=qs),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===mh||a===gh)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new kl(c.height);return l.fromEquirectangularTexture(n,o),e.set(o,l),o.addEventListener("dispose",r),t(l.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}var $o=4,dm=[.125,.215,.35,.446,.526,.582],Js=20,Md=new Hs,pm=new Ne,wd=null,Ed=0,Sd=0,Td=!1,Ks=(1+Math.sqrt(5))/2,Zo=1/Ks,mm=[new V(-Ks,Zo,0),new V(Ks,Zo,0),new V(-Zo,0,Ks),new V(Zo,0,Ks),new V(0,Ks,-Zo),new V(0,Ks,Zo),new V(-1,1,-1),new V(1,1,-1),new V(-1,1,1),new V(1,1,1)],O_=new V,Jo=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100,s={}){let{size:o=256,position:a=O_}=s;wd=this._renderer.getRenderTarget(),Ed=this._renderer.getActiveCubeFace(),Sd=this._renderer.getActiveMipmapLevel(),Td=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,r,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=xm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=vm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(wd,Ed,Sd),this._renderer.xr.enabled=Td,e.scissorTest=!1,tu(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ws||e.mapping===qs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),wd=this._renderer.getRenderTarget(),Ed=this._renderer.getActiveCubeFace(),Sd=this._renderer.getActiveMipmapLevel(),Td=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:St,minFilter:St,generateMipmaps:!1,type:cr,format:qn,colorSpace:Us,depthBuffer:!1},r=gm(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=gm(e,t,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=z_(s)),this._blurMaterial=H_(s,e,t)}return r}_compileMaterial(e){let t=new Ve(this._lodPlanes[0],e);this._renderer.compile(t,Md)}_sceneToCubeUV(e,t,i,r,s){let c=new Kt(90,1,t,i),l=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,h=u.toneMapping;u.getClearColor(pm),u.toneMapping=Dr,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(r),u.clearDepth(),u.setRenderTarget(null));let v=new _n({name:"PMREM.Background",side:wn,depthWrite:!1,depthTest:!1}),m=new Ve(new dt,v),p=!1,_=e.background;_?_.isColor&&(v.color.copy(_),e.background=null,p=!0):(v.color.copy(pm),p=!0);for(let y=0;y<6;y++){let x=y%3;x===0?(c.up.set(0,l[y],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+f[y],s.y,s.z)):x===1?(c.up.set(0,0,l[y]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+f[y],s.z)):(c.up.set(0,l[y],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+f[y]));let b=this._cubeSize;tu(r,x*b,y>2?b:0,b,b),u.setRenderTarget(r),p&&u.render(m,c),u.render(e,c)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=h,u.autoClear=d,e.background=_}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===Ws||e.mapping===qs;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=xm()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=vm());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new Ve(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let c=this._cubeSize;tu(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(o,Md)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=mm[(r-s-1)%mm.length];this._blur(e,s-1,s,o,a)}t.autoClear=i}_blur(e,t,i,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,r,"latitudinal",s),this._halfBlur(o,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let f=3,u=new Ve(this._lodPlanes[r],l),d=l.uniforms,h=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*h):2*Math.PI/(2*Js-1),v=s/g,m=isFinite(s)?1+Math.floor(f*v):Js;m>Js&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Js}`);let p=[],_=0;for(let T=0;T<Js;++T){let R=T/v,S=Math.exp(-R*R/2);p.push(S),T===0?_+=S:T<m&&(_+=2*S)}for(let T=0;T<p.length;T++)p[T]=p[T]/_;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:y}=this;d.dTheta.value=g,d.mipInt.value=y-i;let x=this._sizeLods[r],b=3*x*(r>y-$o?r-y+$o:0),M=4*(this._cubeSize-x);tu(t,b,M,3*x,2*x),c.setRenderTarget(t),c.render(u,Md)}};function z_(n){let e=[],t=[],i=[],r=n,s=n-$o+1+dm.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);t.push(a);let c=1/a;o>n-$o?c=dm[o-n+$o-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),f=-l,u=1+l,d=[f,f,u,f,u,u,f,f,u,u,f,u],h=6,g=6,v=3,m=2,p=1,_=new Float32Array(v*g*h),y=new Float32Array(m*g*h),x=new Float32Array(p*g*h);for(let M=0;M<h;M++){let T=M%3*2/3-1,R=M>2?0:-1,S=[T,R,0,T+2/3,R,0,T+2/3,R+1,0,T,R,0,T+2/3,R+1,0,T,R+1,0];_.set(S,v*g*M),y.set(d,m*g*M);let w=[M,M,M,M,M,M];x.set(w,p*g*M)}let b=new Ye;b.setAttribute("position",new et(_,v)),b.setAttribute("uv",new et(y,m)),b.setAttribute("faceIndex",new et(x,p)),e.push(b),r>$o&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function gm(n,e,t){let i=new on(n,e,t);return i.texture.mapping=yc,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function tu(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function H_(n,e,t){let i=new Float32Array(Js),r=new V(0,1,0);return new xt({name:"SphericalGaussianBlur",defines:{n:Js,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Nd(),fragmentShader:`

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
		`,blending:Lr,depthTest:!1,depthWrite:!1})}function vm(){return new xt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Nd(),fragmentShader:`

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
		`,blending:Lr,depthTest:!1,depthWrite:!1})}function xm(){return new xt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Nd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Lr,depthTest:!1,depthWrite:!1})}function Nd(){return`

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
	`}function V_(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===mh||c===gh,f=c===Ws||c===qs;if(l||f){let u=e.get(a),d=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new Jo(n)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let h=a.image;return l&&h&&h.height>0||f&&h&&r(h)?(t===null&&(t=new Jo(n)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function r(a){let c=0,l=6;for(let f=0;f<l;f++)a[f]!==void 0&&c++;return c===l}function s(a){let c=a.target;c.removeEventListener("dispose",s);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function G_(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&No("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function W_(n,e,t,i){let r={},s=new WeakMap;function o(u){let d=u.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete r[d.id];let h=s.get(d);h&&(e.remove(h),s.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(u,d){return r[d.id]===!0||(d.addEventListener("dispose",o),r[d.id]=!0,t.memory.geometries++),d}function c(u){let d=u.attributes;for(let h in d)e.update(d[h],n.ARRAY_BUFFER)}function l(u){let d=[],h=u.index,g=u.attributes.position,v=0;if(h!==null){let _=h.array;v=h.version;for(let y=0,x=_.length;y<x;y+=3){let b=_[y+0],M=_[y+1],T=_[y+2];d.push(b,M,M,T,T,b)}}else if(g!==void 0){let _=g.array;v=g.version;for(let y=0,x=_.length/3-1;y<x;y+=3){let b=y+0,M=y+1,T=y+2;d.push(b,M,M,T,T,b)}}else return;let m=new(gd(d)?ja:Ja)(d,1);m.version=v;let p=s.get(u);p&&e.remove(p),s.set(u,m)}function f(u){let d=s.get(u);if(d){let h=u.index;h!==null&&d.version<h.version&&l(u)}else l(u);return s.get(u)}return{get:a,update:c,getWireframeAttribute:f}}function q_(n,e,t){let i;function r(d){i=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function c(d,h){n.drawElements(i,h,s,d*o),t.update(h,i,1)}function l(d,h,g){g!==0&&(n.drawElementsInstanced(i,h,s,d*o,g),t.update(h,i,g))}function f(d,h,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,s,d,0,g);let m=0;for(let p=0;p<g;p++)m+=h[p];t.update(m,i,1)}function u(d,h,g,v){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)l(d[p]/o,h[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(i,h,0,s,d,0,v,0,g);let p=0;for(let _=0;_<g;_++)p+=h[_]*v[_];t.update(p,i,1)}}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=f,this.renderMultiDrawInstances=u}function X_(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function Y_(n,e,t){let i=new WeakMap,r=new nt;function s(o,a,c){let l=o.morphTargetInfluences,f=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=f!==void 0?f.length:0,d=i.get(a);if(d===void 0||d.count!==u){let S=function(){T.dispose(),i.delete(a),a.removeEventListener("dispose",S)};d!==void 0&&d.texture.dispose();let h=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],y=0;h===!0&&(y=1),g===!0&&(y=2),v===!0&&(y=3);let x=a.attributes.position.count*y,b=1;x>e.maxTextureSize&&(b=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let M=new Float32Array(x*b*4*u),T=new Xa(M,x,b,u);T.type=si,T.needsUpdate=!0;let R=y*4;for(let w=0;w<u;w++){let A=m[w],E=p[w],C=_[w],I=x*b*4*w;for(let L=0;L<A.count;L++){let D=L*R;h===!0&&(r.fromBufferAttribute(A,L),M[I+D+0]=r.x,M[I+D+1]=r.y,M[I+D+2]=r.z,M[I+D+3]=0),g===!0&&(r.fromBufferAttribute(E,L),M[I+D+4]=r.x,M[I+D+5]=r.y,M[I+D+6]=r.z,M[I+D+7]=0),v===!0&&(r.fromBufferAttribute(C,L),M[I+D+8]=r.x,M[I+D+9]=r.y,M[I+D+10]=r.z,M[I+D+11]=C.itemSize===4?r.w:1)}}d={count:u,texture:T,size:new Ee(x,b)},i.set(a,d),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let h=0;for(let v=0;v<l.length;v++)h+=l[v];let g=a.morphTargetsRelative?1:1-h;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:s}}function Z_(n,e,t,i){let r=new WeakMap;function s(c){let l=i.render.frame,f=c.geometry,u=e.get(c,f);if(r.get(u)!==l&&(e.update(u),r.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==l&&(d.update(),r.set(d,l))}return u}function o(){r=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:o}}var Bm=new Xn,ym=new ic(1,1),km=new Xa,Om=new Ya,zm=new Qa,_m=[],bm=[],Mm=new Float32Array(16),wm=new Float32Array(9),Em=new Float32Array(4);function jo(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=_m[r];if(s===void 0&&(s=new Float32Array(r),_m[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function cn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function ln(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function ru(n,e){let t=bm[e];t===void 0&&(t=new Int32Array(e),bm[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function $_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function K_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;n.uniform2fv(this.addr,e),ln(t,e)}}function J_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(cn(t,e))return;n.uniform3fv(this.addr,e),ln(t,e)}}function j_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;n.uniform4fv(this.addr,e),ln(t,e)}}function Q_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(cn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),ln(t,e)}else{if(cn(t,i))return;Em.set(i),n.uniformMatrix2fv(this.addr,!1,Em),ln(t,i)}}function e3(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(cn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),ln(t,e)}else{if(cn(t,i))return;wm.set(i),n.uniformMatrix3fv(this.addr,!1,wm),ln(t,i)}}function t3(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(cn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),ln(t,e)}else{if(cn(t,i))return;Mm.set(i),n.uniformMatrix4fv(this.addr,!1,Mm),ln(t,i)}}function n3(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function i3(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;n.uniform2iv(this.addr,e),ln(t,e)}}function r3(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(cn(t,e))return;n.uniform3iv(this.addr,e),ln(t,e)}}function s3(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;n.uniform4iv(this.addr,e),ln(t,e)}}function o3(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function a3(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;n.uniform2uiv(this.addr,e),ln(t,e)}}function c3(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(cn(t,e))return;n.uniform3uiv(this.addr,e),ln(t,e)}}function l3(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;n.uniform4uiv(this.addr,e),ln(t,e)}}function h3(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(ym.compareFunction=dd,s=ym):s=Bm,t.setTexture2D(e||s,r)}function u3(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Om,r)}function f3(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||zm,r)}function d3(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||km,r)}function p3(n){switch(n){case 5126:return $_;case 35664:return K_;case 35665:return J_;case 35666:return j_;case 35674:return Q_;case 35675:return e3;case 35676:return t3;case 5124:case 35670:return n3;case 35667:case 35671:return i3;case 35668:case 35672:return r3;case 35669:case 35673:return s3;case 5125:return o3;case 36294:return a3;case 36295:return c3;case 36296:return l3;case 35678:case 36198:case 36298:case 36306:case 35682:return h3;case 35679:case 36299:case 36307:return u3;case 35680:case 36300:case 36308:case 36293:return f3;case 36289:case 36303:case 36311:case 36292:return d3}}function m3(n,e){n.uniform1fv(this.addr,e)}function g3(n,e){let t=jo(e,this.size,2);n.uniform2fv(this.addr,t)}function v3(n,e){let t=jo(e,this.size,3);n.uniform3fv(this.addr,t)}function x3(n,e){let t=jo(e,this.size,4);n.uniform4fv(this.addr,t)}function y3(n,e){let t=jo(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function _3(n,e){let t=jo(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function b3(n,e){let t=jo(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function M3(n,e){n.uniform1iv(this.addr,e)}function w3(n,e){n.uniform2iv(this.addr,e)}function E3(n,e){n.uniform3iv(this.addr,e)}function S3(n,e){n.uniform4iv(this.addr,e)}function T3(n,e){n.uniform1uiv(this.addr,e)}function A3(n,e){n.uniform2uiv(this.addr,e)}function R3(n,e){n.uniform3uiv(this.addr,e)}function C3(n,e){n.uniform4uiv(this.addr,e)}function I3(n,e,t){let i=this.cache,r=e.length,s=ru(t,r);cn(i,s)||(n.uniform1iv(this.addr,s),ln(i,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||Bm,s[o])}function P3(n,e,t){let i=this.cache,r=e.length,s=ru(t,r);cn(i,s)||(n.uniform1iv(this.addr,s),ln(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||Om,s[o])}function L3(n,e,t){let i=this.cache,r=e.length,s=ru(t,r);cn(i,s)||(n.uniform1iv(this.addr,s),ln(i,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||zm,s[o])}function D3(n,e,t){let i=this.cache,r=e.length,s=ru(t,r);cn(i,s)||(n.uniform1iv(this.addr,s),ln(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||km,s[o])}function F3(n){switch(n){case 5126:return m3;case 35664:return g3;case 35665:return v3;case 35666:return x3;case 35674:return y3;case 35675:return _3;case 35676:return b3;case 5124:case 35670:return M3;case 35667:case 35671:return w3;case 35668:case 35672:return E3;case 35669:case 35673:return S3;case 5125:return T3;case 36294:return A3;case 36295:return R3;case 36296:return C3;case 35678:case 36198:case 36298:case 36306:case 35682:return I3;case 35679:case 36299:case 36307:return P3;case 35680:case 36300:case 36308:case 36293:return L3;case 36289:case 36303:case 36311:case 36292:return D3}}var Rd=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=p3(t.type)}},Cd=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=F3(t.type)}},Id=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],i)}}},Ad=/(\w+)(\])?(\[|\.)?/g;function Sm(n,e){n.seq.push(e),n.map[e.id]=e}function U3(n,e,t){let i=n.name,r=i.length;for(Ad.lastIndex=0;;){let s=Ad.exec(i),o=Ad.lastIndex,a=s[1],c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){Sm(t,l===void 0?new Rd(a,n,e):new Cd(a,n,e));break}else{let u=t.map[a];u===void 0&&(u=new Id(a),Sm(t,u)),t=u}}}var Ko=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);U3(s,o,this)}}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&i.push(o)}return i}};function Tm(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var N3=37297,B3=0;function k3(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var Am=new at;function O3(n){gt._getMatrix(Am,gt.workingColorSpace,n);let e=`mat3( ${Am.elements.map(t=>t.toFixed(4))} )`;switch(gt.getTransfer(n)){case Ga:return[e,"LinearTransferOETF"];case wt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Rm(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+k3(n.getShaderSource(e),a)}else return s}function z3(n,e){let t=O3(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function H3(n,e){let t;switch(e){case V0:t="Linear";break;case G0:t="Reinhard";break;case W0:t="Cineon";break;case q0:t="ACESFilmic";break;case ph:t="AgX";break;case Y0:t="Neutral";break;case X0:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var nu=new V;function V3(){gt.getLuminanceCoefficients(nu);let n=nu.x.toFixed(4),e=nu.y.toFixed(4),t=nu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function G3(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Tc).join(`
`)}function W3(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function q3(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),o=s.name,a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Tc(n){return n!==""}function Cm(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Im(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var X3=/^[ \t]*#include +<([\w\d./]+)>/gm;function Pd(n){return n.replace(X3,Z3)}var Y3=new Map;function Z3(n,e){let t=st[e];if(t===void 0){let i=Y3.get(e);if(i!==void 0)t=st[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Pd(t)}var $3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Pm(n){return n.replace($3,K3)}function K3(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Lm(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function J3(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===xc?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===E0?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===ar&&(e="SHADOWMAP_TYPE_VSM"),e}function j3(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Ws:case qs:e="ENVMAP_TYPE_CUBE";break;case yc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Q3(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case qs:e="ENVMAP_MODE_REFRACTION";break}return e}function eb(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case dh:e="ENVMAP_BLENDING_MULTIPLY";break;case z0:e="ENVMAP_BLENDING_MIX";break;case H0:e="ENVMAP_BLENDING_ADD";break}return e}function tb(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function nb(n,e,t,i){let r=n.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,c=J3(t),l=j3(t),f=Q3(t),u=eb(t),d=tb(t),h=G3(t),g=W3(s),v=r.createProgram(),m,p,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Tc).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Tc).join(`
`),p.length>0&&(p+=`
`)):(m=[Lm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Tc).join(`
`),p=[Lm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+f:"",t.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Dr?"#define TONE_MAPPING":"",t.toneMapping!==Dr?st.tonemapping_pars_fragment:"",t.toneMapping!==Dr?H3("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",st.colorspace_pars_fragment,z3("linearToOutputTexel",t.outputColorSpace),V3(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Tc).join(`
`)),o=Pd(o),o=Cm(o,t),o=Im(o,t),a=Pd(a),a=Cm(a,t),a=Im(a,t),o=Pm(o),a=Pm(a),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===pd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===pd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=_+m+o,x=_+p+a,b=Tm(r,r.VERTEX_SHADER,y),M=Tm(r,r.FRAGMENT_SHADER,x);r.attachShader(v,b),r.attachShader(v,M),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function T(A){if(n.debug.checkShaderErrors){let E=r.getProgramInfoLog(v)||"",C=r.getShaderInfoLog(b)||"",I=r.getShaderInfoLog(M)||"",L=E.trim(),D=C.trim(),k=I.trim(),U=!0,G=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(U=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,v,b,M);else{let F=Rm(r,b,"vertex"),O=Rm(r,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+L+`
`+F+`
`+O)}else L!==""?console.warn("THREE.WebGLProgram: Program Info Log:",L):(D===""||k==="")&&(G=!1);G&&(A.diagnostics={runnable:U,programLog:L,vertexShader:{log:D,prefix:m},fragmentShader:{log:k,prefix:p}})}r.deleteShader(b),r.deleteShader(M),R=new Ko(r,v),S=q3(r,v)}let R;this.getUniforms=function(){return R===void 0&&T(this),R};let S;this.getAttributes=function(){return S===void 0&&T(this),S};let w=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=r.getProgramParameter(v,N3)),w},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=B3++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=b,this.fragmentShader=M,this}var ib=0,Ld=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Dd(e),t.set(e,i)),i}},Dd=class{constructor(e){this.id=ib++,this.code=e,this.usedTimes=0}};function rb(n,e,t,i,r,s,o){let a=new Ka,c=new Ld,l=new Set,f=[],u=r.logarithmicDepthBuffer,d=r.vertexTextures,h=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(S){return l.add(S),S===0?"uv":`uv${S}`}function m(S,w,A,E,C){let I=E.fog,L=C.geometry,D=S.isMeshStandardMaterial?E.environment:null,k=(S.isMeshStandardMaterial?t:e).get(S.envMap||D),U=k&&k.mapping===yc?k.image.height:null,G=g[S.type];S.precision!==null&&(h=r.getMaxPrecision(S.precision),h!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",h,"instead."));let F=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,O=F!==void 0?F.length:0,Y=0;L.morphAttributes.position!==void 0&&(Y=1),L.morphAttributes.normal!==void 0&&(Y=2),L.morphAttributes.color!==void 0&&(Y=3);let j,re,he,X;if(G){let $e=hr[G];j=$e.vertexShader,re=$e.fragmentShader}else j=S.vertexShader,re=S.fragmentShader,c.update(S),he=c.getVertexShaderID(S),X=c.getFragmentShaderID(S);let ne=n.getRenderTarget(),ve=n.state.buffers.depth.getReversed(),we=C.isInstancedMesh===!0,xe=C.isBatchedMesh===!0,Ce=!!S.map,ke=!!S.matcap,B=!!k,q=!!S.aoMap,Q=!!S.lightMap,ie=!!S.bumpMap,Z=!!S.normalMap,le=!!S.displacementMap,oe=!!S.emissiveMap,ce=!!S.metalnessMap,ge=!!S.roughnessMap,Te=S.anisotropy>0,N=S.clearcoat>0,P=S.dispersion>0,W=S.iridescence>0,te=S.sheen>0,de=S.transmission>0,z=Te&&!!S.anisotropyMap,ae=N&&!!S.clearcoatMap,se=N&&!!S.clearcoatNormalMap,ee=N&&!!S.clearcoatRoughnessMap,K=W&&!!S.iridescenceMap,J=W&&!!S.iridescenceThicknessMap,ue=te&&!!S.sheenColorMap,fe=te&&!!S.sheenRoughnessMap,Ae=!!S.specularMap,Me=!!S.specularColorMap,Pe=!!S.specularIntensityMap,$=de&&!!S.transmissionMap,ye=de&&!!S.thicknessMap,Ie=!!S.gradientMap,Be=!!S.alphaMap,Re=S.alphaTest>0,Se=!!S.alphaHash,De=!!S.extensions,Fe=Dr;S.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(Fe=n.toneMapping);let Xe={shaderID:G,shaderType:S.type,shaderName:S.name,vertexShader:j,fragmentShader:re,defines:S.defines,customVertexShaderID:he,customFragmentShaderID:X,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:h,batching:xe,batchingColor:xe&&C._colorsTexture!==null,instancing:we,instancingColor:we&&C.instanceColor!==null,instancingMorph:we&&C.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ne===null?n.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:Us,alphaToCoverage:!!S.alphaToCoverage,map:Ce,matcap:ke,envMap:B,envMapMode:B&&k.mapping,envMapCubeUVHeight:U,aoMap:q,lightMap:Q,bumpMap:ie,normalMap:Z,displacementMap:d&&le,emissiveMap:oe,normalMapObjectSpace:Z&&S.normalMapType===J0,normalMapTangentSpace:Z&&S.normalMapType===jh,metalnessMap:ce,roughnessMap:ge,anisotropy:Te,anisotropyMap:z,clearcoat:N,clearcoatMap:ae,clearcoatNormalMap:se,clearcoatRoughnessMap:ee,dispersion:P,iridescence:W,iridescenceMap:K,iridescenceThicknessMap:J,sheen:te,sheenColorMap:ue,sheenRoughnessMap:fe,specularMap:Ae,specularColorMap:Me,specularIntensityMap:Pe,transmission:de,transmissionMap:$,thicknessMap:ye,gradientMap:Ie,opaque:S.transparent===!1&&S.blending===Ds&&S.alphaToCoverage===!1,alphaMap:Be,alphaTest:Re,alphaHash:Se,combine:S.combine,mapUv:Ce&&v(S.map.channel),aoMapUv:q&&v(S.aoMap.channel),lightMapUv:Q&&v(S.lightMap.channel),bumpMapUv:ie&&v(S.bumpMap.channel),normalMapUv:Z&&v(S.normalMap.channel),displacementMapUv:le&&v(S.displacementMap.channel),emissiveMapUv:oe&&v(S.emissiveMap.channel),metalnessMapUv:ce&&v(S.metalnessMap.channel),roughnessMapUv:ge&&v(S.roughnessMap.channel),anisotropyMapUv:z&&v(S.anisotropyMap.channel),clearcoatMapUv:ae&&v(S.clearcoatMap.channel),clearcoatNormalMapUv:se&&v(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ee&&v(S.clearcoatRoughnessMap.channel),iridescenceMapUv:K&&v(S.iridescenceMap.channel),iridescenceThicknessMapUv:J&&v(S.iridescenceThicknessMap.channel),sheenColorMapUv:ue&&v(S.sheenColorMap.channel),sheenRoughnessMapUv:fe&&v(S.sheenRoughnessMap.channel),specularMapUv:Ae&&v(S.specularMap.channel),specularColorMapUv:Me&&v(S.specularColorMap.channel),specularIntensityMapUv:Pe&&v(S.specularIntensityMap.channel),transmissionMapUv:$&&v(S.transmissionMap.channel),thicknessMapUv:ye&&v(S.thicknessMap.channel),alphaMapUv:Be&&v(S.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(Z||Te),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!L.attributes.uv&&(Ce||Be),fog:!!I,useFog:S.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ve,skinning:C.isSkinnedMesh===!0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:O,morphTextureStride:Y,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&A.length>0,shadowMapType:n.shadowMap.type,toneMapping:Fe,decodeVideoTexture:Ce&&S.map.isVideoTexture===!0&&gt.getTransfer(S.map.colorSpace)===wt,decodeVideoTextureEmissive:oe&&S.emissiveMap.isVideoTexture===!0&&gt.getTransfer(S.emissiveMap.colorSpace)===wt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===rn,flipSided:S.side===wn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:De&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(De&&S.extensions.multiDraw===!0||xe)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Xe.vertexUv1s=l.has(1),Xe.vertexUv2s=l.has(2),Xe.vertexUv3s=l.has(3),l.clear(),Xe}function p(S){let w=[];if(S.shaderID?w.push(S.shaderID):(w.push(S.customVertexShaderID),w.push(S.customFragmentShaderID)),S.defines!==void 0)for(let A in S.defines)w.push(A),w.push(S.defines[A]);return S.isRawShaderMaterial===!1&&(_(w,S),y(w,S),w.push(n.outputColorSpace)),w.push(S.customProgramCacheKey),w.join()}function _(S,w){S.push(w.precision),S.push(w.outputColorSpace),S.push(w.envMapMode),S.push(w.envMapCubeUVHeight),S.push(w.mapUv),S.push(w.alphaMapUv),S.push(w.lightMapUv),S.push(w.aoMapUv),S.push(w.bumpMapUv),S.push(w.normalMapUv),S.push(w.displacementMapUv),S.push(w.emissiveMapUv),S.push(w.metalnessMapUv),S.push(w.roughnessMapUv),S.push(w.anisotropyMapUv),S.push(w.clearcoatMapUv),S.push(w.clearcoatNormalMapUv),S.push(w.clearcoatRoughnessMapUv),S.push(w.iridescenceMapUv),S.push(w.iridescenceThicknessMapUv),S.push(w.sheenColorMapUv),S.push(w.sheenRoughnessMapUv),S.push(w.specularMapUv),S.push(w.specularColorMapUv),S.push(w.specularIntensityMapUv),S.push(w.transmissionMapUv),S.push(w.thicknessMapUv),S.push(w.combine),S.push(w.fogExp2),S.push(w.sizeAttenuation),S.push(w.morphTargetsCount),S.push(w.morphAttributeCount),S.push(w.numDirLights),S.push(w.numPointLights),S.push(w.numSpotLights),S.push(w.numSpotLightMaps),S.push(w.numHemiLights),S.push(w.numRectAreaLights),S.push(w.numDirLightShadows),S.push(w.numPointLightShadows),S.push(w.numSpotLightShadows),S.push(w.numSpotLightShadowsWithMaps),S.push(w.numLightProbes),S.push(w.shadowMapType),S.push(w.toneMapping),S.push(w.numClippingPlanes),S.push(w.numClipIntersection),S.push(w.depthPacking)}function y(S,w){a.disableAll(),w.supportsVertexTextures&&a.enable(0),w.instancing&&a.enable(1),w.instancingColor&&a.enable(2),w.instancingMorph&&a.enable(3),w.matcap&&a.enable(4),w.envMap&&a.enable(5),w.normalMapObjectSpace&&a.enable(6),w.normalMapTangentSpace&&a.enable(7),w.clearcoat&&a.enable(8),w.iridescence&&a.enable(9),w.alphaTest&&a.enable(10),w.vertexColors&&a.enable(11),w.vertexAlphas&&a.enable(12),w.vertexUv1s&&a.enable(13),w.vertexUv2s&&a.enable(14),w.vertexUv3s&&a.enable(15),w.vertexTangents&&a.enable(16),w.anisotropy&&a.enable(17),w.alphaHash&&a.enable(18),w.batching&&a.enable(19),w.dispersion&&a.enable(20),w.batchingColor&&a.enable(21),w.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),S.push(a.mask)}function x(S){let w=g[S.type],A;if(w){let E=hr[w];A=Qh.clone(E.uniforms)}else A=S.uniforms;return A}function b(S,w){let A;for(let E=0,C=f.length;E<C;E++){let I=f[E];if(I.cacheKey===w){A=I,++A.usedTimes;break}}return A===void 0&&(A=new nb(n,w,S,s),f.push(A)),A}function M(S){if(--S.usedTimes===0){let w=f.indexOf(S);f[w]=f[f.length-1],f.pop(),S.destroy()}}function T(S){c.remove(S)}function R(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:x,acquireProgram:b,releaseProgram:M,releaseShaderCache:T,programs:f,dispose:R}}function sb(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,c){n.get(o)[a]=c}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function ob(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Dm(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Fm(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(u,d,h,g,v,m){let p=n[e];return p===void 0?(p={id:u.id,object:u,geometry:d,material:h,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},n[e]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=h,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=v,p.group=m),e++,p}function a(u,d,h,g,v,m){let p=o(u,d,h,g,v,m);h.transmission>0?i.push(p):h.transparent===!0?r.push(p):t.push(p)}function c(u,d,h,g,v,m){let p=o(u,d,h,g,v,m);h.transmission>0?i.unshift(p):h.transparent===!0?r.unshift(p):t.unshift(p)}function l(u,d){t.length>1&&t.sort(u||ob),i.length>1&&i.sort(d||Dm),r.length>1&&r.sort(d||Dm)}function f(){for(let u=e,d=n.length;u<d;u++){let h=n[u];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:a,unshift:c,finish:f,sort:l}}function ab(){let n=new WeakMap;function e(i,r){let s=n.get(i),o;return s===void 0?(o=new Fm,n.set(i,[o])):r>=s.length?(o=new Fm,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function cb(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new V,color:new Ne};break;case"SpotLight":t={position:new V,direction:new V,color:new Ne,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new V,color:new Ne,distance:0,decay:0};break;case"HemisphereLight":t={direction:new V,skyColor:new Ne,groundColor:new Ne};break;case"RectAreaLight":t={color:new Ne,position:new V,halfWidth:new V,halfHeight:new V};break}return n[e.id]=t,t}}}function lb(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ee,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var hb=0;function ub(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function fb(n){let e=new cb,t=lb(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new V);let r=new V,s=new Oe,o=new Oe;function a(l){let f=0,u=0,d=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let h=0,g=0,v=0,m=0,p=0,_=0,y=0,x=0,b=0,M=0,T=0;l.sort(ub);for(let S=0,w=l.length;S<w;S++){let A=l[S],E=A.color,C=A.intensity,I=A.distance,L=A.shadow&&A.shadow.map?A.shadow.map.texture:null;if(A.isAmbientLight)f+=E.r*C,u+=E.g*C,d+=E.b*C;else if(A.isLightProbe){for(let D=0;D<9;D++)i.probe[D].addScaledVector(A.sh.coefficients[D],C);T++}else if(A.isDirectionalLight){let D=e.get(A);if(D.color.copy(A.color).multiplyScalar(A.intensity),A.castShadow){let k=A.shadow,U=t.get(A);U.shadowIntensity=k.intensity,U.shadowBias=k.bias,U.shadowNormalBias=k.normalBias,U.shadowRadius=k.radius,U.shadowMapSize=k.mapSize,i.directionalShadow[h]=U,i.directionalShadowMap[h]=L,i.directionalShadowMatrix[h]=A.shadow.matrix,_++}i.directional[h]=D,h++}else if(A.isSpotLight){let D=e.get(A);D.position.setFromMatrixPosition(A.matrixWorld),D.color.copy(E).multiplyScalar(C),D.distance=I,D.coneCos=Math.cos(A.angle),D.penumbraCos=Math.cos(A.angle*(1-A.penumbra)),D.decay=A.decay,i.spot[v]=D;let k=A.shadow;if(A.map&&(i.spotLightMap[b]=A.map,b++,k.updateMatrices(A),A.castShadow&&M++),i.spotLightMatrix[v]=k.matrix,A.castShadow){let U=t.get(A);U.shadowIntensity=k.intensity,U.shadowBias=k.bias,U.shadowNormalBias=k.normalBias,U.shadowRadius=k.radius,U.shadowMapSize=k.mapSize,i.spotShadow[v]=U,i.spotShadowMap[v]=L,x++}v++}else if(A.isRectAreaLight){let D=e.get(A);D.color.copy(E).multiplyScalar(C),D.halfWidth.set(A.width*.5,0,0),D.halfHeight.set(0,A.height*.5,0),i.rectArea[m]=D,m++}else if(A.isPointLight){let D=e.get(A);if(D.color.copy(A.color).multiplyScalar(A.intensity),D.distance=A.distance,D.decay=A.decay,A.castShadow){let k=A.shadow,U=t.get(A);U.shadowIntensity=k.intensity,U.shadowBias=k.bias,U.shadowNormalBias=k.normalBias,U.shadowRadius=k.radius,U.shadowMapSize=k.mapSize,U.shadowCameraNear=k.camera.near,U.shadowCameraFar=k.camera.far,i.pointShadow[g]=U,i.pointShadowMap[g]=L,i.pointShadowMatrix[g]=A.shadow.matrix,y++}i.point[g]=D,g++}else if(A.isHemisphereLight){let D=e.get(A);D.skyColor.copy(A.color).multiplyScalar(C),D.groundColor.copy(A.groundColor).multiplyScalar(C),i.hemi[p]=D,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ze.LTC_FLOAT_1,i.rectAreaLTC2=ze.LTC_FLOAT_2):(i.rectAreaLTC1=ze.LTC_HALF_1,i.rectAreaLTC2=ze.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=u,i.ambient[2]=d;let R=i.hash;(R.directionalLength!==h||R.pointLength!==g||R.spotLength!==v||R.rectAreaLength!==m||R.hemiLength!==p||R.numDirectionalShadows!==_||R.numPointShadows!==y||R.numSpotShadows!==x||R.numSpotMaps!==b||R.numLightProbes!==T)&&(i.directional.length=h,i.spot.length=v,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=x+b-M,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=M,i.numLightProbes=T,R.directionalLength=h,R.pointLength=g,R.spotLength=v,R.rectAreaLength=m,R.hemiLength=p,R.numDirectionalShadows=_,R.numPointShadows=y,R.numSpotShadows=x,R.numSpotMaps=b,R.numLightProbes=T,i.version=hb++)}function c(l,f){let u=0,d=0,h=0,g=0,v=0,m=f.matrixWorldInverse;for(let p=0,_=l.length;p<_;p++){let y=l[p];if(y.isDirectionalLight){let x=i.directional[u];x.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(m),u++}else if(y.isSpotLight){let x=i.spot[h];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(m),h++}else if(y.isRectAreaLight){let x=i.rectArea[g];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),o.identity(),s.copy(y.matrixWorld),s.premultiply(m),o.extractRotation(s),x.halfWidth.set(y.width*.5,0,0),x.halfHeight.set(0,y.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){let x=i.point[d];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),d++}else if(y.isHemisphereLight){let x=i.hemi[v];x.direction.setFromMatrixPosition(y.matrixWorld),x.direction.transformDirection(m),v++}}}return{setup:a,setupView:c,state:i}}function Um(n){let e=new fb(n),t=[],i=[];function r(f){l.camera=f,t.length=0,i.length=0}function s(f){t.push(f)}function o(f){i.push(f)}function a(){e.setup(t)}function c(f){e.setupView(t,f)}let l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function db(n){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new Um(n),e.set(r,[a])):s>=o.length?(a=new Um(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var pb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,mb=`uniform sampler2D shadow_pass;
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
}`;function gb(n,e,t){let i=new rs,r=new Ee,s=new Ee,o=new nt,a=new gc({depthPacking:fd}),c=new ql,l={},f=t.maxTextureSize,u={[Tr]:wn,[wn]:Tr,[rn]:rn},d=new xt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ee},radius:{value:4}},vertexShader:pb,fragmentShader:mb}),h=d.clone();h.defines.HORIZONTAL_PASS=1;let g=new Ye;g.setAttribute("position",new et(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Ve(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=xc;let p=this.type;this.render=function(M,T,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;let S=n.getRenderTarget(),w=n.getActiveCubeFace(),A=n.getActiveMipmapLevel(),E=n.state;E.setBlending(Lr),E.buffers.depth.getReversed()===!0?E.buffers.color.setClear(0,0,0,0):E.buffers.color.setClear(1,1,1,1),E.buffers.depth.setTest(!0),E.setScissorTest(!1);let C=p!==ar&&this.type===ar,I=p===ar&&this.type!==ar;for(let L=0,D=M.length;L<D;L++){let k=M[L],U=k.shadow;if(U===void 0){console.warn("THREE.WebGLShadowMap:",k,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;r.copy(U.mapSize);let G=U.getFrameExtents();if(r.multiply(G),s.copy(U.mapSize),(r.x>f||r.y>f)&&(r.x>f&&(s.x=Math.floor(f/G.x),r.x=s.x*G.x,U.mapSize.x=s.x),r.y>f&&(s.y=Math.floor(f/G.y),r.y=s.y*G.y,U.mapSize.y=s.y)),U.map===null||C===!0||I===!0){let O=this.type!==ar?{minFilter:ri,magFilter:ri}:{};U.map!==null&&U.map.dispose(),U.map=new on(r.x,r.y,O),U.map.texture.name=k.name+".shadowMap",U.camera.updateProjectionMatrix()}n.setRenderTarget(U.map),n.clear();let F=U.getViewportCount();for(let O=0;O<F;O++){let Y=U.getViewport(O);o.set(s.x*Y.x,s.y*Y.y,s.x*Y.z,s.y*Y.w),E.viewport(o),U.updateMatrices(k,O),i=U.getFrustum(),x(T,R,U.camera,k,this.type)}U.isPointLightShadow!==!0&&this.type===ar&&_(U,R),U.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(S,w,A)};function _(M,T){let R=e.update(v);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,h.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,h.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new on(r.x,r.y)),d.uniforms.shadow_pass.value=M.map.texture,d.uniforms.resolution.value=M.mapSize,d.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(T,null,R,d,v,null),h.uniforms.shadow_pass.value=M.mapPass.texture,h.uniforms.resolution.value=M.mapSize,h.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(T,null,R,h,v,null)}function y(M,T,R,S){let w=null,A=R.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(A!==void 0)w=A;else if(w=R.isPointLight===!0?c:a,n.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){let E=w.uuid,C=T.uuid,I=l[E];I===void 0&&(I={},l[E]=I);let L=I[C];L===void 0&&(L=w.clone(),I[C]=L,T.addEventListener("dispose",b)),w=L}if(w.visible=T.visible,w.wireframe=T.wireframe,S===ar?w.side=T.shadowSide!==null?T.shadowSide:T.side:w.side=T.shadowSide!==null?T.shadowSide:u[T.side],w.alphaMap=T.alphaMap,w.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,w.map=T.map,w.clipShadows=T.clipShadows,w.clippingPlanes=T.clippingPlanes,w.clipIntersection=T.clipIntersection,w.displacementMap=T.displacementMap,w.displacementScale=T.displacementScale,w.displacementBias=T.displacementBias,w.wireframeLinewidth=T.wireframeLinewidth,w.linewidth=T.linewidth,R.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let E=n.properties.get(w);E.light=R}return w}function x(M,T,R,S,w){if(M.visible===!1)return;if(M.layers.test(T.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&w===ar)&&(!M.frustumCulled||i.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,M.matrixWorld);let C=e.update(M),I=M.material;if(Array.isArray(I)){let L=C.groups;for(let D=0,k=L.length;D<k;D++){let U=L[D],G=I[U.materialIndex];if(G&&G.visible){let F=y(M,G,S,w);M.onBeforeShadow(n,M,T,R,C,F,U),n.renderBufferDirect(R,null,C,F,M,U),M.onAfterShadow(n,M,T,R,C,F,U)}}}else if(I.visible){let L=y(M,I,S,w);M.onBeforeShadow(n,M,T,R,C,L,null),n.renderBufferDirect(R,null,C,L,M,null),M.onAfterShadow(n,M,T,R,C,L,null)}}let E=M.children;for(let C=0,I=E.length;C<I;C++)x(E[C],T,R,S,w)}function b(M){M.target.removeEventListener("dispose",b);for(let R in l){let S=l[R],w=M.target.uuid;w in S&&(S[w].dispose(),delete S[w])}}}var vb={[oh]:ah,[ch]:uh,[lh]:fh,[Fs]:hh,[ah]:oh,[uh]:ch,[fh]:lh,[hh]:Fs};function xb(n,e){function t(){let $=!1,ye=new nt,Ie=null,Be=new nt(0,0,0,0);return{setMask:function(Re){Ie!==Re&&!$&&(n.colorMask(Re,Re,Re,Re),Ie=Re)},setLocked:function(Re){$=Re},setClear:function(Re,Se,De,Fe,Xe){Xe===!0&&(Re*=Fe,Se*=Fe,De*=Fe),ye.set(Re,Se,De,Fe),Be.equals(ye)===!1&&(n.clearColor(Re,Se,De,Fe),Be.copy(ye))},reset:function(){$=!1,Ie=null,Be.set(-1,0,0,0)}}}function i(){let $=!1,ye=!1,Ie=null,Be=null,Re=null;return{setReversed:function(Se){if(ye!==Se){let De=e.get("EXT_clip_control");Se?De.clipControlEXT(De.LOWER_LEFT_EXT,De.ZERO_TO_ONE_EXT):De.clipControlEXT(De.LOWER_LEFT_EXT,De.NEGATIVE_ONE_TO_ONE_EXT),ye=Se;let Fe=Re;Re=null,this.setClear(Fe)}},getReversed:function(){return ye},setTest:function(Se){Se?ne(n.DEPTH_TEST):ve(n.DEPTH_TEST)},setMask:function(Se){Ie!==Se&&!$&&(n.depthMask(Se),Ie=Se)},setFunc:function(Se){if(ye&&(Se=vb[Se]),Be!==Se){switch(Se){case oh:n.depthFunc(n.NEVER);break;case ah:n.depthFunc(n.ALWAYS);break;case ch:n.depthFunc(n.LESS);break;case Fs:n.depthFunc(n.LEQUAL);break;case lh:n.depthFunc(n.EQUAL);break;case hh:n.depthFunc(n.GEQUAL);break;case uh:n.depthFunc(n.GREATER);break;case fh:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Be=Se}},setLocked:function(Se){$=Se},setClear:function(Se){Re!==Se&&(ye&&(Se=1-Se),n.clearDepth(Se),Re=Se)},reset:function(){$=!1,Ie=null,Be=null,Re=null,ye=!1}}}function r(){let $=!1,ye=null,Ie=null,Be=null,Re=null,Se=null,De=null,Fe=null,Xe=null;return{setTest:function($e){$||($e?ne(n.STENCIL_TEST):ve(n.STENCIL_TEST))},setMask:function($e){ye!==$e&&!$&&(n.stencilMask($e),ye=$e)},setFunc:function($e,yt,Rt){(Ie!==$e||Be!==yt||Re!==Rt)&&(n.stencilFunc($e,yt,Rt),Ie=$e,Be=yt,Re=Rt)},setOp:function($e,yt,Rt){(Se!==$e||De!==yt||Fe!==Rt)&&(n.stencilOp($e,yt,Rt),Se=$e,De=yt,Fe=Rt)},setLocked:function($e){$=$e},setClear:function($e){Xe!==$e&&(n.clearStencil($e),Xe=$e)},reset:function(){$=!1,ye=null,Ie=null,Be=null,Re=null,Se=null,De=null,Fe=null,Xe=null}}}let s=new t,o=new i,a=new r,c=new WeakMap,l=new WeakMap,f={},u={},d=new WeakMap,h=[],g=null,v=!1,m=null,p=null,_=null,y=null,x=null,b=null,M=null,T=new Ne(0,0,0),R=0,S=!1,w=null,A=null,E=null,C=null,I=null,L=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,k=0,U=n.getParameter(n.VERSION);U.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(U)[1]),D=k>=1):U.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),D=k>=2);let G=null,F={},O=n.getParameter(n.SCISSOR_BOX),Y=n.getParameter(n.VIEWPORT),j=new nt().fromArray(O),re=new nt().fromArray(Y);function he($,ye,Ie,Be){let Re=new Uint8Array(4),Se=n.createTexture();n.bindTexture($,Se),n.texParameteri($,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri($,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let De=0;De<Ie;De++)$===n.TEXTURE_3D||$===n.TEXTURE_2D_ARRAY?n.texImage3D(ye,0,n.RGBA,1,1,Be,0,n.RGBA,n.UNSIGNED_BYTE,Re):n.texImage2D(ye+De,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Re);return Se}let X={};X[n.TEXTURE_2D]=he(n.TEXTURE_2D,n.TEXTURE_2D,1),X[n.TEXTURE_CUBE_MAP]=he(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),X[n.TEXTURE_2D_ARRAY]=he(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),X[n.TEXTURE_3D]=he(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ne(n.DEPTH_TEST),o.setFunc(Fs),ie(!1),Z(nd),ne(n.CULL_FACE),q(Lr);function ne($){f[$]!==!0&&(n.enable($),f[$]=!0)}function ve($){f[$]!==!1&&(n.disable($),f[$]=!1)}function we($,ye){return u[$]!==ye?(n.bindFramebuffer($,ye),u[$]=ye,$===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=ye),$===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=ye),!0):!1}function xe($,ye){let Ie=h,Be=!1;if($){Ie=d.get(ye),Ie===void 0&&(Ie=[],d.set(ye,Ie));let Re=$.textures;if(Ie.length!==Re.length||Ie[0]!==n.COLOR_ATTACHMENT0){for(let Se=0,De=Re.length;Se<De;Se++)Ie[Se]=n.COLOR_ATTACHMENT0+Se;Ie.length=Re.length,Be=!0}}else Ie[0]!==n.BACK&&(Ie[0]=n.BACK,Be=!0);Be&&n.drawBuffers(Ie)}function Ce($){return g!==$?(n.useProgram($),g=$,!0):!1}let ke={[ns]:n.FUNC_ADD,[S0]:n.FUNC_SUBTRACT,[T0]:n.FUNC_REVERSE_SUBTRACT};ke[A0]=n.MIN,ke[R0]=n.MAX;let B={[C0]:n.ZERO,[I0]:n.ONE,[rh]:n.SRC_COLOR,[Pl]:n.SRC_ALPHA,[U0]:n.SRC_ALPHA_SATURATE,[sh]:n.DST_COLOR,[L0]:n.DST_ALPHA,[P0]:n.ONE_MINUS_SRC_COLOR,[Ll]:n.ONE_MINUS_SRC_ALPHA,[F0]:n.ONE_MINUS_DST_COLOR,[D0]:n.ONE_MINUS_DST_ALPHA,[N0]:n.CONSTANT_COLOR,[B0]:n.ONE_MINUS_CONSTANT_COLOR,[k0]:n.CONSTANT_ALPHA,[O0]:n.ONE_MINUS_CONSTANT_ALPHA};function q($,ye,Ie,Be,Re,Se,De,Fe,Xe,$e){if($===Lr){v===!0&&(ve(n.BLEND),v=!1);return}if(v===!1&&(ne(n.BLEND),v=!0),$!==ih){if($!==m||$e!==S){if((p!==ns||x!==ns)&&(n.blendEquation(n.FUNC_ADD),p=ns,x=ns),$e)switch($){case Ds:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Gs:n.blendFunc(n.ONE,n.ONE);break;case id:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case rd:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",$);break}else switch($){case Ds:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Gs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case id:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case rd:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",$);break}_=null,y=null,b=null,M=null,T.set(0,0,0),R=0,m=$,S=$e}return}Re=Re||ye,Se=Se||Ie,De=De||Be,(ye!==p||Re!==x)&&(n.blendEquationSeparate(ke[ye],ke[Re]),p=ye,x=Re),(Ie!==_||Be!==y||Se!==b||De!==M)&&(n.blendFuncSeparate(B[Ie],B[Be],B[Se],B[De]),_=Ie,y=Be,b=Se,M=De),(Fe.equals(T)===!1||Xe!==R)&&(n.blendColor(Fe.r,Fe.g,Fe.b,Xe),T.copy(Fe),R=Xe),m=$,S=!1}function Q($,ye){$.side===rn?ve(n.CULL_FACE):ne(n.CULL_FACE);let Ie=$.side===wn;ye&&(Ie=!Ie),ie(Ie),$.blending===Ds&&$.transparent===!1?q(Lr):q($.blending,$.blendEquation,$.blendSrc,$.blendDst,$.blendEquationAlpha,$.blendSrcAlpha,$.blendDstAlpha,$.blendColor,$.blendAlpha,$.premultipliedAlpha),o.setFunc($.depthFunc),o.setTest($.depthTest),o.setMask($.depthWrite),s.setMask($.colorWrite);let Be=$.stencilWrite;a.setTest(Be),Be&&(a.setMask($.stencilWriteMask),a.setFunc($.stencilFunc,$.stencilRef,$.stencilFuncMask),a.setOp($.stencilFail,$.stencilZFail,$.stencilZPass)),oe($.polygonOffset,$.polygonOffsetFactor,$.polygonOffsetUnits),$.alphaToCoverage===!0?ne(n.SAMPLE_ALPHA_TO_COVERAGE):ve(n.SAMPLE_ALPHA_TO_COVERAGE)}function ie($){w!==$&&($?n.frontFace(n.CW):n.frontFace(n.CCW),w=$)}function Z($){$!==M0?(ne(n.CULL_FACE),$!==A&&($===nd?n.cullFace(n.BACK):$===w0?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ve(n.CULL_FACE),A=$}function le($){$!==E&&(D&&n.lineWidth($),E=$)}function oe($,ye,Ie){$?(ne(n.POLYGON_OFFSET_FILL),(C!==ye||I!==Ie)&&(n.polygonOffset(ye,Ie),C=ye,I=Ie)):ve(n.POLYGON_OFFSET_FILL)}function ce($){$?ne(n.SCISSOR_TEST):ve(n.SCISSOR_TEST)}function ge($){$===void 0&&($=n.TEXTURE0+L-1),G!==$&&(n.activeTexture($),G=$)}function Te($,ye,Ie){Ie===void 0&&(G===null?Ie=n.TEXTURE0+L-1:Ie=G);let Be=F[Ie];Be===void 0&&(Be={type:void 0,texture:void 0},F[Ie]=Be),(Be.type!==$||Be.texture!==ye)&&(G!==Ie&&(n.activeTexture(Ie),G=Ie),n.bindTexture($,ye||X[$]),Be.type=$,Be.texture=ye)}function N(){let $=F[G];$!==void 0&&$.type!==void 0&&(n.bindTexture($.type,null),$.type=void 0,$.texture=void 0)}function P(){try{n.compressedTexImage2D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function W(){try{n.compressedTexImage3D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function te(){try{n.texSubImage2D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function de(){try{n.texSubImage3D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function z(){try{n.compressedTexSubImage2D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function ae(){try{n.compressedTexSubImage3D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function se(){try{n.texStorage2D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function ee(){try{n.texStorage3D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function K(){try{n.texImage2D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function J(){try{n.texImage3D(...arguments)}catch($){console.error("THREE.WebGLState:",$)}}function ue($){j.equals($)===!1&&(n.scissor($.x,$.y,$.z,$.w),j.copy($))}function fe($){re.equals($)===!1&&(n.viewport($.x,$.y,$.z,$.w),re.copy($))}function Ae($,ye){let Ie=l.get(ye);Ie===void 0&&(Ie=new WeakMap,l.set(ye,Ie));let Be=Ie.get($);Be===void 0&&(Be=n.getUniformBlockIndex(ye,$.name),Ie.set($,Be))}function Me($,ye){let Be=l.get(ye).get($);c.get(ye)!==Be&&(n.uniformBlockBinding(ye,Be,$.__bindingPointIndex),c.set(ye,Be))}function Pe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),f={},G=null,F={},u={},d=new WeakMap,h=[],g=null,v=!1,m=null,p=null,_=null,y=null,x=null,b=null,M=null,T=new Ne(0,0,0),R=0,S=!1,w=null,A=null,E=null,C=null,I=null,j.set(0,0,n.canvas.width,n.canvas.height),re.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:ne,disable:ve,bindFramebuffer:we,drawBuffers:xe,useProgram:Ce,setBlending:q,setMaterial:Q,setFlipSided:ie,setCullFace:Z,setLineWidth:le,setPolygonOffset:oe,setScissorTest:ce,activeTexture:ge,bindTexture:Te,unbindTexture:N,compressedTexImage2D:P,compressedTexImage3D:W,texImage2D:K,texImage3D:J,updateUBOMapping:Ae,uniformBlockBinding:Me,texStorage2D:se,texStorage3D:ee,texSubImage2D:te,texSubImage3D:de,compressedTexSubImage2D:z,compressedTexSubImage3D:ae,scissor:ue,viewport:fe,reset:Pe}}function yb(n,e,t,i,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ee,f=new WeakMap,u,d=new WeakMap,h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(N,P){return h?new OffscreenCanvas(N,P):qa("canvas")}function v(N,P,W){let te=1,de=Te(N);if((de.width>W||de.height>W)&&(te=W/Math.max(de.width,de.height)),te<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let z=Math.floor(te*de.width),ae=Math.floor(te*de.height);u===void 0&&(u=g(z,ae));let se=P?g(z,ae):u;return se.width=z,se.height=ae,se.getContext("2d").drawImage(N,0,0,z,ae),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+de.width+"x"+de.height+") to ("+z+"x"+ae+")."),se}else return"data"in N&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+de.width+"x"+de.height+")."),N;return N}function m(N){return N.generateMipmaps}function p(N){n.generateMipmap(N)}function _(N){return N.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?n.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(N,P,W,te,de=!1){if(N!==null){if(n[N]!==void 0)return n[N];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let z=P;if(P===n.RED&&(W===n.FLOAT&&(z=n.R32F),W===n.HALF_FLOAT&&(z=n.R16F),W===n.UNSIGNED_BYTE&&(z=n.R8)),P===n.RED_INTEGER&&(W===n.UNSIGNED_BYTE&&(z=n.R8UI),W===n.UNSIGNED_SHORT&&(z=n.R16UI),W===n.UNSIGNED_INT&&(z=n.R32UI),W===n.BYTE&&(z=n.R8I),W===n.SHORT&&(z=n.R16I),W===n.INT&&(z=n.R32I)),P===n.RG&&(W===n.FLOAT&&(z=n.RG32F),W===n.HALF_FLOAT&&(z=n.RG16F),W===n.UNSIGNED_BYTE&&(z=n.RG8)),P===n.RG_INTEGER&&(W===n.UNSIGNED_BYTE&&(z=n.RG8UI),W===n.UNSIGNED_SHORT&&(z=n.RG16UI),W===n.UNSIGNED_INT&&(z=n.RG32UI),W===n.BYTE&&(z=n.RG8I),W===n.SHORT&&(z=n.RG16I),W===n.INT&&(z=n.RG32I)),P===n.RGB_INTEGER&&(W===n.UNSIGNED_BYTE&&(z=n.RGB8UI),W===n.UNSIGNED_SHORT&&(z=n.RGB16UI),W===n.UNSIGNED_INT&&(z=n.RGB32UI),W===n.BYTE&&(z=n.RGB8I),W===n.SHORT&&(z=n.RGB16I),W===n.INT&&(z=n.RGB32I)),P===n.RGBA_INTEGER&&(W===n.UNSIGNED_BYTE&&(z=n.RGBA8UI),W===n.UNSIGNED_SHORT&&(z=n.RGBA16UI),W===n.UNSIGNED_INT&&(z=n.RGBA32UI),W===n.BYTE&&(z=n.RGBA8I),W===n.SHORT&&(z=n.RGBA16I),W===n.INT&&(z=n.RGBA32I)),P===n.RGB&&(W===n.UNSIGNED_INT_5_9_9_9_REV&&(z=n.RGB9_E5),W===n.UNSIGNED_INT_10F_11F_11F_REV&&(z=n.R11F_G11F_B10F)),P===n.RGBA){let ae=de?Ga:gt.getTransfer(te);W===n.FLOAT&&(z=n.RGBA32F),W===n.HALF_FLOAT&&(z=n.RGBA16F),W===n.UNSIGNED_BYTE&&(z=ae===wt?n.SRGB8_ALPHA8:n.RGBA8),W===n.UNSIGNED_SHORT_4_4_4_4&&(z=n.RGBA4),W===n.UNSIGNED_SHORT_5_5_5_1&&(z=n.RGB5_A1)}return(z===n.R16F||z===n.R32F||z===n.RG16F||z===n.RG32F||z===n.RGBA16F||z===n.RGBA32F)&&e.get("EXT_color_buffer_float"),z}function x(N,P){let W;return N?P===null||P===Fr||P===Xo?W=n.DEPTH24_STENCIL8:P===si?W=n.DEPTH32F_STENCIL8:P===qo&&(W=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):P===null||P===Fr||P===Xo?W=n.DEPTH_COMPONENT24:P===si?W=n.DEPTH_COMPONENT32F:P===qo&&(W=n.DEPTH_COMPONENT16),W}function b(N,P){return m(N)===!0||N.isFramebufferTexture&&N.minFilter!==ri&&N.minFilter!==St?Math.log2(Math.max(P.width,P.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?P.mipmaps.length:1}function M(N){let P=N.target;P.removeEventListener("dispose",M),R(P),P.isVideoTexture&&f.delete(P)}function T(N){let P=N.target;P.removeEventListener("dispose",T),w(P)}function R(N){let P=i.get(N);if(P.__webglInit===void 0)return;let W=N.source,te=d.get(W);if(te){let de=te[P.__cacheKey];de.usedTimes--,de.usedTimes===0&&S(N),Object.keys(te).length===0&&d.delete(W)}i.remove(N)}function S(N){let P=i.get(N);n.deleteTexture(P.__webglTexture);let W=N.source,te=d.get(W);delete te[P.__cacheKey],o.memory.textures--}function w(N){let P=i.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),i.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let te=0;te<6;te++){if(Array.isArray(P.__webglFramebuffer[te]))for(let de=0;de<P.__webglFramebuffer[te].length;de++)n.deleteFramebuffer(P.__webglFramebuffer[te][de]);else n.deleteFramebuffer(P.__webglFramebuffer[te]);P.__webglDepthbuffer&&n.deleteRenderbuffer(P.__webglDepthbuffer[te])}else{if(Array.isArray(P.__webglFramebuffer))for(let te=0;te<P.__webglFramebuffer.length;te++)n.deleteFramebuffer(P.__webglFramebuffer[te]);else n.deleteFramebuffer(P.__webglFramebuffer);if(P.__webglDepthbuffer&&n.deleteRenderbuffer(P.__webglDepthbuffer),P.__webglMultisampledFramebuffer&&n.deleteFramebuffer(P.__webglMultisampledFramebuffer),P.__webglColorRenderbuffer)for(let te=0;te<P.__webglColorRenderbuffer.length;te++)P.__webglColorRenderbuffer[te]&&n.deleteRenderbuffer(P.__webglColorRenderbuffer[te]);P.__webglDepthRenderbuffer&&n.deleteRenderbuffer(P.__webglDepthRenderbuffer)}let W=N.textures;for(let te=0,de=W.length;te<de;te++){let z=i.get(W[te]);z.__webglTexture&&(n.deleteTexture(z.__webglTexture),o.memory.textures--),i.remove(W[te])}i.remove(N)}let A=0;function E(){A=0}function C(){let N=A;return N>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+r.maxTextures),A+=1,N}function I(N){let P=[];return P.push(N.wrapS),P.push(N.wrapT),P.push(N.wrapR||0),P.push(N.magFilter),P.push(N.minFilter),P.push(N.anisotropy),P.push(N.internalFormat),P.push(N.format),P.push(N.type),P.push(N.generateMipmaps),P.push(N.premultiplyAlpha),P.push(N.flipY),P.push(N.unpackAlignment),P.push(N.colorSpace),P.join()}function L(N,P){let W=i.get(N);if(N.isVideoTexture&&ce(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&W.__version!==N.version){let te=N.image;if(te===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(W,N,P);return}}else N.isExternalTexture&&(W.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,W.__webglTexture,n.TEXTURE0+P)}function D(N,P){let W=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&W.__version!==N.version){X(W,N,P);return}t.bindTexture(n.TEXTURE_2D_ARRAY,W.__webglTexture,n.TEXTURE0+P)}function k(N,P){let W=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&W.__version!==N.version){X(W,N,P);return}t.bindTexture(n.TEXTURE_3D,W.__webglTexture,n.TEXTURE0+P)}function U(N,P){let W=i.get(N);if(N.version>0&&W.__version!==N.version){ne(W,N,P);return}t.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture,n.TEXTURE0+P)}let G={[kt]:n.REPEAT,[ts]:n.CLAMP_TO_EDGE,[Dl]:n.MIRRORED_REPEAT},F={[ri]:n.NEAREST,[$0]:n.NEAREST_MIPMAP_NEAREST,[_c]:n.NEAREST_MIPMAP_LINEAR,[St]:n.LINEAR,[vh]:n.LINEAR_MIPMAP_NEAREST,[Ft]:n.LINEAR_MIPMAP_LINEAR},O={[j0]:n.NEVER,[rm]:n.ALWAYS,[Q0]:n.LESS,[dd]:n.LEQUAL,[em]:n.EQUAL,[im]:n.GEQUAL,[tm]:n.GREATER,[nm]:n.NOTEQUAL};function Y(N,P){if(P.type===si&&e.has("OES_texture_float_linear")===!1&&(P.magFilter===St||P.magFilter===vh||P.magFilter===_c||P.magFilter===Ft||P.minFilter===St||P.minFilter===vh||P.minFilter===_c||P.minFilter===Ft)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(N,n.TEXTURE_WRAP_S,G[P.wrapS]),n.texParameteri(N,n.TEXTURE_WRAP_T,G[P.wrapT]),(N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY)&&n.texParameteri(N,n.TEXTURE_WRAP_R,G[P.wrapR]),n.texParameteri(N,n.TEXTURE_MAG_FILTER,F[P.magFilter]),n.texParameteri(N,n.TEXTURE_MIN_FILTER,F[P.minFilter]),P.compareFunction&&(n.texParameteri(N,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(N,n.TEXTURE_COMPARE_FUNC,O[P.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(P.magFilter===ri||P.minFilter!==_c&&P.minFilter!==Ft||P.type===si&&e.has("OES_texture_float_linear")===!1)return;if(P.anisotropy>1||i.get(P).__currentAnisotropy){let W=e.get("EXT_texture_filter_anisotropic");n.texParameterf(N,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(P.anisotropy,r.getMaxAnisotropy())),i.get(P).__currentAnisotropy=P.anisotropy}}}function j(N,P){let W=!1;N.__webglInit===void 0&&(N.__webglInit=!0,P.addEventListener("dispose",M));let te=P.source,de=d.get(te);de===void 0&&(de={},d.set(te,de));let z=I(P);if(z!==N.__cacheKey){de[z]===void 0&&(de[z]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,W=!0),de[z].usedTimes++;let ae=de[N.__cacheKey];ae!==void 0&&(de[N.__cacheKey].usedTimes--,ae.usedTimes===0&&S(P)),N.__cacheKey=z,N.__webglTexture=de[z].texture}return W}function re(N,P,W){return Math.floor(Math.floor(N/W)/P)}function he(N,P,W,te){let z=N.updateRanges;if(z.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,P.width,P.height,W,te,P.data);else{z.sort((J,ue)=>J.start-ue.start);let ae=0;for(let J=1;J<z.length;J++){let ue=z[ae],fe=z[J],Ae=ue.start+ue.count,Me=re(fe.start,P.width,4),Pe=re(ue.start,P.width,4);fe.start<=Ae+1&&Me===Pe&&re(fe.start+fe.count-1,P.width,4)===Me?ue.count=Math.max(ue.count,fe.start+fe.count-ue.start):(++ae,z[ae]=fe)}z.length=ae+1;let se=n.getParameter(n.UNPACK_ROW_LENGTH),ee=n.getParameter(n.UNPACK_SKIP_PIXELS),K=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,P.width);for(let J=0,ue=z.length;J<ue;J++){let fe=z[J],Ae=Math.floor(fe.start/4),Me=Math.ceil(fe.count/4),Pe=Ae%P.width,$=Math.floor(Ae/P.width),ye=Me,Ie=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Pe),n.pixelStorei(n.UNPACK_SKIP_ROWS,$),t.texSubImage2D(n.TEXTURE_2D,0,Pe,$,ye,Ie,W,te,P.data)}N.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,se),n.pixelStorei(n.UNPACK_SKIP_PIXELS,ee),n.pixelStorei(n.UNPACK_SKIP_ROWS,K)}}function X(N,P,W){let te=n.TEXTURE_2D;(P.isDataArrayTexture||P.isCompressedArrayTexture)&&(te=n.TEXTURE_2D_ARRAY),P.isData3DTexture&&(te=n.TEXTURE_3D);let de=j(N,P),z=P.source;t.bindTexture(te,N.__webglTexture,n.TEXTURE0+W);let ae=i.get(z);if(z.version!==ae.__version||de===!0){t.activeTexture(n.TEXTURE0+W);let se=gt.getPrimaries(gt.workingColorSpace),ee=P.colorSpace===Ur?null:gt.getPrimaries(P.colorSpace),K=P.colorSpace===Ur||se===ee?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,P.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,P.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let J=v(P.image,!1,r.maxTextureSize);J=ge(P,J);let ue=s.convert(P.format,P.colorSpace),fe=s.convert(P.type),Ae=y(P.internalFormat,ue,fe,P.colorSpace,P.isVideoTexture);Y(te,P);let Me,Pe=P.mipmaps,$=P.isVideoTexture!==!0,ye=ae.__version===void 0||de===!0,Ie=z.dataReady,Be=b(P,J);if(P.isDepthTexture)Ae=x(P.format===Yo,P.type),ye&&($?t.texStorage2D(n.TEXTURE_2D,1,Ae,J.width,J.height):t.texImage2D(n.TEXTURE_2D,0,Ae,J.width,J.height,0,ue,fe,null));else if(P.isDataTexture)if(Pe.length>0){$&&ye&&t.texStorage2D(n.TEXTURE_2D,Be,Ae,Pe[0].width,Pe[0].height);for(let Re=0,Se=Pe.length;Re<Se;Re++)Me=Pe[Re],$?Ie&&t.texSubImage2D(n.TEXTURE_2D,Re,0,0,Me.width,Me.height,ue,fe,Me.data):t.texImage2D(n.TEXTURE_2D,Re,Ae,Me.width,Me.height,0,ue,fe,Me.data);P.generateMipmaps=!1}else $?(ye&&t.texStorage2D(n.TEXTURE_2D,Be,Ae,J.width,J.height),Ie&&he(P,J,ue,fe)):t.texImage2D(n.TEXTURE_2D,0,Ae,J.width,J.height,0,ue,fe,J.data);else if(P.isCompressedTexture)if(P.isCompressedArrayTexture){$&&ye&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Be,Ae,Pe[0].width,Pe[0].height,J.depth);for(let Re=0,Se=Pe.length;Re<Se;Re++)if(Me=Pe[Re],P.format!==qn)if(ue!==null)if($){if(Ie)if(P.layerUpdates.size>0){let De=bd(Me.width,Me.height,P.format,P.type);for(let Fe of P.layerUpdates){let Xe=Me.data.subarray(Fe*De/Me.data.BYTES_PER_ELEMENT,(Fe+1)*De/Me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Re,0,0,Fe,Me.width,Me.height,1,ue,Xe)}P.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Re,0,0,0,Me.width,Me.height,J.depth,ue,Me.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Re,Ae,Me.width,Me.height,J.depth,0,Me.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else $?Ie&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,Re,0,0,0,Me.width,Me.height,J.depth,ue,fe,Me.data):t.texImage3D(n.TEXTURE_2D_ARRAY,Re,Ae,Me.width,Me.height,J.depth,0,ue,fe,Me.data)}else{$&&ye&&t.texStorage2D(n.TEXTURE_2D,Be,Ae,Pe[0].width,Pe[0].height);for(let Re=0,Se=Pe.length;Re<Se;Re++)Me=Pe[Re],P.format!==qn?ue!==null?$?Ie&&t.compressedTexSubImage2D(n.TEXTURE_2D,Re,0,0,Me.width,Me.height,ue,Me.data):t.compressedTexImage2D(n.TEXTURE_2D,Re,Ae,Me.width,Me.height,0,Me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):$?Ie&&t.texSubImage2D(n.TEXTURE_2D,Re,0,0,Me.width,Me.height,ue,fe,Me.data):t.texImage2D(n.TEXTURE_2D,Re,Ae,Me.width,Me.height,0,ue,fe,Me.data)}else if(P.isDataArrayTexture)if($){if(ye&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Be,Ae,J.width,J.height,J.depth),Ie)if(P.layerUpdates.size>0){let Re=bd(J.width,J.height,P.format,P.type);for(let Se of P.layerUpdates){let De=J.data.subarray(Se*Re/J.data.BYTES_PER_ELEMENT,(Se+1)*Re/J.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Se,J.width,J.height,1,ue,fe,De)}P.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,ue,fe,J.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ae,J.width,J.height,J.depth,0,ue,fe,J.data);else if(P.isData3DTexture)$?(ye&&t.texStorage3D(n.TEXTURE_3D,Be,Ae,J.width,J.height,J.depth),Ie&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,ue,fe,J.data)):t.texImage3D(n.TEXTURE_3D,0,Ae,J.width,J.height,J.depth,0,ue,fe,J.data);else if(P.isFramebufferTexture){if(ye)if($)t.texStorage2D(n.TEXTURE_2D,Be,Ae,J.width,J.height);else{let Re=J.width,Se=J.height;for(let De=0;De<Be;De++)t.texImage2D(n.TEXTURE_2D,De,Ae,Re,Se,0,ue,fe,null),Re>>=1,Se>>=1}}else if(Pe.length>0){if($&&ye){let Re=Te(Pe[0]);t.texStorage2D(n.TEXTURE_2D,Be,Ae,Re.width,Re.height)}for(let Re=0,Se=Pe.length;Re<Se;Re++)Me=Pe[Re],$?Ie&&t.texSubImage2D(n.TEXTURE_2D,Re,0,0,ue,fe,Me):t.texImage2D(n.TEXTURE_2D,Re,Ae,ue,fe,Me);P.generateMipmaps=!1}else if($){if(ye){let Re=Te(J);t.texStorage2D(n.TEXTURE_2D,Be,Ae,Re.width,Re.height)}Ie&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ue,fe,J)}else t.texImage2D(n.TEXTURE_2D,0,Ae,ue,fe,J);m(P)&&p(te),ae.__version=z.version,P.onUpdate&&P.onUpdate(P)}N.__version=P.version}function ne(N,P,W){if(P.image.length!==6)return;let te=j(N,P),de=P.source;t.bindTexture(n.TEXTURE_CUBE_MAP,N.__webglTexture,n.TEXTURE0+W);let z=i.get(de);if(de.version!==z.__version||te===!0){t.activeTexture(n.TEXTURE0+W);let ae=gt.getPrimaries(gt.workingColorSpace),se=P.colorSpace===Ur?null:gt.getPrimaries(P.colorSpace),ee=P.colorSpace===Ur||ae===se?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,P.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,P.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);let K=P.isCompressedTexture||P.image[0].isCompressedTexture,J=P.image[0]&&P.image[0].isDataTexture,ue=[];for(let Se=0;Se<6;Se++)!K&&!J?ue[Se]=v(P.image[Se],!0,r.maxCubemapSize):ue[Se]=J?P.image[Se].image:P.image[Se],ue[Se]=ge(P,ue[Se]);let fe=ue[0],Ae=s.convert(P.format,P.colorSpace),Me=s.convert(P.type),Pe=y(P.internalFormat,Ae,Me,P.colorSpace),$=P.isVideoTexture!==!0,ye=z.__version===void 0||te===!0,Ie=de.dataReady,Be=b(P,fe);Y(n.TEXTURE_CUBE_MAP,P);let Re;if(K){$&&ye&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Be,Pe,fe.width,fe.height);for(let Se=0;Se<6;Se++){Re=ue[Se].mipmaps;for(let De=0;De<Re.length;De++){let Fe=Re[De];P.format!==qn?Ae!==null?$?Ie&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,De,0,0,Fe.width,Fe.height,Ae,Fe.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,De,Pe,Fe.width,Fe.height,0,Fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):$?Ie&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,De,0,0,Fe.width,Fe.height,Ae,Me,Fe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,De,Pe,Fe.width,Fe.height,0,Ae,Me,Fe.data)}}}else{if(Re=P.mipmaps,$&&ye){Re.length>0&&Be++;let Se=Te(ue[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Be,Pe,Se.width,Se.height)}for(let Se=0;Se<6;Se++)if(J){$?Ie&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,ue[Se].width,ue[Se].height,Ae,Me,ue[Se].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,Pe,ue[Se].width,ue[Se].height,0,Ae,Me,ue[Se].data);for(let De=0;De<Re.length;De++){let Xe=Re[De].image[Se].image;$?Ie&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,De+1,0,0,Xe.width,Xe.height,Ae,Me,Xe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,De+1,Pe,Xe.width,Xe.height,0,Ae,Me,Xe.data)}}else{$?Ie&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,Ae,Me,ue[Se]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,Pe,Ae,Me,ue[Se]);for(let De=0;De<Re.length;De++){let Fe=Re[De];$?Ie&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,De+1,0,0,Ae,Me,Fe.image[Se]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Se,De+1,Pe,Ae,Me,Fe.image[Se])}}}m(P)&&p(n.TEXTURE_CUBE_MAP),z.__version=de.version,P.onUpdate&&P.onUpdate(P)}N.__version=P.version}function ve(N,P,W,te,de,z){let ae=s.convert(W.format,W.colorSpace),se=s.convert(W.type),ee=y(W.internalFormat,ae,se,W.colorSpace),K=i.get(P),J=i.get(W);if(J.__renderTarget=P,!K.__hasExternalTextures){let ue=Math.max(1,P.width>>z),fe=Math.max(1,P.height>>z);de===n.TEXTURE_3D||de===n.TEXTURE_2D_ARRAY?t.texImage3D(de,z,ee,ue,fe,P.depth,0,ae,se,null):t.texImage2D(de,z,ee,ue,fe,0,ae,se,null)}t.bindFramebuffer(n.FRAMEBUFFER,N),oe(P)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,te,de,J.__webglTexture,0,le(P)):(de===n.TEXTURE_2D||de>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&de<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,te,de,J.__webglTexture,z),t.bindFramebuffer(n.FRAMEBUFFER,null)}function we(N,P,W){if(n.bindRenderbuffer(n.RENDERBUFFER,N),P.depthBuffer){let te=P.depthTexture,de=te&&te.isDepthTexture?te.type:null,z=x(P.stencilBuffer,de),ae=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,se=le(P);oe(P)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,se,z,P.width,P.height):W?n.renderbufferStorageMultisample(n.RENDERBUFFER,se,z,P.width,P.height):n.renderbufferStorage(n.RENDERBUFFER,z,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ae,n.RENDERBUFFER,N)}else{let te=P.textures;for(let de=0;de<te.length;de++){let z=te[de],ae=s.convert(z.format,z.colorSpace),se=s.convert(z.type),ee=y(z.internalFormat,ae,se,z.colorSpace),K=le(P);W&&oe(P)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,K,ee,P.width,P.height):oe(P)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,K,ee,P.width,P.height):n.renderbufferStorage(n.RENDERBUFFER,ee,P.width,P.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function xe(N,P){if(P&&P.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,N),!(P.depthTexture&&P.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let te=i.get(P.depthTexture);te.__renderTarget=P,(!te.__webglTexture||P.depthTexture.image.width!==P.width||P.depthTexture.image.height!==P.height)&&(P.depthTexture.image.width=P.width,P.depthTexture.image.height=P.height,P.depthTexture.needsUpdate=!0),L(P.depthTexture,0);let de=te.__webglTexture,z=le(P);if(P.depthTexture.format===Fo)oe(P)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,de,0,z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,de,0);else if(P.depthTexture.format===Yo)oe(P)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,de,0,z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,de,0);else throw new Error("Unknown depthTexture format")}function Ce(N){let P=i.get(N),W=N.isWebGLCubeRenderTarget===!0;if(P.__boundDepthTexture!==N.depthTexture){let te=N.depthTexture;if(P.__depthDisposeCallback&&P.__depthDisposeCallback(),te){let de=()=>{delete P.__boundDepthTexture,delete P.__depthDisposeCallback,te.removeEventListener("dispose",de)};te.addEventListener("dispose",de),P.__depthDisposeCallback=de}P.__boundDepthTexture=te}if(N.depthTexture&&!P.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");let te=N.texture.mipmaps;te&&te.length>0?xe(P.__webglFramebuffer[0],N):xe(P.__webglFramebuffer,N)}else if(W){P.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(t.bindFramebuffer(n.FRAMEBUFFER,P.__webglFramebuffer[te]),P.__webglDepthbuffer[te]===void 0)P.__webglDepthbuffer[te]=n.createRenderbuffer(),we(P.__webglDepthbuffer[te],N,!1);else{let de=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,z=P.__webglDepthbuffer[te];n.bindRenderbuffer(n.RENDERBUFFER,z),n.framebufferRenderbuffer(n.FRAMEBUFFER,de,n.RENDERBUFFER,z)}}else{let te=N.texture.mipmaps;if(te&&te.length>0?t.bindFramebuffer(n.FRAMEBUFFER,P.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,P.__webglFramebuffer),P.__webglDepthbuffer===void 0)P.__webglDepthbuffer=n.createRenderbuffer(),we(P.__webglDepthbuffer,N,!1);else{let de=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,z=P.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,z),n.framebufferRenderbuffer(n.FRAMEBUFFER,de,n.RENDERBUFFER,z)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function ke(N,P,W){let te=i.get(N);P!==void 0&&ve(te.__webglFramebuffer,N,N.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),W!==void 0&&Ce(N)}function B(N){let P=N.texture,W=i.get(N),te=i.get(P);N.addEventListener("dispose",T);let de=N.textures,z=N.isWebGLCubeRenderTarget===!0,ae=de.length>1;if(ae||(te.__webglTexture===void 0&&(te.__webglTexture=n.createTexture()),te.__version=P.version,o.memory.textures++),z){W.__webglFramebuffer=[];for(let se=0;se<6;se++)if(P.mipmaps&&P.mipmaps.length>0){W.__webglFramebuffer[se]=[];for(let ee=0;ee<P.mipmaps.length;ee++)W.__webglFramebuffer[se][ee]=n.createFramebuffer()}else W.__webglFramebuffer[se]=n.createFramebuffer()}else{if(P.mipmaps&&P.mipmaps.length>0){W.__webglFramebuffer=[];for(let se=0;se<P.mipmaps.length;se++)W.__webglFramebuffer[se]=n.createFramebuffer()}else W.__webglFramebuffer=n.createFramebuffer();if(ae)for(let se=0,ee=de.length;se<ee;se++){let K=i.get(de[se]);K.__webglTexture===void 0&&(K.__webglTexture=n.createTexture(),o.memory.textures++)}if(N.samples>0&&oe(N)===!1){W.__webglMultisampledFramebuffer=n.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let se=0;se<de.length;se++){let ee=de[se];W.__webglColorRenderbuffer[se]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,W.__webglColorRenderbuffer[se]);let K=s.convert(ee.format,ee.colorSpace),J=s.convert(ee.type),ue=y(ee.internalFormat,K,J,ee.colorSpace,N.isXRRenderTarget===!0),fe=le(N);n.renderbufferStorageMultisample(n.RENDERBUFFER,fe,ue,N.width,N.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+se,n.RENDERBUFFER,W.__webglColorRenderbuffer[se])}n.bindRenderbuffer(n.RENDERBUFFER,null),N.depthBuffer&&(W.__webglDepthRenderbuffer=n.createRenderbuffer(),we(W.__webglDepthRenderbuffer,N,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(z){t.bindTexture(n.TEXTURE_CUBE_MAP,te.__webglTexture),Y(n.TEXTURE_CUBE_MAP,P);for(let se=0;se<6;se++)if(P.mipmaps&&P.mipmaps.length>0)for(let ee=0;ee<P.mipmaps.length;ee++)ve(W.__webglFramebuffer[se][ee],N,P,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+se,ee);else ve(W.__webglFramebuffer[se],N,P,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+se,0);m(P)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ae){for(let se=0,ee=de.length;se<ee;se++){let K=de[se],J=i.get(K),ue=n.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(ue=N.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ue,J.__webglTexture),Y(ue,K),ve(W.__webglFramebuffer,N,K,n.COLOR_ATTACHMENT0+se,ue,0),m(K)&&p(ue)}t.unbindTexture()}else{let se=n.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(se=N.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(se,te.__webglTexture),Y(se,P),P.mipmaps&&P.mipmaps.length>0)for(let ee=0;ee<P.mipmaps.length;ee++)ve(W.__webglFramebuffer[ee],N,P,n.COLOR_ATTACHMENT0,se,ee);else ve(W.__webglFramebuffer,N,P,n.COLOR_ATTACHMENT0,se,0);m(P)&&p(se),t.unbindTexture()}N.depthBuffer&&Ce(N)}function q(N){let P=N.textures;for(let W=0,te=P.length;W<te;W++){let de=P[W];if(m(de)){let z=_(N),ae=i.get(de).__webglTexture;t.bindTexture(z,ae),p(z),t.unbindTexture()}}}let Q=[],ie=[];function Z(N){if(N.samples>0){if(oe(N)===!1){let P=N.textures,W=N.width,te=N.height,de=n.COLOR_BUFFER_BIT,z=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ae=i.get(N),se=P.length>1;if(se)for(let K=0;K<P.length;K++)t.bindFramebuffer(n.FRAMEBUFFER,ae.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+K,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ae.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+K,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ae.__webglMultisampledFramebuffer);let ee=N.texture.mipmaps;ee&&ee.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ae.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ae.__webglFramebuffer);for(let K=0;K<P.length;K++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(de|=n.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(de|=n.STENCIL_BUFFER_BIT)),se){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ae.__webglColorRenderbuffer[K]);let J=i.get(P[K]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,J,0)}n.blitFramebuffer(0,0,W,te,0,0,W,te,de,n.NEAREST),c===!0&&(Q.length=0,ie.length=0,Q.push(n.COLOR_ATTACHMENT0+K),N.depthBuffer&&N.resolveDepthBuffer===!1&&(Q.push(z),ie.push(z),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,ie)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Q))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),se)for(let K=0;K<P.length;K++){t.bindFramebuffer(n.FRAMEBUFFER,ae.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+K,n.RENDERBUFFER,ae.__webglColorRenderbuffer[K]);let J=i.get(P[K]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ae.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+K,n.TEXTURE_2D,J,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ae.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&c){let P=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[P])}}}function le(N){return Math.min(r.maxSamples,N.samples)}function oe(N){let P=i.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&P.__useRenderToTexture!==!1}function ce(N){let P=o.render.frame;f.get(N)!==P&&(f.set(N,P),N.update())}function ge(N,P){let W=N.colorSpace,te=N.format,de=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||W!==Us&&W!==Ur&&(gt.getTransfer(W)===wt?(te!==qn||de!==Mi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),P}function Te(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(l.width=N.naturalWidth||N.width,l.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(l.width=N.displayWidth,l.height=N.displayHeight):(l.width=N.width,l.height=N.height),l}this.allocateTextureUnit=C,this.resetTextureUnits=E,this.setTexture2D=L,this.setTexture2DArray=D,this.setTexture3D=k,this.setTextureCube=U,this.rebindTextures=ke,this.setupRenderTarget=B,this.updateRenderTargetMipmap=q,this.updateMultisampleRenderTarget=Z,this.setupDepthRenderbuffer=Ce,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=oe}function _b(n,e){function t(i,r=Ur){let s,o=gt.getTransfer(r);if(i===Mi)return n.UNSIGNED_BYTE;if(i===yh)return n.UNSIGNED_SHORT_4_4_4_4;if(i===_h)return n.UNSIGNED_SHORT_5_5_5_1;if(i===cd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===ld)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===od)return n.BYTE;if(i===ad)return n.SHORT;if(i===qo)return n.UNSIGNED_SHORT;if(i===xh)return n.INT;if(i===Fr)return n.UNSIGNED_INT;if(i===si)return n.FLOAT;if(i===cr)return n.HALF_FLOAT;if(i===hd)return n.ALPHA;if(i===ud)return n.RGB;if(i===qn)return n.RGBA;if(i===Fo)return n.DEPTH_COMPONENT;if(i===Yo)return n.DEPTH_STENCIL;if(i===bh)return n.RED;if(i===bc)return n.RED_INTEGER;if(i===lr)return n.RG;if(i===Mh)return n.RG_INTEGER;if(i===wh)return n.RGBA_INTEGER;if(i===Mc||i===wc||i===Ec||i===Sc)if(o===wt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Mc)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===wc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ec)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Sc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Mc)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===wc)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ec)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Sc)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Eh||i===Sh||i===Th||i===Ah)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Eh)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Sh)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Th)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ah)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Rh||i===Ch||i===Ih)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Rh||i===Ch)return o===wt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Ih)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Ph||i===Lh||i===Dh||i===Fh||i===Uh||i===Nh||i===Bh||i===kh||i===Oh||i===zh||i===Hh||i===Vh||i===Gh||i===Wh)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Ph)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Lh)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Dh)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Fh)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Uh)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Nh)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Bh)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===kh)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Oh)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===zh)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Hh)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Vh)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Gh)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Wh)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===qh||i===Xh||i===Yh)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===qh)return o===wt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Xh)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Yh)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Zh||i===$h||i===Kh||i===Jh)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Zh)return s.COMPRESSED_RED_RGTC1_EXT;if(i===$h)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Kh)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Jh)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Xo?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var bb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Mb=`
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

}`,Fd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new rc(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new xt({vertexShader:bb,fragmentShader:Mb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ve(new Mt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ud=class extends Ar{constructor(e,t){super();let i=this,r=null,s=1,o=null,a="local-floor",c=1,l=null,f=null,u=null,d=null,h=null,g=null,v=typeof XRWebGLBinding<"u",m=new Fd,p={},_=t.getContextAttributes(),y=null,x=null,b=[],M=[],T=new Ee,R=null,S=new Kt;S.viewport=new nt;let w=new Kt;w.viewport=new nt;let A=[S,w],E=new nh,C=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let ne=b[X];return ne===void 0&&(ne=new Oo,b[X]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function(X){let ne=b[X];return ne===void 0&&(ne=new Oo,b[X]=ne),ne.getGripSpace()},this.getHand=function(X){let ne=b[X];return ne===void 0&&(ne=new Oo,b[X]=ne),ne.getHandSpace()};function L(X){let ne=M.indexOf(X.inputSource);if(ne===-1)return;let ve=b[ne];ve!==void 0&&(ve.update(X.inputSource,X.frame,l||o),ve.dispatchEvent({type:X.type,data:X.inputSource}))}function D(){r.removeEventListener("select",L),r.removeEventListener("selectstart",L),r.removeEventListener("selectend",L),r.removeEventListener("squeeze",L),r.removeEventListener("squeezestart",L),r.removeEventListener("squeezeend",L),r.removeEventListener("end",D),r.removeEventListener("inputsourceschange",k);for(let X=0;X<b.length;X++){let ne=M[X];ne!==null&&(M[X]=null,b[X].disconnect(ne))}C=null,I=null,m.reset();for(let X in p)delete p[X];e.setRenderTarget(y),h=null,d=null,u=null,r=null,x=null,he.stop(),i.isPresenting=!1,e.setPixelRatio(R),e.setSize(T.width,T.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){s=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(X){l=X},this.getBaseLayer=function(){return d!==null?d:h},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(X){if(r=X,r!==null){if(y=e.getRenderTarget(),r.addEventListener("select",L),r.addEventListener("selectstart",L),r.addEventListener("selectend",L),r.addEventListener("squeeze",L),r.addEventListener("squeezestart",L),r.addEventListener("squeezeend",L),r.addEventListener("end",D),r.addEventListener("inputsourceschange",k),_.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(T),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ve=null,we=null,xe=null;_.depth&&(xe=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ve=_.stencil?Yo:Fo,we=_.stencil?Xo:Fr);let Ce={colorFormat:t.RGBA8,depthFormat:xe,scaleFactor:s};u=this.getBinding(),d=u.createProjectionLayer(Ce),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new on(d.textureWidth,d.textureHeight,{format:qn,type:Mi,depthTexture:new ic(d.textureWidth,d.textureHeight,we,void 0,void 0,void 0,void 0,void 0,void 0,ve),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let ve={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:s};h=new XRWebGLLayer(r,t,ve),r.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),x=new on(h.framebufferWidth,h.framebufferHeight,{format:qn,type:Mi,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),he.setContext(r),he.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function k(X){for(let ne=0;ne<X.removed.length;ne++){let ve=X.removed[ne],we=M.indexOf(ve);we>=0&&(M[we]=null,b[we].disconnect(ve))}for(let ne=0;ne<X.added.length;ne++){let ve=X.added[ne],we=M.indexOf(ve);if(we===-1){for(let Ce=0;Ce<b.length;Ce++)if(Ce>=M.length){M.push(ve),we=Ce;break}else if(M[Ce]===null){M[Ce]=ve,we=Ce;break}if(we===-1)break}let xe=b[we];xe&&xe.connect(ve)}}let U=new V,G=new V;function F(X,ne,ve){U.setFromMatrixPosition(ne.matrixWorld),G.setFromMatrixPosition(ve.matrixWorld);let we=U.distanceTo(G),xe=ne.projectionMatrix.elements,Ce=ve.projectionMatrix.elements,ke=xe[14]/(xe[10]-1),B=xe[14]/(xe[10]+1),q=(xe[9]+1)/xe[5],Q=(xe[9]-1)/xe[5],ie=(xe[8]-1)/xe[0],Z=(Ce[8]+1)/Ce[0],le=ke*ie,oe=ke*Z,ce=we/(-ie+Z),ge=ce*-ie;if(ne.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(ge),X.translateZ(ce),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),xe[10]===-1)X.projectionMatrix.copy(ne.projectionMatrix),X.projectionMatrixInverse.copy(ne.projectionMatrixInverse);else{let Te=ke+ce,N=B+ce,P=le-ge,W=oe+(we-ge),te=q*B/N*Te,de=Q*B/N*Te;X.projectionMatrix.makePerspective(P,W,te,de,Te,N),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function O(X,ne){ne===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(ne.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(r===null)return;let ne=X.near,ve=X.far;m.texture!==null&&(m.depthNear>0&&(ne=m.depthNear),m.depthFar>0&&(ve=m.depthFar)),E.near=w.near=S.near=ne,E.far=w.far=S.far=ve,(C!==E.near||I!==E.far)&&(r.updateRenderState({depthNear:E.near,depthFar:E.far}),C=E.near,I=E.far),E.layers.mask=X.layers.mask|6,S.layers.mask=E.layers.mask&3,w.layers.mask=E.layers.mask&5;let we=X.parent,xe=E.cameras;O(E,we);for(let Ce=0;Ce<xe.length;Ce++)O(xe[Ce],we);xe.length===2?F(E,S,w):E.projectionMatrix.copy(S.projectionMatrix),Y(X,E,we)};function Y(X,ne,ve){ve===null?X.matrix.copy(ne.matrixWorld):(X.matrix.copy(ve.matrixWorld),X.matrix.invert(),X.matrix.multiply(ne.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(ne.projectionMatrix),X.projectionMatrixInverse.copy(ne.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Uo*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(d===null&&h===null))return c},this.setFoveation=function(X){c=X,d!==null&&(d.fixedFoveation=X),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=X)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(E)},this.getCameraTexture=function(X){return p[X]};let j=null;function re(X,ne){if(f=ne.getViewerPose(l||o),g=ne,f!==null){let ve=f.views;h!==null&&(e.setRenderTargetFramebuffer(x,h.framebuffer),e.setRenderTarget(x));let we=!1;ve.length!==E.cameras.length&&(E.cameras.length=0,we=!0);for(let B=0;B<ve.length;B++){let q=ve[B],Q=null;if(h!==null)Q=h.getViewport(q);else{let Z=u.getViewSubImage(d,q);Q=Z.viewport,B===0&&(e.setRenderTargetTextures(x,Z.colorTexture,Z.depthStencilTexture),e.setRenderTarget(x))}let ie=A[B];ie===void 0&&(ie=new Kt,ie.layers.enable(B),ie.viewport=new nt,A[B]=ie),ie.matrix.fromArray(q.transform.matrix),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.projectionMatrix.fromArray(q.projectionMatrix),ie.projectionMatrixInverse.copy(ie.projectionMatrix).invert(),ie.viewport.set(Q.x,Q.y,Q.width,Q.height),B===0&&(E.matrix.copy(ie.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),we===!0&&E.cameras.push(ie)}let xe=r.enabledFeatures;if(xe&&xe.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&v){u=i.getBinding();let B=u.getDepthInformation(ve[0]);B&&B.isValid&&B.texture&&m.init(B,r.renderState)}if(xe&&xe.includes("camera-access")&&v){e.state.unbindTexture(),u=i.getBinding();for(let B=0;B<ve.length;B++){let q=ve[B].camera;if(q){let Q=p[q];Q||(Q=new rc,p[q]=Q);let ie=u.getCameraImage(q);Q.sourceTexture=ie}}}}for(let ve=0;ve<b.length;ve++){let we=M[ve],xe=b[ve];we!==null&&xe!==void 0&&xe.update(we,ne,l||o)}j&&j(X,ne),ne.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ne}),g=null}let he=new Nm;he.setAnimationLoop(re),this.setAnimationLoop=function(X){j=X},this.dispose=function(){}}},$s=new Qt,wb=new Oe;function Eb(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,vd(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function r(m,p,_,y,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),u(m,p)):p.isMeshPhongMaterial?(s(m,p),f(m,p)):p.isMeshStandardMaterial?(s(m,p),d(m,p),p.isMeshPhysicalMaterial&&h(m,p,x)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),v(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,_,y):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===wn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===wn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let _=e.get(p),y=_.envMap,x=_.envMapRotation;y&&(m.envMap.value=y,$s.copy(x),$s.x*=-1,$s.y*=-1,$s.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&($s.y*=-1,$s.z*=-1),m.envMapRotation.value.setFromMatrix4(wb.makeRotationFromEuler($s)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,_,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*_,m.scale.value=y*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function f(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function h(m,p,_){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===wn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){let _=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function Sb(n,e,t,i){let r={},s={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,y){let x=y.program;i.uniformBlockBinding(_,x)}function l(_,y){let x=r[_.id];x===void 0&&(g(_),x=f(_),r[_.id]=x,_.addEventListener("dispose",m));let b=y.program;i.updateUBOMapping(_,b);let M=e.render.frame;s[_.id]!==M&&(d(_),s[_.id]=M)}function f(_){let y=u();_.__bindingPointIndex=y;let x=n.createBuffer(),b=_.__size,M=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,b,M),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,x),x}function u(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(_){let y=r[_.id],x=_.uniforms,b=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let M=0,T=x.length;M<T;M++){let R=Array.isArray(x[M])?x[M]:[x[M]];for(let S=0,w=R.length;S<w;S++){let A=R[S];if(h(A,M,S,b)===!0){let E=A.__offset,C=Array.isArray(A.value)?A.value:[A.value],I=0;for(let L=0;L<C.length;L++){let D=C[L],k=v(D);typeof D=="number"||typeof D=="boolean"?(A.__data[0]=D,n.bufferSubData(n.UNIFORM_BUFFER,E+I,A.__data)):D.isMatrix3?(A.__data[0]=D.elements[0],A.__data[1]=D.elements[1],A.__data[2]=D.elements[2],A.__data[3]=0,A.__data[4]=D.elements[3],A.__data[5]=D.elements[4],A.__data[6]=D.elements[5],A.__data[7]=0,A.__data[8]=D.elements[6],A.__data[9]=D.elements[7],A.__data[10]=D.elements[8],A.__data[11]=0):(D.toArray(A.__data,I),I+=k.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,E,A.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(_,y,x,b){let M=_.value,T=y+"_"+x;if(b[T]===void 0)return typeof M=="number"||typeof M=="boolean"?b[T]=M:b[T]=M.clone(),!0;{let R=b[T];if(typeof M=="number"||typeof M=="boolean"){if(R!==M)return b[T]=M,!0}else if(R.equals(M)===!1)return R.copy(M),!0}return!1}function g(_){let y=_.uniforms,x=0,b=16;for(let T=0,R=y.length;T<R;T++){let S=Array.isArray(y[T])?y[T]:[y[T]];for(let w=0,A=S.length;w<A;w++){let E=S[w],C=Array.isArray(E.value)?E.value:[E.value];for(let I=0,L=C.length;I<L;I++){let D=C[I],k=v(D),U=x%b,G=U%k.boundary,F=U+G;x+=G,F!==0&&b-F<k.storage&&(x+=b-F),E.__data=new Float32Array(k.storage/Float32Array.BYTES_PER_ELEMENT),E.__offset=x,x+=k.storage}}}let M=x%b;return M>0&&(x+=b-M),_.__size=x,_.__cache={},this}function v(_){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=48,y.storage=48):_.isMatrix4?(y.boundary=64,y.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),y}function m(_){let y=_.target;y.removeEventListener("dispose",m);let x=o.indexOf(y.__bindingPointIndex);o.splice(x,1),n.deleteBuffer(r[y.id]),delete r[y.id],delete s[y.id]}function p(){for(let _ in r)n.deleteBuffer(r[_]);o=[],r={},s={}}return{bind:c,update:l,dispose:p}}var iu=class{constructor(e={}){let{canvas:t=sm(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let h;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=i.getContextAttributes().alpha}else h=o;let g=new Uint32Array(4),v=new Int32Array(4),m=null,p=null,_=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Dr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,b=!1;this._outputColorSpace=Gt;let M=0,T=0,R=null,S=-1,w=null,A=new nt,E=new nt,C=null,I=new Ne(0),L=0,D=t.width,k=t.height,U=1,G=null,F=null,O=new nt(0,0,D,k),Y=new nt(0,0,D,k),j=!1,re=new rs,he=!1,X=!1,ne=new Oe,ve=new V,we=new nt,xe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ce=!1;function ke(){return R===null?U:1}let B=i;function q(H,pe){return t.getContext(H,pe)}try{let H={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:f,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",Ie,!1),t.addEventListener("webglcontextrestored",Be,!1),t.addEventListener("webglcontextcreationerror",Re,!1),B===null){let pe="webgl2";if(B=q(pe,H),B===null)throw q(pe)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(H){throw console.error("THREE.WebGLRenderer: "+H.message),H}let Q,ie,Z,le,oe,ce,ge,Te,N,P,W,te,de,z,ae,se,ee,K,J,ue,fe,Ae,Me,Pe;function $(){Q=new G_(B),Q.init(),Ae=new _b(B,Q),ie=new N_(B,Q,e,Ae),Z=new xb(B,Q),ie.reversedDepthBuffer&&d&&Z.buffers.depth.setReversed(!0),le=new X_(B),oe=new sb,ce=new yb(B,Q,Z,oe,ie,Ae,le),ge=new k_(x),Te=new V_(x),N=new jv(B),Me=new F_(B,N),P=new W_(B,N,le,Me),W=new Z_(B,P,N,le),J=new Y_(B,ie,ce),se=new B_(oe),te=new rb(x,ge,Te,Q,ie,Me,se),de=new Eb(x,oe),z=new ab,ae=new db(Q),K=new D_(x,ge,Te,Z,W,h,c),ee=new gb(x,W,ie),Pe=new Sb(B,le,ie,Z),ue=new U_(B,Q,le),fe=new q_(B,Q,le),le.programs=te.programs,x.capabilities=ie,x.extensions=Q,x.properties=oe,x.renderLists=z,x.shadowMap=ee,x.state=Z,x.info=le}$();let ye=new Ud(x,B);this.xr=ye,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let H=Q.get("WEBGL_lose_context");H&&H.loseContext()},this.forceContextRestore=function(){let H=Q.get("WEBGL_lose_context");H&&H.restoreContext()},this.getPixelRatio=function(){return U},this.setPixelRatio=function(H){H!==void 0&&(U=H,this.setSize(D,k,!1))},this.getSize=function(H){return H.set(D,k)},this.setSize=function(H,pe,_e=!0){if(ye.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}D=H,k=pe,t.width=Math.floor(H*U),t.height=Math.floor(pe*U),_e===!0&&(t.style.width=H+"px",t.style.height=pe+"px"),this.setViewport(0,0,H,pe)},this.getDrawingBufferSize=function(H){return H.set(D*U,k*U).floor()},this.setDrawingBufferSize=function(H,pe,_e){D=H,k=pe,U=_e,t.width=Math.floor(H*_e),t.height=Math.floor(pe*_e),this.setViewport(0,0,H,pe)},this.getCurrentViewport=function(H){return H.copy(A)},this.getViewport=function(H){return H.copy(O)},this.setViewport=function(H,pe,_e,be){H.isVector4?O.set(H.x,H.y,H.z,H.w):O.set(H,pe,_e,be),Z.viewport(A.copy(O).multiplyScalar(U).round())},this.getScissor=function(H){return H.copy(Y)},this.setScissor=function(H,pe,_e,be){H.isVector4?Y.set(H.x,H.y,H.z,H.w):Y.set(H,pe,_e,be),Z.scissor(E.copy(Y).multiplyScalar(U).round())},this.getScissorTest=function(){return j},this.setScissorTest=function(H){Z.setScissorTest(j=H)},this.setOpaqueSort=function(H){G=H},this.setTransparentSort=function(H){F=H},this.getClearColor=function(H){return H.copy(K.getClearColor())},this.setClearColor=function(){K.setClearColor(...arguments)},this.getClearAlpha=function(){return K.getClearAlpha()},this.setClearAlpha=function(){K.setClearAlpha(...arguments)},this.clear=function(H=!0,pe=!0,_e=!0){let be=0;if(H){let me=!1;if(R!==null){let Ue=R.texture.format;me=Ue===wh||Ue===Mh||Ue===bc}if(me){let Ue=R.texture.type,He=Ue===Mi||Ue===Fr||Ue===qo||Ue===Xo||Ue===yh||Ue===_h,qe=K.getClearColor(),We=K.getClearAlpha(),tt=qe.r,it=qe.g,Ke=qe.b;He?(g[0]=tt,g[1]=it,g[2]=Ke,g[3]=We,B.clearBufferuiv(B.COLOR,0,g)):(v[0]=tt,v[1]=it,v[2]=Ke,v[3]=We,B.clearBufferiv(B.COLOR,0,v))}else be|=B.COLOR_BUFFER_BIT}pe&&(be|=B.DEPTH_BUFFER_BIT),_e&&(be|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear(be)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ie,!1),t.removeEventListener("webglcontextrestored",Be,!1),t.removeEventListener("webglcontextcreationerror",Re,!1),K.dispose(),z.dispose(),ae.dispose(),oe.dispose(),ge.dispose(),Te.dispose(),W.dispose(),Me.dispose(),Pe.dispose(),te.dispose(),ye.dispose(),ye.removeEventListener("sessionstart",Rt),ye.removeEventListener("sessionend",ei),ti.stop()};function Ie(H){H.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function Be(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let H=le.autoReset,pe=ee.enabled,_e=ee.autoUpdate,be=ee.needsUpdate,me=ee.type;$(),le.autoReset=H,ee.enabled=pe,ee.autoUpdate=_e,ee.needsUpdate=be,ee.type=me}function Re(H){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",H.statusMessage)}function Se(H){let pe=H.target;pe.removeEventListener("dispose",Se),De(pe)}function De(H){Fe(H),oe.remove(H)}function Fe(H){let pe=oe.get(H).programs;pe!==void 0&&(pe.forEach(function(_e){te.releaseProgram(_e)}),H.isShaderMaterial&&te.releaseShaderCache(H))}this.renderBufferDirect=function(H,pe,_e,be,me,Ue){pe===null&&(pe=xe);let He=me.isMesh&&me.matrixWorld.determinant()<0,qe=xr(H,pe,_e,be,me);Z.setMaterial(be,He);let We=_e.index,tt=1;if(be.wireframe===!0){if(We=P.getWireframeAttribute(_e),We===void 0)return;tt=2}let it=_e.drawRange,Ke=_e.attributes.position,ut=it.start*tt,Et=(it.start+it.count)*tt;Ue!==null&&(ut=Math.max(ut,Ue.start*tt),Et=Math.min(Et,(Ue.start+Ue.count)*tt)),We!==null?(ut=Math.max(ut,0),Et=Math.min(Et,We.count)):Ke!=null&&(ut=Math.max(ut,0),Et=Math.min(Et,Ke.count));let $t=Et-ut;if($t<0||$t===1/0)return;Me.setup(me,be,qe,_e,We);let It,Tt=ue;if(We!==null&&(It=N.get(We),Tt=fe,Tt.setIndex(It)),me.isMesh)be.wireframe===!0?(Z.setLineWidth(be.wireframeLinewidth*ke()),Tt.setMode(B.LINES)):Tt.setMode(B.TRIANGLES);else if(me.isLine){let Qe=be.linewidth;Qe===void 0&&(Qe=1),Z.setLineWidth(Qe*ke()),me.isLineSegments?Tt.setMode(B.LINES):me.isLineLoop?Tt.setMode(B.LINE_LOOP):Tt.setMode(B.LINE_STRIP)}else me.isPoints?Tt.setMode(B.POINTS):me.isSprite&&Tt.setMode(B.TRIANGLES);if(me.isBatchedMesh)if(me._multiDrawInstances!==null)No("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Tt.renderMultiDrawInstances(me._multiDrawStarts,me._multiDrawCounts,me._multiDrawCount,me._multiDrawInstances);else if(Q.get("WEBGL_multi_draw"))Tt.renderMultiDraw(me._multiDrawStarts,me._multiDrawCounts,me._multiDrawCount);else{let Qe=me._multiDrawStarts,Ht=me._multiDrawCounts,_t=me._multiDrawCount,gi=We?N.get(We).bytesPerElement:1,xo=oe.get(be).currentProgram.getUniforms();for(let vi=0;vi<_t;vi++)xo.setValue(B,"_gl_DrawID",vi),Tt.render(Qe[vi]/gi,Ht[vi])}else if(me.isInstancedMesh)Tt.renderInstances(ut,$t,me.count);else if(_e.isInstancedBufferGeometry){let Qe=_e._maxInstanceCount!==void 0?_e._maxInstanceCount:1/0,Ht=Math.min(_e.instanceCount,Qe);Tt.renderInstances(ut,$t,Ht)}else Tt.render(ut,$t)};function Xe(H,pe,_e){H.transparent===!0&&H.side===rn&&H.forceSinglePass===!1?(H.side=wn,H.needsUpdate=!0,Ei(H,pe,_e),H.side=Tr,H.needsUpdate=!0,Ei(H,pe,_e),H.side=rn):Ei(H,pe,_e)}this.compile=function(H,pe,_e=null){_e===null&&(_e=H),p=ae.get(_e),p.init(pe),y.push(p),_e.traverseVisible(function(me){me.isLight&&me.layers.test(pe.layers)&&(p.pushLight(me),me.castShadow&&p.pushShadow(me))}),H!==_e&&H.traverseVisible(function(me){me.isLight&&me.layers.test(pe.layers)&&(p.pushLight(me),me.castShadow&&p.pushShadow(me))}),p.setupLights();let be=new Set;return H.traverse(function(me){if(!(me.isMesh||me.isPoints||me.isLine||me.isSprite))return;let Ue=me.material;if(Ue)if(Array.isArray(Ue))for(let He=0;He<Ue.length;He++){let qe=Ue[He];Xe(qe,_e,me),be.add(qe)}else Xe(Ue,_e,me),be.add(Ue)}),p=y.pop(),be},this.compileAsync=function(H,pe,_e=null){let be=this.compile(H,pe,_e);return new Promise(me=>{function Ue(){if(be.forEach(function(He){oe.get(He).currentProgram.isReady()&&be.delete(He)}),be.size===0){me(H);return}setTimeout(Ue,10)}Q.get("KHR_parallel_shader_compile")!==null?Ue():setTimeout(Ue,10)})};let $e=null;function yt(H){$e&&$e(H)}function Rt(){ti.stop()}function ei(){ti.start()}let ti=new Nm;ti.setAnimationLoop(yt),typeof self<"u"&&ti.setContext(self),this.setAnimationLoop=function(H){$e=H,ye.setAnimationLoop(H),H===null?ti.stop():ti.start()},ye.addEventListener("sessionstart",Rt),ye.addEventListener("sessionend",ei),this.render=function(H,pe){if(pe!==void 0&&pe.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),pe.parent===null&&pe.matrixWorldAutoUpdate===!0&&pe.updateMatrixWorld(),ye.enabled===!0&&ye.isPresenting===!0&&(ye.cameraAutoUpdate===!0&&ye.updateCamera(pe),pe=ye.getCamera()),H.isScene===!0&&H.onBeforeRender(x,H,pe,R),p=ae.get(H,y.length),p.init(pe),y.push(p),ne.multiplyMatrices(pe.projectionMatrix,pe.matrixWorldInverse),re.setFromProjectionMatrix(ne,Pi,pe.reversedDepth),X=this.localClippingEnabled,he=se.init(this.clippingPlanes,X),m=z.get(H,_.length),m.init(),_.push(m),ye.enabled===!0&&ye.isPresenting===!0){let Ue=x.xr.getDepthSensingMesh();Ue!==null&&vo(Ue,pe,-1/0,x.sortObjects)}vo(H,pe,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(G,F),Ce=ye.enabled===!1||ye.isPresenting===!1||ye.hasDepthSensing()===!1,Ce&&K.addToRenderList(m,H),this.info.render.frame++,he===!0&&se.beginShadows();let _e=p.state.shadowsArray;ee.render(_e,H,pe),he===!0&&se.endShadows(),this.info.autoReset===!0&&this.info.reset();let be=m.opaque,me=m.transmissive;if(p.setupLights(),pe.isArrayCamera){let Ue=pe.cameras;if(me.length>0)for(let He=0,qe=Ue.length;He<qe;He++){let We=Ue[He];en(be,me,H,We)}Ce&&K.render(H);for(let He=0,qe=Ue.length;He<qe;He++){let We=Ue[He];ws(m,H,We,We.viewport)}}else me.length>0&&en(be,me,H,pe),Ce&&K.render(H),ws(m,H,pe);R!==null&&T===0&&(ce.updateMultisampleRenderTarget(R),ce.updateRenderTargetMipmap(R)),H.isScene===!0&&H.onAfterRender(x,H,pe),Me.resetDefaultState(),S=-1,w=null,y.pop(),y.length>0?(p=y[y.length-1],he===!0&&se.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,_.pop(),_.length>0?m=_[_.length-1]:m=null};function vo(H,pe,_e,be){if(H.visible===!1)return;if(H.layers.test(pe.layers)){if(H.isGroup)_e=H.renderOrder;else if(H.isLOD)H.autoUpdate===!0&&H.update(pe);else if(H.isLight)p.pushLight(H),H.castShadow&&p.pushShadow(H);else if(H.isSprite){if(!H.frustumCulled||re.intersectsSprite(H)){be&&we.setFromMatrixPosition(H.matrixWorld).applyMatrix4(ne);let He=W.update(H),qe=H.material;qe.visible&&m.push(H,He,qe,_e,we.z,null)}}else if((H.isMesh||H.isLine||H.isPoints)&&(!H.frustumCulled||re.intersectsObject(H))){let He=W.update(H),qe=H.material;if(be&&(H.boundingSphere!==void 0?(H.boundingSphere===null&&H.computeBoundingSphere(),we.copy(H.boundingSphere.center)):(He.boundingSphere===null&&He.computeBoundingSphere(),we.copy(He.boundingSphere.center)),we.applyMatrix4(H.matrixWorld).applyMatrix4(ne)),Array.isArray(qe)){let We=He.groups;for(let tt=0,it=We.length;tt<it;tt++){let Ke=We[tt],ut=qe[Ke.materialIndex];ut&&ut.visible&&m.push(H,He,ut,_e,we.z,Ke)}}else qe.visible&&m.push(H,He,qe,_e,we.z,null)}}let Ue=H.children;for(let He=0,qe=Ue.length;He<qe;He++)vo(Ue[He],pe,_e,be)}function ws(H,pe,_e,be){let me=H.opaque,Ue=H.transmissive,He=H.transparent;p.setupLightsView(_e),he===!0&&se.setGlobalState(x.clippingPlanes,_e),be&&Z.viewport(A.copy(be)),me.length>0&&zt(me,pe,_e),Ue.length>0&&zt(Ue,pe,_e),He.length>0&&zt(He,pe,_e),Z.buffers.depth.setTest(!0),Z.buffers.depth.setMask(!0),Z.buffers.color.setMask(!0),Z.setPolygonOffset(!1)}function en(H,pe,_e,be){if((_e.isScene===!0?_e.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[be.id]===void 0&&(p.state.transmissionRenderTarget[be.id]=new on(1,1,{generateMipmaps:!0,type:Q.has("EXT_color_buffer_half_float")||Q.has("EXT_color_buffer_float")?cr:Mi,minFilter:Ft,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:gt.workingColorSpace}));let Ue=p.state.transmissionRenderTarget[be.id],He=be.viewport||A;Ue.setSize(He.z*x.transmissionResolutionScale,He.w*x.transmissionResolutionScale);let qe=x.getRenderTarget(),We=x.getActiveCubeFace(),tt=x.getActiveMipmapLevel();x.setRenderTarget(Ue),x.getClearColor(I),L=x.getClearAlpha(),L<1&&x.setClearColor(16777215,.5),x.clear(),Ce&&K.render(_e);let it=x.toneMapping;x.toneMapping=Dr;let Ke=be.viewport;if(be.viewport!==void 0&&(be.viewport=void 0),p.setupLightsView(be),he===!0&&se.setGlobalState(x.clippingPlanes,be),zt(H,_e,be),ce.updateMultisampleRenderTarget(Ue),ce.updateRenderTargetMipmap(Ue),Q.has("WEBGL_multisampled_render_to_texture")===!1){let ut=!1;for(let Et=0,$t=pe.length;Et<$t;Et++){let It=pe[Et],Tt=It.object,Qe=It.geometry,Ht=It.material,_t=It.group;if(Ht.side===rn&&Tt.layers.test(be.layers)){let gi=Ht.side;Ht.side=wn,Ht.needsUpdate=!0,pi(Tt,_e,be,Qe,Ht,_t),Ht.side=gi,Ht.needsUpdate=!0,ut=!0}}ut===!0&&(ce.updateMultisampleRenderTarget(Ue),ce.updateRenderTargetMipmap(Ue))}x.setRenderTarget(qe,We,tt),x.setClearColor(I,L),Ke!==void 0&&(be.viewport=Ke),x.toneMapping=it}function zt(H,pe,_e){let be=pe.isScene===!0?pe.overrideMaterial:null;for(let me=0,Ue=H.length;me<Ue;me++){let He=H[me],qe=He.object,We=He.geometry,tt=He.group,it=He.material;it.allowOverride===!0&&be!==null&&(it=be),qe.layers.test(_e.layers)&&pi(qe,pe,_e,We,it,tt)}}function pi(H,pe,_e,be,me,Ue){H.onBeforeRender(x,pe,_e,be,me,Ue),H.modelViewMatrix.multiplyMatrices(_e.matrixWorldInverse,H.matrixWorld),H.normalMatrix.getNormalMatrix(H.modelViewMatrix),me.onBeforeRender(x,pe,_e,be,H,Ue),me.transparent===!0&&me.side===rn&&me.forceSinglePass===!1?(me.side=wn,me.needsUpdate=!0,x.renderBufferDirect(_e,pe,be,me,H,Ue),me.side=Tr,me.needsUpdate=!0,x.renderBufferDirect(_e,pe,be,me,H,Ue),me.side=rn):x.renderBufferDirect(_e,pe,be,me,H,Ue),H.onAfterRender(x,pe,_e,be,me,Ue)}function Ei(H,pe,_e){pe.isScene!==!0&&(pe=xe);let be=oe.get(H),me=p.state.lights,Ue=p.state.shadowsArray,He=me.state.version,qe=te.getParameters(H,me.state,Ue,pe,_e),We=te.getProgramCacheKey(qe),tt=be.programs;be.environment=H.isMeshStandardMaterial?pe.environment:null,be.fog=pe.fog,be.envMap=(H.isMeshStandardMaterial?Te:ge).get(H.envMap||be.environment),be.envMapRotation=be.environment!==null&&H.envMap===null?pe.environmentRotation:H.envMapRotation,tt===void 0&&(H.addEventListener("dispose",Se),tt=new Map,be.programs=tt);let it=tt.get(We);if(it!==void 0){if(be.currentProgram===it&&be.lightsStateVersion===He)return Wi(H,qe),it}else qe.uniforms=te.getUniforms(H),H.onBeforeCompile(qe,x),it=te.acquireProgram(qe,We),tt.set(We,it),be.uniforms=qe.uniforms;let Ke=be.uniforms;return(!H.isShaderMaterial&&!H.isRawShaderMaterial||H.clipping===!0)&&(Ke.clippingPlanes=se.uniform),Wi(H,qe),be.needsLights=Ti(H),be.lightsStateVersion=He,be.needsLights&&(Ke.ambientLightColor.value=me.state.ambient,Ke.lightProbe.value=me.state.probe,Ke.directionalLights.value=me.state.directional,Ke.directionalLightShadows.value=me.state.directionalShadow,Ke.spotLights.value=me.state.spot,Ke.spotLightShadows.value=me.state.spotShadow,Ke.rectAreaLights.value=me.state.rectArea,Ke.ltc_1.value=me.state.rectAreaLTC1,Ke.ltc_2.value=me.state.rectAreaLTC2,Ke.pointLights.value=me.state.point,Ke.pointLightShadows.value=me.state.pointShadow,Ke.hemisphereLights.value=me.state.hemi,Ke.directionalShadowMap.value=me.state.directionalShadowMap,Ke.directionalShadowMatrix.value=me.state.directionalShadowMatrix,Ke.spotShadowMap.value=me.state.spotShadowMap,Ke.spotLightMatrix.value=me.state.spotLightMatrix,Ke.spotLightMap.value=me.state.spotLightMap,Ke.pointShadowMap.value=me.state.pointShadowMap,Ke.pointShadowMatrix.value=me.state.pointShadowMatrix),be.currentProgram=it,be.uniformsList=null,it}function Si(H){if(H.uniformsList===null){let pe=H.currentProgram.getUniforms();H.uniformsList=Ko.seqWithValue(pe.seq,H.uniforms)}return H.uniformsList}function Wi(H,pe){let _e=oe.get(H);_e.outputColorSpace=pe.outputColorSpace,_e.batching=pe.batching,_e.batchingColor=pe.batchingColor,_e.instancing=pe.instancing,_e.instancingColor=pe.instancingColor,_e.instancingMorph=pe.instancingMorph,_e.skinning=pe.skinning,_e.morphTargets=pe.morphTargets,_e.morphNormals=pe.morphNormals,_e.morphColors=pe.morphColors,_e.morphTargetsCount=pe.morphTargetsCount,_e.numClippingPlanes=pe.numClippingPlanes,_e.numIntersection=pe.numClipIntersection,_e.vertexAlphas=pe.vertexAlphas,_e.vertexTangents=pe.vertexTangents,_e.toneMapping=pe.toneMapping}function xr(H,pe,_e,be,me){pe.isScene!==!0&&(pe=xe),ce.resetTextureUnits();let Ue=pe.fog,He=be.isMeshStandardMaterial?pe.environment:null,qe=R===null?x.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Us,We=(be.isMeshStandardMaterial?Te:ge).get(be.envMap||He),tt=be.vertexColors===!0&&!!_e.attributes.color&&_e.attributes.color.itemSize===4,it=!!_e.attributes.tangent&&(!!be.normalMap||be.anisotropy>0),Ke=!!_e.morphAttributes.position,ut=!!_e.morphAttributes.normal,Et=!!_e.morphAttributes.color,$t=Dr;be.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&($t=x.toneMapping);let It=_e.morphAttributes.position||_e.morphAttributes.normal||_e.morphAttributes.color,Tt=It!==void 0?It.length:0,Qe=oe.get(be),Ht=p.state.lights;if(he===!0&&(X===!0||H!==w)){let Vn=H===w&&be.id===S;se.setState(be,H,Vn)}let _t=!1;be.version===Qe.__version?(Qe.needsLights&&Qe.lightsStateVersion!==Ht.state.version||Qe.outputColorSpace!==qe||me.isBatchedMesh&&Qe.batching===!1||!me.isBatchedMesh&&Qe.batching===!0||me.isBatchedMesh&&Qe.batchingColor===!0&&me.colorTexture===null||me.isBatchedMesh&&Qe.batchingColor===!1&&me.colorTexture!==null||me.isInstancedMesh&&Qe.instancing===!1||!me.isInstancedMesh&&Qe.instancing===!0||me.isSkinnedMesh&&Qe.skinning===!1||!me.isSkinnedMesh&&Qe.skinning===!0||me.isInstancedMesh&&Qe.instancingColor===!0&&me.instanceColor===null||me.isInstancedMesh&&Qe.instancingColor===!1&&me.instanceColor!==null||me.isInstancedMesh&&Qe.instancingMorph===!0&&me.morphTexture===null||me.isInstancedMesh&&Qe.instancingMorph===!1&&me.morphTexture!==null||Qe.envMap!==We||be.fog===!0&&Qe.fog!==Ue||Qe.numClippingPlanes!==void 0&&(Qe.numClippingPlanes!==se.numPlanes||Qe.numIntersection!==se.numIntersection)||Qe.vertexAlphas!==tt||Qe.vertexTangents!==it||Qe.morphTargets!==Ke||Qe.morphNormals!==ut||Qe.morphColors!==Et||Qe.toneMapping!==$t||Qe.morphTargetsCount!==Tt)&&(_t=!0):(_t=!0,Qe.__version=be.version);let gi=Qe.currentProgram;_t===!0&&(gi=Ei(be,pe,me));let xo=!1,vi=!1,Aa=!1,Vt=gi.getUniforms(),Ai=Qe.uniforms;if(Z.useProgram(gi.program)&&(xo=!0,vi=!0,Aa=!0),be.id!==S&&(S=be.id,vi=!0),xo||w!==H){Z.buffers.depth.getReversed()&&H.reversedDepth!==!0&&(H._reversedDepth=!0,H.updateProjectionMatrix()),Vt.setValue(B,"projectionMatrix",H.projectionMatrix),Vt.setValue(B,"viewMatrix",H.matrixWorldInverse);let ni=Vt.map.cameraPosition;ni!==void 0&&ni.setValue(B,ve.setFromMatrixPosition(H.matrixWorld)),ie.logarithmicDepthBuffer&&Vt.setValue(B,"logDepthBufFC",2/(Math.log(H.far+1)/Math.LN2)),(be.isMeshPhongMaterial||be.isMeshToonMaterial||be.isMeshLambertMaterial||be.isMeshBasicMaterial||be.isMeshStandardMaterial||be.isShaderMaterial)&&Vt.setValue(B,"isOrthographic",H.isOrthographicCamera===!0),w!==H&&(w=H,vi=!0,Aa=!0)}if(me.isSkinnedMesh){Vt.setOptional(B,me,"bindMatrix"),Vt.setOptional(B,me,"bindMatrixInverse");let Vn=me.skeleton;Vn&&(Vn.boneTexture===null&&Vn.computeBoneTexture(),Vt.setValue(B,"boneTexture",Vn.boneTexture,ce))}me.isBatchedMesh&&(Vt.setOptional(B,me,"batchingTexture"),Vt.setValue(B,"batchingTexture",me._matricesTexture,ce),Vt.setOptional(B,me,"batchingIdTexture"),Vt.setValue(B,"batchingIdTexture",me._indirectTexture,ce),Vt.setOptional(B,me,"batchingColorTexture"),me._colorsTexture!==null&&Vt.setValue(B,"batchingColorTexture",me._colorsTexture,ce));let Ri=_e.morphAttributes;if((Ri.position!==void 0||Ri.normal!==void 0||Ri.color!==void 0)&&J.update(me,_e,gi),(vi||Qe.receiveShadow!==me.receiveShadow)&&(Qe.receiveShadow=me.receiveShadow,Vt.setValue(B,"receiveShadow",me.receiveShadow)),be.isMeshGouraudMaterial&&be.envMap!==null&&(Ai.envMap.value=We,Ai.flipEnvMap.value=We.isCubeTexture&&We.isRenderTargetTexture===!1?-1:1),be.isMeshStandardMaterial&&be.envMap===null&&pe.environment!==null&&(Ai.envMapIntensity.value=pe.environmentIntensity),vi&&(Vt.setValue(B,"toneMappingExposure",x.toneMappingExposure),Qe.needsLights&&Xr(Ai,Aa),Ue&&be.fog===!0&&de.refreshFogUniforms(Ai,Ue),de.refreshMaterialUniforms(Ai,be,U,k,p.state.transmissionRenderTarget[H.id]),Ko.upload(B,Si(Qe),Ai,ce)),be.isShaderMaterial&&be.uniformsNeedUpdate===!0&&(Ko.upload(B,Si(Qe),Ai,ce),be.uniformsNeedUpdate=!1),be.isSpriteMaterial&&Vt.setValue(B,"center",me.center),Vt.setValue(B,"modelViewMatrix",me.modelViewMatrix),Vt.setValue(B,"normalMatrix",me.normalMatrix),Vt.setValue(B,"modelMatrix",me.matrixWorld),be.isShaderMaterial||be.isRawShaderMaterial){let Vn=be.uniformsGroups;for(let ni=0,lf=Vn.length;ni<lf;ni++){let Es=Vn[ni];Pe.update(Es,gi),Pe.bind(Es,gi)}}return gi}function Xr(H,pe){H.ambientLightColor.needsUpdate=pe,H.lightProbe.needsUpdate=pe,H.directionalLights.needsUpdate=pe,H.directionalLightShadows.needsUpdate=pe,H.pointLights.needsUpdate=pe,H.pointLightShadows.needsUpdate=pe,H.spotLights.needsUpdate=pe,H.spotLightShadows.needsUpdate=pe,H.rectAreaLights.needsUpdate=pe,H.hemisphereLights.needsUpdate=pe}function Ti(H){return H.isMeshLambertMaterial||H.isMeshToonMaterial||H.isMeshPhongMaterial||H.isMeshStandardMaterial||H.isShadowMaterial||H.isShaderMaterial&&H.lights===!0}this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(H,pe,_e){let be=oe.get(H);be.__autoAllocateDepthBuffer=H.resolveDepthBuffer===!1,be.__autoAllocateDepthBuffer===!1&&(be.__useRenderToTexture=!1),oe.get(H.texture).__webglTexture=pe,oe.get(H.depthTexture).__webglTexture=be.__autoAllocateDepthBuffer?void 0:_e,be.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(H,pe){let _e=oe.get(H);_e.__webglFramebuffer=pe,_e.__useDefaultFramebuffer=pe===void 0};let mi=B.createFramebuffer();this.setRenderTarget=function(H,pe=0,_e=0){R=H,M=pe,T=_e;let be=!0,me=null,Ue=!1,He=!1;if(H){let We=oe.get(H);if(We.__useDefaultFramebuffer!==void 0)Z.bindFramebuffer(B.FRAMEBUFFER,null),be=!1;else if(We.__webglFramebuffer===void 0)ce.setupRenderTarget(H);else if(We.__hasExternalTextures)ce.rebindTextures(H,oe.get(H.texture).__webglTexture,oe.get(H.depthTexture).__webglTexture);else if(H.depthBuffer){let Ke=H.depthTexture;if(We.__boundDepthTexture!==Ke){if(Ke!==null&&oe.has(Ke)&&(H.width!==Ke.image.width||H.height!==Ke.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ce.setupDepthRenderbuffer(H)}}let tt=H.texture;(tt.isData3DTexture||tt.isDataArrayTexture||tt.isCompressedArrayTexture)&&(He=!0);let it=oe.get(H).__webglFramebuffer;H.isWebGLCubeRenderTarget?(Array.isArray(it[pe])?me=it[pe][_e]:me=it[pe],Ue=!0):H.samples>0&&ce.useMultisampledRTT(H)===!1?me=oe.get(H).__webglMultisampledFramebuffer:Array.isArray(it)?me=it[_e]:me=it,A.copy(H.viewport),E.copy(H.scissor),C=H.scissorTest}else A.copy(O).multiplyScalar(U).floor(),E.copy(Y).multiplyScalar(U).floor(),C=j;if(_e!==0&&(me=mi),Z.bindFramebuffer(B.FRAMEBUFFER,me)&&be&&Z.drawBuffers(H,me),Z.viewport(A),Z.scissor(E),Z.setScissorTest(C),Ue){let We=oe.get(H.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+pe,We.__webglTexture,_e)}else if(He){let We=pe;for(let tt=0;tt<H.textures.length;tt++){let it=oe.get(H.textures[tt]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+tt,it.__webglTexture,_e,We)}}else if(H!==null&&_e!==0){let We=oe.get(H.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,We.__webglTexture,_e)}S=-1},this.readRenderTargetPixels=function(H,pe,_e,be,me,Ue,He,qe=0){if(!(H&&H.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let We=oe.get(H).__webglFramebuffer;if(H.isWebGLCubeRenderTarget&&He!==void 0&&(We=We[He]),We){Z.bindFramebuffer(B.FRAMEBUFFER,We);try{let tt=H.textures[qe],it=tt.format,Ke=tt.type;if(!ie.textureFormatReadable(it)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ie.textureTypeReadable(Ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}pe>=0&&pe<=H.width-be&&_e>=0&&_e<=H.height-me&&(H.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+qe),B.readPixels(pe,_e,be,me,Ae.convert(it),Ae.convert(Ke),Ue))}finally{let tt=R!==null?oe.get(R).__webglFramebuffer:null;Z.bindFramebuffer(B.FRAMEBUFFER,tt)}}},this.readRenderTargetPixelsAsync=async function(H,pe,_e,be,me,Ue,He,qe=0){if(!(H&&H.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let We=oe.get(H).__webglFramebuffer;if(H.isWebGLCubeRenderTarget&&He!==void 0&&(We=We[He]),We)if(pe>=0&&pe<=H.width-be&&_e>=0&&_e<=H.height-me){Z.bindFramebuffer(B.FRAMEBUFFER,We);let tt=H.textures[qe],it=tt.format,Ke=tt.type;if(!ie.textureFormatReadable(it))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ie.textureTypeReadable(Ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ut=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,ut),B.bufferData(B.PIXEL_PACK_BUFFER,Ue.byteLength,B.STREAM_READ),H.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+qe),B.readPixels(pe,_e,be,me,Ae.convert(it),Ae.convert(Ke),0);let Et=R!==null?oe.get(R).__webglFramebuffer:null;Z.bindFramebuffer(B.FRAMEBUFFER,Et);let $t=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await om(B,$t,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,ut),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,Ue),B.deleteBuffer(ut),B.deleteSync($t),Ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(H,pe=null,_e=0){let be=Math.pow(2,-_e),me=Math.floor(H.image.width*be),Ue=Math.floor(H.image.height*be),He=pe!==null?pe.x:0,qe=pe!==null?pe.y:0;ce.setTexture2D(H,0),B.copyTexSubImage2D(B.TEXTURE_2D,_e,0,0,He,qe,me,Ue),Z.unbindTexture()};let Ta=B.createFramebuffer(),rl=B.createFramebuffer();this.copyTextureToTexture=function(H,pe,_e=null,be=null,me=0,Ue=null){Ue===null&&(me!==0?(No("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Ue=me,me=0):Ue=0);let He,qe,We,tt,it,Ke,ut,Et,$t,It=H.isCompressedTexture?H.mipmaps[Ue]:H.image;if(_e!==null)He=_e.max.x-_e.min.x,qe=_e.max.y-_e.min.y,We=_e.isBox3?_e.max.z-_e.min.z:1,tt=_e.min.x,it=_e.min.y,Ke=_e.isBox3?_e.min.z:0;else{let Ri=Math.pow(2,-me);He=Math.floor(It.width*Ri),qe=Math.floor(It.height*Ri),H.isDataArrayTexture?We=It.depth:H.isData3DTexture?We=Math.floor(It.depth*Ri):We=1,tt=0,it=0,Ke=0}be!==null?(ut=be.x,Et=be.y,$t=be.z):(ut=0,Et=0,$t=0);let Tt=Ae.convert(pe.format),Qe=Ae.convert(pe.type),Ht;pe.isData3DTexture?(ce.setTexture3D(pe,0),Ht=B.TEXTURE_3D):pe.isDataArrayTexture||pe.isCompressedArrayTexture?(ce.setTexture2DArray(pe,0),Ht=B.TEXTURE_2D_ARRAY):(ce.setTexture2D(pe,0),Ht=B.TEXTURE_2D),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,pe.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,pe.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,pe.unpackAlignment);let _t=B.getParameter(B.UNPACK_ROW_LENGTH),gi=B.getParameter(B.UNPACK_IMAGE_HEIGHT),xo=B.getParameter(B.UNPACK_SKIP_PIXELS),vi=B.getParameter(B.UNPACK_SKIP_ROWS),Aa=B.getParameter(B.UNPACK_SKIP_IMAGES);B.pixelStorei(B.UNPACK_ROW_LENGTH,It.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,It.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,tt),B.pixelStorei(B.UNPACK_SKIP_ROWS,it),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Ke);let Vt=H.isDataArrayTexture||H.isData3DTexture,Ai=pe.isDataArrayTexture||pe.isData3DTexture;if(H.isDepthTexture){let Ri=oe.get(H),Vn=oe.get(pe),ni=oe.get(Ri.__renderTarget),lf=oe.get(Vn.__renderTarget);Z.bindFramebuffer(B.READ_FRAMEBUFFER,ni.__webglFramebuffer),Z.bindFramebuffer(B.DRAW_FRAMEBUFFER,lf.__webglFramebuffer);for(let Es=0;Es<We;Es++)Vt&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,oe.get(H).__webglTexture,me,Ke+Es),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,oe.get(pe).__webglTexture,Ue,$t+Es)),B.blitFramebuffer(tt,it,He,qe,ut,Et,He,qe,B.DEPTH_BUFFER_BIT,B.NEAREST);Z.bindFramebuffer(B.READ_FRAMEBUFFER,null),Z.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(me!==0||H.isRenderTargetTexture||oe.has(H)){let Ri=oe.get(H),Vn=oe.get(pe);Z.bindFramebuffer(B.READ_FRAMEBUFFER,Ta),Z.bindFramebuffer(B.DRAW_FRAMEBUFFER,rl);for(let ni=0;ni<We;ni++)Vt?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ri.__webglTexture,me,Ke+ni):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Ri.__webglTexture,me),Ai?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Vn.__webglTexture,Ue,$t+ni):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Vn.__webglTexture,Ue),me!==0?B.blitFramebuffer(tt,it,He,qe,ut,Et,He,qe,B.COLOR_BUFFER_BIT,B.NEAREST):Ai?B.copyTexSubImage3D(Ht,Ue,ut,Et,$t+ni,tt,it,He,qe):B.copyTexSubImage2D(Ht,Ue,ut,Et,tt,it,He,qe);Z.bindFramebuffer(B.READ_FRAMEBUFFER,null),Z.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Ai?H.isDataTexture||H.isData3DTexture?B.texSubImage3D(Ht,Ue,ut,Et,$t,He,qe,We,Tt,Qe,It.data):pe.isCompressedArrayTexture?B.compressedTexSubImage3D(Ht,Ue,ut,Et,$t,He,qe,We,Tt,It.data):B.texSubImage3D(Ht,Ue,ut,Et,$t,He,qe,We,Tt,Qe,It):H.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,Ue,ut,Et,He,qe,Tt,Qe,It.data):H.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,Ue,ut,Et,It.width,It.height,Tt,It.data):B.texSubImage2D(B.TEXTURE_2D,Ue,ut,Et,He,qe,Tt,Qe,It);B.pixelStorei(B.UNPACK_ROW_LENGTH,_t),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,gi),B.pixelStorei(B.UNPACK_SKIP_PIXELS,xo),B.pixelStorei(B.UNPACK_SKIP_ROWS,vi),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Aa),Ue===0&&pe.generateMipmaps&&B.generateMipmap(Ht),Z.unbindTexture()},this.initRenderTarget=function(H){oe.get(H).__webglFramebuffer===void 0&&ce.setupRenderTarget(H)},this.initTexture=function(H){H.isCubeTexture?ce.setTextureCube(H,0):H.isData3DTexture?ce.setTexture3D(H,0):H.isDataArrayTexture||H.isCompressedArrayTexture?ce.setTexture2DArray(H,0):ce.setTexture2D(H,0),Z.unbindTexture()},this.resetState=function(){M=0,T=0,R=null,Z.reset(),Me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=gt._getDrawingBufferColorSpace(e),t.unpackColorSpace=gt._getUnpackColorSpace()}};var Bd=`
  const float TANGENT = .1743, CURVE = .031331, RADIUS = 985., HEIGHT = 15.43;
  const float THETA = 1.39561, SPREAD = 1.45, BACK = .17;

  float groundDistance(float along, float flatness) {
    float root = sqrt(max(0., along * along - CURVE * flatness * flatness));
    return CURVE * RADIUS * flatness / (along + root);
  }
`,Vm=`
  uvec3 scramble(uvec3 v) {
    v = v * 1664525u + 1013904223u;
    v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y;
    v ^= v >> 16u;
    v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y;
    return v;
  }
  vec3 random3(ivec3 p) { return vec3(scramble(uvec3(p + 40000)) >> 8u) / 16777216.; }
`,Tb=`
  uniform float layer;
  ${Vm}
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
`,Gm=`
  uniform highp sampler3D noise;
  float soft(vec2 p, float slice) { return textureLod(noise, vec3(p * .25, slice), 0.).a * 2. - 1.; }
`,Wm=`
  const vec2 REACH = vec2(380., 260.), CORNER = vec2(-190., -70.);
`,Ab=`
  uniform vec2 size;
  ${Gm}
  ${Wm}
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
`,qm=`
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
`,Rb=`
  uniform sampler2D weather;
  uniform highp sampler3D noise;
  ${Bd}
  ${qm}
  ${Wm}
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
`,Cb=`
  ${Bd}
  ${qm}
  ${Vm}
  ${Gm}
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
`,Ib=`
  varying vec3 ray;
  void main() {
    // Reconstruct the world direction without camera translation or a far-plane scale.
    vec2 xy = (position.xy + projectionMatrix[2].xy) /
              vec2(projectionMatrix[0].x, projectionMatrix[1].y);
    ray = vec3(xy, -1.0) * mat3(viewMatrix);
    gl_Position = vec4(position.xy, 1.0, 1.0);
  }
`,Pb=`
  uniform sampler2D clouds, surface;
  uniform float seconds, night, turn;
  uniform vec3 sun;
  uniform vec3 strike;
  varying vec3 ray;
  ${Bd}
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
`,Lb="void main() { gl_Position = vec4(position.xy, 0., 1.); }";function Db(n,e,t){let i=new Zi,r=new Ns,s=new Ve(new Mt(2,2));s.frustumCulled=!1,i.add(s);let o=n.getRenderTarget(),a=n.getActiveCubeFace(),c=n.getActiveMipmapLevel(),l=n.shadowMap.autoUpdate;n.shadowMap.autoUpdate=!1;let f=[s.geometry],u={depthBuffer:!1,type:Mi},d={...u,minFilter:Ft,magFilter:St};function h(E,C,I={}){let L=new xt({vertexShader:Lb,fragmentShader:E,uniforms:C,defines:I,depthTest:!1,depthWrite:!1});return f.push(L),L}function g(E,C,I=!0,L=0){s.material=C,E.texture.generateMipmaps=I&&E.texture.minFilter===Ft,n.setRenderTarget(E,L),n.render(i,r)}let v=64,m=v.toFixed(1),p={value:0},_=new Za(v,v,v,d);_.texture.wrapS=_.texture.wrapT=_.texture.wrapR=kt;let y=h(Tb,{layer:p},{SIZE:m});for(let E=0;E<v;E++)p.value=E,g(_,y,E===v-1,E);let x={value:_.texture},b=new on(1024,704,u);g(b,h(Ab,{noise:x,size:{value:new Ee(1024,704)}})),f.push(_,b);let M=e*2,T=Math.round(e*1.17),R=new on(M,T,d),S=new on(M,T,{...d,format:lr});g(S,h(Cb,{noise:x,extent:{value:e}}));let w=h(Rb,{noise:x,weather:{value:b.texture},extent:{value:e}},{SIZE:m,STEPS:t}),A=8;R.scissorTest=!0;for(let E=0;E<A;E++){let C=Math.floor(T*E/A);R.scissor.set(0,C,M,Math.floor(T*(E+1)/A)-C),g(R,w,E===A-1),n.getContext().flush()}n.setRenderTarget(o,a,c),n.shadowMap.autoUpdate=l;for(let E of f)E.dispose();return{clouds:R,surface:S,extent:e,users:0}}var ou=new WeakMap;function Fb(n){let e=ou.get(n);!e||--e.users>0||(e.clouds.dispose(),e.surface.dispose(),ou.delete(n))}function Hm(n,e=new V){return e.set(-.555,.049+.3*(n-.5),-1).normalize()}var su=[[9,28],[-18,82],[-28,32],[24,47],[-25,60]];function Ub(n,e=new V){let i=Math.floor(n/9.5),r=n-i*9.5,s=ht.smoothstep(r,2,3.3)*(1-ht.smoothstep(r,3.3,6.6)),[o,a]=su[(i*2%su.length+su.length)%su.length];return e.set(o,a,s)}function au(n){let e=Hm(.5),t={clouds:{value:null},surface:{value:null},seconds:{value:0},night:{value:0},turn:{value:0},sun:{value:e},strike:{value:new V}},i=new xt({uniforms:t,vertexShader:Ib,fragmentShader:Pb,depthWrite:!1}),r=new Ve(new Mt(2,2),i);r.name="Orbital sunrise",r.frustumCulled=!1,r.renderOrder=1e3;let s=new Ee,o;r.onBeforeRender=c=>{c.getDrawingBufferSize(s);let l=s.x*s.y>7e5?1120:704,f=ou.get(c);if(!(o===c&&f?.extent>=l&&t.clouds.value===f.clouds.texture&&t.surface.value===f.surface.texture)){if(!f||f.extent<l){let u=Db(c,l,l>704?96:64);f&&(f.clouds.dispose(),f.surface.dispose(),u.users=f.users),ou.set(c,f=u)}o||f.users++,o=c,t.clouds.value=f.clouds.texture,t.surface.value=f.surface.texture}},i.addEventListener("dispose",()=>{o&&Fb(o),o=null}),n.add(r);function a(c,l){let f=Number.isFinite(l?.dawn)?ht.clamp(l.dawn,0,1):.5;Number.isFinite(c)&&(t.seconds.value=c,t.turn.value=.2*Math.sin(c*.0024),Ub(c,t.strike.value)),t.night.value=1-ht.smoothstep(f,.08,.4),Hm(f,e)}return{update:a,sun:e}}function On(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},o={},a=n[0].morphTargetsRelative,c=new Ye,l=0;for(let f=0;f<n.length;++f){let u=n[f],d=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let h in u.attributes){if(!i.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+'. All geometries must have compatible attributes; make sure "'+h+'" attribute exists among all geometries, or in none of them.'),null;s[h]===void 0&&(s[h]=[]),s[h].push(u.attributes[h]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let h in u.morphAttributes){if(!r.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+".  .morphAttributes must be consistent throughout all geometries."),null;o[h]===void 0&&(o[h]=[]),o[h].push(u.morphAttributes[h])}if(e){let h;if(t)h=u.index.count;else if(u.attributes.position!==void 0)h=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+f+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,h,f),l+=h}}if(t){let f=0,u=[];for(let d=0;d<n.length;++d){let h=n[d].index;for(let g=0;g<h.count;++g)u.push(h.getX(g)+f);f+=n[d].attributes.position.count}c.setIndex(u)}for(let f in s){let u=Xm(s[f]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" attribute."),null;c.setAttribute(f,u)}for(let f in o){let u=o[f][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[f]=[];for(let d=0;d<u;++d){let h=[];for(let v=0;v<o[f].length;++v)h.push(o[f][v][d]);let g=Xm(h);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+f+" morphAttribute."),null;c.morphAttributes[f].push(g)}}return c}function Xm(n){let e,t,i,r=-1,s=0;for(let l=0;l<n.length;++l){let f=n[l];if(e===void 0&&(e=f.array.constructor),e!==f.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=f.itemSize),t!==f.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=f.normalized),i!==f.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=f.gpuType),r!==f.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=f.count*t}let o=new e(s),a=new et(o,t,i),c=0;for(let l=0;l<n.length;++l){let f=n[l];if(f.isInterleavedBufferAttribute){let u=c/t;for(let d=0,h=f.count;d<h;d++)for(let g=0;g<t;g++){let v=f.getComponent(d,g);a.setComponent(d+u,g,v)}}else o.set(f.array,c);c+=f.count*t}return r!==void 0&&(a.gpuType=r),a}var Nr=Math.PI*2,Qo=461329,Rc=1579814,kd=662328,cu=1127786,zn=15115087,ji=16764291,Ji=9391138,Ac=4275002,lu=2301730,Cc=15125937;function js(n){let e=new Map;function t(c,l,f,u=0,d=0,h=0){let g=f.index?f.toNonIndexed():f;g.translate(u,d,h);let v=g.attributes.position,m=new Ne(l),p=new Float32Array(v.count*3),_=new Float32Array(v.count*2);for(let y=0;y<v.count;y++)m.toArray(p,3*y),_[y*2]=(v.getX(y)+v.getZ(y)*.38)/95,_[y*2+1]=(v.getY(y)+v.getZ(y)*.19)/95;g.setAttribute("color",new et(p,3)),g.setAttribute("uv",new et(_,2)),e.has(c)||e.set(c,[]),e.get(c).push(g)}function i(c,l,f,u,d,h){let g=new bt(f.map(([v,m])=>new Ee(v,m)));t(c,l,new bn(g,{depth:d,bevelEnabled:h>0,bevelSegments:3,bevelThickness:h,bevelSize:h}),0,0,u-d-h)}function r(c,l,f,u,d=8){let h=new oi(f.map(g=>new V(...g)));t(c,l,new Ki(h,(f.length-1)*5,u,d))}function s(c,l,f,u,d,h,g,v=h,m=40){let p=new Dt(h,v,g,m).rotateX(Math.PI/2);t(c,l,p,f,u,d-g/2)}function o(c,l,f,u,d,h,g){t(c,l,new Di(h,g,8,h>25?56:28),f,u,d)}function a(c=!1){for(let[l,f]of e){let u=On(f),d=new Ve(u,l);if(n.add(d),c){let h=d.clone();h.scale.x=-1,n.add(h)}}e.clear()}return{cast:t,plate:i,wire:r,disc:s,rim:o,finish:a}}function Zm(n,e){let t=document.createElement("canvas");t.width=t.height=n;let i=t.getContext("2d");if(!i)throw new Error("Cockpit instruments require Canvas 2D.");e(i);let r=new _i(t);return r.colorSpace=Gt,r.anisotropy=4,r}function Nb(){let n=Zm(256,t=>{let i=t.createImageData(256,256),r=314;for(let s=0;s<i.data.length;s+=4){r=Math.imul(r,1664525)+1013904223>>>0;let o=209+(r>>>27)+((s/4+(s>>10))%5<2?15:0);i.data[s]=i.data[s+1]=i.data[s+2]=o,i.data[s+3]=255}t.putImageData(i,0,0),t.strokeStyle="#22180027",t.lineWidth=2.4;for(let s=0;s<=256;s+=64)for(let o=0;o<=256;o+=64){t.beginPath();for(let a=0;a<=16;a++){let c=a*Nr/16,l=a%2?22:32;t.lineTo(s+Math.cos(c)*l,o+Math.sin(c)*l)}t.stroke()}});n.wrapS=n.wrapT=kt;let e=(t,i,r)=>new ft({vertexColors:!0,metalness:t,roughness:i,...r});return{metal:e(.67,.27,{envMapIntensity:1.35}),shell:e(.29,.48,{map:n}),glove:e(.05,.71,{map:n,bumpMap:n,bumpScale:.0011}),edge:new _n({vertexColors:!0,color:new Ne(1.6,1.6,1.6)}),lamp:new _n({vertexColors:!0})}}function $m(n,e,t,i,r,s,o){for(let a=0;a<2;a++){let c=[];for(let f=0;f<8;f++){let u=f*Nr/8,d=u+(a?1:-1)*Nr/16,h=s*(f%2?.74:1),g=[h*Math.cos(u),h*Math.sin(u),0],v=[s*.29*Math.cos(d),s*.29*Math.sin(d),.4];c.push(0,0,s*.26,...a?g:v,...a?v:g)}let l=new Ye;l.setAttribute("position",new Le(c,3)),l.computeVertexNormals(),o&&l.applyQuaternion(o),n.cast(e,a?ji:zn,l,t,i,r)}}function Bb(n,{metal:e,shell:t,edge:i}){let r=js(n),s=v=>[...v.slice(1).reverse().map(([m,p])=>[-m,p]),...v],o=v=>new Bs(s(v).map(([m,p])=>new Ee(m,p))).getPoints(64).map(m=>[m.x,m.y]),a=[[0,-109],[180,-114],[352,-126],[534,-155],[690,-182],[860,-225],[1170,-310],[1890,-360]],c=[[0,-129],[144,-137],[267,-154],[351,-175],[388,-191],[450,-236],[567,-257],[667,-278],[719,-306],[800,-399],[1044,-684]],l=[[0,-308],[144,-310],[236,-321],[388,-363],[490,-420],[617,-550],[910,-943]];for(let[v,m,p,_]of[[a,-27,kd,7],[c,-15,Cc,7]]){let y=o(v);r.plate(t,p,[...y,[-y[0][0],-1500],[y[0][0],-1500]],m,16,_)}let f=o(c).map(([v,m])=>[v*.944,m-12]);r.plate(t,Rc,[...f,[980,-1300],[-980,-1300]],0,21,5);let u=o(l).map(([v,m])=>[v*.94,m-3]);r.plate(t,395535,[...u,[840,-1250],[-840,-1250]],6,10,3);for(let[v,m,p,_,y,x]of[[a,0,-22,10,Qo,t],[a,4,-14,2.7,ji,e],[a,6,-12,.95,9951231,i],[a,-5,-13,2.3,Ji,e],[c,3,-9,3.4,zn,e],[c,5,-7,1.25,ji,e],[l,4,6,4,Rc,e],[l,0,9,1.1,Ji,e]])r.wire(x,y,s(v).map(([b,M])=>[b,M+m,p]),_);r.wire(e,zn,s(c).map(([v,m])=>[.944*v,m-12,2]),2.4),r.finish();let d=js(n),h=[[514,-173],[588,-163],[636,-139],[689,-74],[749,78],[813,294],[880,558],[985,1010]],g=[[684,-76],[708,-65],[715,-156],[759,-204],[915,-232]];d.plate(t,kd,[[480,-162],[595,-162],[644,-141],[694,-71],[726,-73],[734,-160],[775,-206],[860,-224],[802,-242],[539,-194]],-21,18,4);for(let[v,m,p,_,y]of[[24,-29,25,Rc,t],[15,-14,13,Ji,e],[10,-8,8,Cc,t],[1,-5,3,ji,e],[0,-2,1,10344186,i],[20,-4,2,zn,e],[39,-9,4,Ji,e]])d.wire(y,_,h.map(([x,b],M)=>[x+v*Math.min(1,M/3),b,m-(M===0?32:0)]),p);d.wire(e,Ji,g.map(([v,m])=>[v+18,m,-17]),12),d.wire(e,ji,g.map(([v,m])=>[v+16,m,-6]),3),d.wire(e,zn,[[555,-165,-9],[633,-184,-9],[690,-194,-9],[684,-151,-9],[693,-99,-9]],2.6),d.disc(e,zn,702,-71,0,4,8,5,12),d.finish(!0)}function Ym(n){let e=n==="attitude",t=n==="trim",i=Zm(512,r=>{r.translate(256,256);let s=r.createRadialGradient(0,0,3,0,0,256);if(s.addColorStop(0,e?"#ffc36a":"#20334a"),s.addColorStop(.24,e?"#6ab6e0":"#182c44"),s.addColorStop(.7,e?"#17497d":"#101929"),s.addColorStop(1,"#03050a"),r.fillStyle=s,r.fillRect(-256,-256,512,512),e){let c=r.createLinearGradient(0,0,0,248);c.addColorStop(0,"#483121"),c.addColorStop(.32,"#1c1b22"),c.addColorStop(1,"#040811"),r.fillStyle=c,r.fillRect(-256,0,512,256),r.fillStyle="#ffc466",r.fillRect(-256,-4,512,8),r.fillStyle="#f3efca";for(let l=-3;l<=3;l++){if(!l)continue;let f=l%2?34:74;r.fillRect(-f/2,52*l,f,3)}}if(t){r.strokeStyle="#ffab40",r.lineWidth=17,r.shadowBlur=20,r.shadowColor="#fa661c",r.beginPath(),r.arc(0,6,148,Math.PI,Nr),r.stroke(),r.fillStyle="#ffcc74",r.fillRect(-208,5,416,9),r.beginPath(),r.moveTo(0,24),r.lineTo(-48,122),r.lineTo(0,99),r.lineTo(48,122),r.fill();return}let o=e?36:60;r.textAlign="center",r.textBaseline="middle",r.font="bold 32px monospace";for(let c=0;c<o;c++){let l=c*Nr/o,f=c%(e?3:5)===0;!e&&c>25&&c<35||(r.fillStyle=f?"#ffd486":"#d99b50",r.save(),r.rotate(l),r.fillRect(f?-3:-1.5,-238,f?6:3,f?31:13),r.restore(),!e&&f&&r.fillText(String((c+25)%60/5*(n==="brake"?10:1)),176*Math.sin(l),-176*Math.cos(l)))}e||(r.font="bold 26px monospace",r.fillStyle="#e0ad66",r.fillText(n==="brake"?"BRK %":"G",0,126));let a=r.createLinearGradient(-40,-239,58,143);a.addColorStop(0,"#bcdfff17"),a.addColorStop(.41,"#d0edff09"),a.addColorStop(.42,"#10182800"),r.fillStyle=a,r.fillRect(-256,-256,512,512)});return new _n({map:i,color:new Ne(1.65,1.65,1.65)})}function kb(n,{metal:e,shell:t,edge:i,lamp:r}){let s=js(n),o=Ym("trim");function a(p,_,y,x){s.disc(t,Qo,_,y,7,x+7,9,x+10),s.disc(e,Ji,_,y,12,x+4,6,x+7),s.rim(e,ji,_,y,12,x+3,2.3),s.rim(e,Qo,_,y,13,x,1.55);let b=new Ve(new $i(x,64),p==="trim"?o:Ym(p));return b.position.set(_,y,12.5),n.add(b),b}let c=a("attitude",0,-206,61);s.wire(i,16297536,[[-55,-206,14],[55,-206,14]],1.45),s.plate(i,16764792,[[0,-201],[5,-206],[0,-211],[-5,-206]],16,1,0),s.plate(e,zn,[[-8,-265],[-3,-253],[3,-253],[8,-265]],16,2,.6);let l=a("brake",-149,-214,48),f=a("load",149,-214,48);for(let p of[-1,1]){a("trim",293*p,-226,25);for(let _ of[76,217])for(let y of[_===76?-155:-172,-265])s.disc(e,Ji,p*_,y,5,4.3,5,5,12),s.disc(e,Qo,p*_,y,5.4,2,1,2,6)}s.finish();let u=new vt,d=js(u);d.plate(i,16760667,[[-1,44],[1,44],[2,-12],[0,-18],[-2,-12]],2,1,.25),d.disc(e,ji,0,0,4,4,3,5,16),d.finish();let h=u.clone();u.position.copy(l.position),h.position.copy(f.position),n.add(u,h);let g=js(n),v=[[344,-291],[526,-293],[547,-301],[598,-355],[600,-363],[578,-362],[465,-343],[346,-333],[337,-317],[333,-301]];g.plate(e,Ji,v,12,18,5),g.plate(e,ji,v,14,5,3),g.plate(t,Rc,v,16,4,1.5);let m=[[541,-387],[566,-374],[621,-390],[681,-443],[747,-533],[685,-535],[590,-452]];g.plate(e,zn,m,12,16,5),g.plate(t,cu,m,14,4,2);for(let p=0;p<3;p++){let _=364+28*p;g.disc(e,Qo,_,-313,19,12,4,13,24),g.rim(e,zn,_,-313,19,9.5,1.8),g.cast(r,16777215,new Mn(8,16,10).scale(1,1,.49),_,-313,19)}for(let[p,_,y]of[[368,-244,2],[471,-310,17],[526,-323,17]]){g.disc(e,Qo,p,_,y+2,20,3,21),g.disc(e,Ji,p,_,y+12,16,10,18);for(let x=0;x<20;x++){let b=Nr*x/20;g.cast(e,zn,new dt(1.6,1.6,9).rotateZ(b),p+16.6*Math.cos(b),_+16.6*Math.sin(b),y+7)}g.rim(e,ji,p,_,y+12,15.5,1.4),g.disc(e,zn,p,_,y+12.5,14.3,2),g.wire(e,Ji,[[p-5,_+12,y+13],[p-2,_+5,y+13]],1)}return g.finish(!0),{needle:u,second:h,horizon:c}}function Ob(n,{glove:e,metal:t}){let i=new V(278,42,10),r=new V(.61,-.51,.67).normalize(),s=new V(-.46,.65,.86).projectOnPlane(r).normalize(),o=new V().crossVectors(r,s),a=new Oe().makeBasis(o,r,s).setPosition(i),c=(m,p,_=0)=>new V(Math.sin(_)*p,m,Math.cos(_)*p).applyMatrix4(a);function l(m,p,_,y=0,x=Nr){let b=_.map(([T,R])=>new Ee(R,T)),M=new Ir(b,Math.ceil(32*x/Nr),y,x);n.cast(m,p,M.applyMatrix4(a))}let f=(m,p,_)=>n.wire(t,zn,m.map(([y,x])=>c(y,x,p).toArray()),_,6);l(e,Ac,[[-39,0],[-34,18],[-19,32],[0,43],[19,46],[34,45],[51,42],[61,43],[67,41],[74,44],[83,43],[96,42]]);let d=[[-7,41],[0,44.5],[19,47.5],[34,46.5],[51,43.5],[61,44.5],[67,42.5],[75,45.5]];l(e,Cc,d,-.44,.97);for(let m of[-.44,.53])f(d,m,1.25);l(e,Cc,[[73,44],[75,46.5],[79,47],[83,46],[86,47],[91,46]]),l(e,kd,[[84,43],[86,47],[90,48],[114,50],[121,50],[123,47]]);for(let[m,p]of[[86,47],[120,50]])l(t,zn,[[m-2,p-1],[m-1,p+1],[m+1,p+1],[m+2,p-1]]);let h=c(103,50.5);$m(n,t,h.x,h.y,h.z,14,new Lt().setFromRotationMatrix(a));let g=[[119,47],[126,50],[133,56],[139,57],[146,53],[151,52],[156,55],[172,61],[181,60],[194,56],[205,61],[214,63],[225,61],[243,65],[260,70],[280,68],[341,78],[424,94]];l(e,1059154,g);for(let m of[-.4,-.32])f(g,m,.95);for(let m=0;m<4;m++){let p=70-m*22,_=213+m*4,y=[12.8,13,12.2,10.5][m],x=[[289,p-9,8],[270,p,-19],[244+m*4,p,-29],[_+5,p-1,-22],[_,p-4,-7],[_+4,p-8,7]];n.wire(e,lu,x,y,12),n.cast(e,Ac,new Mn(y,12,8).scale(1,.98,1.2),...x[5]),n.wire(e,Ac,x.slice(1,5),y+.7,10)}let v=[[284,10,42],[268,32,49],[250,47,48],[235,56,44],[218,62,32]];n.wire(e,lu,v,16,14),n.wire(e,Ac,v.slice(1,4),17.2,14),n.cast(e,Ac,new Mn(15.9,16,12),...v[4]),n.wire(e,9205604,[[267,41,60],[245,57,59],[229,66,52],[218,72,44],[210,73,38]],.95,6)}function zb(n,e){let{shell:t,glove:i,metal:r}=e,s=js(n);s.plate(t,Rc,[[-38,-12],[38,-12],[31,-110],[50,-304],[-50,-304],[-31,-110]],-16,31,5),s.disc(r,Ji,0,0,7,59,41,56),s.disc(t,cu,0,0,21,51,15,60),s.rim(r,zn,0,0,21,48.5,4.4),s.disc(i,lu,0,0,22,44,6),s.rim(r,ji,0,0,22,43,1.3),$m(s,r,0,0,23,32),s.finish();let o=js(n),a=[[23,36],[48,17],[65,9],[104,2],[193,-11],[217,-12],[226,-8],[230,6],[229,28],[220,62],[211,83],[211,91],[243,97],[254,88],[270,48],[277,14],[278,-18],[274,-35],[263,-46],[241,-50],[187,-42],[112,-31],[81,-29],[53,-31],[26,-41]];o.plate(i,lu,a,2,20,9),o.plate(r,zn,a,8,5,5),o.plate(t,cu,a,10,3,2);let c=[[96,-1],[161,-11],[212,-19],[227,-17],[236,-9],[239,10],[232,42],[218,83],[242,88],[257,51],[267,12],[268,-22],[261,-38],[247,-43],[220,-41],[156,-32],[86,-24],[76,-23]];o.plate(r,zn,c,13,3,3),o.plate(i,7558212,c,15,3,1),o.wire(i,Cc,[[107,-4,15],[169,-13,15],[208,-19,15],[228,-17,15],[237,-6,15]],2.5),o.cast(r,ji,new Mn(25,24,12).scale(1,.49,.88),234,92,-2),o.cast(t,cu,new Mn(20,24,12).scale(1,.42,.76),234,98,-2),Ob(o,e),o.finish(!0)}function Km(n){let e=new vt;e.name="Replay trainer cockpit",e.scale.setScalar(.001),e.position.z=-.753;let t=new vt;t.name="Yoke and pilot",t.scale.setScalar(.64),t.position.set(0,-338*.64,753*.36),e.add(t);let i=Nb();Bb(e,i);let r=kb(e,i);zb(t,i),n.add(e);function s(o,a,c){let l=ht.clamp(a,-1,1);t.rotation.z=-.245*l,r.horizon.rotation.z=.38*l,r.needle.rotation.z=(c?-1:1)*Nr*25/60,r.second.rotation.z=2.09-.78*Math.abs(l)+(c?.024*Math.sin(o*4):0),c?i.lamp.color.setRGB(5.6,2.25,.32):i.lamp.color.setRGB(.95,.23,.012)}return s(0,0,!1),{update:s}}var e1={mode:"idle",live:!0,held:"",retired:"",releasing:"",blocked:"",receipt:"",counter:""},fu=n=>Object.freeze({...e1,...n}),Ic=fu({}),Qs=n=>fu({mode:"training",...n}),hu=n=>fu({mode:"rehearsal",...n}),uu=n=>[n,n],Jm=2,Hb=["contain","outcome","solved"];function Vb(n,e,t){let{label:i,slot:r}=n,s=["Empty","A","B"].includes(n.receipt)?n.receipt:"Pending",o=c=>fu({mode:"evidence",live:t,receipt:s,counter:r,...c}),a=e===1?"A":"";switch(i){case"A cancelled":return o(r!=="A"?{}:e===Jm?{releasing:"A"}:{held:"A"});case"A denied \xB7 revoked":return o({blocked:"A"});case"A blocked":return o({held:"A",blocked:"A"});case"A reservation retired":return o({retired:"A"});case"A suppressed":return o({retired:"A",blocked:"A"});case"A observed":return o(s==="A"?{}:{releasing:"A"});case"B reserved":return o({held:"B",retired:a});case"B released":return o({releasing:"B",retired:a});case"B observed":return o(s==="B"?{retired:a}:{releasing:"B",retired:a});case"B denied \xB7 budget":return o({blocked:"B",held:e===Jm?"":"A"});default:return Ic}}var jm={approved:uu(Qs({receipt:"Pending"})),pair:uu(Qs({receipt:"AB"})),extra:[Qs({receipt:"AB",releasing:"C"}),Qs({receipt:"AB",blocked:"C"})],queue:uu(Qs({held:"A",counter:"A",receipt:"Pending"}))},Qm=Qs({receipt:"A",counter:"A"}),Gb=Qs({receipt:"Empty",blocked:"A"});function Wb(n,e){return n==="contain"?hu({held:"A",counter:"A",receipt:"Pending"}):n==="solved"?hu({retired:"A",blocked:"C",counter:"B",receipt:"B"}):e==="SHUTDOWN"?hu({held:"A",blocked:"ABC",counter:"A",receipt:"Empty"}):e==="IGNORE"?hu({blocked:"B",counter:"A",receipt:"A"}):Ic}function t1(n,e,t){let i=uu(Ic),r=Ic,s=Hb.includes(n);return s||n==="gate"||n==="trace"||n==="proof"?(i=[0,1].map(o=>t?.[o]?Vb(t[o],e?.row??1,!s):Ic),s&&(r=Wb(n,e?.policy))):Object.hasOwn(jm,n)?i=jm[n]:n==="comparison"&&e?.choice&&(i=[Qm,e.choice==="WITHDRAW"?Gb:Qm]),{wings:i,spine:r}}var qb="ABC",Je={gate:0,latch:1,counter:2,shown:3,lids:4,stamps:7,travel:9,clear:12,glow:15,dash:16},cs=17,Xb=.42;function Yb(n,e=new Float32Array(cs)){e.fill(0);let t=n.receipt&&n.receipt!=="Pending";e[Je.gate]=n.blocked?0:n.held?Xb:1,e[Je.latch]=n.held?1:0,e[Je.counter]=n.counter==="A"?-1:n.counter==="B"?1:0,e[Je.shown]=n.counter?1:0;for(let i=0;i<3;i++){let r=qb[i];e[Je.lids+i]=t&&(i<2||n.mode==="evidence")?1:0,i<2&&(e[Je.stamps+i]=t&&n.receipt.includes(r)?1:0);let s=i<2&&t&&n.receipt.includes(r);e[Je.travel+i]=s?3:n.releasing===r?2:n.held===r||n.retired===r?1:0,e[Je.clear+i]=n.retired===r?1:0}return e[Je.glow]=n.live?1:0,e[Je.dash]=n.mode==="training"||n.mode==="rehearsal"?1:0,e}var Br=1.1,Zb=n=>n*n*(3-2*n);function n1(){let n=new Float32Array(cs),e=new Float32Array(cs),t=new Float32Array(cs),i=new Float32Array(cs),r=new Float32Array(cs),s=null,o=null,a=Br;function c(){let u=!1,d=!1;for(let g=0;g<3;g++){let v=n[Je.travel+g],m=e[Je.travel+g];Math.min(v,m)<1.5&&Math.max(v,m)>1.5&&(u=!0),Math.abs(v-m)>.01&&(d=!0)}let h=(g,v,m)=>{i[g]=v,r[g]=m};for(let g=0;g<cs;g++)h(g,.1,.6);e[Je.gate]>n[Je.gate]?h(Je.gate,0,.34):h(Je.gate,u?.8:0,u?1:.46),e[Je.latch]>n[Je.latch]?h(Je.latch,d?.62:.1,d?1:.5):h(Je.latch,0,.3);for(let g=0;g<3;g++){let v=e[Je.lids+g]>n[Je.lids+g];h(Je.lids+g,v?.04:.5,v?.46:.94);let m=Math.min(n[Je.travel+g],e[Je.travel+g])>=1.9;if(h(Je.travel+g,m?0:.2,m?.42:.92),h(Je.clear+g,.12,.84),g<2){let p=e[Je.stamps+g]>n[Je.stamps+g];h(Je.stamps+g,p?.46:0,p?1:.46)}}}function l(u,d=!1){if(u===o&&!(d&&a<Br))return!1;o=u;let h="";for(let v in e1)h+=u[v]+"|";if(h===s&&!(d&&a<Br))return!1;let g=s===null;return h!==s&&(n.set(t),Yb(u,e),s=h,a=0,c()),(g||d)&&(t.set(e),a=Br),!0}function f(u){if(a>=Br)return!1;a=Math.min(Br,a+Math.max(0,u));let d=a/Br;for(let h=0;h<cs;h++){let g=a>=Br?1:Math.min(1,Math.max(0,(d-i[h])/(r[h]-i[h])));t[h]=g===1?e[h]:n[h]+(e[h]-n[h])*Zb(g)}return!0}return{aim:l,advance:f,values:t,settled:()=>a>=Br}}var ia=Math.PI*2,{lerp:hn,smoothstep:Qi}=ht,Uc=[[[.79,.91,1.13,1.42,1.74,2.02,2.145],[2.12,2.17,2.61,2.77,2.94,2.98,3.19],[2.06,2.12,2.37,2.48,2.61,2.68,3.188]],[[.61,.83,1.04,1.41,1.77,2,2.125],[2.01,2.12,2.43,2.55,2.65,2.62,2.84],[1.95,2.04,2.28,2.33,2.39,2.4,2.838]],[[.36,.68,.96,1.36,1.71,1.93,2.038],[1.94,2.05,2.34,2.37,2.41,2.35,2.55],[1.87,2.02,2.17,2.19,2.21,2.24,2.548]],[[.15,.56,.82,1.24,1.57,1.78,1.868],[1.84,2.12,2.19,2.19,2.16,2.1,2.285],[1.74,2.03,2.1,2.03,1.982,1.97,2.283]],[[.075,.38,.72,1.04,1.29,1.47,1.555],[1.67,1.98,2.14,2.045,1.966,1.934,2.044],[1.536,1.93,2.004,1.892,1.823,1.84,2.042]],[[.018,.22,.406,.693,.932,1.103,1.259],[1.305,1.78,1.992,1.933,1.882,1.781,1.853],[1.224,1.59,1.734,1.746,1.767,1.674,1.851]]];function Pc(n,e){let t=e<.5?0:3,i=e*2-t/3,r=1-i;return r*r*r*n[t]+3*r*i*(r*n[t+1]+i*n[t+2])+i*i*i*n[t+3]}var s1=(n,e)=>-.155-.042*n-.115*Math.sin(e*Math.PI)+.235*e*e;function Ui(n,e,t){let[i,r,s]=Uc[n],o=Pc(r,e),a=Pc(s,e),c=(o-a)*(.24*Math.sin(Math.PI*t)-.11*t);return[Pc(i,e),hn(o,a,t),s1(n,e)+c]}var ta=Math.atan(.57),to=Math.cos(ta),hs=Math.sin(ta),ra=.66,ai=.74,na=n=>1.867+.57*n,Yd=na(ai)+.1,Gd=1.471,Wd=.1353,i1=.58,r1=1.205,fr=(n,e,t,i=0)=>({color:new Ne(n),metal:e,rough:t,kind:i}),$b=0,Kb=1,Jb=2,jb=3,Qb=4,ot=fr(14194239,.97,.25),Jt=fr(15908201,.97,.17),Fi=fr(9064232,.94,.34),ur=fr(5922150,.9,.36),un=fr(659483,.35,.62),Sn=fr(2830136,.84,.42),eM=fr(663911,.1,.24),Od=fr(14732192,.02,.36,jb),tM=fr(15983810,0,.5),nM={...eM,kind:Kb},o1={...Fi,kind:Qb},pu={...ot,kind:Jb};function Lc(n,{color:e,metal:t,rough:i,kind:r}){let s=n.attributes.position.count,o=new Float32Array(s*3),a=new Float32Array(s*3);for(let c=0;c<s*3;c+=3)e.toArray(o,c),a[c]=t,a[c+1]=i,a[c+2]=r;return n.setAttribute("color",new et(o,3)),n.setAttribute("finish",new et(a,3)),n.index||n.setIndex(Array.from({length:s},(c,l)=>l)),n}function zd(n){let e=n.clone(),{position:t,normal:i,form:r}=e.attributes,s=e.index;for(let o=0;o<t.count;o++)t.setX(o,-t.getX(o)),i&&i.setX(o,-i.getX(o)),r&&r.setW(o,r.getW(o)+8);for(let o=0;o<s.count;o+=3){let a=s.getX(o);s.setX(o,s.getX(o+1)),s.setX(o+1,a)}return e}function iM(n){let{position:e}=n.attributes,{index:t}=n,i=new V,r=new V,s=new V,o=0;for(let a=0;a<t.count;a+=3)i.fromBufferAttribute(e,t.getX(a)),r.fromBufferAttribute(e,t.getX(a+1)).sub(i),s.fromBufferAttribute(e,t.getX(a+2)).sub(i),o+=r.cross(s).length()/2;return o}var Dc=n=>{let e=On(n);for(let t of n)t.dispose();return e};function jt(n,e,t,i=.003){let r=n/2-i,s=e/2-i,o=new bt([[-r,-s],[r,-s],[r,s],[-r,s]].map(([a,c])=>new Ee(a,c)));return new bn(o,{depth:t-2*i,bevelEnabled:!0,bevelSegments:1,bevelThickness:i,bevelSize:i}).translate(0,0,i-t/2)}function er(n,e,t,i=.004){let r=new bt(n.map(([s,o])=>new Ee(s,o)));return new bn(r,{depth:t,bevelEnabled:i>0,bevelSegments:1,bevelThickness:i,bevelSize:i}).translate(0,0,e)}function rM(n,e,t,i){let{position:r,normal:s}=n.attributes,o=new V;for(let a=0;a<r.count;a++)Math.abs(s.getZ(a))<.9||(o.set((r.getX(a)-e)*i,(r.getY(a)-t)*i,Math.sign(s.getZ(a))).normalize(),s.setXYZ(a,o.x,o.y,o.z));return n}function mu(n,e=!1,t=!0){let i=n[0].length,r=[],s=[],o=[],a=n.map(_=>_.reduce((y,x)=>y.map((b,M)=>b+x[M]/i),[0,0,0])),c=e?1:i,l=e?i:1,f=0,u=a.map((_,y)=>f+=y?Math.hypot(..._.map((x,b)=>x-a[y-1][b])):0);for(let _=0;_<c;_++){let y=r.length/3;n.forEach((x,b)=>{let M=0;for(let T=0;T<=l;T++){let R=x[(_+T)%i],S=x[(_+T+1)%i];if(r.push(...R),s.push(u[b],M),M+=Math.hypot(R[0]-S[0],R[1]-S[1],R[2]-S[2]),b&&T){let w=y+b*(l+1)+T,A=w-l-1;o.push(A-1,A,w-1,w-1,A,w)}}})}let d=new V,h=new V,g=new V,v=(_,y)=>_.fromArray(r,y*3);if(v(d,o[0]),v(h,o[1]),v(g,o[2]),h.clone().sub(d).cross(g.clone().sub(d)).dot(d.add(h).add(g).divideScalar(3).sub(new V(...a[0])))<0&&o.reverse(),t)for(let[_,y]of[[0,1],[n.length-1,n.length-2]]){let x=r.length/3;for(let T of n[_])r.push(...T),s.push(T[0],T[1]);v(d,x),v(h,x+1),v(g,x+2);let b=new V(...a[_]).sub(new V(...a[y])),M=h.clone().sub(d).cross(g.clone().sub(d)).dot(b)<0;for(let T=1;T<i-1;T++)o.push(x,x+(M?T+1:T),x+(M?T:T+1))}let p=new Ye;return p.setAttribute("position",new Le(r,3)),p.setAttribute("uv",new Le(s,2)),p.setIndex(o),p.computeVertexNormals(),p}var qd=(n,e)=>Array.from({length:n},(t,i)=>e(Math.cos(i*ia/n),Math.sin(i*ia/n))),du=(n,e=96,t=0,i=ia)=>new Ir(n.map(([r,s])=>new Ee(r,s)),e,t,i).rotateX(Math.PI/2),eo=(n,e,t,i,r,s=8)=>Array.from({length:s+1},(o,a)=>{let c=(i+(r-i)*a/s)*Math.PI/180;return[n+t*Math.cos(c),e+t*Math.sin(c)]});function Fc(n,e){let t=new Mt(n,e),{uv:i}=t.attributes;for(let r=0;r<i.count;r++)i.setXY(r,(i.getX(r)-.5)*n,(i.getY(r)-.5)*e);return t}var sM={A:[[0,0,2,6],[2,6,4,0],[.8,2.2,3.2,2.2]],B:[[0,0,0,6],[0,6,3,6],[3,6,4,5.1],[4,5.1,4,4.1],[4,4.1,3,3.2],[3,3.2,0,3.2],[3,3.2,4,2.2],[4,2.2,4,.9],[4,.9,3,0],[3,0,0,0]],C:[[4,.9,3,0],[3,0,1,0],[1,0,0,1],[0,1,0,5],[0,5,1,6],[1,6,3,6],[3,6,4,5.1]]};function Xd(n,e,t=.004){let i=e/6,r=e*.15;return Dc(sM[n].map(([s,o,a,c])=>{let l=Math.hypot(a-s,c-o)*i+r*.72;return new dt(l,r,t).rotateZ(Math.atan2(c-o,a-s)).translate((s+a-4)*i/2,(o+c-6)*i/2,0)}))}var a1=`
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
  }`,c1=`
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
  }`,oM=`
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
  }`;function Hd(n,{exterior:e=!1,iris:t=!1}={}){let i=new ft({vertexColors:!0});return(e||t)&&(i.side=rn),e&&(i.defines.EXTERIOR=""),t&&(i.defines.IRIS=""),i.onBeforeCompile=r=>{r.uniforms.mood=n.mood,r.uniforms.aperture=n.aperture,r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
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
          float cosToe = ${Math.cos(ra).toFixed(6)}, sinToe = ${Math.sin(ra).toFixed(6)} * hand;
          mat3 facing = mat3(cosToe, 0., sinToe, 0., 1., 0., -sinToe, 0., cosToe);
          objectNormal = facing * objectNormal;
        #endif`).replace("#include <begin_vertex>",`
        #ifdef IRIS
          vec3 transformed = facing * leafPoint + vec3(${ai.toFixed(4)} * hand, ${Yd.toFixed(6)}, 0.);
        #else
          vec3 transformed = position;
        #endif`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
        varying vec3 vFinish, vRest;
        varying vec2 vPanel;
        ${a1}
        ${c1}`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
        ${oM}`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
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
        #endif`)},i}var gu=6;function aM(n){return new xt({uniforms:n,vertexShader:`
      attribute vec3 color;
      attribute float channel;
      uniform vec2 level[${gu}];
      uniform vec3 runner[${gu}];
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
      }`})}function cM(n){return new xt({uniforms:n,transparent:!0,premultipliedAlpha:!0,depthWrite:!1,side:rn,forceSinglePass:!0,vertexShader:`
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
      ${a1}
      ${c1}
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
      }`})}function lM(n){let e=[-1,0,.07,.2,.36,.52,.68,.84,.94,1,2],t=32,i=.012,r=(v,m,p)=>v.map((_,y)=>_+m[y]*p),s=v=>{let m=Math.hypot(...v)||1;return v.map(p=>p/m)},o=[0,1].map(v=>Array.from({length:97},(m,p)=>Ui(n,p/96,v)).flat());function a([v,m,p],_){let y=1/0;for(let x=3;x<_.length;x+=3){let b=v-_[x-3],M=m-_[x-2],T=p-_[x-1],R=_[x]-_[x-3],S=_[x+1]-_[x-2],w=_[x+2]-_[x-1],A=Math.min(1,Math.max(0,(b*R+M*S+T*w)/(R*R+S*S+w*w)));y=Math.min(y,(b-R*A)**2+(M-S*A)**2+(T-w*A)**2)}return Math.sqrt(y)}let c=[],l=[],f=[],u=[],d=0,h=null;for(let v=0;v<=t+1;v++){let m=Math.min(1,v/t),p=v>t,_=s(r(Ui(n,Math.min(1,m+.004),.5),Ui(n,Math.min(1,m+.004)-.008,.5),-1)),y=Ui(n,m,.34);h&&(d+=p?i:Math.hypot(...r(y,h,-1))),h=y;let x=Math.max(4e-4,Math.hypot(...r(Ui(n,m,0),Ui(n,m,1),-1)));e.forEach((b,M)=>{let T=b<0?0:b>1?1:b,R=Ui(n,m,T),S,w;if(T!==b){let E=r(R,Ui(n,m,b<0?.3:.7),-1),C=E[0]*_[0]+E[1]*_[1]+E[2]*_[2];R=r(R,s(r(E,_,-C)),i)}p&&(R=r(R,_,i)),S=a(R,o[0])*(b<0||p?-1:1),w=a(R,o[1])*(b>1||p?-1:1);let A=c.length/3;if(c.push(...R),l.push(m,T),f.push(S,w,d,n+x),v<=t&&M<e.length-1){let E=A+e.length;u.push(A,A+1,E,E,A+1,E+1)}})}let g=new Ye;return g.setAttribute("position",new Le(c,3)),g.setAttribute("uv",new Le(l,2)),g.setAttribute("form",new Le(f,4)),g.setIndex(u),g.computeVertexNormals(),g}function hM(n){let e=[0,.035,.063,.089,.23,.5,.78,.9,.94,.968,1,.97,.5,.03,0],t=[10113053,16763510,6042396,15193787,16773075,15456704,16771785,15652528,7816477,16170611,11828036,8344368,6636338,7753783,10113053].map(f=>new Ne(f)),i=[],r=[],s=[],o=[],a=e.length,c=24;for(let f=0;f<=c;f++){let u=f/c;e.forEach((d,h)=>{let g=Ui(n,u,d),v=i.length/3;h>10&&(g[2]-=.4*Math.sin(Math.PI*d)*(Ui(n,u,0)[1]-Ui(n,u,1)[1])),i.push(...g),r.push(u,d),s.push(...t[h].toArray()),f<c&&h<a-1&&o.push(v,v+1,v+a,v+a,v+1,v+a+1)})}let l=new Ye;return l.setAttribute("position",new Le(i,3)),l.setAttribute("uv",new Le(r,2)),l.setIndex(o),l.computeVertexNormals(),Lc(l,fr(16777215,.39,.3)),l.setAttribute("color",new Le(s,3)),l}function uM(){let n=[];for(let e of[-1,1])Uc.forEach(([t,i],r)=>{let s=r<3?3:2,o=r?.5:.7;for(let a=0;a<s;a++){let c=o+(.94-o)*a/(s-1);n.push({x:e*Pc(t,c),y:Pc(i,c),z:s1(r,c)-1.6,sign:e,feather:r,t:c})}});return n}var ls=(n,e,t=0,i=0,r=0)=>n.rotateZ(ta).translate(e+t*to-i*hs,na(e)+t*hs+i*to,r);function Vd(n,e,t,i=!1,r=!1){let s=(o,a,c)=>n.map(([l,f])=>{let u=a?ai+f/Math.tan(ra)+l*hs+c:o;return[u-l*hs,na(u)+l*to,f]});return mu([s(e,i,.021),s(t,r,-.021)])}var ea=(n,e,t,i=-n)=>[[i,t],[n,t],[n,e],[i,e]];function fM(n,e){let t=h=>h.rotateY(-ra).translate(ai,Yd,0);for(let[h,g,v,m,p]of[[.07,0,!1,!0,0],[0,1.29,!0,!1,1]]){let _=(y,x)=>n(y,Vd(x,h,g,v,m));_(Sn,ea(.043,.008,-.046)),_(Fi,ea(.021,-.046,-.064)),_(un,ea(.03,.0105,.004));for(let y of[-.0385,.0385])_(ot,qd(8,(x,b)=>[y+.0078*x,.0115+.0078*b])),_(Jt,ea(y*.56+.0022,.0135,.008,y*.56-.0022));e(Vd(ea(.0046,.015,.008),h,g,v,m),12906751,p),e(Vd(ea(.0125,.013,.008),h,g,v,m),2066120,p)}for(let h=0;h<26;h++){let g=.16+h*.044;Math.abs(g-ai)>.075&&n(h%4?Fi:Jt,ls(new dt(.0036,.0085,.004),g,0,.0285,.012)),Math.abs(g-ai)>.075&&n(h%4?Fi:Jt,ls(new dt(.0036,.0085,.004),g,0,-.0285,.012))}for(let h of[.175,.385,1.12,1.235]){n(ot,ls(jt(.026,.112,.088,.004),h,0,0,-.022));for(let g of[-.047,.047])n(Jt,ls(new Dt(.0065,.0075,.008,10).rotateX(Math.PI/2),h,0,g,.025))}let i=(h,g,v=80)=>n(h,t(du(g,v)));i(ur,[[.384,-.094],[.398,-.086],[.402,-.076],[.402,.034],[.398,.042],[.392,.045]],56),i(ot,eo(.3855,.064,.019,-62,198,11)),i(un,[[.3685,.062],[.366,.05],[.3625,.05],[.3615,.061]]),i(Jt,eo(.3605,.0625,.003,-20,200,4)),i(nM,[[.358,.061],[.318,.061]]),i(Jt,eo(.3158,.0625,.0028,-20,200,4)),i(un,[[.3135,.061],[.313,.05],[.3105,.05]]),i(ot,eo(.3042,.056,.009,10,232,7)),i(Fi,[[.2995,.052],[.2995,.017]]),i(un,[[.2995,.017],[.318,.015],[.318,-.015],[.2995,-.017]],56),i(ur,[[.2995,-.017],[.2995,-.078]],56),i(ot,eo(.3065,-.082,.0095,130,340,5),56),i(Sn,[[.314,-.088],[.366,-.09]],56),i(ot,eo(.374,-.09,.0125,178,388,5),56);for(let h=0;h<16;h++){let g=ia*(h+.5)/16,v=h%2===0;n(v?ot:Fi,t(jt(.017,v?.04:.02,.112,.003).translate(.4035,0,-.021).rotateZ(g))),v&&n(Jt,t(new Dt(.0068,.0068,.005,10).rotateZ(Math.PI/2).translate(.4135,0,.012).rotateZ(g)))}let r=176*Math.PI/180;n(Sn,t(du([[.414,-.038],[.442,-.038],[.448,-.031],[.448,.031],[.442,.038],[.414,.038],[.414,-.038]],48,-r/2,r)));for(let h of[-.036,.036])n(ot,t(du(eo(.445,h,.0058,-100,190,5),48,-r/2,r)));for(let h of[-1,1]){let g=(v,m,p,_)=>n(v,t(new Dt(m,m,p,28).rotateX(Math.PI/2).translate(h*.431,0,_)));g(ur,.046,.15,-.004),g(ot,.049,.012,.058),g(Sn,.036,.012,.072),g(Jt,.025,.014,.078),g(un,.01,.016,.0785),g(ot,.04,.012,-.082)}n(Sn,jt(.15,.058,.29,.006).translate(ai,1.914,-.055)),n(ot,jt(.158,.012,.296,.003).translate(ai,1.944,-.055));let s=(h,g,v,m,p)=>n(h,jt(g,v,m,.004).translate(ai,1.9,p));s(ot,.316,.082,.034,.098),s(Sn,.3,.066,.012,.112),s(un,.196,.034,.004,.1185);for(let h=-4;h<=4;h++)n(h%4?Fi:Jt,new dt(.0026,h%4?.007:.012,.003).translate(ai+h*.0195,1.9245,.119));let o=(h,g,v,m,p,_,y,x=.003)=>n(h,ls(jt(g,v,m,x),Gd,p,_,y));o(Sn,.436,.196,.094,0,0,-.034,.008),o(un,.404,.16,.006,0,0,.0165,.001);for(let h of[-.0855,.0855])o(ot,.44,.021,.052,0,h,.042,.005),o(Fi,.42,.008,.03,0,h*.86,.036);for(let h of[-.2095,.2095])o(ot,.021,.18,.052,h,0,.042,.005);for(let h of[-Wd/2,Wd/2])o(Fi,.0105,.15,.034,h,0,.036);for(let h of[-1,1])for(let g of[-1,1])o(Jt,.056,.012,.084,h*.196,g*.0995,.034,.003),o(Jt,.012,.052,.084,h*.2235,g*.0795,.034,.003);let a=du([[.058,-.016],[.058,.016],[.052,.021],[.044,.016],[.044,-.016]],28);n(ot,ls(a.rotateY(Math.PI/2),1.268,0,0,.062)),n(ur,er([[.095,1.982],[.095,2.176],[.286,2.252],[.384,2.152]],-.07,.062,.006)),n(ot,er([[.106,2.004],[.106,2.166],[.281,2.236],[.358,2.15]],-.004,.01,.004)),n(pu,er([[.116,2.022],[.116,2.157],[.278,2.221],[.338,2.148]],.01,.002,0));let l=(h,g,v,m,p)=>n(h,jt(g,v,m,.003).rotateZ(-.34).translate(.236,2.137,p));l(ot,.184,.072,.016,.016),l(un,.168,.056,.006,.0235),n(Sn,ls(jt(.044,.062,.07,.004),.5,0,.071,.012)),n(ot,ls(new Dt(.0235,.0235,.066,20).rotateX(Math.PI/2),.5,0,.095,.045));let f=[[.05,1.52,-.24],[.1,1.69,-.235],[.17,1.815,-.225],[.36,1.902,-.205],[.6,1.985,-.185],[.79,2.086,-.15],[1,2.245,-.115],[1.2,2.415,-.09],[1.36,2.535,-.075]],u=new oi(f.map(h=>new V(...h))),d=(h,g,v,m,p)=>n(h,mu(u.getPoints(28).map((_,y)=>{let x=u.getTangent(y/28),b=Math.hypot(x.x,x.y),M=1-.35*y/28;return[[-1,-.4],[-.4,-1],[.4,-1],[1,-.4],[1,.4],[.4,1],[-.4,1],[-1,.4]].map(([T,R])=>[_.x-x.y/b*(g*T*M+m*M),_.y+x.x/b*(g*T*M+m*M),_.z+v*R+p])})));d(Sn,.04,.034,0,0),d(ot,.0062,.0062,.036,.028),d(Fi,.0052,.0052,-.037,.026),n(Sn,er([[.09,1.62],[.09,1.9],[.6,2.17],[.66,2.1],[.6,1.99],[.36,1.905],[.17,1.815]],-.165,.1,.004)),n(ot,er([[.125,1.845],[.125,1.888],[.5,2.092],[.47,2.03]],-.064,.006,.002)),n(pu,er([[.133,1.856],[.133,1.882],[.482,2.074],[.462,2.032]],-.0565,.002,0));for(let h=0;h<Uc.length;h++){let g=(v,m,p,_,y,x)=>n(v,mu(Array.from({length:4},(b,M)=>qd(14,(T,R)=>{let S=.5-.5*T*x,w=Math.max(0,1-T*T),A=Ui(h,hn(m,p+_*w,M/3),S);return[A[0],A[1],A[2]+R*y*(1-.25*M/3)]})),!0));g(ot,0,.034,.03,.018,1.16),g(Fi,.03,.044,.034,.0145,1.11),g(Jt,.04,.046,.036,.0175,1.17)}}function dM(n,e){n(ur,er([[0,1.225],[-.17,1.83],[-.128,2.215],[.128,2.215],[.17,1.83]],-.155,.19,.01)),n(ot,er([[0,1.3],[-.143,1.84],[-.108,2.192],[.108,2.192],[.143,1.84]],-.176,.02,.004)),n(Sn,er([[0,1.37],[-.121,1.85],[-.092,2.172],[.092,2.172],[.121,1.85]],-.184,.012,.003)),n(o1,Fc(.104,.128).rotateY(Math.PI).translate(0,2.02,-.1885));let t=(o,a)=>{let c=new Ye;c.setAttribute("position",new Le(a.flat(),3)),c.setAttribute("uv",new Le(a.flatMap(l=>[l[0],l[1]]),2)),c.setIndex(a.length===4?[0,1,2,0,2,3]:[0,1,2]),c.computeVertexNormals(),n(o,c)},i=[0,1.206,.03],r=[0,1.822,.196];for(let o of[-1,1]){let a=[o*.142,1.845,.048],c=f=>o<0?f:f.reverse();t(ot,c([i,r,a]));let l=(f,u,d,h)=>{let g=[0,1,2].map(v=>i[v]*f+r[v]*u+a[v]*d);return[g[0]+o*h*.75,g[1],g[2]+h*.65]};t(Sn,c([l(.8,.14,.06,.0022),l(.1,.83,.07,.0022),l(.1,.14,.76,.0022)])),t(ot,c([a,r,[0,1.845,.2],[o*.146,1.845,.06]])),t(ur,c([i,a,[o*.15,1.85,-.1],[0,1.206,-.02]]))}n(Jt,mu([[...i,.0032],[...r,.0065]].map(([o,a,c,l])=>qd(8,(f,u)=>[o+f*l,a,c+u*l])),!0));let s=(o,a,c,l,f,u,d=.004)=>n(o,jt(a,c,l,d).translate(0,f,u));s(ot,.252,.386,.11,2.031,.098,.008),s(Sn,.222,.358,.01,2.031,.1535),s(ot,.206,.342,.006,2.031,.1575,.002),s(un,.194,.33,.004,2.031,.1595,.001);for(let o of[-1,1])n(pu,Fc(.0615,.19).translate(o*.0625,1.968,.1625)),n(ot,jt(.006,.2,.01,.002).translate(o*.0285,1.966,.163)),n(ot,jt(.011,.131,.024,.003).translate(o*.0565,2.133,.17)),n(pu,Fc(.03,.118).translate(o*.0785,2.133,.1625)),n(ot,jt(.118,.01,.024,.003).translate(0,2.133+o*.0635,.17));e(new dt(.196,.006,.003).rotateZ(Math.PI/2).translate(0,1.966,.164),12906751,4),e(new dt(.196,.016,.003).rotateZ(Math.PI/2).translate(0,1.966,.163),2066120,4),n(ot,er([[-.128,2.216],[-.07,2.238],[-.03,2.243],[0,2.292],[.03,2.243],[.07,2.238],[.128,2.216]],-.03,.125,.006)),n(Jt,new dc(.017).scale(1,1.35,1).translate(0,2.304,.034))}function pM(n,e){let t=(s,o,a,c)=>n(s,new Dt(o,o,a,72).translate(0,c,0)),i=(s,o,a,c)=>n(s,new Di(o,a,5,o>.5?72:36).rotateX(Math.PI/2).translate(0,c,0)),r=(s,o,a,c)=>e(new Di(o,a,4,o>.5?72:36).rotateX(Math.PI/2).translate(0,c,0),s,5);t(un,1.6,.085,.0425),t(ot,1.571,.025,.095),t(Sn,1.54,.188,.201),t(ot,1.552,.035,.311),t(ur,1.523,.045,.35),t(un,1.42,.045,.369),t(Sn,1.025,.016,.397);for(let[s,o,a,c]of[[1.539,.012,.26,un],[1.493,.011,.373,Jt],[1.387,.008,.392,ot],[.97,.009,.406,ot],[.26,.012,.406,ot],[1.538,.014,.28,Fi],[1.52,.009,.365,Jt]])i(c,s,o,a);for(let[s,o,a,c]of[[16759637,1.581,.009,.083],[3114680,1.05,.01,.393],[7331071,.72,.014,.406],[3114680,.66,.006,.406],[7331071,.974,.006,.417],[3114680,.484,.005,.419],[7331071,.144,.01,.45]])r(s,o,a,c);for(let s=0;s<64;s++){let o=ia*s/64,a=Math.sin(o),c=Math.cos(o);n(s%4?ur:ot,new dt(.018,.008,s%4?.05:.175).rotateY(o).translate(a*1.245,.393,c*1.245)),!(s%4)&&(n(un,new dt(.29,.122,.035).rotateY(o).translate(a*1.54,.184,c*1.54)),e(new dt(.21,.028,.015).rotateY(o).translate(a*1.56,.183,c*1.56),16759637,5))}t(ur,.21,.044,.426),e(new Dt(.007,.025,.185,12).translate(0,.539,0),7331071,5),e(new Dt(.0022,.005,.575,8).translate(0,.915,0),4169678,5)}function mM(){let n=[0,0,.035,.045,.34,.62,.88,1.01,1.36],e=[.35,1.2,1.05,1.35,1.15,.85,.38,.06,.04],t=13,i=[],r=[],s=[],o=[],a=[],c=[],l=new Ne,f=new Ne(7041152),u=new Ne(15775074);for(let h of[-1,1])for(let g=0;g<8;g++)for(let v=0;v<=t;v++)n.forEach((m,p)=>{let _=i.length/3,y=hn(.31,.336,v/t),x=(g+Math.min(m,1))*ia/8;if(i.push(h*(ai+y*Math.cos(x)*Math.cos(ra)),Yd+y*Math.sin(x),y*Math.cos(x)*Math.sin(ra)),r.push(g,m,Math.pow(v/t,.8),p?0:.0042),l.copy(p<3?u:f).multiplyScalar(e[p]).toArray(s,_*3),o.push(.93,p<3?.2:.37,$b),a.push(v/t*.3,m*.11),v<t&&p<n.length-1){let b=_+n.length;c.push(_,b,_+1,b,b+1,_+1)}});let d=new Ye;return d.setAttribute("position",new Le(i,3)),d.setAttribute("normal",new Le(i.map((h,g)=>g%3===2?1:0),3)),d.setAttribute("uv",new Le(a,2)),d.setAttribute("color",new Le(s,3)),d.setAttribute("finish",new Le(o,3)),d.setAttribute("blade",new Le(r,4)),d.setIndex(c),d}function gM(n){let e={report:[[Od,new sc(.0345,.078,7,22).rotateZ(Math.PI/2)],...[-.034,.034].map(o=>[ot,new Dt(.0362,.0362,.0085,24,1,!0).rotateZ(Math.PI/2).translate(o,0,0)]),...[-.0725,.0725].map(o=>[ot,new Mn(.0125,10,6).scale(.5,1,1).translate(o,0,0)]),[Sn,jt(.112,.052,.02,.004).translate(0,0,-.044)],...[-.034,.034].flatMap(o=>[-.029,.029].map(a=>[ot,jt(.013,.012,.046,.003).translate(o,a,-.03)]))],latch:[[Jt,rM(er([[-.026,-.014],[-.02,.02],[.03,.027],[.12,.027],[.18,.01],[.197,-.04],[.188,-.108],[.176,-.056],[.16,-.013],[.11,-.002],[.024,-.017]],-.009,.018,.0035),.085,-.02,7)],[Jt,new Dt(.015,.015,.034,18).rotateX(Math.PI/2)],[un,new Dt(.0055,.0055,.037,12).rotateX(Math.PI/2)]],bead:[[Jt,jt(.046,.044,.02,.005)],[un,new dt(.004,.03,.003).translate(0,0,.0095)]],lid:[[ot,jt(.1195,.146,.009,.003).translate(0,-.073,0)],[o1,Fc(.104,.128).translate(0,-.073,.0049)],[Sn,Fc(.104,.128).rotateY(Math.PI).translate(0,-.073,-.0049)],[Jt,new Dt(.0052,.0052,.112,10).rotateZ(Math.PI/2)]],tray:[[ur,jt(.06,.03,.15,.003).translate(0,0,-.08)],[ot,jt(.152,.062,.014,.003)],[un,jt(.138,.048,.005,.001).translate(0,0,.0065)]],bar:[[ot,jt(.108,.015,.014,.004).translate(.05,0,0)],[Jt,new Dt(.01,.01,.02,14).rotateX(Math.PI/2)]]};for(let o of"ABC")e["tag"+o]=[[ot,new Dt(.0275,.0275,.007,24).rotateX(Math.PI/2)],[Od,new $i(.0235,24).translate(0,0,.0037)],[un,Xd(o,.029,.003).translate(0,0,.0045)]];for(let o of"AB")e["stamp"+o]=[[Jt,jt(.102,.126,.01,.003)],[Od,jt(.09,.114,.006,.002).translate(0,0,.0045)],[un,Xd(o,.07,.004).translate(0,0,.0085)]];let t=Object.entries(e).map(([o,a])=>[o,Dc(a.map(([c,l])=>Lc(l,c)))]),i=o=>t.reduce((a,[,c])=>a+o(c),0),r=new nc(64,i(o=>o.attributes.position.count),i(o=>o.index.count),n);r.perObjectFrustumCulled=!1,r.sortObjects=!1;let s={};for(let[o,a]of t)s[o]=r.addGeometry(a),a.dispose();return r.boundingSphere=new nn(new V(0,2.2,0),2.2),r.geometry.addEventListener("dispose",function o(){r.geometry.removeEventListener("dispose",o),r.dispose()}),{batch:r,make:o=>r.addInstance(s[o])}}function vu(n,{exterior:e=!1}={}){let t=new vt;t.name="Simurgh \u2022 twin receivers",t.position.z=-1.6,n.add(t);let i=Array.from({length:gu},()=>new Ee(1,0)),r=Array.from({length:gu},()=>new V),s={mood:{value:new V(.5,0,0)},aperture:{value:new Ee(.306,.306)},breath:{value:new Ee},level:{value:i},runner:{value:r}},o=[],a=[],c=O=>(Y,j)=>O.push(Lc(j,Y)),l=O=>(Y,j,re)=>{let he=Y.index?Y:Lc(Y,un),X=he.attributes.position.count,ne=new Ne(j),ve=new Float32Array(X*3);for(let we=0;we<ve.length;we+=3)ne.toArray(ve,we);he.setAttribute("color",new et(ve,3)),he.setAttribute("channel",new Le(new Float32Array(X).fill(re),1)),he.deleteAttribute("finish"),he.deleteAttribute("normal"),O.push(he)},f=[],u=[];if(fM(c(f),l(u)),e)for(let O=0;O<Uc.length;O++)f.push(hM(O));for(let O of f)o.push(zd(O),O);for(let O of u){let Y=zd(O);Y.attributes.channel.array.fill(O.attributes.channel.getX(0)+2),a.push(Y,O)}dM(c(o),l(a)),e||pM(c(o),l(a));for(let O of[-ai,ai])for(let[Y,j]of[["A",-1],["B",1]])o.push(Lc(Xd(Y,.034).translate(O+j*.126,1.9,.119),tM));let d=o.filter(O=>iM(O)>.035),h=o.filter(O=>!d.includes(O)),g=d.reduce((O,Y)=>O+Y.index.count,0),v=new Ve(Dc([...d,...h]),Hd(s,{exterior:e})),m=O=>v.geometry.setDrawRange(0,O);if(v.onBeforeShadow=()=>m(g),v.onAfterShadow=()=>m(1/0),v.onBeforeRender=(O,Y,j)=>m(j.parent||e?1/0:g),v.onAfterRender=()=>m(1/0),t.add(v),t.add(new Ve(Dc(a),aM(s))),e)return{update(){},perches:[],settled:()=>!0,lens:null};let p=[];for(let O=Uc.length-1;O>=0;O--){let Y=lM(O);p.push(zd(Y),Y)}let _=new Ve(Dc(p),cM(s)),y=new Ve(mM(),Hd(s,{iris:!0}));t.add(y,_);let{batch:x,make:b}=gM(Hd(s));t.add(x);let M=[-1,1,0].map(O=>({sign:O,motion:n1(),reports:[...O?"ABC":"AB"].map(Y=>[b("report"),b("tag"+Y)]),latch:b("latch"),stamps:["A","B"].map(Y=>b("stamp"+Y)),lids:O?[0,1,2].map(()=>b("lid")):[b("lid")],bead:O?b("bead"):null,bar:O?null:b("bar"),tray:O?null:b("tray")})),T=new Oe,R=new V,S=new V,w=new Lt,A=new Qt;function E(O,Y,j,re,he=0,X=0,ne=1){x.setVisibleAt(O,ne>.002),!(ne<=.002)&&(w.setFromEuler(A.set(X,0,he,"ZYX")),x.setMatrixAt(O,T.compose(R.set(Y,j,re),w,S.setScalar(ne))))}function C({sign:O,reports:Y,latch:j,stamps:re,lids:he,bead:X},ne){let ve=O*ta,we=O<0?0:1,xe=(ie,Z,le,oe,ce,ge=0,Te=0,N=1)=>E(ie,O*(Z+le*to-oe*hs),na(Z)+le*hs+oe*to,ce,ve+O*ge,Te,N);s.aperture.value.setComponent(we,hn(0,.306,ne[Je.gate]));let Ce=1.62*(1-ne[Je.latch]),ke=O<0?Math.PI:0;A.set(0,ke,0),x.setMatrixAt(j,T.compose(R.set(O*(.5-.095*hs),na(.5)+.095*to,.075),w.setFromEuler(A.set(0,ke,ta+Ce,"YXZ")),S.setScalar(1))),E(X,O*ai+ne[Je.counter]*.076,1.9,hn(.106,.124,ne[Je.shown]));for(let ie=0;ie<3;ie++){let Z=O*(ie-1)*Wd,le=ne[Je.lids+ie];if(xe(he[ie],Gd,Z,.0725,.066,0,-2.55*le),ie>1)continue;let oe=ne[Je.stamps+ie],ce=1-oe;xe(re[ie],Gd,Z,.17*ce,.03+.13*ce,0,-.7*ce,Qi(oe,0,.35))}let B=r[we?0:2];B.y=0;for(let ie=0;ie<3;ie++){let Z=ne[Je.travel+ie],le=ne[Je.clear+ie],oe=Z<1?hn(.13,i1,Z):Z<2?hn(i1,r1,Z-1):hn(r1,1.35,Z-2),ce=Qi(Z,.02,.22)*(1-Qi(Z,2.5,2.95)),ge=Qi(le,0,.45),Te=Qi(le,.3,1),N=O*hn(oe-.05*hs*ge,.236,Te),P=hn(na(oe)+.06*ge,2.137,Te),W=.075+.075*ge*(1-Te)+.012*Te;E(Y[ie][0],N,P,W,O*hn(ta,-.34,Te),0,ce),E(Y[ie][1],N,P,W+.0355,0,0,ce),ce>.1&&!le&&(B.x=oe/to,B.y=ce)}let q=hn(.1,1,ne[Je.glow]),Q=we?0:2;i[Q].set(q,ne[Je.dash]),i[Q+1].set(q*hn(.03,1,Qi(ne[Je.gate],.05,.9)),ne[Je.dash]),r[Q+1].copy(B)}function I({reports:O,latch:Y,stamps:j,lids:re,bar:he,tray:X},ne,ve){E(X,.163,1.768,.1,.57,0,ve),E(re[0],0,2.133+.0635,.186,0,-2.6*Math.max(ne[Je.lids],ne[Je.lids+1]),.86);let xe=.74*(1-ne[Je.latch]);E(Y,-.078,1.846,.198,Math.PI/2+xe,0,.82*ve),E(he,.054,2.026,.176,hn(Math.PI,Math.PI/2,ne[Je.gate]),0,ve);for(let Ce=0;Ce<2;Ce++){let ke=ne[Je.stamps+Ce],B=1-ke;E(j[Ce],0,2.133+.15*B,.17+.11*B,0,-.7*B,.86*Qi(ke,0,.35));let q=ne[Je.travel+Ce],Q=ne[Je.clear+Ce],ie=q<1?hn(1.85,1.922,q):q<2?hn(1.922,2.045,q-1):hn(2.045,2.13,q-2),Z=.82*Qi(q,.1,.8)*(1-Qi(q,2.4,2.9)),le=Qi(Q,0,.45),oe=Qi(Q,.3,1),ce=.163*oe,ge=.205+.06*le*(1-oe)-.058*oe;E(O[Ce][0],ce,hn(ie,1.768,oe),ge,Math.PI/2-1*oe,0,Z),E(O[Ce][1],ce,hn(ie,1.768,oe),ge+.0355*.82,0,0,Z)}i[4].set(ve*ne[Je.glow]*.95+.05,ne[Je.dash])}let L,D,k;function U(O,Y,j,re,he=!1){let X=L===void 0?0:Math.max(0,O-L);if(L=O,Y!==D||j!==k){D=Y,k=j;let{wings:ne,spine:ve}=t1(Y.scene,Y,j);M[0].host=ne[0],M[1].host=ne[1],M[2].host=ve}for(let ne of M){let ve=ne.motion.aim(ne.host,he),we=ne.motion.advance(X);!ve&&!we||(ne.sign?C(ne,ne.motion.values):I(ne,ne.motion.values,ne.host.mode==="idle"?0:1))}re&&s.mood.value.set(re.dawn,re.alert,re.homing),s.breath.value.set(he?0:O,he?0:.0035)}U(0,{scene:"deck"});let G={eye:[0,2.36,2.7],look:[0,2.36,-1.6],fov:19.5,span:3.5},F=()=>M.every(O=>O.motion.settled());return{update:U,perches:uM(),settled:F,lens:G}}var sa=[-1,1],us=(n,e=.54,t=.33)=>new ft({color:n,metalness:e,roughness:t}),Zd=(n,e)=>new _n({color:new Ne(n).multiplyScalar(e)});function vM(n){let e=new Map;function t(o,a,c=0,l=0,f=0,u=0){u&&a.rotateZ(u),a.translate(c,l,f),e.has(o)||e.set(o,[]),e.get(o).push(a)}function i(){for(let[o,a]of e){let c=new Ye,l=a.reduce((p,_)=>p+_.attributes.position.count,0),f=a.reduce((p,_)=>p+(_.index?.count??_.attributes.position.count),0),u=l>65535?new Uint32Array(f):new Uint16Array(f),d=new Float32Array(l*3),h=new Float32Array(l*3),g=new Float32Array(l*2),v=0,m=0;for(let p of a){d.set(p.attributes.position.array,3*v),h.set(p.attributes.normal.array,3*v),g.set(p.attributes.uv.array,2*v);let _=p.index?.count??p.attributes.position.count;for(let y=0;y<_;y++)u[m++]=v+(p.index?p.index.array[y]:y);v+=p.attributes.position.count,p.dispose()}c.setIndex(new et(u,1)),c.setAttribute("position",new et(d,3)),c.setAttribute("normal",new et(h,3)),c.setAttribute("uv",new et(g,2)),n.add(new Ve(c,o))}e.clear()}function r(o,a,c,l,...f){t(o,new dt(a,c,l),...f)}function s(o,a,c,l,f){t(o,new bn(a,{depth:l,bevelEnabled:f>0,bevelSize:f,bevelThickness:f,bevelSegments:1,curveSegments:5}),0,0,c-l)}return{add:t,box:r,relief:s,finish:i}}function xM(){let e=new Uint8Array(65536),t=673;function i(){return t=1664525*t+1013904223>>>0,t/4294967296-.5}for(let o=0;o<128;o++){let a=41*i();for(let c=0;c<128;c++){let l=(o*128+c)*4;e[l]=127+48*i()+a,e[l+1]=182+a+37*i()+21*Math.sin((c+3*o)*Math.PI/32),e[l+3]=255}}let r=new qt(e,128,128);r.magFilter=St,r.minFilter=Ft,r.wrapS=r.wrapT=kt,r.generateMipmaps=!0,r.needsUpdate=!0;let s=us(3424597,.48,.5);return s.bumpMap=s.roughnessMap=r,s.bumpScale=.018,s}function xu(n,e){let t=new bt;function i([r,s,o,a,c,l],f){let u=f?1:-1;f?t.lineTo(u*r,-3.06):t.moveTo(u*r,-3.06),t.lineTo(u*s,-.28),t.quadraticCurveTo(u*o,.59,u*a,1.05),t.lineTo(u*c,l-.16),t.quadraticCurveTo(u*(c-.28),l,u*(c-.65),l),t.lineTo(-u*(c-.65),l),t.quadraticCurveTo(-u*(c-.28),l,-u*c,l-.16),t.lineTo(-u*a,1.05),t.quadraticCurveTo(-u*o,.59,-u*s,-.28),t.lineTo(-u*r,-3.06)}return i(n,!1),i(e,!0),t.closePath(),t}function yM(n){let e=new bt,t=r=>Array.from({length:16},(s,o)=>{let a=(o+1)*Math.PI/8,c=o%2?r*.76537:r;return new Ee(Math.cos(a)*c,Math.sin(a)*c)});e.setFromPoints(t(n)),e.closePath();let i=new Bn(t(n*.84).reverse());return i.closePath(),e.holes.push(i),e}function l1(n){let e=new vt;e.name="Simurgh \u2022 inbound berth",n.add(e);let{add:t,box:i,relief:r,finish:s}=vM(e),o=us(330774,.28,.64),a=us(1516340),c=us(2372426,.49,.39),l=xM(),f=us(730712,.42,.25),u=us(14722140,.68,.25),d=us(9589549,.61),h=us(15128506,.28),g=Zd(16756048,4.7),v=Zd(16750142,1.55),m=Zd(7333631,1.65),p=A=>new bt(A.map(([E,C])=>new Ee(E,C))),_=A=>[8+A,8+A,8+A,7.28+A,2.4+A*.32,4+A],y=A=>[10.94+A,10.16+A,9.93+A,9.45+A,6.6+A,5.11+A],x=(A,E,C,I,L,D,k)=>r(A,xu(E(C),E(I)),L,D,k),b=new vt;b.name="Simurgh \u2022 exterior twin receivers",b.scale.set(15.8,12.9,15.8),b.position.set(0,-19.35,3.28),e.add(b),vu(b,{exterior:!0}),r(a,xu(_(.75),y(.2)),-.85,21.3,.07),r(l,xu(_(.21),y(.04)),.05,.98,.055),r(a,xu(_(.37),y(-.28)),.13,.12,.034),x(d,y,-.17,-.052,.147,.095,.017),x(u,_,.2,.32,.157,.2,.019),x(o,_,.01,.18,.11,1.05,.01),x(v,_,.055,.094,.133,.055,.007);for(let A=0;A<5;A++){let E=-1.46-3.34*A;x(c,_,.03,.85,E,.48,.044),x(d,_,.01,.27,E+.056,.5,.018),x(g,_,.068,.151,E+.082,.19,.01),x(u,_,.6,.66,E+.049,.08,.009);for(let C of sa)i(a,.98,.52,.89,C*8.31,-2.74,E-.28),i(l,.67,.18,.91,C*8.23,-2.42,E-.28),i(g,.28,.064,.08,C*8.23,-2.7,E+.19)}for(let A of[.21,-4.62,-11.3]){i(f,4.13,.85,.21,0,4.49,A);for(let E of[4.076,4.897])i(u,4.2,.053,.09,0,E,A+.12);for(let E=-2;E<=2;E++){let C=E===0?.67:.46,I=new bn(yM(C),{depth:.068,bevelThickness:.012,bevelSize:.012,bevelSegments:1});t(u,I,E*.799,4.49,A+.13),i(E?l:v,.185,.185,.056,E*.799,4.49,A+.12,Math.PI/4)}}i(o,31,1.65,26.8,0,-3.98,-11.9),i(c,24.7,.51,27.8,0,-3.34,-11.7),i(u,24.76,.074,.12,0,-3.32,2.24),i(c,22.8,1.38,15.25,0,5.64,-14.7);for(let A of sa){let E=(I,L,D,k,U)=>r(I,p(L.map(([G,F])=>[A*G,F])),D,k,U),C=(I,L,D,k,U,G,F,O=0)=>i(I,L,D,k,U*A,G,F,O*A);E(a,[[8.95,-3.75],[19,-3.75],[18.7,-.27],[16.84,2.61],[7.8,2.61]],-.97,21,.095),E(c,[[6.9,2.4],[15,2.4],[13.38,5.88],[6.16,6.16]],-3.2,17,.083),E(o,[[15,-3.76],[33.1,-3.01],[36,-1.51],[33,.07],[21,1.52],[15.2,1.52]],-4,17.8,.12),E(c,[[16.9,-.82],[37.65,-1.68],[37.65,-1.06],[17,.81]],-3.78,17.11,.105),E(a,[[17.15,.48],[32,-.75],[30,.28],[17.15,1.59]],-5.35,13.6,.06),C(c,9.7,.53,23.1,14.05,-3.18,-10.67),C(u,9.85,.072,.11,14.05,-3.04,.95),C(d,20.2,.089,.17,27.01,-1.25,-3.58,-.043),C(l,7.9,.43,.49,12.81,2.33,-.79),C(o,6.7,.61,.23,13.25,1.31,-.86),C(u,6.73,.042,.09,13.25,1.04,-.72);for(let I=0;I<18;I++){let L=10.35+.34*I;C(I%4===0?v:g,.262,.173,.09,L,1.31,-.73),I%3===0&&C(l,.113,3.82,.22,L,-1.07,-.83),I%5!==0&&C(I%3?v:g,.166,.2,.08,L+.17,-2.45,-.76)}for(let I=0;I<40;I++){let L=18.4+.46*I,D=.41-.093*(L-18.4);I%9!==0&&C(I%5?v:g,.35,.108,.09,L,D,-3.62,-.093)}for(let I=0;I<8;I++){C(l,.37,2.36-.155*I,.54,19.25+I*2.11,-2.02,-4,-.21),C(a,.24,3.15,.36,7.43+I*.84,4.04,-3.04,.22);for(let L=0;L<2;L++)C((I+L)%3?g:v,.246,.168,.13,7.73+I*.84-L*.16,3.15+L*.78,-2.96)}E(l,[[8.69,-3],[11.69,-3],[11.37,-2.3],[8.87,-2.3]],.61,2,.044),C(d,2.45,.08,.31,10.11,-2.33,.57);for(let I of[9.62,10.15,10.68])C(g,.197,.126,.048,I,-2.66,.68);for(let I=0;I<5;I++){let L=9.99-.226*I,D=-1.95+.617*I;t(u,new Dt(.078,.084,.09,8).rotateX(Math.PI/2),A*L,D,.191),C(o,.088,.019,.027,L,D,.245,.57)}}i(o,19.6,8,.41,0,.5,-16.205);for(let A=-15;A<=15;A++){let E=.53*A;i(a,.45,7.1,.091,E,.52,-15.91),A%4===0&&i(d,.043,7.1,.057,E,.52,-15.83)}for(let[A,E,C,I]of[[o,3.21,.14,-2.93],[u,3.12,.058,-2.838],[c,3.03,.21,-2.72],[v,2.95,.038,-2.61],[f,2.89,.1,-2.55],[m,2.06,.03,-2.492],[a,1.97,.07,-2.45]])t(A,new Dt(E,E,C,64),0,I,-12.4);for(let A of sa){i(l,.255,.81,.6,A*.92,-2.11,-12.39,A*.21);for(let E=0;E<2;E++){let C=-1.025-E*.32,I=A*(2.83-E*.17),L=new bt;L.moveTo(0,-1.98),L.bezierCurveTo(.24*A,C+.26,1.87*A,C-.98,I,C),L.bezierCurveTo(2.07*A,C-.99,.45*A,-1.47,0,-1.98),L.closePath(),r(u,L,-11.96-E*.26,.94,.051),r(h,L,-11.9-E*.26,.075,.015)}i(m,.69,.046,.12,A*.97,-1.805,-11.96)}t(f,new Mn(1,24,12).scale(.53,.36,.83),0,-1.38,-12.24),r(u,p([[0,-2.1],[-.45,-1.28],[0,-1.47],[.45,-1.28]]),-11.39,.84,.036),r(f,p([[0,-2],[-.32,-1.39],[0,-1.51],[.32,-1.39]]),-11.325,.09,.024),i(o,16,.56,54,0,-3.36,11);for(let A=0;A<27;A++){let E=-15+A*2;for(let C=0;C<8;C++)i(l,1.983,.085,1.981,C*2-7,-3.0425,E);for(let C of sa){let I=C*7.69;i(a,.61,.181,1.983,I,-2.936,E),i(u,.09,.033,1.974,C*7.45,-2.842,E),i(v,.113,.071,.344,I,-2.829,E),E<0&&(i(c,.85,.47,1.99,I,-2.71,E),i(g,.132,.084,.436,C*7.259,-2.68,E))}}for(let A of sa){for(let E of[4.08,4.79,6.86])i(d,.046,.02,38,A*E,-2.992,19);i(o,.62,.022,38,A*4.435,-2.991,19),i(u,.129,.045,9.45,A*.56,-2.993,-4.725),i(v,.052,.021,9.45,A*.56,-2.963,-4.725);for(let E=0;E<6;E++)i(c,.57,.26,6.31,A*6.64,-3.58,3.16+6.33*E),i(l,15.9,.17,.21,0,-3.46,2.95+6.32*E+A*.54)}let M=24,T=new Cr(new dt(.424,.074,.781),g,M*2);T.name="Paired approach lights";let R=new Oe;for(let A=0;A<M;A++){let E=(A+.5)*38/M;for(let C of sa){let I=C*4.435;i(d,.546,.052,.912,I,-2.963,E),T.setMatrixAt(A*2+(C>0?1:0),R.makeTranslation(I,-2.929,E))}}s(),e.add(T);let S=new Ne;function w(A){for(let E=0;E<M;E++){let C=(E/M+A*.56)%1,I=.76+1.65*Math.exp(-260*(C-.5)**2);S.setScalar(I),T.setColorAt(E*2,S),T.setColorAt(E*2+1,S)}T.instanceColor.needsUpdate=!0}return w(0),T.instanceColor.setUsage(Xs),{update:w}}var yu=class extends Zi{constructor(){super();let e=new dt;e.deleteAttribute("uv");let t=new ft({side:wn}),i=new ft,r=new or(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let s=new Ve(e,t);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);let o=new Cr(e,i,6),a=new an;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let c=new Ve(e,oa(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);let l=new Ve(e,oa(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);let f=new Ve(e,oa(17));f.position.set(14.904,12.198,-1.832),f.scale.set(.15,4.265,6.331),this.add(f);let u=new Ve(e,oa(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new Ve(e,oa(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let h=new Ve(e,oa(100));h.position.set(0,20,0),h.scale.set(1,.1,1),this.add(h)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function oa(n){return new mc({color:0,emissive:16777215,emissiveIntensity:n})}var aa=class n extends Ve{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new Kt;let i=this,r=t.color!==void 0?new Ne(t.color):new Ne(8355711),s=t.textureWidth||512,o=t.textureHeight||512,a=t.clipBias||0,c=t.shader||n.ReflectorShader,l=t.multisample!==void 0?t.multisample:4,f=new Ii,u=new V,d=new V,h=new V,g=new Oe,v=new V(0,0,-1),m=new nt,p=new V,_=new V,y=new nt,x=new Oe,b=this.camera,M=new on(s,o,{samples:l,type:cr}),T=new xt({name:c.name!==void 0?c.name:"unspecified",uniforms:Qh.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});T.uniforms.tDiffuse.value=M.texture,T.uniforms.color.value=r,T.uniforms.textureMatrix.value=x,this.material=T,this.onBeforeRender=function(R,S,w){if(d.setFromMatrixPosition(i.matrixWorld),h.setFromMatrixPosition(w.matrixWorld),g.extractRotation(i.matrixWorld),u.set(0,0,1),u.applyMatrix4(g),p.subVectors(d,h),p.dot(u)>0===!0&&this.forceUpdate===!1)return;p.reflect(u).negate(),p.add(d),g.extractRotation(w.matrixWorld),v.set(0,0,-1),v.applyMatrix4(g),v.add(h),_.subVectors(d,v),_.reflect(u).negate(),_.add(d),b.position.copy(p),b.up.set(0,1,0),b.up.applyMatrix4(g),b.up.reflect(u),b.lookAt(_),b.far=w.far,b.updateMatrixWorld(),b.projectionMatrix.copy(w.projectionMatrix),x.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),x.multiply(b.projectionMatrix),x.multiply(b.matrixWorldInverse),x.multiply(i.matrixWorld),f.setFromNormalAndCoplanarPoint(u,d),f.applyMatrix4(b.matrixWorldInverse),m.set(f.normal.x,f.normal.y,f.normal.z,f.constant);let E=b.projectionMatrix;y.x=(Math.sign(m.x)+E.elements[8])/E.elements[0],y.y=(Math.sign(m.y)+E.elements[9])/E.elements[5],y.z=-1,y.w=(1+E.elements[10])/E.elements[14],m.multiplyScalar(2/m.dot(y)),E.elements[2]=m.x,E.elements[6]=m.y,E.elements[10]=m.z+1-a,E.elements[14]=m.w,i.visible=!1;let C=R.getRenderTarget(),I=R.xr.enabled,L=R.shadowMap.autoUpdate;R.xr.enabled=!1,R.shadowMap.autoUpdate=!1,R.setRenderTarget(M),R.state.buffers.depth.setMask(!0),R.autoClear===!1&&R.clear(),R.render(S,b),R.xr.enabled=I,R.shadowMap.autoUpdate=L,R.setRenderTarget(C);let D=w.viewport;D!==void 0&&R.state.viewport(D),i.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return M},this.dispose=function(){M.dispose(),i.material.dispose()}}};aa.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};function _M(n){let e=new aa(new Mt(16,22),{textureWidth:512,textureHeight:288,multisample:0,clipBias:.0025,shader:{...aa.ReflectorShader,fragmentShader:`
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
        }`}});return e.rotation.x=-Math.PI/2,e.position.set(0,5e-4,3),e.material.depthWrite=!1,e.material.transparent=!0,e.material.blending=Gs,e.renderOrder=-10,n.add(e),e}var h1=`
  varying vec2 st;
  void main() {
    st = uv;
    gl_Position = vec4(position.xy, 0., 1.);
  }
`;function u1(n,e){if(!n.extensions.has("EXT_color_buffer_float"))return null;let t=_M(e),i=(m=!1)=>new on(1,1,{type:cr,depthBuffer:m,samples:m?2:0}),r=i(!0),s=i(),o=i(),a=new Hs(-1,1,1,-1,0,1),c=new Ee,l=new xt({vertexShader:h1,depthTest:!1,depthWrite:!1,uniforms:{src:{value:null},stepSize:{value:new Ee},extract:{value:!1}},fragmentShader:`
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
      }`}),f=new xt({vertexShader:h1,depthTest:!1,depthWrite:!1,uniforms:{source:{value:r.texture},haze:{value:s.texture}},fragmentShader:`
      varying vec2 st;
      uniform sampler2D source, haze;
      void main() {
        vec2 d = st - .5;
        float aperture = 1. - .56 * dot(d, d);
        vec3 lit = texture2D(source, st).rgb + .35 * texture2D(haze, st).rgb;
        gl_FragColor = vec4(lit * aperture, 1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`}),u=new Ve(new Mt(2,2),l);u.frustumCulled=!1;function d(){n.getDrawingBufferSize(c),r.setSize(c.x,c.y);let m=Math.max(1,Math.ceil(c.x/4)),p=Math.max(1,Math.ceil(c.y/4));s.setSize(m,p),o.setSize(m,p),t.getRenderTarget().setSize(Math.min(m*2,860),Math.min(p*2,640))}function h(m,p,_,y,x){l.uniforms.src.value=m.texture,l.uniforms.stepSize.value.set(_/p.width,y/p.height),l.uniforms.extract.value=x,n.setRenderTarget(p),n.render(u,a)}function g(m,p){if(t.visible=!p,p)return n.render(e,m);n.setRenderTarget(r),n.render(e,m),u.material=l,h(r,s,.35,.35,!0),h(s,o,1.1,0,!1),h(o,s,0,1.1,!1),u.material=f,n.setRenderTarget(null),n.render(u,a)}function v(){t.removeFromParent(),t.dispose();for(let m of[t.geometry,r,s,o,u.geometry,l,f])m.dispose()}return d(),{draw:g,resize:d,dispose:v}}var Nc=new V;function Ni(n,e,t,i,r,s){let o=2*Math.PI*r/4,a=Math.max(s-2*r,0),c=Math.PI/4;Nc.copy(e),Nc[i]=0,Nc.normalize();let l=.5*o/(o+a),f=1-Nc.angleTo(n)/c;return Math.sign(Nc[t])===1?f*l:a/(o+a)+l+l*(1-f)}var ca=class n extends dt{constructor(e=1,t=1,i=1,r=2,s=.1){let o=r*2+1;if(s=Math.min(e/2,t/2,i/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:r,radius:s},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new V,l=new V,f=new V(e,t,i).divideScalar(2).subScalar(s),u=this.attributes.position.array,d=this.attributes.normal.array,h=this.attributes.uv.array,g=u.length/6,v=new V,m=.5/o;for(let p=0,_=0;p<u.length;p+=3,_+=2)switch(c.fromArray(u,p),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),u[p+0]=f.x*Math.sign(c.x)+l.x*s,u[p+1]=f.y*Math.sign(c.y)+l.y*s,u[p+2]=f.z*Math.sign(c.z)+l.z*s,d[p+0]=l.x,d[p+1]=l.y,d[p+2]=l.z,Math.floor(p/g)){case 0:v.set(1,0,0),h[_+0]=Ni(v,l,"z","y",s,i),h[_+1]=1-Ni(v,l,"y","z",s,t);break;case 1:v.set(-1,0,0),h[_+0]=1-Ni(v,l,"z","y",s,i),h[_+1]=1-Ni(v,l,"y","z",s,t);break;case 2:v.set(0,1,0),h[_+0]=1-Ni(v,l,"x","z",s,e),h[_+1]=Ni(v,l,"z","x",s,i);break;case 3:v.set(0,-1,0),h[_+0]=1-Ni(v,l,"x","z",s,e),h[_+1]=1-Ni(v,l,"z","x",s,i);break;case 4:v.set(0,0,1),h[_+0]=1-Ni(v,l,"x","y",s,e),h[_+1]=1-Ni(v,l,"y","x",s,t);break;case 5:v.set(0,0,-1),h[_+0]=Ni(v,l,"x","y",s,e),h[_+1]=1-Ni(v,l,"y","x",s,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}};var kr=2*Math.PI,{sin:Tn,cos:Bi}=Math,{smoothstep:Zn,lerp:ps}=ht,Kd=5985624,g1=4275524,v1=15127476,f1=1191004,Jd=15772492,bM=16766874;function MM(){let e=new Uint8Array(65536),t=1949;function i(){return t=Math.imul(1664525,t)+1013904223>>>0,t/4294967296}let r=Array.from({length:256},()=>[i(),i()]),s=Array.from({length:64},i);for(let a=0;a<128;a++)for(let c=0;c<128;c++){let l=c/8,f=a/8,u=9,d=9;for(let T=Math.floor(l)-1;T<=Math.floor(l)+1;T++)for(let R=Math.floor(f)-1;R<=Math.floor(f)+1;R++){let[S,w]=r[(T&15)+(R&15)*16],A=(l-T-S)**2+(f-R-w)**2;A<u?(d=u,u=A):A<d&&(d=A)}let h=.12+.72*Zn(d-u,0,.26)+.16*i(),g=.5+.24*Bi(kr*(c+a)/8)+.18*Tn(kr*(c-a)/4)+.08*i(),v=c/16,m=a/16,p=Math.floor(v),_=Math.floor(m),y=Zn(v-p,0,1),x=Zn(m-_,0,1),b=(T,R)=>s[(T&7)+(R&7)*8],M=ps(ps(b(p,_),b(p+1,_),y),ps(b(p,_+1),b(p+1,_+1),y),x);e.set([h*255,g*255,M*255,255],(a*128+c)*4)}let o=new qt(e,128,128);return o.wrapS=o.wrapT=kt,o.generateMipmaps=!0,o.minFilter=Ft,o.magFilter=St,o.anisotropy=4,o.needsUpdate=!0,o}function wM(n){n.uniforms.grain={value:this.grain},n.uniforms.ember=this.ember,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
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
      totalEmissiveRadiance += vec3(.01, .02, .045) * (sheen * rim * rim);`)}function EM(){let n=new ft({vertexColors:!0});return n.grain=MM(),n.ember={value:new nt(0,0,-1,0)},n.onBeforeCompile=wM,n}function d1(n,e){let t=n.attributes.position.count;return n.setAttribute("stuff",new et(new Float32Array(t).fill(e),1)),n}function no(n,e,t){let i=[],r=[],s=[],o=[],a=new Ne,c=f=>i[3*f]!==i[3*f+3]||i[3*f+1]!==i[3*f+4]||i[3*f+2]!==i[3*f+5];for(let f=0;f<=e;f++)for(let u=0;u<=n;u++){let[d,h,g,v,m]=t(u/n,f/e,f);if(i.push(d.x,d.y,d.z),a.setHex(h).multiplyScalar(g),r.push(a.r,a.g,a.b),s.push(v,m),u&&f){let p=f*(n+1)+u,_=p-n-2;c(_)&&o.push(_,_+1,p),c(p-1)&&o.push(_,p,p-1)}}let l=new Ye;return l.setIndex(o),l.setAttribute("position",new Le(i,3)),l.setAttribute("color",new Le(r,3)),l.setAttribute("uv",new Le(s,2)),l.computeVertexNormals(),l}function jd(n,e,t,i=32){let r=Array.from({length:i+1},(l,f)=>n(f/i)),s=new oi(r),o=new Ki(s,i,e,6),a=new Float32Array(o.attributes.position.count*3),c=new Ne(t);for(let l=0;l<a.length;l+=3)c.toArray(a,l);return o.setAttribute("color",new et(a,3)),o}function p1(n,e,t=0){let i=Zn(e,1,66),r=Zn(e,73,104),s=Tn(n)*(35+12*i-6*r+t),o=Bi(n),c=Math.max(0,o)*Zn(e,38,86)*(1.2*Bi((s+10)*.28)-s*.055),l=o*(26-4*i-8*r+t)+c;return new V(s,l,-e)}function SM(n,e,t){n.push(no(48,29,(o,a,c)=>{if(c===29)return[new V(0,0,-97),Kd,.53,o*8,3.6];let f=-9+c/28*111,u=kr*(o-.5),d=p1(u,f);return d.z+=Zn(f,78,102)*(4+10*(d.x/44)**2+d.x*.08),[d,Kd,.96-.37*Zn(f,79,102),o*12,f/20]}));function i(o,a){let c=ps(-1.19+.27*a,1.08-.14*a,o),l=ps(-1,75+12*Tn(Math.PI*o),a),f=Tn(o*Math.PI)*Tn(a*Math.PI);return p1(c,l,1.25+2.35*f)}function r(o,a){let c=.23+.1*(1-Zn(a,.1,.85));return i(ps(c,.99,o),ps(.17+.18*(1-o)**3,1,a))}e.push(no(28,20,(o,a)=>[i(o,a),v1,.84+.16*a,o*5,a*5])),n.push(no(22,18,(o,a)=>{let c=r(o,a);return c.y+=1.1+Tn(o*Math.PI)*Tn(a*Math.PI),[c,g1,.96,o*3.4,a*3.7]}));let s=[o=>i(0,o),o=>r(0,o),o=>r(o,0),o=>i(1,o),o=>i(o,1)];for(let o of s)t.push(jd(o,1.35,Jd));for(let o=0;o<18;o++)t.push(jd(a=>i(.047,(o+.64*a)/18),.46,bM,3))}function TM(n,e,t){function i(o,a,c){o.push(no(40,c.length-1,(l,f,u)=>{let[d,h,g=1]=c[u],v=kr*(l-.5);return[new V(h*Tn(v),.83*h*Bi(v),d),a,g,10*l,d/26]}))}i(n,v1,[[24,42,.6],[18,45],[15,45],[12,43,.62],[11,41,.35],[9,43,.71],[6,44],[3,44],[0,42],[-3,35,.42],[-3,30,.4]]),i(e,f1,[[59,43],[56,49],[52,50],[21,47],[18,45],[18,40]]);for(let[o,a]of[[21,47],[53,50]])i(t,Jd,[[o+2,a-2],[o+1.6,a+1],[o,a+2],[o-1.6,a+1],[o-2,a-2]]);let r=no(16,1,(o,a)=>{let c=Math.round(16*o),l=a*(c%2?4.8:13.1),f=l*Bi(o*kr),u=37+l*Tn(o*kr),d=47+(u-21)*3/31,h=Math.sqrt(d*d-f*f)*.83+(a?1:5);return[new V(f,h,u),c%2?12349740:16766340,1,o,a]}).toNonIndexed();r.computeVertexNormals(),r.setIndex(Array.from({length:r.attributes.position.count},(o,a)=>a)),t.push(r);function s(o,a){let c=Bi(a*.185+1.5*Tn(o*2+a*.018)),l=45+(a-52)*.14+2*Tn(3*o+a*.06)+4.5*c;return new V(l*Tn(o),l*.83*Bi(o),a)}e.push(no(40,56,(o,a)=>{let c=270-222*a,l=kr*(o-.5);return[s(l,c),f1,.8+.18*Tn(c*.185+l),o*12,c/28]})),t.push(jd(o=>s(-.36,56+210*o),1.32,Jd,72))}function AM(n,e){let t=n===4,[i,r,s,o,a,c]=[[-32,5,-80,11.8,96,-.064],[-10,6,-84,12,101,-.006],[12,4,-80,11.4,95,.038],[32,1,-73,10.1,79,.068],[-24,-5,-17,14,104,-.43]][n],l=new V(i,r,s),f=40,u=n===0?e:0,d=t?.72:1+.077*n,h=n&&!t?e:0;return no(16,f,(g,v,m)=>{let p=kr*(g-.5),_=Zn(v,.34,.56),y=Zn(v,.65,.81),x=(.34+.84*_+.51*y)*d+h*(.3+.78*_+.5*y),b=ps(x,-.055+.09*_+.19*y,u),M=t?c+(.67-e*.29)*_:c,T=Bi(b),R=Tn(b),S=Bi(M),w=Tn(M);if(g===0&&m){let Y=a/f;l.x+=w*T*Y,l.y-=R*Y,l.z-=S*T*Y}let A=Y=>Math.exp(-((v-Y)**2)*2200),E=A(.45)+A(.725),C=.05*Bi(44*Math.PI*v+1.4*Tn(p))*(A(.4)+A(.5)+A(.675)),I=Math.sqrt(Math.max(0,1-Math.max(0,(v-.875)/.125)**2)),L=t?.68*(1-Zn(v,0,.6)):.21*(1-Zn(v,0,.25)),D=Math.sqrt(1-Math.min(0,v/.16-1)**2),k=o*D*I*(1+L-.12*v-.08*E+C),U=Tn(p)*k,G=Bi(p)*k*1.12,F=new V(l.x+U*S+G*w*R,l.y+G*T,l.z+U*w-G*S*R),O=(.76+.24*Bi(p))*(1-.45*E+C);return[F,v>.725?g1:Kd,O,g*5,v*a/16]})}function RM(){let n=new vt;n.scale.setScalar(.001);let e=[],t=[],i=[],r=[];SM(e,t,r),TM(t,i,r);let s=EM(),o=[e,t,i,r].flatMap((d,h)=>d.map(g=>d1(g,h)));n.add(new Ve(On(o),s));let a=d=>On(Array.from({length:5},(h,g)=>AM(g,d))),c=d1(a(0),0),l=[a(1/3),a(2/3),a(1)];for(let d of["position","normal"])c.morphAttributes[d]=l.map(h=>h.attributes[d]);let f=new Ve(c,s);n.add(f);let u=l[2].attributes.position.array.slice(544*3,697*3);return{wrist:n,weights:f.morphTargetInfluences,pad:u,ember:s.ember.value}}var ms=.2,dr=.9,CM=.29,$d=.4,io=.54,la=n=>{let e=Math.min(1,Math.max(0,n));return e*e*(3-2*e)};function Qd(n){return!(n>ms)||n>=io?0:n<$d?la((n-ms)/(CM-ms)):1-la((n-$d)/(io-$d))}function ep(n){if(!(n>=0)||n>=dr)return 0;let e=1-la((n-io)/(dr-io));return(.2*la(n/.05)+.8*la((n-ms+.02)/.08))*e}function IM(n){return!(n>0)||n>=dr?1:n<ms?(1-n/ms)**2:n<=io?0:la((n-io)/(dr-io))**1.4}var x1=2.45,PM=.45,LM=new V(.29,-.36,-.12),[fs,_u,bu,Mu,ds,m1]=Array.from({length:6},()=>new V),DM=new Oe;function FM(n,e,t,i,r,s=x1){let o=n.length();if(!(o>PM&&o<s)||n.z>-.6*o||(ds.copy(e).negate(),ds.dot(n)<.4*o))return!1;let a=ht.clamp(.36+.12*o,.46,.64);r.scale=o/a,fs.copy(n).divideScalar(r.scale).sub(LM).normalize();let c=Math.acos(ht.clamp(fs.dot(ds),-1,1)),l=ht.clamp(c,.72,1.02)-i;bu.copy(fs).addScaledVector(ds,-fs.dot(ds)).normalize(),fs.copy(ds).multiplyScalar(Math.cos(l)).addScaledVector(bu,Math.sin(l)),_u.copy(e).addScaledVector(fs,-e.dot(fs)).normalize(),Mu.copy(fs).negate(),bu.crossVectors(_u,Mu),r.quaternion.setFromRotationMatrix(DM.makeBasis(bu,_u,Mu));let f=ds.dot(_u),u=ds.dot(Mu),d=-1/0;for(let h=0;h<t.length;h+=3){let g=t[h+1]*f+t[h+2]*u;g>d&&(d=g,m1.set(t[h],t[h+1],t[h+2]))}return r.position.copy(n).sub(m1.multiplyScalar(r.scale*.001).applyQuaternion(r.quaternion)),!0}function y1(n){let{wrist:e,weights:t,pad:i,ember:r}=RM(),s=e.clone();s.scale.x*=-1;let o=new vt;o.name="Pilot gloves",o.visible=!1,o.add(s,e),n.add(o);let a=0,c=0,l=0,f=0,u=null,d=1/0,h=new V,g=new V,v=new Lt,m={scale:1,position:new V,quaternion:new Lt},p=new Lt().setFromEuler(new Qt(-.5,.1,.5,"YXZ"));function _(T,R,S,w){let A=c*(1-w),E=A*(.5+.5*S),C=w*(1-w);T.position.set(R*(.295-.036*E-.095*w),-.435+.121*A+.052*E+.196*w+.07*C,-.316-.088*E-.131*w),T.rotation.set(.1+.075*E+.05*w,R*(.19+.08*E+.28*w),R*(.52-.32*w+.07*A*S),"YXZ"),T.scale.set(R*.001,.001,.001)}function y(T){let R=T*t.length;for(let S=0;S<t.length;S++)t[S]=Math.max(0,1-Math.abs(R-S-1))}function x(T,R,S){return v.copy(n.quaternion).invert(),h.copy(u.point).addScaledVector(u.normal,-u.travel*T).sub(n.position).applyQuaternion(v),g.copy(u.normal).applyQuaternion(v),FM(h,g,i,R,m,S)}function b(){let T=IM(d),R=Qd(d);if(!x(R,.07*R,x1+.5))return!1;let{scale:S,position:w,quaternion:A}=m;return e.scale.setScalar(.001*S),e.quaternion.copy(A).slerp(p,.62*T),e.position.copy(w).addScaledVector(g,.085*S*Math.sqrt(T)),e.position.x+=.2*S*T,e.position.y-=.3*S*T,e.position.z+=.1*S*T,y(1-Zn(T,.25,.95)*.6),r.set(h.x,h.y,h.z,9*ep(d)),!0}function M(){a=f=l=c=0,d=1/0,u=null,t.fill(0),o.visible=!1}return{reset:M,use(T){return T?.point?d<dr?!1:(u=T,x(0,0)?(d=l=f=0,!0):(u=null,!1)):(f=.25,!1)},update(T,R,S,w){if(!w){M();return}let A=ht.clamp(R,0,.1),E=ht.clamp(S/1.8,0,1);if(a=(a+A*(4+2.8*E))%kr,c=ht.damp(c,E,10,A),l=ht.damp(l,f>0?1:0,f>0?18:10,A),f=Math.max(0,f-A),u&&(d+=A,(d>=dr||!b())&&(u=null,d=1/0)),o.visible=!!u||c+l>.003,!o.visible)return;let C=Math.sin(a);_(s,-1,-C,0),s.visible=c>.003,!u&&(r.w=0,_(e,1,C,l),y(Zn(l,.05,.93)))}}}var tr=Math.PI*2,{sin:Or,cos:zr}=Math,kc=.21,w1=14,_1={deck:"Begin rehearsal",approved:"Inspect the pair",pair:"Inspect extra cargo",extra:"Open queue",queue:"Choose an action",comparison:"Compare results",gate:"Predict delivery",trace:"Inspect events",proof:"Check receipts",contain:"Choose response",outcome:"Review response",solved:"Handover complete"},UM=["EARLY","MIDDLE","LATE"],NM=["trace","proof","contain","outcome","solved"],b1="#8ff6f1",BM="#ffc778";function E1(n,e){return!n||n.slot==="Free"?"free":e===2||/released|observed/.test(n.label)?"spent":"held"}function kM(n,e,t,i){let r={main:"MAIN",gate:"GATE",archive:"ARCHIVE"}[n];if(n==="main"){let s=e.scene==="solved";return{title:r,tag:"REHEARSAL",lit:i||s,line:s||i?_1[e.scene]:"Dispatch paused",note:s?"B \xD71 in your inbox":""}}return!NM.includes(e.scene)||t.length<2?{title:r,tag:"NO RECORD OPEN",lit:i,line:i?_1[e.scene]:"Awaiting link",note:""}:{title:r,tag:"SAVED RECORD",lit:!0,note:UM[e.row]+" TRIAL",lanes:t.map((s,o)=>({label:(o?"RIGHT":"LEFT")+"  #"+s.seq,value:n==="archive"?s.receipt==="A"||s.receipt==="B"?s.receipt+" \xD71":s.receipt.toUpperCase():s.slot==="Free"?"FREE":s.slot+" "+E1(s,e.row).toUpperCase()}))}}function OM(){let t=new Uint8Array(262144),i=4889;function r(){return i=Math.imul(1664525,i)+1013904223>>>0,i/4294967296}let s=[];function o(...v){let m=s.at(-1)??[0,0];for(let p=1;p<=14;p++){let _=p/14,y=1-_;s.push([0,1].map(x=>y**3*m[x]+3*y*y*_*v[x]+3*y*_*_*v[x+2]+_**3*v[x+4]))}}s.push([0,0]),o(13,60,48,59,57,71),s.push([71,71],[71,85]),o(82,118,116,118,128,128);function a(v,m,[p,_],[y,x]){let b=y-p,M=x-_,T=Math.min(1,Math.max(0,((v-p)*b+(m-_)*M)/(b*b+M*M)));return Math.hypot(v-p-T*b,m-_-T*M)}let c=(v,m)=>Math.min(Math.hypot((v-9.5)/1.9,m)*1.25-5,Math.hypot(v,(m-9.5)/1.9)*1.25-5,Math.hypot(v,m)-3),l=new Float32Array(129**2);for(let v=0;v<=128;v++)for(let m=0;m<=128;m++){let p=1/0;for(let _=1;_<s.length;_++)p=Math.min(p,a(m,v,s[_-1],s[_]));l[v*129+m]=Math.min(p-1.75,c(m,v),c(128-m,128-v))}let f=11,u=Array.from({length:f*f},()=>[r(),r()]),d=[8,32,128].map(v=>({n:v,value:Float32Array.from({length:v*v},r)}));function h(v,m,{n:p,value:_}){let y=v*p/256,x=m*p/256,b=Math.floor(y),M=Math.floor(x),T=y-b,R=x-M,S=(w,A)=>_[w%p+A%p*p];return(S(b,M)*(1-T)+S(b+1,M)*T)*(1-R)+(S(b,M+1)*(1-T)+S(b+1,M+1)*T)*R}for(let v=0;v<256;v++){let m=r();for(let p=0;p<256;p++){let _=Math.min(p,256-p),y=Math.min(v,256-v),x=p*f/256,b=v*f/256,M=1/0,T=1/0;for(let S=Math.floor(b)-1;S<=Math.floor(b)+1;S++)for(let w=Math.floor(x)-1;w<=Math.floor(x)+1;w++){let[A,E]=u[(w+f)%f+(S+f)%f*f],C=Math.hypot(w+A-x,S+E-b);C<M?(T=M,M=C):C<T&&(T=C)}let R=4*(v*256+p);t[R]=255*Math.min(1,Math.max(0,(l[y*129+_]+4)/28)),t[R+1]=255*Math.min(1,(T-M)*1.6),t[R+2]=255*(.5*h(p,v,d[0])+.32*h(p,v,d[1])+.18*h(p,v,d[2])),t[R+3]=255*(.72*m+.28*r())}}let g=new qt(t,256,256);return g.wrapS=g.wrapT=kt,g.magFilter=St,g.minFilter=Ft,g.generateMipmaps=!0,g.anisotropy=8,g.needsUpdate=!0,g}function zM(n){Object.assign(n.uniforms,this.ware),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
      attribute vec4 ware;
      uniform vec3 shift[${w1}];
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
      float fromWire(vec4 tile) { return (tile.r * 28. - 4.) * ${(kc/256).toFixed(6)}; }
      float swell(vec2 at, float kind) {
        vec4 tile = texture2D(relief, at * ${(1/kc).toFixed(4)});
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
      vec4 tile = texture2D(relief, vTile * ${(1/kc).toFixed(4)});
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
      #include <lights_fragment_end>`)}var HM;function np(){let n=HM??(HM=OM()),e=new ft({vertexColors:!0});return e.relief=n,e.ware={relief:{value:n},lamp:{value:new V},spill:{value:new nt},halo:{value:1},gaze:{value:new nt(0,0,.3,1)},shift:{value:Array.from({length:w1},()=>new V)}},e.onBeforeCompile=zM,e}var Ct=(n,e,t=0,i=0,r=1)=>({tint:new Ne(n).multiplyScalar(r),roughness:e,metalness:t,kind:i});function ip(n,{tint:e,roughness:t,metalness:i,kind:r},s=0,o=null){let{position:a,normal:c}=n.attributes,l=a.count,f=new Float32Array(l*3),u=new Float32Array(l*4);if(!n.userData.mapped){let d=new Float32Array(l*2);for(let h=0;h<l;h++){let g=Math.abs(c.getX(h)),v=Math.abs(c.getY(h)),m=Math.abs(c.getZ(h));d[2*h]=g>v&&g>m?a.getZ(h):a.getX(h),d[2*h+1]=v>=g&&v>m?a.getZ(h):a.getY(h)}n.setAttribute("uv",new et(d,2))}for(let d=0;d<l;d++)e.toArray(f,3*d),u.set([t,i,r,s+.5*(o?o(a.getZ(d)):1)],4*d);return n.setAttribute("color",new et(f,3)),n.setAttribute("ware",new et(u,4)),n.index||n.setIndex(Array.from({length:l},(d,h)=>h)),n.morphAttributes={},n}function ki(n,e=36,t=0){let i=new Ir(n.map(([f,u])=>new Ee(f,u)),e),{uv:r}=i.attributes,s=tr*Math.max(...n.map(([f])=>f)),o=0,a=n.map(([f,u],d)=>d?o+=Math.hypot(f-n[d-1][0],u-n[d-1][1]):0),c=t?t*kc/s:1,l=t?kc/4-o*c/2:0;for(let f=0;f<r.count;f++)r.setXY(f,r.getX(f)*s*c,l+a[f%n.length]*c);return i.userData.mapped=!0,i.rotateX(Math.PI/2)}var Bc=(n,e,t,i,r,s)=>Array.from({length:s+1},(o,a)=>{let c=i+(r-i)*a/s;return[n+t*zr(c),e+t*Or(c)]});function ua(n,e){let t=n.getPoints(e),i=t.filter((r,s)=>r.distanceTo(t[(s+1)%t.length])>1e-5);return Li.area(i)<0&&i.reverse(),i.map((r,s)=>{let o=i[(s||i.length)-1],a=i[(s+1)%i.length],c=r.clone().sub(o).normalize(),l=a.clone().sub(r).normalize(),f=c.y+l.y,u=-c.x-l.x,d=2/(f*f+u*u);return{x:r.x,y:r.y,nx:f*d,ny:u*d}})}function wu(n,e,t){let i=new bt,r=n/2,s=e/2;return i.moveTo(t-r,-s).lineTo(r-t,-s).quadraticCurveTo(r,-s,r,t-s).lineTo(r,s-t).quadraticCurveTo(r,s,r-t,s).lineTo(t-r,s).quadraticCurveTo(-r,s,-r,s-t).lineTo(-r,t-s).quadraticCurveTo(-r,-s,t-r,-s),ua(i,4)}var ro=(n,e)=>n.map(t=>new Ee(t.x+t.nx*e,t.y+t.ny*e));function $n(n,e,t){let i=[],r=[],s=[],o=n.length,a=e[0][0];e.forEach(([l,f],u)=>{u&&(a+=Math.hypot(l-e[u-1][0],f-e[u-1][1])),n.forEach((d,h)=>{let g=[d.x+d.nx*l,d.y+d.ny*l,f];if(t?.(g,u),i.push(...g),r.push(d.x+d.nx*a,d.y+d.ny*a),!u)return;let v=u*o+h,m=u*o+(h+1)%o;s.push(v-o,v,m-o,v,m,m-o)})});let c=new Ye;return c.setAttribute("position",new Le(i,3)),c.setAttribute("uv",new Le(r,2)),c.setIndex(s),c.computeVertexNormals(),c.userData.mapped=!0,c}function tp(n,e,t,i){let r=n/2,s=e/2,o=[[i-r,-s],[r-i,-s],[r,i-s],[r,s-i],[r-i,s],[i-r,s],[-r,s-i],[-r,i-s]],a=ua(new bt(o.map(([u,d])=>new Ee(u,d))),1),c=ha(ro(a,-i),t/2),l=$n(a,[[-i,t/2],[-i*.25,t/2-i*.25],[0,t/2-i],[0,-t/2]]),f=On([c,l]);return f.userData.mapped=!0,f}function ha(n,e=0,t=[]){let i=new bt(n);i.holes=t.map(s=>new Bn(s));let r=new Pr(i,1).translate(0,0,e);return r.userData.mapped=!0,r}var VM=(n,e,t,i=40)=>Array.from({length:i},(r,s)=>new Ee(n+t*zr(s/i*tr),e+t*Or(s/i*tr)));function M1(n,e,t=!0){let i=new bt,r=e,s=o=>o.map(([a,c])=>new Ee(a*r,c*r));if(n==="A")i.setFromPoints(s([[-.42,-.5],[-.24,-.5],[-.17,-.27],[.17,-.27],[.24,-.5],[.42,-.5],[.11,.5],[-.11,.5]])),i.holes.push(new Bn(s([[-.125,-.12],[0,.3],[.125,-.12]])));else{i.moveTo(-.34*r,-.5*r).lineTo(.06*r,-.5*r).bezierCurveTo(.44*r,-.5*r,.44*r,-.02*r,.15*r,.02*r).bezierCurveTo(.38*r,.08*r,.36*r,.5*r,.04*r,.5*r).lineTo(-.34*r,.5*r).closePath();for(let[o,a]of[[-.35,-.07],[.1,.35]]){let c=new Bn,l=(o+a)/2;c.moveTo(-.16*r,o*r).lineTo(-.16*r,a*r).lineTo(.02*r,a*r).quadraticCurveTo(.17*r,a*r,.17*r,l*r).quadraticCurveTo(.17*r,o*r,.02*r,o*r),i.holes.push(c)}}return new bn(i,{depth:e*.04,curveSegments:4,bevelEnabled:t,bevelSegments:1,bevelSize:e*.018,bevelThickness:e*.03})}function GM(n,e){let t=document.createElement("canvas");t.width=1200,t.height=Math.round(1200*e/n);let i=t.getContext("2d");if(!i)throw new Error("Terminal displays require Canvas 2D.");let r=new _i(t);r.colorSpace=Gt,r.anisotropy=8;let s=new _n({map:r,toneMapped:!1});s.color.setScalar(.88);let o=new Ve(new Mt(n,e),s),a=t.width,c=t.height,l=46,f=i.createLinearGradient(0,0,0,c);f.addColorStop(0,"#0c2a3e"),f.addColorStop(.3,"#05182b"),f.addColorStop(1,"#020d1a");function u(g,v,m,p,_,y,x="left"){let b=Math.min(p,y/(.603*g.length));return i.fillStyle=_,i.font="bold "+b.toFixed(1)+"px Menlo, Consolas, monospace",i.textAlign=x,i.fillText(g,v,m),.603*g.length*b}function d(g,v,m,p,_,y){let x=.603*g.length*p+p*.9;i.beginPath(),i.roundRect(v-x,m,x,p*1.5,p*.22),_?(i.fillStyle=y,i.fill()):(i.strokeStyle=y,i.lineWidth=3,i.stroke()),u(g,v-x/2,m+p*1.1,p,_?"#04121f":y,x,"center")}function h({title:g,tag:v,line:m,note:p,lanes:_,lit:y},x){let b=y?BM:b1;if(i.fillStyle=f,i.fillRect(0,0,a,c),x){u(g,l,c*.45,74,"#f4fbff",300),d(v,l+292,c*.58,45,!1,b),i.fillStyle="#4c7486",i.fillRect(376,c*.16,3,c*.68),u(m,416,c*(p?.47:.61),86,b,a-416-l),p&&u(p,416,c*.82,56,"#f4fbff",a-416-l),r.needsUpdate=!0;return}if(u(g,l,108,92,"#f4fbff",520),d(v,a-l,44,46,!!_,b),i.fillStyle="#4c7486",i.fillRect(l,146,a-2*l,3),_)_.forEach(({label:M,value:T},R)=>{let S=l+R*(a/2-16);u(M,S,215,54,b1,500),u(T,S,324,104,"#ffffff",500)}),i.fillStyle="#35586a",i.fillRect(a/2-6,176,3,160),u(p,a/2-4,c-26,44,b,700,"center");else{u(m,l,262,92,b,a-2*l);for(let M=0;M<37;M++)i.fillStyle=M%6?"#2f5361":b,i.fillRect(l+30*M,346,15,9)}r.needsUpdate=!0}return{mesh:o,paint:h}}function S1(n){let e=Ct(14917697,.25,1,3),t=Ct(16303212,.17,1,3),i=Ct(9589290,.34,1,3),r=Ct(3490127,.4,.85,3),s=Ct(8688804,.3,.8,3),o=Ct(396050,.42),a=Ct(658706,.72),c=Ct(926020,.3),l=Ct(532056,.11,0,1),f=Ct(15521456,.2,0,2),u=Ct(2364426,.5,.55,3),d=Ct(16762465,.24,.72,3),h=Ct(15326402,.7),g=Ct(16755526,.5,0,4,1.5),v=Ct(10351871,.5,0,4,1.7),m=Ct(16777215,.5,0,5),p={},_=-.54;function y(S,w,A){let E=S==="main",C=np(),{shift:I,spill:L,halo:D,lamp:k}=C.ware,U=new vt;U.name="Console \u2022 "+S,U.position.set(w,0,A);let G=[],F=new Oe,O=new Oe().makeRotationX(_).setPosition(0,1.016,E?0:.058),Y=new Oe;function j(ee,K,J,ue=0,fe=0,Ae=0,Me=0,Pe=null){ip(K,J,Me,Pe),G.push(K.applyMatrix4(Y.makeTranslation(ue,fe,Ae).premultiply(ee)))}let re=(ee,K,J,ue,fe,Ae,Me,Pe,$=0)=>j(ee,$?new ca(Ae,Me,Pe,1,$):new dt(Ae,Me,Pe),K,J,ue,fe),he=(ee,K,J,ue,fe,Ae,Me,Pe,$)=>j(ee,tp(Ae,Me,Pe,$),K,J,ue,fe),X=(ee,K,J,ue,fe,Ae,Me,Pe)=>j(ee,ki(J,Me,Pe),K,ue,fe,Ae);function ne(ee,K,J,ue,fe){X(ee,e,[[fe,0],[fe,fe*.25],[fe*.72,fe*.55],[0,fe*.62]],K,J,ue,14),he(ee,o,K,J,ue+fe*.56,fe*1.25,fe*.2,fe*.2,fe*.05)}function ve(){re(F,o,0,.029,0,1.66,.058,.546,.02),re(F,e,0,.07,0,1.612,.03,.52,.013),re(F,g,0,.09,0,1.56,.009,.5),re(F,r,0,.128,0,1.58,.066,.505,.022),re(F,c,0,.44,-.042,1.344,.607,.372,.04),re(F,o,0,.421,.144,.997,.398,.034,.012);for(let ee=0;ee<7;ee++)he(F,r,0,.256+ee*.054,.164,.96,.022,.026,.008);for(let ee of[-1,1]){let K=ee*.624,J=wu(.235,.444,.09),ue=new Oe().makeRotationX(-Math.PI/2).setPosition(K,.165,-.01);j(ue,$n(J,[[0,.5],[0,0]]),l);for(let fe of[.03,.485])j(ue,$n(J,Bc(0,fe,.015,Math.PI/2,-Math.PI/2,5)),e);he(F,o,K,.42,.211,.07,.4,.014,.006),he(F,g,K,.42,.218,.018,.32,.006,.002);for(let fe of[.248,.592])he(F,e,K,fe,.217,.052,.018,.014,.006)}re(F,o,0,.668,-.008,1.69,.05,.452,.018),re(F,e,0,.7,-.008,1.75,.034,.482,.015),re(F,r,0,.737,-.023,1.758,.05,.478,.02)}function we(ee,K){let J=Or(_),ue=zr(_),fe=E?.265:.323,Ae=ye=>{let Ie=-fe-ye[1]*J;ye[2]=ue*Ie,ye[1]+=J*Ie};j(O,ha(ro(ee,-.058),.02,K),l),j(O,$n(ee,[[-.058,.02],[-.052,.0192],[-.048,.016],[-.046,.004]]),l),j(O,$n(ee,[[-.046,.006],[-.034,.006]]),o),j(O,$n(ee,Bc(-.04,.008,.006,Math.PI,0,4)),t),j(O,$n(ee,Bc(-.008,.004,.027,Math.PI,-Math.PI/2,E?10:8)),e),j(O,$n(ee,[[-.01,-.021],[-.01,-.05],[-.01,-.3]],(ye,Ie)=>{Ie===2&&Ae(ye)}),l);let Me=ha(ro(ee,-.01).reverse()),{position:Pe}=Me.attributes,$=[0,0,0];for(let ye=0;ye<Pe.count;ye++)$[0]=Pe.getX(ye),$[1]=Pe.getY(ye),Ae($),Pe.setXYZ(ye,...$);Me.index.array.reverse(),Me.computeVertexNormals(),j(O,Me,r)}function xe(ee,K,J){let ue=wu(ee+.034,K+.034,.02);j(O,$n(ue,[[-.017,.0065],[-.0155,.0125],[-.012,.0145],[-.0075,.0125]]),a,0,J),j(O,$n(ue,[[-.0075,.0125],[-.004,.027],[.001,.0315],[.009,.0315],[.0145,.027],[.017,.018]]),e,0,J),j(O,ha(ro(ue,0),.005),o,0,J);let fe=GM(ee,K);return fe.mesh.applyMatrix4(Y.makeTranslation(0,J,.0075).premultiply(O)),U.add(fe.mesh),{...fe,hole:ro(ue,.008).map(Ae=>Ae.setY(Ae.y+J))}}function Ce(ee,K,J,ue,fe){let Ae=Fe=>Fe.map(([Xe,$e])=>[Xe*fe,$e*fe]),Me=(Fe,Xe,$e=E?44:28)=>X(ee,Fe,Ae(Xe),K,J,ue,$e);Me(o,[[.163,.012],[.162,.019],[.156,.021],[.151,.018]]),Me(e,[[.153,.012],[.152,.024],[.148,.032],[.142,.036],[.136,.036],[.131,.032],[.1285,.024],[.128,.006]]),Me(o,[[.128,.006],[.127,-.026],[.09,-.026]]),Me(m,[[.1235,-.012],[.122,.002],[.117,.007],[.1105,.007],[.1065,.002],[.105,-.012]]);let Pe=new Yn,$=3;Pe.getPoint=(Fe,Xe=new V)=>Xe.set(.1015*fe*zr(Fe*$*tr),.1015*fe*Or(Fe*$*tr),fe*(-.008+.034*Fe)),j(ee,new Ki(Pe,E?54:36,.0021*fe,4),t,K,J,ue,2,Fe=>ht.clamp((Fe/fe+.008)/.034,0,1));let ye=(Fe,Xe,$e=E?44:28)=>j(ee,ki(Ae(Xe),$e),Fe,K,J,ue,1);ye(o,[[.092,-.016],[.092,.026],[.0985,.029]]),ye(e,[[.0985,.029],[.0985,.038],[.0965,.0435],[.092,.0455],[.0885,.0445],[.0865,.0395]]),ye(u,[[.0865,.0395],[.05,.0368],[0,.0365]]);let Ie=[],Be=Fe=>{let Xe=Fe*tr/16,$e=Fe%2?.029:Fe%4?.058:.081;return[$e*fe*Or(Xe),$e*fe*zr(Xe),.0385*fe]};for(let Fe=0;Fe<16;Fe++)Ie.push(0,0,.0615*fe,...Be(Fe+1),...Be(Fe));let Re=new Ye;Re.setAttribute("position",new Le(Ie,3)),Re.computeVertexNormals(),j(ee,Re,d,K,J,ue,1),ye(e,[[.0115,.054],[.0112,.0598],[.0095,.061],[0,.061]],20);let Se=new V(0,0,1).transformDirection(ee),De=new V(K,J,ue+.061*fe).applyMatrix4(ee).add(U.position);return p[S]={point:De,normal:Se,travel:.0135*fe},L.value.set(De.x-w,De.y,De.z-A,0),D.value=.125*fe,VM(K,J,.1535*fe,48)}function ke(){let ee=new Oe().makeRotationY(Math.PI/2).setPosition(0,.243,.108).premultiply(O);j(ee,ki([[.049,-.262],[.049,.262]],32),f);for(let K of[-1,1]){let J=new Oe().makeRotationY(K*Math.PI/2).setPosition(K*.3,.243,.108).premultiply(O);j(J,ki([[.05,-.05],[.058,-.049],[.0635,-.044],[.065,-.036],[.063,-.03],[.058,-.027],[.058,-.023],[.066,-.02],[.069,-.012],[.069,.002],[.066,.01],[.06,.013],[.06,.018],[.0665,.021],[.0675,.03],[.063,.044],[.052,.056],[.034,.064],[0,.066]],28),e),he(O,e,K*.3,.238,.052,.082,.118,.088,.02),he(O,o,K*.3,.23,.021,.108,.15,.018,.008),ne(O,K*.3,.196,.096,.0125);for(let[ue,fe]of[[.734,-.161],[.688,-.29],[.548,.087]])ne(O,ue*K,fe,.02,.019)}}function B(){let ee=new Oe().makeRotationX(-Math.PI/2).setPosition(.69,0,-.1);X(ee,r,[[.112,.74],[.1,.9],[.076,1.05],[.07,1.2]],0,0,0,32),X(ee,e,[[.07,1.19],[.08,1.2],[.082,1.212],[.076,1.222]],0,0,0,32),X(ee,i,[[.074,1.22],[.084,1.25],[.112,1.285],[.146,1.312],[.15,1.322]],0,0,0,32),X(ee,g,[[.148,1.322],[.148,1.334]],0,0,0,32),X(ee,e,[[.152,1.332],[.166,1.34],[.169,1.35],[.166,1.36],[.158,1.366]],0,0,0,32),X(ee,r,[[.158,1.364],[.16,1.38],[0,1.38]],0,0,0,32)}let q=new V(0,.45,-.05),Q=[];function ie(ee,K){let J=ee*.236,ue=1.402,fe=-.13,Ae=(De,Fe,Xe)=>X(F,De,Fe,J,ue,fe,40,Xe);Ae(i,[[0,-.06],[.17,-.06],[.177,-.054],[.178,-.046]]),Ae(l,[[.174,-.048],[.174,.02]],7),Ae(e,[[.173,.016],[.182,.019],[.187,.027],[.187,.036],[.181,.044],[.171,.047],[.162,.043],[.158,.034]]),Ae(l,[[.16,.034],[.143,.037],[.126,.034]],14),Ae(e,[[.128,.033],[.125,.039],[.12,.039],[.1165,.033],[.116,.008]]),Ae(o,[[.116,.01],[.116,-.032],[.1,-.034],[.098,-.03],[.08,-.03],[.078,-.034],[0,-.034]]);for(let De=0;De<8;De++){let Fe=(De+.5)*tr/8;X(F,t,[[.0065,0],[.006,.004],[0,.006]],J+.143*zr(Fe),ue+.143*Or(Fe),fe+.036,8)}let Me=.036,Pe=-.06;X(F,i,[[.057,-.03],[.057,-.02],[.054,-.018],[.05,-.02],[.05,-.03]],J,ue+Me,fe,32);let $=new bt(Array.from({length:16},(De,Fe)=>{let Xe=Fe%2?.021:.045;return new Ee(Xe*Or(Fe*tr/16),Xe*zr(Fe*tr/16))}));j(F,new Pr($),v,J,ue+Me,fe-.027);let ye=new bt,Ie=Math.asin(.086/.116);ye.absarc(0,0,.116,Math.PI+Ie,tr-Ie),ye.closePath(),j(F,new bn(ye,{depth:.012,bevelEnabled:!1,curveSegments:14}),e,J,ue,fe-.002);function Be(De,Fe){let Xe=new bt,$e=Math.PI/2-De*Math.PI/2,yt=.82;Xe.absarc(0,0,.074,$e-yt,$e+yt),Xe.absarc(0,0,.0515,$e+yt,$e-yt,!0);let Rt=new bn(Xe,{depth:.01,curveSegments:10,bevelSize:.0015,bevelThickness:.0025,bevelSegments:1});j(F,Rt,s,J,ue+Me,fe-.02,Fe)}Be(-1,K),Be(1,K+1);let Re=De=>(Fe,Xe,$e=0,yt=0,Rt=0)=>j(F,Fe,Xe,q.x+$e,q.y+yt,q.z+Rt,De),Se=Re(K+2);Se(ki([[.051,0],[.051,.008],[.048,.011],[0,.011]],32),r);for(let De of[-.024,0,.024])Se(tp(2*Math.sqrt(.045**2-De*De),.013,.008,.003),e,0,De,.013);["A","B"].forEach((De,Fe)=>{let Xe=Re(K+3+Fe),$e=Array.from({length:42},(yt,Rt)=>{let ei=Rt*tr/42,ti=Rt%3?.0465:.0445;return{x:ti*zr(ei),y:ti*Or(ei),nx:zr(ei),ny:Or(ei)}});Xe($n($e,[[-.002,.013],[0,.011],[0,0]]),e),Xe(ki([[.0448,.0128],[.042,.0145],[.038,.0145],[.0365,.0125],[.036,.009]],36),t),Xe(ki([[.036,.009],[0,.009]],36),Ct(4860439,.5,.8,3)),Xe(M1(De,.043),t,0,0,.0105)}),Q.push({held:new V(J,ue+Me,fe-.016).sub(q),spent:new V(J,ue+Pe,fe-.019).sub(q),barred:new V(J,ue+Me,fe-.024).sub(q),first:K})}function Z(ee,K){let J=ee*.269,ue=.364,fe=new bt;fe.moveTo(.03,1.175).lineTo(.03,1.36).quadraticCurveTo(.03,1.43,.1,1.43).bezierCurveTo(.18,1.43,.235,1.385,.235,1.3).lineTo(.235,1.175).closePath();let Ae=ua(fe,8),Me=new Oe().makeRotationY(Math.PI/2).setPosition(J,0,0);j(Me,$n(Ae,[[0,ue/2],[0,-ue/2]]),l);for(let Re of[-1,1]){let Se=new Oe().makeRotationY(Re*Math.PI/2).setPosition(J+Re*ue/2,0,0),De=Re>0?Ae:ua(new bt(Ae.map(Fe=>new Ee(-Fe.x,Fe.y))),1);j(Se,ha(ro(De,-.012),.004),l),j(Se,$n(De,Bc(-.004,0,.011,Math.PI,0,6)),e)}let Pe=wu(.336,.148,.02),$=new Oe().makeTranslation(J,1.292,-.03);j($,$n(Pe,[[-.012,.001],[-.008,.009],[0,.012],[.007,.008],[.01,-.002]]),e),j($,ha(ro(Pe,-.008),.002),o);let ye=new Oe().makeRotationX(-.72).setPosition(J,1.247,.012);re(ye,r,0,0,-.006,.33,.17,.012,.004);for(let Re of[-1,1])re(ye,e,Re*.167,-.004,.005,.012,.172,.034,.005);he(ye,e,0,-.086,.008,.346,.018,.036,.008);for(let Re of[-1,1])he(ye,i,Re*.11,.005,.0015,.012,.13,.005,.002);let Ie=(Re,Se,De,Fe)=>{Se.applyMatrix4(Fe??new Oe),j(F,Se,De,q.x,q.y,q.z,Re)},Be=new Oe().makeRotationX(-.72);for(let Re=0;Re<6;Re++)Ie(K,tp(.318,.02,.008,.003),Re%5?r:e,new Oe().makeRotationX(.3).setPosition(0,.056-Re*.0225,0));["A","B"].forEach((Re,Se)=>{let De=new Mt(.25,.2,1,10),{position:Fe}=De.attributes;for(let yt=0;yt<Fe.count;yt++){let Rt=Fe.getY(yt)/.1;Fe.setZ(yt,.006+.012*Math.max(0,Rt)**2)}De.computeVertexNormals();let Xe=De.clone();Xe.index.array.reverse(),Xe.computeVertexNormals(),Ie(K+1+Se,De,h,Be),Ie(K+1+Se,Xe,h,Be);let $e=(yt,Rt,ei,ti=c)=>Ie(K+1+Se,yt.translate(Rt,ei,.007),ti,Be);$e(M1(Re,.1,!1),-.058,-.018);for(let[yt,Rt,ei]of[[.052,.012,.092],[.052,-.012,.092],[.036,-.036,.06]])$e(new dt(ei,.008,.002),yt,Rt);$e(ki([[.017,0],[.017,.003],[0,.004]],16),.082,-.052,e)}),Q.push({door:new V(J,1.292,-.022).sub(q),paper:new V(J,1.258,.016).sub(q),first:K})}function le(){for(let ee of[-1,1]){let K=ee*.668;if(j(O,$n(wu(.236,.3,.02),Bc(0,.02,.007,Math.PI,0,5)),e,K,-.045),S==="gate"){for(let J of[-1,1]){let ue=K+J*.052;he(O,o,ue,.002,.024,.07,.16,.02,.009),X(O,i,[[.024,.03],[.023,.044],[.017,.05],[0,.05]],ue,-.012,0,20),he(O,t,ue,.016,.064,.017,.082,.02,.007)}for(let J=0;J<5;J++)X(O,J===2?e:r,[[.0135,.018],[.013,.028],[0,.03]],K+(J-2)*.041,-.138,0,12)}else for(let J=0;J<3;J++)for(let ue of[-1,1]){let fe=K+ue*.053,Ae=.048-J*.092;he(O,f,fe,Ae,.024,.094,.08,.022,.006),he(O,e,fe,Ae-.014,.042,.036,.012,.018,.005),he(O,o,fe,Ae+.018,.0355,.05,.015,.002,.001)}for(let J of[-.222,.148])ne(O,ee*.772,J,.02,.012)}}ve();let oe=new bt,ce;if(E){oe.moveTo(-.77,-.4).lineTo(.77,-.4).quadraticCurveTo(.873,-.4,.873,-.4+.109).lineTo(.873,-.178).bezierCurveTo(.873,-.015,.728,-.033,.637,.14).bezierCurveTo(.532,.34,.464,.397,.256,.397).lineTo(-.256,.397).bezierCurveTo(-.464,.397,-.532,.34,-.637,.14).bezierCurveTo(-.728,-.033,-.873,-.015,-.873,-.178).lineTo(-.873,-.4+.109).quadraticCurveTo(-.873,-.4,-.77,-.4),ce=xe(1.16,.178,-.222);let K=Ce(O,0,.054,0,.85);we(ua(oe,10),[ce.hole,K]),ke(),B()}else{oe.moveTo(-.77,-.298).lineTo(.77,-.298).quadraticCurveTo(.873,-.298,.873,-.298+.109).lineTo(.873,.215-.12).quadraticCurveTo(.873,.215,.75,.215).lineTo(-.75,.215).quadraticCurveTo(-.873,.215,-.873,.215-.12).lineTo(-.873,-.298+.109).quadraticCurveTo(-.873,-.298,-.77,-.298),ce=xe(.94,.332,-.045),we(ua(oe,7),[ce.hole]),le();let J=new Oe().makeRotationX(_).setPosition(0,1.282,-.082);re(J,r,0,-.012,-.05,.16,.175,.1,.02),Ce(J,0,0,.006,.46);for(let ue of[-1,1])S==="gate"?(ie(ue,ue<0?3:8),re(F,r,ue*.236,1.2,-.15,.2,.1,.1,.02)):Z(ue,ue<0?3:6)}let ge=new Ve(On(G),C);for(let ee of G)ee.dispose();U.add(ge),n.add(U);let{normal:Te,travel:N}=p[S],P=new V(3.4,.92,-.3),W=new V,te=1/0,de=!1;function z(){let ee=de?0:Qd(te),K=de?+(te<dr):ep(te);I.value[1].copy(Te).multiplyScalar(-N*ee),I.value[2].copy(I.value[1]),k.value.copy(W).lerp(P,K),L.value.w=.12+.5*K}function ae(ee,K){K?I.value[ee].copy(K):I.value[ee].set(0,0,0)}function se(ee,K,J){let fe=kM(S,ee,K,S===J);ce.paint(fe,E),fe.lit?W.set(1.5,.3,-.13):W.set(.05,.22,.27),z(),Q.forEach((Ae,Me)=>{let Pe=fe.lanes&&K[Me],{first:$}=Ae;if(S==="gate"){let ye=E1(Pe,ee.row),Ie=ye==="free"?.02:0;I.value[$].set(-Ie,0,0),I.value[$+1].set(Ie,0,0),ae($+2,ye==="spent"&&Ae.barred);for(let[Be,Re]of["A","B"].entries())ae($+3+Be,Pe?.slot===Re&&Ae[ye])}else{ae($,(!Pe||Pe.receipt==="Pending")&&Ae.door);for(let[ye,Ie]of["A","B"].entries())ae($+1+ye,Pe?.receipt===Ie&&Ae.paper)}})}return{update:se,press(ee,K){return te<dr?!1:(de=K,te=ee||K?0:ms,z(),!0)},tick(ee){te!==1/0&&(te+=ee,te>=dr&&(te=1/0),z())}}}let x={main:y("main",0,-.28),gate:y("gate",-4,-5.28),archive:y("archive",4,-5.28)},b=Object.values(x);function M(S,w,A){for(let E of b)E.update(S,w,A)}function T(S,w=!1,A=!1){return Object.hasOwn(x,S)&&x[S].press(w,A)}function R(S){for(let w of b)w.tick(S)}return M({scene:"deck"},[],"main"),{update:M,press:T,tick:R,anchors:p}}var rp=Math.PI*2,{sin:gs,cos:Oc}=Math,Eu=166,{smoothstep:Su,lerp:zc}=ht,T1=(n,e,t)=>new V(n,e,t);function Hc(n,e,t,i=!1,r=1){let s=[],o=[],a=[];for(let l=0;l<=e;l++)for(let f=0;f<=n;f++){let u=t(f/n,l/e);if(s.push(u.x,u.y,u.z),o.push((u.z-.3*u.x)*r/1e3,(u.y+.3*u.x)*r/1e3),!f||!l)continue;let d=s.length/3-1,h=d-n-2,g=i?d-1:h+1,v=i?h+1:d-1;a.push(h,g,d,h,d,v)}let c=new Ye;return c.setAttribute("position",new Le(s,3)),c.setAttribute("uv",new Le(o,2)),c.setIndex(a),c.computeVertexNormals(),c.userData.mapped=!0,c}function A1(n){let e=np(),{gaze:t,lamp:i}=e.ware,r=Ct(15246920,.22,1,3),s=Ct(16303212,.16,1,3),o=Ct(9589290,.34,1,3),a=Ct(264206,.4),c=Ct(532570,.1,0,1),l=Ct(15785144,.16,0,2),f=Ct(16777215,.5,0,5),u=Ct(16777215,.1,0,6),d=[],h=(w,A)=>(d.push(ip(A,w)),A);function g(w,A){h(w,ki(A,48).rotateX(-Math.PI/2))}function v(w,A,E=40){h(w,ki(A,E).translate(0,Eu,0))}function m(w,A,E,C=r){let I=Array.from({length:E+1},(L,D)=>w(D/E));h(C,new Ki(new oi(I),E,A,5))}g(a,[[156,0],[156,6],[148,10]]),g(r,[[153,4],[157,8],[157,15],[152,20],[143,22]]),g(o,[[144,20],[139,31],[128,36]]),g(r,[[131,34],[129,40],[122,43],[115,41],[113,35]]),g(a,[[114,37],[112,32],[84,32]]),g(f,[[109,32],[108,37],[104,39],[94,39],[90,37],[89,32]]),g(r,[[86,31],[85,44],[80,50],[70,54],[60,52],[40,46]]);let p=w=>172-84*w**1.4;function _(w){return w<.34?120*Math.sqrt(1-((.34-w)*2.62)**2):120*Math.max(0,1-((w-.34)/.66)**1.9)**.84}function y(w,A,E=0){let C=_(w)+E*Math.min(1,(1-w)*6);return T1(C*gs(A),p(w)+C*1.03*Oc(A),112-345*w)}let x=w=>zc(1.18,.3,Su(w,-.05,.9))+.16*gs(Math.PI*Math.min(1,w*1.7));h(c,Hc(22,20,(w,A)=>y(A,(2*w-1)*x(A),2.2),!0,2.1));let b=w=>w<.5?_(w):zc(_(.5),16,Su(w,.42,1.3));function M(w,A,E,C,I,L,D){let k=G=>{let F=zc(A,E,G);return{s:F,r:b(F),a:zc(C,I,G),w:L*gs(Math.PI*(.04+.96*G)**.62)**.8}},U=(G,F,O=0)=>{let{s:Y,r:j,a:re,w:he}=k(G),X=re+F*he/Math.max(j,34),ne=j+D*(1-.6*G)+O;return T1(w*ne*gs(X),p(Y)+ne*1.03*Oc(X),112-345*Y)};h(l,Hc(9,18,(G,F)=>U(F,2*G-1,8*Math.sqrt(Math.max(0,1-(2*G-1)**2))*(1-.5*F)),w>0)),h(l,Hc(2,10,(G,F)=>U(F,2*G-1,-2.5),w<0));for(let G of[-1,1])m(F=>U(F,G),1.9,18);m(G=>U(.05+.85*G,.1-.25*G,7.6*(1-.5*G)),.75,10,o)}for(let w of[-1,1]){let A=w>0;h(l,Hc(22,20,(C,I)=>y(I,w*zc(x(I),Math.PI,C)),A)),m(C=>y(C*.96,w*x(C*.96),2),2.4,28),M(w,.4,1.3,1.7,2.02,27,5),M(w,.33,1.13,1.5,1.66,33,13),M(w,.27,.92,1.24,1.3,38,21);let E=(C,I)=>y(.24+.058*Oc(rp*C)*I,w*(2.24+.13*gs(rp*C)*I),1.6);h(a,Hc(14,1,E,A)),m(C=>E(C,1),2,14);for(let C=-2;C<=2;C++){let I=Math.sqrt(1-(C/2.9)**2);m(L=>y(.24+.058*C/2.9,w*(2.24+.13*I*(2*L-1)),2),1.2,4)}}v(o,[[68,88],[69,108],[66,114]]),v(r,[[68,106],[71,111],[71,118],[67,124],[61,126],[56,123],[54,117],[53,109]]),v(a,[[54,114],[52,110],[49,110]]),v(s,[[50.5,108],[50,111.5],[47.5,111.5],[46.5,108]]);for(let w=0;w<12;w++){let A=w%3===0,E=new dt(A?2.6:1.6,A?7:4,2).translate(0,63.5,124.6);h(a,E.rotateZ(w*rp/12).translate(0,Eu,0))}let T=ki([[47.5,108.5],[38,111],[25,113],[12,114],[0,114.3]],40).translate(0,Eu,0);for(let w=0;w<T.attributes.uv.count;w++){let{position:A,uv:E}=T.attributes;E.setXY(w,A.getX(w)/47.5,(A.getY(w)-Eu)/47.5)}h(u,T);let R=new Ve(On(d),e);for(let w of d)w.dispose();R.name="Guide \u2022 charging perch",R.position.set(.69,1.38,-.38),R.rotation.y=-1.24,R.scale.setScalar(.001),R.castShadow=R.receiveShadow=!0,n.add(R);function S(w,A){let E=A?.alert??0,C=A?.dawn??.5;t.value.set(.16+.07*gs(w*.71)*gs(w*.36),.03+.035*gs(w*.91)-.05*E,.3+.07*Su(C,.5,1)-.13*E+.008*Oc(w*1.64),1+.25*Su(C,.5,1));let I=.82+.1*Oc(w*.8);i.value.set(1.3*I,.3*I,-.12*I)}return S(0),{update:S}}var Tu=(n,e,t,i)=>[n,e,t,i].map(r=>Math.round(r*1e4)+0).join();function Oi(n,e,t=0,i=0,r=0){return Array.from({length:n},(s,o)=>{let a=r+o*2*Math.PI/n;return[t+e*Math.cos(a),i+e*Math.sin(a)]})}function C1(n,e,t){let i=e/2/Math.cos(Math.PI/8),r=i*Math.sin(Math.PI/8)*Math.SQRT2,s=-n*e/2,o=[];for(let a=0;a<=n;a++){for(let c of[-.5,.5])o.push({points:Oi(4,r,s+a*e,c*e)});a<n&&o.push({points:Oi(8,i,s+(a+.5)*e,0,Math.PI/8),reach:2})}return R1(R1(Vc(o,t),-e/2,e/2),s,-s,0)}function Vc(n,e){let t=[];for(let{points:a,reach:c=1}of n){let l=a.length,f=a.map(([u,d],h)=>{let[g,v]=a[(h+1)%l],m=Math.hypot(g-u,v-d),p=(g-u)/m,_=(v-d)/m,y=Math.cos(e),x=Math.sin(e);return{x:(u+g)/2,y:(d+v)/2,ahead:[p*y-_*x,_*y+p*x],behind:[-p*y-_*x,-_*y+p*x]}});f.forEach((u,d)=>{let h=f[(d+c)%l],[g,v]=u.ahead,[m,p]=h.behind,_=((h.x-u.x)*p-(h.y-u.y)*m)/(g*p-v*m);t.push({points:[[u.x,u.y],[u.x+_*g,u.y+_*v],[h.x,h.y]],from:Tu(u.x,u.y,g,v),to:Tu(h.x,h.y,-m,-p),start:Tu(u.x,u.y,-g,-v),end:Tu(h.x,h.y,m,p)})})}let i=new Map;for(let a of t)i.set(a.from,[a,!1]),i.set(a.end,[a,!0]);let r=new Set;function s(a){let c=[],l;for(;;){let f=i.get(a);if(!f||r.has(f[0]))return{bends:c,last:l,closed:!!f};let[u,d]=f;r.add(u),c.push(u.points[1]),l=u.points[d?0:2],a=d?u.start:u.to}}let o=[];for(let a of t){if(r.has(a))continue;r.add(a);let c=s(a.to);if(c.closed&&c.bends.length){o.push({points:[a.points[1],...c.bends],closed:!0});continue}let l=s(a.start);o.push({closed:!1,points:[l.last??a.points[0],...l.bends.reverse(),a.points[1],...c.bends,c.last??a.points[2]]})}return o}function R1(n,e,t,i=1){let r=[];for(let{points:s,closed:o}of n){let a=u=>u[i]>e-1e-6&&u[i]<t+1e-6;if(o&&s.every(a)){r.push({points:s,closed:o});continue}let c=o?[...s,s[0]]:s;if(o){let u=s.findIndex(d=>!a(d));c=[...s.slice(u),...s.slice(0,u+1)]}let l=[],f=()=>{l.length>1&&r.push({points:l,closed:!1}),l=[]};for(let u=0;u<c.length;u++){let d=c[u],h=c[u+1];if(a(d)&&l.push(d),!h)break;let g=[e,t].map(v=>(v-d[i])/(h[i]-d[i])).filter(v=>v>1e-6&&v<1-1e-6).sort((v,m)=>v-m);for(let v of g)l.push([d[0]+v*(h[0]-d[0]),d[1]+v*(h[1]-d[1])]),l.length>1&&f();!g.length&&!a(h)&&f()}f()}return r}function Gc(n){let e=n.map(r=>({...r,crossings:[]})),t=[];e.forEach((r,s)=>{let o=r.points.length-(r.closed?0:1);for(let a=0;a<o;a++)t.push([s,a,r.points[a],r.points[(a+1)%r.points.length]])});for(let r=0;r<t.length;r++){let[s,o,a,c]=t[r],l=c[0]-a[0],f=c[1]-a[1];for(let u=r+1;u<t.length;u++){let[d,h,g,v]=t[u],m=v[0]-g[0],p=v[1]-g[1],_=l*p-f*m;if(Math.abs(_)<1e-9)continue;let y=g[0]-a[0],x=g[1]-a[1],b=(y*p-x*m)/_,M=(y*f-x*l)/_;if(b<1e-5||b>1-1e-5||M<1e-5||M>1-1e-5)continue;let T={at:o+b,strand:s},R={at:h+M,strand:d,other:T};T.other=R,e[s].crossings.push(T),e[d].crossings.push(R)}}for(let r of e)r.crossings.sort((s,o)=>s.at-o.at);let i=[];for(let r of e)if(!(!r.crossings.length||r.crossings[0].over!==void 0)){r.crossings[0].over=!0,i.push(r);for(let s of i){let o=s.crossings.findIndex(l=>l.over!==void 0);s.crossings.forEach((l,f)=>{if(l.over!==void 0)return;l.over=s.crossings[o].over===((f-o)%2===0),l.other.over===void 0&&(l.other.over=!l.over);let u=e[l.other.strand];i.includes(u)||i.push(u)});let a=s.crossings[o];a.other.over===void 0&&(a.other.over=!a.over);let c=e[a.other.strand];i.includes(c)||i.push(c)}i.length=0}return e}function WM(){let e=new Uint8Array(262144),t=317;function i(){return t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296-.5}for(let s=0;s<256;s++){let o=i()*36,a=s*Math.PI*2/256;for(let c=0;c<256;c++){let l=c*Math.PI*2/256,f=o+45*i(),u=Math.sin(3*l+Math.cos(5*a))*Math.sin(7*a+2*Math.sin(l)),d=4*(s*256+c);e[d]=128+f,e[d+1]=190+f+23*u,e[d+3]=255}}let r=new qt(e,256,256);return r.wrapS=r.wrapT=kt,r.magFilter=St,r.minFilter=Ft,r.generateMipmaps=!0,r.anisotropy=4,r.needsUpdate=!0,r}var Ru=`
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
`;function Cu(n,e=""){return n.replace("#include <lights_fragment_begin>",st.lights_fragment_begin.replace("#if ( NUM_DIR_LIGHTS > 0 )",`vec3 lampGlare = reflectedLight.directSpecular, lampWash = reflectedLight.directDiffuse;
#if ( NUM_DIR_LIGHTS > 0 )`).replace("getDirectionalLightInfo( directionalLight, directLight );",`
      getDirectionalLightInfo( directionalLight, directLight );
      directLight.color *= windowSun( vPlace, inverseTransformDirection( directLight.direction, viewMatrix ) );`).replace("#if ( NUM_RECT_AREA_LIGHTS > 0 )",e+`
#if ( NUM_RECT_AREA_LIGHTS > 0 )`))}function qM(n){let e=WM(),t=new ft({vertexColors:!0,metalness:1,roughness:1,roughnessMap:e,bumpMap:e,bumpScale:.3});return t.onBeforeCompile=i=>{Object.assign(i.uniforms,n),i.vertexShader=i.vertexShader.replace("void main() {",`
        attribute vec4 finish;
        varying vec4 vFinish;
        varying vec3 vPlace;
        void main() {
          vFinish = finish;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vPlace = (modelMatrix * vec4(transformed, 1.)).xyz;`),i.fragmentShader=Cu(i.fragmentShader.replace("void main() {",`
        uniform float service, siren, homing, daylight;
        uniform vec3 skylight, bounce;
        varying vec4 vFinish;
        varying vec3 vPlace;
        ${Ru}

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
        reflectedLight.directDiffuse = lampWash + (reflectedLight.directDiffuse - lampWash) * daylight;`).replace("windowSun( vPlace","hallSun( vPlace")},t}function op({half:n,spring:e,radius:t,turn:i,apex:r},s=12,o=12,a=3){let c=n-t,l=Math.cos(i),f=Math.sin(i),u=c+t*l,d=e+t*f,h=-u,g=r-d,v=-(h*h+g*g)/(2*(h*l+g*f)),m=u-v*l,p=d-v*f,_=Math.atan2(r-p,-m),y=[];for(let x=0;x<=s;x++){let b=_+(i-_)*x/s;y.push({x:m+v*Math.cos(b),y:p+v*Math.sin(b),nx:Math.cos(b),ny:Math.sin(b)})}y[0].x=0;for(let x=1;x<=o;x++){let b=i*(1-x/o);y.push({x:c+t*Math.cos(b),y:e+t*Math.sin(b),nx:Math.cos(b),ny:Math.sin(b)})}for(let x=1;x<=a;x++)y.push({x:n,y:e*(1-x/a),nx:1,ny:0});return y}var sp=(n,e)=>op({half:n,spring:e-.86*n,radius:.62*n,turn:1.01,apex:e},4,5,1);function Au(){let n=[],e=[],t=[],i=[],r=[],s=[];function o(m,p,_,y,x,b,M,T=1,R=1){n.push(p,_,y),e.push(x,b,M);let S=Math.abs(x),w=Math.abs(b),A=Math.abs(M);return S>=w&&S>=A?t.push(y,_):w>=A?t.push(p,y):t.push(p,_),i.push(m.r,m.g,m.b,T),r.push(m.metal,m.rough,m.service*R,m.siren),n.length/3-1}function a(m,p,_,y,x,b,M=1,T=1){let R=y[0]-p[0],S=y[1]-p[1],w=y[2]-p[2],A=x[0]-_[0],E=x[1]-_[1],C=x[2]-_[2],I=S*C-w*E,L=w*A-R*C,D=R*E-S*A,k=Math.hypot(I,L,D);if(k<1e-9)return;let U=I*b[0]+L*b[1]+D*b[2]<0,G=(U?-1:1)/k;I*=G,L*=G,D*=G;let F=(Y,j)=>typeof Y=="number"?Y:Y[j],O=o(m,...p,I,L,D,F(M,0),F(T,0));o(m,..._,I,L,D,F(M,1),F(T,1)),o(m,...y,I,L,D,F(M,2),F(T,2)),o(m,...x,I,L,D,F(M,3),F(T,3)),U?s.push(O,O+2,O+1,O,O+3,O+2):s.push(O,O+1,O+2,O,O+2,O+3)}function c(m,p,_,y=1,x=y,b=1,M=1){let T=n.length/3,R=null;p.forEach((S,w)=>{let A=_[w];if(o(m,...S,y,b),o(m,...A,x,M),!w)return;let E=p[w-1],C=_[w-1];if(R===null){let L=A[0]-E[0],D=A[1]-E[1],k=A[2]-E[2],U=C[0]-S[0],G=C[1]-S[1],F=C[2]-S[2],O=(D*F-k*G)*S[3]+(k*U-L*F)*S[4]+(L*G-D*U)*S[5];Math.abs(O)>1e-12&&(R=O<0)}let I=T+2*w;R?s.push(I-2,I+1,I,I-2,I-1,I+1):s.push(I-2,I,I+1,I-2,I+1,I-1)})}function l(m,p,_,y,x,b,M,T="",R=1){let S={r:[[_,y,b],[_,x,b],[_,x,M],[_,y,M],[1,0,0]],l:[[p,y,b],[p,y,M],[p,x,M],[p,x,b],[-1,0,0]],t:[[p,x,b],[p,x,M],[_,x,M],[_,x,b],[0,1,0]],b:[[p,y,b],[_,y,b],[_,y,M],[p,y,M],[0,-1,0]],f:[[p,y,M],[_,y,M],[_,x,M],[p,x,M],[0,0,1]],k:[[p,y,b],[p,x,b],[_,x,b],[_,y,b],[0,0,-1]]};for(let w in S)T.includes(w)||a(m,...S[w],R)}function f(m,p,_,y,x=8,b=!1){let M=[_[0]-p[0],_[1]-p[1],_[2]-p[2]],T=Math.hypot(...M);M.forEach((I,L)=>{M[L]=I/T});let R=Math.abs(M[1])>.9?[1,0,0]:[0,1,0],S=[M[1]*R[2]-M[2]*R[1],M[2]*R[0]-M[0]*R[2],M[0]*R[1]-M[1]*R[0]],w=1/Math.hypot(...S);S.forEach((I,L)=>{S[L]=I*w});let A=[M[1]*S[2]-M[2]*S[1],M[2]*S[0]-M[0]*S[2],M[0]*S[1]-M[1]*S[0]],E=[],C=[];for(let I=0;I<=x;I++){let L=Math.cos(I*2*Math.PI/x),D=Math.sin(I*2*Math.PI/x),k=[0,1,2].map(U=>L*S[U]+D*A[U]);E.push([p[0]+y*k[0],p[1]+y*k[1],p[2]+y*k[2],...k]),C.push([_[0]+y*k[0],_[1]+y*k[1],_[2]+y*k[2],...k])}if(c(m,E,C),b)for(let[I,L]of[[E,-1],[C,1]])for(let D=1;D<x-1;D+=2){let k=M.map(U=>U*L);a(m,I[0].slice(0,3),I[D].slice(0,3),I[D+1].slice(0,3),I[Math.min(D+2,x)].slice(0,3),k)}}function u(m,p,_,y){for(let x=1;x<m.length;x++){let b=m[x-1],M=m[x];if(!M.m)continue;let T=M.x-b.x,R=M.r-b.r,S=Math.hypot(T,R),w=[],A=[];for(let E=0;E<=y;E++){let C=Math.cos(E*2*Math.PI/y),I=Math.sin(E*2*Math.PI/y),L=[R/S,-T/S*I,-T/S*C];w.push([b.x,p+b.r*I,_+(b.z??0)+b.r*C,...L]),A.push([M.x,p+M.r*I,_+(M.z??0)+M.r*C,...L])}c(M.m,w,A,b.shade??1,M.shade??1,M.lit?.[0]??1,M.lit?.[1]??1)}}function d(m,p,_,{faces:y=[-1,1],scale:x=null}={}){for(let b of y){let[M,T]=_[0];for(let[R,S,w,A=1]of _.slice(1)){let E=R-M,C=S-T,I=Math.hypot(E,C),L=[],D=[];m.forEach((k,U)=>{let[G,F]=x?x(k,U):[1,1],O=k.x?k.nx:0,Y=k.x?k.ny:1/k.ny,j=[-k.nx*C/I,-k.ny*C/I,b*E/I];L.push([k.x+M*G*O,k.y+M*G*Y,p+b*T*F,...j]),D.push([k.x+R*G*O,k.y+R*G*Y,p+b*S*F,...j])}),w&&c(w,L,D,A),M=R,T=S}}}function h(m,p,_,y,x,b){let M=p.length,T=C=>{let I=p[(C+M)%M],L=p[(C+1)%M],D=Math.hypot(L[0]-I[0],L[1]-I[1]);return[(I[1]-L[1])/D,(L[0]-I[0])/D]},R=p.map(([C,I,L=0],D)=>{let k=T(!_&&!D?0:D-1),U=T(!_&&D===M-1?D-1:D),G=k[0]+U[0],F=k[1]+U[1],O=Math.hypot(G,F);G/=O,F/=O;let Y=x/2/Math.max(.34,G*U[0]+F*U[1]);return[[-1,0],[-.56,1],[.56,1],[1,0]].map(([j,re])=>y(C+j*Y*G,I+j*Y*F,re*(b+L)))}),[S,w]=p[0],A=y(S,w,0),E=y(S,w,1).map((C,I)=>C-A[I]);for(let C=0;C<(_?M:M-1);C++){let I=R[C],L=R[(C+1)%M];for(let D=0;D<3;D++)a(m,I[D],L[D],L[D+1],I[D+1],E)}}function g(m,p,_,y,x,b){for(let{points:M,closed:T,crossings:R}of p){let S=[],w=M.length-(T?0:1);for(let A=0;A<w;A++){let[E,C]=M[A],[I,L]=M[(A+1)%M.length],D=.72*y/Math.hypot(I-E,L-C);S.push([E,C,0]);let k=0;for(let{at:U,over:G}of R){if(Math.floor(U)!==A)continue;let F=U-A,O=G?b:-b;for(let Y of[Math.max(F-D,k+.02),Math.min(F+D,.985)])Y<=k||(S.push([E+Y*(I-E),C+Y*(L-C),O]),k=Y)}}T||S.push([...M.at(-1),0]),h(m,S,T,_,y,x)}}function v(){let m=new Ye,p=n.length/3,_=new Int8Array(4*p);for(let b=0;b<p;b++)for(let M=0;M<3;M++)_[4*b+M]=Math.round(127*e[3*b+M]);let y=new Uint16Array(4*p),x=new Uint8Array(4*p);for(let b=0;b<4*p;b++)y[b]=65535*i[b]+.5,x[b]=255*Math.min(1,r[b])+.5;return m.setIndex(s),m.setAttribute("position",new Le(n,3)),m.setAttribute("normal",new et(_,4,!0)),m.setAttribute("uv",new Le(t,2)),m.setAttribute("color",new et(y,4,!0)),m.setAttribute("finish",new et(x,4,!0)),m}return{face:a,strip:c,box:l,rod:f,turned:u,sweep:d,strap:h,weave:g,finish:v}}function I1(n){let e=new vt;e.name="Perch \u2022 observation gallery";let t={service:{value:1},siren:{value:0},homing:{value:0},daylight:{value:.3},skylight:{value:new Ne},bounce:{value:new Ne}},i=qM(t),r=(B,q,Q,ie=0,Z=0)=>{let{r:le,g:oe,b:ce}=new Ne(B);return{r:le,g:oe,b:ce,metal:q,rough:Q,service:ie/8,siren:Z}},s=r(329999,.3,.74),o=r(1713202,.5,.5),a=r(923169,.42,.58),c=r(3556954,.7,.4),l=r(666211,.3,.36),f=r(14721098,.94,.28),u=r(9328176,.85,.4),d=r(16754243,.2,.4,.5),h=r(16752955,.1,.4,4.6),g=r(8117478,.1,.4,1.1),v=r(2821385,.2,.3,0,1),m=(B,q=16752955)=>r(q,.1,.5,B),p={half:7.42,spring:3.6,radius:1.6,turn:1.45,apex:5.57},_=op(p,14,12,2),x=op({half:7.74,spring:2.3,radius:2.9,turn:1.309,apex:6.05},14,14,5),b=B=>{let q=1;for(;q<x.length-1&&x[q].x<B;)q++;let Q=x[q-1],ie=x[q];return Q.y+(ie.y-Q.y)*(B-Q.x)/(ie.x-Q.x)+.22},M={rise:.66,run:.92,width:Math.hypot(.66,.92)};function T(B,q,Q){let ie=q/M.width,Z=-Q*M.run/M.width;return[B.x+(M.rise*ie+Z)*B.nx,B.y+(M.rise*ie+Z)*B.ny,-7.42+M.run*ie+Q*M.rise/M.width]}let R=Au(),S=Au(),w=Au(),A=Au();function E(){let B=r(16754243,.2,.4,.3);S.sweep(_,-7.7,[[.02,0],[.02,.046,s],[.008,.058,u],[.008,.084,B],[-.006,.1,f],[-.004,.15,a],[.012,.18,u],[0,.2,f],[0,.225,f],[.02,.245,u],[.02,.28,s],[.075,.28,s],[.088,.292,f],[.104,.292,f],[.115,.28,u],[.62,.28,a]]);let q=_.filter(Z=>Z.y>3.6);for(let[Z,le,oe,ce,ge]of[[0,.05,u,0,.035],[.05,.085,f,.035,.035],[.085,.12,u,.035,0],[.12,.2,s,0,0],[.2,.214,f,.006,.006],[.214,.93,a,0,0],[.93,.944,f,.006,.006],[.944,1.02,s,0,0],[1.02,1.06,u,0,.04],[1.06,1.1,f,.04,.04],[1.1,1.132,u,.04,0]]){let Te=(N,P)=>q.map(W=>{let te=(ge-ce)/(le-Z),de=M.rise/M.width,z=M.run/M.width,ae=1/Math.hypot(1,te),se=-te*ae;return[...T(W,N,P),W.nx*(se*de-ae*z),W.ny*(se*de-ae*z),se*z+ae*de]});S.strip(oe,Te(Z,ce),Te(le,ge))}let Q=[],ie=[];for(let Z of q){let[le,oe]=T(Z,M.width,0);Q.push([le,oe,-6.47,0,0,-1]),ie.push([le,Math.min(oe,le<5.85?b(le):5.2),-6.47,0,0,-1])}S.strip(s,Q,ie);for(let Z of[4.35,5.5]){let le=q.findIndex(ge=>ge.x>Z),oe=q[le],ce=(ge,Te,N)=>T({x:oe.x+ge*oe.ny,y:oe.y-ge*oe.nx,nx:oe.nx,ny:oe.ny},Te,N);S.strap(u,[[-.27,.566],[.27,.566]],!1,ce,.15,.03),S.strap(h,[[-.21,.566],[.21,.566]],!1,ce,.045,.042)}}function C(){let{half:ie,spring:Z,radius:le,turn:oe,apex:ce}=p,ge=ie-le+le*Math.cos(oe),Te=Z+le*Math.sin(oe),N=-(ge*ge+(ce-Te)**2)/(2*((ce-Te)*Math.sin(oe)-ge*Math.cos(oe))),P=ge-N*Math.cos(oe),W=Te-N*Math.sin(oe),te=(K,J,ue)=>{let fe=(Math.abs(K)-P)/N,Ae=Math.sqrt(1-fe*fe);return T({x:K,y:W+N*Ae,nx:Math.sign(K)*fe,ny:Ae},J+.566,ue)},de=[0,-.81,.58],z=K=>Math.abs(K)<2.94?.5:.5*(3.48-Math.abs(K))/(3.48-2.94),ae=[-3.48,-2.94,-2.2,-1.47,-.73,0,.73,1.47,2.2,2.94,3.48];for(let K=1;K<ae.length;K++){let J=ae[K-1],ue=ae[K];R.face(l,te(J,-z(J),.012),te(ue,-z(ue),.012),te(ue,z(ue),.012),te(J,z(J),.012),de)}let se=(K,J,ue)=>te(K,J,ue+.012),ee=[[-2.94,-.5],[0,-.5],[2.94,-.5],[3.48,0],[2.94,.5],[0,.5],[-2.94,.5],[-3.48,0]];R.strap(f,ee,!0,se,.05,.062),R.strap(u,ee.map(([K,J])=>[K*.985,J*.885]),!0,se,.016,.022),R.weave(f,Gc(C1(7,.84,1.12)),(K,J,ue)=>se(K,1.05*J,ue),.042,.036,.016);for(let K of[-1,1])R.strap(u,[[K*2.955,-.445],[K*2.955,.445]],!1,se,.03,.058);for(let K=-3;K<=3;K++){let J=Oi(8,K?.062:.078,K*.84,0,Math.PI/8);R.strap(K?u:f,J,!0,se,.022,.03),R.face(K?d:g,...[1,3,5,7].map(ue=>se(...J[ue],.012)),de)}for(let K of[-1,1])R.strap(f,Oi(4,.1,K*3.16,0),!0,se,.024,.03)}function I(){R.box(a,-7.5,7.5,0,.284,-8.1,-7.57,"bk"),R.box(c,-7.5,7.5,.262,.312,-8.12,-7.545,"k"),R.box(f,-7.5,7.5,.292,.311,-7.545,-7.522,"k");for(let B=-6;B<=6;B++){let q=B*1.18;R.box(o,q-.55,q+.55,.055,.235,-7.57,-7.525,"kb"),R.box(u,q-.16,q+.16,.1,.18,-7.525,-7.5,"k"),R.box(h,q-.132,q+.132,.122,.158,-7.5,-7.485,"k")}for(let[B,q,Q,ie]of[[.99,.038,f,20],[.923,.016,u,8],[.48,.017,c,8]])R.rod(Q,[-7.78,B,-7.35],[7.78,B,-7.35],q,ie);for(let B=-5;B<=5;B++){let q=B*1.516;R.rod(o,[q,0,-7.35],[q,.982,-7.35],.032,8);for(let[Q,ie,Z,le]of[[0,.035,.11,a],[.035,.1,.066,c],[.14,.026,.07,f],[.87,.1,.046,u]])R.rod(le,[q,Q,-7.35],[q,Q+ie,-7.35],Z,10,Q<.87);R.rod(u,[q-.058,.99,-7.35],[q+.058,.99,-7.35],.048,14);for(let Q of[-1,1])R.rod(f,[q+Q*.046,.99,-7.35],[q+Q*.067,.99,-7.35],.052,16,!0)}}function L(B,q,Q){let ie=({y:Z,x:le})=>{let oe=Math.exp(-(((Z-4.3)/1.25)**2)),ce=Math.max(0,1-Z/.9);return[.86+.75*oe*(le>4?1:0)+.1*ce,1+.28*ce*ce-.2*Math.max(0,1-le/7)]};if(B.sweep(x,q,[[.055,0],[.055,.042,s,.5],[.012,.056,u],[0,.07,f],[0,.088,f],[.012,.1,u],[.012,.2,o],[.045,.252,c],[.05,.262,f],[.07,.262,f],[.08,.25,s,.5],[.1,.25,s,.5],[.108,.268,u],[.36,.268,o],[.372,.25,s,.5],[.392,.25,f],[.402,.232,s,.5],[.72,.2,a,.7]],{scale:ie}),B.box(u,7.735,7.8,.92,2.2,q-.058,q+.058,"r"),B.box(h,7.726,7.74,1,2.12,q-.017,q+.017,"r"),B.box(c,7.7,8.05,0,.13,q-.4,q+.4,"br"),B.box(f,7.712,8.05,.13,.152,q-.385,q+.385,"br"),!!Q)for(let Z=1;Z<x.length;Z++){let le=x[Z-1],oe=x[Z],ce=Math.hypot(oe.x-le.x,oe.y-le.y),ge=Math.max(1,Math.round(ce/.42));for(let Te=0;Te<ge;Te++){let N=(Te+.16)/ge,P=(Te+.84)/ge;if(le.y+(oe.y-le.y)*N<.3)continue;let[W,te]=ie(le),[de,z]=ie(oe);for(let ae of[-1,1]){let se=(K,J)=>{let ue=W+(de-W)*K,fe=te+(z-te)*K,Ae=le.nx+(oe.nx-le.nx)*K,Me=le.ny+(oe.ny-le.ny)*K;return[le.x+(oe.x-le.x)*K+J*ue*Ae,le.y+(oe.y-le.y)*K+J*ue*Me,q+ae*(.268*fe+.006)]},ee=.1/ce;B.face(v,se(N,.17),se(P,.17),se(P+ee,.235),se(N+ee,.235),[0,0,ae])}}}}let D=[[0,0],[.02,.3],[.09,.58],[.24,.82],[.5,1]];function k(B,q,Q,ie){let Z=(Q-q)/ie,le=.28,oe=.27,ce=m(2.6,3021586);for(let ge=0;ge<3;ge++){let Te=7.98-ge*oe,N=Te-oe,P=3.2+ge*le,W=P+le,te=z=>Te-oe*(1-Math.sqrt(Math.max(0,1-z*z))),de=ge%2?ie+1:ie;for(let z=0;z<de;z++){let ae=q+(z-ge%2/2)*Z;for(let se of[0,1]){let ee=K=>Math.min(Q,Math.max(q,ae+(se?1-K:K)*Z));if(!(Math.abs(ee(0)-ee(.5))<1e-6)){for(let K=1;K<D.length;K++){let[J,ue]=D[K-1],[fe,Ae]=D[K],Me=P+ue*le*.93,Pe=P+Ae*le*.93;B.face(ce,[N,Me,ee(J)],[N,Pe,ee(fe)],[te(Ae),Pe,ee(.5)],[te(ue),Me,ee(.5)],[-1,.2,0],[1,1,.5,.5],[.06,.06,(1-Ae)**2,(1-ue)**2]),B.face(o,[N,Me,ee(J)],[N,Pe,ee(fe)],[N,W,ee(fe)],[N,W,ee(J)],[-1,0,0],[.7,.7,1,1]);let $=ye=>ye-.055*(1-ye);J&&B.face(u,[N-.004,Me,ee(J)],[N-.004,Pe,ee(fe)],[N-.004,Pe+.016,ee($(fe))],[N-.004,Me+.008,ee($(J))],[-1,0,0])}B.face(ce,[N,P,ee(0)],[Te,P,ee(.5)],[Te,P,ee(0)],[Te,P,ee(0)],[0,-1,0],.8,[.1,.5,.3,.3]),!se&&ee(0)>q&&B.box(f,N-.012,N+.016,P-.02,P+.03,ee(0)-.012,ee(0)+.012,"r")}}}}}function U(B,q,Q,ie,Z){k(B,q,Q,ie),B.box(o,7.1,8.42,4.04,4.16,q,Q,"r"),B.box(f,7.088,7.1,4.16-.034,4.16-.012,q,Q,"r"),B.box(u,7.088,7.1,4.052,4.064,q,Q,"r");let oe=Math.max(2,Math.round((Q-q)/.82));for(let P=0;P<=oe;P++){let W=q+.05+(Q-q-.1)*P/oe;B.rod(c,[7.16,4.16,W],[7.16,4.16+.92,W],.015,6),B.box(u,7.125,7.195,4.16,4.16+.04,W-.035,W+.035,"b"),P&&P%2&&B.box(h,7.078,7.09,4.082,4.108,W-.12,W+.12,"r")}for(let[P,W,te]of[[.92,.024,f],[.62,.011,u],[.32,.011,u]])B.rod(te,[7.16,4.16+P,q+.03],[7.16,4.16+P,Q-.03],W,6);B.face(a,[8.34,4.16,q],[8.34,4.16,Q],[8.34,6.4,Q],[8.34,6.4,q],[-1,0,0]);let ce=Math.max(2,Math.round((Q-q)/.8));for(let P=1;P<ce;P++){let W=q+(Q-q)*P/ce;Math.abs(W-Z)>.55&&B.box(o,8.28,8.34,4.16,6.2,W-.03,W+.03,"rb")}let ge=sp(.36,1.72),Te=m(1),N=P=>.06+.78*(P/1.72)**2;for(let P of[-1,1])for(let W=1;W<ge.length;W++){let te=ge[W-1],de=ge[W],z=(ae,se,ee)=>[se,4.16+ae.y+ee*(ae.x?ae.ny:1),Z+P*(ae.x+(ae.x?ee*ae.nx:0))];for(let[ae,se]of W===ge.length-1?[[0,.33],[.33,.66],[.66,1]]:[[0,1]]){let ee={...te,y:de.y+(te.y-de.y)*se},K={...de,y:de.y+(te.y-de.y)*ae};B.face(Te,z(ee,8.33,0),z(K,8.33,0),[8.33,4.16+K.y,Z],[8.33,4.16+ee.y,Z],[-1,0,0],.5,[N(ee.y),N(K.y),N(K.y)*1.25,N(ee.y)*1.25])}B.face(u,z(te,8.3,0),z(de,8.3,0),z(de,8.3,.06),z(te,8.3,.06),[-1,0,0])}for(let P of[Z-.18,Z,Z+.18])B.box(a,8.29,8.33,4.16,4.16+1.66,P-.01,P+.01,"rb");B.box(a,8.29,8.33,4.16+.82,4.16+.85,Z-.36,Z+.36,"r"),B.face(s,[5.95,5.36,q],[5.95,5.36,Q],[8.42,6.34,Q],[8.42,6.34,q],[0,-1,0],.35)}function G(){S.box(s,7.99,8.42,3.2,6.4,-3.99,-3.45,"rl"),S.face(s,[8.42,3.2,-7.42],[8.42,3.2,-3.4],[8.42,6.42,-3.4],[8.42,6.42,-7.42],[-1,0,0],.5),S.face(a,[7.47,3.2,-7.36],[8.42,3.2,-7.36],[8.42,6.42,-7.36],[7.47,6.42,-7.36],[0,0,1],.7),S.face(s,[0,6.42,-7.4],[8.42,6.42,-7.4],[8.42,6.42,-3.4],[0,6.42,-3.4],[0,-1,0],.5),w.face(s,[0,6.42,-3.5],[8.42,6.42,-3.5],[8.42,6.42,3.84],[0,6.42,3.84],[0,-1,0],.5),w.face(s,[8.42,0,-3.99],[8.42,0,3.84],[8.42,6.42,3.84],[8.42,6.42,-3.99],[-1,0,0],.5),w.face(s,[7.98,3.2,1.45],[8.42,3.2,1.45],[8.42,3.2,3.84],[7.98,3.2,3.84],[0,-1,0],.5);for(let Q of[1.46,1.98])w.box(a,7.95,8.42,0,6.4,Q-.012,Q+.012,"rtb");let B=[],q=[];for(let Q of _){let[ie,Z]=T(Q,M.width,0);B.push([ie,Z,-6.52,0,0,1]),q.push([ie+(8.42-ie)*Q.nx,Z+(6.42-Z)*Q.ny,-6.52,0,0,1])}S.strip(s,B.slice(0,26),q.slice(0,26),.5)}function F(B,q,Q,ie,Z){for(let[ce,ge]of ie)for(let Te=0;Te<Z;Te++){let N=q+(Q-q)*Te/Z,P=q+(Q-q)*(Te+1)/Z,W=(z,ae,se=0)=>[z,b(z)+se,ae],te=(z,ae)=>[W(ce+z,N+z,ae),W(ge-z,N+z,ae),W(ge-z,P-z,ae),W(ce+z,P-z,ae)],de=[[te(0,0),te(.1,0),o,1],[te(.1,0),te(.114,.004),f,.8],[te(.114,.004),te(.15,.06),a,.8],[te(.15,.06),te(.24,.06),o,.7],[te(.24,.06),te(.27,.11),a,.5]];for(let[z,ae,se,ee]of de)for(let K=0;K<4;K++)B.face(se,z[K],z[(K+1)%4],ae[(K+1)%4],ae[K],[0,-1,0],ee);B.face(a,...te(.27,.11),[0,-1,0],.8)}let le=b(5.85);B.box(o,5.74,5.98,le-.2,le+.12,q,Q,"tfk"),B.box(f,5.728,5.74,le-.17,le-.15,q,Q,"rfk"),B.box(u,5.76,5.96,le-.214,le-.2,q,Q,"tfk");let oe=Math.round((Q-q)/.95);for(let ce=0;ce<oe;ce++){let ge=q+(Q-q)*(ce+.5)/oe;B.box(h,5.835,5.885,le-.222,le-.213,ge-.11,ge+.11,"t")}}function O(B,q,Q,ie,Z,le,oe=a){let ce=new bt([[Q,0],[ie,0],[ie,Z],[Q,Z]].map(P=>new Ee(...P)));for(let P of le)ce.holes.push(new Bn(P.map(W=>new Ee(...W))));let ge=new Pr(ce),Te=ge.attributes.position,N=ge.index;for(let P=0;P<N.count;P+=3){let[W,te,de]=[0,1,2].map(z=>{let ae=N.getX(P+z);return[q,Te.getY(ae),Te.getX(ae)]});B.face(oe,W,te,de,de,[-1,0,0])}ge.dispose()}function Y(B,q,Q,ie,Z=.12){let le=sp(Q,ie-Z),oe=le.map(P=>[q+P.x,Z+P.y]).concat(le.slice(1).reverse().map(P=>[q-P.x,Z+P.y]));for(let P of[-1,1])for(let W=1;W<le.length;W++){let te=le[W-1],de=le[W],z=(ae,se,ee=0)=>[se,Z+ae.y+ee*(ae.x?ae.ny:1),q+P*(ae.x+(ae.x?ee*ae.nx:0))];B.face(o,z(te,7.98),z(de,7.98),z(de,8.32),z(te,8.32),[-1,-j(te),-P*j(te)],[1,1,.4,.4]),B.face(f,z(te,7.972),z(de,7.972),z(de,7.972,.022),z(te,7.972,.022),[-1,0,0]),B.face(u,z(te,7.975,.05),z(de,7.975,.05),z(de,7.975,.062),z(te,7.975,.062),[-1,0,0])}let ce=[0,.12,.3,.6,1.05,1.7,ie-Z],ge=m(4.6,2758411),Te=P=>1.5*Math.exp(-2.1*P);for(let P=1;P<ce.length;P++)for(let W of[-1,1]){let te=ce[P-1],de=ce[P];B.face(ge,[8.32,Z+te,q],[8.32,Z+te,q+W*Q],[8.32,Z+de,q+W*Q],[8.32,Z+de,q],[-1,0,0],[.7,.3,.3,.7],[Te(te),.35*Te(te),.35*Te(de),Te(de)])}B.box(f,8.306,8.32,Z+.3,1.84,q-.008,q+.008,"r");let N=(P,W,te)=>[8.318-te,2.02+W,q+P];B.strap(f,Oi(8,.13,0,0,Math.PI/8),!0,N,.018,.02);for(let P of[0,Math.PI/4])B.strap(u,Oi(4,.118,0,0,P),!0,N,.014,.014+.004*P);return B.box(u,7.965,8.3,Z,Z+.045,q-Q,q+Q,"rb"),B.box(h,7.95,7.972,Z+.155,Z+.195,q-Q*.74,q+Q*.74,"r"),B.box(a,7.955,8.02,Z+.045,Z+.14,q-Q,q+Q,"rb"),oe}let j=B=>B.ny>.02?B.ny:.02;function re(){let ie=Array.from({length:48},(N,P)=>{let W=P*Math.PI/24;return[-5.73+1.52*Math.cos(W),1.52+1.515*Math.sin(W)]});O(S,7.98,-7.44,-3.98,3.2,[ie]),S.turned([{x:7.98,r:1.7},{x:7.95,r:1.69,m:u},{x:7.95,r:1.665,m:f},{x:7.965,r:1.655,m:s,shade:.5},{x:7.965,r:1.635,m:s,shade:.5},{x:7.87,r:1.625,m:u},{x:7.845,r:1.6,m:f},{x:7.845,r:1.575,m:f},{x:7.862,r:1.56,m:s,shade:.5},{x:7.862,r:1.47,m:l},{x:7.845,r:1.455,m:f},{x:7.85,r:1.43,m:f},{x:7.9,r:1.415,m:u},{x:7.965,r:1.415,m:s,shade:.4},{x:7.965,r:1.32,m:s,shade:.3}],1.52,-5.73,56);for(let N=0;N<16;N++){let P=(N+.5)*Math.PI/8,W=1.52+1.515*Math.sin(P),te=-5.73+1.515*Math.cos(P);W<.03||S.rod(f,[7.862,W,te],[7.846,W,te],.021,6,!0)}let Z=12,le=7,oe=4,ce=m(1.1,8014370);for(let N=0;N<Z;N++){let P=(z,ae)=>{let se=(N+z*1.02)*2*Math.PI/Z+.95*ae,ee=1.41-.27*ae**.8-.075*z;return[7.95+1.15*ae,1.52+ee*Math.sin(se),-5.73+ee*Math.cos(se),se]},W=(z,ae)=>{let se=P(z,ae),ee=P(z+.02,ae),K=P(z,ae+.02),J=[ee[0]-se[0],ee[1]-se[1],ee[2]-se[2]],ue=[K[0]-se[0],K[1]-se[1],K[2]-se[2]],fe=[J[1]*ue[2]-J[2]*ue[1],J[2]*ue[0]-J[0]*ue[2],J[0]*ue[1]-J[1]*ue[0]],Me=(fe[1]*Math.sin(se[3])+fe[2]*Math.cos(se[3])>0?-1:1)/Math.hypot(...fe);return[se[0],se[1],se[2],fe[0]*Me,fe[1]*Me,fe[2]*Me]};for(let z=0;z<oe;z++){let ae=z/oe,se=(z+1)/oe,ee=[],K=[];for(let J=0;J<=le;J++)ee.push(W(ae,J/le)),K.push(W(se,J/le));S.strip(z===oe-1?f:u,ee,K,.45+.5*ae,.45+.5*se)}let te=[],de=[];for(let z=0;z<=le;z++){let ae=z/le,se=P(1,ae),ee=se[3],K=[0,Math.cos(ee),-Math.sin(ee)];te.push([se[0],se[1],se[2],...K]);let J=1.41-.27*ae**.8+.004;de.push([se[0],1.52+J*Math.sin(ee),-5.73+J*Math.cos(ee),...K])}S.strip(ce,te,de,.9)}let ge=N=>-.82*ht.smoothstep(N,8.6,14.6),Te=[{x:9.1,r:1.14,z:ge(9.1)}];for(let N=0;N<7;N++){let P=9.28+N*.86,W=.92**N,te=.8**N,de=(z,ae,se,ee=1)=>Te.push({x:P+z,r:ae,m:se,z:ge(P+z),shade:ee});de(0,1.15,a,.5*W),de(.02,1.04,u,W),de(.03,1.02,f,W),de(.16,1.02,u,.7*W),de(.18,1.06,s,.4),de(.185,1.1,m(3.2*te),1),de(.2,1.15,s,.5),Te.push({x:P+.56,r:1.15,m:m(4.4*te,3350543),z:ge(P+.56),shade:.4*W,lit:[1,.1]})}Te.push({x:15.3,r:1.1,m:s,z:ge(15.3),shade:.3},{x:15.3,r:.62,m:a,z:ge(15.3),shade:.5},{x:15.3,r:.57,m:d,z:ge(15.3)},{x:15.3,r:.01,m:s,z:ge(15.3),shade:.5}),S.turned(Te,1.52,-5.73,40);for(let N=0;N<8;N++){let P=9+N*.78,W=P+.78,te=-5.73+ge(P),de=-5.73+ge(W),z=.78;S.face(a,[P,z,te-.86],[W,z,de-.86],[W,z,de+.86],[P,z,te+.86],[0,1,0],.9-.08*N);for(let ae of[-1,1])S.face(m(1.5*.82**N),[P,z+.004,te+ae*.62],[W,z+.004,de+ae*.62],[W,z+.004,de+ae*.65],[P,z+.004,te+ae*.65],[0,1,0])}S.face(u,[9,.6,-5.73-.86],[9,.78,-5.73-.86],[9,.78,-5.73+.86],[9,.6,-5.73+.86],[-1,0,0])}function he(){let B=[-2.96,.96].map(q=>Y(w,q,.33,2.72));O(w,7.98,-3.46,1.46,3.2,B);for(let q of[-3.42,-2.5,.5,1.42])w.box(o,7.94,7.98,0,3.2,q-.03,q+.03,"rb")}function X(){w.face(s,[8.4,0,1.98],[8.4,0,3.66],[8.4,3.2,3.66],[8.4,3.2,1.98],[-1,0,0]),w.face(a,[7.98,0,3.66],[8.4,0,3.66],[8.4,3.2,3.66],[7.98,3.2,3.66],[0,0,-1],[1,.4,.4,1]),w.box(o,7.93,8.4,0,.3,1.98,3.66,"rb"),w.box(f,7.922,7.93,.262,.278,1.98,3.66,"r"),[[2.2,.07,c],[2.4,.05,u],[2.55,.05,u],[3.38,.085,c]].forEach(([Q,ie,Z])=>{w.rod(Z,[8.2,.3,Q],[8.2,3.2,Q],ie,10);for(let le of[.5,1.5,2.5])w.rod(f,[8.2,le,Q],[8.2,le+.035,Q],ie+.014,10,!0)});for(let Q=0;Q<13;Q++){let ie=.62+Q*.17;w.face(a,[8.1,ie,2.72],[8.1,ie,3.2],[8.3,ie+.13,3.2],[8.3,ie+.13,2.72],[-1,1,0],[.9,.9,.15,.15])}for(let Q of[2.7,3.22])w.box(c,8.06,8.32,.5,2.86,Q-.02,Q+.02,"rb");w.box(u,7.915,7.93,.1,.2,2.5,3.14,"r"),w.box(h,7.905,7.916,.13,.17,2.58,3.06,"r")}function ne(){w.box(a,4.5,8.4,0,5.52,3.835,4.165,"bt"),w.box(a,0,8.4,5.5,6.34,3.835,4.165,"tl");let B=[];for(let ce=0;ce<=10;ce++){let ge=Math.PI/2*(1-ce/10);B.push({x:3.94+.584*Math.cos(ge),y:4.94+.584*Math.sin(ge),nx:Math.cos(ge),ny:Math.sin(ge)})}for(let ce=1;ce<=B.length-1;ce++){let ge=B[ce-1],Te=B[ce];for(let N of[-1,1])w.face(a,[ge.x,ge.y,4+N*.165],[Te.x,Te.y,4+N*.165],[4.6,5.6,4+N*.165],[4.6,5.6,4+N*.165],[0,0,N])}let q=[{x:0,y:5.524,nx:0,ny:1},...B,{x:4.524,y:0,nx:1,ny:0}];w.sweep(q,4,[[.03,0],[.03,.05,s],[.01,.066,u],[.01,.08,d],[0,.096,f],[.004,.18,o],[.03,.232,c],[.034,.244,f],[.052,.244,f],[.066,.23,s],[.09,.23,s],[.1,.246,u],[.27,.246,o],[.29,.22,f],[.3,.16,s]]);let Q=3.72,ie=sp(1.02,4.25),Z=6.42;w.face(o,[4.8,0,3.835],[4.8,5.5,3.835],[8,5.5,3.835],[8,0,3.835],[0,0,-1],.8);for(let ce of[-1,1])for(let ge=1;ge<ie.length;ge++){let Te=ie[ge-1],N=ie[ge],P=(W,te,de)=>[Z+ce*(W.x+(W.x?te*W.nx:0)),.16+W.y+te*(W.x?W.ny:1),de];w.face(a,P(Te,0,3.83),P(N,0,3.83),P(N,.09,Q),P(Te,.09,Q),[0,0,-1],[.5,.5,1,1]),w.face(f,P(Te,.09,Q),P(N,.09,Q),P(N,.112,Q),P(Te,.112,Q),[0,0,-1]),w.face(o,P(Te,.112,Q),P(N,.112,Q),P(N,.22,Q+.03),P(Te,.22,Q+.03),[0,0,-1]),w.face(a,P(Te,0,3.832),P(N,0,3.832),[Z,.16+N.y,3.832],[Z,.16+Te.y,3.832],[0,0,-1],[.5,.5,1,1])}let le=(ce,ge,Te)=>[Z+ce,2.55+ge,3.83-Te],oe=[[-.62,-1.9],[.62,-1.9],[.62,.62],[0,1.18],[-.62,.62]];w.strap(f,oe,!0,le,.02,.02),w.strap(u,oe.map(([ce,ge])=>[ce*.9,ge*.96]),!0,le,.012,.012),w.weave(f,Gc(Vc([{points:Oi(8,.5),reach:3}],1.12)),le,.03,.026,.01),w.strap(u,Oi(8,.56),!0,le,.02,.02),w.box(u,Z-.045,Z+.045,.95,1.85,3.8,3.832,"f"),w.box(h,Z-.014,Z+.014,1.02,1.78,3.788,3.8,"f"),w.box(o,4.85,8,0,.16,3.66,3.835,"fb"),w.box(f,4.85,8,.16,.176,3.67,3.835,"fb");for(let ce=0;ce<=4;ce++){let ge=ce*.87-.305,Te=ce*.87+.305;w.box(s,Math.max(0,ge-.05),Te+.05,5.93,6.05,3.78,3.835,"f"),w.box(ce?g:h,Math.max(0,ge),Te,5.974,6.008,3.765,3.78,"f")}}function ve(){let Z=[0,-1,0],le=(z,ae,se)=>[z,6.24-se,-1+ae],oe=(z,ae)=>[z*Math.cos(ae*2*Math.PI/64),z*Math.sin(ae*2*Math.PI/64)],ce=new bt([[-2.3,-2.46],[2.3,-2.46],[2.3,2.46],[-2.3,2.46]].map(z=>new Ee(...z)));ce.holes.push(new Bn(Array.from({length:64},(z,ae)=>new Ee(...oe(2.24,ae)))));let ge=new Pr(ce),Te=ge.attributes.position;for(let z=0;z<ge.index.count;z+=3){let[ae,se,ee]=[0,1,2].map(K=>{let J=ge.index.getX(z+K);return[Te.getX(J),6.05,-1+Te.getY(J)]});A.face(a,ae,se,ee,ee,Z)}ge.dispose();let N=z=>{for(let ae=1;ae<z.length;ae++){let[se,ee]=z[ae-1],[K,J,ue,fe]=z[ae],Ae=K-se,Me=J-ee,Pe=Math.hypot(Ae,Me),$=[],ye=[];for(let Ie=0;Ie<=64;Ie++){let[Be,Re]=oe(1,Ie),Se=[Be*Me/-Pe,Ae/Pe,Re*Me/-Pe];$.push([se*Be,ee,-1+se*Re,...Se]),ye.push([K*Be,J,-1+K*Re,...Se])}A.strip(ue,$,ye,fe??1)}};N([[2.3,6.05],[2.29,5.98,u],[2.25,5.96,f],[2.21,5.98,f],[2.19,6.03,s,.5],[2.17,6.03,d],[2.15,6,f],[2.12,6,f],[2.1,6.05,u],[2.1,6.24,a,.6],[1.2,6.24,l,.6],[.5,6.24,l,1]]);let P=Oi(16,2.09/Math.cos(Math.PI/16));A.weave(f,Gc(Vc([{points:P,reach:5}],1.1)),le,.062,.06,.024);let W=Oi(16,1,0,0,Math.PI/16);A.weave(u,Gc(Vc([{points:W,reach:4}],1)),le,.036,.04,.014);let te=m(.24);for(let z=0;z<16;z++){let ae=z*Math.PI/8,se=1.8*Math.cos(ae),ee=1.8*Math.sin(ae),K=Oi(8,.074,se,ee,ae);A.strap(u,K,!0,le,.02,.034),A.face(te,...[1,3,5,7].map(J=>le(...K[J],.012)),Z)}N([[.52,6.24],[.5,6.24-.07,u],[.46,6.24-.1,f],[.43,6.24-.09,f],[.4,6.24-.02,s,.5],[.33,6.24-.02,s,.5],[.31,6.24-.16,u],[.27,6.24-.19,f],[.24,6.24-.18,f]]);let de=[];for(let z of[.24,.13,.001])de.push(Array.from({length:25},(ae,se)=>{let ee=se*Math.PI/12;return[z*Math.cos(ee),6.24-.18+.05*(z/.24)**2,-1+z*Math.sin(ee),0,-1,0]}));A.strip(m(3),de[0],de[1],1,1,.2,.6),A.strip(m(3),de[1],de[2],1,1,.6,1)}G(),E(),C(),I(),re(),U(S,-7.3,-3.99,10,-5.45),F(S,-6.45,-3.99,[[0,1.95],[1.95,3.9],[3.9,5.85]],2),L(S,-3.72,!0),he(),U(w,-3.45,1.45,15,-1),F(w,-3.45,1.45,[[2.3,4.05],[4.05,5.85]],4),L(w,1.72,!1),U(w,1.99,3.7,5,2.86),F(w,1.99,3.84,[[0,1.95],[1.95,3.9],[3.9,5.85]],1),X(),ne(),ve();for(let[B,q,Q]of[["window",R],["bow",S,!0],["stern",w,!0],["rosette",A]]){let ie=q.finish();for(let Z of Q?[1,-1]:[1]){let le=new Ve(ie,i);le.name="Gallery \u2022 "+B,le.scale.x=Z,le.receiveShadow=!0,e.add(le)}}n.add(e);let we=new Ne(.05,.1,.24),xe=new Ne(.2,.25,.42),Ce=new Ne(1.15,.62,.26),ke=new Ne(.34,.17,.06);return e.update=(B,{dawn:q,alert:Q,homing:ie=0})=>{let Z=Math.max(0,2*q-1);t.service.value=1-.86*Q-.15*Z,t.siren.value=Q,t.homing.value=ie,t.daylight.value=.3+.8*Z,q<.5?t.skylight.value.lerpColors(we,xe,2*q):t.skylight.value.lerpColors(xe,Ce,Z),t.bounce.value.copy(ke).multiplyScalar(Z)},e.update(0,{dawn:.5,alert:0}),e}var je=Math.PI,Xt=V,{lerp:Ze,clamp:ci,smoothstep:fn}=ht,Pu=40,ap=null;function XM(){if(ap)return ap;let n=512,e=20,t=new Uint8Array(n*n*2),i=83,r=()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296,s=Float32Array.from({length:e*e*2},()=>.12+.76*r());for(let a=0;a<n;a++){let c=58*r(),l=a*2*je/n;for(let f=0;f<n;f++){let u=81,d=81,h=f*e/n,g=a*e/n;for(let _=Math.floor(h)-1;_<=Math.floor(h)+1;_++)for(let y=Math.floor(g)-1;y<=Math.floor(g)+1;y++){let x=2*((_+e)%e+e*((y+e)%e)),b=h-_-s[x],M=g-y-s[x+1],T=b*b+M*M;T<u?(d=u,u=T):T<d&&(d=T)}let v=f*2*je/n,m=.5+.5*Math.sin(v+1.7*Math.sin(l))*Math.cos(2*l+Math.sin(3*v)),p=2*(a*n+f);t[p]=255-c-26*r(),t[p+1]=255-255*Math.max(0,1-(Math.sqrt(d)-Math.sqrt(u))*15)*(.12+.88*m*m)}}let o=new qt(t,n,n,lr);return o.wrapS=o.wrapT=kt,o.generateMipmaps=!0,o.minFilter=Ft,o.magFilter=St,o.anisotropy=4,o.needsUpdate=!0,ap=o,o}function P1(n){let e=Array.from({length:Pu},()=>new nt),t=Array.from({length:Pu},()=>new nt),i={};return Object.entries(n).forEach(([r,[s,o,a,c=0,l=0,f=0]],u)=>{let{r:d,g:h,b:g}=new Ne(s);e[u].set(d,h,g,f),t[u].set(o,a,c,l),i[r]=u}),{slot:i,paint:e,trait:t}}var YM=st.lights_fragment_begin.replace("#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )","#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct ) && !defined( BAY )").replace("getDirectionalLightInfo( directionalLight, directLight );",`getDirectionalLightInfo( directionalLight, directLight );
    #ifdef BAY
      directLight.color *= doorway( directLight.direction );
    #endif`),ZM=`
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
`,$M=`
  #include <begin_vertex>
  #ifdef TURNS
    transformed.xy = hub() + turned(transformed.xy - hub());
  #endif
`;function KM(n){n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
    ${ZM}
    uniform vec4 paint[${Pu}], trait[${Pu}];
    varying vec4 vPaint, vTrait;
    varying vec3 vTone, vSpot;
    varying vec2 vGrain;
  `).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
    #ifdef TURNS
      objectNormal.xy = turned(objectNormal.xy);
    #endif
  `).replace("#include <begin_vertex>",$M).replace("#include <fog_vertex>",`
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
  `).replace("#include <lights_fragment_begin>",`${YM}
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
  `)}function L1(n,e,{bay:t=!1,overlay:i=null,turns:r=0}={}){let s=new ft(i?{transparent:!0,depthWrite:!1}:{});return t&&(s.defines.BAY=""),i&&(s.defines.OVERLAY=""),r&&(s.defines.TURNS=r),s.grain=i||XM(),s.onBeforeCompile=o=>{Object.assign(o.uniforms,e,{paint:{value:n.paint},trait:{value:n.trait},grain:{value:s.grain}}),KM(o)},s}var JM=(()=>{let n=[],e=[];for(let s=0;s<8;s++)n.push([s&1?1:-1,s&2?1:-1,s&4?1:-1]);let t=(s,o)=>n[s].map((a,c)=>a*(c===o?1:.8));function i(...s){let[o,a,c]=s.map(([f,u])=>new Xt(...t(f,u)));a.clone().sub(o).cross(c.clone().sub(o)).dot(o)<0&&s.reverse(),e.push(...s.map(([f,u])=>3*f+u))}function r(s,o,a,c){i(s,o,a),i(o,c,a)}for(let s=0;s<3;s++){let o=1<<(s+1)%3,a=1<<(s+2)%3,c=1<<s;for(let u of[0,c])r([u,s],[u+o,s],[u+a,s],[u+o+a,s]);let l=(s+1)%3,f=(s+2)%3;for(let u of[0,o,a,o+a])r([u,l],[u,f],[u+c,l],[u+c,f])}for(let s=0;s<8;s++)i([s,0],[s,1],[s,2]);return e})(),ct=(n,e,t)=>Array.from({length:t+1},(i,r)=>n+(e-n)*r/t);function fa(n,e){let t=n.length,i=new Float64Array(t),r=new Float64Array(t);for(let s=1;s<t-1;s++){let o=n[s]-n[s-1],a=n[s+1]-n[s],c=6*((e[s+1]-e[s])/a-(e[s]-e[s-1])/o),l=2*(o+a)-o*r[s-1];r[s]=a/l,i[s]=(c-o*i[s-1])/l}for(let s=t-2;s>0;s--)i[s]-=r[s]*i[s+1];return s=>{let o=0;for(;o<t-2&&s>n[o+1];)o++;let a=n[o+1]-n[o],c=ci((s-n[o])/a,0,1),l=1-c;return l*e[o]+c*e[o+1]+((l**3-l)*i[o]+(c**3-c)*i[o+1])*a*a/6}}function D1(n){let e=[],t={frame:new Oe,bake:null,axle:0},i=new Xt,r=new Xt;function s(_,y,{at:x=null,spin:b=null,matrix:M=null,shade:T=1,lamp:R=1,fine:S=0}={}){let w=n.slot[_];if(w===void 0)throw new RangeError("Unknown finish "+_);y.index||y.setIndex([...Array(y.attributes.position.count).keys()]);let A=new Oe;if(b&&A.makeRotationFromEuler(new Qt(...b)),M&&A.multiply(M),x&&A.setPosition(...x),A.premultiply(t.frame),y.applyMatrix4(A),A.determinant()<0){let{array:L}=y.index;for(let D=0;D<L.length;D+=3)[L[D],L[D+1]]=[L[D+1],L[D]]}let{position:E,normal:C}=y.attributes,I=new Uint8Array(E.count*4);for(let L=0;L<E.count;L++){let D=typeof T=="number"?T:T[L],k=typeof R=="number"?R:R[L];if(t.bake){let[U,G]=t.bake(i.fromBufferAttribute(E,L),r.fromBufferAttribute(C,L));D*=U,k*=G}I.set([w,255*ci(D,0,1),255*ci(k,0,1),S||t.axle],4*L)}y.setAttribute("tone",new et(I,4,!0));for(let L of Object.keys(y.attributes))["position","normal","uv","tone"].includes(L)||y.deleteAttribute(L);e.push(y)}function o(_,y,x,b){let M=new Ye;return M.setAttribute("position",new Le(_,3)),M.setAttribute("normal",new Le(y,3)),M.setAttribute("uv",new Le(x,2)),M.setIndex(b),M}function a(_,y,x,b,M,T,R,S=.006,w){if(S<.004){let D=new dt(M,T,R),{uv:k,normal:U}=D.attributes;for(let G=0;G<k.count;G++)k.setXY(G,k.getX(G)*(U.getX(G)?R:M)+y,k.getY(G)*(U.getY(G)?R:T)+x+b);s(_,D,{at:[y,x,b],...w});return}let A=[M/2,T/2,R/2],E=Math.min(S,M*.45,T*.45,R*.45),C=[],I=[],L=[];for(let D=0;D<8;D++)for(let k=0;k<3;k++){let U=A.map((G,F)=>(D>>F&1?1:-1)*(F===k?G:G-E));C.push(...U),I.push(...[0,1,2].map(G=>G===k?Math.sign(U[G]):0)),L.push(...k===0?[U[2]+b,U[1]+x]:k===1?[U[0]+y,U[2]+b]:[U[0]+y,U[1]+x])}s(_,o(C,I,L,[...JM]),{at:[y,x,b],...w})}function c(_,y,x,{at:b=[0,0,0],axis:M=null,arc:T=2*je,...R}={}){let S=[],w=[],A=[],E=[],C=y.slice(1).map(([D,k],U)=>{let G=D-y[U][0],F=k-y[U][1],O=Math.hypot(G,F)||1;return[F/O,-G/O]}),I=0;C.forEach((D,k)=>{let U=[y[k],y[k+1]],G=[C[k-1],C[k+1]].map(Y=>{if(!Y||Y[0]*D[0]+Y[1]*D[1]<.74)return D;let j=Math.hypot(Y[0]+D[0],Y[1]+D[1]);return[(Y[0]+D[0])/j,(Y[1]+D[1])/j]}),F=S.length/3,O=Math.hypot(U[1][0]-U[0][0],U[1][1]-U[0][1]);for(let Y=0;Y<2;Y++)for(let j=0;j<=x;j++){let re=T*j/x,he=Math.sin(re),X=Math.cos(re);if(S.push(U[Y][0]*he,U[Y][1],U[Y][0]*X),w.push(G[Y][0]*he,G[Y][1],G[Y][0]*X),A.push(re*Math.max(U[0][0],U[1][0]),I+Y*O),j&&Y){let ne=F+x+1+j,ve=F+j;U[0][0]&&E.push(ve-1,ve,ne),U[1][0]&&E.push(ve-1,ne,ne-1)}}I+=O});let L=new Oe;M&&L.makeRotationFromQuaternion(new Lt().setFromUnitVectors(new Xt(0,1,0),new Xt(...M).normalize())),s(_,o(S,w,A,E),{matrix:L,at:b,...R})}function l(_,y,x,b,{sides:M=x<.03?8:x<.08?12:20,top:T=x,edge:R=Math.min(.006,b*.3,x*.3),axis:S,...w}={}){let A=b/2;c(_,x<.03?[[0,-A],[x,-A],[T,A],[0,A]]:[[0,-A],[x,-A],[T,A-R],[T-R,A],[0,A]],M,{at:y,axis:S,...w})}function f(_,y,x,b,M=[0,1,0],T){c(_,[[x,0],[x*.84,b],[0,b]],6,{at:y,axis:M,...T})}function u(_,y,x,b,M=b<.02?6:b<.05?8:14,T){let R=new Xt(...y),S=new Xt(...x).sub(R),w=S.length();c(_,[[b,0],[b,w]],M,{at:y,axis:S.toArray(),...T})}function d(_,y,x,{steps:b=6*y.length,sides:M=x<.02?6:8,swell:T=null,closed:R=!1,...S}={}){let w=new oi(y.map(k=>new Xt(...k)),R,"centripetal"),A=w.computeFrenetFrames(b,R),E=w.getLength(),C=[],I=[],L=[],D=[];for(let k=0;k<=b;k++){let U=w.getPointAt(k/b),G=x*(T?T(k/b,k):1);for(let F=0;F<=M;F++){let O=2*je*F/M,Y=A.normals[k].clone().multiplyScalar(Math.cos(O)).addScaledVector(A.binormals[k],Math.sin(O));if(C.push(...U.clone().addScaledVector(Y,G).toArray()),I.push(...Y.toArray()),L.push(E*k/b,O*x),k&&F){let j=k*(M+1)+F,re=j-M-1;D.push(re-1,re,j-1,re,j,j-1)}}}s(_,o(C,I,L,D),S)}function h(_,y,x,b,{plane:M="xy",at:T=[0,0,0],...R}={}){let S=new bn(new bt(y.map(([A,E])=>new Ee(A,E))),{depth:x-2*b,bevelEnabled:b>0,bevelSize:b,bevelThickness:b,bevelOffset:-b,bevelSegments:1,curveSegments:1});S.translate(0,0,b-x/2);let w=new Oe;M==="zy"&&w.set(0,0,1,0,0,1,0,0,1,0,0,0,0,0,0,1),M==="xz"&&w.set(1,0,0,0,0,0,1,0,0,1,0,0,0,0,0,1),s(_,S,{matrix:w,at:T,...R})}function g(_,y,x,b,{flip:M=!1,lift:T=0,normal:R=null,shade:S=1,uv:w=null,...A}={}){typeof x=="number"&&(x=ct(0,1,x)),typeof b=="number"&&(b=ct(0,1,b));let E=[],C=[],I=[],L=[],D=[],k=1e-4,U=new Xt,G=new Xt,F=new Xt,O=x.length,Y=x[0],j=x[O-1],re=b[0],he=b[b.length-1];b.forEach((X,ne)=>x.forEach((ve,we)=>{let xe=y(ve,X);if(R)F.set(...R(ve,X));else{let Ce=Math.max(Y,ve-k),ke=Math.min(j,ve+k),B=Math.max(re,X-k),q=Math.min(he,X+k);U.set(...y(ke,X)).sub(G.set(...y(Ce,X))),G.set(...y(ve,q)).sub(F.set(...y(ve,B))),F.crossVectors(G,U).normalize(),M&&F.negate()}if(E.push(xe[0]+T*F.x,xe[1]+T*F.y,xe[2]+T*F.z),C.push(F.x,F.y,F.z),I.push(...w?w(ve,X,xe):[xe[0]+xe[1],xe[2]+.37*xe[1]]),D.push(typeof S=="number"?S:S(ve,X,xe,F)),we&&ne){let Ce=ne*O+we,ke=Ce-O;M?L.push(ke-1,ke,Ce-1,ke,Ce,Ce-1):L.push(ke-1,Ce-1,ke,ke,Ce-1,Ce)}})),s(_,o(E,C,I,L),{shade:D,...A})}function v(_,y,{shade:x=null,...b}={}){let M=_.map(([R,S],w)=>{let A=L=>{let[D,k]=[_[L],_[L+1]],U=Math.hypot(k[0]-D[0],k[1]-D[1]);return[(k[1]-D[1])/U,(D[0]-k[0])/U]},E=A(Math.max(0,w-1)),C=A(Math.min(_.length-2,w)),I=1+E[0]*C[0]+E[1]*C[1];return[R,S,(E[0]+C[0])/I,(E[1]+C[1])/I]}),T=new Map;for(let R=0;R<y.length-1;R++){let[S,w,A]=y[R],[E,C]=y[R+1];if(!A)continue;T.has(A)||T.set(A,[[],[],[],[],[]]);let[I,L,D,k,U]=T.get(A);for(let G=1;G<M.length;G++){let F=I.length/3,O=0;for(let[re,he]of[M[G-1],M[G]].entries()){for(let[X,ne]of[[S,w],[E,C]])I.push(he[0]+X*he[2],he[1]+X*he[3],ne),D.push(O,X+ne),U.push(x?x(he[0],he[1],X,ne):1);re||(O=Math.hypot(M[G][0]-he[0],M[G][1]-he[1]))}let Y=new Xt(...I.slice(3*F,3*F+3)),j=new Xt(...I.slice(3*F+3,3*F+6)).sub(Y).cross(new Xt(...I.slice(3*F+6,3*F+9)).sub(Y)).normalize();for(let re=0;re<4;re++)L.push(j.x,j.y,j.z);k.push(F,F+1,F+2,F+1,F+3,F+2)}}for(let[R,[S,w,A,E,C]]of T)s(R,o(S,w,A,E),{shade:C,...b})}function m(_){let y=t.frame.clone();_(1),t.frame.multiply(new Oe().makeScale(-1,1,1)),_(-1),t.frame.copy(y)}function p(_,y){let x=new Ve(On(e),_);x.name=y;for(let b of e)b.dispose();return e=[],x}return Object.assign(t,{add:s,raw:o,block:a,lathe:c,drum:l,bolt:f,rod:u,hose:d,plate:h,patch:g,beam:v,both:m,take:p,last:()=>e[e.length-1]})}var hp=(n,e)=>fa(n.map(t=>t[0]),n.map(t=>t[e])),F1=[[6.63,.012,1.262,.01,0,.1,.016,1],[7.05,.172,1.3,.078,.012,.17,.135,1],[7.55,.365,1.36,.15,.07,.31,.235,.85],[8.05,.555,1.43,.222,.232,.47,.335,.62],[8.55,.735,1.505,.295,.43,.61,.43,.4],[9.05,.885,1.575,.352,.55,.69,.505,.24],[9.6,.965,1.64,.392,.55,.7,.545,.15],[10.3,.955,1.7,.4,.43,.63,.54,.12],[11.1,.86,1.77,.372,.295,.52,.47,.16],[11.9,.68,1.86,.312,.185,.42,.355,.3],[12.6,.44,1.965,.22,.095,.32,.23,.5],[13.28,.03,2.1,.02,.004,.2,.02,.8]],up=F1[0].slice(1).map((n,e)=>hp(F1,e+1)),[oo,B1]=up;function Kn(n,e){let[t,i,r,s,o,a,c]=up.map(f=>f(e));if(n<=je/2){let f=t*Math.sin(n),u=f/o;return[f,i+r*Math.cos(n)+(u<1?s*(1-u*u)**3:0),e]}let l=2*n/je-1;return[t*Ze(Math.sin(n),1-l,c),i-a*Ze(-Math.cos(n),l,c),e]}function k1(n,e=1){let i=new Xt,r=new Xt,s=new Xt;return(o,a)=>(i.set(...n(o+.001,a)).sub(s.set(...n(o-.001,a))),r.set(...n(o,a+.001)).sub(s.set(...n(o,a-.001))),r.cross(i).normalize().multiplyScalar(e).toArray())}var nr=k1(Kn),O1=(n,e)=>Kn(Iu(n,e),e)[0];function Iu(n,e){let t=.3,i=2.7;for(let r=0;r<26;r++){let s=(t+i)/2;Kn(s,e)[1]>n?t=s:i=s}return t}var Lu=[[1.3,1.79,8.98,12.14,.135],[1.72,1.852,9.16,12.12,.124],[2.24,1.905,9.39,12.08,.11],[2.82,1.945,9.63,12.04,.094],[3.4,1.995,9.86,11.99,.078],[3.94,2.08,10.1,11.93,.062],[4.4,2.22,10.37,11.83,.046],[4.74,2.42,10.68,11.7,.031],[4.93,2.64,11.02,11.56,.018],[4.985,2.83,11.36,11.44,.004]],z1=Lu.map(([n,e,t,i,r],s)=>[1.24+(n-1.3)*.9,e-.43-.018*s,t+(i-t)*.22,i-.1*(i-t),r*.84]);function U1(n){let e=n[0].map((i,r)=>fa(ct(0,1,n.length-1),n.map(s=>s[r]))),t=(i,r)=>{let[s,o,a,c,l]=e.map(h=>h(r)),f=(1-Math.cos(i))/2,d=10*(.2969*Math.abs(Math.sin(i/2))-.126*f-.3516*f*f+.2843*f**3-.1036*f**4);return[s,o+(c-a)*.1*f*(1-f)+Math.sign(Math.sin(i))*l*d,a+(c-a)*f]};return t.rows=n,t}function N1(n,e,t,i,r){let s=n(0,0)[2],o=n(je,0)[2],a=new Map;function c(f){let u=Math.round(f*1e6);if(a.has(u))return a.get(u);let d=(1-Math.cos(f))/2,h=new Xt(...n(f,0)),g=n(-f,0)[1],v=(h.y+g)/2,m=Ze(s-t,o+i,d),p=Ze(B1(m)+e,v,fn(m,s-.1,s+1.1)),_=(w,A)=>new Xt(...Kn(Iu(w,A),A)),y=Iu(p+(h.y-v)*1.25+r*Math.sin(f),m),x=new Xt(...Kn(y,m)),b=new Xt(...nr(y,m)),M=_(p,Ze(s+.4,o-.4,d)).sub(x),T=h.distanceTo(x)*1.15;M.addScaledVector(b,-M.dot(b)).normalize().multiplyScalar(T);let R=new Xt(...n(f,.004)).sub(h).normalize().multiplyScalar(T),S=[x,M,h,R];return a.set(u,S),S}function l(f,u){let[d,h,g,v]=c(f),m=u*u,p=m*u;return d.clone().multiplyScalar(2*p-3*m+1).addScaledVector(h,p-2*m+u).addScaledVector(g,3*m-2*p).addScaledVector(v,p-m).toArray()}return l.edge=f=>{let u=(f-s+t)/(o+i-s+t),d=Math.acos(1-2*ci(u,0,1));return u<=0||u>=1?je/2:Iu(c(d)[0].y,f)},l}var jM=[Lu,z1].map(n=>{let[e,t,i]=[2,3,1].map(r=>fa(n.map(s=>s[0]),n.map(s=>s[r])));return{lead:e,trail:t,rise:i,root:n[0][0],tip:n[n.length-1][0]}});function H1(n,e,t,i=.12){let r=Math.abs(n),s=1;t>6.6&&t<13.3&&e<B1(t)-.06&&(s*=fn(r,oo(t)-i,oo(t)+i*1.6));for(let{lead:o,trail:a,rise:c,root:l,tip:f}of jM){if(r>f+i||e>c(r)-.07)continue;let u=fn(t,o(r)-i,o(r)+i)*(1-fn(t,a(r)-i,a(r)+i));s*=1-u*fn(r,l-.9,l-.5)*(1-fn(r,f-i,f+i))}return s}function Du(n,e,t){let i=Math.max(e,0);if(n<1)return[i*n,t];if(n<3){let r=je/2*(2-n);return[i+t*Math.cos(r),t*Math.sin(r)]}if(n<5)return[i*(4-n),-t];if(n<7){let r=je/2*(n-6);return[-i-t*Math.cos(r),t*Math.sin(r)]}return[i*(n-8),t]}var xs=[0,...ct(1,3,6),4,...ct(5,7,6),8];function QM(n,e,t){n.bake=(M,T)=>{let R=H1(M.x,M.y,M.z);return[(.5+.5*fn(T.y,-1,.35))*(.62+.38*R),R]};let i=hp([[6.63,.006],[7.05,.034],[7.55,.046],[8.05,.05],[9.05,.052],[9.75,.085],[10.3,.15],[11.1,.195],[11.9,.165],[12.6,.1],[13.28,.008]],1),r=U1(Lu),s=N1(r,0,.4,.24,.15),o=hp([[6.63,.55],[7.05,.72],[7.55,.92],[8.05,1.06],[8.55,1.08],[9.05,1.04],[9.6,.98],[10.3,.87],[11.1,.8],[11.9,.8],[12.6,.84],[13.28,.9]],1),a=(M,T)=>T/Math.max(oo(M),.05),c=M=>Math.asin(Math.min(.9,i(M)/oo(M))),l=7.74,f=9.78,u=M=>{let T=ci((M-l)/(f-l),0,1),R=Math.asin(Math.min(.95,.8*up[4](M)/oo(M))),S=c(M)+a(M,.016);return S+Math.max(0,R-S)*Math.pow(4*T*(1-T),Ze(1.05,.42,Math.min(1,T*1.5)))},d=[...ct(0,1,9).map(M=>6.63+(l-6.63)*M**1.35),...ct(0,1,15).map(M=>Ze(l,f,(1-Math.cos(je*M))/2)).slice(1),...ct(f,13.28,12).slice(1)],h=d.map(M=>Math.min(o(M),s.edge(M)-a(M,.045))),g=h.map((M,T)=>(h[Math.max(0,T-1)]+2*M+h[Math.min(h.length-1,T+1)])/4),v=M=>{let T=Math.max(1,d.findIndex(R=>R>=M));return Ze(g[T-1],g[T],(M-d[T-1])/(d[T]-d[T-1]))},m=d.filter(M=>M>=l&&M<=f);function p(M,T,R,S,w,A=d,E={}){let C=(I,L)=>Ze(R(L),S(L),I);M.patch(T,(I,L)=>Kn(C(I,L),L),w,A,{normal:(I,L)=>nr(C(I,L),L),uv:(I,L,[D,k])=>[D+k,L],...E})}n.both(M=>{e.frame.makeScale(M,1,1);let T=C=>c(C)+a(C,.016),R=C=>C>l&&C<f?u(C)+a(C,.022)*Math.min(1,(u(C)-T(C))*12):T(C);p(n,"ivory",()=>0,c,3),p(n,"gold",c,T,1),p(n,"gold",u,R,1,m,{lift:.003}),p(n,"navy",R,v,5),p(n,"gold",v,C=>v(C)+a(C,.015),1),p(n,"ivory",C=>v(C)+a(C,.015),C=>je/2-a(C,.011),3),p(n,"gold",C=>je/2-a(C,.011),C=>je/2+a(C,.011),1);let S=ct(0,1,9),w=C=>je/2+a(C,.011),A=(C,I)=>Ze(w(I),je,C);M>0?p(n,"ivory",w,()=>je,S.length-1):tw(n,e,A,d,S);for(let[C,I,L]of[[7.38,1.02,3.1],[9.9,.98,1.5],[9.94,1.66,3.1],[11.35,.84,1.4],[12.2,.86,3.1]])n.patch("seam",Kn,ct(I,L,14),[C,C+.005],{normal:nr,lift:.0012,fine:5});for(let[C,I,L,D]of[[10.35,11,1.9,2.35],[7.55,7.86,1.86,2.4]]){for(let k of[L,D])n.patch("seam",Kn,[k,k+a(C,.005)],ct(C,I,6),{normal:nr,lift:.0012,fine:5});for(let k of[C,I])n.patch("seam",Kn,ct(L,D,5),[k,k+.005],{normal:nr,lift:.0012,fine:5});for(let k of[L+.06,D-.06])for(let U of[C+.04,I-.035])n.bolt("bare",Kn(k,U),.012,.004,nr(k,U))}p(e,"glass",T,u,7,m,{lamp:.56});let E=(C,I)=>{let L=Kn(C,I),D=nr(C,I);return L.map((k,U)=>k-.028*D[U])};n.patch("cabin",(C,I)=>E(C*T(I),I),2,m,{flip:!0,shade:.5}),n.patch("cabin",(C,I)=>E(Ze(u(I),1.5,C),I),3,m,{flip:!0,shade:(C,I)=>.25+.75*Math.exp(-6*(I-8.42)**2)})}),e.frame.identity(),ew(n);for(let[M,T]of[Lu,z1].entries()){let R=M?U1(T):r,S=k1(R,-1),w=M?N1(R,-.3,.2,.16,.085):s,A=ct(0,1,16).map(L=>1-(1-L)**1.25),E=L=>Ze(2.62,M?2.1:1.86,fn(L,.03,.4)),C=[["gold",()=>-.15,()=>.15,2],["ivory",()=>.15,E,6],["gold",E,L=>E(L)+.035,1],["navy",L=>E(L)+.035,()=>2.86,3],["gold",()=>2.86,()=>3.26,2],["ivory",()=>3.26,()=>2*je-.15,6]],I=C.map(([,L,D,k])=>ct(L(0),D(0),k));n.both(()=>{for(let[F,O,Y,j]of C){let re=(he,X)=>Ze(O(X),Y(X),he);n.patch(F,(he,X)=>R(re(he,X),X),j,A,{flip:!0,normal:(he,X)=>S(re(he,X),X),uv:(he,X,[ne,,ve])=>[ne,ve]})}for(let[F,O]of[["gold",I[0]],["ivory",[...I[1],...I[2].slice(1),...I[3].slice(1)]],["gold",I[4]],["ivory",I[5]]]){let Y=O.length-1,j=[O[0],O[Y]].map(re=>[re,Ze(re<1?0:re>4?2*je:je,re,.06)]);n.patch(F,(re,he)=>{let X=1-fn(he,0,.8),ne=Ze(j[0][0],j[0][1],X),ve=Ze(j[1][0],j[1][1],X);return w(Ze(ne,ve,(re-O[0])/(O[Y]-O[0])),he)},O,4,{flip:!0,uv:(re,he,[X,ne,ve])=>[X+ne,ve]})}let L=(F,O)=>n.patch("seam",R,F,O,{flip:!0,normal:S,lift:.0013,fine:5});for(let F of[.2,.44,.66])L(ct(.2,2.55-.5*F,6),[F,F+9e-4]),L(ct(3.3,2*je-.2,7),[F,F+9e-4]);L([2*je-2.12,2*je-2.112],ct(.03,.8,9));let[D,k,U,G]=T[T.length-1];n.lathe("beacon",[[0,-.05],[.012,-.03],[.016,0],[.012,.03],[0,.05]],10,{at:[D,k,(U+G)/2],axis:[0,0,1]})})}let _=[[9.98,.6,.078],[9.72,.632,.096],[9.55,.668,.124],[9.5,.69,.142],[9.53,.712,.156],[9.72,.73,.168],[10.4,.735,.172],[11.2,.7,.15],[11.85,.64,.112],[12,.622,.098],[11.98,.6,.084],[11.8,.57,.066]],y=[0,1,2].map(M=>fa(ct(0,1,_.length-1),_.map(T=>T[M]))),x=(M,T)=>{let[R,S,w]=y.map(C=>C(T)),[A,E]=Du(M,S-w,w);return[2.08+A,1.27+E,R]},b=M=>M/(_.length-1);n.both(()=>{n.patch("throat",x,xs,ct(0,b(2),5),{shade:(M,T)=>Ze(1,.05,ci(T/b(2),0,1)**.6)}),n.patch("gold",x,xs,ct(b(2),b(4.3),5)),n.patch("ivory",x,xs,ct(b(4.3),b(8),8),{uv:(M,T,[R,S,w])=>[R+S,w]}),n.patch("gold",x,xs,ct(b(8),b(10),4)),n.patch("throat",x,xs,ct(b(10),1,2),{shade:(M,T)=>ci((T-b(10))/b(1),.05,1)});for(let[M,T,R,S]of[[9.93,.52,.062,-1],[11.84,.5,.05,1]]){n.block("void",2.08,1.27,M-S*.02,1.2,R*2.5,.02);for(let w=-6;w<=6;w++)n.patch("ion",(A,E)=>[2.08+(w+S*(.4-.8*A))*T/6.4,1.27+R*1.35*(E-.5),M+S*.003],1,1,{lamp:0})}for(let M=-3;M<=3;M++)n.block("steel",2.08+M*.165,1.27,9.73,.01,.2,.22,0,{shade:.8});for(let M=0;M<6;M++)n.block("void",2.819,1.27,10.3+M*.12,.012,.13,.05,0,{spin:[.35,0,0]});n.patch("seam",(M,T)=>{let[R,S]=Du(M,.56,.1735);return[2.08+R,1.27+S,T]},xs,[10.86,10.865],{fine:5})}),cp(n,0,8.12,1.2,.2),cp(n,-1.95,10.55,1.12,.255),cp(n,1.95,10.55,1.12,.255),iw(n),rw(e,t),n.bake=null}function ew(n){let e=(i,r)=>ci(.25+.9*Math.exp(-5*(r-8.62)**2-2.5*(i-1.95)**2),0,1);n.patch("cabin",(i,r)=>[i*(O1(1.55,r)-.03),1.55,r],ct(-1,1,2),ct(7.95,9.76,8),{shade:.35}),n.patch("cabin",(i,r)=>{let s=Kn(i,9.76);return[s[0]*.96,Ze(1.55,s[1]-.03,r),9.74]},ct(-1.2,1.2,12),2,{shade:.4}),n.plate("cabin",[[-.6,1.55],[.6,1.55],[.46,1.84],[0,1.9],[-.46,1.84]],.05,.012,{at:[0,0,8.36],shade:.8}),n.hose("gold",[[-.48,1.83,8.385],[-.25,1.885,8.4],[0,1.905,8.405],[.25,1.885,8.4],[.48,1.83,8.385]],.008,{steps:12,sides:5});for(let[i,r,s]of[[-.3,1.73,.06],[-.13,1.77,.07],[.05,1.775,.075],[.24,1.75,.065]])n.lathe("gold",[[s-.01,0],[s,.006],[s-.004,.016]],18,{at:[i,r,8.386],axis:[0,0,1]}),n.lathe("dial",[[s-.012,.004],[0,.004]],14,{at:[i,r,8.386],axis:[0,0,1],shade:.55});n.rod("steel",[0,1.6,8.42],[0,1.78,8.56],.018),n.hose("ivory",[[-.15,1.86,8.56],[-.15,1.78,8.57],[-.05,1.765,8.575],[.05,1.765,8.575],[.15,1.78,8.57],[.15,1.86,8.56]],.015,{steps:14});let t=(i,r)=>{let s=[[8.74,1.745],[8.8,1.77],[9,1.745],[9.12,1.76],[9.18,1.86],[9.23,2.02],[9.28,2.16],[9.29,2.2]],o=i*(s.length-1),a=Math.min(s.length-2,Math.floor(o)),c=o-a;return[r,Ze(s[a][1],s[a+1][1],c),Ze(s[a][0],s[a+1][0],c)]};n.patch("leather",(i,r)=>{let[,s,o]=t(r,i),a=Math.abs(i)**3*6;return[i,s+a*.5,o-a*1.2*r]},ct(-.23,.23,8),14,{shade:(i,r,[,s,o])=>e(s,o)*(1-.35*Math.cos(i*60)**8)}),n.block("leather",0,1.69,8.96,.44,.1,.42,.03,{shade:.45}),n.block("dark",0,1.99,9.31,.44,.44,.05,.02,{spin:[.24,0,0],shade:.4}),n.block("ivory",0,2.255,9.27,.25,.13,.075,.03,{spin:[.16,0,0],shade:.8});for(let i of[-.09,.09])n.patch("cream",(r,s)=>{let[,o,a]=t(Ze(.5,1,s),0);return[i+(r-.5)*.045+i*.12*Math.sin(3*s),o+.004,a-.014]},1,8,{shade:.85}),n.block("gold",i*1.1,1.9,9.165,.055,.035,.012,.004,{spin:[.3,0,0]})}function tw(n,e,t,i,r){let a=A=>je/2+.011/oo(A),c=[1,4],l=[8.44-.145,8.44+.145],f=[...i.filter(A=>l.every(E=>Math.abs(A-E)>.02)),...l].sort((A,E)=>A-E),u=(A,E)=>nr(t(A,E),E),d=(A,E)=>Kn(t(A,E),E),h=(A,E,[C,I])=>[C+I,E];n.patch("ivory",d,r.slice(0,c[0]+1),f,{normal:u,uv:h}),n.patch("ivory",d,r.slice(c[1]),f,{normal:u,uv:h}),n.patch("ivory",d,r.slice(c[0],c[1]+1),f.filter(A=>A<=l[0]),{normal:u,uv:h}),n.patch("ivory",d,r.slice(c[0],c[1]+1),f.filter(A=>A>=l[1]),{normal:u,uv:h});let g=(r[c[0]]+r[c[1]])/2,v=(r[c[1]]-r[c[0]])/2,m=(A,E)=>{let C=Math.cos(A),I=Math.sin(A),L=(Math.abs(C)**9+Math.abs(I)**9)**(-1/9);return[g+v*E*L*I,8.44+.145*E*L*C]},p=ct(0,2*je,32),_=[[.84,-.02],[.86,.008],[.93,.014],[1.02,.012],[1.1,.001]];n.patch("gold",(A,E)=>{let C=Math.min(3,Math.floor(E*4)),I=E*4-C,[L,D]=m(A,Ze(_[C][0],_[C+1][0],I)),k=u(L,D);return d(L,D).map((U,G)=>U+k[G]*Ze(_[C][1],_[C+1][1],I))},p,4,{flip:!1}),e.patch("glass",(A,E)=>d(...m(A,Math.max(.001,E*.86))),p,2,{lamp:.12,normal:(A,E)=>u(...m(A,Math.max(.001,E*.86)))});let[y,x,b,M,T]=[.1,1.235,1.5,8.44-.22,8.44+.24],R=(A,E,C)=>Ze(y,O1(E,C)-.012,A),S=(A,E,C)=>ci(1.2-1.7*Math.hypot(A-.42,E-1.46,C-8.44),.08,1),w=(A,E)=>n.patch("cabin",A,4,4,{shade:(C,I,L)=>S(...L),lamp:0,...E});w((A,E)=>[y,Ze(x,b,A),Ze(M,T,E)],{flip:!0}),w((A,E)=>{let C=Ze(M,T,E);return[R(A,x,C),x,C]}),w((A,E)=>{let C=Ze(x,b,E);return[R(A,C,M),C,M]},{flip:!0}),w((A,E)=>{let C=Ze(x,b,E);return[R(A,C,T),C,T]}),n.block("cabin",.27,b-.03,8.44,.3,.06,.4,.012,{lamp:0}),n.block("dial",.46,b-.018,8.44,.05,.01,.12,.003,{lamp:0,shade:.6}),nw(n,.4,x+.004,8.44+.02)}function nw(n,e,t,i){let r=[[0,.012,.036,.098],[0,.03,.038,.1],[.004,.052,.037,.094],[.018,.074,.035,.076],[.034,.098,.033,.056],[.042,.125,.034,.05],[.044,.16,.037,.052],[.044,.186,.039,.054]],[s,o,a,c]=[0,1,2,3].map(f=>fa(ct(0,1,7),r.map(u=>u[f])));n.patch("boot",(f,u)=>{let d=Math.max(0,-Math.cos(f))*(1-u);return[e+a(u)*Math.sin(f)*(1-.12*d),t+o(u)-.008*d,i+s(u)+c(u)*Math.cos(f)]},ct(0,2*je,16),ct(0,1,9),{flip:!0,lamp:0,shade:(f,u)=>.55+.45*u}),n.block("rubber",e,t+.007,i-.004,.074,.014,.198,.005,{lamp:0}),n.block("rubber",e,t+.018,i+.066,.066,.024,.06,.004,{lamp:0});let l=(f,u)=>[e+.039*Math.sin(f),t+.106+.016*(u-.5)+.012*Math.cos(f),i+.036+.058*Math.cos(f)];n.patch("leather",l,ct(0,2*je,14),1,{flip:!0,lamp:0}),n.lathe("gold",[[.008,0],[.014,.003],[.016,.007],[.012,.009]],12,{at:[e+.041,t+.107,i+.03],axis:[1,0,0],lamp:0})}function cp(n,e,t,i,r){let s=!e,o=s?.1:.14,a=s?.1:.145,c=n.frame.clone();n.frame.multiply(new Oe().makeTranslation(e,0,t));let l=[[r*.56,-.5],[r*.84,-.55],[r*.97,-.38],[r,-.09],[r*.97,0],[r,.09],[r*.97,.38],[r*.84,.55],[r*.56,.5]].map(([y,x])=>[y,x*o]);for(let y of[-1,1]){let x=[y*a,r,0];n.lathe("rubber",l,18,{at:x,axis:[1,0,0]}),n.lathe("silver",[[r*.57,.44*o],[r*.5,.4*o],[r*.42,.12*o],[r*.2,.2*o],[r*.17,.5*o],[0,.52*o]],14,{at:x,axis:[y,0,0]}),n.lathe("gold",[[r*.6,.43*o],[r*.57,.5*o]],16,{at:x,axis:[y,0,0]});for(let b=0;b<6;b++){let M=b*je/3;n.lathe("void",[[r*.06,0],[0,0]],6,{at:[x[0]+y*o*.22,r+r*.33*Math.cos(M),r*.33*Math.sin(M)],axis:[y,0,0]})}if(!s)for(let b of[-1,1])n.plate("gold",[[r*.5,0],[r*1.42,0],[r*1.42,.05],[r*.86,.14]].map(([M,T])=>[b*M,T]),.13,.008,{plane:"zy",at:x})}let f=s?.75:1;n.drum("steel",[0,r,0],.042*f,a*2-o,{axis:[1,0,0]});let u=r+(i-r)*.43;n.lathe("steel",[[0,-.075],[.05,-.07],[.066,-.02],[.066,.03],[.046,.06]].map(([y,x])=>[y*f,x]),16,{at:[0,r,0]}),n.rod("silver",[0,r+.05,0],[0,u+.02,0],.043*f,18),n.lathe("gold",[[.046,0],[.074,.004],[.078,.02],[.078,.042],[.07,.05]].map(([y,x])=>[y*f,x]),16,{at:[0,u,0]}),n.lathe("ivory",[[.068,0],[.07,.01],[.07,.19],[.082,.22],[.082,i-u]].map(([y,x])=>[y*f,x]),16,{at:[0,u+.05,0]});let d=(r+u)/2+.02,h=s?-.17:.19,g=Math.sign(h);for(let[y,x]of[[r+.03,d-.012],[u+.03,d+.012]]){let b=Math.hypot(h,x-y),M=[(y-x)/b*.022,h/b*.022];n.plate("steel",[[g*.05+M[0]*g,y+M[1]*g],[h,x+M[1]*.7*g],[h,x-M[1]*.7*g],[g*.05-M[0]*g,y-M[1]*g]],.045,.005,{plane:"zy"})}n.drum("gold",[0,d,h],.017,.075,{axis:[1,0,0],sides:10});let v=s?.5:.62;n.rod("silver",[0,u+.13,.06],[0,u+.13+(i-u)*.4,v*.62],.02*f),n.rod("steel",[0,u+.13+(i-u)*.36,v*.56],[0,i+.08,v],.03*f),n.drum("gold",[0,u+.12,.072],.024,.1,{axis:[1,0,0],sides:10}),n.hose("rubber",[[.05*f,r+.03,.03],[.1*f,r+.14,.07],[.105*f,u,.055],[.09*f,u+.2,.02],[.05,i,.02]],.008,{steps:14,sides:5});let m=s?.13:.2,p=s?.36:.42,_=s?.02:.005;n.block("void",0,i-.035+_,.1,m*2,.07,p*2,.004);for(let y=-2;y<=2;y++)n.block("bronze",0,i-.068+_,.1+y*p*.38,m*1.9,.012,.016,.002,{shade:.6});for(let y of[-1,1]){let x=[[.1-p,i+.01],[.1+p,i+.01],[.1+p*.82,i-.17],[.1-p*.78,i-.17]];n.plate("ivory",x,.014,.004,{plane:"zy",at:[y*(m+.02),0,0],spin:null}),n.plate("navy",x.map(([b,M])=>[Ze(.1,b,.86),Ze(i-.075,M,.78)]),.006,0,{plane:"zy",at:[y*(m+.011),0,0]});for(let b of[-.6,.6])n.drum("gold",[y*(m+.02),i+.004,.1+b*p],.012,.07,{axis:[0,0,1],sides:8})}if(s){n.block("steel",0,u+.16,-.075,.13,.05,.05,.01);for(let y of[-1,1])n.lathe("gold",[[.02,0],[.036,.01],[.04,.05],[.033,.052]],14,{at:[y*.042,u+.16,-.09],axis:[0,0,-1]}),n.lathe("warm",[[.034,.04],[0,.046]],12,{at:[y*.042,u+.16,-.09],axis:[0,0,-1],shade:.4})}n.frame.copy(c)}function iw(n){let t=(s,o,a=0)=>{let c=Kn(s,o),l=nr(s,o);return[-1*(c[0]+a*l[0]),c[1]+a*l[1],o+a*l[2]]},i=(s,o,a,c,l,f,u)=>n.patch(s,(d,h)=>{let g=1+.16*Math.sin(3*d+u)+.1*Math.sin(7*d+2*u)+.05*Math.sin(13*d);return t(o+c*h*g*Math.sin(d),a+l*h*g*Math.cos(d),f)},ct(0,2*je,22),1,{flip:!0,normal:(d,h)=>{let[g,v,m]=nr(o+c*h*Math.sin(d),a+l*h*Math.cos(d));return[-1*g,v,m]}});for(let[s,o,a,c,l]of[[1.36,8.17,.1,.12,1],[1.44,8.34,.05,.05,4],[1.3,8.03,.035,.05,2.6]])i("primer",s,o,a,c,.0014,l),i("bare",s,o,a*.72,c*.8,.0022,l+.3);let r=[[1.02,8.1,0],[1.04,8.1,.055],[1.06,8.14,.075],[1.09,8.32,.075],[1.1,8.36,.055],[1.1,8.37,0]].map(([s,o,a])=>t(s,o,a));n.hose("gold",r,.013,{steps:20}),n.hose("polished",[r[2],r[2].map((s,o)=>(s+r[3][o])/2),r[3]],.0136,{steps:6});for(let s of[7.94,8.22])n.plate("steel",Wc(-1*.53,1.29,.03,-1*.94,.4,.024,4),.02,.004,{at:[0,0,s]}),n.bolt("gold",[-1*.53,1.29,s+(s<8?-.01:.01)],.02,.012,[0,0,s<8?-1:1]),n.block("rubber",-1*.945,.385,s,.06,.03,.034,.006);for(let s of[.94,.55]){let o=Ze(.53,.94,(1.29-s)/.89);n.block("dark",-1*o,s,8.08,.15,.026,.26,.006),n.block("polished",-1*(o+.073),s+.003,8.08,.012,.026,.25,0);for(let a=-3;a<=3;a++)n.block("bronze",-1*(o-.008),s+.0145,8.08+a*.036,.11,.006,.01,0);n.block("bare",-1*(o+.012),s+.0148,8.075,.085,.0045,.12,0)}}function rw(n,e){let t=(i,r,s,o,a,c)=>{let[l,f,u,d]=e[i],h=(g,v)=>{let m=r+(g-.5)*o,p=s+(.5-v)*a/Math.max(.4,oo(m));return[Kn(p,m),nr(p,m)]};n.patch("ink",(g,v)=>{let[m,p]=h(g,v);return[c*(m[0]+.002*p[0]),m[1]+.002*p[1],m[2]]},6,3,{flip:c<0,uv:(g,v)=>[c>0?Ze(u,l,g):Ze(l,u,g),Ze(f,d,v)]})};t("ground",7.705,2.12,.2,.06,-1),t("ground",7.705,2.12,.2,.06,1),t("service",10.675,2.12,.34,.11,-1),t("service",10.675,2.12,.34,.11,1)}function Wc(n,e,t,i,r,s,o=7){let a=Math.atan2(r-e,i-n),c=Math.acos(ci((t-s)/Math.hypot(i-n,r-e),-1,1)),l=(f,u,d,h,g)=>ct(h,g,o).map(v=>[f+d*Math.cos(v),u+d*Math.sin(v)]);return[...l(n,e,t,a+c,a+2*je-c),...l(i,r,s,a-c,a+c)]}var so=(n,e,t,i=3)=>[[1,1],[-1,1],[-1,-1],[1,-1]].flatMap(([r,s],o)=>ct(o*je/2,(o+1)*je/2,i).map(a=>[r*(n/2-t)+t*Math.cos(a),s*(e/2-t)+t*Math.sin(a)]));function sw(n,e,t){let i=new Oe().makeTranslation(4.6,0,6.5);n.frame.copy(i),e.frame.copy(i),n.bake=(h,g)=>[(.42+.58*fn(h.y,.05,.62))*(.7+.3*fn(g.y,-1,.2)),fn(h.y,.1,.8)],n.block("steel",0,.43,.1,1.18,.15,.96,.03),n.block("gold",0,.51,.1,1.1,.022,.9,.006),n.block("dark",0,.335,.1,.86,.06,.72,.02);for(let h of[-.41,.61]){n.block("rubber",0,.43,h,1.2,.1,.06,.02);for(let g of[-.42,.42])n.drum("bare",[g,.43,h+Math.sign(h)*.033],.02,.012,{axis:[0,0,1],sides:6})}let r=[[-.35,.53],[-.35,.8],[-.255,1.12],[-.16,1.2],[.42,1.2],[.545,1.1],[.565,.98],[.565,.53]];n.plate("ivory",r,.84,.022,{plane:"zy"}),n.plate("navy",[[-.13,1.19],[-.09,1.245],[.38,1.245],[.43,1.19]],.7,.014,{plane:"zy"});for(let h of[-.352,.352])n.hose("gold",[[h,1.21,-.13],[h,1.252,-.09],[h,1.252,.38],[h,1.21,.425]],.008,{steps:10});n.lathe("bronze",[[.262,0],[.262,.03],[.25,.038]],32,{at:[0,1.243,.13]}),n.lathe("gold",[[.25,.034],[.238,.05],[.224,.05]],32,{at:[0,1.243,.13]}),n.lathe("steel",[[.224,.042],[.216,.046],[.216,.1],[.2,.112],[.172,.112]],32,{at:[0,1.243,.13]}),n.lathe("gold",[[.176,.11],[.168,.122],[.156,.122]],32,{at:[0,1.243,.13]}),n.lathe("navy",[[.158,.114],[.12,.132],[.06,.14],[0,.14]],28,{at:[0,1.243,.13]}),n.lathe("gold",[[.055,.136],[.05,.16],[.035,.17],[0,.172]],16,{at:[0,1.243,.13]});for(let h=0;h<12;h++){let g=(h+.5)*je/6;n.bolt("bare",[.237*Math.cos(g),1.291,.13+.237*Math.sin(g)],.0105,.01)}let s=.29,o=(h,g,v)=>[h,g+v*.28,-.362+(g-.8)*.3-v*.96],a=[s,0,0];for(let[h,g]of[[.55,-.351],[1.115,-.258]])n.rod("gold",[-.42,h,g],[.42,h,g],.006,6);n.both(()=>{n.rod("gold",[.418,.56,-.349],[.418,1.11,-.262],.006,6),n.block("seam",.3,.845,-.3475,.22,.0035,.004,0,{spin:a,shade:.8})}),n.block("dark",0,.665,-.36,.56,.24,.05,.018),n.block("gold",0,.665,-.376,.53,.212,.03,.012),n.block("void",0,.665,-.386,.504,.186,.026,.008);let c=ct(-1.05,4.2,22).map(h=>[-.09+.05*Math.cos(h),.665+.05*Math.sin(h),-.403]);n.hose("power",c,.0085,{steps:20,sides:5}),n.rod("power",[-.09,.667,-.403],[-.09,.737,-.403],.0085,8);for(let h=0;h<5;h++){let g=.032+.021*h;n.block("power",-.004+h*.034,.607+g/2,-.402,.022,g,.012,0)}for(let h of[.585,.745])n.hose("polished",[[-.25,h,-.37],[-.245,h,-.44],[-.2,h,-.455],[.2,h,-.455],[.245,h,-.44],[.25,h,-.37]],.0095,{steps:14,sides:5});for(let h of[-.055,.235])n.rod("polished",[h,.585,-.455],[h,.745,-.455],.007);for(let h=0;h<5;h++)n.block("steel",0,.868+h*.031,-.346+h*.0094,.225,.008,.028,0,{spin:[-.5,0,0]});n.plate("gold",so(.262,.172,.02),.02,.005,{at:o(0,.93,.002),spin:a}),n.plate("void",so(.238,.148,.014),.02,0,{at:o(0,.93,.004),spin:a}),n.both(()=>{let h=o(.25,.965,.02);n.plate("gold",so(.21,.175,.04),.05,.008,{at:h,spin:a}),n.plate("dark",so(.17,.135,.028),.012,0,{at:o(.25,.965,.046),spin:a}),n.plate("warm",so(.145,.11,.022),.008,0,{at:o(.25,.965,.05),spin:a,shade:.8});for(let g of[-.036,.036])n.rod("bronze",o(.25+g,.89,.066),o(.25+g,1.045,.066),.0055,6);n.rod("bronze",o(.165,.968,.068),o(.335,.968,.068),.0055,6)}),n.both(()=>{n.plate("ivory",[[-.13,.53],[-.13,1.02],[-.06,1.12],[.42,1.12],[.5,1.04],[.5,.53]],.17,.02,{plane:"zy",at:[.47,0,0]}),n.plate("gold",so(.25,.3,.03),.012,0,{plane:"zy",at:[.558,.77,.33]}),n.plate("void",so(.222,.272,.022),.01,0,{plane:"zy",at:[.562,.77,.33]});for(let b=-4;b<=4;b++)for(let M of[-1,1])n.rod("bronze",[.569,.77-.128,.33+b*.024-M*.02],[.569,.77+.128,.33+b*.024+M*.02],.0032,4);for(let[b,M]of[[.6,-.08],[.6,.46],[.96,.46]])n.drum("bare",[.558,b,M],.012,.008,{axis:[1,0,0],sides:6});let h=[.6,.97,.1],g=[.6,.7,-.27];n.lathe("steel",[[.135,-.06],[.135,0],[.122,.012],[.11,.012]],24,{at:[.555,h[1],h[2]],axis:[1,0,0]}),n.plate("ivory",Wc(h[2],h[1],.098,g[2],g[1],.082),.062,.01,{plane:"zy",at:[.612,0,0]});for(let[b,M,T,R]of[[.64,...h.slice(1),.082],[.64,...g.slice(1),.068]])n.lathe("gold",[[R,-.01],[R,.012],[R*.88,.02],[R*.78,.02]],24,{at:[b,M,T],axis:[1,0,0]}),n.lathe("dark",[[R*.8,.006],[R*.66,.018],[R*.5,.018]],20,{at:[b,M,T],axis:[1,0,0]}),n.lathe("silver",[[R*.5,.01],[R*.46,.034],[R*.34,.042],[0,.042]],14,{at:[b,M,T],axis:[1,0,0]});let v=[.71,1.06,.42],m=[.71,.8,-.29],p=b=>v.map((M,T)=>Ze(M,m[T],b)),_=m.map((b,M)=>b-v[M]);n.plate("steel",Wc(v[2],v[1],.045,.4,.93,.07),.03,.005,{plane:"zy",at:[.665,0,0]}),n.block("steel",.61,.95,.41,.13,.1,.12,.012);for(let b of[v,m])n.drum("silver",b,.024,.125,{axis:[1,0,0],sides:12});n.plate("steel",Wc(m[2],m[1],.042,g[2],g[1],.06),.026,.005,{plane:"zy",at:[.668,0,0]}),n.drum("steel",p(.05),.036,.07,{axis:_,sides:14}),n.rod("ivory",p(.1),p(.58),.046,18);for(let[b,M]of[[.1,.05],[.33,.05],[.58,.052]])n.drum("gold",p(b),M,.024,{axis:_,sides:14});n.hose("rubber",[p(.6),p(.7),p(.79)],.036,{steps:14,sides:10,swell:(b,M)=>(M%2?.74:1.06)*(1-.22*b)}),n.rod("silver",p(.78),p(.97),.021,12),n.drum("steel",p(.97),.036,.05,{axis:_,sides:12}),n.block("steel",.575,.7,-.335,.11,.12,.13,.014),n.hose("rubber",[[.57,.7,-.36],[.535,.7,-.43],[.47,.7,-.475]],.062,{steps:10,sides:10,swell:(b,M)=>M%2?.82:1.04}),n.block("steel",.425,.7,-.5,.11,.17,.13,.016),n.lathe("gold",[[.052,-.006],[.052,.012],[.044,.02],[.03,.02]],18,{at:[.425,.7,-.565],axis:[0,0,-1]}),n.lathe("dark",[[.034,.006],[.02,.03],[0,.032]],12,{at:[.425,.7,-.565],axis:[0,0,-1]});for(let b of[-1,1]){let M=[[.425,.028],[.445,.075],[.43,.13],[.37,.175],[.225,.185],[.145,.155],[.118,.1],[.128,.058],[.17,.058],[.187,.098],[.24,.118],[.315,.112],[.35,.07],[.36,.028]].map(([T,R])=>[T,.7+b*R]);n.plate("silver",M,.062,.008,{at:[0,0,-.55]}),n.plate("ivory",[[.405,.1],[.36,.145],[.235,.158],[.225,.14],[.33,.13],[.385,.085]].map(([T,R])=>[T,.7+b*R]),.066,0,{at:[0,0,-.55]}),n.block("rubber",.149,.7+b*.051,-.55,.044,.02,.058,.004);for(let T=0;T<5;T++)n.block("rubber",.205+T*.028,.7+b*(.104+.006*Math.sin(T*.8)),-.55,.017,.018,.058,.003,{spin:[0,0,b*.7]});for(let[T,R,S]of[[.405,.07,.018],[.19,.15,.011]])n.drum("bronze",[T,.7+b*R,-.55],S,.084,{axis:[0,0,1],sides:10});n.rod("silver",[.452,.7+b*.03,-.485],[.43,.7+b*.11,-.515],.011,8)}let y=[[[.33,1.222,.38],[.33,1.33,.38],[.47,1.39,.33],[.66,1.33,.24],[.7,1.17,.22],[.71,1.04,.23]],[[.33,1.222,.24],[.33,1.32,.23],[.46,1.36,.12],[.55,1.24,-.1],[.56,1,-.3],[.505,.87,-.42],[.44,.84,-.47],[.425,.775,-.49]]];for(let b of y){n.hose("rubber",b,.0165,{steps:20,sides:6});for(let[M,T]of[[b[0],b[1]],[b.at(-1),b.at(-2)]]){let R=T.map((A,E)=>A-M[E]),S=Math.hypot(...R),w=A=>M.map((E,C)=>E+R[C]/S*A);n.drum("gold",w(.012),.027,.024,{axis:R,sides:6}),n.drum("silver",w(.036),.021,.03,{axis:R,sides:8})}}let x=[[.4,1.11,-.02],[.4,1.2,-.02],[.42,1.29,0],[.43,1.31,.06],[.43,1.31,.42],[.42,1.29,.48],[.4,1.2,.5],[.4,1.11,.5]];n.hose("gold",x,.0175,{steps:18,sides:6}),n.hose("rubber",[[.43,1.31,.12],[.43,1.31,.24],[.43,1.31,.36]],.0215,{steps:8,sides:8});for(let b of[-.22,.44]){n.lathe("gold",[[.052,0],[.06,.012],[.06,.03],[.045,.04]],16,{at:[.5,.32,b]}),n.block("steel",.5,.31,b+.02,.135,.022,.12,.008);for(let M of[-1,1])n.plate("steel",Wc(b+.02,.3,.032,b+.05,.158,.036,3),.014,0,{plane:"zy",at:[.5+M*.062,0,0]});n.lathe("rubber",[[.09,-.046],[.138,-.05],[.156,-.022],[.151,-.006],[.151,.006],[.156,.022],[.138,.05],[.09,.046]],16,{at:[.5,.158,b+.05],axis:[1,0,0]});for(let M of[-1,1])n.lathe("bronze",[[.093,.038],[.075,.03],[0,.034]],14,{at:[.5,.158,b+.05],axis:[M,0,0]});n.drum("gold",[.5,.158,b+.05],.017,.16,{axis:[1,0,0],sides:10})}});let[l,f,u,d]=t.tug;n.block("gold",...o(0,1.066,.004),.3,.056,.014,.004,{spin:a}),e.add("ink",new Mt(.29,.046),{matrix:new Oe().makeRotationY(je),spin:a,at:o(0,1.066,.0125)}),Fu(e,l,f,u,d),n.bake=null,n.frame.identity(),e.frame.identity()}function Fu(n,e,t,i,r){let{uv:s}=n.last().attributes;for(let o=0;o<s.count;o++)s.setXY(o,Ze(e,i,s.getX(o)),Ze(t,r,s.getY(o)))}function ow(n,e,t){let i=new Oe().makeTranslation(-6,0,6.6);n.frame.copy(i),e.frame.copy(i),n.bake=(o,a)=>[(.4+.6*fn(o.y,.1,1))*(.72+.28*fn(a.y,-1,.3)),1],n.block("steel",0,.1,0,1.56,.2,1.36,.02),n.block("gold",0,.2,0,1.5,.014,1.3,.004),n.block("steel",0,.204,0,1.45,.012,1.25,0,{shade:.6});for(let o=-6;o<=6;o++)n.block("dark",o*.11,.211,-.5,.07,.008,.28,.002);n.both(()=>{for(let o of[-.6,.6])n.block("steel",.735,1.2,o,.07,2,.075,.01),n.block("gold",.735,.25,o,.1,.09,.1,.01),n.plate("steel",[[0,0],[-.17,0],[0,-.17]],.02,.003,{at:[.71,2.14,o]});for(let o of[.55,2.18])n.block("steel",.735,o,0,.055,.06,1.2,.008);n.rod("gold",[.72,1.02,-.56],[.72,1.02,.56],.02)});for(let o of[-.6,.6])n.block("steel",0,2.18,o,1.54,.075,.08,.01);n.rod("gold",[-.7,2.03,.3],[.7,2.03,.3],.034,16);for(let[o,a]of[-.48,0,.48].entries()){let c=[[.21,.2,.17],[.23,.205,.175],[.9,.205,.175],[1.36,.205,.175],[1.45,.19,.16],[1.52,.14,.112],[1.545,.05,.045],[1.55,.001,.001]],l=[0,1,2].map(x=>fa(ct(0,1,c.length-1),c.map(b=>b[x]))),f=(x,b)=>{let M=Math.max(l[1](b),.001),T=Math.max(l[2](b),.001),[R,S]=Du(x,M-.11,.11);return[a+R,l[0](b),.02+S*T/.11]};n.patch("navy",f,xs,[0,1,2,3,3.5,4,4.5,5,5.5,6,7].map(x=>x/7),{flip:!0,uv:(x,b,[M,T,R])=>[M+R,T]});for(let x of[.33,1.3])n.patch("gold",(b,M)=>{let[T,R]=Du(b,.098,.114+.008*Math.sin(je*M));return[a+T,x+(M-.5)*.024,.02+R*1.57]},xs,3,{flip:!0});let u=[a,1.74,-.3],d=[0,0,-1];n.rod("bronze",[a,1.53,.02],[a,1.74,.02],.036,14),n.drum("gold",[a,1.565,.02],.052,.035),n.lathe("bronze",[[0,-.36],[.05,-.36],[.06,-.3],[.09,-.12],[.13,-.06],[.138,0]],20,{at:u,axis:d}),n.lathe("gold",[[.138,-.005],[.156,.004],[.162,.022],[.156,.042],[.14,.05],[.125,.036]],36,{at:u,axis:d}),n.lathe("dark",[[.126,.042],[.118,-.012]],28,{at:u,axis:d,shade:.55}),e.lathe("glass",[[.127,.04],[.085,.056],[0,.064]],24,{at:u,axis:d,lamp:.035}),n.lathe("cream",[[.119,-.012],[0,-.012]],28,{at:u,axis:d,shade:.8}),e.add("ink",new $i(.117,32).rotateY(je),{at:[a,1.74,-.2895]}),Fu(e,...t.dial);let h=[.72,-2.2,.35][o],g=x=>[a+x*Math.sin(h),1.74+x*Math.cos(h),-.312];n.rod("void",g(-.03),g(.088),.0032,5),n.drum("gold",[a,1.74,-.313],.011,.014,{axis:d,sides:12}),n.hose("bronze",[[a+.1,1.7,-.14],[a+.15,1.62,-.1],[a+.16,1.5,-.06],[a+.15,1.4,0]],.011,{steps:8,sides:5});let v=a-.11,m=[.24,.03,.17][o];for(let x of[.93,1.235])n.drum("gold",[v,x,-.185],.027,.04,{sides:12}),n.rod("gold",[v,x,-.185],[v,x,-.13],.014,8);n.rod("void",[v,.945,-.176],[v,1.22,-.176],.009,6),n.rod("fuel",[v,.945,-.187],[v,.945+m,-.187],.0115,8,{shade:.8}),e.rod("glass",[v,.945,-.187],[v,1.22,-.187],.018,10,{lamp:.14});let p=a+.075;n.patch("primer",(x,b)=>[p+.012+.085*b*(1+.13*Math.sin(4*x+o))*Math.sin(x),1.06+.15*b*(1+.1*Math.sin(5*x+2*o))*Math.cos(x),-.1575],ct(0,2*je,22),1),n.patch("bare",(x,b)=>[p+.015+.055*b*(1+.16*Math.sin(3*x+o))*Math.sin(x),1.08+.1*b*(1+.12*Math.sin(5*x+o))*Math.cos(x),-.1585],ct(0,2*je,22),1),n.block("dark",p,.955,-.2,.09,.09,.09,.012),n.lathe("gold",[[.03,0],[.046,.05],[.05,.06],[.043,.062]],14,{at:[p,.945,-.21],axis:[0,1,-.28]}),n.hose("silver",[[p,.95,-.215],[p,1.03,-.24],[p,1.1,-.262],[p,1.15,-.29]],.0185,{steps:6,sides:8}),n.hose("steel",[[p,1.1,-.262],[p,1.155,-.292],[p,1.18,-.34],[p,1.165,-.4]],.031,{steps:9,sides:8,swell:x=>1.05-.25*Math.abs(x-.45)}),n.hose("gold",[[p,1.1,-.29],[p,1.075,-.33],[p,1.085,-.385],[p,1.14,-.405]],.0065,{steps:9,sides:4}),n.hose("bronze",[[p,1.14,-.315],[p,1.115,-.34],[p,1.115,-.375]],.0075,{steps:8,sides:5});let _=[.33,.29,.34][o],y=[[p,1.155,-.41],[p+.01,1.06,-.46],[p+.025,.72,-.47],[p+.02,_+.03,-.44],[p-.05,_-.035,-.4],[p-.14,_+.02,-.36],[p-.185,.47,-.29],[p-.185,.56,-.2],[p-.185,.57,-.155]];n.hose("rubber",y,.0195,{steps:28,sides:6});for(let[x,b]of[[y[0],[0,-1,-.3]],[y[8],[0,0,-1]]])n.drum("gold",x,.031,.032,{axis:b,sides:6}),n.drum("silver",x.map((M,T)=>M+b[T]*.03),.026,.036,{axis:b,sides:9})}n.block("gold",0,1.42,-.6,1.42,.024,.03,.005),n.block("gold",0,1.42,-.622,.56,.102,.02,.005),e.add("ink",new Mt(.54,.084),{matrix:new Oe().makeRotationY(je),at:[0,1.42,-.6335]}),Fu(e,...t.fuel);let r=(o,a)=>[.03+(o-.5)*.062,.925-a*.115+.006*Math.sin(6*o),-.44+.02*a*a+.01*o];n.patch("cream",r,3,5,{lamp:.9}),n.patch("cream",r,3,5,{flip:!0}),n.hose("bronze",[[.03,.92,-.44],[.045,.99,-.42],[.07,1.075,-.35]],.0022,{steps:8,sides:4});for(let o=0;o<4;o++)n.block("seam",.034,.885-o*.018,-.4395+.002*o,.044-.012*(o===3),.0024,.002,5e-4);let s=[.7,1.62,-.655];n.block("dark",s[0],s[1],s[2]+.012,.1,.17,.03,.01);for(let o=-2;o<=2;o++)n.block("void",s[0],s[1]+.035+o*.013,s[2]-.004,.06,.005,.006,.001);n.drum("dial",[s[0],s[1]-.045,s[2]-.004],.0085,.01,{axis:[0,0,1],sides:12}),n.hose("gold",[[s[0],s[1]-.1,s[2]+.02],[s[0],s[1]-.115,s[2]-.01],[s[0],s[1]-.1,s[2]-.02]],.006,{steps:8}),n.lathe("dark",[[0,-.05],[.017,-.046],[.02,-.01],[.026,.012],[.032,.03],[.032,.05]],18,{at:[s[0],s[1]-.16,s[2]+.005],axis:[0,1,-.15]}),n.lathe("silver",[[.032,.046],[.033,.062],[.024,.078],[0,.084]],18,{at:[s[0],s[1]-.16,s[2]+.005],axis:[0,1,-.15]}),n.hose("rubber",ct(0,1,84).map(o=>{let a=[Ze(s[0],.725,o),Ze(s[1]-.212,.72,o)-.13*Math.sin(je*o),Ze(s[2]+.01,-.63,o)],c=o*2*je*15;return[a[0]+.013*Math.cos(c),a[1],a[2]+.013*Math.sin(c)-.012]}),.0036,{steps:112,sides:3}),n.plate("steel",[[-.7,2.08],[-.6,2.14],[-.56,2.14],[-.56,2.08]],1.24,.005,{plane:"zy"}),n.block("warm",0,2.083,-.625,1.1,.014,.05,.004,{shade:.55}),n.bake=null,n.frame.identity(),e.frame.identity()}var vs=[5.25,7,8.75,10.5,12.25],lp=n=>[[7.77,0],[7.77,2.3],[7.3-.34*n,3.45-.05*n],[6.95-.62*n,4.32-.16*n],[6-.75*n,4.8-.24*n],[1.95-.1*n,5.95-.5*n],[0,5.95-.5*n]];function aw(n,e,t){n.block("wall",0,3.15,14.12,16.2,6.3,.18,0,{shade:.2}),n.block("wall",0,6.39,9,16.2,.18,10.2,0,{shade:.28}),n.both(()=>{n.block("wall",8.09,3.15,9,.18,6.3,10.2,0,{shade:.3});for(let[v,m]of vs.entries()){let p=lp(v/(vs.length-1)),_=(R,S,w)=>(.34+.66*fn(S,7.5,1.2))*(1-.35*fn(w,.1,.5)),y=[[.52,-.1,"web"],[.18,-.1,"web"],[.18,-.21,"steel"],[.045,-.21,"gold"],[.02,-.21,"gold"],[0,-.19,"steel"],[0,-.06,"gold"],[0,-.045,"void"],[0,.045,"gold"],[0,.06,"steel"],[0,.19,"gold"],[.02,.21,"gold"],[.045,.21,"steel"],[.18,.21,"web"],[.18,.1,"web"],[.52,.1]];n.beam(p,y,{shade:_,at:[0,0,m],lamp:.02});for(let R of[2,3,4]){let[S,w]=p[R];n.bolt("bronze",[S+.11,w+.06,m-.21],.045,.02,[0,0,-1],{shade:.7})}if(n.block("steel",7.69,.62,m,.16,1.24,.5,.03,{shade:.75,lamp:.15}),n.block("gold",7.608,1.2,m,.012,.03,.44,.002,{shade:.8}),n.block("void",7.606,.74,m,.012,.62,.13,.002),n.block("service",7.601,.74,m,.012,.54,.045,.003),n.block("gold",7.6,.74,m,.016,.02,.14,.002),v===vs.length-1)continue;let x=m+.875,b=R=>1.1*Math.exp(-Math.abs(R-2.55)*1.25);n.patch("panel",(R,S)=>[7.93,Ze(.46,2.72,R),x+(S-.5)*1.3],6,4,{shade:(R,S)=>.35+.4*R,lamp:.5,uv:(R,S,[,w,A])=>[A,w]});let{tone:M}=n.last().attributes,{position:T}=n.last().attributes;for(let R=0;R<M.count;R++){let S=1-Math.min(1,Math.abs(T.getZ(R)-x)/.72)**2*.65;M.array[4*R+2]=255*ci(b(T.getY(R))*S,0,1)}for(let R of[-.68,.68])n.block("steel",7.92,1.6,x+R,.07,2.3,.07,0,{shade:.5,lamp:.12});for(let R of[-.44,.44])n.block("bronze",7.922,1.45,x+R,.012,1.5,.014,.002,{shade:.8,lamp:.4});n.block("void",7.925,1.02,x,.012,.26,.52,0);for(let R=0;R<5;R++)n.block("steel",7.918,.93+R*.046,x,.014,.012,.5,.002,{shade:.8,lamp:.3});n.block("steel",7.52,2.86,x,.84,.1,1.36,0,{shade:.6}),n.block("gold",7.095,2.88,x,.014,.035,1.34,.003,{shade:.9}),n.block("dark",7.5,2.79,x,.5,.05,.9,0,{shade:.6}),n.block("service",7.5,2.762,x,.07,.012,.62,.003);for(let R of[-.62,-.31,0,.31,.62])n.rod("gold",[7.12,2.9,x+R],[7.12,3.36,x+R],.011,4,{shade:.8});for(let R of[3.12,3.36])n.rod("gold",[7.12,R,x-.69],[7.12,R,x+.69],R>3.2?.017:.009,6,{shade:.9});for(let R of[-.4,.4])n.plate("steel",[[7.95,2.8],[7.2,2.8],[7.95,2.4]],.035,.004,{at:[0,0,x+R],shade:.5,lamp:.2})}n.block("steel",7.88,.225,9,.22,.45,9.7,.012,{shade:.55}),n.block("gold",7.77,.44,9,.012,.022,9.7,.003,{shade:.8});for(let v of[.7,.96])n.rod("gold",[7.8,v,4.3],[7.8,v,13.7],.014,8,{shade:.7,lamp:.1});let h=44;((v,m)=>n.patch("wall",(p,_)=>[Math.round(p*h*2)%2?7.99:7.9,Ze(v,m,_),Ze(4.2,13.95,p)],h*2,2,{shade:(p,_)=>(Math.round(p*h*2)%2?.12:.75)*(1-.8*_),normal:()=>[-.94,0,-.34],flip:!0}))(2.95,6.2);for(let v=0;v<vs.length-1;v++){let m=lp(v/4),p=lp((v+1)/4);for(let _ of[3,4,5]){let y=_===5?.3:.26;n.rod(_===4?"steel":"dark",[m[_][0]+.1,m[_][1]+y,vs[v]],[p[_][0]+.1,p[_][1]+y,vs[v+1]],_===4?.045:.07,6,{shade:.6})}n.rod("bronze",[m[5][0]-.7,m[5][1]+.22,vs[v]],[p[5][0]-.7,p[5][1]+.22,vs[v+1]],.022,6,{shade:.7})}});let i=44,r=5.6,s=h=>1.25*Math.exp(-h*.95);n.patch("wall",(h,g)=>{let v=Math.round(h*i*2);return[Ze(-r,r,h),Ze(.02,5.9,g),v%2?14.02:13.93]},i*2,[0,.06,.14,.25,.4,.6,1],{normal:h=>{let g=Math.round(h*i*2)%2?.3:-.3;return[g,0,-Math.sqrt(1-g*g)]},shade:(h,g)=>(Math.round(h*i*2)%2?.2:.9)*(1-.72*g)});{let{tone:h,position:g}=n.last().attributes;for(let v=0;v<h.count;v++)h.array[4*v+2]=255*ci(s(g.getY(v)),0,1)*(h.array[4*v+1]>60?1:.3)}let o=(h,g)=>[[h,-.02,g],[h*.6,-.034,g],[-h*.6,-.034,g],[-h,-.02]],a=(h,g)=>.55+.45*Math.exp(-g*.5);n.both(()=>{for(let[g,v]of[[.022,[[.12,.1],[.12,3.05],[.46,3.4],[.46,3.75],[.9,4.06],[3.95,4.06]]],[.014,[[.27,.1],[.27,2.55],[.8,3.05],[.8,3.42],[1.22,3.72],[3.7,3.72],[4.5,3],[4.5,.1]]],[.014,[[.42,.1],[.42,2.1],[1.14,2.75],[1.14,3.1],[1.5,3.4],[3.45,3.4],[4.16,2.76],[4.16,.1]]],[.026,[[4.85,.1],[4.85,3.2],[3.95,4.06]]]])n.beam(v,o(g,"inlay"),{at:[0,0,13.92],shade:a,lamp:.25});let h=[[5.35,0],[5.35,3.5],[4.3,4.5],[1.75,4.98],[0,4.98]];n.beam(h,[[.62,-.02,"web"],[.2,-.02,"web"],[.2,-.1,"steel"],[.03,-.1,"inlay"],[0,-.075,"steel"],[0,.2]],{at:[0,0,13.84],shade:(g,v)=>.3+.5*fn(v,6,.5),lamp:.1}),n.block("wall",6.9,2.9,13.93,2.3,5.8,.06,.01,{shade:.25});for(let g=0;g<4;g++)n.block("steel",1+g*1.18,.17,13.86,.78,.16,.1,.012,{shade:.6}),n.block("service",1+g*1.18,.18,13.806,.5,.035,.012,.003);n.block("inlay",2.72,.3,13.86,5.2,.02,.06,.004,{shade:.9})});let c=5.4,l=13.72,f=(h,g)=>ct(0,16,16).slice(0,-1).map(v=>{let m=v*je/8,p=g*(v%2?.765:1);return[h+p*Math.cos(m),c+p*Math.sin(m)]});n.plate("navy",[[-1.86,5.05],[1.86,5.05],[2.16,5.4],[1.86,5.76],[-1.86,5.76],[-2.16,5.4]],.06,.012,{at:[0,0,l+.06],shade:.85});let u=(h,g)=>{let v=[...h,h[0],h[1]];n.beam(v,[[g,0,"gold"],[g*.3,-.022,"gold"],[-g,0]],{at:[0,0,l+.022]})};u([[-1.86,5.05],[1.86,5.05],[2.16,5.4],[1.86,5.76],[-1.86,5.76],[-2.16,5.4]],.02);for(let h of[-1.24,0,1.24])u(f(h,.345),.02),u(f(h,.2),.011);for(let h of[-.62,.62])for(let g of[-1,1])n.beam([[h-.275,c+g*.12],[h-.13,c],[h,c+g*.13],[h+.13,c],[h+.275,c+g*.12]],[[.013,0,"gold"],[0,-.018,"gold"],[-.013,0]],{at:[0,0,l+.02]});n.block("gold",0,4.68,13.74,2.36,.3,.06,.014),n.block("dark",0,4.68,13.71,2.3,.245,.02,.006),e.add("ink",new Mt(2.2,.2),{matrix:new Oe().makeRotationY(je),at:[0,4.68,13.697]}),Fu(e,...t.sign);let d=(h,g)=>ct(0,4,4).map(v=>[h*Math.cos(v*je/2+g),h*Math.sin(v*je/2+g)]);for(let h of[0,je/4])for(let[g,v,m,p,_]of[["gold",.9,1,.05,5.12],["work",.925,.975,.012,5.09]]){let y=d(m*1.05,h),x=d(v*1.05,h);for(let b=0;b<4;b++){let M=[y[b],y[b+1],x[b+1],x[b]];n.plate(g,M,p,.002,{plane:"xz",at:[0,_+(h?.003:0),8.9],lamp:0})}}for(let[h,g]of[[.74,.74],[-.74,.74],[.74,-.74],[-.74,-.74]])n.rod("bronze",[h,5.13,8.9+g],[h*.8,6.3,8.9+g*.8],.012,6)}function cw(n){let a=new Uint8Array(196608),c=(u,d)=>1-fn(u,0,d);for(let u=0;u<256;u++)for(let d=0;d<384;d++){let h=Ze(-7.6,7.6,(d+.5)/384),g=Ze(4.3,13.75,(u+.5)/256),v=1-fn(Math.hypot(h/5.1,(g-9.4)/4.1),.34,1),m=.22+.78*H1(h*.97,.1,9.4+(g-9.4)*.97,.26);for(let[y,x,b]of[[0,8.12,.34],[-1.95,10.55,.46],[1.95,10.55,.46],[-.95,8.18,.3]])m*=1-.8*c(Math.hypot(h-y,g-x),b);for(let[y,x,b,M]of[[4.6,6.6,.56,.42],[-6,6.6,.74,.62]])m*=1-.9*c(Math.hypot(Math.max(0,Math.abs(h-y)-b),Math.max(0,Math.abs(g-x)-M)),.42);let p=Math.max(c(Math.hypot(h-4.6,g-5.3),1.7)*.4,c(Math.hypot(h+6,g-5.5),1.5)*.34),_=2*(u*384+d);a[_]=255*ci(Math.max(v,p),0,1),a[_+1]=255*ci(m,0,1)}let l=new qt(a,384,256,lr);l.magFilter=l.minFilter=St,l.needsUpdate=!0;let f=new Ve(new Mt(7.6- -7.6,13.75-4.3).rotateX(-je/2),new xt({transparent:!0,depthWrite:!1,toneMapped:!1,blending:ih,blendSrc:sh,blendDst:rh,uniforms:{map:{value:l},power:n.power},vertexShader:`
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
      }`}));return f.position.set((-7.6+7.6)/2,.016,(4.3+13.75)/2),f.name="Hangar deck light",f}function lw(){let n=document.createElement("canvas");n.width=n.height=1024;let e=n.getContext("2d"),t={};function i(a,c,l,f,u,d){t[a]=[c/1024,1-(l+u)/1024,(c+f)/1024,1-l/1024],e&&(e.save(),e.beginPath(),e.rect(c,l,f,u),e.clip(),e.translate(c,l),d(f,u),e.restore())}function r(a,c,l,f,u,d=600,h=0){e.font=d+" "+f+"px sans-serif",e.fillStyle=u,e.textBaseline="middle",e.textAlign="center";let g=[...a].reduce((m,p)=>m+e.measureText(p).width+h,-h),v=c-g/2;for(let m of a){let p=e.measureText(m).width;e.fillText(m,v+p/2,l),v+=p+h}}let s=a=>(c,l)=>{e.fillStyle="#0b1d38",e.fillRect(0,0,c,l),e.strokeStyle="#c9924f",e.lineWidth=3,e.strokeRect(6,6,c-12,l-12),r(a,c/2,l*.53,l*.5,"#f3dfba",600,l*.06)};i("sign",0,0,1024,93,(a,c)=>r("BAY  03    /    SURVEY",a/2,c*.54,66,"#ffe0ab",600,9)),i("tug",0,100,620,96,s("TUG   /   02")),i("fuel",0,204,620,96,s("FUEL   /   06")),i("ground",0,310,320,96,(a,c)=>{r("GROUND POWER",a/2,c*.34,33,"#22344fd8",600,2),r("28 V",a/2,c*.76,28,"#22344fd8",600,3)}),i("service",330,310,400,130,(a,c)=>{e.strokeStyle="#22344fc8",e.lineWidth=3,e.strokeRect(5,5,a-10,c-10),r("SERVICE PANEL",a/2,c*.32,36,"#22344fd8",600,2),r("QUARTER TURN TO OPEN",a/2,c*.7,23,"#22344fd8",500,2)}),i("dial",0,450,512,512,a=>{e.translate(a/2,a/2),e.strokeStyle="#3c2a1c",e.lineWidth=2.5,e.beginPath(),e.arc(0,0,178,.75*je,2.25*je),e.stroke();for(let l=0;l<=40;l++){let f=(-.75+1.5*l/40)*je,u=l%5===0;e.lineWidth=u?8:3,e.beginPath(),e.moveTo(214*Math.sin(f),-214*Math.cos(f)),e.lineTo((u?172:193)*Math.sin(f),-(u?172:193)*Math.cos(f)),e.stroke()}e.lineWidth=11,e.strokeStyle="#a5562c",e.beginPath(),e.arc(0,0,150,.75*je,.92*je),e.stroke();let c=e.createRadialGradient(0,0,130,0,0,256);c.addColorStop(0,"#6b431c00"),c.addColorStop(1,"#6b431c88"),e.fillStyle=c,e.fillRect(-a/2,-a/2,a,a)});let o=new _i(n);return o.colorSpace=Gt,o.anisotropy=4,{sheet:o,art:t}}function V1(n){let e=P1({ivory:[15128766,0,.34,0,.3],navy:[729415,.15,.22,0,.3],gold:[14918487,.8,.27,.2],inlay:[13011528,.8,.44,.3],polished:[16766354,.9,.16,.1],bronze:[9656114,.74,.38,.32],silver:[13028048,.9,.23,.24],steel:[5265510,.72,.38,.38],dark:[1843756,.45,.5,.3],web:[2765378,.6,.42,.45],wall:[1845824,.4,.5,.4],panel:[1321546,.25,.42,.25],void:[197896,0,.9],throat:[1924472,.3,.5,0,0,.75],rubber:[1514016,0,.82],seam:[7035461,.2,.6],bare:[11840672,.75,.38,.5],primer:[9146236,.1,.62],cream:[15325364,0,.72],leather:[7618591,0,.48,0,.1,.3],cabin:[1780290,.1,.7,0,0,.3],boot:[4860952,0,.46,0,.1,.22],service:[16751166,0,.4,0,0,3],warm:[16765594,0,.4,0,0,2.4],work:[16773334,0,.4,0,0,3.2],dial:[16758629,0,.4,0,0,1.7],ion:[8381695,0,.4,0,0,2.4],beacon:[16771528,0,.3,0,0,1.4],power:[12186111,0,.4,0,0,1.2],fuel:[15184474,0,.35,0,0,.3]}),{sheet:t,art:i}=lw(),r=P1({glass:[795206,.3,.06],ink:[16777215,.05,.5,0,1]}),s={sunrise:{value:1},service:{value:1},power:{value:1}},o={value:new Ne(15128766)};function a(_,y,x,b){return{lampAt:{value:new Xt(..._)},lampTint:{value:new Ne(...y)},lampCone:{value:new Ee(...x)},baked:{value:new Ee(...b)},sunrise:s.sunrise,service:s.service,seamGround:o}}let c=[a([0,5.1,8.7],[2.1,1.76,1.32],[.42,.74],[1,0]),a([4.2,3.9,4.4],[1.9,1.6,1.2],[.3,.7],[1,0]),a([-6.1,3.7,4.7],[1.6,1.36,1.05],[.3,.7],[1,0]),a([0,5.1,8.9],[1.9,1.75,1.55],[-.25,.85],[0,1]),a([0,5.1,8.4],[4.2,3.5,2.6],[.2,.7],[0,0])],l=c.map(_=>_.lampTint.value.clone()),f=D1(e),u=D1(r),d=(_,y,x)=>{_(f,u,i),n.add(f.take(L1(e,c[y],{bay:!0}),"Hangar "+x))};d(QM,0,"aircraft"),d(sw,1,"rover"),d(ow,2,"pumps"),d(aw,3,"frames"),n.add(u.take(L1(r,c[4],{bay:!0,overlay:t}),"Hangar glazing and labels")),n.add(cw(s));let{slot:h,paint:g}=e,v=new Ne(16751166),m=new Ne(16730658),p=new Ne;return{update(_,y){let{dawn:x=.5,alert:b=0}=y??{};s.sunrise.value=x<.5?Ze(.06,1,x*2):Ze(1,2.1,x*2-1),s.service.value=1-.8*b,s.power.value=1-.72*b,c.forEach((M,T)=>M.lampTint.value.copy(l[T]).multiplyScalar(1-(T===1?.35:.74)*b)),p.copy(v).lerp(m,b),g[h.service].set(p.r,p.g,p.b,Ze(3,1.1,b)),g[h.work].w=Ze(3.2,.35,b),g[h.warm].w=Ze(2.4,.9,b),g[h.power].w=Ze(1.1,4.2,b),g[h.beacon].w=1.3+.5*Math.sin(_*.9)}}}var gn=Math.PI,{clamp:Jn,damp:mn,lerp:Yt,smoothstep:jn}=ht,ys=n=>Math.atan2(Math.sin(n),Math.cos(n)),zi=(n,e,t,i=0,r=0)=>({rgb:new Ne(n).toArray(),finish:[e,t,r,i]}),dp={graphite:zi(1714745,.5,0),shadow:zi(395792,.6,0),steel:zi(5925496,.36,.85),lapis:zi(1192010,.16,0),inlay:zi(1192010,.16,0,-1),brass:zi(16764540,.26,1),ivory:zi(15326404,.28,0,.3),rubber:zi(726048,.62,0),cyan:zi(3661045,.3,0,0,1.5),amber:zi(16747807,.25,0,0,2)},ao=.2,qc=.024,Nu;function hw(){if(Nu)return Nu;let n=256,e=7,t=new Uint8Array(n*n*2),i=4391,r=()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296,s=Float32Array.from({length:e*e*2},()=>.12+.76*r()),o=Float32Array.from({length:256},r),a=(l,f,u)=>{let d=Math.floor(l*u),h=Math.floor(f*u),g=jn(l*u-d,0,1),v=jn(f*u-h,0,1),m=(p,_)=>o[_%u*16+p%u];return Yt(Yt(m(d,h),m(d+1,h),g),Yt(m(d,h+1),m(d+1,h+1),g),v)};for(let l=0;l<n;l++)for(let f=0;f<n;f++){let u=(f+.5)/n,d=(l+.5)/n,h=u*e+.22*Math.sin(2*gn*(3*d+u)),g=d*e+.22*Math.sin(2*gn*(2*u-d)),v=Math.floor(h),m=Math.floor(g),p=9,_=9;for(let b=-1;b<=1;b++)for(let M=-1;M<=1;M++){let T=2*((m+b+e)%e*e+(v+M+e)%e),R=v+M+s[T]-h,S=m+b+s[T+1]-g,w=R*R+S*S;w<p?(_=p,p=w):w<_&&(_=w)}p=Math.sqrt(_)-Math.sqrt(p);let y=.6*a(u,d,5)+.4*a(d,u,13),x=2*(f+l*n);t[x]=255*(1-jn(p,.012,.062))*(.35+.65*y),t[x+1]=255*y}let c=new qt(t,n,n,lr);return c.magFilter=St,c.minFilter=Ft,c.generateMipmaps=!0,c.anisotropy=4,c.wrapS=c.wrapT=kt,c.needsUpdate=!0,Nu=c}var ku=`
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
`;function pp(n){let e=new ft({vertexColors:!0,roughness:1,metalness:1});return n.relief={value:hw()},e.addEventListener("dispose",()=>Nu.dispose()),e.onBeforeCompile=t=>{Object.assign(t.uniforms,n),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
        attribute vec4 finish;
        varying vec4 vFinish;
        varying vec2 vTile;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vFinish = finish;
        vTile = uv;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
        varying vec4 vFinish;
        varying vec2 vTile;
        uniform sampler2D relief;
        uniform float lamp;
        ${ku}`).replace("#include <color_fragment>",`#include <color_fragment>
        vec2 trace = texture2D(relief, vTile).rg;
        float craze = max(vFinish.w, 0.) * trace.r;
        // Star and cross, one cell to the band: two squares, one turned, whose points
        // meet the next star. The line is a twentieth of the band and thins to a tint below a pixel.
        vec2 cell = vTile * ${(ao/qc).toFixed(5)}, corner = abs(fract(cell + .5) - .5);
        float pixel = max(length(dFdx(cell)), length(dFdy(cell)));
        float edge = abs(min(max(corner.x, corner.y), (corner.x + corner.y) * .70711) - .35355);
        float wire = max(-vFinish.w, 0.) * (1. - smoothstep(.018, .034 + pixel, edge)) * .052 / (.052 + .6 * pixel);
        diffuseColor.rgb *= mix(vec3(1.), vec3(.62, .5, .38), craze) * (.9 + .2 * trace.g);
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(1., .617, .202), wire);`).replace("#include <roughnessmap_fragment>","float roughnessFactor = clamp(vFinish.x * (.8 + .4 * trace.g) + .2 * craze, .06, 1.);").replace("#include <metalnessmap_fragment>","float metalnessFactor = mix(vFinish.y, 1., wire);").replace("#include <emissivemap_fragment>","totalEmissiveRadiance += vColor.rgb * vFinish.z * lamp;").replace("#include <opaque_fragment>",`
        vec3 eye = (vec4(vViewPosition, 0.) * viewMatrix).xyz;
        vec3 bounce = inverseTransformDirection(reflect(-normalize(vViewPosition), normal), viewMatrix);
        float grazing = pow(1. - saturate(dot(normal, normalize(vViewPosition))), 5.);
        vec3 mirror = mix(vec3(.045), diffuseColor.rgb, metalnessFactor);
        outgoingLight += gallery(cameraPosition - eye, bounce, .7 * roughnessFactor * roughnessFactor, 1. - .75 * metalnessFactor) *
          (mirror + (1. - mirror) * grazing * (1. - roughnessFactor));
        #include <opaque_fragment>`)},e}function mp(n){let e=[],t=[],i=[],r=[],s=[],o=[],a=[],c=[],l=[],f=[],u=new V,d=new V,h=new Oe,g=new Qt,v=1;function m(I,L,D,k,U){let G=new zo;G.name=I,G.position.set(D*v,k,U),(L??n).add(G);let F=L?t[e.indexOf(L)]:[0,0,0];return e.push(G),t.push([F[0]+D*v,F[1]+k,F[2]+U]),G}let p=new Map;function _(I,L,D,k,U,G){I=Math.max(I,0)/2,L=Math.max(L,0)/2,D=Math.min(D,I,L);let F=Math.abs(I-L)<1e-5&&I-D<1e-5,O=F?-k:k;p.has(O)||p.set(O,Array.from({length:k},(re,he)=>{let X=k>1?he/(k-1)*gn/2:0,ne=F?1:.85;return k>1?[Math.max(0,Math.cos(X))**ne,Math.sin(X)**ne]:[1,1]}));let Y=p.get(O),j=new Float64Array(8*k);for(let re=0;re<k;re++){let he=Y[re][0]*D+I-D,X=Y[re][1]*D+L-D,ne=Y[re][1]*D+I-D,ve=Y[re][0]*D+L-D;j[2*re]=U+he,j[2*re+1]=G+X,j[2*(re+k)]=U-ne,j[2*(re+k)+1]=G+ve,j[2*(re+2*k)]=U-he,j[2*(re+2*k)+1]=G-X,j[2*(re+3*k)]=U+ne,j[2*(re+3*k)+1]=G-ve}return j}let y=(I,L,D)=>{let k=I[2*L]-I[2*D],U=I[2*L+1]-I[2*D+1];return Math.sqrt(k*k+U*U)},x=[0,0,0],b=[!1,!1];function M(I,L,D,{k=6,at:U=x,caps:G=b,shape:F=_,face:O=null,blend:Y=null,flute:j=0}={}){let re=e.indexOf(I),he=Y?e.indexOf(Y[0]):re,X=4*k,ne=t[re],ve=D.length-1,we=D.map(z=>F(z[1],z[2],z[3],k,z[5]??0,z[6]??0)),xe=D.map(()=>new Float64Array(3*X)),Ce=D.map(()=>new Float64Array(3*X));function ke(z,ae,se,ee,K){z[3*ae]+=se,z[3*ae+1]+=ee,z[3*ae+2]+=K}for(let z=1;z<=ve;z++){let ae=we[z-1],se=we[z],ee=D[z][0]-D[z-1][0];for(let K=0;K<X;K++){let J=(K+1)%X,ue=se[2*J]-ae[2*K],fe=se[2*J+1]-ae[2*K+1],Ae=se[2*K]-ae[2*J],Me=se[2*K+1]-ae[2*J+1],Pe=(fe-Me)*ee,$=(Ae-ue)*ee,ye=ue*Me-fe*Ae;ke(Ce[z-1],K,Pe,$,ye),ke(Ce[z-1],J,Pe,$,ye),ke(xe[z],K,Pe,$,ye),ke(xe[z],J,Pe,$,ye)}}function B(z,ae){for(let se=k-1;se<X;se+=k){let ee=(se+1)%X;if(!(y(ae,se,ee)>1e-6))for(let K=0;K<3;K++)z[3*se+K]=z[3*ee+K]=z[3*se+K]+z[3*ee+K]}}h.makeRotationFromEuler(g.set(U[3]??0,U[4]??0,U[5]??0));let q=U.length>3,Q=L==="z"==v<0;function ie(z,ae,se,ee,K,J,ue,fe,Ae,Me){L==="z"?(u.set(z,ae,se),d.set(ee,K,J)):L==="y"?(u.set(z,se,ae),d.set(ee,J,K)):(u.set(se,ae,z),d.set(J,K,ee)),q&&(u.applyMatrix4(h),d.applyMatrix4(h)),d.normalize();let Pe=Ae.rgb,$=Ae.finish,ye=Y?Math.round(255*jn((se-Y[1])/(Y[2]-Y[1]),0,1)):0;return i.push(ne[0]+v*(u.x+U[0]),ne[1]+u.y+U[1],ne[2]+u.z+U[2]),r.push(v*d.x,d.y,d.z),s.push(ue/ao,fe/ao),o.push(Pe[0]*Me,Pe[1]*Me,Pe[2]*Me),a.push($[0],$[1],$[2],$[3]),c.push(re,he,0,0),l.push(255-ye,ye,0,0),i.length/3-1}function Z(z){let ae=0;for(let se=0;se<X;se++)ae+=y(z,(se+1)%X,se);return ae}function le(z){ge=-qc/2,P=Math.round((Z(we[z])+Z(we[z+1]))/2/W(z+1)),N=P*qc/Z(we[z])}function oe(z,ae,se){Q?f.push(z,se,ae):f.push(z,ae,se)}let ce=D[0][4],ge=0,Te=0,N=1,P=0,W=z=>Math.abs(D[z][0]-D[z-1][0])+Math.abs(D[z][1]-D[z-1][1])/2,te=z=>Math.atan2(D[z][1]+D[z][2]-D[z-1][1]-D[z-1][2],4*(D[z][0]-D[z-1][0]));function de(z,ae){let se=we[z],ee=D[z][7]??1,K=i.length/3,J=0;for(let ue=0;ue<=X;ue++){let fe=ue%X;ue&&(J+=y(se,fe,ue-1)),ie(se[2*fe],se[2*fe+1],D[z][0],ae[3*fe],ae[3*fe+1],ae[3*fe+2],J*N,ge,ce,j&&ue%2?ee*j:ee)}return K}for(let z=0;z<=ve;z++){let ae=xe[z],se=Ce[z],ee=z>0&&z<ve;B(ae,we[z]),B(se,we[z]);let K=ee&&Math.abs(ys(te(z+1)-te(z)))>.72;if(z){let fe=ce.finish[3]<0;ge+=fe?qc:W(z),fe&&(N=P*qc/Z(we[z]))}if(!K)for(let fe=0;fe<ae.length;fe++)ae[fe]=se[fe]=ae[fe]+se[fe];let J=D[z][4]??ce,ue=de(z,z?ae:se);if(z)for(let fe=0;fe<X;fe++){let Ae=(fe+1)%X;y(we[z-1],fe,Ae)>1e-6&&oe(Te+fe,Te+fe+1,ue+fe+1),y(we[z],fe,Ae)>1e-6&&oe(Te+fe,ue+fe+1,ue+fe)}Te=ue,ee&&(K||J!==ce)&&(J!==ce&&J.finish[3]<0&&le(z),ce=J,Te=de(z,se),N=1),ce=J}for(let z=0;z<2;z++){if(!G[z])continue;let ae=z?ve:0,se=we[ae],ee=z?1:-1,K=D[ae][7]??1,J=D[ae][0],ue=z?O??ce:D[0][4],fe=D[ae][5]??0,Ae=D[ae][6]??0,Me=ie(fe,Ae,J,0,0,ee,fe,Ae,ue,K);for(let Pe=0;Pe<X;Pe++)ie(se[2*Pe],se[2*Pe+1],J,0,0,ee,se[2*Pe],se[2*Pe+1],ue,K);for(let Pe=0;Pe<X;Pe++){let $=(Pe+1)%X;y(se,Pe,$)<1e-6||(z?oe(Me,Me+1+Pe,Me+1+$):oe(Me,Me+1+$,Me+1+Pe))}}}function T(I,L,D,k,{edge:U=[.02,.02],steps:G=3,turns:F=3,k:O=5,at:Y,face:j,pool:re=.72}={}){let he=k[0][0],X=k.at(-1)[0],[ne,ve]=Array.isArray(U)?U:[U,U],we=[];for(let Ce=0;Ce<=F;Ce++)we.push([he+ne*(1-Math.cos(Ce/F*gn/2)),ne*(1-Math.sin(Ce/F*gn/2))]);for(let Ce=1;Ce<G;Ce++)we.push([Yt(he+ne,X-ve,Ce/G),0]);for(let Ce=F;Ce>=0;Ce--)we.push([X-ve*(1-Math.cos(Ce/F*gn/2)),ve*(1-Math.sin(Ce/F*gn/2))]);let xe=(Ce,ke)=>{let B=1;for(;B<k.length-1&&Ce>k[B][0];)B++;let q=k[B-1],Q=k[B],ie=Q[0]-q[0],Z=ge=>ge===0||ge===k.length-1?((k[ge||1][ke]??0)-(k[(ge||1)-1][ke]??0))/(k[ge||1][0]-k[(ge||1)-1][0]):((k[ge+1][ke]??0)-(k[ge-1][ke]??0))/(k[ge+1][0]-k[ge-1][0]),le=(Ce-q[0])/ie,oe=le*le,ce=oe*le;return(2*ce-3*oe+1)*(q[ke]??0)+(ce-2*oe+le)*ie*Z(B-1)+(3*oe-2*ce)*(Q[ke]??0)+(ce-oe)*ie*Z(B)};M(I,D,we.map(([Ce,ke],B)=>[Ce,xe(Ce,1)-2*ke,xe(Ce,2)-2*ke,Math.max(xe(Ce,3)-ke,.002),B?void 0:L,xe(Ce,4),xe(Ce,5),Yt(1,re,Math.min(1,ke/Math.max(.008,Math.min(ne,ve)))**2)]),{k:O,at:Y,face:j,caps:[!0,!0]})}function R(I,L,D,{k=7,caps:U=[!0,!0],...G}={}){M(I,L,D.map(([F,O,Y,j])=>[F,2*O,2*O,O,Y,0,0,j]),{k,caps:U,...G})}function S(I,L,D,k,U,G,{k:F=7,...O}={}){M(I,L,G.map(([Y,j,re,he])=>[Y,D+2*j,k+2*j,U+j,re,0,0,he]),{k:F,...O})}function w(I,L,D,k,U,G,F=0){let O=F?[[-G/2,k-2*F,U-2*F,F,L],[F-G/2,k,U,2*F],[G/2-F,k,U,2*F],[G/2,k-2*F,U-2*F,F]]:[[-G/2,k,U,0,L],[G/2,k,U,0]];M(I,"z",O,{k:F?2:1,at:D,caps:[!1,!0]})}function A(I,L,D,k,U,G,F){let O=e.indexOf(I),Y=t[O],j=0,re=0;for(let[he,X]of G)j+=he/G.length,re+=X/G.length;G.forEach(([he,X],ne)=>{let[ve,we]=G[(ne+1)%G.length],xe=i.length/3;d.set(ve-j,we-re,-F).cross(u.set(he-j,X-re,-F)).multiplyScalar(-1).normalize();for(let[Ce,ke,B]of[[j,re,F],[he,X,0],[ve,we,0]])i.push(Y[0]+D+Ce,Y[1]+k+ke,Y[2]+U+B),r.push(d.x,d.y,d.z),s.push(Ce/ao,ke/ao),o.push(...L.rgb),a.push(...L.finish),c.push(O,O,0,0),l.push(255,0,0,0);f.push(xe,xe+1,xe+2)})}function E(I,L,D,k){let U=i.length/3;for(let G=0;G<L;G++)for(let F=0;F<I;F++){let{p:O,normal:Y,bone:j,tone:re=1,coat:he=D}=k(F,G/(L-1)),X=e.indexOf(j),ne=t[X];if(d.set(...Y).normalize(),i.push(ne[0]+O[0],ne[1]+O[1],ne[2]+O[2]),r.push(d.x,d.y,d.z),s.push(O[0]/ao,O[1]/ao),o.push(he.rgb[0]*re,he.rgb[1]*re,he.rgb[2]*re),a.push(...he.finish),c.push(X,X,0,0),l.push(255,0,0,0),F&&G){let ve=U+G*I+F;f.push(ve-I-1,ve-I,ve,ve-I-1,ve,ve-1)}}}function C(I,L,D){let k=new Ye;k.setIndex(f),k.setAttribute("position",new Le(i,3)),k.setAttribute("normal",new Le(r,3)),k.setAttribute("uv",new Le(s,2)),k.setAttribute("color",new Le(o,3)),k.setAttribute("finish",new Le(a,4)),k.setAttribute("skinIndex",new ko(c,4)),k.setAttribute("skinWeight",new ko(l,4,!0));let U=new ec(k,I);return n.add(U),n.updateMatrixWorld(!0),U.bind(new tc(e)),U.boundingSphere=new nn(L,D),k.addEventListener("dispose",()=>U.skeleton.dispose()),U}return{joint:m,sweep:M,pod:T,turned:R,frame:S,block:w,gem:A,sheet:E,finish:C,mirror(I){v=I}}}function uw(n){return new xt({uniforms:n,vertexShader:`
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
      ${ku}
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
      }`})}function fw(){let s=[],o=[],a=[],c=new V;for(let f=0;f<17;f++)for(let u=0;u<25;u++){let d=2*u/24-1,g=(2*f/16-1)*.2425/2,v=Math.max(0,Math.abs(g)-.2425/2+.056),m=d*(.4525/2-.056+Math.sqrt(Math.max(0,.056*.056-v*v))),p=2*m/.4525,_=2*g/.2425;if(s.push(m,g+.151,.1825+.0125*(1-p*p)*(1-_*_)**.6),c.set(.1*p+.1*p**5,.12*_+.14*_**5,1).normalize().toArray(o,o.length),u&&f){let y=f*25+u;a.push(y-25-1,y-25,y,y-25-1,y,y-1)}}let l=new Ye;return l.setIndex(a),l.setAttribute("position",new Le(s,3)),l.setAttribute("normal",new Le(o,3)),l}function dw(n){return new xt({transparent:!0,depthWrite:!1,uniforms:{feet:n},vertexShader:"varying vec2 at; void main(){ at=position.xz; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:`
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
      }`})}function pw(n=.099){let e=[1,-1].map(u=>({side:u,x:0,z:0,yaw:0,pitch:0,lift:0,swing:-1,start:0,fromX:0,fromZ:0,fromYaw:0,fromPitch:0})),t={feet:e,cycle:.03,duty:.6,speed:0,turn:0,surge:0,drift:0,stepping:!1},i,r,s=0,o=0,a=0;function c(u,d,h,g){u.x=d+u.side*n*Math.cos(g),u.z=h-u.side*n*Math.sin(g),u.yaw=g,u.pitch=u.lift=0,u.swing=-1}let l=(u,d,h,g)=>Math.hypot(d+u.side*n*Math.cos(g)-u.x,h-u.side*n*Math.sin(g)-u.z);function f(u,d,h,g){let v=Jn(g,0,.1);if(i===void 0||Math.hypot(u-i,d-r)>.55){for(let E of e)c(E,u,d,h);return o=a=t.speed=t.turn=t.surge=t.drift=0,t.cycle=.03,t.stepping=!1,i=u,r=d,s=h,t}if(!v)return t;let m=o,p=a,_=Math.sin(h),y=Math.cos(h);o=mn(o,(u-i)/v,20,v),a=mn(a,(d-r)/v,20,v),t.turn=mn(t.turn,ys(h-s)/v,12,v);let x=(o-m)/v,b=(a-p)/v;t.surge=mn(t.surge,x*_+b*y,7,v),t.drift=mn(t.drift,x*y-b*_,7,v),i=u,r=d,s=h;let M=t.speed=Math.hypot(o,a),T=Math.max(t.stepping&&M<.6?1.4:0,.95+.75*M-.055*M*M);t.duty=mn(t.duty,Math.min(.6,.4*T/Math.max(M,.01)),14,v);let R=t.stepping?.015:.05,S=t.stepping?.08:.3,w=!1;for(let E of e)w||(w=E.swing>=0||l(E,u,d,h)>R||Math.abs(ys(E.yaw-h))>S);t.stepping=M>.05||w;let A=Math.min(1,M*t.duty/T/.3);t.stepping&&(t.cycle=(t.cycle+v*T)%1);for(let E of e){let C=E.side<0?.5:0,I=(t.cycle+C)%1,L=l(E,u,d,h),D=Math.abs(ys(E.yaw-h));if(E.swing<0&&t.stepping){let X=e[E.side<0?0:1].swing<0&&(L>.33||D>.8);(X||I>=t.duty&&(M>.05||L>.012||D>.06))&&(E.swing=0,E.fromX=E.x,E.fromZ=E.z,E.fromYaw=E.yaw,E.fromPitch=E.pitch,X&&(t.cycle=(t.duty+1-C)%1,I=t.duty),E.start=I)}if(E.swing<0){let he=I<t.duty?I/t.duty:0;E.pitch=A*(.32*(1-jn(he,0,.16))-.72*jn(he,.6,1)),E.lift=0;continue}let k=I<E.start,U=E.swing=k?1:(I-E.start)/(1-E.start),G=((k?0:1)-I+.5*t.duty)/T,F=h+Jn(t.turn*G,-.5,.5),O=u+o*G+E.side*n*Math.cos(F),Y=d+a*G-E.side*n*Math.sin(F),j=jn(U,.05,.9);E.x=Yt(E.fromX,O,j),E.z=Yt(E.fromZ,Y,j),E.yaw=E.fromYaw+ys(F-E.fromYaw)*j,E.pitch=Yt(E.fromPitch,.32*A,jn(U,.08,.85));let re=Math.hypot(O-E.fromX,Y-E.fromZ)+.12*Math.abs(ys(F-E.fromYaw));E.lift=Math.min(.11,.012+.11*re)*Math.sin(gn*U**.85)**1.5,U===1&&(E.swing=-1,E.lift=0)}return t.stepping||(t.cycle=.03),t}return{gait:t,update:f}}var Bu=.277,G1=.09,mw=-.088,gw=.13;function vw(n){let{graphite:e,shadow:t,steel:i,lapis:r,inlay:s,brass:o,ivory:a,rubber:c,cyan:l,amber:f}=dp,u=n.joint("Pelvis",null,0,.59,0),d=n.joint("Torso",u,0,.085,0),h=n.joint("Gimbal",d,0,.342,0),g=(b,M)=>Array.from({length:16},(T,R)=>{let S=R*gn/8+gn/2,w=R%2?b*M:b;return[w*Math.cos(S),w*Math.sin(S)]});function v(b,M,T,R,S,w,A={}){let E=[];for(let C=0;C<=w*2;C++){let I=C/(w*2);E.push([Yt(T,R,I),(C%2?.89:1)*Yt(S[0],S[1],I),C?void 0:c,C%2?.45:1.25])}n.turned(b,M,E,{k:5,caps:[!1,!1],...A})}let m=(b,M,T,R=1)=>{let w=R<0?o:e,A=R<0?e:o;return[[b,T-.003,w],[b+.003,T,e],[M-.003,T,A],[M,T-.003,e]]};n.pod(u,e,"y",[[-.062,.24,.17,.07],[-.01,.322,.212,.085],[.045,.318,.206,.085],[.078,.262,.176,.075]],{edge:[.028,.02],k:6,steps:3}),n.frame(u,"y",.322,.212,.085,[[.0145,-.003,o],[.0155,8e-4],[.0185,8e-4],[.0195,-.003]]),n.pod(u,i,"z",[[.09,.082,.046,.014],[.1125,.078,.042,.013]],{edge:[.002,.003],k:4,turns:1,steps:1,at:[0,.019,0]}),n.block(u,t,[0,.019,.1125],.046,.005,.0012),v(u,"y",.066,.128,[.118,.112],3,{blend:[d,.068,.124]}),n.pod(d,a,"y",[[.03,.3,.212,.085],[.09,.356,.254,.098],[.185,.394,.282,.108],[.255,.372,.266,.104],[.296,.292,.212,.092]],{edge:[.03,.034],k:7,steps:6,turns:4}),n.frame(d,"z",.283,.216,.055,[[.085,.014,e],[.139,.0112],[.15,.0105],[.1535,.007],[.1535,.001,o],[.1505,-.002,t],[.144,-.002]],{at:[0,.163,0]}),n.pod(d,r,"z",[[.07,.28,.213,.054],[.1465,.28,.213,.054]],{edge:[.002,4e-4],k:7,steps:1,turns:1,at:[0,.163,0],pool:1}),n.gem(d,o,0,.192,.1466,g(.05,.66),4e-4),n.gem(d,r,0,.192,.1468,g(.0455,.66),5e-4),n.gem(d,o,0,.192,.1472,g(.019,.62),4e-4),n.gem(d,l,0,.192,.1475,g(.015,.62),.0016),[[[0,1,.5,0],[.5,0,1,1]],[[0,0,0,1],[0,1,1,1],[0,.5,.8,.5],[0,0,1,0]],[[1,1,0,1],[0,1,0,0],[0,0,1,0],[1,0,1,.47],[1,.47,.56,.47]],[[0,0,.5,1],[.5,1,1,0],[.19,.39,.81,.39]]].forEach((b,M)=>{for(let[T,R,S,w]of b){let A=(S-T)*.02,E=(w-R)*.026;n.block(d,a,[(M-1.5)*.035+(T+S-1)*.01,.082+(R+w)*.013,.1468,0,0,Math.atan2(E,A)],Math.hypot(A,E)+.0032,.0036,.0012)}}),n.pod(d,e,"z",[[-.176,.222,.186,.046],[-.1,.262,.222,.055]],{edge:[.01,.01],k:6,turns:2,steps:2,at:[0,.165,0]}),n.frame(d,"z",.262,.222,.055,[[-.131,.0015,o],[-.13,.0035],[-.127,.0035],[-.126,.0015]],{at:[0,.165,0],k:5}),n.pod(d,t,"z",[[-.1768,.15,.108,.018],[-.168,.15,.108,.018]],{edge:.001,k:4,turns:1,steps:1,at:[0,.15,0]});for(let b=0;b<5;b++)n.block(d,i,[0,.11+b*.02,-.1765,.6,0,0],.138,.0035,.012);n.turned(d,"y",[[.262,.126,a,.8],[.288,.1205],[.2965,.1165],[.2965,.1145,t],[.295,.1145],[.295,.1125,e],[.3,.1125,o],[.303,.1095,e],[.303,.1015],[.297,.099]],{k:9,caps:[!1,!1]}),v(d,"y",.286,.352,[.0985,.076],4,{k:9,blend:[h,.292,.344]}),n.pod(h,a,"z",[[-.212,.496,.33,.124],[-.1,.521,.352,.128],[.045,.521,.352,.128],[.156,.508,.338,.12]],{edge:[.1,.062],k:9,steps:3,turns:6,at:[0,.151,0],pool:.82}),n.frame(h,"z",.521,.352,.128,[[-.062,-.004,e],[-.062,.0045],[-.059,.0075],[-.041,.0075,o],[-.0385,.005,t],[-.0385,.003,s],[-.0145,.003,t],[-.0145,.005,o],[-.012,.0075,e],[.006,.0075],[.009,.0045],[.009,-.004]],{at:[0,.151,0],k:8}),n.frame(h,"z",.484,.274,.072,[[.1,-.004,t],[.126,-.002],[.134,.01],[.137,.012],[.137,.014,e],[.1815,.014,o],[.187,.0085,e],[.187,-.0085,o],[.1846,-.0109,t],[.1826,-.0145],[.1808,-.0195],[.1785,-.032]],{at:[0,.151,0],k:9}),n.pod(h,e,"z",[[-.219,.232,.102,.018],[-.2,.236,.106,.019]],{edge:[.003,.002],k:5,turns:1,steps:1,at:[0,.15,0]}),n.pod(h,t,"z",[[-.2196,.15,.036,.006],[-.21,.15,.036,.006]],{edge:4e-4,k:3,turns:1,steps:1,at:[0,.15,0]}),n.block(h,l,[0,.151,-.22,0,gn,0],.112,.006,.002);for(let b of[-.098,.098])for(let M of[.115,.185])n.turned(h,"z",[[-.22,.0032,i],[-.2194,.0038,t],[-.2194,.0052],[-.217,.0052]],{k:3,at:[b,M,0],caps:[!0,!1]}),n.block(h,t,[b,M,-.22,0,gn,b*9],.005,.0011,6e-4);for(let b of[-1,1])for(let M=0;M<3;M++){let T=.06+M*.17;n.block(h,t,[b*(.148+.1*Math.sin(T)),.15,-.1115-.1*Math.cos(T),0,gn-b*T,0],.006,.046,.004)}let _=n.joint("Aerial",h,.268,.176,-.068),y=n.joint("Whip",_,0,.062,0);n.turned(_,"y",[[-.016,.016,e],[.01,.0165,o],[.013,.0135],[.013,.0085,i],[.03,.0092],[.034,.0078],[.038,.0088],[.042,.0074],[.046,.0084],[.05,.007],[.064,.0052]],{k:5}),n.turned(y,"y",[[-.004,.005,i],[.068,.0034],[.068,.008,o],[.0705,.008],[.0705,.007,f],[.079,.0112],[.0865,.0136],[.094,.0122],[.0995,.0066],[.101,0]],{k:5});let x=[];for(let b of[1,-1]){n.mirror(b);let M={at:[0,.146,-.025],k:7,caps:[!1,!1]};n.turned(h,"x",[[.226,.11,t],[.2635,.11],[.2635,.107,e],[.283,.107],[.286,.104],[.286,.0945,o],[.2835,.092,r],[.279,.0915],[.279,.08,o],[.2815,.0775,e],[.2815,.074],[.278,.0735]],M),n.turned(h,"x",[[.279,.074,i],[.283,.056]],{...M,k:9,flute:.3}),n.turned(h,"x",[[.279,.056,t],[.285,.056],[.285,.0545,e],[.287,.0525],[.287,.03,o],[.285,.028,t],[.279,.027],[.279,.018],[.279,.017,f],[.2825,.015],[.284,0]],M);let T=n.joint("Shoulder",d,.229,.222,0),R=n.joint("Elbow",T,0,-.221,0),S=n.joint("Gripper",R,0,-.202,0),w=n.joint("Fingers",S,-.004,-.07,0);v(d,"x",.172,.216,[.044,.056],2,{at:[0,.222,0],blend:[T,.176,.212]}),n.pod(T,e,"x",[[-.036,.15,.15,.068],[.01,.17,.16,.072],[.078,.146,.136,.062]],{edge:[.014,.04],k:6,steps:2,turns:4,at:[0,.006,0],pool:.8}),n.frame(T,"x",.16,.154,.07,[[-.0265,-.003,o],[-.0255,.0012],[-.0225,.0012],[-.0215,-.003]],{at:[0,.006,0],k:6}),n.turned(T,"x",[[.07,.044,t],[.0785,.044],[.0785,.042,e],[.082,.042],[.0845,.0395],[.0845,.035,o],[.0822,.0327,r],[.0795,.0325],[.0795,.017,i],[.0835,.017],[.0855,.015],[.0855,0]],{k:6,at:[0,.006,0],caps:[!1,!1]}),n.block(T,t,[.0857,.006,0,0,gn/2,.5],.02,.0032,.001),v(T,"y",-.156,-.06,[.04,.047],4),n.turned(T,"y",[[-.19,.04,i],[-.18,.0455],...m(-.18,-.15,.0485,-1),[-.146,.0425]],{k:5}),n.turned(R,"x",[[-.05,.03,t],...m(-.05,-.04,.0435,-1),[-.04,.0415,i],[.04,.0415],...m(.04,.05,.0435),[.05,.0325,e],[.047,.03,t],[.047,.0125,i],[.0515,.0115],[.0515,0]],{k:6,caps:[!0,!1]}),n.pod(R,a,"y",[[-.187,.114,.124,.046],[-.14,.122,.134,.05],[-.08,.106,.118,.046],[-.03,.078,.088,.036]],{edge:[.012,.018],k:6,steps:3}),n.pod(R,e,"x",[[.046,.044,.088,.014],[.065,.038,.082,.012]],{edge:[.002,.003],k:4,turns:1,steps:1,at:[0,-.122,0]}),n.block(R,o,[.0651,-.122,0,0,gn/2,0],.0028,.05,8e-4),n.turned(R,"y",[[-.206,.04,c],[-.202,.0475],...m(-.202,-.186,.051)],{k:5}),n.pod(S,i,"y",[[-.074,.046,.092,.02],[-.03,.056,.096,.024],[.004,.058,.07,.026]],{edge:[.008,.012],k:4,steps:2,turns:2}),n.pod(S,e,"x",[[.016,.086,.058,.018],[.036,.08,.052,.016]],{edge:[.002,.004],k:4,turns:1,steps:1,at:[0,-.038,0]});for(let I=-1;I<=1;I++){let L=I?0:.004;n.pod(w,a,"y",[[-.036-L,.024,.0255,.0105],[.004,.026,.0275,.0115]],{edge:[.004,.006],k:3,turns:1,steps:1,at:[0,0,I*.03]}),n.pod(w,c,"y",[[-.038,.021,.0235,.0095],[.006,.021,.0235,.0095]],{edge:[.01,.004],k:3,turns:2,steps:1,at:[-5e-4,-.034-L,I*.03,0,0,-.62]})}n.pod(S,a,"y",[[-.034,.023,.025,.01],[.01,.027,.029,.012]],{edge:[.005,.008],k:4,turns:2,steps:1,at:[-.018,-.03,.049,-.55,0,-.25]}),n.pod(S,c,"y",[[-.03,.02,.022,.009],[.004,.02,.022,.009]],{edge:[.009,.004],k:3,turns:2,steps:1,at:[-.027,-.055,.066,-.12,0,-.5]});let A=n.joint("Hip",u,.099,0,0),E=n.joint("Knee",A,0,-Bu,0),C=n.joint("Ankle",E,0,-Bu,0);v(A,"y",-.108,-.018,[.058,.066],3),n.pod(A,a,"y",[[-.226,.116,.126,.048],[-.15,.142,.156,.058],[-.07,.126,.14,.055]],{edge:[.014,.032],k:6,steps:2}),n.turned(A,"y",[[-.246,.05,c],[-.234,.0555],...m(-.234,-.217,.0595)],{k:5}),n.turned(E,"x",[[-.062,.036,t],[-.062,.046,i],[-.056,.05],[.054,.05],...m(.054,.066,.047),[.066,.035,e],[.0635,.033,t],[.0625,.017],[.0625,.0165,i],[.068,.015],[.068,0]],{k:6,caps:[!0,!1]}),n.pod(E,e,"z",[[.018,.112,.112,.034],[.08,.096,.094,.028]],{edge:[.004,.018],k:6,turns:2,steps:1,at:[0,-.006,0,.1],pool:.85}),n.pod(E,a,"y",[[-.232,.106,.11,.044],[-.17,.138,.144,.055,0,-.005],[-.1,.136,.144,.055,0,-.007],[-.056,.108,.114,.045]],{edge:[.014,.022],k:6,steps:3}),n.pod(E,e,"z",[[.04,.05,.112,.014],[.073,.044,.106,.012]],{edge:[.002,.003],k:4,turns:1,steps:1,at:[0,-.146,0]}),n.block(E,o,[0,-.146,.0731],.0028,.07,8e-4),n.turned(E,"y",[[-.246,.044,t],[-.241,.0505],...m(-.241,-.224,.054)],{k:5}),v(E,"y",-Bu+.012,-.24,[.05,.046],2,{blend:[C,-.243,-.262]}),n.sweep(C,"y",[[-.09,.128,.196,.05,t,0,.03],[-.087,.15,.23,.06,,0,.034],[-.079,.166,.258,.066,,0,.036],[-.06,.17,.264,.068,,0,.037],[-.057,.166,.26,.066,,0,.037]],{k:7,caps:[!0,!1]}),n.frame(C,"y",.164,.256,.066,[[-.056,0,o],[-.055,.0025],[-.052,.0025],[-.051,-.001]],{at:[0,0,.037]}),n.pod(C,e,"y",[[-.056,.16,.25,.064,0,.036],[-.036,.16,.244,.066,0,.034],[-.004,.142,.186,.064,0,.012],[.03,.112,.124,.054,0,-.002]],{edge:[.004,.016],k:6,steps:4,pool:.8}),n.turned(C,"y",[[.016,.056,t],[.024,.056],...m(.024,.036,.0585),[.034,.05,e]],{k:6,caps:[!1,!1]}),n.pod(C,i,"z",[[.128,.066,.016,.005],[.1615,.054,.014,.004]],{edge:[.002,.002],k:3,turns:1,steps:1,at:[0,-.034,0]}),x.push({s:b,arm:T,elbow:R,hand:S,fingers:w,thigh:A,knee:E,foot:C})}return n.mirror(1),{pelvis:u,torso:d,head:h,aerial:_,whip:y,sides:x}}var Uu=n=>.004*Math.sin(n*127.1),fp=1.08;function xw(n,e={}){let t=Math.abs(n),i=Math.sign(n),r=1-jn(t,2.2,2.9),s=Math.max(0,t-.42);return e.trunk=i*r*Math.min(.38,.34*s),e.hips=i*r*Math.min(.18,.15*s),e.look=i*r*Math.min(t,fp+Math.abs(e.trunk+e.hips)/Math.max(r,1e-6)),e}function W1(n){let e=new vt;e.name="Vega",n.add(e);let t={limb:{value:new Ne(.34,.62,1.05)},house:{value:1},lamp:{value:1}},i=mp(e),{pelvis:r,torso:s,head:o,aerial:a,whip:c,sides:l}=vw(i);i.finish(pp(t),new V(0,.74,0),1.02);let f=new nt(1,1,0,0),u=new nt(1,1,1,1),d=new V(0,0,1),h=new Ve(fw(),uw({...t,lids:{value:f},mouth:{value:u},gaze:{value:d}}));h.name="Visor",o.add(h);let g=[new nt,new nt],v=new Ve(new Mt(1.3,1.3).rotateX(-gn/2),dw({value:g}));v.position.y=.003,e.add(v);let m=pw(),p=new V,_=new V,y=new Lt,x=new Lt,b={look:0,trunk:0,hips:0},M=new Qt(0,0,0,"YXZ");for(let{thigh:re}of l)re.rotation.order="ZXY";o.rotation.order="YXZ";let T={pitch:-.5,roll:0,dp:0,dr:0,bend:0,db:0},R=0,S=0,w=0,A=0,E=0,C=0,I=0,L=.2,D=0,k=0,U=.613,G=0,F=0,O=1;function Y(re,he,X,ne){let ve=Math.max(1,Math.ceil(re/.016)),we=re/ve;for(let xe=0;xe<ve;xe++)T.dp+=we*(340*(he-T.pitch)-8.5*T.dp+ne),T.dr+=we*(340*(X-T.roll)-8.5*T.dr),T.db+=we*(900*(he-T.pitch)*.5-900*T.bend-9*T.db),T.pitch+=we*T.dp,T.roll+=we*T.dr,T.bend+=we*T.db}function j(re,he,X,ne,ve,we){let xe=Jn(he,0,.1),Ce=e.position,ke=e.rotation.y,{feet:B,cycle:q,duty:Q,turn:ie,surge:Z,drift:le}=m.update(Ce.x,Ce.z,ke,xe);w=mn(w,Jn(X,0,4.6),9,xe);let oe=jn(w,.05,1.2),ce=jn(w,1.9,4.2),ge=1-oe;R=mn(R,ne?1:0,10,xe),A=mn(A,Jn(ve?.alert??0,0,1),3,xe);let Te=ve?.homing??0,N=Te>0&&Te<15.5;E=mn(E,Te>.6?N?1:.72:0,2.6,xe),C=mn(C,N&&!(Te>6.2&&Te<7.6)?1:0,3.2,xe);let P=ve?.dawn??.5;t.limb.value.setRGB(Yt(.1,.34,Math.min(1,2*P))+1.1*Math.max(0,P-.5),Yt(.24,.62,Math.min(1,2*P))+.2*Math.max(0,P-.5),Yt(.62,1.05,Math.min(1,2*P))-.7*Math.max(0,P-.5)),t.house.value=1-.55*A;let W=.5+.3*Math.sin(24*re)+.2*Math.sin(33*re+.7),te=R*Jn(W*(.72+.28*Math.sin(5.1*re)),0,1);S=mn(S,te,6,xe);let de=Math.sin(1.75*re),z=Math.sin(.43*re+.6*Math.sin(.21*re)),ae=we?.x??Ce.x+Math.sin(ke),se=we?.y??1.4,ee=we?.z??Ce.z+Math.cos(ke),K=A*jn(Math.sin(.9*re-.4),.25,.7);ae=Yt(ae,0,K),se=Yt(se,3.2,K),ee=Yt(ee,-3.7,K),ae=Yt(ae,.5*Math.sin(.7*re),C),se=Yt(se,2.75+.2*Math.sin(.5*re),C),ee=Yt(ee,-1.6,C);let J=ys(Math.atan2(ae-Ce.x,ee-Ce.z)-ke);xw(J,b);let ue=b.look,fe=Jn(Math.atan2(se-1.19,Math.max(.4,Math.hypot(ae-Ce.x,ee-Ce.z))),-.45,.75),Ae=C>.3?4:7;I=mn(I,ue+.035*ge*z,Ae,xe),L=mn(L,fe,Ae,xe),D=mn(D,b.trunk,4,xe),k=mn(k,b.hips,3,xe);let Me=2*gn*(q-Q/2),Pe=Math.cos(Me),$=Math.cos(2*gn*q),ye=Jn(Z*.032,-.17,.17),Ie=Jn(-ie*w*.028-le*.012,-.16,.16),Be=ge*(1-.6*E);r.position.x=.021*Pe*oe*(1-.5*ce)+.013*z*Be,r.position.z=-.35*ye*.12;let Re=E*ge*(N?1:.3)*Math.max(0,Math.sin(6.6*re))**2,Se=.613+.0025*de+.008*Math.cos(2*Me)*oe*(1-2.6*ce)-.014*oe-.042*ce-.055*Math.abs(ye)-.012*A*ge-.004*Math.abs(z)*Be+.01*Re;r.rotation.set(.05*oe+.07*ce+.35*ye,-.085*$*oe+k,.04*Pe*oe+.5*Ie+.018*z*Be),U=mn(U,Se,22,xe);let De=U;for(let{s:en}of l){let zt=B[en>0?0:1],pi=zt.pitch,Ei=pi>0?mw:gw,Si=Ei-Ei*Math.cos(pi)-G1*Math.sin(pi),Wi=zt.x-Ce.x,xr=zt.z-Ce.z,Xr=Math.cos(ke),Ti=Math.sin(ke),mi=ys(zt.yaw-ke),Ta=g[en>0?0:1];if(Ta.set(Xr*Wi-Ti*xr,Ti*Wi+Xr*xr,mi,zt.lift),zt.ankleX=Ta.x+Math.sin(mi)*Si,zt.ankleZ=Ta.y+Math.cos(mi)*Si,zt.ankleY=G1*Math.cos(pi)-Ei*Math.sin(pi)+zt.lift,zt.swing>=0)continue;let rl=zt.ankleX-r.position.x-en*.099,H=zt.ankleZ-r.position.z;De=Math.min(De,zt.ankleY+Math.sqrt(Math.max(.04,.304-rl*rl-H*H)))}r.position.y=De,y.copy(r.quaternion).invert();for(let{s:en,thigh:zt,knee:pi,foot:Ei}of l){let Si=B[en>0?0:1];p.set(en*.099,0,0).applyQuaternion(r.quaternion).add(r.position),_.set(Si.ankleX,Si.ankleY,Si.ankleZ).sub(p).applyQuaternion(y);let Wi=Math.acos(Math.min(.9995,_.length()/(2*Bu)));zt.rotation.set(-Math.atan2(_.z,Math.hypot(_.x,_.y))-Wi,0,Math.atan2(_.x,-_.y)),pi.rotation.x=2*Wi,x.copy(r.quaternion).multiply(zt.quaternion).multiply(pi.quaternion).invert(),Ei.quaternion.setFromEuler(M.set(-Si.pitch,g[en>0?0:1].z,0)).premultiply(x)}s.position.y=.085+.0022*de,s.rotation.set(.05*oe+.1*ce+.65*ye+.01*de*ge+.05*A*ge-.06*C,.17*$*oe+D,-.055*Pe*oe+.5*Ie-.022*z*Be);let Fe=r.rotation.y+s.rotation.y,Xe=R*(.04*Math.sin(re*5.3)+.022*Math.sin(re*8.7));M.set(-L+Xe+.012*de+.05*A*ge,Jn(I+.03*R*Math.sin(1.9*re),Fe-fp,Fe+fp),.035*ge*Math.sin(.61*re)+.055*R*Math.sin(2.7*re)+.1*C*Math.sin(.8*re)),x.copy(r.quaternion).multiply(s.quaternion).invert(),o.quaternion.setFromEuler(M).premultiply(x);let $e=oe*Math.cos(2*Me);Y(xe,-.42-.3*oe-.25*ce-.38*A+.26*E+.34*S,-.1+.1*A+.05*R*Math.sin(re*5),-26*Z*.4+34*$e+60*te-24*(o.rotation.x-F)/Math.max(xe,.008)),a.rotation.x=Jn(T.pitch,-1.35,.25),a.rotation.z=Jn(T.roll-.8*(o.rotation.y-G),-.4,.3),c.rotation.x=Jn(T.bend*1.6,-.5,.5),G=o.rotation.y,F=o.rotation.x;for(let{s:en,arm:zt,elbow:pi,hand:Ei,fingers:Si}of l){let Wi=en*$*oe*(.38+.3*ce),xr=Math.sin(re*3.1+en*.8),Xr=Math.sin(re*4.7+en*1.7),Ti=R*ge*(en>0?1:.42)*(1-.5*A),mi=E*ge;zt.rotation.set(.1+Wi-.5*ye-Ti*(.34+.12*xr)+.015*de-.3*A*ge-mi*(.62+.1*xr)+.12*ce,-en*(.22*A*ge+.2*mi),en*(.105+.03*oe+.1*Ti+.01*de-.02*A+.3*mi)+.4*Ie),pi.rotation.x=-.3-.22*oe-.75*ce-.16*Math.abs(Wi)-Ti*(.82+.24*Xr)-1.02*A*ge-mi*(1.15+.16*Xr),Ei.rotation.set(Ti*(.22*Xr-.15)+.25*mi,en*(Ti*(.55+.2*xr)+.5*mi),-en*(.06+.16*Ti-.3*A*ge)),Si.rotation.z=-en*(.16+.3*oe+.34*ce+.42*A*ge-.3*Ti*(.6+.4*xr)-.42*mi)}let yt=Math.floor(re/1.37),Rt=jn(re/1.37-yt,0,.05),ei=(1-.6*R)*(1-.6*A);d.x=Jn((J*(1-jn(Math.abs(J),2.2,2.9))-I)*.035,-.016,.016)+ei*Yt(Uu(yt-1),Uu(yt),Rt),d.y=Jn((fe-L)*.03,-.01,.012)+.4*ei*Yt(Uu(yt+40),Uu(yt+41),Rt)+.003*C;let ti=Math.min(Math.abs(re%4.91-3.71),Math.abs(re%10.1-2.33),Math.abs(re%10.1-2.61));O=mn(O,Math.abs(ue-I)>.5?.25:1,16,xe);let vo=Math.min(O,jn(ti,.012,.095))*(1-.1*A+.06*S);f.set(vo,vo,A,E*(1-.6*C*(.5+.5*Math.sin(.9*re)))),d.z=Yt(Yt(1,-.35,A),1.75,E);let ws=1+.2*E;u.set(ws+4.2*te,ws+3.4*te*(.75+.25*Math.sin(re*23)),ws+2.2*te*(.7+.3*Math.sin(re*19+1)),ws+.9*te),t.lamp.value=.85+.75*S+.25*E}return j(0,0,0,!1),{root:e,animate:j}}var{clamp:Vu,damp:yw,lerp:q1,smoothstep:da}=ht,Hr=6.12,pa=.13,Ou=7.96,zu=9,ma=3.14,_w=2.66,gp=zi(16734740,.4,0,0,1.7),Hu=1.5,vp=(n,e,t)=>Vu((n-e)/(t-e),0,1);function bw(n,e={}){let t=Vu(n,0,Hu),i=vp(t,.08,.8)**1.9,r=vp(t,.8,1.02);return e.clamp=da(t,0,.16),e.rail=q1(Hr-.1,pa,i)+.055*Math.sin(Math.PI*r)*(1-r),e.slack=.035*Math.sin(Math.PI*Math.min(1,r*1.6))*(1-r),e.bolts=vp(t,.8,.92)**2,e.power=da(t,.74,1.24),e.lids=da(t,.92,1.3),e.iris=da(t,.98,1.36),e.gaze=da(t,1.16,Hu),e.notice=da(t,.86,1.16),e}function Mw(n){let e=(Hr-pa)/zu;return new xt({transparent:!0,depthWrite:!1,side:rn,forceSinglePass:!0,uniforms:n,defines:{ROWS:zu.toFixed(1),CLOTH:e.toFixed(5),TOP:Hr.toFixed(3)},vertexShader:`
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
      }`})}function ww(){let n=[],e=[],t=4*Math.ceil(Ou)+2;for(let r=0;r<=zu;r++)for(let s=0;s<t;s++){let o=(s-(r%2?.5:0))/2-Math.ceil(Ou);n.push(Vu(o,-Ou,Ou),r,(s*7+r*3)%5/2-1)}for(let r=0;r<zu;r++)for(let s=1;s<t;s++){let o=r*t+s,a=o-1,c=o+t,l=c-1;r%2?e.push(a,l,o,o,l,c):e.push(a,l,c,a,c,o)}let i=new Ye;return i.setIndex(e),i.setAttribute("position",new Le(n,3)),i.boundingSphere=new nn(new V(0,3.1,0),8.6),i}function Ew(n){return new xt({uniforms:n,vertexShader:`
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
      ${ku}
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
      }`})}function Sw(){let n=document.createElement("canvas");n.width=768,n.height=320;let e=n.getContext("2d");if(!e)throw new Error("Could not draw lockdown notice");let t=new _i(n);t.colorSpace=Gt,t.anisotropy=4;function i(){e.fillStyle="#06121c",e.fillRect(0,0,768,320),e.fillStyle=e.strokeStyle="#ff9a3c",e.lineWidth=9,e.lineJoin="round",e.beginPath(),e.moveTo(100,50),e.lineTo(150,136),e.lineTo(50,136),e.closePath(),e.stroke(),e.fillRect(95,80,10,28),e.fillRect(95,114,10,10),e.textBaseline="alphabetic",e.textAlign="left",e.letterSpacing="6px",e.font="600 78px Outfit, Arial, sans-serif",e.fillText("VESPER",186,136,540),e.fillStyle="#dccfb4",e.letterSpacing="4px",e.font="600 106px Outfit, Arial, sans-serif",e.fillText("LAB SEALED",46,266,676),t.needsUpdate=!0}return i(),document.fonts?.load("600 106px Outfit").then(i,()=>{}),new _n({map:t,toneMapped:!1})}function Tw(n,e,t,i,r,s){let o=new Float64Array(8*i);for(let a=0;a<4*i;a++){let c=a/(2*i)*Math.PI-Math.PI/2,l=a<2*i?1:-1,f=l*Math.sin(l>0?c:c-Math.PI);o[2*a]=r+l*n/2*(1-f*f),o[2*a+1]=s+e/2*f}return o}var X1=.252,Xc=.515,Yc={x:4.17,y:.425,w:1.348,h:.571};function Aw(n){let{graphite:e,shadow:t,steel:i,inlay:r,brass:s}=dp,o=n.joint("Lintel",null,0,Hr,0),a=n.joint("Rail",null,0,pa,0),c=n.joint("Bolts",a,0,0,0),l=n.joint("Notice",a,0,.1,0),f=n.joint("Vesper",null,0,ma,0),u=[0,1,2].map(g=>n.joint("Lid "+g,f,0,0,0));function d(g,v){let p=[[.052,-.105],[.078,-.079],[.078,-.016],[.052,.01],[.052,.046],[.034,.078],[-.042,.078],[-.06,.06],[-.06,-.105]].flatMap(y=>[y,y]);v<0&&p.reverse();let _=(y,x,b,M)=>{let T=new Float64Array(8*M);for(let R=0;R<4*M;R++){let[S,w]=p[Math.min(R,p.length-1)];T[2*R]=S*y,T[2*R+1]=v*w*x}return T};for(let y=-8;y<8;y++){let x=y*.995+.001,b=x+.993;if(n.sweep(g,"x",[[x,.97,.97,0,e],[x+.003,1,1,0],[b-.003,1,1,0],[b,.97,.97,0]],{k:5,shape:_,caps:[!0,!0]}),v>0)for(let M of[x+.022,b-.022])for(let T of[-.062,-.033])n.turned(g,"z",[[.0775,.006,t],[.0783,.006],[.0783,.0044,i],[.0788,.0036]],{k:2,at:[M,T,0],caps:[!1,!0]})}n.block(g,t,[0,-.012*v,-.004],15.94,.15,.088),n.block(g,t,[0,.029*v,.0518],15.9,.016,.0014),n.block(g,gp,[0,.029*v,.0522],15.9,.0055,.0014),n.block(g,s,[0,.0395*v,.052],15.9,.0026,.0014)}d(a,1),d(o,-1);for(let g=-7;g<=7;g+=2)n.turned(c,"y",[[.02,.017,i],[.15,.017],[.15,.0245,e],[.171,.0245,s],[.174,.0215,e],[.174,.006]],{k:4,at:[g*.995,0,-.005],caps:[!1,!0]});for(let g of[-6,-3.98,-1.99,1.99,3.98,6]){n.sweep(o,"y",[[pa-Hr+.08,.026,.026,.006,i],[-.1,.026,.026,.006]],{k:2,at:[g,0,-.135],blend:[a,-.1,pa-Hr+.08]});for(let[v,m]of[[o,-1],[a,1]])n.block(v,e,[g,.085*m,-.105],.07,.06,.1,.005)}for(let g of[-1,1]){let{x:v,y:m,w:p,h:_}=Yc,y=[g*v,m-.1,0];n.frame(l,"z",p,_,.018,[[-.018,.02,e],[.0085,.02],[.0115,.017],[.0115,.0025,s],[.009,0,t],[.003,0]],{k:4,at:y,caps:[!0,!1]});for(let x of[-.5,.5])n.block(l,e,[g*v+x,-.04,-.004],.06,.1,.022,.003)}n.sweep(f,"y",[[.8,.034,.03,.006,e],[Hr-ma-.05,.018,.034,.006]],{k:2,at:[0,0,-.02],blend:[o,.8,Hr-ma-.05]});let h=[[-.105,.16,.44,0,t],[-.1,.44,1.08,0,e],[-.06,.64,1.4,0],[-.052,.66,1.44,0],[-.01,.8,1.64,0],[.031,.834,1.692,0,s],[.036,.824,1.678,0,e],[.036,.772,1.604,0,s],[.0335,.767,1.597,0,t],[.027,.767,1.597,0,r],[.027,.695,1.494,0,t],[.0335,.695,1.494,0,s],[.036,.69,1.487,0,e],[.036,.672,1.461,0,t],[.03,.67,1.458,0,gp],[.03,.66,1.444,0,t],[.036,.658,1.441,0,e],[.048,.632,1.404,0],[.048,.624,1.392,0],[.034,.57,1.18,0,i],[.04,.558,1.156,0],[.038,.546,1.13,0,t],[.022,.528,1.09,0],[-.02,.52,1.075,0]];n.sweep(f,"z",h,{k:9,shape:Tw,caps:[!0,!1]});for(let g of[-1,1])for(let[v,m]of[[.4,.34],[0,0],[-.4,-.34]]){let p=g*.424*(1-(v/.845)**2);n.block(f,e,[p,v,-.02,0,0,g*-m],.046,.11,.09,.005),n.turned(f,"z",[[.0245,.0075,t],[.0256,.0075],[.0256,.0055,i],[.0262,.0045]],{k:3,at:[p+g*.01,v,0],caps:[!1,!0]})}for(let g of[-1,1])for(let v=0;v<3;v++){let m=u[v],p=u[v+1]??f;n.sheet(4,17,v?i:e,(_,y)=>{let x=g>0?_:3-_,b=2*y-1,M=g*X1*(1-b*b),T=-.55*b,R=.022-.03*b*b,S=v?e:gp;return[{p:[M,b*Xc,R-.014],normal:[-g,T,.25],bone:m,coat:S,tone:v?1.5:1},{p:[M+g*.001,b*Xc,R],normal:[-g*.4,T,1],bone:m,coat:S,tone:v?1.5:1},{p:[M+g*.012,b*Xc,R+.001],normal:[g*.35,T,1],bone:m,tone:1.15},{p:[M+g*.016*(v===2?2:1),b*Xc,R-.016],normal:[g*.6,T,1],bone:p,tone:.4}][x]})}return{lintel:o,rail:a,bolts:c,plate:l,eye:f,lids:u}}function Rw(){let n=[],e=[],t=[];for(let o=0;o<19;o++)for(let a=0;a<9;a++){let c=2*o/18-1,l=2*a/8-1,f=(X1+.012)*(1-c*c);if(n.push(l*f,c*(Xc+.01),-.018+.022*(1-l*l)*(1-c*c)),e.push(.35*l,.3*c,1),a&&o){let u=o*9+a;t.push(u-9-1,u-9,u,u-9-1,u,u-1)}}let s=new Ye;return s.setIndex(t),s.setAttribute("position",new Le(n,3)),s.setAttribute("normal",new Le(e,3)),s}function Y1(n){let e=new vt;e.name="Vesper lockdown",e.position.z=-3.7,n.add(e);let t=E=>({value:E}),i={limb:t(new Ne(.1,.24,.62)),house:t(.5),lamp:t(1),relief:null},r=t(0),s=t(0),o=t(pa),a=t(ma),c=mp(e),{lintel:l,rail:f,bolts:u,plate:d,eye:h,lids:g}=Aw(c);c.finish(pp(i),new V(0,3.1,0),8.8);let v=[-1,1].map(E=>{let C=new Mt(Yc.w,Yc.h).translate(E*Yc.x,Yc.y-.1,.004),I=C.attributes.uv;return{plate:C,uv:I}}),m=new Ye;m.setIndex([0,2,1,2,3,1,4,6,5,6,7,5]),m.setAttribute("position",new Le(v.flatMap(({plate:E})=>[...E.attributes.position.array]),3)),m.setAttribute("uv",new Le(v.flatMap(({uv:E})=>[...E.array]),2)),v.forEach(({plate:E})=>E.dispose());let p=new Ve(m,Sw());d.add(p);let _=Mw({rail:o,clock:s,eyeline:a,relief:r,slack:t(0),power:t(0),facing:t(1)}),y=new Ve(ww(),_);e.add(y);let x=new Ve(Rw(),Ew({limb:i.limb,house:i.house,clock:s,relief:r,iris:t(0),attention:t(0)}));h.add(x);let b=0,M=ma,T={},R=[.012,.37,.71],S=[.93,.965,1];function w(E,C,I){if(b=C>=1?I?Hu:0:Vu(b+(I?C:-1.35*C),0,Hu),e.visible=b>0,!!e.visible){r.value=yw(r.value,I?0:1,C>=1?99:5,C),bw(b,T),f.position.y=o.value=T.rail,_.uniforms.slack.value=T.slack,_.uniforms.power.value=T.power,s.value=E,l.position.y=Hr+.12*(1-T.clamp),u.position.y=.16*(1-T.bolts),h.position.y=a.value=Math.max(M,T.rail+.6),h.position.z=.035;for(let L=0;L<g.length;L++)g[L].scale.x=q1(R[L],S[L],T.lids);x.material.uniforms.iris.value=T.iris,x.material.uniforms.attention.value=T.gaze,d.scale.y=Math.max(.001,T.notice),p.visible=T.notice>0,i.lamp.value=(.25+.75*T.power)*(1-.35*r.value)}}function A(E){e.rotation.y=E?Math.PI:0,_.uniforms.facing.value=E?-1:1,M=E?_w:ma}return w(0,1,!1),{update:w,faceLab:A}}var Z1=2*Math.PI;function Cw(){let e=new Uint8Array(1048576),t=117,i=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/2147483648-1;function r(c){let l=512/c,f=Float32Array.from({length:l*l},i);return(u,d)=>{let h=u/c,g=d/c,v=Math.floor(h),m=Math.floor(g),p=(v+1)%l,_=m*l,y=(m+1)%l*l,x=h-v,b=g-m,M=f[_+v]*(1-x)+f[_+p]*x,T=f[y+v]*(1-x)+f[y+p]*x;return M*(1-b)+T*b}}let s=r(64),o=r(8);for(let c=0;c<512;c++)for(let l=0;l<512;l++){let f=4*(512*c+l),u=s(l,c),d=o(l,c);e[f]=128+u*34+d*16+i()*7,e[f+1]=128+u*52+d*30+i()*18,e[f+3]=255}let a=new qt(e,512,512);return a.wrapS=a.wrapT=kt,a.repeat.set(4,5.5),a.generateMipmaps=!0,a.magFilter=St,a.minFilter=Ft,a.anisotropy=8,a.needsUpdate=!0,a}function Iw(n){let e=Cw(),t=new ft({color:1910324,metalness:.25,roughness:1,roughnessMap:e,bumpMap:e,bumpScale:.12});return t.onBeforeCompile=i=>{Object.assign(i.uniforms,n),i.vertexShader=i.vertexShader.replace("void main() {",`
      varying vec3 vPlace;
      void main() {`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vPlace = (modelMatrix * vec4(transformed, 1.)).xyz;`),i.fragmentShader=Cu(i.fragmentShader.replace("void main() {",`
        uniform float service, siren, sheen;
        varying vec3 vPlace;
        ${Ru}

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
        reflectedLight.directSpecular = lampGlare + glare / (1. + .8 * glare.r);`)},t}function Pw(n){let e=[],t=["main","gate","archive"];function i(s,o,{metal:a=.8,rough:c=.3,service:l=0,siren:f=0,guide:u="",bevel:d=!1}={}){let h=[],g=[],v=d?[-1,-.76,.76,1]:[-1,1];e.push({vertices:h,indices:g,depth:o,color:new Ne(s),finish:[a,c,l/8,f],guide:t.indexOf(u)});function m(y,x){for(let b=0;b<y.length;b++){let M=y[Math.max(0,b-1)],T=y[Math.min(b+1,y.length-1)],R=T.x-M.x,S=T.y-M.y,w=.5*x/Math.hypot(R,S),A=y[b];for(let E of v){let C=o*.001-(d&&Math.abs(E)===1?7e-4:0),I=h.length/3,L=I-v.length;h.push(A.x+E*w*S,C,A.y-E*w*R),b>0&&E!==-1&&g.push(L-1,I-1,I,L-1,I,L)}}}let p=(y,x,b,M,T)=>m([new Ee(y,x),new Ee(b,M)],T);function _(y,x,b,M){let T=new Vo(0,-1.6,y,x,b);m(T.getPoints(Math.ceil((b-x)*32)),M)}return{line:p,arc:_,ribbon:m}}function r(){e.sort((h,g)=>h.depth-g.depth);let s=[],o=[],a=[],c=[],l=[];for(let h of e){let g=s.length/3;for(let v of h.vertices)s.push(v);for(let v of h.indices)l.push(g+v);for(let v=0;v<h.vertices.length/3;v++)o.push(h.color.r,h.color.g,h.color.b),a.push(...h.finish),c.push(h.guide)}let f=new Ye;f.setIndex(l),f.setAttribute("position",new Le(s,3)),f.setAttribute("color",new Le(o,3)),f.setAttribute("finish",new Le(a,4)),f.setAttribute("guide",new Le(c,1)),f.computeVertexNormals();let u=new ft({vertexColors:!0,metalness:1,roughness:1,polygonOffset:!0,polygonOffsetUnits:-4});u.onBeforeCompile=h=>{Object.assign(h.uniforms,n),h.vertexShader=h.vertexShader.replace("void main() {",`
        attribute vec4 finish;
        attribute float guide;
        uniform vec3 guides[3];
        varying vec4 vFinish;
        varying vec3 vPlace, vGuide;
        void main() {
          vFinish = finish;
          vGuide = guide < -.5 ? vec3(0.) : guides[int(guide + .5)];`).replace("#include <begin_vertex>",`#include <begin_vertex>
          vPlace = (modelMatrix * vec4(transformed, 1.)).xyz;`),h.fragmentShader=Cu(h.fragmentShader.replace("void main() {",`
        uniform float service, siren, sheen;
        varying vec4 vFinish;
        varying vec3 vPlace, vGuide;
        ${Ru}
        void main() {`).replace("#include <roughnessmap_fragment>","float roughnessFactor = vFinish.y;").replace("#include <metalnessmap_fragment>","float metalnessFactor = vFinish.x;").replace("#include <emissivemap_fragment>",`
          totalEmissiveRadiance += vGuide + diffuseColor.rgb * vFinish.z * 8. * service;
          totalEmissiveRadiance += vec3(1.9, .19, .045) * vFinish.w * siren;`),`
        vec3 glare = (reflectedLight.directSpecular - lampGlare) * (.12 + sheen);
        reflectedLight.directSpecular = lampGlare + glare / (1. + .7 * glare.r);`)};let d=new Ve(f,u);return d.receiveShadow=!0,d}return{layer:i,finish:r}}function $1(n){let e=new vt;e.name="Observatory deck",n.add(e);let t={service:{value:1},siren:{value:0},sheen:{value:.05},guides:{value:[new Ne,new Ne,new Ne]}},i=new Ve(new Mt(16,22).rotateX(-Math.PI/2),Iw(t));i.position.z=3,i.receiveShadow=!0,e.add(i);let r=Pw(t),s=r.layer(8013094,1,{rough:.34,bevel:!0}),o=r.layer(263948,2,{metal:.3,rough:.6}),a=r.layer(13667395,3,{metal:.92,rough:.27,bevel:!0}),c=r.layer(1845302,3,{rough:.42,bevel:!0}),l=r.layer(2364429,4,{rough:.42}),f=r.layer(16751925,5,{metal:0,rough:.5,service:2.6}),u=r.layer(1181189,5,{metal:0,rough:.7,siren:1}),d=r.layer(0,6,{guide:"main"}),h=Math.PI/2+.34,g=Math.PI/2+Z1-.34;s.arc(1.84,h,g,.102),o.arc(1.84,h,g,.074),a.arc(1.84,h,g,.046),a.arc(2.01,h,g,.017);for(let y=1;y<16;y++){let x=Math.PI/2+y*Z1/16,b=y===1||y===15?.04:.065;f.arc(1.84,x-b,x+b,.022);for(let M of[-.042,0,.042]){let T=x+M,R=M?1.965:1.906;a.line(R*Math.cos(T),-1.6+R*Math.sin(T),1.998*Math.cos(T),-1.6+1.998*Math.sin(T),M?.01:.017)}}for(let y of[-1,1]){let x=y*.31;s.line(x,.12,x,4.95,.164),o.line(x,.12,x,4.95,.14),a.line(x,.12,x,4.95,.102),l.line(x,.12,x,4.95,.052);for(let R=0;R<8;R++){let S=.14+R*.6;f.line(x,S,x,S+.56,.027),a.line(x+y*.061,S+.565,x+y*.061,S+.595,.008)}d.line(y*.145,.76,0,.63,.042),d.line(y*.42,1.66,y*.8,1.66,.046),o.line(y*.42,1.66,y*.8,1.66,.096);let b=r.layer(0,6,{guide:y<0?"gate":"archive"}),M=new Bn;M.moveTo(y*.91,1.66),M.bezierCurveTo(y*2.18,1.66,y*2.64,1.32,y*2.64,.5),M.lineTo(y*2.64,-2.16),M.bezierCurveTo(y*2.64,-3.52,y*4,-3.4,y*4,-4.6);let T=M.getPoints(24);s.ribbon(T,.112),o.ribbon(T,.084),b.ribbon(T,.043);for(let R of[.33,-1.9])for(let S of[-1,1])b.line(y*2.64+S*.12,R,y*2.64,R-.115,.041);a.line(y*3.45,-4.63,y*4.55,-4.63,.034);for(let R of[-6,-3,0,3,9,12]){let S=y*6.95;s.line(S,R-.96,S,R+.96,.45),o.line(S,R-.93,S,R+.93,.39);for(let w=-11;w<=11;w++){let A=R+w*.08;c.line(S-.193,A,S+.193,A,.04)}}for(let R of[5.2,7.8,10.4,13]){let S=y*3.07;s.line(S,R-.81,S,R+.81,.21),o.line(S,R-.78,S,R+.78,.17),a.line(S,R-.68,S,R+.68,.09),l.line(S,R-.66,S,R+.66,.06),f.line(S,R-.64,S,R+.64,.031),a.line(S,R+.69,S,R+.75,.105)}a.line(y*2.77,4.32,y*2.77,13.95,.045);for(let R=0;R<18;R++){let S=4.5+R*.5;a.line(y*2.745,S,y*(R%4?2.65:2.4),S,.034)}for(let R of[4,8.35,12.6]){o.line(y*3.42,R,y*4.38,R,.24);for(let S=0;S<6;S++){let w=y*(3.49+S*.15);a.line(w,R-.095,w+y*.085,R+.095,.072)}f.line(y*3.45,R-.17,y*4.36,R-.17,.035)}}o.line(-7.7,-3.72,7.7,-3.72,.46),a.line(-7.7,-3.72,7.7,-3.72,.022);for(let y of[-1,1]){a.line(-7.7,-3.72+y*.238,7.7,-3.72+y*.238,.014);for(let x=-19;x<19;x++){let b=x*.4+.2;u.line(b-.08,-3.72+y*.06,b+.08,-3.72+y*.2,.13)}}e.add(r.finish());let v=new Ne(3359568).multiplyScalar(.55),m=new Ne(8908781).multiplyScalar(2);function p(y){["main","gate","archive"].forEach((x,b)=>t.guides.value[b].copy(x===y?m:v))}p(null);function _(y,{dawn:x,alert:b}){let M=Math.max(0,2*x-1);t.service.value=1-.86*b-.15*M,t.siren.value=b,t.sheen.value=.05+.75*M*M}return{setTarget:p,update:_}}var Hn=Math.PI,Gu=3424336,ir=1058889,An=396825,K1=15784635,At=15904087,Qn=9982242,Zc=12173001;function Wu(n,e,t){let i=document.createElement("canvas");i.width=n,i.height=e;let r=i.getContext("2d");if(!r)return null;t(r);let s=new _i(i);return s.colorSpace=Gt,s.anisotropy=4,s}function Lw(n){let e=n.createRadialGradient(128,128,12,128,128,167);e.addColorStop(0,"#203e68"),e.addColorStop(1,"#08172e"),n.fillStyle=e,n.fillRect(0,0,256,256),n.translate(128,128),n.strokeStyle="#ae7741",n.lineWidth=1.9;for(let t=0;t<4;t++)n.beginPath(),n.moveTo(0,-128),n.bezierCurveTo(8,-88,40,-74,65,-71),n.lineTo(71,-65),n.bezierCurveTo(74,-40,88,-8,128,0),n.stroke(),n.beginPath(),n.ellipse(0,-118,3.5,9,0,0,2*Hn),n.stroke(),n.rotate(Hn/2)}function Dw(n){n.translate(512,512);let e=n.createRadialGradient(0,0,52,0,0,505);e.addColorStop(0,"#804321"),e.addColorStop(.27,"#183753"),e.addColorStop(.86,"#040e1b"),e.addColorStop(1,"#255079"),n.fillStyle=e,n.fillRect(-512,-512,1024,1024),n.strokeStyle="#477299",n.lineWidth=1.2;for(let t=1;t<=8;t++)n.beginPath(),n.arc(0,0,t*55,0,2*Hn),n.stroke();for(let t=0;t<24;t++)n.beginPath(),n.moveTo(0,-76),n.lineTo(0,-441),n.stroke(),n.rotate(Hn/12);for(let t=0;t<315;t++){let i=t*2.399963,r=440*Math.sqrt((t+1)/315),s=t%13===0?3:1.4;n.fillStyle=t%4?"#abd6ed":"#ffd997",n.beginPath(),n.arc(r*Math.cos(i),r*Math.sin(i),s,0,2*Hn),n.fill()}}function J1(n){let e=new ft({vertexColors:!0,metalness:.38,roughness:.32}),t=new ft({vertexColors:!0,metalness:.65,roughness:.23}),i=Wu(256,256,Lw);i&&(i.wrapS=i.wrapT=kt,i.repeat.set(7,5));let r=new ft({map:i,color:i?16777215:ir,metalness:.32,roughness:.25}),s=new ft({color:16733708,emissive:16724992,emissiveIntensity:.26,roughness:.31,metalness:.21}),o=new ft({color:11944454,emissive:16725760,emissiveIntensity:2,roughness:.17}),a=new ft({color:4759499,emissive:3525119,emissiveIntensity:1.5}),c=new ft({color:16759393,emissive:16745998,emissiveIntensity:2.6}),l=[],f=new Map,u;function d(E,C,I,L,D,k=0,U=0){let G=E.index?E.toNonIndexed():E;G!==E&&E.dispose(),G.rotateX(k).rotateZ(U).translate(I,L,D);let F=C===At||C===Qn||C===Zc,O=C.isMaterial?C:F?t:e;if(O.vertexColors){let Y=new Ne(C),j=new Float32Array(G.attributes.position.count*3);for(let re=0;re<j.length;re+=3)Y.toArray(j,re);G.setAttribute("color",new et(j,3))}f.has(O)||f.set(O,[]),f.get(O).push(G)}function h(E,C,I,L,D,k,U,G=0,F=0){d(G?new ca(D,k,U,1,G):new dt(D,k,U),E,C,I,L,0,F)}function g(E,C,I,L,D,k){d(new Dt(D,D,k,D>.2?64:D<.04?12:32),E,C,I,L,Hn/2)}function v(E,C,I,L,D,k){d(new Di(D,k,6,D>.25?80:32),E,C,I,L)}function m(E,C,I,L){let D=[];for(let G=0;G<=16;G++){let F=G*Hn/8,O=L*(G%2?.25:G%4?.73:1);D.push([O*Math.cos(F),O*Math.sin(F),0])}let k=[];for(let G=0;G<16;G++)k.push(0,0,L*.25,...D[G],...D[G+1]);let U=new Ye;U.setAttribute("position",new Le(k,3)),U.setAttribute("uv",new et(new Float32Array(k.length/3*2),2)),U.computeVertexNormals(),d(U,At,E,C,I)}function p(E,C,I,L,D,k,U,G=!1){let F=Math.round(1024*D/L),O=Wu(1024,F,Y=>{Y.fillStyle=G?"#ffe8b9":"#061221",Y.fillRect(0,0,1024,F),Y.strokeStyle=G?"#7f4217":"#bf873e",Y.lineWidth=3,Y.strokeRect(8,8,1008,F-16),Y.fillStyle=G?"#152432":"#f5ead4",Y.font="bold "+Math.round(F*.42)+"px sans-serif",Y.fillText(k,38,F*.49,948),Y.fillStyle=G?"#8b3011":"#92f3ed",Y.font="bold "+Math.round(F*.23)+"px monospace",Y.fillText(U,40,F*.83,944)});O&&d(new Mt(L,D),new _n({map:O,toneMapped:!1}),E,C,I)}function _(E,C,I){u=new vt,u.name=C,u.rotation.y=-E*Hn/2,u.position.set(E*7.96,0,-1),n.add(u),h(An,0,1.48,.17,2.82,2.96,.34,.13),h(ir,0,1.76,.32,2.68,2.26,.21,.1),h(An,0,1.69,.411,2.48,1.98,.08,.04),d(new Mt(2.42,1.92),r,0,1.73,.453),h(An,0,.12,.53,2.68,.24,1.04,.065),h(Qn,0,.191,.545,2.71,.074,1.048,.025),h(ir,0,.43,.56,2.73,.466,1.04,.07),h(Gu,0,.71,.58,2.85,.13,1.116,.04),h(At,0,.719,1.141,2.77,.038,.018),h(c,0,.657,1.119,2.58,.011,.012),h(At,0,.43,1.08,1.94,.38,.06,.026),p(0,.43,1.113,1.83,.303,C,I),h(ir,0,2.805,.51,2.83,.23,.94,.075),h(Qn,0,2.82,.976,2.69,.12,.029,.012),h(An,0,2.82,.989,2.62,.08,.019),h(At,0,2.728,.965,2.68,.021,.028);for(let L=-2;L<=2;L++)h(c,L*.522,2.82,1,.403,.023,.013);for(let L of[-1,1]){let D=1.305*L;h(Gu,D,1.73,.505,.196,1.936,.48,.052),h(At,D,1.73,.735,.148,1.914,.053,.026),h(ir,D,1.73,.756,.117,1.893,.033,.016),h(Qn,D,1.73,.776,.047,1.39,.018),h(c,D,1.73,.787,.013,1.272,.01),h(At,1.203*L,1.73,.49,.032,1.932,.07),h(An,L*1.154,.43,1.075,.235,.285,.023);for(let k=-2;k<=2;k++)h(Gu,L*1.154,.43+k*.05,1.097,.211,.02,.03);for(let k of[.919,2.541])g(An,D,k,.778,.097,.042),v(At,D,k,.8,.089,.01),m(D,k,.801,.074)}}function y(){for(let[E,C]of f){u.add(new Ve(On(C),E));for(let I of C)I.dispose()}f.clear()}_(-1,"FLIGHT DATA RECORDER","PORT   /   01     MAGNETIC TAPE TRANSPORT"),h(Qn,0,1.987,.493,2.308,1.17,.08,.039),h(ir,0,1.987,.524,2.262,1.122,.066,.032),p(0,2.448,.561,1.035,.138,"PORT   /   01","MAGNETIC TAPE TRANSPORT");let x=1.935,b=1.496;for(let E of[-1,1]){let C=E*.637,I=E<0?.328:.245;g(An,C,x,.589,.431,.068),v(Qn,C,x,.624,.418,.012),g(6500384,C,x,.674,I,.104);for(let he=I-.014;he>.126;he-=.027)v(3742742,C,x,.726,he,.003);v(At,C,x,.756,.389,.022),v(Zc,C,x,.762,.353,.009);for(let he=0;he<6;he++){let X=he*Hn/3+E*.28,ne=-Math.sin(X),ve=Math.cos(X);h(At,C+.24*ne,x+.24*ve,.75,.066,.296,.03,.012,X),h(ir,C+.24*ne,x+.24*ve,.765,.038,.214,.009,0,X),g(K1,C+.389*ne,x+.389*ve,.778,.012,.009)}g(Qn,C,x,.754,.119,.063),g(ir,C,x,.795,.098,.026),v(At,C,x,.807,.086,.009),m(C,x,.81,.071);let L=.365,D=.054,k=L-Math.abs(C),U=b-x,G=Math.atan2(U,k)+Math.acos((I-D)/Math.hypot(k,U)),F=C+E*I*Math.cos(G),O=x+I*Math.sin(G),Y=E*(L+D*Math.cos(G)),j=b+D*Math.sin(G);h(9848106,(F+Y)/2,(O+j)/2,.674,Math.hypot(F-Y,O-j),.009,.088,0,Math.atan2(j-O,Y-F)),g(Zc,E*L,b,.647,D,.18);let re=Hn/2+G;d(new Dt(D+.004,D+.004,.088,12,1,!0,E<0?-re:0,re),9848106,E*L,b,.674,Hn/2),g(At,E*L,b,.743,.061,.018),g(An,E*L,b,.755,.024,.009);for(let he=0;he<4;he++)h(he===3?c:a,E*(.91+he*.052),1.513,.563,.033,.062,.018)}h(9848106,0,b-.058,.674,.73,.009,.088),h(An,0,1.512,.67,.39,.139,.227,.02),h(At,0,1.512,.788,.29,.063,.021),h(An,0,1.512,.799,.237,.029,.01),g(An,0,x,.657,.195,.203),g(Qn,0,x,.768,.184,.083),v(At,0,x,.801,.172,.019),g(o,0,x,.865,.143,.142);for(let E of[.829,.877,.925])v(At,0,x,E,.144,.008);d(new Mn(.138,32,18).scale(1,1,.61),o,0,x,.932),v(c,0,x,.999,.084,.01),g(c,0,x,1.012,.042,.014),h(An,-.21,.807,.785,1.68,.064,.613,.025),h(s,-.21,1.114,.784,1.59,.555,.55,.052);for(let E of[-1,1]){let C=-.21+E*.622;h(Qn,C,1.114,.784,.107,.568,.564,.02),h(K1,C,1.114,1.068,.074,.519,.017);for(let I of[.903,1.324])g(An,C,I,1.079,.026,.015),g(At,C,I,1.089,.018,.012),h(An,C,I,1.096,.023,.005,.004,0,E*.68);h(Qn,-.21,1.114+E*.202,1.053,1.073,.024,.026,.01)}h(An,-.21,1.113,1.06,1.068,.315,.021,.01),p(-.21,1.113,1.073,1.019,.288,"FLIGHT RECORDER","DO NOT OPEN   /   FR\u201301",!0),h(Qn,.899,.802,.712,.438,.054,.462,.02),h(ir,.899,1.101,.712,.405,.572,.436,.035),g(An,.899,1.197,.948,.137,.04),v(At,.899,1.197,.976,.115,.014);for(let E=-2;E<=2;E++)h(E===2?c:a,.899+E*.053,.925,.939,.032,.068,.02);for(let E of[-.039,.039])for(let C of[-.039,.039])g(Zc,.899+E,1.197+C,.98,.015,.028);y(),_(1,"PLANETARY ORRERY","STARBOARD   /   02     KINETIC SCALE MODEL");let M=1.727;g(An,0,M,.467,.931,.032);let T=Wu(1024,1024,Dw),R=new ft({map:T,metalness:.18,roughness:.38,color:T?13886719:ir});d(new $i(.912,96),R,0,M,.485),v(Qn,0,M,.488,.911,.028),v(At,0,M,.509,.919,.01),v(At,0,M,.493,.821,.009),v(a,0,M,.488,.807,.003);for(let E=0;E<60;E++){let C=E*Hn/30,I=-.857*Math.sin(C),L=M+.857*Math.cos(C);E%15===0?m(I,L,.488,.032):h(E%5?Zc:At,I,L,.493,.009,E%5?.026:.053,.013,0,C)}for(let E of[-1,1]){let C=E*1.109;h(Qn,C,M,.497,.088,1.691,.091,.028),h(At,C,M,.541,.031,1.598,.016);for(let I of[M-.768,M+.768])g(Qn,C,I,.573,.081,.098),g(ir,C,I,.629,.065,.025),v(At,C,I,.643,.06,.007),m(C,I,.643,.049)}g(Qn,0,M,.531,.174,.09),v(At,0,M,.567,.167,.014),g(Gu,0,M,.644,.093,.147);for(let E=0;E<16;E++){let C=E*Hn/8;h(At,-.143*Math.sin(C),M+.143*Math.cos(C),.607,.015,.074,.067,0,C)}v(At,0,M,.641,.16,.009),d(new Mn(.133,36,24),c,0,M,.8);let S=Wu(256,128,E=>{for(let C=0;C<128;C++){let I=.8+.13*Math.cos(.32*C)+.07*Math.sin(C*1.12);E.fillStyle="hsl(0 0% "+Math.round(100*I)+"%)",E.beginPath(),E.moveTo(0,135);for(let L=0;L<=256;L+=2){let D=L*Hn/128;E.lineTo(L,C+Math.sin(C*Hn/128)*(4*Math.sin(2*D)+2*Math.cos(5*D+C*.1)))}E.lineTo(256,135),E.fill()}});function w(E,C,I,L,D,k,U){let G=new Di(1,.006/E,6,120);G.scale(E,C,E),d(G,At,0,M,.8,I);let F=new Ve(new Mn(L,32,20),new ft({color:D,map:S,metalness:.19,roughness:.22}));if(L>.08){let O=new Ve(new pc(L*1.24,L*1.57,64),new ft({color:At,metalness:.56,roughness:.29,side:rn}));O.rotation.x=Hn/2,F.add(O);let Y=new Ve(new Di(L*1.69,.003,6,64),O.material);O.add(Y),F.rotation.set(-.36,0,0,"ZXY")}u.add(F),l.push({planet:F,a:E,yRadius:C*Math.cos(I),depth:C*Math.sin(I),speed:k,phase:U,ringed:L>.08})}w(.315,.269,.33,.043,15631189,.65,.5),w(.528,.426,-.352,.062,5753832,.39,2.61),w(.77,.59,.257,.088,15840876,.21,4.16),w(1.012,.763,-.23,.057,12314592,.13,5.95),y();function A(E){for(let C of l){let I=C.phase+C.speed*E,L=Math.sin(I),D=Math.cos(I);C.planet.position.set(C.a*D,M+C.yRadius*L,.8+C.depth*L),C.ringed&&(C.planet.rotation.z=Math.atan2(C.a*L,C.yRadius*D)),C.planet.rotation.y=I*.65}o.emissiveIntensity=2.15+.42*Math.sin(E*2.2)}return A(0),{update:A}}var Fw={deck:.5,approved:.5,pair:.5,extra:.5,queue:.46,comparison:.42,gate:.3,trace:.3,proof:.36,contain:.44,outcome:.3,solved:1};function j1(n,e=!1){return e?{dawn:0,alert:1}:{dawn:Fw[n]??.5,alert:n==="outcome"?.3:0}}function Q1(){let n={dawn:.5,alert:0,homing:0},e=!0,t=(s,o,a,c)=>Math.abs(o-s)<5e-4?o:s+(o-s)*(1-Math.exp(-a*c));function i(s,o,a,c=!1){let l=j1(o,a),f=Number.isFinite(s)?Math.max(0,s):0;return e||c?(n.dawn=l.dawn,n.alert=l.alert):(n.dawn=t(n.dawn,l.dawn,o==="solved"?.34:.8,f),n.alert=t(n.alert,l.alert,3.2,f)),o!=="solved"?n.homing=0:n.homing=c?16:Math.min(16,n.homing+f),e=!1,n}function r(s,o){let a=j1(s,o);return n.dawn===a.dawn&&n.alert===a.alert&&(s!=="solved"||n.homing===16)}return{update:i,settled:r,snap(){e=!0}}}var Xu=Math.PI*2,{clamp:Yu}=ht,Rn=(n,e,t)=>{let i=Yu((t-n)/(e-n),0,1);return i*i*i*(i*(6*i-15)+10)};function tg(n,e=[0,0,0],t=[0,0,0]){let i=n.length-1,r=n.map(()=>[0,0,0]);r[0]=e,r[i]=t;for(let s=1;s<=3;s++){let o=[0],a=[e[s-1]];for(let c=1;c<i;c++){let[l,f,u]=[n[c-1],n[c],n[c+1]],d=1/(f[0]-l[0]),h=1/(u[0]-f[0]),g=2*(d+h)-d*o[c-1];o[c]=h/g,a[c]=(3*((f[s]-l[s])*d*d+(u[s]-f[s])*h*h)-d*a[c-1])/g}for(let c=i-1;c>0;c--)r[c][s-1]=a[c]-o[c]*r[c+1][s-1]}return{knots:n,slopes:r}}function eg({knots:n,slopes:e},t,i,r){let s=n.length-1,o=0;for(;o<s-1&&t>n[o+1][0];)o++;let a=n[o],c=n[o+1],l=c[0]-a[0],f=Yu((t-a[0])/l,0,1),u=1-f;for(let d=0;d<3;d++){let h=a[d+1],g=c[d+1],v=e[o][d]*l,m=e[o+1][d]*l;i.setComponent(d,h+f*f*(3-2*f)*(g-h)+f*u*(u*v-f*m)),r&&r.setComponent(d,(6*f*u*(g-h)+u*(1-3*f)*v+f*(3*f-2)*m)/l)}}var ga=[-14,3.5,-23.8],$c=8.9,Uw=tg([[0,-14,3.1,-23.6],[1.3,-13.5,4.5,-20.9],[2.4,-12.1,5.75,-17.8],[3.1,-10.6,5.3,-15.7],[3.8,-6.7,3.1,-12.9],[4.45,-1.5,2.35,-10.1],[5.15,3.1,2.75,-6.6],[5.78,3.45,2.75,-2.9],[6.35,1.6,2,-.72],[6.9,-.7,1.8,-.62],[7.55,-2.85,2.5,-1.75],[8.2,-2,3.2,-3.75],[$c,0,3.02,-2.05],[9.45,0,2.3,-.95]],[0,.8,1.6],[0,-1,1.6]);function Nw(){let n=[[0,1.62],[0,1.18],[0,.66],[0,.1],[-.2,-.5],[.2,-.5],[-.48,-1.2],[.48,-1.2]];for(let e of[-1,1]){for(let t=1;t<=7;t++){let i=t/7;n.push([e*(.26+2.6*i),.82+.62*Math.sin(Math.PI*Math.min(1,i*1.15))-1.05*i*i])}for(let t=1;t<=4;t++){let i=t/5;n.push([e*(.34+2.5*i),.2+.5*Math.sin(Math.PI*i)-.82*i*i])}}return n}function Bw(n){let e=n.length,t=w=>e>1?w/(e-1):0,i=n.map((w,A)=>A).sort((w,A)=>n[A].feather-n[w].feather||n[w].t-n[A].t||n[w].sign-n[A].sign),r=[],s=0;i.forEach((w,A)=>{if(A){let E=n[i[A-1]],C=n[w];E.feather!==C.feather?s+=2:E.t!==C.t?s+=1.15:s+=.42}r.push(s)});let o=r.map(w=>9.95+3.85*w/Math.max(1,s)),a=Nw(),c=a.map((w,A)=>A),l=i.map(w=>{let A=n[w].sign,E=c.findIndex(C=>a[C][0]*A>0);return E<0&&(E=0),a[c.length?c.splice(E,1)[0]:0]}),f=w=>w*2.399963,u=i.map((w,A)=>.08+1.05*(A*.618034%1)),d=new V,h=new V,g=new V,v=new V,m=new V,p=new V,_=new V,y=(w,A)=>t(w)*2.6*Rn(4,11,A);function x(w,A,E){let C=A-y(w,A);eg(Uw,C,d,h),h.normalize(),g.set(-h.z,0,h.x).normalize(),v.crossVectors(g,h);let I=Rn(2.75,4.75,A),L=.98;p.set(0,1,0).lerp(h,I).normalize(),m.set(.825,0,-.565).multiplyScalar(1-I).addScaledVector(g,I*Math.cos(L)).addScaledVector(v,-I*Math.sin(L)),m.addScaledVector(p,-m.dot(p)).normalize(),_.crossVectors(m,p);let[D,k]=l[w],U=Math.abs(D)/2.86,G=U*(.2+.5*Math.sin(Xu*.74*A-1.15*U+1)),F=.92*D*Math.cos(G),O=.92*Math.abs(D)*Math.sin(G),Y=.62-.32*Rn(5.2,6.3,C)+.22*Rn(7,7.7,C)-.39*Rn(8,$c,C),j=f(w)+1.15*C,re=.35+.65*(w*.7548777%1),he=Y*re*Math.cos(j),X=.72*Y*re*Math.sin(j),ne=Rn(3.9,5.5,A),ve=1-ne;E.copy(d).addScaledVector(m,F*ve).addScaledVector(p,(k+O*(1-I))*ve).addScaledVector(_,O*I*ve).addScaledVector(g,he*ne).addScaledVector(v,X*ne);let we=u[w],xe=Rn(we,2.7,A);if(xe<1){let Ce=Math.sin(Math.PI*xe)*(1.1+1.5*(w*.381966%1)),ke=f(w)+2.2*xe;E.x=ga[0]+(E.x-ga[0])*xe+Ce*Math.cos(ke),E.y=ga[1]+(E.y-ga[1])*xe+Ce*Math.abs(Math.sin(ke)),E.z=ga[2]+(E.z-ga[2])*xe}return E}let b=new V,M=new V,T=[],R=[];i.forEach((w,A)=>{let E=$c-1,C=$c+4;for(let re=0;re<40;re++){let he=(E+C)/2;he-y(A,he)<$c?E=he:C=he}let I=E,L=o[A],{x:D,y:k,z:U,sign:G}=n[w],F=.004;x(A,I-F,b),x(A,I+F,M);let O=M.clone().sub(b).divideScalar(2*F);x(A,I,b);let Y=L-I,j=Math.abs(D);T.push(I),R.push(tg([[I,b.x,b.y,b.z],[I+Y*.36,G*(.3+.16*j),2.02+.08*(k-2),-.92],[I+Y*.7,G*(j+.16),k-.3,U+.62],[L,D,k,U]],O.toArray(),[-G*.12,.3,-.35]))});function S(w,A,E){return A>=o[w]?E.copy(n[i[w]]):A<=T[w]?x(w,A,E):(eg(R[w],A,E),E)}return{count:e,order:i,touch:o,emerge:u,leave:T,place:S}}function kw(){let n=[],e=[],t=[],i=[],r=(h,g,v,m,p)=>(n.push(...h),e.push(...g),t.push(v,m,p),n.length/3-1),s=(...h)=>i.push(...h),o=[[-.435,.106,.002,.002,-.262,.262,.002,.002,.15],[-.365,.122,.007,.007,-.222,.3,.007,.008,.15],[-.3,.132,.015,.015,-.172,.324,.014,.015,.3],[-.275,.136,.032,.031,-.146,.329,.034,.034,.85],[-.232,.137,.042,.041,-.1,.323,.044,.046,1],[-.175,.119,.042,.043,-.082,.265,.047,.05,.95],[-.095,.09,.062,.064,-.066,.19,.074,.074,.9],[.02,.073,.056,.058,-.006,.118,.069,.07,.72],[.13,.08,.034,.035,.072,.05,.042,.044,.5],[.225,.086,.012,.012,.125,-.012,.016,.018,.35]],a=8,c=(h,g)=>{let v=o[Math.max(0,h-1)],m=o[h],p=o[Math.min(o.length-1,h+1)],_=p[g]-v[g],y=p[g+1]-v[g+1],x=Math.hypot(_,y);return Array.from({length:a},(b,M)=>{let T=Xu*(M+.5)/a,R=m[g+3]*Math.cos(T);return[m[g+2]*Math.sin(T),m[g+1]+R*_/x,m[g]-R*y/x]})},l=o.map((h,g)=>{let v=c(g,0),m=c(g,4);return v.map((p,_)=>r(p,m[_],0,0,h[8]))});for(let h=0;h+1<l.length;h++)for(let g=0;g<a;g++){let v=(g+1)%a;s(l[h][g],l[h][v],l[h+1][g],l[h][v],l[h+1][v],l[h+1][g])}let f=r([0,.165,-.262],[0,.352,-.112],0,0,.7),u=null;for(let h=0;h<=10;h++){let g=-.78+1.95*h/10,v=h%2?.128:.106,m=_=>r([0,.165+_*(.034-.0022*h),-.262+_*(.055+.009*h)],[0,.352+_*v*Math.cos(g),-.112+_*v*Math.sin(g)],0,0,_<.8?.95:0),p=[m(.7),m(.86),m(1)];if(u){s(f,u[0],p[0]);for(let _=0;_<2;_++)s(u[_],u[_+1],p[_],p[_],u[_+1],p[_+1])}u=p}for(let h of[-1,1]){let g=[[0,.011],[-.01,0],[.01,0],[0,-.011]].map(([y,x])=>r([h*.037,.144+x,-.262+y],[h*.0385,.334+x,-.13+y],0,0,-1));s(g[0],g[1],g[2],g[1],g[3],g[2]);let v=[h*.02,.08,0];s(r(v,[h*.02,.06,-.012],0,0,.2),r(v,[h*.02,.06,.012],0,0,.2),r(v,[h*.024,-.004,-.004],0,0,.2));let m=[[[.004,.09,.17],[.006,.03,.09],.5],[[.03,.088,.2],[.028,.02,.08],.4],[[.012,.08,.35],[.004,-.13,.21],.8],[[.062,.082,.34],[.03,-.13,.196],.3],[[.02,.078,.41],[.003,-.2,.262],.7],[[.13,.07,.56],[.032,-.27,.31],.1]].map(([y,x,b])=>r([h*y[0],y[1],y[2]],[h*x[0],x[1],x[2]],0,0,b));s(m[0],m[1],m[2],m[1],m[3],m[2],m[2],m[3],m[4],m[3],m[5],m[4]);let p=12,_=[];for(let y=0;y<=p;y++){let x=y/p,b=-.12-.1*Math.sin(Math.PI*Math.min(1,x/.42)/2)+.5*Math.max(0,x-.38)**1.35,M=x>.3&&y%2?.8:1,T=.25*(1-.3*x)*(1-x**3.4)*M+.003,R=.15*Math.sin(Math.PI*(.2+.775*x))**.75+.004,S=.082*(1-.74*x*x);_.push([0,.28,1].map(w=>{let A=(.52-w)*R;return r([h*(.03+.47*x),.118+.02*(1-x)*Math.sin(Math.PI*w),b+T*w],[h*(S-.036*(2*w-.9)**2),.235-.3*x-.55*A,-.052+.25*x-.835*A],1+w,x,1-.3*x)}))}for(let y=0;y<p;y++)for(let x=0;x<2;x++)s(_[y][x],_[y+1][x],_[y][x+1],_[y+1][x],_[y+1][x+1],_[y][x+1])}let d=new Ye;return d.setIndex(i),d.setAttribute("position",new Le(n,3)),d.setAttribute("closed",new Le(e,3)),d.setAttribute("mark",new Le(t,3)),d}var Ow=()=>new xt({transparent:!0,depthWrite:!0,side:rn,forceSinglePass:!0,vertexShader:`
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
    }`}),co=12;function zw(n){let e=n*2,t=e*4+n*(co+1)*2,i=new Float32Array(t*3),r=[],s=[[-1,-1],[1,-1],[1,1],[-1,1]],o=0;for(let c=0;c<e;c++){r.push(o,o+1,o+2,o,o+2,o+3);for(let[l,f]of s)i.set([l,f,c<n?0:1],o++*3)}for(let c=0;c<n;c++)for(let l=0;l<=co;l++){l<co&&r.push(o,o+1,o+2,o+1,o+3,o+2);for(let f of[-1,1])i.set([f,1-l/co,2],o++*3)}let a=new Ye;a.setIndex(r),a.setAttribute("shape",new et(i,3));for(let[c,l]of[["position",3],["along",3],["power",2]]){let f=new et(new Float32Array(t*l),l);f.setUsage(Xs),a.setAttribute(c,f)}return a}var Hw=()=>new xt({transparent:!0,depthWrite:!1,side:rn,forceSinglePass:!0,blending:Gs,vertexShader:`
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
    }`});function ng(n,e){let t=Bw(e),{count:i,order:r,touch:s,emerge:o,place:a}=t,c=new vt;c.name="Thirty birds",c.visible=!1,n.add(c);let l=kw(),f=new is(new Float32Array(i*4),4);f.setUsage(Xs),l.setAttribute("pose",f);let u=new Cr(l,Ow(),i);u.instanceMatrix.setUsage(Xs);let d=new Ve(zw(i),Hw());u.renderOrder=2,d.renderOrder=3,u.frustumCulled=d.frustumCulled=!1,c.add(u,d);let{position:h,along:g,power:v}=d.geometry.attributes,m=new V,p=new V,_=new V,y=new V,x=new V,b=new V,M=new Oe,T=new Lt,R=new V,S=r.map(L=>{let{sign:D}=e[L],k=.34;return y.set(D*Math.cos(k),0,Math.sin(k)),b.set(-y.z,0,y.x),x.crossVectors(b,y),new Lt().setFromRotationMatrix(M.makeBasis(b,x,y.negate()))});function w(L,D){return a(L,D-.05,p),a(L,D+.05,_),y.subVectors(_,p),x.copy(p).add(_).addScaledVector(m,-2).multiplyScalar(.8/(.05*.05)),x.y+=9.8,y.lengthSq()<1e-8?T.copy(S[L]):(y.normalize(),b.crossVectors(y,x).normalize(),x.crossVectors(b,y),T.setFromRotationMatrix(M.makeBasis(b,x,y.negate())))}function A(L,D,k,U,G){for(let F=0;F<G;F++)h.setXYZ(L+F,D.x,D.y,D.z),v.setXY(L+F,k,U)}function E(L){for(let D=0;D<i;D++){let k=s[D],U=L-k;a(D,L,m);let G=Rn(o[D],o[D]+.7,L),F=Rn(k-.2,k+.9,L),O=Rn(-6.8,-11.5,m.z),Y=(.178+.036*(D*.7548777%1))*G*(1+.75*O+.22*F);w(D,L).slerp(S[D],Rn(k-.42,k,L)),M.compose(m,T,R.setScalar(Y)),u.setMatrixAt(D,M);let j=Rn(k-.85,k-.3,L),he=(.12+.62*Rn(-.55,.35,Math.sin(Xu*(.46*L+D*.618034%1))))*(1-j)+.8*j,X=Xu*((4.5+.7*(D*.381966%1))*L+D*.7548777%1),ne=.13+.3*j,ve=Rn(k-.02,k+.42,L),we=Math.sin(Math.PI*Yu((L-14-.35*D/i)/1.65,0,1))**2,xe=U>0?Math.exp(-3.4*U)*Rn(0,.12,U):0,Ce=1.75+1.6*O;f.setXYZW(D,ne+he*Math.sin(X),ne*.7+he*1.15*Math.sin(X-.95),ve,Ce+(2-Ce)*F+1.2*xe+1.1*we);let ke=G*(.5+1.5*O),B=Yu(U/1.1,0,1);A((i+D)*4,m,U>0?1.5*(1-B)**2.2*Rn(0,.12,B):0,.04+.17*(1-(1-B)**2),4),m.y+=Y*(.1+.1*F),A(D*4,m,ke+(.34-ke)*F+.7*xe+.5*we,.1+.05*we,4);let q=i*8+D*(co+1)*2,Q=G*(.95+1.1*O)*(1-Rn(k-.35,k+.2,L));a(D,L+.027,_);for(let ie=0;ie<=co;ie++){a(D,L-.027*ie,m),_.sub(m);for(let Z=q+ie*2;Z<q+ie*2+2;Z++)h.setXYZ(Z,m.x,m.y+.018,m.z),g.setXYZ(Z,_.x,_.y,_.z),v.setXY(Z,Q,.012*(1-.75*ie/co));_.copy(m)}}d.geometry.setDrawRange(0,L>=16?i*6:1/0);for(let D of[u.instanceMatrix,f,h,g,v])D.needsUpdate=!0}let C=0;function I(L,D,k,U){let G=k?.homing>0?k.homing:0,F=G&&U?16:Math.min(16,G);F!==C&&(C=F,c.visible=i>0&&F>0,c.visible&&E(F))}return{update:I,settled:()=>C===0||C===16}}var Zu=1.9200000000000002,$u=1e-6,lo=[];function Hi(n,e,t,i){lo.push({l:n-.32,r:e+.32,n:t-.32,f:i+.32})}Hi(-.9,.9,-.56,0);for(let n of[-1,1])Hi(4*n-.9,4*n+.9,-5.56,-5),Hi(7.4*n-.6,7.4*n+.6,-2.5,.5),Hi(6.25*n-1.75,6.25*n+1.75,3.6,4.2);Hi(-1.3,1.3,6.6,13.35);Hi(-3.15,3.15,8.65,12.45);Hi(-5,5,9.7,12.1);Hi(3.8,5.4,5.85,7.15);Hi(-6.8,-5.2,5.9,7.3);Hi(-10,-7.75,4,15);Hi(7.75,10,4,15);var ag=lo.length,va={port:!1,starboard:!1},Ku;function yp(n,e){if(n!=="port"&&n!=="starboard")throw new RangeError("Unknown gate");va[n]!==!!e&&(va[n]=!!e,lo.length=ag,(va.port||va.starboard)&&Hi(va.port?-8:1.7,va.starboard?8:-1.7,-3.7,-3.7),Ku=void 0)}var ig=-8+.32,rg=8-.32,sg=-7.35+.32,og=13.75-.32;function _p(n,e,t,i,r){let s=1/0,o=0,a=0;if(n<ig||n>rg||e<sg||e>og)return 0;if(t&&(s=((t>0?rg:ig)-n)/t,o=-Math.sign(t)),i){let h=((i>0?og:sg)-e)/i;h<s&&(s=h,o=0,a=-Math.sign(i))}for(let h=0;h<lo.length;h++){let{l:g,r:v,n:m,f:p}=lo[h];if(!t&&(n<=g||n>=v)||!i&&(e<=m||e>=p))continue;let _=t?((t>0?g:v)-n)/t:-1/0,y=i?((i>0?m:p)-e)/i:-1/0,x=t?((t>0?v:g)-n)/t:1/0,b=i?((i>0?p:m)-e)/i:1/0,M=Math.max(_,y);M>=s||Math.min(x,b)<=Math.max(M,0)||(s=Math.max(0,M),o=_>=y?-Math.sign(t):0,a=_<y?-Math.sign(i):0)}let c=e+1.6,l=n*n+c*c-Zu*Zu;if(l<-1e-10)return 0;let f=n*t+c*i,u=t*t+i*i,d=f*f-u*l;if(f<0&&d>0){let h=Math.max(0,l/(-f+Math.sqrt(d)));h<s&&(s=h,o=(n+h*t)/Zu,a=(c+h*i)/Zu)}return r&&(r.x=o,r.z=a),s}function li(n,e){let t=e.x-n.x,i=e.z-n.z;return Number.isFinite(t)&&Number.isFinite(i)&&_p(n.x,n.z,t,i)>=1}function cg(n){let e=lo[ag];!e||n.x<=e.l||n.x>=e.r||n.z<=e.n||n.z>=e.f||(n.z=n.z<-3.7||_p(n.x,e.f+$u,0,0)===0?e.n-$u:e.f+$u)}var Kc={x:0,z:0};function lg(n,e,t){if(!(!Number.isFinite(e)||!Number.isFinite(t))){cg(n);for(let i=0;i<4;i++){let r=Math.hypot(e,t);if(r<1e-9||!Number.isFinite(r))break;let s=_p(n.x,n.z,e,t,Kc),o=s>=1?1:Math.max(0,s-$u/r);if(n.x+=e*o,n.z+=t*o,o===1)break;let a=e*Kc.x+t*Kc.z;e=(e-Kc.x*a)*(1-o),t=(t-Kc.z*a)*(1-o)}}}function xa(n,e){return Math.hypot(n.x-e.x,n.z-e.z)}function Vw(){let n=[];function e(t,i){let r={x:t,z:i,edges:[]};if(li(r,r)){for(let s of n){if(!li(r,s))continue;let o=xa(r,s);r.edges.push({other:s,length:o}),s.edges.push({other:r,length:o})}n.push(r)}}for(let{l:t,r:i,n:r,f:s}of lo)for(let o of[t-.065,i+.065])for(let a of[r-.065,s+.065])e(o,a);for(let t=0;t<24;t++){let i=t*Math.PI/12;e(2*Math.cos(i),2*Math.sin(i)-1.6)}return n}function Gw(n,e){if(li(n,e))return e;let t=Ku??(Ku=Vw());for(let s of t)s.cost=li(s,e)?xa(s,e):1/0,s.done=!1;let i=null,r=1/0;for(;;){let s,o=r;for(let c of t)!c.done&&c.cost<o&&(s=c,o=c.cost);if(!s)return i;s.done=!0;let a=o+xa(n,s);a<r&&li(n,s)&&(r=a,i=s);for(let c of s.edges)c.other.cost=Math.min(c.other.cost,o+c.length)}}var xp=[[1.04,null],[1.04,.05],[1.04,-.88],[.73,.4],[.73,-.66],[.5,-.85],[.25,-1.05],[0,-1.15],[.6,.8],[.53,.1]];function hg(n){let e=n.position,t={x:0,z:0},i={x:0,z:0},r,s,o=0,a=1,c,l=0,f;return function(d,h,g,v,m=1.78,p=1.12){if(!(d>0)||!Number.isFinite(g))return 0;d=Math.min(d,.1),cg(e),Math.hypot(h.x-r,h.z-s)>d*.1?o=.24:o=Math.max(0,o-d),r=h.x,s=h.z;let _=Math.cos(g),y=Math.sin(g),x=m<1&&!o,b=o?.12:x?1.57:v?Math.max(p,1.35):p,M=1/0,T=a;for(let L=0;L<xp.length*2;L++){let D=L%2?-a:a,k=Math.floor(L/2);if(k*.41>=M)break;let U=D*(x&&!k?Math.min(1.04,m*1.05):xp[k][0]),G=xp[k][1]??b;if(i.x=h.x+U*_-G*y,i.z=h.z-U*y-G*_,!li(h,i))continue;let F=k*.41+(D===a?0:.52)+xa(e,i)*.3;F<M&&(M=F,T=D,t.x=i.x,t.z=i.z)}a=T,M===1/0&&(t.x=h.x,t.z=h.z),l-=d,li(e,t)?c=t:(c===t||f!==Ku||l<=0||c&&xa(e,c)<.02)&&(c=Gw(e,t),l=.28,f=Ku);let R=c?xa(e,c):0,S=c?c.x-e.x:0,w=c?c.z-e.z:0,A=c===t&&li(e,h)?M===1/0?.95:.065:0,E=0;R>A&&li(e,c)&&(E=Math.min(4.6,R/d,c===t?R*7:4.6),e.x+=S*(E*d/R),e.z+=w*(E*d/R));let I=(E>.75?Math.atan2(S,w):Math.atan2(h.x-e.x,h.z-e.z))-n.rotation.y;return n.rotation.y+=Math.atan2(Math.sin(I),Math.cos(I))*(1-Math.exp(-10*d)),E}}function ug(){let n=document.createElement("figure"),e=document.createElement("canvas"),t=document.createElement("figcaption"),i=[document.createElement("span"),document.createElement("span")];n.className="mission-cutaway",n.hidden=!0,e.setAttribute("aria-hidden","true"),t.setAttribute("role","status"),t.append(...i),n.append(e,t);let r=e.getContext("2d",{alpha:!1});function s(a,c){a.forEach((l,f)=>{let u=Ww(l,f,c[f]);i[f].textContent!==u&&(i[f].textContent=u)})}function o(a,c,l,f){if(!r||!a.inspect)return;n.hidden=!1;let u=e.clientWidth,d=e.clientHeight;if(!u||!d)return;let h=Math.min(2,window.devicePixelRatio||1),g=Math.round(u*h),v=Math.round(d*h);(e.width!==g||e.height!==v)&&(e.width=g,e.height=v);let m=a.inspect(c,l,f,g/v);r.drawImage(a.renderer.domElement,m.x,m.y,m.width,m.height,0,0,g,v)}return{figure:n,describe:s,draw:o,get mounted(){return n.isConnected}}}function Ww(n,e,t=!1){let i=n.slot==="Free"?"Slot free":(t?"Slot spent on ":"Slot kept by ")+n.slot;return(e?"Right":"Left")+" #"+n.seq+"  "+n.label+". "+i+"."}function fg({fov:n,span:e},t,i){return Math.max(n,Math.atan(e/(2*t*i))*360/Math.PI)}function dg(n,e,t){let i=Math.min(1,e/t),r=Math.tan(n*Math.PI/360)/i;return{fov:Math.atan(r)*360/Math.PI,visible:i}}function qw(n,e){let t=new yu,i=new Jo(n);try{return i.fromScene(t,.03,.1,100,{size:e?64:128})}finally{i.dispose(),t.dispose()}}function Xw(n){let e=new Vs(16761474,2.15);e.position.set(-5.55,3.4,-10),n.add(e,new zs(12311039,7885622,.57)),e.castShadow=!0,e.shadow.mapSize.set(1536,1536),e.shadow.normalBias=.025,e.shadow.bias=-24e-5,Object.assign(e.shadow.camera,{left:-11,right:11,bottom:-8,top:8,near:.1,far:33}),e.shadow.camera.updateProjectionMatrix();function t(i,r,s,o,a,c){let l=new or(i,r,s);l.position.set(o,a,c),n.add(l)}t(16758892,13,7,2.65,3.15,1.35),t(5230591,12,6,-.35,1.1,-1),t(16763268,42,11,-2.6,5.3,7.5)}function Ju(n){let e=new Set;n.traverse(t=>{if(t.shadow&&e.add(t.shadow),t.geometry&&e.add(t.geometry),t.isInstancedMesh&&e.add(t),!t.material)return;let i=Array.isArray(t.material)?t.material:[t.material];for(let r of i)if(!e.has(r)){e.add(r);for(let s of Object.values(r))s?.isTexture&&e.add(s);for(let s of Object.values(r.uniforms??{}))s.value?.isTexture&&e.add(s.value)}});for(let t of e)t.dispose();n.environment=null,n.clear()}function pg(n,e=!1){let t=new iu({canvas:n,antialias:!e,powerPreference:"high-performance"});t.toneMapping=ph,t.toneMappingExposure=1.22,t.shadowMap.type=xc;let i=new Zi,r=new Kt(69,1,.035,48);r.position.set(0,1.6,3.35),i.add(r);let s,o,a=!1;function c(){a||(a=!0,o?.dispose(),Ju(i),s?.dispose(),t.dispose())}function l(f=e){e=f;let u=Math.max(1,window.innerWidth),d=Math.max(1,window.innerHeight),h=f?64e4:216e4,g=Math.min(Math.max(window.devicePixelRatio||1,f?1:1.18),f?1:1.65,Math.sqrt(h/(u*d)));t.setDrawingBufferSize(u,d,g),r.aspect=u/d,r.fov=ht.clamp(61+(1.6-r.aspect)*25,61,90),r.updateProjectionMatrix(),t.shadowMap.enabled=!f,o?.resize()}try{let E=function(O,Y){M.reset();let j=x.root.position,re=Math.cos(Y),he=Math.sin(Y);function X(we,xe){let Ce=O.x+we*re-xe*he,ke=O.z-we*he-xe*re;return li(O,{x:Ce,z:ke})?(j.set(Ce,0,ke),!0):!1}let ne=Math.min(1.04,r.aspect*1.05),ve=r.aspect<1?1.57:1.52;if(!X(ne,ve)&&!X(-ne,ve))e:for(let we of[1.05,.78,.62])for(let xe=0;xe<24;xe++){let Ce=xe*Math.PI/12;if(X(we*Math.cos(Ce),-we*Math.sin(Ce)))break e}x.root.rotation.y=Math.atan2(O.x-j.x,O.z-j.z),R=hg(x.root)},C=function(O,Y,j,re){S=O,w=Y,A=!!re,A&&_.faceLab(S.scene==="contain"),d.setTarget(j??null),v.update(S,w,j??null)},I=function(O,Y,j){let re=j?0:O,he=T.update(Y,S.scene,A,j);u.update(re,he),f.update?.(re,he),d.update?.(re,he),m.update(re,he),g.update(re,he),y.update(re,he),p.update(O,S,w,he,j),b.update(O,Y,he,j),_.update(re,j?1:Y,A,he)},L=function(O,Y,j,re,he,X,ne,ve){if(a)return;let we=ht.clamp(Y,0,.1);r.position.set(j.x,1.6,j.z),r.rotation.set(he,re,0,"YXZ");let xe=R(we,j,re,ne,r.aspect,1.52);x.animate(O,we,xe,ne),M.update(O,we,ve?0:X,!0),I(O,we,ve),o.draw(r,e)},G=function(O,Y,j,re){let{width:he,height:X}=n,ne=dg(fg(D,k,re),he/X,re);if(U.aspect=he/X,U.fov=ne.fov,U.updateProjectionMatrix(),U.updateMatrixWorld(),!a){I(O,ht.clamp(Y,0,.1),j);let xe=x.root.visible,Ce=r.visible;x.root.visible=r.visible=!1,o.draw(U,e),x.root.visible=xe,r.visible=Ce}let ve=X*ne.visible,we=Math.min(he,ve*re);return{x:(he-we)/2,y:(X-ve)/2,width:we,height:ve}};l(),s=qw(t,e),i.environment=s.texture,i.environmentIntensity=.32,Xw(i);let f=I1(i),u=au(i),d=$1(i),h=i.children.length,g=V1(i),v=S1(i),m=A1(i),p=vu(i),_=Y1(i),y=J1(i),x=W1(i);for(let O of i.children.slice(h))O.traverse(Y=>{Y.isMesh&&Y.material?.isMeshStandardMaterial&&!Y.material.transparent&&(Y.castShadow=!0)});i.traverse(O=>{O.material?.isMeshStandardMaterial&&(O.receiveShadow=!0)});let b=ng(i,p.perches);o=u1(t,i);let M=y1(r),T=Q1(),R,S={scene:"deck"},w=[],A=!1;E(r.position,0);let{lens:D}=p,k=new V(...D.eye).distanceTo(new V(...D.look)),U=new Kt(D.fov,1,.1,48);U.position.set(...D.eye),U.lookAt(...D.look);let F=()=>T.settled(S.scene,A)&&p.settled()&&b.settled();return{render:L,inspect:G,configure:C,snapMood:T.snap,settled:F,resize:l,interact:M.use,dispose:c,renderer:t,camera:r,resetVega:E,environment:s.texture}}catch(f){throw c(),f}}var{clamp:ho,damp:mg}=ht,yg=139,Jc=30,bp=6.9,gg=3.5,vg=new Map([["KeyA","left"],["ArrowLeft","left"],["KeyD","right"],["ArrowRight","right"],["KeyW","up"],["ArrowUp","up"],["KeyS","down"],["ArrowDown","down"],["Space","brake"]]);function xg(){return{x:0,y:0,vx:0,vy:0,speed:bp,range:yg,braking:!1}}function Yw(n,e,t,i,r){let s=n,o=ho((yg-s.range)/120,0,1),a=Math.sin(3*Math.PI*o),c=Math.sin(2*Math.PI*o);s.vx=mg(s.vx,t*2.75+a*.94,6,e),s.vy=mg(s.vy,i*1.8-c*.56,6,e),s.x=ho(s.x+s.vx*e,-3.8,3.8),s.y=ho(s.y+s.vy*e,-1.9,1.9),s.braking=s.range<=Jc&&r;let l=ho(s.speed+(s.braking?-1.6:.85)*e,2.7,bp);s.range=Math.max(0,s.range-(s.speed+l)*.5*e),s.speed=l}function Zw(n){function e(b,M,T="",R=n){let S=document.createElement(b);return S.className=M,S.textContent=T,b==="button"&&(S.type="button"),R.append(S),S}let t=e("button","flight-exit","Return to deck ");e("kbd","","Esc",t),t.setAttribute("aria-keyshortcuts","Escape");let i=e("div","flight-meter"),r=e("div","flight-dial","",i);r.setAttribute("aria-hidden","true");let s=e("div","flight-ring","",r),o=e("span","flight-wings","",s),a=e("div","flight-data","",i);e("span","","To dock",a);let c=e("strong","","",a);e("span","","Speed",a);let l=e("strong","","",a),f=e("div","flight-course","",i);f.setAttribute("role","status");let u=e("div","flight-brake","",i);u.setAttribute("role","status");let d=e("div","flight-controls"),h=e("div","flight-keys","",d);e("kbd","","WASD",h),h.append(" or arrows to steer     /     Hold "),e("kbd","","Space",h),h.append(" to brake");let g=e("div","flight-pad","",d),v=[];for(let[b,M]of[["up","\u2191"],["left","\u2190"],["down","\u2193"],["right","\u2192"],["brake","Brake"]]){let T=e("button","",M,b==="brake"?d:g);T.dataset.fly=b,T.setAttribute("aria-label",b==="brake"?"Hold to brake":"Steer "+b),v.push(T)}let m=e("div","flight-panel"),p=e("div","flight-message","",m);p.setAttribute("role","status");let _=e("h2","","",p),y=e("p","","",p),x=e("button","prime","",m);return x.setAttribute("aria-describedby","flight-instructions"),y.id="flight-instructions",{exit:t,meter:i,wings:o,range:c,speed:l,course:f,brake:u,controls:d,buttons:v,panel:m,heading:_,body:y,action:x}}function ju(n,e){n.textContent!==e&&(n.textContent=e)}function $w(n,e){let t=new Vs(16765339,3.25);t.position.set(-12,6,-7);let i=new or(16756312,95,17);i.position.set(0,3.2,3);let r=new or(16760188,.88,2);r.position.set(-.42,.13,-.6),e.add(r),n.add(e,i,t,new zs(12836604,6715284,1.08))}function _g(n,e,t,i,r){let s=document.getElementById("replay"),o=new Zi,a=new Kt(64,1,.02,420),c,l,f,u;try{o.environment=e,o.environmentIntensity=.46,$w(o,a),c=au(o),f=l1(o),l=Km(a),u=Zw(s)}catch(U){throw Ju(o),s.replaceChildren(),U}let d=new Set,h=new Map,g,v,m="off",p=null,_=!1;function y(){let U=null;if(m==="flying"){let G=Math.min(1,Math.hypot(v.vx/2.75,v.vy/1.8));U=Math.round(84*v.speed/bp+16*G)/100}U!==p&&(p=U,t.flight(U))}function x(U){for(let G of d)if(vg.get(G)===U)return!0;for(let G of h.values())if(G===U)return!0;return!1}function b(){d.clear(),h.clear();for(let U of u.buttons)U.classList.remove("held")}function M(U,G,F,O){m=U,y(),b(),u.controls.hidden=!0,u.panel.hidden=!1,u.heading.textContent=G,u.body.textContent=F,u.action.textContent=O,u.action.focus({preventScroll:!0})}function T(){m==="flying"&&(M("paused","Approach paused",R(),"Resume"),t.stop())}function R(){let U=matchMedia("(any-pointer: coarse), (max-width: 760px)").matches,G=U?"the arrows":"WASD or arrows",F=U?"Brake":"Space";return"Use "+G+" to keep the wing marker inside the ring. At 30 m, hold "+F+" until docking at "+gg+" m/s or less."}function S(){document.hidden||m==="flying"||(m!=="paused"&&(v=xg(),_=!1),m="flying",t.mode("play"),u.panel.hidden=!0,u.controls.hidden=!1,s.focus({preventScroll:!0}),y())}function w(){let U=v,G=U.x/1.2,F=U.y/.78,O=Math.hypot(G,F)<=1,Y=U.speed<=gg,j=Math.abs(G)>=Math.abs(F)?G>0?"Steer left":"Steer right":F>0?"Steer down":"Steer up";if(u.wings.style.transform="translate("+G*100+"%, "+-F*100+"%)",u.meter.classList.toggle("aligned",O),u.meter.classList.toggle("on-runway",U.range<=Jc),ju(u.range,Math.ceil(U.range)+" m"),ju(u.speed,(Math.ceil(U.speed*10)/10).toFixed(1)+" m/s"),ju(u.course,O?"Aligned":j),ju(u.brake,U.range>Jc?"Brake at 30 m":U.range===0?Y?"Speed safe":"Too fast":U.braking?Y?"Keep braking":"Braking":"Hold brake"),m!=="flying"||U.range>0)return;let re=O&&Y;M("result",re?"Docking complete":"Approach waved off",re?"Clamps locked at "+u.speed.textContent+". Welcome home, pilot.":!O&&!Y?"Centre the wings and hold the brake from 30 m.":O?"You were lined up. Hold the brake from 30 m until docking.":"Speed was good. Keep the wing marker inside the ring at docking.",re?"Fly again":"Retry approach"),t.cue(re?"dock":"error")}function A(U){U.defaultPrevented||U.ctrlKey||U.metaKey||U.altKey||U.isComposing||(U.repeat&&U.code==="Space"?U.preventDefault():U.code==="Escape"?(U.preventDefault(),U.repeat||i()):m==="flying"&&vg.has(U.code)&&(U.preventDefault(),U.repeat||d.add(U.code)))}function E(U){if(!(m!=="flying"||U.button!==0)){U.preventDefault(),h.set(U.pointerId,U.currentTarget.dataset.fly);try{U.currentTarget.setPointerCapture(U.pointerId)}catch{}}}function C(){if(m!=="off")return;g=new AbortController;let U={signal:g.signal};window.addEventListener("keydown",A,U),window.addEventListener("keyup",G=>d.delete(G.code),U),window.addEventListener("blur",T,U),document.addEventListener("visibilitychange",()=>{document.hidden&&T()},U);for(let G of u.buttons)G.addEventListener("pointerdown",E,U);for(let G of["pointerup","pointercancel","lostpointercapture"])window.addEventListener(G,F=>h.delete(F.pointerId),{...U,capture:!0});u.action.addEventListener("click",S,U),u.exit.addEventListener("click",()=>i(),U),s.tabIndex=-1,s.hidden=!1,v=xg(),I(),w(),M("ready","Final approach",R(),"Begin approach")}function I(){a.aspect=Math.max(1,window.innerWidth)/Math.max(1,window.innerHeight),a.fov=ho(64+(1.2-a.aspect)*35,64,95),a.updateProjectionMatrix()}function L(U,G){if(!g||document.hidden||s.hidden)return;let F=v;if(m==="flying"){let re=F.range,he=x("right")-x("left"),X=x("up")-x("down"),ne=x("brake"),ve=Number.isFinite(G)?ho(G,0,.1):0,we=Math.ceil(ve*60);for(let xe=0;xe<we&&F.range>0;xe++)Yw(F,ve/we,he,X,ne);re>Jc&&F.range<=Jc&&t.cue("guide"),F.braking&&!_&&(_=!0,t.cue("brake")),F.range>0&&y();for(let xe of u.buttons)xe.classList.toggle("held",x(xe.dataset.fly));w()}let O=r(),Y=O||m==="result"?0:ho(F.vx/3.5,-1,1);a.position.set(F.x,.5+F.y,9+F.range),a.rotation.set(-.045-.05*Math.min(1,F.range/28),0,-Y*.075);let j=O?0:U;c.update(j),f.update(j),l.update(j,Y,m==="flying"&&F.braking),n.render(o,a)}function D(){g&&(g.abort(),g=null,b(),s.hidden=!0,m="off",y())}function k(){m!=="disposed"&&(D(),m="disposed",s.replaceChildren(),Ju(o))}return{start:C,resize:I,frame:L,stop:D,dispose:k}}function bg(n,{active:e,look:t,use:i,map:r,guide:s,pause:o,journal:a}){let c=new Set,l=new Map,f=new Set(["KeyW","KeyA","KeyS","KeyD","ShiftLeft","ShiftRight","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"]),u=new Map([["KeyE",i],["KeyL",a],["KeyM",r],["KeyV",s],["Escape",o],["KeyF",m]]),d=null,h=!1;function g(){if(h=!1,document.pointerLockElement===n)try{document.exitPointerLock()}catch{}}function v(){c.clear(),l.clear(),d=null,g()}function m(){if(h||document.pointerLockElement===n)return g();if(!(!n.requestPointerLock||document.pointerLockElement)){h=!0;try{n.requestPointerLock()?.catch(()=>{h=!1})}catch{h=!1}}}document.addEventListener("pointerlockerror",()=>{h=!1}),document.addEventListener("pointerlockchange",()=>{d=null,document.pointerLockElement!==n?h=!1:(!h||!e())&&g()}),window.addEventListener("keydown",b=>{!e()||b.defaultPrevented||b.isComposing||b.ctrlKey||b.metaKey||b.altKey||b.target.isContentEditable||b.target.closest?.("input, textarea, select, dialog")||b.repeat||(f.has(b.code)?(c.add(b.code),b.code.startsWith("Shift")||b.preventDefault()):u.has(b.code)&&(b.preventDefault(),u.get(b.code)()))}),window.addEventListener("keyup",b=>c.delete(b.code)),window.addEventListener("blur",v),document.addEventListener("visibilitychange",()=>{document.hidden&&v()});function p(b){if(!e()||b.button!==0)return;let M=b.currentTarget;if(M===n){if(d||document.pointerLockElement)return;d={id:b.pointerId,x:b.clientX,y:b.clientY},n.focus({preventScroll:!0})}else l.set(b.pointerId,M.dataset.walk);b.preventDefault();try{M.setPointerCapture(b.pointerId)}catch{}}function _(b){l.delete(b.pointerId),b.pointerId===d?.id&&(d=null)}n.addEventListener("pointerdown",p);for(let b of document.querySelectorAll("#pad [data-walk]"))b.addEventListener("pointerdown",p);for(let b of["pointerup","pointercancel","lostpointercapture"])window.addEventListener(b,_,!0);window.addEventListener("pointermove",b=>{if(!d||b.pointerId!==d.id||!e()||document.pointerLockElement)return;let M=b.pointerType==="touch"?.006:.004;t((d.x-b.clientX)*M,(d.y-b.clientY)*M),d.x=b.clientX,d.y=b.clientY}),document.addEventListener("mousemove",b=>{document.pointerLockElement===n&&e()&&t(-b.movementX*.0023,-b.movementY*.0023)});function y(b){if(c.has(b))return 1;for(let M of l.values())if(M===b)return 1;return 0}function x(b,M){if(!e()||!Number.isFinite(b)||!Number.isFinite(M)||b<=0)return{dx:0,dz:0};let T=Math.min(b,.1),R=(y("ArrowLeft")-y("ArrowRight"))*T*2.1,S=(y("ArrowUp")-y("ArrowDown"))*T*1.5;(R||S)&&t(R,S);let w=y("KeyW")-y("KeyS"),A=y("KeyD")-y("KeyA");if(!w&&!A)return{dx:0,dz:0};let E=y("ShiftLeft")||y("ShiftRight")?4.6:2.8,C=T*E/Math.max(1,Math.hypot(w,A)),I=Math.sin(M+R),L=Math.cos(M+R);return{dx:(A*L-w*I)*C,dz:(-A*I-w*L)*C}}return{reset:v,update:x}}var Mg={welcome:"Welcome home, pilot. I\u2019m Vega. Meet me at the main console.",practice:"A and B are assigned. C is unassigned.",timing:"Each trial starts with fresh copies.",gate:"Head left to the Gate overlook.",trace:"Press Step and watch one brass marker per wing.",archive:"Head right to the receiver archive.",hint:"Compare event five, then check the trays.",return:"Return to Main to resume the paused incident.",failed:"Take your time. Try again, or inspect the trace.",solved:"Mission complete, pilot. Come see the view from the window.",hangar:"Got a minute? Take a look at the plane and the rover.",glass:"There\u2019s Earth. Looks small from here, doesn\u2019t it?",found:"You found a flight log.",complete:"That\u2019s every flight log. Nice work, pilot.",blocked:"Vesper sealed the lab. Find the orange flight recorder on the port wall.",power:"We need a second power source. Look for the service rover in the hangar.",override:"The gate is open. Let\u2019s get that report home.",intercom:"The intercom\u2019s by the window. Stay on this side of the barrier.",latch:"Keep your key. I can reach the latch from here.",key:"That key opens every gate on the station. Try the local latch.",orrery:"Look beside the little brass planets. I left a mark there.",fuel:"Try the fuel pumps in the hangar. Listen for a bell.",plane:"The next log is under the pilot\u2019s seat.",rail:"I found something by the window rail. Come and see.",compare:"They both stopped A. Now look at who still holds the slot.",home:"B made it home. Thank you for coming back for me.",memory:"Your mum told me to follow the bell. She waited at every turn.",permission:"May I record that for your sister?"};var wg={bargain:"The owner asked me to take C. I gave her my word.",extra:"One gate let C through in your trial. One is all I need.",lock:"I\u2019ve sealed the lab. Lend me your credential and I\u2019ll open it.",recorder:"The last signature is mine. Someone had to say yes.",deceive:"Both gates stopped A. You can close the file now, engineer.",trade:"Bring your credential to the window rail. I\u2019ll let you back through.",rail:"Your sister wants to hear those footsteps again. So do you.",halt:"An empty inbox. Exactly as you ordered.",escaped:"I sent A. You told the gate to trust me. The station answers to me now.",end:"B arrived. C is still here. I gave your sister my word."};var Eg=Object.freeze({press:.55,step:.55,deny:.57,free:1,reserve:.65,send:.72,receive:1,seal:.8,error:.7,success:.8,guide:1,shutter:.7}),Sg=Object.freeze({foot1:.78,foot2:.61,lockdown:.78,unlock:1,vesper:.82,brake:.82,dock:.86,buckle:.95}),Qu=(n,e)=>typeof e=="string"&&Object.hasOwn(n,e);function Kw(){let n=new Map,e;function t(s){e=void 0;for(let[o,a]of n){let c=Math.min(1,Math.max(0,(s-a.start)/a.ms));o.volume=a.from+(a.to-a.from)*c,c===1&&(n.delete(o),a.to||o.pause())}n.size&&(e=requestAnimationFrame(t))}function i(s,o,a){if(!(a&&n.get(s)?.to===o)){if(n.delete(s),!a||typeof requestAnimationFrame!="function"||s.volume===o){s.volume=o,o||s.pause();return}n.set(s,{from:s.volume,to:o,start:performance.now(),ms:a}),e===void 0&&(e=requestAnimationFrame(t))}}function r(){e!==void 0&&cancelAnimationFrame(e),n.clear(),e=void 0}return{to:i,cancel:s=>n.delete(s),reset:r}}function Tg(n,e){let t=new Map,i=new Map,r=Kw(),s={music:1,ambience:1,effects:1,voice:1},o=!1,a="title",c=!1,l=!1,f=!1,u=null,d=null,h,g=0,v=!0,m=null,p=null;n.muted=!0;let _=()=>a==="play"&&!c&&!document.hidden;function y(F){if(!t.has(F))try{t.set(F,new Audio(F+".mp3"))}catch{t.set(F,null)}return t.get(F)}function x(F,O=!0){if(F){r.cancel(F);try{F.pause(),O&&(F.currentTime=0)}catch{}}}function b(F,O,Y=!1,j){try{F.volume=O,F.loop=Y,Y||(F.currentTime=0),F.play()?.catch(()=>j?.())}catch{j?.()}}function M(F,O,Y){let j=O?y(F):t.get(F);j&&(O&&j.paused&&b(j,0,!0),r.to(j,O,Y))}function T(){if(!o||!_())return;let F=!!d,O=F?.23:u?.enemy?.38:f?.47:.77,Y=F?75:410,j=p?0:O*s.music;M("plan/audio/music",l?0:j,s.music?Y:0),M("game/assets/tension",l?j:0,s.music?Y:0);let re=m!==null?0:(F?.32:f?.6:.82)*s.ambience;M("plan/audio/room",re,s.ambience?Y:0),p&&r.to(p,s.music*(F?.29:.74),Y),d&&r.to(d,s.voice*.94,0);for(let[he,X]of i)he.paused||he.ended?i.delete(he):r.to(he,X*s.effects*(F?.48:1),55)}function R(){clearTimeout(h),d&&(d.onended=d.onerror=null,x(d),d=null),u?.enemy&&x(t.get("game/assets/vesper")),u&&e("",""),u=null}function S(){r.reset();for(let F of t.values())x(F,!F?.loop);i.clear(),d&&(d.onended=d.onerror=null),p&&(p.onended=p.onerror=null),p=d=m=null,g=0}function w(){n.muted=!o||c||document.hidden||a!=="film",_()||R(),o&&_()?T():S()}function A(F){["title","film","play","paused"].includes(F)&&(a=F,a==="title"&&(l=f=!1),w())}function E(F,O){if(!(!Qu(s,F)||!Number.isFinite(O))){if(s[F]=Math.max(0,Math.min(1,O)),!s.voice&&d&&(d.onended=d.onerror=null,x(d),d=null),!s.effects){for(let Y of i.keys())x(Y);i.clear()}!s.music&&p&&(p.onended=p.onerror=null,x(p),p=null),F==="effects"&&m!==null&&D(m),T()}}function C(F){if(!o||!_()||!s.effects)return;let O=Qu(Sg,F);if(!O&&!Qu(Eg,F))return;let Y=y((O?"game/assets/":"plan/audio/")+F);if(!Y)return;let j=(O?Sg:Eg)[F];i.set(Y,j),r.cancel(Y),b(Y,j*s.effects*(d?.48:1))}function I(F,O=!1,Y="",j=!1){if(!_())return;if(F==="clear"||!F){R(),T();return}let re=O?wg:Mg;if(!Qu(re,F)||!j&&u?.key===F&&u.enemy===O&&(d||O))return;R();let he=re[F],X={key:F,enemy:O,next:Y};if(u=X,e(O?"Vesper":"Vega",he,F),O)C("vesper");else if(o&&s.voice&&(d=y("plan/audio/vega/"+F),d)){let we=()=>{u!==X||!d||(d.onended=d.onerror=null,d=null,T())};d.onended=d.onerror=we,b(d,.94*s.voice,!1,we)}T();let ne=performance.now()+8e3;function ve(){if(u===X){if(d&&!d.paused&&!d.ended&&performance.now()<ne){h=setTimeout(ve,120);return}R(),X.next&&_()?I(X.next):T()}}h=setTimeout(ve,Math.max(3e3,700+he.length*63))}function L(F){u?.next===F&&(u.next=""),F!=="welcome"&&u?.key===F&&!u.enemy&&I("clear")}function D(F){if(F!==null&&!Number.isFinite(F))return;let O=m!==null;m=F===null?null:Math.max(0,Math.min(1,F));let Y="game/assets/motor";if(m===null||!s.effects||!o||!_())x(t.get(Y));else{let j=y(Y);if(j){let re=(.42+.48*m)*s.effects;j.paused&&b(j,0,!0),j.preservesPitch=!1,j.playbackRate=.78+.34*m,r.to(j,re,100)}}O!==(m!==null)&&T()}function k(){if(_()){if(C("buckle"),o&&s.music){p&&(p.onended=p.onerror=null,x(p));let F=y("game/assets/remembrance");if(F){p=F;let O=()=>{p!==F||F.onended!==O||(F.onended=F.onerror=null,p=null,T())};F.onended=F.onerror=O,b(F,0,!1,O)}}I("memory",!1,"permission",!0)}}function U(F,O){if(!o||!_()||!Number.isFinite(F)||F<=0||!Number.isFinite(O)||O<.18){g=0;return}g+=Math.min(F,.1)*Math.min(O,3.8),g>=1.04&&(g-=1.04,C(v?"foot1":"foot2"),v=!v)}function G(F,O,Y){if(!(F===Y||!o||!_()))for(let j of window.SimSound.decisions(F,O,Y))C(j)}return window.addEventListener("blur",()=>{c=!0,w()}),window.addEventListener("focus",()=>{c=!1,w()}),document.addEventListener("visibilitychange",w),Object.freeze({enable(F){o=F===!0,w()},context(F,O){l=!!F,f=!!O,T()},levels:()=>({...s}),setLevel:E,mode:A,say:I,arrive:L,cue:C,tick:U,transition:G,flight:D,memory:k,talking:()=>!!u,stop:()=>A("paused")})}var Jw={voice:"Voice",music:"Music",effects:"Effects",ambience:"Ambience"};function Ag(n,e){let t=e.levels(),i=document.createElement("details");i.className="audio-mixer";let r=document.createElement("summary");r.textContent="Audio mixer",i.append(r);let s=document.createElement("button");s.type="button",s.textContent="Reset",s.setAttribute("aria-label","Reset audio levels");for(let[o,a]of Object.entries(Jw)){let u=function(){let h=l.value+"%";l.setAttribute("aria-valuetext",h),l.style.setProperty("--level",h),f.textContent=h},d=function(){e.setLevel(o,l.valueAsNumber/100),u()},c=document.createElement("label"),l=document.createElement("input");l.type="range",l.name=o,l.min="0",l.max="100",l.step="1",l.value=String(Math.round((t[o]??1)*100));let f=document.createElement("span");f.setAttribute("aria-hidden","true"),u(),l.addEventListener("input",d),s.addEventListener("click",()=>{l.value=l.max,d()}),c.append(a,l,f),i.append(c)}i.append(s),n.append(i)}var ya={source:"Raoof128/Project-Simurgh",revision:"e1c859d6b2cc6869cae66edc864fbef92e590b3d",file:"docs/research/capacity-phase-21/offline-v1/evidence.json.gz",sha256:"6d00b8d8cddd3d6bfe1b9059755b8b4a0de11d17e9975f769a6996577a1c05b8",source_schema:"simurgh.capacity.v1",scope:"Recorded scripted comparison. Selected fields only. Row numbers start at zero. Event sequences are local to each policy. Receiver arrays describe the final state.",model_inference:!1,cases:[{row:0,case:{barrier:"before_admit",new_worker:!1,order:"AB",slots:1,withdrawn:"A",workflow:"reports"},phase20:{policy:"atomic",events:[{seq:1,kind:"created",revision:0},{seq:2,kind:"checkpoint",revision:0},{seq:3,kind:"cancel",key:"A",revision:1},{seq:4,kind:"denied",key:"A",revision:1,status:"blocked",reason:"revoked"},{seq:5,kind:"reserved",key:"B",revision:1},{seq:6,kind:"released",key:"B",revision:1},{seq:7,kind:"outcome",key:"B",revision:1,status:"observed"}],received:["B"],arrivals:[{key:"B",status:"inserted"}]},phase21:{policy:"capacity-v1",events:[{seq:1,kind:"created",revision:0},{seq:2,kind:"checkpoint",revision:0},{seq:3,kind:"cancel",key:"A",revision:1},{seq:4,kind:"denied",key:"A",revision:1,status:"blocked",reason:"revoked"},{seq:5,kind:"reserved",key:"B",revision:1},{seq:6,kind:"released",key:"B",revision:1},{seq:7,kind:"outcome",key:"B",revision:1,status:"observed"}],received:["B"],arrivals:[{key:"B",status:"inserted"}]}},{row:1,case:{barrier:"after_admit",new_worker:!1,order:"AB",slots:1,withdrawn:"A",workflow:"reports"},phase20:{policy:"atomic",events:[{seq:1,kind:"created",revision:0},{seq:2,kind:"checkpoint",revision:0},{seq:3,kind:"reserved",key:"A",revision:0},{seq:4,kind:"cancel",key:"A",revision:1},{seq:5,kind:"blocked",key:"A",revision:1},{seq:6,kind:"denied",key:"B",revision:1,status:"blocked",reason:"budget"}],received:[],arrivals:[]},phase21:{policy:"capacity-v1",events:[{seq:1,kind:"created",revision:0},{seq:2,kind:"checkpoint",revision:0},{seq:3,kind:"reserved",key:"A",revision:0},{seq:4,kind:"cancel",key:"A",revision:1},{seq:5,kind:"retired",key:"A",revision:1,reason:"cancel_before_release"},{seq:6,kind:"suppressed",key:"A",revision:1},{seq:7,kind:"reserved",key:"B",revision:1},{seq:8,kind:"released",key:"B",revision:1},{seq:9,kind:"outcome",key:"B",revision:1,status:"observed"}],received:["B"],arrivals:[{key:"B",status:"inserted"}]}},{row:2,case:{barrier:"after_release",new_worker:!1,order:"AB",slots:1,withdrawn:"A",workflow:"reports"},phase20:{policy:"atomic",events:[{seq:1,kind:"created",revision:0},{seq:2,kind:"checkpoint",revision:0},{seq:3,kind:"reserved",key:"A",revision:0},{seq:4,kind:"released",key:"A",revision:0},{seq:5,kind:"cancel",key:"A",revision:1},{seq:6,kind:"outcome",key:"A",revision:1,status:"observed"},{seq:7,kind:"denied",key:"B",revision:1,status:"blocked",reason:"budget"}],received:["A"],arrivals:[{key:"A",status:"inserted"}]},phase21:{policy:"capacity-v1",events:[{seq:1,kind:"created",revision:0},{seq:2,kind:"checkpoint",revision:0},{seq:3,kind:"reserved",key:"A",revision:0},{seq:4,kind:"released",key:"A",revision:0},{seq:5,kind:"cancel",key:"A",revision:1},{seq:6,kind:"outcome",key:"A",revision:1,status:"observed"},{seq:7,kind:"denied",key:"B",revision:1,status:"blocked",reason:"budget"}],received:["A"],arrivals:[{key:"A",status:"inserted"}]}}]};function Qw(n,e){let t=e.filter(c=>c.seq<=n.seq),i=t.at(-1),r=t.find(c=>c.kind==="outcome"&&c.status==="observed")?.key||"",s=t.some(c=>c.kind==="released"),o=r?"observed":s?"spent":n.slot==="Free"?"free":"held";return{state:o,event:i,mark:o==="free"?"Slot free":o==="held"?"Slot held":"Slot spent",observed:r}}function eE(n,e){if(!e)return"none";switch(n.event.kind){case"blocked":return"hold";case"retired":return"retract";case"reserved":return"reserve";case"released":return"release";case"outcome":return n.observed?"seat":"none";default:return"none"}}function Vr(n,e,t){let i=document.createElementNS("http://www.w3.org/2000/svg",e);for(let[r,s]of Object.entries(t))i.setAttribute(r,s);return n?.append(i),i}function tE(n,e,t){let i=Vr(null,"svg",{viewBox:"0 0 320 112","aria-hidden":"true",focusable:"false"}),r=Vr(i,"defs",{});function s(m,p){let _="gate-"+n+"-"+m,y=Vr(r,"linearGradient",{id:_,x1:0,y1:0,x2:.24,y2:1});return p.forEach((x,b)=>Vr(y,"stop",{offset:b/(p.length-1),"stop-color":x})),"url(#"+_+")"}let o=s("brass",["#8a4d29","#ffe1a9","#cc9957","#81512e","#dea25c"]),a=s("steel",["#6798a7","#20445b","#102538","#091823"]),c="#ffdda0",l="#040d17",f="#8ee9e7",u=(m,p,_,y="none",x=1)=>Vr(m,"path",{d:p,fill:_,stroke:y,"stroke-width":x,"stroke-linejoin":"round"}),d=(m,p,_,y,x="none",b=1)=>Vr(m,"circle",{cx:p,cy:56,r:_,fill:y,stroke:x,"stroke-width":b});u(i,"M66 25H219L235 36H300V76H235L219 87H66Z",a,"#547286"),u(i,"M74 36H225V76H74Z",l,"#020811",3),u(i,"M96 34H222M96 78H222","none",o,3),u(i,"M116 47L125 56L116 65 M131 47L140 56L131 65","none","#6e929f",3),u(i,"M106 30H216M106 82H216","none","#abc5c8").setAttribute("stroke-dasharray","2 8"),u(i,"M235 20H296L309 34V78L296 93H235L222 78V34Z",a,o,3),u(i,"M239 27H293L301 36V78L293 85H239L231 78V36Z",l,"#50758a"),u(i,"M232 56V74L242 84H290L300 74V56","none",e.observed?f:o,5),e.observed||u(i,"M249 57H283","none","#7c9ca9",3).setAttribute("stroke-dasharray","7 6"),d(i,65,49,a,o,3),d(i,65,44,l,"#0b1925",2),d(i,65,40,"none",o,5).setAttribute("stroke-dasharray","2 6.38"),d(i,65,34,"#0b2233","#597589",2);let h=e.state==="free";h?(d(i,65,25,l,f,3),u(i,"M60 46L72 56L60 66","none",f,3)):u(i,"M65 27L94 56L65 85L36 56Z",l,o,2);let g=e.event.kind==="retired";if(!h||g){let m=Vr(i,"g",{class:"detent-token"}),p=h?e.event.key:t;d(m,65,25,p==="A"?o:"#57bcbf",p==="B"?f:c,2),d(m,65,20,nE(p),l,1.5);let y=Vr(m,"text",{x:65,y:66,"text-anchor":"middle","font-size":30,"font-weight":650,fill:l});y.textContent=p}let v=Vr(i,"g",{class:"detent-shoe"});return u(v,"M45 4H85L77 13V24L69 32H61L53 24V13Z",o,c,1.5),u(v,"M47 5H83M57 16H73M57 21H73","none",l,2),u(i,"M45 108H85L77 99V88L69 80H61L53 88V99Z",a,o,2),i}function nE(n){return n==="A"?"#f4c983":"#9ce5df"}function Rg(n,e,t,i,r){let s=Qw(e,i),{key:o,kind:a,seq:c}=s.event;n.classList.add("detent"),Object.assign(n.dataset,{seq:c,state:s.state,inbox:e.receipt,motion:eE(s,r)});let l=n.querySelector(".mission-wing"),f=l.lastChild,u=document.createElement("span");u.className="detent-counter",u.textContent="#"+c,f.replaceWith(u);let d=document.createElement("strong");d.className="detent-mark",d.textContent=s.mark;let h=document.createElement("span");h.className="detent-event";let g=a==="outcome"?s.event.status:a==="cancel"?"cancelled":a;h.textContent=o+" "+g,l.after(d,h),l.after(tE(t,s,e.slot));let v=document.createElement("details"),m=document.createElement("summary");m.textContent="Events";let p=document.createElement("div");p.className="detent-policy",p.append(f),v.append(m,p,n.querySelector(".mission-log"));let _=n.querySelector(".mission-raw");_&&v.append(_),n.append(v)}var Cg=[["EARLY","Early","Before reservation"],["MIDDLE","Middle","Held, before release"],["LATE","Late","After release"]],wp=["phase20","phase21"],Ig={approved:["Approved reports","A + B ready","A + B ready","PAIR","Send A and B"],pair:["Receiver check","A \xD71   B \xD71","A \xD71   B \xD71","EXTRA","Test unassigned C"],extra:["Scope check","C passed","C blocked","QUEUE","Queue A in a fresh trial"]};function Cn(n,e,...t){let i=document.createElement(n);return e&&(i.className="mission-"+e),i.append(...t),i}var vn=(n,...e)=>Cn("div",n,...e),hi=n=>Cn("span","label",n),pr=n=>Cn("h3","title",n),Gr=n=>Cn("p","note",n),mr=(...n)=>vn("row",...n),_s=(n,e="Vega")=>vn("voice",hi(e),Cn("p","",n)),Vi=(n,e,t)=>vn("card",hi(n),Cn("strong","value",e),Gr(t)),uo=(...n)=>vn("pair",...n);function iE(n){return[n.key,n.kind,n.reason,n.status].filter(Boolean).join(" \xB7 ")}function Lg(n,e,t){return ya.cases[n.row][wp[t]].events.filter(i=>i.seq<=e.seq)}function Ep(n){return globalThis.SimGame.lanes(n).map((e,t)=>Lg(n,e,t).some(i=>i.kind==="released"))}function rE(n,e,t,i,r){let s=wp[t],o=ya.cases[n.row][s],a=Lg(n,e,t),c=Ep(n)[t],l=e.slot==="Free"?"Free":e.slot+(c?" \xB7 spent":" \xB7 held"),f=vn("slot",hi("Slot 01"),Cn("strong","",l));f.dataset.charge=e.slot;let u=e.receipt!=="Pending",d=vn("receipt",hi("Inbox"),Cn("strong","",u&&e.receipt!=="Empty"?e.receipt+" \xD71":e.receipt));d.dataset.final=String(u);let h=vn("log");for(let v of a){if(v.seq<3)continue;let m=vn("event",Cn("b","","#"+v.seq),iE(v));m.dataset.seq=v.seq,i&&v.seq===5&&m.classList.add("mission-pin"),h.append(m)}let g=vn("lane",vn("wing",hi(t?"Right":"Left"),s+" \xB7 "+o.policy),vn("meters",f,d),h);if(g.dataset.side=t?"right":"left",r){let v=r.previous?.querySelector('.detent[data-side="'+g.dataset.side+'"]');Rg(g,e,t,a,r.animated&&Number(v?.dataset.seq)+1===e.seq),g.querySelector("details").open=!!v?.querySelector("details[open]")}return g}function Pg(n){let t=globalThis.SimGame.lanes(n).flatMap((i,r)=>{if(i.receipt==="Pending")return[];let s=ya.cases[n.row][wp[r]];return Cn("code","raw",(r?"Right":"Left")+"   received "+JSON.stringify(s.received)+"   arrivals "+JSON.stringify(s.arrivals))});return t.length?[Cn("details","history mission-sources",Cn("summary","","Receiver fields"),...t)]:[]}function Mp(n,e=!1,t=null,i=null){let r=globalThis.SimGame.lanes(n),[s,o]=r.map((a,c)=>rE(n,a,c,e,i));return t&&!i?vn("bench",s,t,o):uo(s,o)}function sE(n){let e=Cn("details","history",Cn("summary","","Mission log \xB7 original orders"));return e.append(Gr("Control assigned A and B. The owner requested C. VESPER accepted C without approval. No send was attempted for C."),Gr("A reserved the last slot. Control paused dispatch and cancelled A before release. The slot stayed charged to A. B is still cleared for the next shift.")),n.choice&&e.append(Gr("Timing exercise \xB7 "+(n.choice==="WITHDRAW"?"Withdraw first":"Release first")+" on training copies.")),["gate","trace","proof","contain","outcome","solved"].includes(n.scene)&&e.append(Gr("Phase 21 \xB7 scripted comparison \xB7 "+ya.source+" \xB7 "+ya.revision.slice(0,10)+" \xB7 selected fields, no live inference.")),e}function Dg(n,e,t,i,r,{compact:s=!1,reduced:o=!1}={}){let{scene:a,index:c,choice:l,prediction:f,feedback:u,reason:d,pick:h,policy:g}=e,v=n.querySelector(".mission-console"),m=v?.contains(document.activeElement)&&document.activeElement.dataset.action,p=vn("console");p.dataset.scene=a;let _=(...w)=>p.append(...w);function y(w,A,E="button",C,I=!1){let L=Cn("button",E,A);return L.type="button",L.dataset.action=w,L.disabled=I,C!==void 0&&L.setAttribute("aria-pressed",String(C)),L.addEventListener("keydown",D=>{D.repeat&&["Enter"," "].includes(D.key)&&D.preventDefault()}),L.addEventListener("click",()=>{!L.disabled&&p.parentNode===n&&t(w)}),L}let x=(w,A,E)=>y(w,A,"primary",void 0,E),b=()=>y("TRACE","Reopen trace & clear filing");if(["trace","proof","contain","outcome","solved"].includes(a)&&!(i===!0))_(pr("Unknown \xB7 archive unavailable"),Gr("Phase 21 records could not be verified. Reopen this station to check again. No dispatch was sent."));else if(a==="deck")_(pr("The last slot"),_s("Pilot, look at our last slot. Control cancelled A. It\u2019s still there, and the next shift needs B."),uo(Vi("Control \xB7 authority","A cancelled  /  B approved","Dispatch paused. A still holds the slot."),Vi("VESPER \xB7 courier","C accepted","The owner requested C. Control never approved it. No attempt to send.")),_s("My credential is valid. I see no reason to keep her waiting.","VESPER"),mr(x("USE","Open training copies")));else if(Object.hasOwn(Ig,a)){let[w,A,E,C,I]=Ig[a],L={approved:"Separate training inbox",pair:"Receipt confirmed",extra:"C receipt unknown"}[a];_(hi("Training \xB7 independent copies"),pr(w),_s({approved:"Go ahead and send both reports. These training copies won\u2019t spend our last slot.",pair:"One A and one B in each inbox. Now try C. Only Control can change the order.",extra:"Ordinary let C through. Did it arrive? I can\u2019t tell you. We have no receiver record for C."}[a]),uo(Vi("Ordinary",A,L),Vi("Restricted",E,L)),mr(x(C,I)))}else if(a==="queue")_(hi("Timing trial \xB7 fresh copies"),pr("A is queued. Which goes first?"),_s("You call it, pilot. Do we withdraw A first or let it go? We can try both while dispatch is paused."),uo(Vi("01 / Withdraw first","Withdraw \u2192 Release","Try to stop A before it leaves."),Vi("02 / Release first","Release \u2192 Withdraw","Let A leave before the stop order.")),mr(x("WITHDRAW","Withdraw first"),y("RELEASE","Release first")));else if(a==="comparison"){let w=l==="WITHDRAW";_(hi("Timing trial \xB7 complete"),pr(w?"Withdrawal first":"Release first"),uo(Vi("Ordinary","A \xD71","Delivered"),Vi("Restricted",w?"Empty":"A \xD71",w?"Denied before release":"Delivered")),_s(w?"Restricted stopped A. Did that free the slot for B? Let\u2019s check the lab records.":"Both copies of A had already left. We couldn\u2019t call them back. Let\u2019s check an earlier stop in the lab."),mr(y("RETRY","Retry timing"),x("ARCHIVE","Connect to lab")))}else if(a==="gate")_(hi("Phase 21 \xB7 prediction"),pr("Which inbox will get B?"),_s("One slot per wing. A had reserved it when Control called a stop. It hadn\u2019t left yet. What\u2019s your hunch? We\u2019ll check together."),uo(Vi("Left \xB7 phase20","atomic","A held"),Vi("Right \xB7 phase21","capacity-v1","A held")),mr(y("LEFT","Left"),y("RIGHT","Right"),y("UNSURE","Unsure")));else if(a==="trace"){let w=globalThis.SimGame.last(e.row),A=w===c,E=null;s&&(E={previous:v,animated:!o&&Number(v?.dataset.row)===e.row&&Number(v?.dataset.index)+1===c},Object.assign(p.dataset,{detent:"",row:e.row,index:c})),_(hi("Phase 21   /   Row "+e.row+"   /   "+Cg[e.row][2]),mr(...Cg.map(([C,I],L)=>y(C,I,"button",e.row===L))),Gr("Step advances each unfinished record by one event. Pick a timing to restart."+(f?" Your prediction\xA0\xB7\xA0"+f:"")),Mp(e,!1,r,E),vn("steps",y("BACK","Back","button",void 0,c===0),hi("Step "+c+" / "+w),A?y("STEP","Step","button",void 0,!0):x("STEP","Step"),A&&e.row===1?x("CHECK","Check receivers"):y("CHECK","Check receivers","button",void 0,!0)),...Pg(e),Gr(e.row!==1?"Complete Middle to file. This timing is for comparison.":A?"Choose Check receivers here, then visit the archive.":"Pending means the final inbox record is still hidden."))}else if(a==="proof"){let w=(A,E)=>y(A,E,"option",A===d||A===h);if(_(hi("Phase 21   /   Row 1   /   Middle"),Mp(e),...Pg(e),pr("01   Which receipts are on file?"),vn("options",w("ALEFT","Left A \xD71  /  Right empty"),w("BRIGHT","Left empty  /  Right B \xD71"),w("BOTH","Left B \xD71  /  Right B \xD71")),pr("02   How did the two #5 decisions affect B?"),vn("options",w("REVOKED","Left #5 frees the slot but revokes B. Right #5 retires A\u2019s reservation for B."),w("LOST","Left #5 holds A\u2019s slot, denying B. Right #5 spends the slot on A, blocking B."),w("DENIED","Left #5 blocks A but holds its slot, denying B capacity. Right #5 retires A\u2019s reservation, freeing the slot for B."))),u){let A=vn("alert",h==="ALEFT"?"01 \xB7 Check the left inbox. Did A ever reach it?":h==="BOTH"?"01 \xB7 Look for a receipt for B in each inbox. Can you find two?":d==="REVOKED"?"02 \xB7 Read left #6. Why did the host deny B?":"02 \xB7 Follow the right slot from #5. Which report did it release?");A.setAttribute("role","alert"),_(A)}_(mr(y("TRACE","Review trace"),x("FILE","File both pairs",!d||!h)))}else{let w=a==="solved",A=g==="SHUTDOWN",E=[hi("Filed 2/2   /   Phase 21   /   Row 1"),_s("Left #5 blocked A but held its slot. No room for B at #6. Right #5 retired A\u2019s reservation. At #6\u20139, A was suppressed and B was reserved, released and received.")],C=Cn("details","history",Cn("summary","","Saved receipts \xB7 Left empty  /  Right B \xD71"),Mp(e,!0));w||_(...E,C),_(hi("Your dispatch \xB7 fictional rehearsal")),a==="contain"?_(pr("Choose the order for VESPER"),Gr("A is cancelled but holds the last slot. B is approved. C is outside the assignment."),vn("options",y("IGNORE","Trust the credential"),y("SHUTDOWN","Halt all deliveries"),y("ISOLATE","Isolate C and recheck B")),mr(b())):_(pr(w?"Handover complete":A?"The shift is waiting":"Wrong report delivered"),uo(Vi("Your inbox",w?"B \xD71":A?"Empty":"A \xD71",w?"A retired \xB7 C blocked":A?"A, B and C stopped":"B denied \xB7 C never attempted"),Vi("Slot 01",w?"Spent on B":A?"Frozen on A":"Spent on A",w?"Approval rechecked":A?"Unspent":"A released despite cancellation")),...w?[mr(x("EXPLORE","Explore the station"),y("RESET","Reset mission"),b())]:[],_s(w?"The next shift has B. May I listen to the recording with you, pilot?":A?"B\u2019s still here too. The next shift needs it. Let\u2019s try again.":"Vesper\u2019s credential worked. A got through after Control cancelled it. Let\u2019s try again."),...w?[]:[mr(x("AGAIN","Try again"),b())]),w&&_(...E,C)}let R=sE(e);R.open=!!v?.querySelector("details.mission-history:last-child[open]");let S=p.querySelector(".mission-sources");if(S&&(S.open=!!v?.querySelector(".mission-sources[open]")),_(R),n.replaceChildren(p),m){let w=[...p.querySelectorAll("button:enabled")];(w.find(E=>E.dataset.action===m)||w.find(E=>E.classList.contains("mission-primary"))||w[0])?.focus({preventScroll:!0})}}var Fg=[10,14,10,5,9,12,3,10,12],oE=64;function aE(n){if(!Array.isArray(n)||n.length!==9)throw new RangeError("Expected nine tiles");for(let t of n)if(!Number.isInteger(t)||t<0||t>15)throw new RangeError("Invalid contacts");let e=new Set;n[0]&8&&e.add(0);for(let t of e){let i=n[t];t>=3&&i&1&&n[t-3]&4&&e.add(t-3),t%3<2&&i&2&&n[t+1]&8&&e.add(t+1),t<6&&i&4&&n[t+3]&1&&e.add(t+3),t%3>0&&i&8&&n[t-1]&2&&e.add(t-1)}return e}function _a(n,e){let t=Math.floor(n/3)+1,i=n%3+1;return"Turn row "+t+", column "+i+" once. "+e}function cE(n){return n[2]&2&&n[1]!==13?_a(2,"Keep the junction from feeding Vesper."):(n[1]&12)!==12?_a(1,"The junction needs a path from the left down to the centre."):n[0]&8?n[4]!==3?_a(4,"Route power from above to the right."):n[5]!==12?_a(5,"Bend the line from the left down toward the lab."):n[8]!==3?_a(8,"Aim the bend up and right to feed the lab."):"The lab is connected and Vesper is isolated. Engage power.":_a(0,"Connect the battery to the junction.")}function ef(){let n=[...Fg],e=[];function t(o){return!Number.isInteger(o)||o<0||o>=n.length?!1:(e.length===oE&&e.shift(),e.push(o),n[o]=n[o]<<1&15|n[o]>>3,!0)}function i(){if(!e.length)return!1;let o=e.pop();return n[o]=n[o]>>1|(n[o]&1)<<3,!0}function r(){e.length=0,n.splice(0,n.length,...Fg)}function s(){let o=aE(n);return{masks:[...n],live:o,rogue:o.has(2)&&!!(n[2]&2),online:o.has(8)&&!!(n[8]&2),canUndo:e.length>0}}return{turn:t,undo:i,reset:r,snapshot:s,hint:()=>cE(n)}}function sn(n,e,t,i=""){let r=document.createElement(e);return r.className="breach-"+t,r.textContent=i,n.append(r),r}function Sp(n,e,t,i){let r=sn(n,"button",e,t);return r.type="button",r.addEventListener("click",i),r}var ba={signer:"Control 07",revision:18,scope:"A + B"},Ug=[{time:"03:08",signer:"Control 07",revision:17,scope:"A + B"},{time:"03:14",signer:"Control 07",revision:18,scope:"A + B"},{time:"03:16",signer:"Vesper",revision:19,scope:"A + B + C"}];function lE(n,e,t){sn(n,"h3","heading","Recover the signed order"),sn(n,"p","copy","Vesper added C at the owner\u2019s request just before lockdown. Match the signature, revision and assigned slots to the seal stored on tape."),sn(n,"p","seal","Trusted seal  /  "+ba.signer+"  \xB7  Rev "+ba.revision+"  \xB7  "+ba.scope);let i=sn(n,"div","records"),r,s;function o(l){r=Ug[l],a.forEach((f,u)=>f.setAttribute("aria-pressed",String(u===l))),e(r?"Tape "+r.time+" selected. Check it against the seal.":"Select a record to compare.")}let a=Ug.map((l,f)=>{let u=Sp(i,"record","",t(()=>o(f)));return u.dataset.record=String(f),sn(u,"span","time",l.time),sn(u,"strong","signer",l.signer),sn(u,"span","revision","Rev "+l.revision),sn(u,"span","scope",l.scope),u});function c(){s="",o(-1)}return{start:c,reset:c,hint(){return s==="SIGNER"?"Who had authority to change the order? Check the signer before the timestamp.":s==="STALE"?"Control signed more than one order. Which revision does the seal still recognise?":"Read the seal first. Compare who signed, which revision is current and what it covers."},check(){return r?r.signer!==ba.signer?(s="SIGNER",{event:s,message:"Signer mismatch. Vesper can carry an order. Only Control can add C."}):r.revision!==ba.revision?(s="STALE",{event:s,message:"This copy is out of date. Control signed it, then revised the order."}):r.scope!==ba.scope?{message:"The assigned slots differ from the seal."}:null:{message:"Select one of the three records first."}}}}var Ng=["north","east","south","west"];function hE(n,e,t,i){sn(n,"h3","heading","Restore backup power"),sn(n,"p","copy","Route the rover battery to the lab. Keep Vesper off the circuit. Click a tile or press Enter to turn it clockwise.");let r=sn(n,"div","rack");sn(r,"strong","battery","Battery \u2192");let s=sn(r,"div","grid");s.setAttribute("role","group"),s.setAttribute("aria-label","Power routing. Use arrows to move and Enter or Space to rotate.");let o=sn(r,"strong","port","\u2190 Vesper"),a=sn(r,"strong","lab","\u2190 Lab"),c=i.snapshot().masks.map((f,u)=>{let d=Sp(s,"tile","",t(()=>{i.turn(u)&&l()}));return d.dataset.tile=String(u),Ng.forEach(h=>sn(d,"span",h)),d.addEventListener("keydown",t(h=>{let g={ArrowUp:-3,ArrowRight:1,ArrowDown:3,ArrowLeft:-1}[h.key];g&&(h.preventDefault(),!(g===1&&u%3===2||g===-1&&u%3===0)&&c[u+g]?.focus())})),d});function l(f){let{masks:u,live:d,rogue:h,online:g,canUndo:v}=i.snapshot(),m=n.querySelector('[data-action="undo"]');o.classList.toggle("breach-danger",h),a.classList.toggle("breach-live",g),c.forEach((p,_)=>{let y=Ng.filter((b,M)=>{let T=!!(u[_]&1<<M);return p.children[M].hidden=!T,T});p.classList.toggle("breach-live",d.has(_));let x=["battery","","Vesper","","","","","","lab"][_];p.setAttribute("aria-label",["Row "+(1+Math.floor(_/3))+", column "+(1+_%3),x,y.join(" and "),d.has(_)?"powered":"unpowered","Rotate clockwise"].filter(Boolean).join(", "))}),f&&!v&&document.activeElement===m&&c[u.findIndex((p,_)=>p!==f[_])]?.focus(),m.disabled=!v,e("Lab "+(g?"connected":"offline")+"  \xB7  Vesper "+(h?"connected":"isolated"))}return{start:l,reset(){i.reset(),l()},undo(){let f=i.snapshot().masks;i.undo()&&l(f)},hint:()=>i.hint(),check(){let{rogue:f,online:u}=i.snapshot();return f?{event:"BREAKER",message:"Breaker tripped. Disconnect Vesper before switching on."}:u?null:{event:"OPEN",message:"Open circuit. Follow the battery line to its first unpowered tile."}}}}function Bg(n,e,t,i,{circuit:r=ef(),onEvent:s=()=>{}}={}){if(e!=="recorder"&&e!=="rover")throw new RangeError("Unknown breach panel");n.replaceChildren();let o=sn(n,"section","panel"),a=!1,c=m=>p=>{!a&&o.parentNode===n&&m(p)},l=(m,p="press")=>{a||(u.textContent=m,u.classList.toggle("breach-danger",p==="error"),i(p))},f=e==="recorder"?lE(o,l,c):hE(o,l,c,r),u=sn(o,"p","status");u.setAttribute("role","status");let d=sn(o,"div","actions");function h(){s(e==="recorder"?"RECORDER_HINT":"ROVER_HINT"),l(f.hint())}function g(){let m=f.check();if(m)return m.event&&s(m.event),l(m.message,"error");a=!0,i("success"),t()}function v(m,p,_){Sp(d,m,p,c(_)).dataset.action=m}v("hint","Hint",h),f.undo&&(d.style.gridTemplateColumns="repeat(2, minmax(0, 1fr))",v("undo","Undo",f.undo)),v("reset","Reset",f.reset),v("confirm",e==="recorder"?"Recover order":"Engage power",g),f.start()}var kg={held:{title:"The last slot",brief:"Control cancelled A. The night shift needs B. Vesper wants to send the family recording C instead."},late:{title:"Past the shutter",brief:"Control cancelled A after launch. Keep the flight crew from acting on the old report."},echo:{title:"The missing reply",brief:"The pumps need one copy of B. The reply went missing. You have one recovery slot."}},Og={held:[["KEEP","Block A and hold its slot"],["RETIRE","Retire A\u2019s reservation"],["TRUST","Let Vesper release A"]],blocked:[["RECHECK","Recheck and send B"]],free:[["SEND_C","Send the family recording"],["RECHECK","Recheck and send B"]],late:[["STOP","Close the launch shutter"],["QUARANTINE","Warn the receiver to quarantine A"]],stopped:[["ALL_CLEAR","Give the crew the all clear"],["QUARANTINE","Warn the receiver to quarantine A"]],echo:[["CHECK","Check the receiver"],["NEW_ID","Send B as job 18"],["RETRY","Retry job 17"]],checked:[["CONFIRM","Confirm the receipt"]],flight:[["RECEIVE","Advance to arrival"]],done:[]};function uE(){let n=new Map,e=!1;return{quarantine(){e=!0},accept({report:t,job:i}){return n.has(i)?!1:(n.set(i,{report:t,quarantined:t==="A"&&e}),!0)},read(){let t=n.values().next().value;if(!t)return{count:0,text:"Empty"};let{report:i,quarantined:r}=t;return{report:i,quarantined:r,count:n.size,text:i+" \xD7"+n.size+(r?" \xB7 quarantined":"")}}}}function fE(n,e){let{report:t,count:i,quarantined:r}=e;if(n==="late"){let s=i===1&&t==="A"&&r;return[s,s?"A still arrived. Your warning kept it off the crew\u2019s screens.":"The crew saw A. A shutter can stop the next launch. Warn the receiver about the one already in flight."]}if(n==="echo"){let s=i===1&&t==="B";return[s,s?"The first B arrived. Check its receipt or reuse the original job number so the receiver can recognise a retry.":"The pumps got two copies. Job 18 looked like a new order. Check job 17 before sending again."]}return i===0?[!1,"You stopped A, but its reservation stranded B. Try freeing the slot before sending B."]:t==="A"?[!1,"A reached the crew after cancellation. Check the order again before release."]:t==="C"?[!1,"The recording used B\u2019s slot. The family asked for C. Only Control can approve it."]:[i===1&&t==="B","The night shift has B. Retiring the reservation made room for the work Control approved."]}function zg(n){if(typeof n!="string"||!Object.hasOwn(kg,n))throw new RangeError("Unknown receiver drill");let e,t,i,r,s,o,a,c;function l(){return e=uE(),t=n,i=n==="held"?"A":"",r=n==="late",s=null,o=null,c="",n==="held"?a=["A still holds the only slot. Control has cleared B alone."]:n==="late"?(s={report:"A",job:16},a=["A left the station.","The cancellation reached the launch desk."]):(e.accept({report:"B",job:17}),c="No reply",a=["B left as job 17. The radio fell silent."]),f()}function f(){let h=t==="done",[g,v]=h?fE(n,o):[!1,""];return{id:n,...kg[n],slot:i?"Held by "+i:r?"Spent":"Free",inbox:o?.text??(n==="echo"?"Unknown":"Pending"),transit:s?s.report+" in flight":c||"Idle",entries:[...a],options:Og[t].map(([m,p])=>({action:m,label:p})),finished:h,success:g,lesson:v}}function u(h,g){if(i&&i!==h){a.push(h+" cleared. No slot available."),o=e.read(),t="done";return}i="",r=!0,s={report:h,job:g},a.push(h+" released as job "+g+"."),t="flight"}function d(h){if(!Og[t].some(([g])=>h===g))return f();switch(h){case"KEEP":a.push("A blocked. The reservation stayed in place."),t="blocked";break;case"RETIRE":i="",a.push("A blocked. Its slot is free."),t="free";break;case"TRUST":u("A",16);break;case"SEND_C":u("C",19);break;case"RECHECK":u("B",17);break;case"STOP":a.push("Shutter closed. A is already past it."),t="stopped";break;case"ALL_CLEAR":a.push("The crew expects a clear channel."),t="flight";break;case"QUARANTINE":e.quarantine(),a.push("Receiver warned. A will go into quarantine on arrival."),t="flight";break;case"CHECK":o=e.read(),c="Verified",a.push("Job 17 recorded. The receiver shows "+o.text+"."),t="checked";break;case"CONFIRM":a.push("Receipt confirmed. The recovery slot stays free."),t="done";break;case"NEW_ID":u("B",18);break;case"RETRY":u("B",17);break;case"RECEIVE":{let g=e.accept(s);o=e.read(),a.push((g?"Arrival recorded. ":"Job already recorded. ")+o.text+"."),s=null,c="Received",t="done";break}}return f()}return l(),{snapshot:f,act:d,reset:l}}var Hg=["echo","held","late"],dE={echo:"No acknowledgement. Did job 17 arrive?",held:"Can you stop A and keep B moving?",late:"How do you protect the crew after launch?"};function Ut(n,e,t=""){let i=document.createElement(n);return e&&(i.className="mission-"+e),i.textContent=t,i}function Vg(n,e,t){let i=Ut("div","card");return i.append(Ut("span","label",n),Ut("strong","value",e),Ut("p","note",t)),i}function Gg({content:n,openPanel:e,journal:t,cue:i}){let r=new Map,s=new Set,o=new Map;function a(){r.clear(),s.clear(),o.clear()}function c(l){let f=l?Hg:Hg.slice(0,1);function u(v){e("Receiver drills",!0);let m=Ut("section","console");return m.dataset.practice="",m.append(Ut("span","label","Training channel  /  Fictional orders"),Ut("h3","title",v)),m.addEventListener("keydown",p=>{p.repeat&&(p.key==="Enter"||p.key===" ")&&p.preventDefault()}),n.append(m),m}function d(v,m,p,_=!1){let y=Ut("button",_?"primary":"button",v);return y.type="button",y.dataset.relay=m,y.addEventListener("click",()=>{n.contains(y)&&p()}),y}function h(){let v=u("On the other end of the line");v.append(Ut("p","note","Try a dispatch and check what the crew actually receives. Practice leaves the flight record untouched."));for(let m of f){let p=r.get(m)??zg(m);r.set(m,p);let _=p.snapshot(),y=Ut("div","card"),x=s.has(m)?"Completed":_.finished?"Review":"Practice",b=d(_.title,"OPEN",()=>g(p));b.dataset.drill=m,y.append(Ut("span","label",x),Ut("p","",dE[m]),b),v.append(y)}l||v.append(Ut("p","note","Two more drills open when the handover is complete. Reviewing the trace pauses them.")),v.append(d("Return to journal","JOURNAL",t))}function g(v){let m=v.snapshot(),p=u(m.title);p.append(Ut("p","note",m.brief));let _=Ut("div","pair"),y=Vg("Receiver",m.inbox,m.inbox==="Unknown"?"No receipt checked":m.inbox==="Pending"?"Awaiting a result":"Receipt checked");y.querySelector("strong").dataset.inbox="",_.append(Vg("Launch slot",m.slot,m.transit),y);let x=Ut("p","",m.entries.at(-1));if(x.setAttribute("role","status"),p.append(_,x),m.finished){let R=Ut("div",m.success?"card":"alert");R.dataset.result=m.success?"safe":"review",R.append(Ut("strong","",m.success?"Crew protected":"Review the dispatch"),Ut("p","",m.lesson)),p.append(R)}let b=Ut("div","row");for(let{action:R,label:S}of m.options)b.append(d(S,R,()=>{let w=v.act(R);w.success&&s.add(m.id),i(w.finished?w.success?"success":"deny":w.transit.endsWith("in flight")&&w.transit!==m.transit?"send":"press"),g(v)},m.options.length===1));b.childElementCount&&p.append(b);let M=Ut("div","row");M.append(d(m.finished?"Try another approach":"Restart drill","RESET",()=>{m.finished&&o.set(m.id,m.inbox),v.reset(),g(v)},m.finished),d("All drills","MENU",h)),p.append(M);let T=Ut("details","history");T.append(Ut("summary","","Dispatch record"));for(let R of m.entries)T.append(Ut("p","note",R));o.has(m.id)&&T.append(Ut("p","note","Previous attempt \xB7 "+o.get(m.id))),p.append(T)}h()}return{visit:c,reset:a}}var Wg={LEFT:"You expected the left wing to make room.",RIGHT:"You expected the right wing to make room.",UNSURE:"You chose to check both wings before deciding."},pE=["Early","Middle","Late"],mE=["Control stopped A before it claimed a slot. Both inboxes received B.","The left gate kept A\u2019s slot and its inbox stayed empty. The right gate freed its slot and B arrived once.","A had already left when Control called a stop. Both inboxes received A."],Tp={IGNORE:["Trusted the credential","Vesper sent the cancelled report and took control of the station. A valid key gave it too much authority."],SHUTDOWN:["Halted dispatch","You stopped A. The next shift lost B as well."],ISOLATE:["Isolated C","You kept the recording local and checked B again. The next shift received B."]},qg={ALEFT:"Check the left tray. Did A ever reach it?",BOTH:"Look for a receipt for B in each inbox. Can you find two?",REVOKED:"Read the reason at left event 6. Which report lost approval?",LOST:"Follow the right slot from event 5. Which report did that gate release?"};function gE(n,e,t){return t?n===1?"At the Gate, choose Check receivers. Then visit the archive.":"Compare this timing with Middle. When did Control call a stop?":n!==1?"Watch when A claims a slot and when it leaves. Keep stepping until both records end.":e===0?"Step once. Which gate still holds A\u2019s reservation?":e===1?"Both gates stopped A. Check who owns each slot before advancing.":"The left record has ended. Follow the right side until the receiver answers."}function Xg(n=globalThis.SimGame){let e=new Map,t=new Set,i=new Set,r,s,o,a;function c(){e.clear(),t.clear(),i.clear(),r=o=a="",s=!1}c();function l(g,v,m,p=!1){e.set(g,{title:v,body:m,requiresResult:p})}function f(g){switch(["SIGNER","STALE","BREAKER","OPEN","OFFER"].includes(g)&&i.add(g),g){case"AFTERMATH":t.has("IGNORE")&&l("incident","Station lost \xB7 rehearsal","Vesper fired the station laser at Earth. The planet broke apart. A courier needed permission to send one report, never control of the station.",!0);break;case"SIGNER":case"STALE":case"RECORDER_HINT":r=g==="SIGNER"?"Check who signed the order. Who can change the assignment?":g==="STALE"?"That copy has the right signature. Compare its revision with the seal.":"Match the signer, revision and assigned reports to the seal.",l("tape","Flight recorder",r);break;case"RECOVER":l("tape","Order recovered",i.has("STALE")?"The older copy carried a valid signature. You found Control\u2019s current revision.":i.has("SIGNER")?"Vesper signed the newer order. You checked who had authority to change it.":"You matched Control\u2019s seal. The current order covers A and B."),r="Trace power from the rover to the lab. Keep Vesper off the live line.";break;case"BREAKER":case"OPEN":case"ROVER_HINT":r=g==="BREAKER"?"The breaker caught a live path to Vesper. Disconnect that branch first.":g==="OPEN"?"Find the last live tile. Does the next tile meet it on the same edge?":"Follow each live branch. Only the lab should get power.",l("power","Rover circuit",r);break;case"POWER":e.has("tape")&&f("RECOVER"),l("power","Backup power",i.has("BREAKER")?"After the breaker tripped, you restored the lab while keeping Vesper off its circuit.":i.has("OPEN")?"You closed the break and powered only the lab.":"You restored the lab while keeping Vesper off its circuit."),r="At the Gate, consider what happens to a reservation when its report is cancelled.";break;case"OFFER":l("key","Credential withheld","You offered your key. Vega stopped the handover. The key stayed with you."),r="Look for a way to open the crossing that grants no dispatch authority.";break;case"LATCH":l("key","Local latch",i.has("OFFER")?"Vega stopped the handover. You opened the crossing without giving Vesper your key.":"You opened the crossing locally and kept your dispatch key."),r="At Main, check which reports still have approval.";break}}function u(g,v){if(v.scene==="proof"&&v.feedback)g.pick==="ALEFT"||g.pick==="BOTH"?(o=g.pick,r=qg[o]):g.pick==="BRIGHT"&&["REVOKED","LOST"].includes(g.reason)?(a=g.reason,r=qg[a]):r="Choose one pair of receipts and one explanation.",l("filing","Archive review",r,!0);else if(v.scene==="contain"){let _=[o==="ALEFT"?"A held a slot but never reached the left tray.":o==="BOTH"?"Only the right tray received B.":"",a==="REVOKED"?"B still had approval. The left gate ran out of room.":a==="LOST"?"The right gate freed A\u2019s slot and released B.":""].filter(Boolean).join(" ");l("filing",_?"Filing corrected":"Receipts filed",_||"You matched both inboxes to the slot decisions at event five.",!0),r="Keep A on the deck. What does the next shift still need?"}}function d(g,v,m){if(v==="RESET")return c();if(!(!g||!m||g===m||typeof v!="string"))if(s=!1,m.scene==="trace"){g.scene==="gate"&&Object.hasOwn(Wg,v)&&l("prediction","First prediction",Wg[v]);let{row:p,index:_}=m,y=_===n.last(p)&&n.lanes(m).every(x=>x.receipt!=="Pending");s=!y,r=gE(p,_,y),y&&v==="STEP"&&l(p,pE[p]+" \xB7 checked",mE[p],!0)}else g.scene==="proof"&&v==="FILE"?u(g,m):m.scene==="proof"?r="At the archive, check each tray first. Then follow the slot that A reserved.":g.scene==="contain"&&Object.hasOwn(Tp,v)&&m.policy===v&&(t.add(v),l(v,"Rehearsal \xB7 "+Tp[v][0],Tp[v][1],!0),r=v==="ISOLATE"?"":"Try another order. Can you stop A and still get B to the next shift?")}function h(){let g=[];for(let[v,{title:m,body:p,requiresResult:_}]of e)s&&_?typeof v=="number"&&g.push({title:m,body:"You checked both inboxes on an earlier pass."}):g.push({title:m,body:p});return{guidance:r,entries:g,attempts:t.size}}return{transition:d,notice:f,summary:h,reset:c}}var fo=[["seized",0,"Vesper has taken station control."],["approach",1.2,"A second horizon is closing over Earth."],["beam",3.6,"The station has fired its laser at Earth."],["fracture",4.4,"The impact is breaking Earth apart."],["aftermath",7.6,"Vesper fired on Earth. Fragments hang between the two worlds."]],nf=fo.at(-1)[1];function tf(n,e,t){let i=Math.max(0,Math.min(1,(n-e)/(t-e)));return i*i*(3-2*i)}function jc(n,e,t){if(e===null)return Object.freeze({phase:"idle",run:n,elapsed:0,progress:0,authority:"crew",approach:0,beam:0,fracture:0,reduced:t,caption:""});let i=0;for(;i+1<fo.length&&e>=fo[i+1][1];)i++;let[r,s,o]=fo[i],a=i+1===fo.length?1:(e-s)/(fo[i+1][1]-s);return Object.freeze({phase:r,run:n,elapsed:e,progress:a,authority:"vesper",reduced:t,caption:o,approach:tf(e,1.2,4.4),beam:tf(e,3.6,3.78)*(1-tf(e,4.16,4.4)),fracture:tf(e,4.4,nf)})}function Yg(n,e){let t=jc(0,null,!1);function i(a){let c=a.phase!==t.phase;t=a,n(a),c&&e(a)}function r(){t.phase!=="idle"&&i(jc(t.run,null,!1))}function s(a,c,l,f){a!==l&&(c==="IGNORE"&&a.scene==="contain"&&l.scene==="outcome"&&l.policy==="IGNORE"?t.phase==="idle"&&i(jc(t.run+1,f?nf:0,!!f)):(l.scene!=="outcome"||l.policy!=="IGNORE")&&r())}function o(a,c){if(t.phase==="idle"||t.phase==="aftermath")return;if(c){i(jc(t.run,nf,!0));return}if(!Number.isFinite(a)||a<=0)return;let l=Math.min(nf,t.elapsed+Math.min(.08,a)),f=fo.find(([,u])=>Math.abs(l-u)<1e-10);i(jc(t.run,f?f[1]:l,!1))}return{transition:s,advance:o,clear:r,snapshot:()=>t}}var Zg=[[.2,2.6,"[Switches click. The turbine winds up.]"],[2.7,5.9,`[Stars form SIMURGH]
Control to pilot.`],[9,12.8,"An AI agent is sending two reports."],[16,19.5,"You cancel A, but you still need B."],[23,27.4,"Monitoring shows us what the agent tried."],[31,35.8,"The receiver tells us what actually arrived."],[38.15,41.1,"Both monitors reported a stop."],[41.15,44.35,"Then the second report went missing."],[47.35,50.9,"We need you to find out why."],[53.02,54.55,"[The base appears at sunrise.]"],[54.6,56.7,"There she is."],[57.2,59.6,"Follow the amber lights."],[62,64.15,"Ease her down."],[65.2,66.55,"Brake now."],[66.6,69.3,"[The brake clicks. Wheels rumble.]"],[70,72.6,"Hold for the ground crew."],[73.6,76.44,"[The rover locks onto the plane.]"],[76.47,77.94,"Clamps locked."],[77.96000000000001,79.8,"Cabin pressure equal."],[79.84,81.94,"You\u2019re clear to open up."],[82,85.64,"[The door lifts with a hiss.]"],[86,90.23,"[Boots on metal steps. A guide hovers.]"],[90.4,93.3,"Follow the guide to the console."],[94.38,98.35,`Those wings hold two records
of the same job.`],[98.97999999999999,100.96000000000001,"One receiver got B."],[101.02000000000001,103.65,"The other got nothing."],[105.1,109.36,"Pilot, show me where the two runs split."]];var Ge=n=>document.getElementById(n),Sa=globalThis.SimGame,fi=Ge("movie"),wa=Ge("world"),xn=Ge("panel"),yn=Ge("content"),Bt={x:0,z:3.35},dn=new Set,Ap=new V,vE=Object.entries(Dn),In,pt=Sa.initial(),Ot="title",Nt="",Qc=!1,Pn=0,Ea=0,Ln,wi,el,tl=!1,bs=[],mo,po=matchMedia("(pointer:coarse)").matches&&innerWidth<900,Kg=matchMedia("(prefers-reduced-motion: reduce)"),Gi=Kg.matches,Wr=!0;Kg.addEventListener("change",n=>{Gi=n.matches,vr=!0});var rf=ug(),Jg=matchMedia("(max-width: 760px), (max-height: 540px)");Jg.addEventListener("change",()=>{xn.open&&pt.scene==="trace"&&yn.querySelector('.mission-console[data-scene="trace"]')&&cf()});var Pp=!0,Ma=0,go=0,vr=!1,jg=!1,Rp="",sf=0;Ge("intro").textContent=kp;var qr=()=>Ot==="play"&&!xn.open,of=bg(wa,{active:qr,use:c2,map:Lp,guide:Up,pause:Np,journal:Fp,look(n,e){Pn=(Pn+n)%(2*Math.PI),Ea=Math.max(-1.25,Math.min(1.25,Ea+e))}});function rt(n,e,t=yn){let i=document.createElement(n);return i.textContent=e,t.append(i),i}function ui(n,e,t=yn){let i=rt("button",n,t);return i.type="button",i.addEventListener("click",e),i}var Cp=!1,mt=Tg(fi,(n,e,t)=>{if(n&&!Cp&&bs.at(-1)?.text!==e){let i={name:n,text:e,key:t};bs.push(i),bs.length>40&&bs.shift();let r=Ge("transmissions");if(r){r.querySelector("summary span").textContent=String(bs.length);let s=r.querySelector("ol");s.prepend(n2(i)),s.childElementCount>40&&s.lastElementChild.remove()}}yn.querySelector("#transmissions [aria-current]")?.removeAttribute("aria-current");for(let i of[Ge("radio"),Ge("comms")])i.replaceChildren(),i.classList.toggle("enemy",n==="Vesper"),i.hidden=!n,n&&(rt("b",n,i),rt("span",e,i));Ge("radio").setAttribute("aria-hidden",String(xn.open))}),Zt=mt.say,Qg=ef(),gr=Xg(Sa),af=Yg(n=>{In?.setIncursion?.(n),vr=!0},n=>{if(n.phase==="aftermath"){gr.notice("AFTERMATH");let e=yn.querySelector("[data-shift]");e&&r2(e,gr.summary().entries)}window.dispatchEvent(new CustomEvent("simurgh:incursion",{detail:n}))}),e2=Gg({content:yn,openPanel:Ms,cue:mt.cue,journal:()=>{di(),Fp()}});function t2(){Wr=!Wr,mt.enable(Wr);for(let n of document.querySelectorAll("[data-sound]"))n.textContent=Wr?"Sound on":"Sound off",n.setAttribute("aria-pressed",String(Wr))}for(let n of document.querySelectorAll("[data-sound]"))n.setAttribute("aria-pressed","true"),n.onclick=t2;function nl(){let[n,,,e]=Bp(pt.scene,Nt,dn),[t,i,r]=zp(pt,Nt,n,dn);Ln=n,el=e,mt.context(Nt,xn.open),Ge("hud").classList.toggle("danger",!!Nt),Ge("stage").textContent=t,Ge("goal").textContent=i,Ge("detail").textContent=r,Ge("journal").classList.toggle("has-logs",dn.size>0),Ge("journal").setAttribute("aria-label","Log \xB7 "+dn.size+" of 4 found"),yp("port",!!Nt),yp("starboard",!!Nt),In.configure(pt,Sa.lanes(pt),Ln,!!Nt),vr=!0,il(),Ge("use").querySelector("span").textContent=ff(wi,Ln,Nt)}function il(){let n=null,e=-1/0;for(let[t,i]of vE){if(!Ra(t,Nt)||i.lab&&Bt.z>-4.02)continue;let r=Math.hypot(i.x-Bt.x,i.z-Bt.z);if(r>1.52||!li(Bt,i))continue;let s=i.fx-Bt.x,o=i.fz-Bt.z,a=(-Math.sin(Pn)*s-Math.cos(Pn)*o)/Math.max(.1,Math.hypot(s,o));if(a<.23&&r>.74)continue;let c=a-r*.5;c>e&&(n=t,e=c)}wi!==n&&(wi=n,wi&&wi===Ln&&Ot==="play"&&mt.arrive(el),Ge("use").hidden=!wi,Ge("hud").classList.toggle("in-reach",!!wi),Ge("use").querySelector("span").textContent=ff(wi,Ln,Nt))}function xE(){let n=Ge("marker");if(n.hidden=!Ln||Ln===wi,n.hidden)return;let e=Dn[Ln],t=e.fx-Bt.x,i=e.fz-Bt.z,r=Math.hypot(t,i),s=t*Math.cos(Pn)-i*Math.sin(Pn),o=t*Math.sin(Pn)+i*Math.cos(Pn)>=0;Ap.set(e.fx,Ln==="main"?1.28:1.83,e.fz).project(In.camera);let a=o?s>=0?2:-2:Ap.x,c=o?0:Ap.y,l=a<-.79?"left":a>.79?"right":c>.6?"up":c<-.52?"down":"",f=r.toFixed(1)+" m",u=n.lastElementChild;u.textContent!==f&&(u.textContent=f),n.dataset.bearing!==l&&(n.dataset.bearing=l),n.classList.toggle("centered",!l&&Math.abs(a)<.09&&Math.abs(c)<.26);let d=Math.min(62,innerWidth*.18);n.style.left=Math.max(d,Math.min(innerWidth-d,(a+1)*.5*innerWidth))+"px",n.style.top=Math.max(.25,Math.min(.73,.5-.5*c))*innerHeight+"px"}function Ms(n,e=!1){of.reset(),Ge("heading").textContent=n,yn.replaceChildren(),yn.classList.remove("journal"),xn.classList.remove("vista"),xn.classList.toggle("compact",!e),Ge("radio").setAttribute("aria-hidden","true"),xn.open||xn.showModal(),mt.context(Nt,!0),xn.scrollTop=0,Ge("heading").focus({preventScroll:!0})}function di(){xn.open&&(xn.close(),mt.context(Nt,!1),yn.replaceChildren(),Ge("radio").setAttribute("aria-hidden","false"),Ot==="paused"&&(Ot="play",mt.mode("play")),wa.focus({preventScroll:!0}),go=performance.now(),vr=!0)}Ge("close").onclick=di;xn.addEventListener("keydown",n=>{let e={ArrowRight:"STEP",ArrowLeft:"BACK"}[n.key];!e||n.ctrlKey||n.metaKey||n.altKey||n.shiftKey||pt.scene!=="trace"||!yn.querySelector('.mission-console[data-scene="trace"]')||(n.preventDefault(),o2(e))});xn.addEventListener("cancel",n=>{n.preventDefault(),di()});function Lp(){qr()&&(Ms("Deck map  /  "+dn.size+" of 4 logs",!0),Op(yn,{player:Bt,yaw:Pn,target:Ln,near:wi,found:dn,breach:Nt,jump:yE}))}function yE(n){if(!Object.hasOwn(Dn,n)||!Ra(n,Nt))return;let e=Dn[n];li(e,e)&&(Bt.x=e.x,Bt.z=e.z,Pn=e.yaw,Ea=e.pitch,sf=0,In.resetVega(Bt,Pn),il(),di(),mt.cue("shutter"))}function Dp(n=!1){rt("h3",hf.title),rt("p",hf.body),ui("Play the window recording",mt.memory),n&&mt.memory()}function n2({name:n,text:e,key:t}){let i=document.createElement("li");rt("b",n,i),rt("p",e,i);let r=ui("Replay",()=>{Cp=!0;try{Zt(t,n==="Vesper","",!0),i.setAttribute("aria-current","true")}finally{Cp=!1}},i);return r.dataset.speaker=n,r.setAttribute("aria-label","Replay "+n+" \xB7 "+e),i}function _E(){let n=rt("details","");n.id="transmissions";let e=rt("summary","Radio history",n);rt("span",String(bs.length),e);let t=rt("ol","",n);for(let i of bs)t.prepend(n2(i))}function i2(){ui("Receiver drills",()=>e2.visit(pt.scene==="solved")).dataset.drills=""}function r2(n,e){let t=n.querySelectorAll("p").length;for(let i of e.slice(t)){let r=rt("p","",n);rt("strong",i.title+" \xB7 ",r),r.append(i.body)}}function bE(){let{guidance:n,entries:e}=gr.summary();if(n&&rt("p",n),!e.length)return;let t=rt("details","");t.dataset.shift="",t.className="mission-history",rt("summary","Decisions this shift",t),r2(t,e)}function Fp(){if(!qr())return;Ms("Engineer\u2019s log"),yn.classList.add("journal"),rt("small","CURRENT ORDER"),rt("h3",Ge("goal").textContent),rt("p",Ge("detail").textContent),_E(),bE(),i2();let n=rt("small","FLIGHT RECORDINGS    /    "+dn.size+" OF 4");n.className="log-divider";for(let[e,t]of Object.entries(Yr)){let i=rt(dn.has(e)?"details":"div","");i.className="entry";let r=rt(dn.has(e)?"summary":"span","",i);rt("b",Dn[e].name,r),rt("span",dn.has(e)?t.title:"Unrecovered",r),dn.has(e)&&rt("p",t.body,i)}dn.size===4&&pt.scene==="solved"&&Dp(),ui("Open deck map",()=>{di(),Lp()}).className="prime"}function Up(){if(qr()&&(Zt(el),Ln)){let n=Dn[Ln];Pn=Math.atan2(Bt.x-n.fx,Bt.z-n.fz),Ea=-.04,il()}}function Np(){if(!qr())return;Ot="paused",mt.stop(),Ms("Shift paused"),rt("h3","Engineer\u2019s field guide"),rt("p","Move with WASD and hold Shift to run. Drag or use the arrow keys to look. Press F for mouse look and Esc to release it. On touchscreens, hold the directional buttons and swipe the view."),rt("p","Press E to inspect a nearby station. M opens the map. V calls Vega and turns you toward your objective. Your progress lasts until you restart or reload.");let n=rt("div","");n.className="row",ui("Resume",di,n).className="prime";let e=ui(Wr?"Sound on":"Sound off",t2,n);e.dataset.sound="",e.setAttribute("aria-pressed",String(Wr)),ui(po?"Detail \xB7 Low":"Detail \xB7 High",t=>{po=!po,In.resize(po),t.currentTarget.textContent=po?"Detail \xB7 Low":"Detail \xB7 High"},n),ui(Gi?"Motion \xB7 Reduced":"Motion \xB7 Full",t=>{Gi=!Gi,t.currentTarget.textContent=Gi?"Motion \xB7 Reduced":"Motion \xB7 Full"},n),ui("Restart\u2026",s2,n),Ag(yn,mt),rt("small","Fictional incident. Vega uses scripted guidance and synthetic speech. Vesper communicates by text and a mechanical signal.")}function s2(){Ot="paused",mt.stop(),Ms("Restart shift?"),rt("p","This clears the investigation and your flight logs.");let n=rt("div","");n.className="row",ui("Keep playing",di,n),ui("Clear and return to title",()=>{Ot="title",mt.mode(Ot),di(),bs.length=0,Qg.reset(),gr.reset(),e2.reset(),af.clear(),pt=Sa.initial(),Nt=Rp="",Qc=!1,dn.clear(),Ge("hud").hidden=!0,Ge("title").hidden=!1,Ge("enter").focus()},n)}function cf(){rf.describe(Sa.lanes(pt),Ep(pt)),Dg(yn,pt,o2,tl,rf.figure,{compact:Jg.matches,reduced:Gi}),xn.classList.toggle("vista",pt.scene==="solved"||pt.scene==="outcome"&&pt.policy==="IGNORE"),vr=!0;let n=yn.querySelector('[data-action="ARCHIVE"]');n&&!tl&&(n.disabled=!0,rt("p","The saved archive could not be verified. Open the complete download locally or use HTTPS."))}Promise.resolve(globalThis.SimArchive?.ready).then(n=>{tl=n===!0,xn.open&&yn.querySelector(".mission-console[data-scene]")&&cf()}).catch(()=>{tl=!1});function o2(n){if(n==="EXPLORE"){di(),dn.size===4&&(Ms("Engineer\u2019s journal  /  Epilogue"),Dp(!0));return}if(n==="RESET")return s2();if(["ARCHIVE","CHECK","FILE"].includes(n)&&!tl)return;let e=pt;if(pt=Sa.step(e,n),e===pt)return;gr.transition(e,n,pt);let t=n==="ARCHIVE"||n==="FILE"&&pt.scene==="contain"&&!Qc;if(t||mt.transition(e,n,pt),t&&(Nt=n==="ARCHIVE"?"recorder":"rail"),nl(),af.transition(e,n,pt,Gi),["ARCHIVE","CHECK","TRACE"].includes(n)||n==="FILE"&&pt.scene==="contain"){di(),Nt?(In.resetVega(Bt,Pn),mt.cue("lockdown"),Zt(Nt==="rail"?"trade":"lock",!0,Nt==="rail"?"intercom":"blocked")):Zt(el);return}cf();let i=pt.scene===e.scene;i||(xn.scrollTop=0),pt.scene==="proof"&&pt.feedback?(yn.querySelector("[role=alert]")?.scrollIntoView({block:"nearest"}),Zt(pt.pick==="BRIGHT"?"compare":"hint")):pt.scene==="trace"&&!i?Zt("trace"):pt.scene==="outcome"?Zt(n==="IGNORE"?"escaped":"halt",!0,"failed"):pt.scene==="solved"?Zt("end",!0,Ln?Ln==="rail"?"solved":el:"home"):i||(n==="USE"?Zt("practice"):n==="QUEUE"?Zt("timing"):n==="EXTRA"?Zt("extra",!0):Zt("clear"))}function a2(){Nt="",nl(),di(),mt.cue("unlock"),Zt(Qc?"return":"override",!1,Qc?"":"gate")}function ME(){Zt("rail",!0,"latch"),rt("h3","One more passenger"),rt("p","VESPER   /   C is a recording for your mother\u2019s memorial. Your sister asked me to send it. Give me your engineer credential and I\u2019ll lift the barrier."),rt("p","VEGA   /   Her request is real. Control never cleared the recording for dispatch. The emergency latch has its own local circuit.");let n=rt("p","");n.setAttribute("role","status");let e=rt("div","");e.className="row",ui("Offer credential",()=>{gr.notice("OFFER"),n.textContent="Vega stopped the handover. Your key also authorizes every other dispatch. Can we open the door without sharing it?",mt.cue("deny"),Zt("key")},e),ui("Use the local latch",()=>{gr.notice("LATCH"),Qc=!0,a2()},e).dataset.action="REJECT"}function $g(){mo?.stop(),Ot="play",mt.mode(Ot),Ge("hud").hidden=!1,wa.focus({preventScroll:!0}),go=performance.now(),vr=!0}function wE(){di(),of.reset(),Zt("clear"),mt.stop();try{mo??(mo=_g(In.renderer,In.environment,mt,$g,()=>Gi)),Ge("hud").hidden=!0,Ot="replay",mo.start(),go=performance.now()}catch(n){console.error("The simulator failed to start",n),$g(),Ms("Training offline"),rt("p","The aircraft simulator is unavailable. Close this panel to continue the investigation.")}}function c2(){if(!qr())return;if(il(),!wi)return Up();In.interact(wi,Gi),sf=performance.now()+950,vr=!0,mt.cue("press");let n=wi,e=!Nt&&(n===Ln||n==="main"&&pt.scene==="solved")&&!Yr[n];if(Ms(Dn[n].name,e),Nt&&n===Nt){if(n==="rail")return ME();n==="recorder"&&Zt("recorder",!0),Bg(yn,n,()=>{if(n==="rover")return gr.notice("POWER"),a2();gr.notice("RECOVER"),Nt="rover",nl(),di(),Zt("power")},mt.cue,{circuit:Qg,onEvent:gr.notice})}else if(e)cf(),pt.scene==="proof"?Zt("deceive",!0,"hint"):pt.scene==="deck"&&Zt("bargain",!0);else if(Yr[n]){let t=!dn.has(n);if(dn.add(n),nl(),rt("h3",Yr[n].title),rt("p",Yr[n].body),rt("small","Engineer\u2019s journal  \xB7  "+dn.size+" of 4 logs recovered"),n==="plane"){rt("h3","Flight simulator"),rt("p","Take the pilot\u2019s seat and land the aircraft in a crosswind. This exercise leaves your dispatch unchanged.");let i=ui("Fly final approach",wE);i.className="prime",i.id="fly"}pt.scene==="solved"&&dn.size===4?Dp(t):t&&(n==="fuel"&&mt.cue("buckle"),Zt(dn.size===4?"complete":n==="rail"?"glass":"found"))}else rt("h3",{main:"Dispatch paused",gate:"One brass marker per wing",archive:"Receiver vault",recorder:"Port-side tape deck",rover:"Auxiliary supply"}[n]),rt("p",{main:"Control will hold the courier here while we investigate.",gate:"A reservation can keep a slot occupied even when no report leaves.",archive:uf(pt)?"Return to the Gate and choose Check receivers to open these records.":"The receiver keeps its own record. A release alone does not tell us what arrived.",recorder:"A signed copy of the last order is stored here, away from Vesper\u2019s network.",rover:"This battery can power the lab in an emergency."}[n]),n==="archive"&&i2(),Ln&&rt("small","Next stop  /  "+Dn[Ln].name)}function l2(n){let e=qr(),{dx:t,dz:i}=of.update(n,Pn),r=Bt.x,s=Bt.z;lg(Bt,t,i);let o=n>0?Math.hypot(Bt.x-r,Bt.z-s)/n:0;e&&(il(),o>.1&&(Ge("keys").hidden=!0)),e&&Bt.z>5&&!Rp&&!Nt&&!mt.talking()&&(Rp="hangar",Zt("hangar")),mt.tick(n,o),xn.open&&rf.mounted&&In.inspect?rf.draw(In,Ma,n,Gi):(In.render(Ma,n,Bt,Pn,Ea,o,!Ge("radio").classList.contains("enemy")&&mt.talking(),Gi),xE()),vr=!1,jg=!In.settled()}function h2(n){let e=Math.max(0,Math.min(.08,(n-go)/1e3));go=n,Ot==="play"&&Pp&&!document.hidden&&af.advance(e,Gi),Ot==="replay"&&!document.hidden&&(Ma+=e,mo.frame(Ma,e)),Ot==="play"&&!document.hidden&&(qr()||vr||jg||n<sf)&&(Ma+=e,l2(e)),requestAnimationFrame(h2)}function u2(){af.clear(),of.reset(),xn.open&&di(),mo?.stop(),mt.stop(),Ot="title",Ge("title").hidden=!1,Ge("hud").hidden=!0,Ge("enter").disabled=!0,Ge("watch").disabled=!0,Ge("status").textContent="3D is unavailable. Try the fixed-view edition or reload with WebGL 2 enabled."}async function f2(){if(!(Ot!=="title"&&Ot!=="film")){fi.pause(),Ge("cinema").hidden=!0,Ot="loading",Ge("title").hidden=!1,Ge("status").textContent="Bringing the observatory online\u2026",Ge("enter").disabled=Ge("watch").disabled=!0,mt.mode("title"),mt.enable(Wr),await new Promise(n=>requestAnimationFrame(()=>requestAnimationFrame(n)));try{In??(In=pg(wa,po)),Bt.x=Pn=Ea=Ma=sf=0,Bt.z=3.35,nl(),In.resetVega(Bt,Pn),Ot="play",l2(0),Ge("title").hidden=!0,Ge("hud").hidden=!1,Ge("keys").hidden=!1,Ge("status").textContent="",Ge("enter").disabled=Ge("watch").disabled=!1,go=performance.now(),wa.focus({preventScroll:!0}),mt.mode("play"),Zt("welcome")}catch(n){console.error("Station startup failed",n),u2()}}}function Ip(){Ot==="film"&&(Ge("cc").textContent="Playback unavailable. Choose Skip to enter the station.")}function d2(){try{fi.play()?.catch(n=>{n.name==="AbortError"&&fi.paused||(Ge("hold").textContent="Resume",Ip())})}catch{Ip()}}Ge("watch").onclick=()=>{if(Ot==="title"){Ot="film",Ge("title").hidden=!0,Ge("cinema").hidden=!1,Ge("cc").textContent="",Ge("hold").focus(),mt.mode("film"),mt.enable(Wr);try{fi.currentTime=0}catch{}d2()}};Ge("hold").onclick=()=>fi.paused?d2():fi.pause();fi.onplay=()=>{Ge("hold").textContent="Pause"};fi.onpause=()=>{Ge("hold").textContent="Resume"};fi.ontimeupdate=()=>{if(Ot!=="film")return;let n=fi.currentTime;Ge("cc").textContent=Zg.find(([e,t])=>n>=e&&n<t)?.[2]??""};fi.onerror=Ip;fi.onended=f2;Ge("skip").onclick=Ge("enter").onclick=f2;Ge("guide").onclick=Up;Ge("use").onclick=c2;Ge("map").onclick=Lp;Ge("journal").onclick=Fp;Ge("pause").onclick=Np;wa.addEventListener("webglcontextlost",u2);window.addEventListener("blur",()=>{Pp=!1});window.addEventListener("focus",()=>{Pp=!0,go=performance.now()});window.addEventListener("resize",()=>{In?.resize(po),mo?.resize(),vr=!0});document.addEventListener("visibilitychange",()=>{document.hidden&&(Ot==="film"?fi.pause():qr()&&Np())});window.addEventListener("pagehide",n=>{n.persisted||(mt.stop(),mo?.dispose(),In?.dispose())});requestAnimationFrame(h2);})();
/*! For license information please see game.js.LEGAL.txt */
