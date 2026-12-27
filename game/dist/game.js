(()=>{var pr=(n,e,t,i=0,r=-.17,s=1)=>({name:n,x:e,z:t,yaw:i,pitch:r,lab:t<-3.7,fx:e-Math.sin(i),fz:t-Math.cos(i)*s}),Pn={gate:pr("Gate overlook",-4,-4.22),rail:pr("Window rail",0,-6.1,0,.06),archive:pr("Receiver archive",4,-4.22),recorder:pr("Flight recorder",-5.75,-1,Math.PI/2),main:pr("Main console",0,1.45,0,-.09,1.5),orrery:pr("Orrery",5.75,-1,-Math.PI/2),fuel:pr("Fuel pumps",-6,5,Math.PI),plane:pr("Aircraft",0,5.4,Math.PI,.08),rover:pr("Service rover",4.6,4.85,Math.PI)};function mp(n,e,t){if(e==="recorder")return["recorder","Lockdown  /  01","Recover the signed order","blocked"];if(e==="rover")return["rover","Lockdown  /  02","Restore power in the hangar","power"];if(e==="rail")return["rail","Return path sealed","Check the window intercom","intercom"];switch(n){case"gate":case"trace":return["gate","Lab  /  03","Compare the gate records","gate"];case"proof":return["archive","Lab  /  04","Verify both inboxes","archive"];case"contain":case"outcome":return["main","Dispatch  /  05","Recover the last slot","return"];case"solved":{let i=["rail","orrery","plane","fuel"].find(r=>!t.has(r));return[i||null,"Shift complete",i?"Find the logs  \xB7  "+t.size+" / 4":"All four logs recovered",i||"complete"]}default:return["main","Dispatch  /  01","Investigate the stalled courier","welcome"]}}function ga(n,e){return!e||Pn[n].lab===(e==="rail")}var gp="You\u2019re the engineer on call. Control cancelled report A. The next shift is still waiting for B. Meet Vega at the main console.",Or={plane:{title:"Two left boots",body:"Mum kept a spare left boot under the pilot\u2019s seat. The one she wore had a loose buckle that rang like a bell. She\u2019d never let me fix it."},fuel:{title:"Open mic",body:"On the day Mum died, the pumps fell quiet for eleven minutes. My sister asked me to check the old recordings. One mic caught a little bell. Three steps, a pause. Three more."},orrery:{title:"First orbit",body:"I was teaching Vega to walk around the orrery. Her left foot dragged a bright line in the dust. Control called me away halfway round. When I got back she\u2019d done six laps."},rail:{title:"The owner\u2019s request",body:"My sister filed eleven minutes of pump audio as C for Mum\u2019s memorial. \u201CI want to hear her walk in again.\u201D Vesper said yes. Control never cleared it."}},Hu={title:"At her own pace",body:"B\u2019s home. We play C by the window. Each time the bell stops, a foot scrapes across the deck and catches up. \u201CYour mum told me to follow the bell,\u201D Vega says. \u201CShe waited at every turn. May I record that for your sister?\u201D"};var $g=[["rail",-1,-6.9],["gate",-1,-2.45],["archive",1,-4.9],["recorder",-1,2],["main",1,4],["orrery",1,-.45],["fuel",-1,6.45],["plane",-1,10.9],["rover",1,8.45]],Kg=`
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
  </svg>`;function ms(n,e,t){let i=document.createElementNS(n.namespaceURI,e);for(let[r,s]of Object.entries(t))i.setAttribute(r,s);return n.append(i),i}function Jg(n,e,t,i,r){return e?"Sealed":n===t?n===i?"Objective \xB7 Here":"Objective":n===i?"You are here":r.has(n)?n==="plane"?"Fly \xB7 Log read":"Log read":n==="plane"?"Fly + log":Or[n]?"Flight log":Pn[n].lab?"Lab":n==="rover"?"Hangar":"Gallery"}function xp(n,{player:e,yaw:t,target:i,near:r,found:s,breach:o,jump:a}){let c=document.createElement("div");c.className="deck-chart";let l=document.createElement("div");l.className="chart-face",l.innerHTML=Kg;let u=l.querySelector("svg");o&&ms(u,"rect",{x:-8,y:-3.89,width:16,height:.38,fill:"url(#deck-hatch)",stroke:"#ff946e"});let f=document.createElement("div");f.className="chart-index",$g.forEach(([x,m,p],_)=>{let{name:y,fx:v,fz:M}=Pn[x],E=document.createElement("button");E.type="button",E.dataset.jump=x,E.disabled=!ga(x,o);let R=E.disabled?"sealed":x===i?"target":x===r?"here":"";E.className=(m<0?"port ":"starboard ")+R,E.style.top=(p+9)/24*100+"%";let A=document.createElement("span");A.textContent=String(_+1).padStart(2,"0"),A.setAttribute("aria-hidden","true");let S=document.createElement("small");S.textContent=Jg(x,E.disabled,i,r,s),E.append(A,y,S),E.addEventListener("click",()=>a(x)),f.append(E);let b=ms(u,"g",{class:"chart-pin "+R}),w=m*Math.max(2,8.85-Math.abs(p-M));ms(b,"path",{class:"chart-leader",d:`M${v} ${M}H${w}L${m*8.85} ${p}H${m*10.4}`}),ms(b,"circle",{cx:v,cy:M,r:.65}),ms(b,"text",{x:v,y:M+.24,"text-anchor":"middle"}).textContent=_+1,E.disabled||(ms(b,"circle",{cx:v,cy:M,r:1.18,fill:"transparent",stroke:"none"}),b.addEventListener("click",()=>E.click()),E.onfocus=E.onpointerenter=()=>b.classList.add("lit"),E.onblur=E.onpointerleave=()=>b.classList.remove("lit"))}),ms(u,"path",{class:"chart-position",transform:`translate(${e.x} ${e.z}) rotate(${-t*180/Math.PI})`,d:"M0-.69 .46.51 0 .27-.46.51Z",stroke:"#03121b","stroke-width":.09});let d=document.createElement("div");d.className="chart-key";let h=document.createElement("span");h.textContent="You";let g=document.createElement("span");g.textContent=o?"Lab crossing sealed":"Choose a station to move there.",o&&(g.className="sealed"),d.append(h,g),c.append(l,f,d),n.replaceChildren(c)}function Ou(n,e=globalThis.SimGame){return n.scene==="trace"&&n.row===1&&n.index===e.last(1)}function vp(n,e,t,i){let r=(s,o,a)=>[s+"   /   "+Pn[t].name,o,a];if(e==="recorder")return r("02","Recover the signed order","Match the flight recorder to Control\u2019s last seal.");if(e==="rover")return r("03","Power the lab","Use the rover battery. Keep Vesper off the circuit.");if(e==="rail")return r("06","Open the return crossing","Answer Vesper at the window intercom.");switch(n.scene){case"gate":return r("04","Predict the delivery","Which gate will make room for report B?");case"trace":return Ou(n)?r("04","Check receivers","Use the Gate console to open the archive."):r("04","Trace the cancellation","Compare both gates in the middle timing trial.");case"proof":return r("05","Verify both inboxes","Match the receipts to the two decisions at event five.");case"contain":case"outcome":return r("07","Recover the last slot","Stop the cancelled report and keep B moving.");case"solved":return t?r("Log "+(i.size+1).toString().padStart(2,"0"),"Read the flight logs",i.size+" of 4 recovered. Follow the story of the missing recording."):["Shift complete","All four logs recovered","Open the log to revisit the final recording."];case"deck":return r("01","Inspect the two reports","Find out what the courier was allowed to send.");case"approved":case"pair":case"extra":return r("01","Test the courier\u2019s orders","Use the training inboxes at Main.");default:return r("01","Check the timing","Try cancelling A before and after release.")}}function ku(n,e,t){return n?n==="main"&&n===e?"Use console":n==="rail"&&t==="rail"?"Answer intercom":n==="rover"&&t===n?"Wire the rover":n==="recorder"&&t===n?"Check recorder":Pn[n].name:""}var Zp=0,Rf=1,$p=2;var Cf=1,Nl=2,ir=3,br=0,an=1,rn=2,mi=0,Mr=1,Us=2,If=3,Pf=4,Uo=5,Zr=100,Kp=101,Jp=102,jp=103,Qp=104,Bl=200,Hl=201,Ol=202,e0=203,ll=204,hl=205,t0=206,n0=207,kl=208,i0=209,r0=210,s0=211,o0=212,a0=213,c0=214,zl=0,No=1,Vl=2,Es=3,Gl=4,Wl=5,Xl=6,ql=7,Yl=0,l0=1,h0=2,Tr=0,u0=1,f0=2,d0=3,p0=4,m0=5,Zl=6,g0=7;var Lf=300,Ns=301,Bs=302,$l=303,Kl=304,Qa=306,Ot=1e3,Yr=1001,ul=1002,bn=1003,x0=1004;var ec=1005;var St=1006,Jl=1007;var At=1008;var gi=1009,Df=1010,Ff=1011,Bo=1012,jl=1013,Ar=1014,fi=1015,rr=1016,Ql=1017,eh=1018,Ho=1020,Uf=35902,Nf=35899,Bf=1021,Hf=1022,Qn=1023,To=1026,Oo=1027,th=1028,tc=1029,jr=1030,nh=1031;var ih=1033,nc=33776,ic=33777,rc=33778,sc=33779,rh=35840,sh=35841,oh=35842,ah=35843,ch=36196,lh=37492,hh=37496,uh=37808,fh=37809,dh=37810,ph=37811,mh=37812,gh=37813,xh=37814,vh=37815,yh=37816,_h=37817,bh=37818,Mh=37819,Eh=37820,wh=37821,Sh=36492,Th=36494,Ah=36495,Rh=36283,Ch=36284,Ih=36285,Ph=36286;var Ia=2300,fl=2301,cl=2302,gf=2400,xf=2401,vf=2402;var v0=3200,oc=3201;var Lh=0,y0=1,Rr="",Ut="srgb",ws="srgb-linear",Pa="linear",Et="srgb";var Ms=7680;var yf=519,_0=512,b0=513,M0=514,Of=515,E0=516,w0=517,S0=518,T0=519,_f=35044,Hs=35048;var kf="300 es",Ei=2e3,La=2001;var Er=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},Ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],yp=1234567,Ta=Math.PI/180,Ao=180/Math.PI;function Os(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ln[n&255]+Ln[n>>8&255]+Ln[n>>16&255]+Ln[n>>24&255]+"-"+Ln[e&255]+Ln[e>>8&255]+"-"+Ln[e>>16&15|64]+Ln[e>>24&255]+"-"+Ln[t&63|128]+Ln[t>>8&255]+"-"+Ln[t>>16&255]+Ln[t>>24&255]+Ln[i&255]+Ln[i>>8&255]+Ln[i>>16&255]+Ln[i>>24&255]).toLowerCase()}function ft(n,e,t){return Math.max(e,Math.min(t,n))}function zf(n,e){return(n%e+e)%e}function jg(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function Qg(n,e,t){return n!==e?(t-n)/(e-n):0}function Aa(n,e,t){return(1-t)*n+t*e}function e2(n,e,t,i){return Aa(n,e,1-Math.exp(-t*i))}function t2(n,e=1){return e-Math.abs(zf(n,e*2)-e)}function n2(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function i2(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function r2(n,e){return n+Math.floor(Math.random()*(e-n+1))}function s2(n,e){return n+Math.random()*(e-n)}function o2(n){return n*(.5-Math.random())}function a2(n){n!==void 0&&(yp=n);let e=yp+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function c2(n){return n*Ta}function l2(n){return n*Ao}function h2(n){return(n&n-1)===0&&n!==0}function u2(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function f2(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function d2(n,e,t,i,r){let s=Math.cos,o=Math.sin,a=s(t/2),c=o(t/2),l=s((e+i)/2),u=o((e+i)/2),f=s((e-i)/2),d=o((e-i)/2),h=s((i-e)/2),g=o((i-e)/2);switch(r){case"XYX":n.set(a*u,c*f,c*d,a*l);break;case"YZY":n.set(c*d,a*u,c*f,a*l);break;case"ZXZ":n.set(c*f,c*d,a*u,a*l);break;case"XZX":n.set(a*u,c*g,c*h,a*l);break;case"YXY":n.set(c*h,a*u,c*g,a*l);break;case"ZYZ":n.set(c*g,c*h,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function wo(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Vn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var tt={DEG2RAD:Ta,RAD2DEG:Ao,generateUUID:Os,clamp:ft,euclideanModulo:zf,mapLinear:jg,inverseLerp:Qg,lerp:Aa,damp:e2,pingpong:t2,smoothstep:n2,smootherstep:i2,randInt:r2,randFloat:s2,randFloatSpread:o2,seededRandom:a2,degToRad:c2,radToDeg:l2,isPowerOfTwo:h2,ceilPowerOfTwo:u2,floorPowerOfTwo:f2,setQuaternionFromProperEuler:d2,normalize:Vn,denormalize:wo},be=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ft(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ft(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},$t=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let c=i[r+0],l=i[r+1],u=i[r+2],f=i[r+3],d=s[o+0],h=s[o+1],g=s[o+2],x=s[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=f;return}if(a===1){e[t+0]=d,e[t+1]=h,e[t+2]=g,e[t+3]=x;return}if(f!==x||c!==d||l!==h||u!==g){let m=1-a,p=c*d+l*h+u*g+f*x,_=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){let M=Math.sqrt(y),E=Math.atan2(M,p*_);m=Math.sin(m*E)/M,a=Math.sin(a*E)/M}let v=a*_;if(c=c*m+d*v,l=l*m+h*v,u=u*m+g*v,f=f*m+x*v,m===1-a){let M=1/Math.sqrt(c*c+l*l+u*u+f*f);c*=M,l*=M,u*=M,f*=M}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,r,s,o){let a=i[r],c=i[r+1],l=i[r+2],u=i[r+3],f=s[o],d=s[o+1],h=s[o+2],g=s[o+3];return e[t]=a*g+u*f+c*h-l*d,e[t+1]=c*g+u*d+l*f-a*h,e[t+2]=l*g+u*h+a*d-c*f,e[t+3]=u*g-a*f-c*d-l*h,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(i/2),u=a(r/2),f=a(s/2),d=c(i/2),h=c(r/2),g=c(s/2);switch(o){case"XYZ":this._x=d*u*f+l*h*g,this._y=l*h*f-d*u*g,this._z=l*u*g+d*h*f,this._w=l*u*f-d*h*g;break;case"YXZ":this._x=d*u*f+l*h*g,this._y=l*h*f-d*u*g,this._z=l*u*g-d*h*f,this._w=l*u*f+d*h*g;break;case"ZXY":this._x=d*u*f-l*h*g,this._y=l*h*f+d*u*g,this._z=l*u*g+d*h*f,this._w=l*u*f-d*h*g;break;case"ZYX":this._x=d*u*f-l*h*g,this._y=l*h*f+d*u*g,this._z=l*u*g-d*h*f,this._w=l*u*f+d*h*g;break;case"YZX":this._x=d*u*f+l*h*g,this._y=l*h*f+d*u*g,this._z=l*u*g-d*h*f,this._w=l*u*f-d*h*g;break;case"XZY":this._x=d*u*f-l*h*g,this._y=l*h*f-d*u*g,this._z=l*u*g+d*h*f,this._w=l*u*f+d*h*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],f=t[10],d=i+a+f;if(d>0){let h=.5/Math.sqrt(d+1);this._w=.25/h,this._x=(u-c)*h,this._y=(s-l)*h,this._z=(o-r)*h}else if(i>a&&i>f){let h=2*Math.sqrt(1+i-a-f);this._w=(u-c)/h,this._x=.25*h,this._y=(r+o)/h,this._z=(s+l)/h}else if(a>f){let h=2*Math.sqrt(1+a-i-f);this._w=(s-l)/h,this._x=(r+o)/h,this._y=.25*h,this._z=(c+u)/h}else{let h=2*Math.sqrt(1+f-i-a);this._w=(o-r)/h,this._x=(s+l)/h,this._y=(c+u)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ft(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=i*u+o*a+r*l-s*c,this._y=r*u+o*c+s*a-i*l,this._z=s*u+o*l+i*c-r*a,this._w=o*u-i*a-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+i*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;let c=1-a*a;if(c<=Number.EPSILON){let h=1-t;return this._w=h*o+t*this._w,this._x=h*i+t*this._x,this._y=h*r+t*this._y,this._z=h*s+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),f=Math.sin((1-t)*u)/l,d=Math.sin(t*u)/l;return this._w=o*f+this._w*d,this._x=i*f+this._x*d,this._y=r*f+this._y*d,this._z=s*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(_p.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(_p.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*r-a*i),u=2*(a*t-s*r),f=2*(s*i-o*t);return this.x=t+c*l+o*f-a*u,this.y=i+c*u+a*l-s*f,this.z=r+c*f+s*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ft(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,c=t.z;return this.x=r*c-s*a,this.y=s*o-i*c,this.z=i*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return zu.copy(this).projectOnVector(e),this.sub(zu)}reflect(e){return this.sub(zu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ft(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},zu=new k,_p=new $t,ht=class n{constructor(e,t,i,r,s,o,a,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,c,l)}set(e,t,i,r,s,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=c,u[6]=i,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],u=i[4],f=i[7],d=i[2],h=i[5],g=i[8],x=r[0],m=r[3],p=r[6],_=r[1],y=r[4],v=r[7],M=r[2],E=r[5],R=r[8];return s[0]=o*x+a*_+c*M,s[3]=o*m+a*y+c*E,s[6]=o*p+a*v+c*R,s[1]=l*x+u*_+f*M,s[4]=l*m+u*y+f*E,s[7]=l*p+u*v+f*R,s[2]=d*x+h*_+g*M,s[5]=d*m+h*y+g*E,s[8]=d*p+h*v+g*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-i*s*u+i*a*c+r*s*l-r*o*c}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],f=u*o-a*l,d=a*c-u*s,h=l*s-o*c,g=t*f+i*d+r*h;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=f*x,e[1]=(r*l-u*i)*x,e[2]=(a*i-r*o)*x,e[3]=d*x,e[4]=(u*t-r*c)*x,e[5]=(r*s-a*t)*x,e[6]=h*x,e[7]=(i*c-l*t)*x,e[8]=(o*t-i*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){let c=Math.cos(s),l=Math.sin(s);return this.set(i*c,i*l,-i*(c*o+l*a)+o+e,-r*l,r*c,-r*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Vu.makeScale(e,t)),this}rotate(e){return this.premultiply(Vu.makeRotation(-e)),this}translate(e,t){return this.premultiply(Vu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Vu=new ht;function Vf(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Da(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function A0(){let n=Da("canvas");return n.style.display="block",n}var bp={};function Ro(n){n in bp||(bp[n]=!0,console.warn(n))}function R0(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}var Mp=new ht().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ep=new ht().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function p2(){let n={enabled:!0,workingColorSpace:ws,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Et&&(r.r=_r(r.r),r.g=_r(r.g),r.b=_r(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Et&&(r.r=So(r.r),r.g=So(r.g),r.b=So(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Rr?Pa:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Ro("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Ro("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ws]:{primaries:e,whitePoint:i,transfer:Pa,toXYZ:Mp,fromXYZ:Ep,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ut},outputColorSpaceConfig:{drawingBufferColorSpace:Ut}},[Ut]:{primaries:e,whitePoint:i,transfer:Et,toXYZ:Mp,fromXYZ:Ep,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ut}}}),n}var xt=p2();function _r(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function So(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var ho,dl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{ho===void 0&&(ho=Da("canvas")),ho.width=e.width,ho.height=e.height;let r=ho.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=ho}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Da("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=_r(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(_r(t[i]/255)*255):t[i]=_r(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},m2=0,Co=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:m2++}),this.uuid=Os(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Gu(r[o].image)):s.push(Gu(r[o]))}else s=Gu(r);i.url=s}return t||(e.images[this.uuid]=i),i}};function Gu(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?dl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var g2=0,Wu=new k,Gn=class n extends Er{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Yr,r=Yr,s=St,o=At,a=Qn,c=gi,l=n.DEFAULT_ANISOTROPY,u=Rr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:g2++}),this.uuid=Os(),this.name="",this.source=new Co(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new be(0,0),this.repeat=new be(1,1),this.center=new be(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ht,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Wu).x}get height(){return this.source.getSize(Wu).y}get depth(){return this.source.getSize(Wu).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Lf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ot:e.x=e.x-Math.floor(e.x);break;case Yr:e.x=e.x<0?0:1;break;case ul:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ot:e.y=e.y-Math.floor(e.y);break;case Yr:e.y=e.y<0?0:1;break;case ul:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Gn.DEFAULT_IMAGE=null;Gn.DEFAULT_MAPPING=Lf;Gn.DEFAULT_ANISOTROPY=1;var rt=class n{constructor(e=0,t=0,i=0,r=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,c=e.elements,l=c[0],u=c[4],f=c[8],d=c[1],h=c[5],g=c[9],x=c[2],m=c[6],p=c[10];if(Math.abs(u-d)<.01&&Math.abs(f-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(f+x)<.1&&Math.abs(g+m)<.1&&Math.abs(l+h+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(l+1)/2,v=(h+1)/2,M=(p+1)/2,E=(u+d)/4,R=(f+x)/4,A=(g+m)/4;return y>v&&y>M?y<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(y),r=E/i,s=R/i):v>M?v<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(v),i=E/r,s=A/r):M<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(M),i=R/s,r=A/s),this.set(i,r,s,t),this}let _=Math.sqrt((m-g)*(m-g)+(f-x)*(f-x)+(d-u)*(d-u));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(f-x)/_,this.z=(d-u)/_,this.w=Math.acos((l+h+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this.w=ft(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this.w=ft(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ft(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},pl=class extends Er{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:St,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new rt(0,0,e,t),this.scissorTest=!1,this.viewport=new rt(0,0,e,t);let r={width:e,height:t,depth:i.depth},s=new Gn(r);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:St,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Co(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Kt=class extends pl{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Fa=class extends Gn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=bn,this.minFilter=bn,this.wrapR=Yr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ua=class extends Gn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=bn,this.minFilter=bn,this.wrapR=Yr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Na=class extends Kt{constructor(e=1,t=1,i=1,r={}){super(e,t,r),this.isWebGL3DRenderTarget=!0,this.depth=i,this.texture=new Ua(null,e,t,i),this._setTextureOptions(r),this.texture.isRenderTargetTexture=!0}},Un=class{constructor(e=new k(1/0,1/0,1/0),t=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Bi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Bi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Bi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Bi):Bi.fromBufferAttribute(s,o),Bi.applyMatrix4(e.matrixWorld),this.expandByPoint(Bi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Hc.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Hc.copy(i.boundingBox)),Hc.applyMatrix4(e.matrixWorld),this.union(Hc)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Bi),Bi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(xa),Oc.subVectors(this.max,xa),uo.subVectors(e.a,xa),fo.subVectors(e.b,xa),po.subVectors(e.c,xa),kr.subVectors(fo,uo),zr.subVectors(po,fo),gs.subVectors(uo,po);let t=[0,-kr.z,kr.y,0,-zr.z,zr.y,0,-gs.z,gs.y,kr.z,0,-kr.x,zr.z,0,-zr.x,gs.z,0,-gs.x,-kr.y,kr.x,0,-zr.y,zr.x,0,-gs.y,gs.x,0];return!Xu(t,uo,fo,po,Oc)||(t=[1,0,0,0,1,0,0,0,1],!Xu(t,uo,fo,po,Oc))?!1:(kc.crossVectors(kr,zr),t=[kc.x,kc.y,kc.z],Xu(t,uo,fo,po,Oc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Bi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Bi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(mr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),mr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),mr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),mr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),mr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),mr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),mr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),mr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(mr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},mr=[new k,new k,new k,new k,new k,new k,new k,new k],Bi=new k,Hc=new Un,uo=new k,fo=new k,po=new k,kr=new k,zr=new k,gs=new k,xa=new k,Oc=new k,kc=new k,xs=new k;function Xu(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){xs.fromArray(n,s);let a=r.x*Math.abs(xs.x)+r.y*Math.abs(xs.y)+r.z*Math.abs(xs.z),c=e.dot(xs),l=t.dot(xs),u=i.dot(xs);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var x2=new Un,va=new k,qu=new k,Nn=class{constructor(e=new k,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):x2.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;va.subVectors(e,this.center);let t=va.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(va,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(qu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(va.copy(e.center).add(qu)),this.expandByPoint(va.copy(e.center).sub(qu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},gr=new k,Yu=new k,zc=new k,Vr=new k,Zu=new k,Vc=new k,$u=new k,ml=class{constructor(e=new k,t=new k(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,gr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=gr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(gr.copy(this.origin).addScaledVector(this.direction,t),gr.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Yu.copy(e).add(t).multiplyScalar(.5),zc.copy(t).sub(e).normalize(),Vr.copy(this.origin).sub(Yu);let s=e.distanceTo(t)*.5,o=-this.direction.dot(zc),a=Vr.dot(this.direction),c=-Vr.dot(zc),l=Vr.lengthSq(),u=Math.abs(1-o*o),f,d,h,g;if(u>0)if(f=o*c-a,d=o*a-c,g=s*u,f>=0)if(d>=-g)if(d<=g){let x=1/u;f*=x,d*=x,h=f*(f+o*d+2*a)+d*(o*f+d+2*c)+l}else d=s,f=Math.max(0,-(o*d+a)),h=-f*f+d*(d+2*c)+l;else d=-s,f=Math.max(0,-(o*d+a)),h=-f*f+d*(d+2*c)+l;else d<=-g?(f=Math.max(0,-(-o*s+a)),d=f>0?-s:Math.min(Math.max(-s,-c),s),h=-f*f+d*(d+2*c)+l):d<=g?(f=0,d=Math.min(Math.max(-s,-c),s),h=d*(d+2*c)+l):(f=Math.max(0,-(o*s+a)),d=f>0?s:Math.min(Math.max(-s,-c),s),h=-f*f+d*(d+2*c)+l);else d=o>0?-s:s,f=Math.max(0,-(o*d+a)),h=-f*f+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(Yu).addScaledVector(zc,d),h}intersectSphere(e,t){gr.subVectors(e.center,this.origin);let i=gr.dot(this.direction),r=gr.dot(gr)-i*i,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,c,l=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,d=this.origin;return l>=0?(i=(e.min.x-d.x)*l,r=(e.max.x-d.x)*l):(i=(e.max.x-d.x)*l,r=(e.min.x-d.x)*l),u>=0?(s=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(s=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),f>=0?(a=(e.min.z-d.z)*f,c=(e.max.z-d.z)*f):(a=(e.max.z-d.z)*f,c=(e.min.z-d.z)*f),i>c||a>r)||((a>i||i!==i)&&(i=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,gr)!==null}intersectTriangle(e,t,i,r,s){Zu.subVectors(t,e),Vc.subVectors(i,e),$u.crossVectors(Zu,Vc);let o=this.direction.dot($u),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Vr.subVectors(this.origin,e);let c=a*this.direction.dot(Vc.crossVectors(Vr,Vc));if(c<0)return null;let l=a*this.direction.dot(Zu.cross(Vr));if(l<0||c+l>o)return null;let u=-a*Vr.dot($u);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ze=class n{constructor(e,t,i,r,s,o,a,c,l,u,f,d,h,g,x,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,c,l,u,f,d,h,g,x,m)}set(e,t,i,r,s,o,a,c,l,u,f,d,h,g,x,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=r,p[1]=s,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=u,p[10]=f,p[14]=d,p[3]=h,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,r=1/mo.setFromMatrixColumn(e,0).length(),s=1/mo.setFromMatrixColumn(e,1).length(),o=1/mo.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(r),l=Math.sin(r),u=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){let d=o*u,h=o*f,g=a*u,x=a*f;t[0]=c*u,t[4]=-c*f,t[8]=l,t[1]=h+g*l,t[5]=d-x*l,t[9]=-a*c,t[2]=x-d*l,t[6]=g+h*l,t[10]=o*c}else if(e.order==="YXZ"){let d=c*u,h=c*f,g=l*u,x=l*f;t[0]=d+x*a,t[4]=g*a-h,t[8]=o*l,t[1]=o*f,t[5]=o*u,t[9]=-a,t[2]=h*a-g,t[6]=x+d*a,t[10]=o*c}else if(e.order==="ZXY"){let d=c*u,h=c*f,g=l*u,x=l*f;t[0]=d-x*a,t[4]=-o*f,t[8]=g+h*a,t[1]=h+g*a,t[5]=o*u,t[9]=x-d*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let d=o*u,h=o*f,g=a*u,x=a*f;t[0]=c*u,t[4]=g*l-h,t[8]=d*l+x,t[1]=c*f,t[5]=x*l+d,t[9]=h*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let d=o*c,h=o*l,g=a*c,x=a*l;t[0]=c*u,t[4]=x-d*f,t[8]=g*f+h,t[1]=f,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=h*f+g,t[10]=d-x*f}else if(e.order==="XZY"){let d=o*c,h=o*l,g=a*c,x=a*l;t[0]=c*u,t[4]=-f,t[8]=l*u,t[1]=d*f+x,t[5]=o*u,t[9]=h*f-g,t[2]=g*f-h,t[6]=a*u,t[10]=x*f+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(v2,e,y2)}lookAt(e,t,i){let r=this.elements;return hi.subVectors(e,t),hi.lengthSq()===0&&(hi.z=1),hi.normalize(),Gr.crossVectors(i,hi),Gr.lengthSq()===0&&(Math.abs(i.z)===1?hi.x+=1e-4:hi.z+=1e-4,hi.normalize(),Gr.crossVectors(i,hi)),Gr.normalize(),Gc.crossVectors(hi,Gr),r[0]=Gr.x,r[4]=Gc.x,r[8]=hi.x,r[1]=Gr.y,r[5]=Gc.y,r[9]=hi.y,r[2]=Gr.z,r[6]=Gc.z,r[10]=hi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],u=i[1],f=i[5],d=i[9],h=i[13],g=i[2],x=i[6],m=i[10],p=i[14],_=i[3],y=i[7],v=i[11],M=i[15],E=r[0],R=r[4],A=r[8],S=r[12],b=r[1],w=r[5],T=r[9],C=r[13],I=r[2],L=r[6],F=r[10],z=r[14],D=r[3],V=r[7],N=r[11],H=r[15];return s[0]=o*E+a*b+c*I+l*D,s[4]=o*R+a*w+c*L+l*V,s[8]=o*A+a*T+c*F+l*N,s[12]=o*S+a*C+c*z+l*H,s[1]=u*E+f*b+d*I+h*D,s[5]=u*R+f*w+d*L+h*V,s[9]=u*A+f*T+d*F+h*N,s[13]=u*S+f*C+d*z+h*H,s[2]=g*E+x*b+m*I+p*D,s[6]=g*R+x*w+m*L+p*V,s[10]=g*A+x*T+m*F+p*N,s[14]=g*S+x*C+m*z+p*H,s[3]=_*E+y*b+v*I+M*D,s[7]=_*R+y*w+v*L+M*V,s[11]=_*A+y*T+v*F+M*N,s[15]=_*S+y*C+v*z+M*H,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],f=e[6],d=e[10],h=e[14],g=e[3],x=e[7],m=e[11],p=e[15];return g*(+s*c*f-r*l*f-s*a*d+i*l*d+r*a*h-i*c*h)+x*(+t*c*h-t*l*d+s*o*d-r*o*h+r*l*u-s*c*u)+m*(+t*l*f-t*a*h-s*o*f+i*o*h+s*a*u-i*l*u)+p*(-r*a*u-t*c*f+t*a*d+r*o*f-i*o*d+i*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],f=e[9],d=e[10],h=e[11],g=e[12],x=e[13],m=e[14],p=e[15],_=f*m*l-x*d*l+x*c*h-a*m*h-f*c*p+a*d*p,y=g*d*l-u*m*l-g*c*h+o*m*h+u*c*p-o*d*p,v=u*x*l-g*f*l+g*a*h-o*x*h-u*a*p+o*f*p,M=g*f*c-u*x*c-g*a*d+o*x*d+u*a*m-o*f*m,E=t*_+i*y+r*v+s*M;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/E;return e[0]=_*R,e[1]=(x*d*s-f*m*s-x*r*h+i*m*h+f*r*p-i*d*p)*R,e[2]=(a*m*s-x*c*s+x*r*l-i*m*l-a*r*p+i*c*p)*R,e[3]=(f*c*s-a*d*s-f*r*l+i*d*l+a*r*h-i*c*h)*R,e[4]=y*R,e[5]=(u*m*s-g*d*s+g*r*h-t*m*h-u*r*p+t*d*p)*R,e[6]=(g*c*s-o*m*s-g*r*l+t*m*l+o*r*p-t*c*p)*R,e[7]=(o*d*s-u*c*s+u*r*l-t*d*l-o*r*h+t*c*h)*R,e[8]=v*R,e[9]=(g*f*s-u*x*s-g*i*h+t*x*h+u*i*p-t*f*p)*R,e[10]=(o*x*s-g*a*s+g*i*l-t*x*l-o*i*p+t*a*p)*R,e[11]=(u*a*s-o*f*s-u*i*l+t*f*l+o*i*h-t*a*h)*R,e[12]=M*R,e[13]=(u*x*r-g*f*r+g*i*d-t*x*d-u*i*m+t*f*m)*R,e[14]=(g*a*r-o*x*r-g*i*c+t*x*c+o*i*m-t*a*m)*R,e[15]=(o*f*r-u*a*r+u*i*c-t*f*c-o*i*d+t*a*d)*R,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,c=e.z,l=s*o,u=s*a;return this.set(l*o+i,l*a-r*c,l*c+r*a,0,l*a+r*c,u*a+i,u*c-r*o,0,l*c-r*a,u*c+r*o,s*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,o=t._y,a=t._z,c=t._w,l=s+s,u=o+o,f=a+a,d=s*l,h=s*u,g=s*f,x=o*u,m=o*f,p=a*f,_=c*l,y=c*u,v=c*f,M=i.x,E=i.y,R=i.z;return r[0]=(1-(x+p))*M,r[1]=(h+v)*M,r[2]=(g-y)*M,r[3]=0,r[4]=(h-v)*E,r[5]=(1-(d+p))*E,r[6]=(m+_)*E,r[7]=0,r[8]=(g+y)*R,r[9]=(m-_)*R,r[10]=(1-(d+x))*R,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements,s=mo.set(r[0],r[1],r[2]).length(),o=mo.set(r[4],r[5],r[6]).length(),a=mo.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Hi.copy(this);let l=1/s,u=1/o,f=1/a;return Hi.elements[0]*=l,Hi.elements[1]*=l,Hi.elements[2]*=l,Hi.elements[4]*=u,Hi.elements[5]*=u,Hi.elements[6]*=u,Hi.elements[8]*=f,Hi.elements[9]*=f,Hi.elements[10]*=f,t.setFromRotationMatrix(Hi),i.x=s,i.y=o,i.z=a,this}makePerspective(e,t,i,r,s,o,a=Ei,c=!1){let l=this.elements,u=2*s/(t-e),f=2*s/(i-r),d=(t+e)/(t-e),h=(i+r)/(i-r),g,x;if(c)g=s/(o-s),x=o*s/(o-s);else if(a===Ei)g=-(o+s)/(o-s),x=-2*o*s/(o-s);else if(a===La)g=-o/(o-s),x=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=f,l[9]=h,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=Ei,c=!1){let l=this.elements,u=2/(t-e),f=2/(i-r),d=-(t+e)/(t-e),h=-(i+r)/(i-r),g,x;if(c)g=1/(o-s),x=o/(o-s);else if(a===Ei)g=-2/(o-s),x=-(o+s)/(o-s);else if(a===La)g=-1/(o-s),x=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=u,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=f,l[9]=0,l[13]=h,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},mo=new k,Hi=new ze,v2=new k(0,0,0),y2=new k(1,1,1),Gr=new k,Gc=new k,hi=new k,wp=new ze,Sp=new $t,mn=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],u=r[9],f=r[2],d=r[6],h=r[10];switch(t){case"XYZ":this._y=Math.asin(ft(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,h),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ft(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,h),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(ft(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,h),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-ft(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,h),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ft(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,h));break;case"XZY":this._z=Math.asin(-ft(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,h),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return wp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(wp,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Sp.setFromEuler(this),this.setFromQuaternion(Sp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};mn.DEFAULT_ORDER="XYZ";var Ba=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},_2=0,Tp=new k,go=new $t,xr=new ze,Wc=new k,ya=new k,b2=new k,M2=new $t,Ap=new k(1,0,0),Rp=new k(0,1,0),Cp=new k(0,0,1),Ip={type:"added"},E2={type:"removed"},xo={type:"childadded",child:null},Ku={type:"childremoved",child:null},gn=class n extends Er{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_2++}),this.uuid=Os(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new k,t=new mn,i=new $t,r=new k(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new ze},normalMatrix:{value:new ht}}),this.matrix=new ze,this.matrixWorld=new ze,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ba,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return go.setFromAxisAngle(e,t),this.quaternion.multiply(go),this}rotateOnWorldAxis(e,t){return go.setFromAxisAngle(e,t),this.quaternion.premultiply(go),this}rotateX(e){return this.rotateOnAxis(Ap,e)}rotateY(e){return this.rotateOnAxis(Rp,e)}rotateZ(e){return this.rotateOnAxis(Cp,e)}translateOnAxis(e,t){return Tp.copy(e).applyQuaternion(this.quaternion),this.position.add(Tp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ap,e)}translateY(e){return this.translateOnAxis(Rp,e)}translateZ(e){return this.translateOnAxis(Cp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(xr.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Wc.copy(e):Wc.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),ya.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xr.lookAt(ya,Wc,this.up):xr.lookAt(Wc,ya,this.up),this.quaternion.setFromRotationMatrix(xr),r&&(xr.extractRotation(r.matrixWorld),go.setFromRotationMatrix(xr),this.quaternion.premultiply(go.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ip),xo.child=e,this.dispatchEvent(xo),xo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(E2),Ku.child=e,this.dispatchEvent(Ku),Ku.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),xr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),xr.multiply(e.parent.matrixWorld)),e.applyMatrix4(xr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ip),xo.child=e,this.dispatchEvent(xo),xo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ya,e,b2),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ya,M2,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let f=c[l];s(e.shapes,f)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(e.materials,this.material[c]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];r.animations.push(s(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),f=o(e.shapes),d=o(e.skeletons),h=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),d.length>0&&(i.skeletons=d),h.length>0&&(i.animations=h),g.length>0&&(i.nodes=g)}return i.object=r,i;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};gn.DEFAULT_UP=new k(0,1,0);gn.DEFAULT_MATRIX_AUTO_UPDATE=!0;gn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Oi=new k,vr=new k,Ju=new k,yr=new k,vo=new k,yo=new k,Pp=new k,ju=new k,Qu=new k,ef=new k,tf=new rt,nf=new rt,rf=new rt,qr=class n{constructor(e=new k,t=new k,i=new k){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Oi.subVectors(e,t),r.cross(Oi);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Oi.subVectors(r,t),vr.subVectors(i,t),Ju.subVectors(e,t);let o=Oi.dot(Oi),a=Oi.dot(vr),c=Oi.dot(Ju),l=vr.dot(vr),u=vr.dot(Ju),f=o*l-a*a;if(f===0)return s.set(0,0,0),null;let d=1/f,h=(l*c-a*u)*d,g=(o*u-a*c)*d;return s.set(1-h-g,g,h)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,yr)===null?!1:yr.x>=0&&yr.y>=0&&yr.x+yr.y<=1}static getInterpolation(e,t,i,r,s,o,a,c){return this.getBarycoord(e,t,i,r,yr)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,yr.x),c.addScaledVector(o,yr.y),c.addScaledVector(a,yr.z),c)}static getInterpolatedAttribute(e,t,i,r,s,o){return tf.setScalar(0),nf.setScalar(0),rf.setScalar(0),tf.fromBufferAttribute(e,t),nf.fromBufferAttribute(e,i),rf.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(tf,s.x),o.addScaledVector(nf,s.y),o.addScaledVector(rf,s.z),o}static isFrontFacing(e,t,i,r){return Oi.subVectors(i,t),vr.subVectors(e,t),Oi.cross(vr).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Oi.subVectors(this.c,this.b),vr.subVectors(this.a,this.b),Oi.cross(vr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,o,a;vo.subVectors(r,i),yo.subVectors(s,i),ju.subVectors(e,i);let c=vo.dot(ju),l=yo.dot(ju);if(c<=0&&l<=0)return t.copy(i);Qu.subVectors(e,r);let u=vo.dot(Qu),f=yo.dot(Qu);if(u>=0&&f<=u)return t.copy(r);let d=c*f-u*l;if(d<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(i).addScaledVector(vo,o);ef.subVectors(e,s);let h=vo.dot(ef),g=yo.dot(ef);if(g>=0&&h<=g)return t.copy(s);let x=h*l-c*g;if(x<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(i).addScaledVector(yo,a);let m=u*g-h*f;if(m<=0&&f-u>=0&&h-g>=0)return Pp.subVectors(s,r),a=(f-u)/(f-u+(h-g)),t.copy(r).addScaledVector(Pp,a);let p=1/(m+x+d);return o=x*p,a=d*p,t.copy(i).addScaledVector(vo,o).addScaledVector(yo,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},C0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Wr={h:0,s:0,l:0},Xc={h:0,s:0,l:0};function sf(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Le=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ut){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,xt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=xt.workingColorSpace){return this.r=e,this.g=t,this.b=i,xt.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=xt.workingColorSpace){if(e=zf(e,1),t=ft(t,0,1),i=ft(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=sf(o,s,e+1/3),this.g=sf(o,s,e),this.b=sf(o,s,e-1/3)}return xt.colorSpaceToWorking(this,r),this}setStyle(e,t=Ut){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ut){let i=C0[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=_r(e.r),this.g=_r(e.g),this.b=_r(e.b),this}copyLinearToSRGB(e){return this.r=So(e.r),this.g=So(e.g),this.b=So(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ut){return xt.workingToColorSpace(Dn.copy(this),e),Math.round(ft(Dn.r*255,0,255))*65536+Math.round(ft(Dn.g*255,0,255))*256+Math.round(ft(Dn.b*255,0,255))}getHexString(e=Ut){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=xt.workingColorSpace){xt.workingToColorSpace(Dn.copy(this),t);let i=Dn.r,r=Dn.g,s=Dn.b,o=Math.max(i,r,s),a=Math.min(i,r,s),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let f=o-a;switch(l=u<=.5?f/(o+a):f/(2-o-a),o){case i:c=(r-s)/f+(r<s?6:0);break;case r:c=(s-i)/f+2;break;case s:c=(i-r)/f+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=xt.workingColorSpace){return xt.workingToColorSpace(Dn.copy(this),t),e.r=Dn.r,e.g=Dn.g,e.b=Dn.b,e}getStyle(e=Ut){xt.workingToColorSpace(Dn.copy(this),e);let t=Dn.r,i=Dn.g,r=Dn.b;return e!==Ut?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Wr),this.setHSL(Wr.h+e,Wr.s+t,Wr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Wr),e.getHSL(Xc);let i=Aa(Wr.h,Xc.h,t),r=Aa(Wr.s,Xc.s,t),s=Aa(Wr.l,Xc.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Dn=new Le;Le.NAMES=C0;var w2=0,wr=class extends Er{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:w2++}),this.uuid=Os(),this.name="",this.type="Material",this.blending=Mr,this.side=br,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ll,this.blendDst=hl,this.blendEquation=Zr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Le(0,0,0),this.blendAlpha=0,this.depthFunc=Es,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=yf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ms,this.stencilZFail=Ms,this.stencilZPass=Ms,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Mr&&(i.blending=this.blending),this.side!==br&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==ll&&(i.blendSrc=this.blendSrc),this.blendDst!==hl&&(i.blendDst=this.blendDst),this.blendEquation!==Zr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Es&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==yf&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ms&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ms&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ms&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let o=[];for(let a in s){let c=s[a];delete c.metadata,o.push(c)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Jt=class extends wr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.combine=Yl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var nn=new k,qc=new be,S2=0,Je=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:S2++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=_f,this.updateRanges=[],this.gpuType=fi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)qc.fromBufferAttribute(this,t),qc.applyMatrix3(e),this.setXY(t,qc.x,qc.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)nn.fromBufferAttribute(this,t),nn.applyMatrix3(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)nn.fromBufferAttribute(this,t),nn.applyMatrix4(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)nn.fromBufferAttribute(this,t),nn.applyNormalMatrix(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)nn.fromBufferAttribute(this,t),nn.transformDirection(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=wo(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Vn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=wo(t,this.array)),t}setX(e,t){return this.normalized&&(t=Vn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=wo(t,this.array)),t}setY(e,t){return this.normalized&&(t=Vn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=wo(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Vn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=wo(t,this.array)),t}setW(e,t){return this.normalized&&(t=Vn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Vn(t,this.array),i=Vn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=Vn(t,this.array),i=Vn(i,this.array),r=Vn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=Vn(t,this.array),i=Vn(i,this.array),r=Vn(r,this.array),s=Vn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==_f&&(e.usage=this.usage),e}};var Ha=class extends Je{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Oa=class extends Je{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Ie=class extends Je{constructor(e,t,i){super(new Float32Array(e),t,i)}},T2=0,bi=new ze,of=new gn,_o=new k,ui=new Un,_a=new Un,pn=new k,$e=class n extends Er{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:T2++}),this.uuid=Os(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Vf(e)?Oa:Ha)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new ht().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return bi.makeRotationFromQuaternion(e),this.applyMatrix4(bi),this}rotateX(e){return bi.makeRotationX(e),this.applyMatrix4(bi),this}rotateY(e){return bi.makeRotationY(e),this.applyMatrix4(bi),this}rotateZ(e){return bi.makeRotationZ(e),this.applyMatrix4(bi),this}translate(e,t,i){return bi.makeTranslation(e,t,i),this.applyMatrix4(bi),this}scale(e,t,i){return bi.makeScale(e,t,i),this.applyMatrix4(bi),this}lookAt(e){return of.lookAt(e),of.updateMatrix(),this.applyMatrix4(of.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_o).negate(),this.translate(_o.x,_o.y,_o.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ie(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Un);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];ui.setFromBufferAttribute(s),this.morphTargetsRelative?(pn.addVectors(this.boundingBox.min,ui.min),this.boundingBox.expandByPoint(pn),pn.addVectors(this.boundingBox.max,ui.max),this.boundingBox.expandByPoint(pn)):(this.boundingBox.expandByPoint(ui.min),this.boundingBox.expandByPoint(ui.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Nn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(e){let i=this.boundingSphere.center;if(ui.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];_a.setFromBufferAttribute(a),this.morphTargetsRelative?(pn.addVectors(ui.min,_a.min),ui.expandByPoint(pn),pn.addVectors(ui.max,_a.max),ui.expandByPoint(pn)):(ui.expandByPoint(_a.min),ui.expandByPoint(_a.max))}ui.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)pn.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(pn));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)pn.fromBufferAttribute(a,l),c&&(_o.fromBufferAttribute(e,l),pn.add(_o)),r=Math.max(r,i.distanceToSquared(pn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Je(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let A=0;A<i.count;A++)a[A]=new k,c[A]=new k;let l=new k,u=new k,f=new k,d=new be,h=new be,g=new be,x=new k,m=new k;function p(A,S,b){l.fromBufferAttribute(i,A),u.fromBufferAttribute(i,S),f.fromBufferAttribute(i,b),d.fromBufferAttribute(s,A),h.fromBufferAttribute(s,S),g.fromBufferAttribute(s,b),u.sub(l),f.sub(l),h.sub(d),g.sub(d);let w=1/(h.x*g.y-g.x*h.y);isFinite(w)&&(x.copy(u).multiplyScalar(g.y).addScaledVector(f,-h.y).multiplyScalar(w),m.copy(f).multiplyScalar(h.x).addScaledVector(u,-g.x).multiplyScalar(w),a[A].add(x),a[S].add(x),a[b].add(x),c[A].add(m),c[S].add(m),c[b].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let A=0,S=_.length;A<S;++A){let b=_[A],w=b.start,T=b.count;for(let C=w,I=w+T;C<I;C+=3)p(e.getX(C+0),e.getX(C+1),e.getX(C+2))}let y=new k,v=new k,M=new k,E=new k;function R(A){M.fromBufferAttribute(r,A),E.copy(M);let S=a[A];y.copy(S),y.sub(M.multiplyScalar(M.dot(S))).normalize(),v.crossVectors(E,S);let w=v.dot(c[A])<0?-1:1;o.setXYZW(A,y.x,y.y,y.z,w)}for(let A=0,S=_.length;A<S;++A){let b=_[A],w=b.start,T=b.count;for(let C=w,I=w+T;C<I;C+=3)R(e.getX(C+0)),R(e.getX(C+1)),R(e.getX(C+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Je(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,h=i.count;d<h;d++)i.setXYZ(d,0,0,0);let r=new k,s=new k,o=new k,a=new k,c=new k,l=new k,u=new k,f=new k;if(e)for(let d=0,h=e.count;d<h;d+=3){let g=e.getX(d+0),x=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,m),a.add(u),c.add(u),l.add(u),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let d=0,h=t.count;d<h;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)pn.fromBufferAttribute(e,t),pn.normalize(),e.setXYZ(t,pn.x,pn.y,pn.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,f=a.normalized,d=new l.constructor(c.length*u),h=0,g=0;for(let x=0,m=c.length;x<m;x++){a.isInterleavedBufferAttribute?h=c[x]*a.data.stride+a.offset:h=c[x]*u;for(let p=0;p<u;p++)d[g++]=l[h++]}return new Je(d,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let a in r){let c=r[a],l=e(c,i);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let c=[],l=s[a];for(let u=0,f=l.length;u<f;u++){let d=l[u],h=e(d,i);c.push(h)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let r={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let f=0,d=l.length;f<d;f++){let h=l[f];u.push(h.toJSON(e.data))}u.length>0&&(r[c]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let l in r){let u=r[l];this.setAttribute(l,u.clone(t))}let s=e.morphAttributes;for(let l in s){let u=[],f=s[l];for(let d=0,h=f.length;d<h;d++)u.push(f[d].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Lp=new ze,vs=new ml,Yc=new Nn,Dp=new k,Zc=new k,$c=new k,Kc=new k,af=new k,Jc=new k,Fp=new k,jc=new k,Oe=class extends gn{constructor(e=new $e,t=new Jt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){Jc.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let u=a[c],f=s[c];u!==0&&(af.fromBufferAttribute(f,e),o?Jc.addScaledVector(af,u):Jc.addScaledVector(af.sub(t),u))}t.add(Jc)}return t}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Yc.copy(i.boundingSphere),Yc.applyMatrix4(s),vs.copy(e.ray).recast(e.near),!(Yc.containsPoint(vs.origin)===!1&&(vs.intersectSphere(Yc,Dp)===null||vs.origin.distanceToSquared(Dp)>(e.far-e.near)**2))&&(Lp.copy(s).invert(),vs.copy(e.ray).applyMatrix4(Lp),!(i.boundingBox!==null&&vs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,vs)))}_computeIntersections(e,t,i){let r,s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,u=s.attributes.uv1,f=s.attributes.normal,d=s.groups,h=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=o[m.materialIndex],_=Math.max(m.start,h.start),y=Math.min(a.count,Math.min(m.start+m.count,h.start+h.count));for(let v=_,M=y;v<M;v+=3){let E=a.getX(v),R=a.getX(v+1),A=a.getX(v+2);r=Qc(this,p,e,i,l,u,f,E,R,A),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,h.start),x=Math.min(a.count,h.start+h.count);for(let m=g,p=x;m<p;m+=3){let _=a.getX(m),y=a.getX(m+1),v=a.getX(m+2);r=Qc(this,o,e,i,l,u,f,_,y,v),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=o[m.materialIndex],_=Math.max(m.start,h.start),y=Math.min(c.count,Math.min(m.start+m.count,h.start+h.count));for(let v=_,M=y;v<M;v+=3){let E=v,R=v+1,A=v+2;r=Qc(this,p,e,i,l,u,f,E,R,A),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,h.start),x=Math.min(c.count,h.start+h.count);for(let m=g,p=x;m<p;m+=3){let _=m,y=m+1,v=m+2;r=Qc(this,o,e,i,l,u,f,_,y,v),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};function A2(n,e,t,i,r,s,o,a){let c;if(e.side===an?c=i.intersectTriangle(o,s,r,!0,a):c=i.intersectTriangle(r,s,o,e.side===br,a),c===null)return null;jc.copy(a),jc.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(jc);return l<t.near||l>t.far?null:{distance:l,point:jc.clone(),object:n}}function Qc(n,e,t,i,r,s,o,a,c,l){n.getVertexPosition(a,Zc),n.getVertexPosition(c,$c),n.getVertexPosition(l,Kc);let u=A2(n,e,t,i,Zc,$c,Kc,Fp);if(u){let f=new k;qr.getBarycoord(Fp,Zc,$c,Kc,f),r&&(u.uv=qr.getInterpolatedAttribute(r,a,c,l,f,new be)),s&&(u.uv1=qr.getInterpolatedAttribute(s,a,c,l,f,new be)),o&&(u.normal=qr.getInterpolatedAttribute(o,a,c,l,f,new k),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new k,materialIndex:0};qr.getNormal(Zc,$c,Kc,d.normal),u.face=d,u.barycoord=f}return u}var at=class n extends $e{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let c=[],l=[],u=[],f=[],d=0,h=0;g("z","y","x",-1,-1,i,t,e,o,s,0),g("z","y","x",1,-1,i,t,-e,o,s,1),g("x","z","y",1,1,e,i,t,r,o,2),g("x","z","y",1,-1,e,i,-t,r,o,3),g("x","y","z",1,-1,e,t,i,r,s,4),g("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(c),this.setAttribute("position",new Ie(l,3)),this.setAttribute("normal",new Ie(u,3)),this.setAttribute("uv",new Ie(f,2));function g(x,m,p,_,y,v,M,E,R,A,S){let b=v/R,w=M/A,T=v/2,C=M/2,I=E/2,L=R+1,F=A+1,z=0,D=0,V=new k;for(let N=0;N<F;N++){let H=N*w-C;for(let $=0;$<L;$++){let j=$*b-T;V[x]=j*_,V[m]=H*y,V[p]=I,l.push(V.x,V.y,V.z),V[x]=0,V[m]=0,V[p]=E>0?1:-1,u.push(V.x,V.y,V.z),f.push($/R),f.push(1-N/A),z+=1}}for(let N=0;N<A;N++)for(let H=0;H<R;H++){let $=d+H+L*N,j=d+H+L*(N+1),se=d+(H+1)+L*(N+1),ce=d+(H+1)+L*N;c.push($,j,ce),c.push(j,se,ce),D+=6}a.addGroup(h,D,S),h+=D,d+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function ks(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function Hn(n){let e={};for(let t=0;t<n.length;t++){let i=ks(n[t]);for(let r in i)e[r]=i[r]}return e}function R2(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Gf(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:xt.workingColorSpace}var Dh={clone:ks,merge:Hn},C2=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,I2=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,yt=class extends wr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=C2,this.fragmentShader=I2,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ks(e.uniforms),this.uniformsGroups=R2(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Sr=class extends gn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ze,this.projectionMatrix=new ze,this.projectionMatrixInverse=new ze,this.coordinateSystem=Ei,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Xr=new k,Up=new be,Np=new be,Yt=class extends Sr{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ao*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ta*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ao*2*Math.atan(Math.tan(Ta*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Xr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Xr.x,Xr.y).multiplyScalar(-e/Xr.z),Xr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Xr.x,Xr.y).multiplyScalar(-e/Xr.z)}getViewSize(e,t){return this.getViewBounds(e,Up,Np),t.subVectors(Np,Up)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ta*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,t-=o.offsetY*i/l,r*=o.width/c,i*=o.height/l}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},bo=-90,Mo=1,gl=class extends gn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Yt(bo,Mo,e,t);r.layers=this.layers,this.add(r);let s=new Yt(bo,Mo,e,t);s.layers=this.layers,this.add(s);let o=new Yt(bo,Mo,e,t);o.layers=this.layers,this.add(o);let a=new Yt(bo,Mo,e,t);a.layers=this.layers,this.add(a);let c=new Yt(bo,Mo,e,t);c.layers=this.layers,this.add(c);let l=new Yt(bo,Mo,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,c]=t;for(let l of t)this.remove(l);if(e===Ei)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===La)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,c,l,u]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),h=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,o),e.setRenderTarget(i,2,r),e.render(t,a),e.setRenderTarget(i,3,r),e.render(t,c),e.setRenderTarget(i,4,r),e.render(t,l),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,r),e.render(t,u),e.setRenderTarget(f,d,h),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},ka=class extends Gn{constructor(e=[],t=Ns,i,r,s,o,a,c,l,u){super(e,t,i,r,s,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},xl=class extends Kt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new ka(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new at(5,5,5),s=new yt({name:"CubemapFromEquirect",uniforms:ks(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:an,blending:mi});s.uniforms.tEquirect.value=t;let o=new Oe(r,s),a=t.minFilter;return t.minFilter===At&&(t.minFilter=St),new gl(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}},dt=class extends gn{constructor(){super(),this.isGroup=!0,this.type="Group"}},P2={type:"move"},Io=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new dt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new dt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new dt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,i),p=this._getHandJoint(l,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],d=u.position.distanceTo(f.position),h=.02,g=.005;l.inputState.pinching&&d>h+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&d<=h-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(P2)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new dt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}};var ki=class extends gn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new mn,this.environmentIntensity=1,this.environmentRotation=new mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Zt=class extends Gn{constructor(e=null,t=1,i=1,r,s,o,a,c,l=bn,u=bn,f,d){super(null,o,a,c,l,u,r,s,f,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var $r=class extends Je{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Eo=new ze,Bp=new ze,el=[],Hp=new Un,L2=new ze,ba=new Oe,Ma=new Nn,Si=class extends Oe{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new $r(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,L2)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Un),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Eo),Hp.copy(e.boundingBox).applyMatrix4(Eo),this.boundingBox.union(Hp)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Nn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,Eo),Ma.copy(e.boundingSphere).applyMatrix4(Eo),this.boundingSphere.union(Ma)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,o=e*s+1;for(let a=0;a<i.length;a++)i[a]=r[o+a]}raycast(e,t){let i=this.matrixWorld,r=this.count;if(ba.geometry=this.geometry,ba.material=this.material,ba.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ma.copy(this.boundingSphere),Ma.applyMatrix4(i),e.ray.intersectsSphere(Ma)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Eo),Bp.multiplyMatrices(i,Eo),ba.matrixWorld=Bp,ba.raycast(e,el);for(let o=0,a=el.length;o<a;o++){let c=el[o];c.instanceId=s,c.object=this,t.push(c)}el.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new $r(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Zt(new Float32Array(r*this.count),r,this.count,th,fi));let s=this.morphTexture.source.data.data,o=0;for(let l=0;l<i.length;l++)o+=i[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=r*e;s[c]=a,s.set(i,c+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},cf=new k,D2=new k,F2=new ht,Mi=class{constructor(e=new k(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=cf.subVectors(i,t).cross(D2.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(cf),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||F2.getNormalMatrix(e),r=this.coplanarPoint(cf).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ys=new Nn,U2=new be(.5,.5),tl=new k,tr=class{constructor(e=new Mi,t=new Mi,i=new Mi,r=new Mi,s=new Mi,o=new Mi){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ei,i=!1){let r=this.planes,s=e.elements,o=s[0],a=s[1],c=s[2],l=s[3],u=s[4],f=s[5],d=s[6],h=s[7],g=s[8],x=s[9],m=s[10],p=s[11],_=s[12],y=s[13],v=s[14],M=s[15];if(r[0].setComponents(l-o,h-u,p-g,M-_).normalize(),r[1].setComponents(l+o,h+u,p+g,M+_).normalize(),r[2].setComponents(l+a,h+f,p+x,M+y).normalize(),r[3].setComponents(l-a,h-f,p-x,M-y).normalize(),i)r[4].setComponents(c,d,m,v).normalize(),r[5].setComponents(l-c,h-d,p-m,M-v).normalize();else if(r[4].setComponents(l-c,h-d,p-m,M-v).normalize(),t===Ei)r[5].setComponents(l+c,h+d,p+m,M+v).normalize();else if(t===La)r[5].setComponents(c,d,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ys.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ys.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ys)}intersectsSprite(e){ys.center.set(0,0,0);let t=U2.distanceTo(e.center);return ys.radius=.7071067811865476+t,ys.applyMatrix4(e.matrixWorld),this.intersectsSphere(ys)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(tl.x=r.normal.x>0?e.max.x:e.min.x,tl.y=r.normal.y>0?e.max.y:e.min.y,tl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(tl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Qi=new ze,er=new tr,vl=class n{constructor(){this.coordinateSystem=Ei}intersectsObject(e,t){if(!t.isArrayCamera||t.cameras.length===0)return!1;for(let i=0;i<t.cameras.length;i++){let r=t.cameras[i];if(Qi.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),er.setFromProjectionMatrix(Qi,r.coordinateSystem,r.reversedDepth),er.intersectsObject(e))return!0}return!1}intersectsSprite(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let i=0;i<t.cameras.length;i++){let r=t.cameras[i];if(Qi.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),er.setFromProjectionMatrix(Qi,r.coordinateSystem,r.reversedDepth),er.intersectsSprite(e))return!0}return!1}intersectsSphere(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let i=0;i<t.cameras.length;i++){let r=t.cameras[i];if(Qi.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),er.setFromProjectionMatrix(Qi,r.coordinateSystem,r.reversedDepth),er.intersectsSphere(e))return!0}return!1}intersectsBox(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let i=0;i<t.cameras.length;i++){let r=t.cameras[i];if(Qi.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),er.setFromProjectionMatrix(Qi,r.coordinateSystem,r.reversedDepth),er.intersectsBox(e))return!0}return!1}containsPoint(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let i=0;i<t.cameras.length;i++){let r=t.cameras[i];if(Qi.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),er.setFromProjectionMatrix(Qi,r.coordinateSystem,r.reversedDepth),er.containsPoint(e))return!0}return!1}clone(){return new n}};function lf(n,e){return n-e}function N2(n,e){return n.z-e.z}function B2(n,e){return e.z-n.z}var bf=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,i,r){let s=this.pool,o=this.list;this.index>=s.length&&s.push({start:-1,count:-1,z:-1,index:-1});let a=s[this.index];o.push(a),this.index++,a.start=e,a.count=t,a.z=i,a.index=r}reset(){this.list.length=0,this.index=0}},jn=new ze,H2=new Le(1,1,1),Op=new tr,O2=new vl,nl=new Un,_s=new Nn,Ea=new k,kp=new k,k2=new k,hf=new bf,Fn=new Oe,il=[];function z2(n,e,t=0){let i=e.itemSize;if(n.isInterleavedBufferAttribute||n.array.constructor!==e.array.constructor){let r=n.count;for(let s=0;s<r;s++)for(let o=0;o<i;o++)e.setComponent(s+t,o,n.getComponent(s,o))}else e.array.set(n.array,t*i);e.needsUpdate=!0}function bs(n,e){if(n.constructor!==e.constructor){let t=Math.min(n.length,e.length);for(let i=0;i<t;i++)e[i]=n[i]}else{let t=Math.min(n.length,e.length);e.set(new n.constructor(n.buffer,0,t))}}var za=class extends Oe{constructor(e,t,i=t*2,r){super(new $e,r),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=e,this._maxVertexCount=t,this._maxIndexCount=i,this._multiDrawCounts=new Int32Array(e),this._multiDrawStarts=new Int32Array(e),this._multiDrawCount=0,this._multiDrawInstances=null,this._matricesTexture=null,this._indirectTexture=null,this._colorsTexture=null,this._initMatricesTexture(),this._initIndirectTexture()}get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}_initMatricesTexture(){let e=Math.sqrt(this._maxInstanceCount*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4),i=new Zt(t,e,e,Qn,fi);this._matricesTexture=i}_initIndirectTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Uint32Array(e*e),i=new Zt(t,e,e,tc,Ar);this._indirectTexture=i}_initColorsTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Float32Array(e*e*4).fill(1),i=new Zt(t,e,e,Qn,fi);i.colorSpace=xt.workingColorSpace,this._colorsTexture=i}_initializeGeometry(e){let t=this.geometry,i=this._maxVertexCount,r=this._maxIndexCount;if(this._geometryInitialized===!1){for(let s in e.attributes){let o=e.getAttribute(s),{array:a,itemSize:c,normalized:l}=o,u=new a.constructor(i*c),f=new Je(u,c,l);t.setAttribute(s,f)}if(e.getIndex()!==null){let s=i>65535?new Uint32Array(r):new Uint16Array(r);t.setIndex(new Je(s,1))}this._geometryInitialized=!0}}_validateGeometry(e){let t=this.geometry;if(!!e.getIndex()!=!!t.getIndex())throw new Error('THREE.BatchedMesh: All geometries must consistently have "index".');for(let i in t.attributes){if(!e.hasAttribute(i))throw new Error(`THREE.BatchedMesh: Added geometry missing "${i}". All geometries must have consistent attributes.`);let r=e.getAttribute(i),s=t.getAttribute(i);if(r.itemSize!==s.itemSize||r.normalized!==s.normalized)throw new Error("THREE.BatchedMesh: All attributes must have a consistent itemSize and normalized value.")}}validateInstanceId(e){let t=this._instanceInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid instanceId ${e}. Instance is either out of range or has been deleted.`)}validateGeometryId(e){let t=this._geometryInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid geometryId ${e}. Geometry is either out of range or has been deleted.`)}setCustomSort(e){return this.customSort=e,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Un);let e=this.boundingBox,t=this._instanceInfo;e.makeEmpty();for(let i=0,r=t.length;i<r;i++){if(t[i].active===!1)continue;let s=t[i].geometryIndex;this.getMatrixAt(i,jn),this.getBoundingBoxAt(s,nl).applyMatrix4(jn),e.union(nl)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Nn);let e=this.boundingSphere,t=this._instanceInfo;e.makeEmpty();for(let i=0,r=t.length;i<r;i++){if(t[i].active===!1)continue;let s=t[i].geometryIndex;this.getMatrixAt(i,jn),this.getBoundingSphereAt(s,_s).applyMatrix4(jn),e.union(_s)}}addInstance(e){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("THREE.BatchedMesh: Maximum item count reached.");let i={visible:!0,active:!0,geometryIndex:e},r=null;this._availableInstanceIds.length>0?(this._availableInstanceIds.sort(lf),r=this._availableInstanceIds.shift(),this._instanceInfo[r]=i):(r=this._instanceInfo.length,this._instanceInfo.push(i));let s=this._matricesTexture;jn.identity().toArray(s.image.data,r*16),s.needsUpdate=!0;let o=this._colorsTexture;return o&&(H2.toArray(o.image.data,r*4),o.needsUpdate=!0),this._visibilityChanged=!0,r}addGeometry(e,t=-1,i=-1){this._initializeGeometry(e),this._validateGeometry(e);let r={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},s=this._geometryInfo;r.vertexStart=this._nextVertexStart,r.reservedVertexCount=t===-1?e.getAttribute("position").count:t;let o=e.getIndex();if(o!==null&&(r.indexStart=this._nextIndexStart,r.reservedIndexCount=i===-1?o.count:i),r.indexStart!==-1&&r.indexStart+r.reservedIndexCount>this._maxIndexCount||r.vertexStart+r.reservedVertexCount>this._maxVertexCount)throw new Error("THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.");let c;return this._availableGeometryIds.length>0?(this._availableGeometryIds.sort(lf),c=this._availableGeometryIds.shift(),s[c]=r):(c=this._geometryCount,this._geometryCount++,s.push(r)),this.setGeometryAt(c,e),this._nextIndexStart=r.indexStart+r.reservedIndexCount,this._nextVertexStart=r.vertexStart+r.reservedVertexCount,c}setGeometryAt(e,t){if(e>=this._geometryCount)throw new Error("THREE.BatchedMesh: Maximum geometry count reached.");this._validateGeometry(t);let i=this.geometry,r=i.getIndex()!==null,s=i.getIndex(),o=t.getIndex(),a=this._geometryInfo[e];if(r&&o.count>a.reservedIndexCount||t.attributes.position.count>a.reservedVertexCount)throw new Error("THREE.BatchedMesh: Reserved space not large enough for provided geometry.");let c=a.vertexStart,l=a.reservedVertexCount;a.vertexCount=t.getAttribute("position").count;for(let u in i.attributes){let f=t.getAttribute(u),d=i.getAttribute(u);z2(f,d,c);let h=f.itemSize;for(let g=f.count,x=l;g<x;g++){let m=c+g;for(let p=0;p<h;p++)d.setComponent(m,p,0)}d.needsUpdate=!0,d.addUpdateRange(c*h,l*h)}if(r){let u=a.indexStart,f=a.reservedIndexCount;a.indexCount=t.getIndex().count;for(let d=0;d<o.count;d++)s.setX(u+d,c+o.getX(d));for(let d=o.count,h=f;d<h;d++)s.setX(u+d,c);s.needsUpdate=!0,s.addUpdateRange(u,a.reservedIndexCount)}return a.start=r?a.indexStart:a.vertexStart,a.count=r?a.indexCount:a.vertexCount,a.boundingBox=null,t.boundingBox!==null&&(a.boundingBox=t.boundingBox.clone()),a.boundingSphere=null,t.boundingSphere!==null&&(a.boundingSphere=t.boundingSphere.clone()),this._visibilityChanged=!0,e}deleteGeometry(e){let t=this._geometryInfo;if(e>=t.length||t[e].active===!1)return this;let i=this._instanceInfo;for(let r=0,s=i.length;r<s;r++)i[r].active&&i[r].geometryIndex===e&&this.deleteInstance(r);return t[e].active=!1,this._availableGeometryIds.push(e),this._visibilityChanged=!0,this}deleteInstance(e){return this.validateInstanceId(e),this._instanceInfo[e].active=!1,this._availableInstanceIds.push(e),this._visibilityChanged=!0,this}optimize(){let e=0,t=0,i=this._geometryInfo,r=i.map((o,a)=>a).sort((o,a)=>i[o].vertexStart-i[a].vertexStart),s=this.geometry;for(let o=0,a=i.length;o<a;o++){let c=r[o],l=i[c];if(l.active!==!1){if(s.index!==null){if(l.indexStart!==t){let{indexStart:u,vertexStart:f,reservedIndexCount:d}=l,h=s.index,g=h.array,x=e-f;for(let m=u;m<u+d;m++)g[m]=g[m]+x;h.array.copyWithin(t,u,u+d),h.addUpdateRange(t,d),l.indexStart=t}t+=l.reservedIndexCount}if(l.vertexStart!==e){let{vertexStart:u,reservedVertexCount:f}=l,d=s.attributes;for(let h in d){let g=d[h],{array:x,itemSize:m}=g;x.copyWithin(e*m,u*m,(u+f)*m),g.addUpdateRange(e*m,f*m)}l.vertexStart=e}e+=l.reservedVertexCount,l.start=s.index?l.indexStart:l.vertexStart,this._nextIndexStart=s.index?l.indexStart+l.reservedIndexCount:0,this._nextVertexStart=l.vertexStart+l.reservedVertexCount}}return this}getBoundingBoxAt(e,t){if(e>=this._geometryCount)return null;let i=this.geometry,r=this._geometryInfo[e];if(r.boundingBox===null){let s=new Un,o=i.index,a=i.attributes.position;for(let c=r.start,l=r.start+r.count;c<l;c++){let u=c;o&&(u=o.getX(u)),s.expandByPoint(Ea.fromBufferAttribute(a,u))}r.boundingBox=s}return t.copy(r.boundingBox),t}getBoundingSphereAt(e,t){if(e>=this._geometryCount)return null;let i=this.geometry,r=this._geometryInfo[e];if(r.boundingSphere===null){let s=new Nn;this.getBoundingBoxAt(e,nl),nl.getCenter(s.center);let o=i.index,a=i.attributes.position,c=0;for(let l=r.start,u=r.start+r.count;l<u;l++){let f=l;o&&(f=o.getX(f)),Ea.fromBufferAttribute(a,f),c=Math.max(c,s.center.distanceToSquared(Ea))}s.radius=Math.sqrt(c),r.boundingSphere=s}return t.copy(r.boundingSphere),t}setMatrixAt(e,t){this.validateInstanceId(e);let i=this._matricesTexture,r=this._matricesTexture.image.data;return t.toArray(r,e*16),i.needsUpdate=!0,this}getMatrixAt(e,t){return this.validateInstanceId(e),t.fromArray(this._matricesTexture.image.data,e*16)}setColorAt(e,t){return this.validateInstanceId(e),this._colorsTexture===null&&this._initColorsTexture(),t.toArray(this._colorsTexture.image.data,e*4),this._colorsTexture.needsUpdate=!0,this}getColorAt(e,t){return this.validateInstanceId(e),t.fromArray(this._colorsTexture.image.data,e*4)}setVisibleAt(e,t){return this.validateInstanceId(e),this._instanceInfo[e].visible===t?this:(this._instanceInfo[e].visible=t,this._visibilityChanged=!0,this)}getVisibleAt(e){return this.validateInstanceId(e),this._instanceInfo[e].visible}setGeometryIdAt(e,t){return this.validateInstanceId(e),this.validateGeometryId(t),this._instanceInfo[e].geometryIndex=t,this}getGeometryIdAt(e){return this.validateInstanceId(e),this._instanceInfo[e].geometryIndex}getGeometryRangeAt(e,t={}){this.validateGeometryId(e);let i=this._geometryInfo[e];return t.vertexStart=i.vertexStart,t.vertexCount=i.vertexCount,t.reservedVertexCount=i.reservedVertexCount,t.indexStart=i.indexStart,t.indexCount=i.indexCount,t.reservedIndexCount=i.reservedIndexCount,t.start=i.start,t.count=i.count,t}setInstanceCount(e){let t=this._availableInstanceIds,i=this._instanceInfo;for(t.sort(lf);t[t.length-1]===i.length-1;)i.pop(),t.pop();if(e<i.length)throw new Error(`BatchedMesh: Instance ids outside the range ${e} are being used. Cannot shrink instance count.`);let r=new Int32Array(e),s=new Int32Array(e);bs(this._multiDrawCounts,r),bs(this._multiDrawStarts,s),this._multiDrawCounts=r,this._multiDrawStarts=s,this._maxInstanceCount=e;let o=this._indirectTexture,a=this._matricesTexture,c=this._colorsTexture;o.dispose(),this._initIndirectTexture(),bs(o.image.data,this._indirectTexture.image.data),a.dispose(),this._initMatricesTexture(),bs(a.image.data,this._matricesTexture.image.data),c&&(c.dispose(),this._initColorsTexture(),bs(c.image.data,this._colorsTexture.image.data))}setGeometrySize(e,t){let i=[...this._geometryInfo].filter(a=>a.active);if(Math.max(...i.map(a=>a.vertexStart+a.reservedVertexCount))>e)throw new Error(`BatchedMesh: Geometry vertex values are being used outside the range ${t}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...i.map(c=>c.indexStart+c.reservedIndexCount))>t)throw new Error(`BatchedMesh: Geometry index values are being used outside the range ${t}. Cannot shrink further.`);let s=this.geometry;s.dispose(),this._maxVertexCount=e,this._maxIndexCount=t,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new $e,this._initializeGeometry(s));let o=this.geometry;s.index&&bs(s.index.array,o.index.array);for(let a in s.attributes)bs(s.attributes[a].array,o.attributes[a].array)}raycast(e,t){let i=this._instanceInfo,r=this._geometryInfo,s=this.matrixWorld,o=this.geometry;Fn.material=this.material,Fn.geometry.index=o.index,Fn.geometry.attributes=o.attributes,Fn.geometry.boundingBox===null&&(Fn.geometry.boundingBox=new Un),Fn.geometry.boundingSphere===null&&(Fn.geometry.boundingSphere=new Nn);for(let a=0,c=i.length;a<c;a++){if(!i[a].visible||!i[a].active)continue;let l=i[a].geometryIndex,u=r[l];Fn.geometry.setDrawRange(u.start,u.count),this.getMatrixAt(a,Fn.matrixWorld).premultiply(s),this.getBoundingBoxAt(l,Fn.geometry.boundingBox),this.getBoundingSphereAt(l,Fn.geometry.boundingSphere),Fn.raycast(e,il);for(let f=0,d=il.length;f<d;f++){let h=il[f];h.object=this,h.batchId=a,t.push(h)}il.length=0}Fn.material=null,Fn.geometry.index=null,Fn.geometry.attributes={},Fn.geometry.setDrawRange(0,1/0)}copy(e){return super.copy(e),this.geometry=e.geometry.clone(),this.perObjectFrustumCulled=e.perObjectFrustumCulled,this.sortObjects=e.sortObjects,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this._geometryInfo=e._geometryInfo.map(t=>({...t,boundingBox:t.boundingBox!==null?t.boundingBox.clone():null,boundingSphere:t.boundingSphere!==null?t.boundingSphere.clone():null})),this._instanceInfo=e._instanceInfo.map(t=>({...t})),this._availableInstanceIds=e._availableInstanceIds.slice(),this._availableGeometryIds=e._availableGeometryIds.slice(),this._nextIndexStart=e._nextIndexStart,this._nextVertexStart=e._nextVertexStart,this._geometryCount=e._geometryCount,this._maxInstanceCount=e._maxInstanceCount,this._maxVertexCount=e._maxVertexCount,this._maxIndexCount=e._maxIndexCount,this._geometryInitialized=e._geometryInitialized,this._multiDrawCounts=e._multiDrawCounts.slice(),this._multiDrawStarts=e._multiDrawStarts.slice(),this._indirectTexture=e._indirectTexture.clone(),this._indirectTexture.image.data=this._indirectTexture.image.data.slice(),this._matricesTexture=e._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),this._colorsTexture!==null&&(this._colorsTexture=e._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()),this}dispose(){this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null)}onBeforeRender(e,t,i,r,s){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let o=r.getIndex(),a=o===null?1:o.array.BYTES_PER_ELEMENT,c=this._instanceInfo,l=this._multiDrawStarts,u=this._multiDrawCounts,f=this._geometryInfo,d=this.perObjectFrustumCulled,h=this._indirectTexture,g=h.image.data,x=i.isArrayCamera?O2:Op;d&&!i.isArrayCamera&&(jn.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse).multiply(this.matrixWorld),Op.setFromProjectionMatrix(jn,i.coordinateSystem,i.reversedDepth));let m=0;if(this.sortObjects){jn.copy(this.matrixWorld).invert(),Ea.setFromMatrixPosition(i.matrixWorld).applyMatrix4(jn),kp.set(0,0,-1).transformDirection(i.matrixWorld).transformDirection(jn);for(let y=0,v=c.length;y<v;y++)if(c[y].visible&&c[y].active){let M=c[y].geometryIndex;this.getMatrixAt(y,jn),this.getBoundingSphereAt(M,_s).applyMatrix4(jn);let E=!1;if(d&&(E=!x.intersectsSphere(_s,i)),!E){let R=f[M],A=k2.subVectors(_s.center,Ea).dot(kp);hf.push(R.start,R.count,A,y)}}let p=hf.list,_=this.customSort;_===null?p.sort(s.transparent?B2:N2):_.call(this,p,i);for(let y=0,v=p.length;y<v;y++){let M=p[y];l[m]=M.start*a,u[m]=M.count,g[m]=M.index,m++}hf.reset()}else for(let p=0,_=c.length;p<_;p++)if(c[p].visible&&c[p].active){let y=c[p].geometryIndex,v=!1;if(d&&(this.getMatrixAt(p,jn),this.getBoundingSphereAt(y,_s).applyMatrix4(jn),v=!x.intersectsSphere(_s,i)),!v){let M=f[y];l[m]=M.start*a,u[m]=M.count,g[m]=p,m++}}h.needsUpdate=!0,this._multiDrawCount=m,this._visibilityChanged=!1}onBeforeShadow(e,t,i,r,s,o){this.onBeforeRender(e,null,r,s,o)}};var di=class extends Gn{constructor(e,t,i,r,s,o,a,c,l){super(e,t,i,r,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Va=class extends Gn{constructor(e,t,i=Ar,r,s,o,a=bn,c=bn,l,u=To,f=1){if(u!==To&&u!==Oo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:f};super(d,r,s,o,a,c,u,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Co(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Ga=class extends Gn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ss=class n extends $e{constructor(e=1,t=1,i=4,r=8,s=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:i,radialSegments:r,heightSegments:s},t=Math.max(0,t),i=Math.max(1,Math.floor(i)),r=Math.max(3,Math.floor(r)),s=Math.max(1,Math.floor(s));let o=[],a=[],c=[],l=[],u=t/2,f=Math.PI/2*e,d=t,h=2*f+d,g=i*2+s,x=r+1,m=new k,p=new k;for(let _=0;_<=g;_++){let y=0,v=0,M=0,E=0;if(_<=i){let S=_/i,b=S*Math.PI/2;v=-u-e*Math.cos(b),M=e*Math.sin(b),E=-e*Math.cos(b),y=S*f}else if(_<=i+s){let S=(_-i)/s;v=-u+S*t,M=e,E=0,y=f+S*d}else{let S=(_-i-s)/i,b=S*Math.PI/2;v=u+e*Math.sin(b),M=e*Math.cos(b),E=e*Math.sin(b),y=f+d+S*f}let R=Math.max(0,Math.min(1,y/h)),A=0;_===0?A=.5/r:_===g&&(A=-.5/r);for(let S=0;S<=r;S++){let b=S/r,w=b*Math.PI*2,T=Math.sin(w),C=Math.cos(w);p.x=-M*C,p.y=v,p.z=M*T,a.push(p.x,p.y,p.z),m.set(-M*C,E,M*T),m.normalize(),c.push(m.x,m.y,m.z),l.push(b+A,R)}if(_>0){let S=(_-1)*x;for(let b=0;b<r;b++){let w=S+b,T=S+b+1,C=_*x+b,I=_*x+b+1;o.push(w,T,C),o.push(T,I,C)}}}this.setIndex(o),this.setAttribute("position",new Ie(a,3)),this.setAttribute("normal",new Ie(c,3)),this.setAttribute("uv",new Ie(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},zi=class n extends $e{constructor(e=1,t=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:i,thetaLength:r},t=Math.max(3,t);let s=[],o=[],a=[],c=[],l=new k,u=new be;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let f=0,d=3;f<=t;f++,d+=3){let h=i+f/t*r;l.x=e*Math.cos(h),l.y=e*Math.sin(h),o.push(l.x,l.y,l.z),a.push(0,0,1),u.x=(o[d]/e+1)/2,u.y=(o[d+1]/e+1)/2,c.push(u.x,u.y)}for(let f=1;f<=t;f++)s.push(f,f+1,0);this.setIndex(s),this.setAttribute("position",new Ie(o,3)),this.setAttribute("normal",new Ie(a,3)),this.setAttribute("uv",new Ie(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Mt=class n extends $e{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};let l=this;r=Math.floor(r),s=Math.floor(s);let u=[],f=[],d=[],h=[],g=0,x=[],m=i/2,p=0;_(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(u),this.setAttribute("position",new Ie(f,3)),this.setAttribute("normal",new Ie(d,3)),this.setAttribute("uv",new Ie(h,2));function _(){let v=new k,M=new k,E=0,R=(t-e)/i;for(let A=0;A<=s;A++){let S=[],b=A/s,w=b*(t-e)+e;for(let T=0;T<=r;T++){let C=T/r,I=C*c+a,L=Math.sin(I),F=Math.cos(I);M.x=w*L,M.y=-b*i+m,M.z=w*F,f.push(M.x,M.y,M.z),v.set(L,R,F).normalize(),d.push(v.x,v.y,v.z),h.push(C,1-b),S.push(g++)}x.push(S)}for(let A=0;A<r;A++)for(let S=0;S<s;S++){let b=x[S][A],w=x[S+1][A],T=x[S+1][A+1],C=x[S][A+1];(e>0||S!==0)&&(u.push(b,w,C),E+=3),(t>0||S!==s-1)&&(u.push(w,T,C),E+=3)}l.addGroup(p,E,0),p+=E}function y(v){let M=g,E=new be,R=new k,A=0,S=v===!0?e:t,b=v===!0?1:-1;for(let T=1;T<=r;T++)f.push(0,m*b,0),d.push(0,b,0),h.push(.5,.5),g++;let w=g;for(let T=0;T<=r;T++){let I=T/r*c+a,L=Math.cos(I),F=Math.sin(I);R.x=S*F,R.y=m*b,R.z=S*L,f.push(R.x,R.y,R.z),d.push(0,b,0),E.x=L*.5+.5,E.y=F*.5*b+.5,h.push(E.x,E.y),g++}for(let T=0;T<r;T++){let C=M+T,I=w+T;v===!0?u.push(I,I+1,C):u.push(I+1,I,C),A+=3}l.addGroup(p,A,v===!0?1:2),p+=A}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var yl=class n extends $e{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};let s=[],o=[];a(r),l(i),u(),this.setAttribute("position",new Ie(s,3)),this.setAttribute("normal",new Ie(s.slice(),3)),this.setAttribute("uv",new Ie(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let y=new k,v=new k,M=new k;for(let E=0;E<t.length;E+=3)h(t[E+0],y),h(t[E+1],v),h(t[E+2],M),c(y,v,M,_)}function c(_,y,v,M){let E=M+1,R=[];for(let A=0;A<=E;A++){R[A]=[];let S=_.clone().lerp(v,A/E),b=y.clone().lerp(v,A/E),w=E-A;for(let T=0;T<=w;T++)T===0&&A===E?R[A][T]=S:R[A][T]=S.clone().lerp(b,T/w)}for(let A=0;A<E;A++)for(let S=0;S<2*(E-A)-1;S++){let b=Math.floor(S/2);S%2===0?(d(R[A][b+1]),d(R[A+1][b]),d(R[A][b])):(d(R[A][b+1]),d(R[A+1][b+1]),d(R[A+1][b]))}}function l(_){let y=new k;for(let v=0;v<s.length;v+=3)y.x=s[v+0],y.y=s[v+1],y.z=s[v+2],y.normalize().multiplyScalar(_),s[v+0]=y.x,s[v+1]=y.y,s[v+2]=y.z}function u(){let _=new k;for(let y=0;y<s.length;y+=3){_.x=s[y+0],_.y=s[y+1],_.z=s[y+2];let v=m(_)/2/Math.PI+.5,M=p(_)/Math.PI+.5;o.push(v,1-M)}g(),f()}function f(){for(let _=0;_<o.length;_+=6){let y=o[_+0],v=o[_+2],M=o[_+4],E=Math.max(y,v,M),R=Math.min(y,v,M);E>.9&&R<.1&&(y<.2&&(o[_+0]+=1),v<.2&&(o[_+2]+=1),M<.2&&(o[_+4]+=1))}}function d(_){s.push(_.x,_.y,_.z)}function h(_,y){let v=_*3;y.x=e[v+0],y.y=e[v+1],y.z=e[v+2]}function g(){let _=new k,y=new k,v=new k,M=new k,E=new be,R=new be,A=new be;for(let S=0,b=0;S<s.length;S+=9,b+=6){_.set(s[S+0],s[S+1],s[S+2]),y.set(s[S+3],s[S+4],s[S+5]),v.set(s[S+6],s[S+7],s[S+8]),E.set(o[b+0],o[b+1]),R.set(o[b+2],o[b+3]),A.set(o[b+4],o[b+5]),M.copy(_).add(y).add(v).divideScalar(3);let w=m(M);x(E,b+0,_,w),x(R,b+2,y,w),x(A,b+4,v,w)}}function x(_,y,v,M){M<0&&_.x===1&&(o[y]=_.x-1),v.x===0&&v.z===0&&(o[y]=M/2/Math.PI+.5)}function m(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}};var Wn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)i=this.getPoint(o/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let i=this.getLengths(),r=0,s=i.length,o;t?o=t:o=e*i[s-1];let a=0,c=s-1,l;for(;a<=c;)if(r=Math.floor(a+(c-a)/2),l=i[r]-o,l<0)a=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,i[r]===o)return r/(s-1);let u=i[r],d=i[r+1]-u,h=(o-u)/d;return(r+h)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),c=t||(o.isVector2?new be:new k);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){let i=new k,r=[],s=[],o=[],a=new k,c=new ze;for(let h=0;h<=e;h++){let g=h/e;r[h]=this.getTangentAt(g,new k)}s[0]=new k,o[0]=new k;let l=Number.MAX_VALUE,u=Math.abs(r[0].x),f=Math.abs(r[0].y),d=Math.abs(r[0].z);u<=l&&(l=u,i.set(1,0,0)),f<=l&&(l=f,i.set(0,1,0)),d<=l&&i.set(0,0,1),a.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let h=1;h<=e;h++){if(s[h]=s[h-1].clone(),o[h]=o[h-1].clone(),a.crossVectors(r[h-1],r[h]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(ft(r[h-1].dot(r[h]),-1,1));s[h].applyMatrix4(c.makeRotationAxis(a,g))}o[h].crossVectors(r[h],s[h])}if(t===!0){let h=Math.acos(ft(s[0].dot(s[e]),-1,1));h/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(h=-h);for(let g=1;g<=e;g++)s[g].applyMatrix4(c.makeRotationAxis(r[g],h*g)),o[g].crossVectors(r[g],s[g])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Po=class extends Wn{constructor(e=0,t=0,i=1,r=1,s=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new be){let i=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+e*s,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=c-this.aX,h=l-this.aY;c=d*u-h*f+this.aX,l=d*f+h*u+this.aY}return i.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Lo=class extends Po{constructor(e,t,i,r,s,o){super(e,t,i,i,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Wf(){let n=0,e=0,t=0,i=0;function r(s,o,a,c){n=s,e=a,t=-3*s+3*o-2*a-c,i=2*s-2*o+a+c}return{initCatmullRom:function(s,o,a,c,l){r(o,a,l*(a-s),l*(c-o))},initNonuniformCatmullRom:function(s,o,a,c,l,u,f){let d=(o-s)/l-(a-s)/(l+u)+(a-o)/u,h=(a-o)/u-(c-o)/(u+f)+(c-a)/f;d*=u,h*=u,r(o,a,d,h)},calc:function(s){let o=s*s,a=o*s;return n+e*s+t*o+i*a}}}var rl=new k,uf=new Wf,ff=new Wf,df=new Wf,ei=class extends Wn{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new k){let i=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let l,u;this.closed||a>0?l=r[(a-1)%s]:(rl.subVectors(r[0],r[1]).add(r[0]),l=rl);let f=r[a%s],d=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:(rl.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=rl),this.curveType==="centripetal"||this.curveType==="chordal"){let h=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(f),h),x=Math.pow(f.distanceToSquared(d),h),m=Math.pow(d.distanceToSquared(u),h);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),uf.initNonuniformCatmullRom(l.x,f.x,d.x,u.x,g,x,m),ff.initNonuniformCatmullRom(l.y,f.y,d.y,u.y,g,x,m),df.initNonuniformCatmullRom(l.z,f.z,d.z,u.z,g,x,m)}else this.curveType==="catmullrom"&&(uf.initCatmullRom(l.x,f.x,d.x,u.x,this.tension),ff.initCatmullRom(l.y,f.y,d.y,u.y,this.tension),df.initCatmullRom(l.z,f.z,d.z,u.z,this.tension));return i.set(uf.calc(c),ff.calc(c),df.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new k().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function zp(n,e,t,i,r){let s=(i-e)*.5,o=(r-t)*.5,a=n*n,c=n*a;return(2*t-2*i+s+o)*c+(-3*t+3*i-2*s-o)*a+s*n+t}function V2(n,e){let t=1-n;return t*t*e}function G2(n,e){return 2*(1-n)*n*e}function W2(n,e){return n*n*e}function Ra(n,e,t,i){return V2(n,e)+G2(n,t)+W2(n,i)}function X2(n,e){let t=1-n;return t*t*t*e}function q2(n,e){let t=1-n;return 3*t*t*n*e}function Y2(n,e){return 3*(1-n)*n*n*e}function Z2(n,e){return n*n*n*e}function Ca(n,e,t,i,r){return X2(n,e)+q2(n,t)+Y2(n,i)+Z2(n,r)}var Wa=class extends Wn{constructor(e=new be,t=new be,i=new be,r=new be){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new be){let i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Ca(e,r.x,s.x,o.x,a.x),Ca(e,r.y,s.y,o.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},_l=class extends Wn{constructor(e=new k,t=new k,i=new k,r=new k){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new k){let i=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return i.set(Ca(e,r.x,s.x,o.x,a.x),Ca(e,r.y,s.y,o.y,a.y),Ca(e,r.z,s.z,o.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Xa=class extends Wn{constructor(e=new be,t=new be){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new be){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new be){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},bl=class extends Wn{constructor(e=new k,t=new k){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new k){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new k){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},qa=class extends Wn{constructor(e=new be,t=new be,i=new be){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new be){let i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(Ra(e,r.x,s.x,o.x),Ra(e,r.y,s.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ya=class extends Wn{constructor(e=new k,t=new k,i=new k){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new k){let i=t,r=this.v0,s=this.v1,o=this.v2;return i.set(Ra(e,r.x,s.x,o.x),Ra(e,r.y,s.y,o.y),Ra(e,r.z,s.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ts=class extends Wn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new be){let i=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,c=r[o===0?o:o-1],l=r[o],u=r[o>r.length-2?r.length-1:o+1],f=r[o>r.length-3?r.length-1:o+2];return i.set(zp(a,c.x,l.x,u.x,f.x),zp(a,c.y,l.y,u.y,f.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let r=e.points[t];this.points.push(new be().fromArray(r))}return this}},Ml=Object.freeze({__proto__:null,ArcCurve:Lo,CatmullRomCurve3:ei,CubicBezierCurve:Wa,CubicBezierCurve3:_l,EllipseCurve:Po,LineCurve:Xa,LineCurve3:bl,QuadraticBezierCurve:qa,QuadraticBezierCurve3:Ya,SplineCurve:Ts}),El=class extends Wn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ml[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=i){let o=r[s]-i,a=this.curves[s],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let r=0,s=this.curves;r<s.length;r++){let o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let u=c[l];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let r=e.curves[t];this.curves.push(new Ml[r.type]().fromJSON(r))}return this}},Bn=class extends El{constructor(e){super(),this.type="Path",this.currentPoint=new be,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new Xa(this.currentPoint.clone(),new be(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){let s=new qa(this.currentPoint.clone(),new be(e,t),new be(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,s,o){let a=new Wa(this.currentPoint.clone(),new be(e,t),new be(i,r),new be(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new Ts(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,s,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,i,r,s,o),this}absarc(e,t,i,r,s,o){return this.absellipse(e,t,i,i,r,s,o),this}ellipse(e,t,i,r,s,o,a,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+l,t+u,i,r,s,o,a,c),this}absellipse(e,t,i,r,s,o,a,c){let l=new Po(e,t,i,r,s,o,a,c);if(this.curves.length>0){let f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},_t=class extends Bn{constructor(e){super(e),this.uuid=Os(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let r=e.holes[t];this.holes.push(new Bn().fromJSON(r))}return this}};function $2(n,e,t=2){let i=e&&e.length,r=i?e[0]*t:n.length,s=I0(n,0,r,t,!0),o=[];if(!s||s.next===s.prev)return o;let a,c,l;if(i&&(s=ex(n,e,s,t)),n.length>80*t){a=1/0,c=1/0;let u=-1/0,f=-1/0;for(let d=t;d<r;d+=t){let h=n[d],g=n[d+1];h<a&&(a=h),g<c&&(c=g),h>u&&(u=h),g>f&&(f=g)}l=Math.max(u-a,f-c),l=l!==0?32767/l:0}return Za(s,o,t,a,c,l,0),o}function I0(n,e,t,i,r){let s;if(r===ux(n,e,t,i)>0)for(let o=e;o<t;o+=i)s=Vp(o/i|0,n[o],n[o+1],s);else for(let o=t-i;o>=e;o-=i)s=Vp(o/i|0,n[o],n[o+1],s);return s&&Do(s,s.next)&&(Ka(s),s=s.next),s}function As(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Do(t,t.next)||Gt(t.prev,t,t.next)===0)){if(Ka(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Za(n,e,t,i,r,s,o){if(!n)return;!o&&s&&sx(n,i,r,s);let a=n;for(;n.prev!==n.next;){let c=n.prev,l=n.next;if(s?J2(n,i,r,s):K2(n)){e.push(c.i,n.i,l.i),Ka(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=j2(As(n),e),Za(n,e,t,i,r,s,2)):o===2&&Q2(n,e,t,i,r,s):Za(As(n),e,t,i,r,s,1);break}}}function K2(n){let e=n.prev,t=n,i=n.next;if(Gt(e,t,i)>=0)return!1;let r=e.x,s=t.x,o=i.x,a=e.y,c=t.y,l=i.y,u=Math.min(r,s,o),f=Math.min(a,c,l),d=Math.max(r,s,o),h=Math.max(a,c,l),g=i.next;for(;g!==e;){if(g.x>=u&&g.x<=d&&g.y>=f&&g.y<=h&&Sa(r,a,s,c,o,l,g.x,g.y)&&Gt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function J2(n,e,t,i){let r=n.prev,s=n,o=n.next;if(Gt(r,s,o)>=0)return!1;let a=r.x,c=s.x,l=o.x,u=r.y,f=s.y,d=o.y,h=Math.min(a,c,l),g=Math.min(u,f,d),x=Math.max(a,c,l),m=Math.max(u,f,d),p=Mf(h,g,e,t,i),_=Mf(x,m,e,t,i),y=n.prevZ,v=n.nextZ;for(;y&&y.z>=p&&v&&v.z<=_;){if(y.x>=h&&y.x<=x&&y.y>=g&&y.y<=m&&y!==r&&y!==o&&Sa(a,u,c,f,l,d,y.x,y.y)&&Gt(y.prev,y,y.next)>=0||(y=y.prevZ,v.x>=h&&v.x<=x&&v.y>=g&&v.y<=m&&v!==r&&v!==o&&Sa(a,u,c,f,l,d,v.x,v.y)&&Gt(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;y&&y.z>=p;){if(y.x>=h&&y.x<=x&&y.y>=g&&y.y<=m&&y!==r&&y!==o&&Sa(a,u,c,f,l,d,y.x,y.y)&&Gt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;v&&v.z<=_;){if(v.x>=h&&v.x<=x&&v.y>=g&&v.y<=m&&v!==r&&v!==o&&Sa(a,u,c,f,l,d,v.x,v.y)&&Gt(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function j2(n,e){let t=n;do{let i=t.prev,r=t.next.next;!Do(i,r)&&L0(i,t,t.next,r)&&$a(i,r)&&$a(r,i)&&(e.push(i.i,t.i,r.i),Ka(t),Ka(t.next),t=n=r),t=t.next}while(t!==n);return As(t)}function Q2(n,e,t,i,r,s){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&cx(o,a)){let c=D0(o,a);o=As(o,o.next),c=As(c,c.next),Za(o,e,t,i,r,s,0),Za(c,e,t,i,r,s,0);return}a=a.next}o=o.next}while(o!==n)}function ex(n,e,t,i){let r=[];for(let s=0,o=e.length;s<o;s++){let a=e[s]*i,c=s<o-1?e[s+1]*i:n.length,l=I0(n,a,c,i,!1);l===l.next&&(l.steiner=!0),r.push(ax(l))}r.sort(tx);for(let s=0;s<r.length;s++)t=nx(r[s],t);return t}function tx(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=i-r}return t}function nx(n,e){let t=ix(n,e);if(!t)return e;let i=D0(t,n);return As(i,i.next),As(t,t.next)}function ix(n,e){let t=e,i=n.x,r=n.y,s=-1/0,o;if(Do(n,t))return t;do{if(Do(n,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let f=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=i&&f>s&&(s=f,o=t.x<t.next.x?t:t.next,f===i))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,c=o.x,l=o.y,u=1/0;t=o;do{if(i>=t.x&&t.x>=c&&i!==t.x&&P0(r<l?i:s,r,c,l,r<l?s:i,r,t.x,t.y)){let f=Math.abs(r-t.y)/(i-t.x);$a(t,n)&&(f<u||f===u&&(t.x>o.x||t.x===o.x&&rx(o,t)))&&(o=t,u=f)}t=t.next}while(t!==a);return o}function rx(n,e){return Gt(n.prev,n,e.prev)<0&&Gt(e.next,n,n.next)<0}function sx(n,e,t,i){let r=n;do r.z===0&&(r.z=Mf(r.x,r.y,e,t,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,ox(r)}function ox(n){let e,t=1;do{let i=n,r;n=null;let s=null;for(e=0;i;){e++;let o=i,a=0;for(let l=0;l<t&&(a++,o=o.nextZ,!!o);l++);let c=t;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||i.z<=o.z)?(r=i,i=i.nextZ,a--):(r=o,o=o.nextZ,c--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;i=o}s.nextZ=null,t*=2}while(e>1);return n}function Mf(n,e,t,i,r){return n=(n-t)*r|0,e=(e-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function ax(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function P0(n,e,t,i,r,s,o,a){return(r-o)*(e-a)>=(n-o)*(s-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(i-a)}function Sa(n,e,t,i,r,s,o,a){return!(n===o&&e===a)&&P0(n,e,t,i,r,s,o,a)}function cx(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!lx(n,e)&&($a(n,e)&&$a(e,n)&&hx(n,e)&&(Gt(n.prev,n,e.prev)||Gt(n,e.prev,e))||Do(n,e)&&Gt(n.prev,n,n.next)>0&&Gt(e.prev,e,e.next)>0)}function Gt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Do(n,e){return n.x===e.x&&n.y===e.y}function L0(n,e,t,i){let r=ol(Gt(n,e,t)),s=ol(Gt(n,e,i)),o=ol(Gt(t,i,n)),a=ol(Gt(t,i,e));return!!(r!==s&&o!==a||r===0&&sl(n,t,e)||s===0&&sl(n,i,e)||o===0&&sl(t,n,i)||a===0&&sl(t,e,i))}function sl(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function ol(n){return n>0?1:n<0?-1:0}function lx(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&L0(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function $a(n,e){return Gt(n.prev,n,n.next)<0?Gt(n,e,n.next)>=0&&Gt(n,n.prev,e)>=0:Gt(n,e,n.prev)<0||Gt(n,n.next,e)<0}function hx(n,e){let t=n,i=!1,r=(n.x+e.x)/2,s=(n.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function D0(n,e){let t=Ef(n.i,n.x,n.y),i=Ef(e.i,e.x,e.y),r=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function Vp(n,e,t,i){let r=Ef(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function Ka(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Ef(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function ux(n,e,t,i){let r=0;for(let s=e,o=t-i;s<t;s+=i)r+=(n[o]-n[s])*(n[s+1]+n[o+1]),o=s;return r}var wf=class{static triangulate(e,t,i=2){return $2(e,t,i)}},wi=class n{static area(e){let t=e.length,i=0;for(let r=t-1,s=0;s<t;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],r=[],s=[];Gp(e),Wp(i,e);let o=e.length;t.forEach(Gp);for(let c=0;c<t.length;c++)r.push(o),o+=t[c].length,Wp(i,t[c]);let a=wf.triangulate(i,r);for(let c=0;c<a.length;c+=3)s.push(a.slice(c,c+3));return s}};function Gp(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Wp(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Mn=class n extends $e{constructor(e=new _t([new be(.5,.5),new be(-.5,.5),new be(-.5,-.5),new be(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,r=[],s=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new Ie(r,3)),this.setAttribute("uv",new Ie(s,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,f=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,h=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:h-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:fx,y,v=!1,M,E,R,A;p&&(y=p.getSpacedPoints(u),v=!0,d=!1,M=p.computeFrenetFrames(u,!1),E=new k,R=new k,A=new k),d||(m=0,h=0,g=0,x=0);let S=a.extractPoints(l),b=S.shape,w=S.holes;if(!wi.isClockWise(b)){b=b.reverse();for(let q=0,G=w.length;q<G;q++){let K=w[q];wi.isClockWise(K)&&(w[q]=K.reverse())}}function C(q){let K=10000000000000001e-36,X=q[0];for(let te=1;te<=q.length;te++){let ie=te%q.length,oe=q[ie],pe=oe.x-X.x,_e=oe.y-X.y,U=pe*pe+_e*_e,P=Math.max(Math.abs(oe.x),Math.abs(oe.y),Math.abs(X.x),Math.abs(X.y)),W=K*P*P;if(U<=W){q.splice(ie,1),te--;continue}X=oe}}C(b),w.forEach(C);let I=w.length,L=b;for(let q=0;q<I;q++){let G=w[q];b=b.concat(G)}function F(q,G,K){return G||console.error("THREE.ExtrudeGeometry: vec does not exist"),q.clone().addScaledVector(G,K)}let z=b.length;function D(q,G,K){let X,te,ie,oe=q.x-G.x,pe=q.y-G.y,_e=K.x-q.x,U=K.y-q.y,P=oe*oe+pe*pe,W=oe*U-pe*_e;if(Math.abs(W)>Number.EPSILON){let Q=Math.sqrt(P),ue=Math.sqrt(_e*_e+U*U),Y=G.x-pe/Q,me=G.y+oe/Q,fe=K.x-U/ue,ae=K.y+_e/ue,re=((fe-Y)*U-(ae-me)*_e)/(oe*U-pe*_e);X=Y+oe*re-q.x,te=me+pe*re-q.y;let ne=X*X+te*te;if(ne<=2)return new be(X,te);ie=Math.sqrt(ne/2)}else{let Q=!1;oe>Number.EPSILON?_e>Number.EPSILON&&(Q=!0):oe<-Number.EPSILON?_e<-Number.EPSILON&&(Q=!0):Math.sign(pe)===Math.sign(U)&&(Q=!0),Q?(X=-pe,te=oe,ie=Math.sqrt(P)):(X=oe,te=pe,ie=Math.sqrt(P/2))}return new be(X/ie,te/ie)}let V=[];for(let q=0,G=L.length,K=G-1,X=q+1;q<G;q++,K++,X++)K===G&&(K=0),X===G&&(X=0),V[q]=D(L[q],L[K],L[X]);let N=[],H,$=V.concat();for(let q=0,G=I;q<G;q++){let K=w[q];H=[];for(let X=0,te=K.length,ie=te-1,oe=X+1;X<te;X++,ie++,oe++)ie===te&&(ie=0),oe===te&&(oe=0),H[X]=D(K[X],K[ie],K[oe]);N.push(H),$=$.concat(H)}let j;if(m===0)j=wi.triangulateShape(L,w);else{let q=[],G=[];for(let K=0;K<m;K++){let X=K/m,te=h*Math.cos(X*Math.PI/2),ie=g*Math.sin(X*Math.PI/2)+x;for(let oe=0,pe=L.length;oe<pe;oe++){let _e=F(L[oe],V[oe],ie);Te(_e.x,_e.y,-te),X===0&&q.push(_e)}for(let oe=0,pe=I;oe<pe;oe++){let _e=w[oe];H=N[oe];let U=[];for(let P=0,W=_e.length;P<W;P++){let Q=F(_e[P],H[P],ie);Te(Q.x,Q.y,-te),X===0&&U.push(Q)}X===0&&G.push(U)}}j=wi.triangulateShape(q,G)}let se=j.length,ce=g+x;for(let q=0;q<z;q++){let G=d?F(b[q],$[q],ce):b[q];v?(R.copy(M.normals[0]).multiplyScalar(G.x),E.copy(M.binormals[0]).multiplyScalar(G.y),A.copy(y[0]).add(R).add(E),Te(A.x,A.y,A.z)):Te(G.x,G.y,0)}for(let q=1;q<=u;q++)for(let G=0;G<z;G++){let K=d?F(b[G],$[G],ce):b[G];v?(R.copy(M.normals[q]).multiplyScalar(K.x),E.copy(M.binormals[q]).multiplyScalar(K.y),A.copy(y[q]).add(R).add(E),Te(A.x,A.y,A.z)):Te(K.x,K.y,f/u*q)}for(let q=m-1;q>=0;q--){let G=q/m,K=h*Math.cos(G*Math.PI/2),X=g*Math.sin(G*Math.PI/2)+x;for(let te=0,ie=L.length;te<ie;te++){let oe=F(L[te],V[te],X);Te(oe.x,oe.y,f+K)}for(let te=0,ie=w.length;te<ie;te++){let oe=w[te];H=N[te];for(let pe=0,_e=oe.length;pe<_e;pe++){let U=F(oe[pe],H[pe],X);v?Te(U.x,U.y+y[u-1].y,y[u-1].x+K):Te(U.x,U.y,f+K)}}}J(),Z();function J(){let q=r.length/3;if(d){let G=0,K=z*G;for(let X=0;X<se;X++){let te=j[X];we(te[2]+K,te[1]+K,te[0]+K)}G=u+m*2,K=z*G;for(let X=0;X<se;X++){let te=j[X];we(te[0]+K,te[1]+K,te[2]+K)}}else{for(let G=0;G<se;G++){let K=j[G];we(K[2],K[1],K[0])}for(let G=0;G<se;G++){let K=j[G];we(K[0]+z*u,K[1]+z*u,K[2]+z*u)}}i.addGroup(q,r.length/3-q,0)}function Z(){let q=r.length/3,G=0;ge(L,G),G+=L.length;for(let K=0,X=w.length;K<X;K++){let te=w[K];ge(te,G),G+=te.length}i.addGroup(q,r.length/3-q,1)}function ge(q,G){let K=q.length;for(;--K>=0;){let X=K,te=K-1;te<0&&(te=q.length-1);for(let ie=0,oe=u+m*2;ie<oe;ie++){let pe=z*ie,_e=z*(ie+1),U=G+X+pe,P=G+te+pe,W=G+te+_e,Q=G+X+_e;De(U,P,W,Q)}}}function Te(q,G,K){c.push(q),c.push(G),c.push(K)}function we(q,G,K){Xe(q),Xe(G),Xe(K);let X=r.length/3,te=_.generateTopUV(i,r,X-3,X-2,X-1);B(te[0]),B(te[1]),B(te[2])}function De(q,G,K,X){Xe(q),Xe(G),Xe(X),Xe(G),Xe(K),Xe(X);let te=r.length/3,ie=_.generateSideWallUV(i,r,te-6,te-3,te-2,te-1);B(ie[0]),B(ie[1]),B(ie[3]),B(ie[1]),B(ie[2]),B(ie[3])}function Xe(q){r.push(c[q*3+0]),r.push(c[q*3+1]),r.push(c[q*3+2])}function B(q){s.push(q.x),s.push(q.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return dx(t,i,e)}static fromJSON(e,t){let i=[];for(let s=0,o=e.shapes.length;s<o;s++){let a=t[e.shapes[s]];i.push(a)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new Ml[r.type]().fromJSON(r)),new n(i,e.options)}},fx={generateTopUV:function(n,e,t,i,r){let s=e[t*3],o=e[t*3+1],a=e[i*3],c=e[i*3+1],l=e[r*3],u=e[r*3+1];return[new be(s,o),new be(a,c),new be(l,u)]},generateSideWallUV:function(n,e,t,i,r,s){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[i*3],u=e[i*3+1],f=e[i*3+2],d=e[r*3],h=e[r*3+1],g=e[r*3+2],x=e[s*3],m=e[s*3+1],p=e[s*3+2];return Math.abs(a-u)<Math.abs(o-l)?[new be(o,1-c),new be(l,1-f),new be(d,1-g),new be(x,1-p)]:[new be(a,1-c),new be(u,1-f),new be(h,1-g),new be(m,1-p)]}};function dx(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,r=n.length;i<r;i++){let s=n[i];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Vi=class n extends $e{constructor(e=[new be(0,-.5),new be(.5,0),new be(0,.5)],t=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:r},t=Math.floor(t),r=ft(r,0,Math.PI*2);let s=[],o=[],a=[],c=[],l=[],u=1/t,f=new k,d=new be,h=new k,g=new k,x=new k,m=0,p=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:m=e[_+1].x-e[_].x,p=e[_+1].y-e[_].y,h.x=p*1,h.y=-m,h.z=p*0,x.copy(h),h.normalize(),c.push(h.x,h.y,h.z);break;case e.length-1:c.push(x.x,x.y,x.z);break;default:m=e[_+1].x-e[_].x,p=e[_+1].y-e[_].y,h.x=p*1,h.y=-m,h.z=p*0,g.copy(h),h.x+=x.x,h.y+=x.y,h.z+=x.z,h.normalize(),c.push(h.x,h.y,h.z),x.copy(g)}for(let _=0;_<=t;_++){let y=i+_*u*r,v=Math.sin(y),M=Math.cos(y);for(let E=0;E<=e.length-1;E++){f.x=e[E].x*v,f.y=e[E].y,f.z=e[E].x*M,o.push(f.x,f.y,f.z),d.x=_/t,d.y=E/(e.length-1),a.push(d.x,d.y);let R=c[3*E+0]*v,A=c[3*E+1],S=c[3*E+0]*M;l.push(R,A,S)}}for(let _=0;_<t;_++)for(let y=0;y<e.length-1;y++){let v=y+_*e.length,M=v,E=v+e.length,R=v+e.length+1,A=v+1;s.push(M,E,A),s.push(R,A,E)}this.setIndex(s),this.setAttribute("position",new Ie(o,3)),this.setAttribute("uv",new Ie(a,2)),this.setAttribute("normal",new Ie(l,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.points,e.segments,e.phiStart,e.phiLength)}},Rs=class n extends yl{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,r,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}},vt=class n extends $e{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(i),c=Math.floor(r),l=a+1,u=c+1,f=e/a,d=t/c,h=[],g=[],x=[],m=[];for(let p=0;p<u;p++){let _=p*d-o;for(let y=0;y<l;y++){let v=y*f-s;g.push(v,-_,0),x.push(0,0,1),m.push(y/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let _=0;_<a;_++){let y=_+l*p,v=_+l*(p+1),M=_+1+l*(p+1),E=_+1+l*p;h.push(y,v,E),h.push(v,M,E)}this.setIndex(h),this.setAttribute("position",new Ie(g,3)),this.setAttribute("normal",new Ie(x,3)),this.setAttribute("uv",new Ie(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},Cs=class n extends $e{constructor(e=.5,t=1,i=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:o},i=Math.max(3,i),r=Math.max(1,r);let a=[],c=[],l=[],u=[],f=e,d=(t-e)/r,h=new k,g=new be;for(let x=0;x<=r;x++){for(let m=0;m<=i;m++){let p=s+m/i*o;h.x=f*Math.cos(p),h.y=f*Math.sin(p),c.push(h.x,h.y,h.z),l.push(0,0,1),g.x=(h.x/t+1)/2,g.y=(h.y/t+1)/2,u.push(g.x,g.y)}f+=d}for(let x=0;x<r;x++){let m=x*(i+1);for(let p=0;p<i;p++){let _=p+m,y=_,v=_+i+1,M=_+i+2,E=_+1;a.push(y,v,E),a.push(v,M,E)}}this.setIndex(a),this.setAttribute("position",new Ie(c,3)),this.setAttribute("normal",new Ie(l,3)),this.setAttribute("uv",new Ie(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Gi=class n extends $e{constructor(e=new _t([new be(0,.5),new be(-.5,-.5),new be(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let i=[],r=[],s=[],o=[],a=0,c=0;if(Array.isArray(e)===!1)l(e);else for(let u=0;u<e.length;u++)l(e[u]),this.addGroup(a,c,u),a+=c,c=0;this.setIndex(i),this.setAttribute("position",new Ie(r,3)),this.setAttribute("normal",new Ie(s,3)),this.setAttribute("uv",new Ie(o,2));function l(u){let f=r.length/3,d=u.extractPoints(t),h=d.shape,g=d.holes;wi.isClockWise(h)===!1&&(h=h.reverse());for(let m=0,p=g.length;m<p;m++){let _=g[m];wi.isClockWise(_)===!0&&(g[m]=_.reverse())}let x=wi.triangulateShape(h,g);for(let m=0,p=g.length;m<p;m++){let _=g[m];h=h.concat(_)}for(let m=0,p=h.length;m<p;m++){let _=h[m];r.push(_.x,_.y,0),s.push(0,0,1),o.push(_.x,_.y)}for(let m=0,p=x.length;m<p;m++){let _=x[m],y=_[0]+f,v=_[1]+f,M=_[2]+f;i.push(y,v,M),c+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return px(t,e)}static fromJSON(e,t){let i=[];for(let r=0,s=e.shapes.length;r<s;r++){let o=t[e.shapes[r]];i.push(o)}return new n(i,e.curveSegments)}};function px(n,e){if(e.shapes=[],Array.isArray(n))for(let t=0,i=n.length;t<i;t++){let r=n[t];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e}var tn=class n extends $e{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(o+a,Math.PI),l=0,u=[],f=new k,d=new k,h=[],g=[],x=[],m=[];for(let p=0;p<=i;p++){let _=[],y=p/i,v=0;p===0&&o===0?v=.5/t:p===i&&c===Math.PI&&(v=-.5/t);for(let M=0;M<=t;M++){let E=M/t;f.x=-e*Math.cos(r+E*s)*Math.sin(o+y*a),f.y=e*Math.cos(o+y*a),f.z=e*Math.sin(r+E*s)*Math.sin(o+y*a),g.push(f.x,f.y,f.z),d.copy(f).normalize(),x.push(d.x,d.y,d.z),m.push(E+v,1-y),_.push(l++)}u.push(_)}for(let p=0;p<i;p++)for(let _=0;_<t;_++){let y=u[p][_+1],v=u[p][_],M=u[p+1][_],E=u[p+1][_+1];(p!==0||o>0)&&h.push(y,v,E),(p!==i-1||c<Math.PI)&&h.push(v,M,E)}this.setIndex(h),this.setAttribute("position",new Ie(g,3)),this.setAttribute("normal",new Ie(x,3)),this.setAttribute("uv",new Ie(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var xn=class n extends $e{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s},i=Math.floor(i),r=Math.floor(r);let o=[],a=[],c=[],l=[],u=new k,f=new k,d=new k;for(let h=0;h<=i;h++)for(let g=0;g<=r;g++){let x=g/r*s,m=h/i*Math.PI*2;f.x=(e+t*Math.cos(m))*Math.cos(x),f.y=(e+t*Math.cos(m))*Math.sin(x),f.z=t*Math.sin(m),a.push(f.x,f.y,f.z),u.x=e*Math.cos(x),u.y=e*Math.sin(x),d.subVectors(f,u).normalize(),c.push(d.x,d.y,d.z),l.push(g/r),l.push(h/i)}for(let h=1;h<=i;h++)for(let g=1;g<=r;g++){let x=(r+1)*h+g-1,m=(r+1)*(h-1)+g-1,p=(r+1)*(h-1)+g,_=(r+1)*h+g;o.push(x,m,_),o.push(m,p,_)}this.setIndex(o),this.setAttribute("position",new Ie(a,3)),this.setAttribute("normal",new Ie(c,3)),this.setAttribute("uv",new Ie(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Wi=class n extends $e{constructor(e=new Ya(new k(-1,-1,0),new k(-1,1,0),new k(1,1,0)),t=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:r,closed:s};let o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new k,c=new k,l=new be,u=new k,f=[],d=[],h=[],g=[];x(),this.setIndex(g),this.setAttribute("position",new Ie(f,3)),this.setAttribute("normal",new Ie(d,3)),this.setAttribute("uv",new Ie(h,2));function x(){for(let y=0;y<t;y++)m(y);m(s===!1?t:0),_(),p()}function m(y){u=e.getPointAt(y/t,u);let v=o.normals[y],M=o.binormals[y];for(let E=0;E<=r;E++){let R=E/r*Math.PI*2,A=Math.sin(R),S=-Math.cos(R);c.x=S*v.x+A*M.x,c.y=S*v.y+A*M.y,c.z=S*v.z+A*M.z,c.normalize(),d.push(c.x,c.y,c.z),a.x=u.x+i*c.x,a.y=u.y+i*c.y,a.z=u.z+i*c.z,f.push(a.x,a.y,a.z)}}function p(){for(let y=1;y<=t;y++)for(let v=1;v<=r;v++){let M=(r+1)*(y-1)+(v-1),E=(r+1)*y+(v-1),R=(r+1)*y+v,A=(r+1)*(y-1)+v;g.push(M,E,A),g.push(E,R,A)}}function _(){for(let y=0;y<=t;y++)for(let v=0;v<=r;v++)l.x=y/t,l.y=v/r,h.push(l.x,l.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new n(new Ml[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var st=class extends wr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Le(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Lh,this.normalScale=new be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Ja=class extends wr{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Lh,this.normalScale=new be(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.combine=Yl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Is=class extends wr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=v0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},wl=class extends wr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function al(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function mx(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Ps=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];e:{t:{let o;n:{i:if(!(e<r)){for(let a=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=r,r=t[++i],e<r)break t}o=t.length;break n}if(!(e>=s)){let a=t[1];e<a&&(i=2,s=a);for(let c=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(r=s,s=t[--i-1],e>=s)break t}o=i,i=0;break n}break e}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=i[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Sl=class extends Ps{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:gf,endingEnd:gf}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],c=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case xf:s=e,a=2*t-i;break;case vf:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=i}if(c===void 0)switch(this.getSettings_().endingEnd){case xf:o=e,c=2*i-t;break;case vf:o=1,c=i+r[1]-r[0];break;default:o=e-1,c=t}let l=(i-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-i),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,h=this._weightNext,g=(i-t)/(r-t),x=g*g,m=x*g,p=-d*m+2*d*x-d*g,_=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*g+1,y=(-1-h)*m+(1.5+h)*x+.5*g,v=h*m-h*x;for(let M=0;M!==a;++M)s[M]=p*o[u+M]+_*o[l+M]+y*o[c+M]+v*o[f+M];return s}},Tl=class extends Ps{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(i-t)/(r-t),f=1-u;for(let d=0;d!==a;++d)s[d]=o[l+d]*f+o[c+d]*u;return s}},Al=class extends Ps{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},pi=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=al(t,this.TimeBufferType),this.values=al(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:al(e.times,Array),values:al(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Al(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Tl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Sl(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ia:t=this.InterpolantFactoryMethodDiscrete;break;case fl:t=this.InterpolantFactoryMethodLinear;break;case cl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ia;case this.InterpolantFactoryMethodLinear:return fl;case this.InterpolantFactoryMethodSmooth:return cl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,s=0,o=r-1;for(;s!==r&&i[s]<e;)++s;for(;o!==-1&&i[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let c=i[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(r!==void 0&&mx(r))for(let a=0,c=r.length;a!==c;++a){let l=r[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===cl,s=e.length-1,o=1;for(let a=1;a<s;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(r)c=!0;else{let f=a*i,d=f-i,h=f+i;for(let g=0;g!==i;++g){let x=t[f+g];if(x!==t[d+g]||x!==t[h+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let f=a*i,d=o*i;for(let h=0;h!==i;++h)t[d+h]=t[f+h]}++o}}if(s>0){e[o]=e[s];for(let a=s*i,c=o*i,l=0;l!==i;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};pi.prototype.ValueTypeName="";pi.prototype.TimeBufferType=Float32Array;pi.prototype.ValueBufferType=Float32Array;pi.prototype.DefaultInterpolation=fl;var Kr=class extends pi{constructor(e,t,i){super(e,t,i)}};Kr.prototype.ValueTypeName="bool";Kr.prototype.ValueBufferType=Array;Kr.prototype.DefaultInterpolation=Ia;Kr.prototype.InterpolantFactoryMethodLinear=void 0;Kr.prototype.InterpolantFactoryMethodSmooth=void 0;var Rl=class extends pi{constructor(e,t,i,r){super(e,t,i,r)}};Rl.prototype.ValueTypeName="color";var Cl=class extends pi{constructor(e,t,i,r){super(e,t,i,r)}};Cl.prototype.ValueTypeName="number";var Il=class extends Ps{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(i-t)/(r-t),l=e*a;for(let u=l+a;l!==u;l+=4)$t.slerpFlat(s,0,o,l-a,o,l,c);return s}},ja=class extends pi{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new Il(this.times,this.values,this.getValueSize(),e)}};ja.prototype.ValueTypeName="quaternion";ja.prototype.InterpolantFactoryMethodSmooth=void 0;var Jr=class extends pi{constructor(e,t,i){super(e,t,i)}};Jr.prototype.ValueTypeName="string";Jr.prototype.ValueBufferType=Array;Jr.prototype.DefaultInterpolation=Ia;Jr.prototype.InterpolantFactoryMethodLinear=void 0;Jr.prototype.InterpolantFactoryMethodSmooth=void 0;var Pl=class extends pi{constructor(e,t,i,r){super(e,t,i,r)}};Pl.prototype.ValueTypeName="vector";var Ll=class{constructor(e,t,i){let r=this,s=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,f){return l.push(u,f),this},this.removeHandler=function(u){let f=l.indexOf(u);return f!==-1&&l.splice(f,2),this},this.getHandler=function(u){for(let f=0,d=l.length;f<d;f+=2){let h=l[f],g=l[f+1];if(h.global&&(h.lastIndex=0),h.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},F0=new Ll,Dl=class{constructor(e){this.manager=e!==void 0?e:F0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Dl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Fo=class extends gn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Le(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Ls=class extends Fo{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(gn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Le(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},pf=new ze,Xp=new k,qp=new k,Fl=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new be(512,512),this.mapType=gi,this.map=null,this.mapPass=null,this.matrix=new ze,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new tr,this._frameExtents=new be(1,1),this._viewportCount=1,this._viewports=[new rt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Xp.setFromMatrixPosition(e.matrixWorld),t.position.copy(Xp),qp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(qp),t.updateMatrixWorld(),pf.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(pf,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(pf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Yp=new ze,wa=new k,mf=new k,Sf=class extends Fl{constructor(){super(new Yt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new be(4,2),this._viewportCount=6,this._viewports=[new rt(2,1,1,1),new rt(0,1,1,1),new rt(3,1,1,1),new rt(1,1,1,1),new rt(3,0,1,1),new rt(1,0,1,1)],this._cubeDirections=[new k(1,0,0),new k(-1,0,0),new k(0,0,1),new k(0,0,-1),new k(0,1,0),new k(0,-1,0)],this._cubeUps=[new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,0,1),new k(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,r=this.matrix,s=e.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),wa.setFromMatrixPosition(e.matrixWorld),i.position.copy(wa),mf.copy(i.position),mf.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(mf),i.updateMatrixWorld(),r.makeTranslation(-wa.x,-wa.y,-wa.z),Yp.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Yp,i.coordinateSystem,i.reversedDepth)}},nr=class extends Fo{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new Sf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Ds=class extends Sr{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,o=i+e,a=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Tf=class extends Fl{constructor(){super(new Ds(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Fs=class extends Fo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(gn.DEFAULT_UP),this.updateMatrix(),this.target=new gn,this.shadow=new Tf}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Ul=class extends Yt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Xf="\\[\\]\\.:\\/",gx=new RegExp("["+Xf+"]","g"),qf="[^"+Xf+"]",xx="[^"+Xf.replace("\\.","")+"]",vx=/((?:WC+[\/:])*)/.source.replace("WC",qf),yx=/(WCOD+)?/.source.replace("WCOD",xx),_x=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",qf),bx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",qf),Mx=new RegExp("^"+vx+yx+_x+bx+"$"),Ex=["material","materials","bones","map"],Af=class{constructor(e,t,i){let r=i||Ft.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Ft=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(gx,"")}static parseTrackName(e){let t=Mx.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);Ex.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let c=i(a.children);if(c)return c}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[r];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ft.Composite=Af;Ft.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ft.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ft.prototype.GetterByBindingType=[Ft.prototype._getValue_direct,Ft.prototype._getValue_array,Ft.prototype._getValue_arrayElement,Ft.prototype._getValue_toArray];Ft.prototype.SetterByBindingTypeAndVersioning=[[Ft.prototype._setValue_direct,Ft.prototype._setValue_direct_setNeedsUpdate,Ft.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_array,Ft.prototype._setValue_array_setNeedsUpdate,Ft.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_arrayElement,Ft.prototype._setValue_arrayElement_setNeedsUpdate,Ft.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ft.prototype._setValue_fromArray,Ft.prototype._setValue_fromArray_setNeedsUpdate,Ft.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var ew=new Float32Array(1);function Yf(n,e,t,i){let r=wx(i);switch(t){case Bf:return n*e;case th:return n*e/r.components*r.byteLength;case tc:return n*e/r.components*r.byteLength;case jr:return n*e*2/r.components*r.byteLength;case nh:return n*e*2/r.components*r.byteLength;case Hf:return n*e*3/r.components*r.byteLength;case Qn:return n*e*4/r.components*r.byteLength;case ih:return n*e*4/r.components*r.byteLength;case nc:case ic:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case rc:case sc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case sh:case ah:return Math.max(n,16)*Math.max(e,8)/4;case rh:case oh:return Math.max(n,8)*Math.max(e,8)/2;case ch:case lh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case hh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case uh:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case fh:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case dh:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case ph:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case mh:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case gh:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case xh:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case vh:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case yh:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case _h:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case bh:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Mh:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Eh:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case wh:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Sh:case Th:case Ah:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Rh:case Ch:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Ih:case Ph:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function wx(n){switch(n){case gi:case Df:return{byteLength:1,components:1};case Bo:case Ff:case rr:return{byteLength:2,components:1};case Ql:case eh:return{byteLength:2,components:4};case Ar:case jl:case fi:return{byteLength:4,components:1};case Uf:case Nf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function rm(){let n=null,e=!1,t=null,i=null;function r(s,o){t(s,o),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function Px(n){let e=new WeakMap;function t(a,c){let l=a.array,u=a.usage,f=l.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,l,u),a.onUploadCallback();let h;if(l instanceof Float32Array)h=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)h=n.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?h=n.HALF_FLOAT:h=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)h=n.SHORT;else if(l instanceof Uint32Array)h=n.UNSIGNED_INT;else if(l instanceof Int32Array)h=n.INT;else if(l instanceof Int8Array)h=n.BYTE;else if(l instanceof Uint8Array)h=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)h=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:h,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,c,l){let u=c.array,f=c.updateRanges;if(n.bindBuffer(l,a),f.length===0)n.bufferSubData(l,0,u);else{f.sort((h,g)=>h.start-g.start);let d=0;for(let h=1;h<f.length;h++){let g=f[d],x=f[h];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,f[d]=x)}f.length=d+1;for(let h=0,g=f.length;h<g;h++){let x=f[h];n.bufferSubData(l,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(n.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:r,remove:s,update:o}}var Lx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Dx=`#ifdef USE_ALPHAHASH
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
#endif`,Fx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ux=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Nx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Bx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Hx=`#ifdef USE_AOMAP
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
#endif`,Ox=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,kx=`#ifdef USE_BATCHING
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
#endif`,zx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Vx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Gx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Wx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Xx=`#ifdef USE_IRIDESCENCE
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
#endif`,qx=`#ifdef USE_BUMPMAP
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
#endif`,Yx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Zx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$x=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Kx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Jx=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,jx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Qx=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ev=`#if defined( USE_COLOR_ALPHA )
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
#endif`,tv=`#define PI 3.141592653589793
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
} // validated`,nv=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,iv=`vec3 transformedNormal = objectNormal;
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
#endif`,rv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,sv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ov=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,av=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,cv="gl_FragColor = linearToOutputTexel( gl_FragColor );",lv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,hv=`#ifdef USE_ENVMAP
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
#endif`,uv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,fv=`#ifdef USE_ENVMAP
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
#endif`,dv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,pv=`#ifdef USE_ENVMAP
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
#endif`,mv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,gv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,xv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,vv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,yv=`#ifdef USE_GRADIENTMAP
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
}`,_v=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,bv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Mv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ev=`uniform bool receiveShadow;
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
#endif`,wv=`#ifdef USE_ENVMAP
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
#endif`,Sv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Tv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Av=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Rv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Cv=`PhysicalMaterial material;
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
#endif`,Iv=`struct PhysicalMaterial {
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
}`,Pv=`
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
#endif`,Lv=`#if defined( RE_IndirectDiffuse )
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
#endif`,Dv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Fv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Uv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Nv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Hv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ov=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,kv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,zv=`#if defined( USE_POINTS_UV )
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
#endif`,Vv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Gv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Wv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Xv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,qv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yv=`#ifdef USE_MORPHTARGETS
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
#endif`,Zv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$v=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Kv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Jv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ey=`#ifdef USE_NORMALMAP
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
#endif`,ty=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ny=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,iy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ry=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,sy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,oy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ay=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,cy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ly=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,hy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,uy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,fy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,dy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,py=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,my=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,gy=`float getShadowMask() {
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
}`,xy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,vy=`#ifdef USE_SKINNING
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
#endif`,yy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,_y=`#ifdef USE_SKINNING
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
#endif`,by=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,My=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ey=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,wy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Sy=`#ifdef USE_TRANSMISSION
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
#endif`,Ty=`#ifdef USE_TRANSMISSION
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
#endif`,Ay=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ry=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Iy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Py=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ly=`uniform sampler2D t2D;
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
}`,Dy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fy=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Uy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ny=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,By=`#include <common>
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
}`,Hy=`#if DEPTH_PACKING == 3200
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
}`,Oy=`#define DISTANCE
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
}`,ky=`#define DISTANCE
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
}`,zy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Vy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gy=`uniform float scale;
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
}`,Wy=`uniform vec3 diffuse;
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
}`,Xy=`#include <common>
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
}`,qy=`uniform vec3 diffuse;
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
}`,Yy=`#define LAMBERT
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
}`,Zy=`#define LAMBERT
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
}`,$y=`#define MATCAP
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
}`,Ky=`#define MATCAP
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
}`,Jy=`#define NORMAL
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
}`,jy=`#define NORMAL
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
}`,Qy=`#define PHONG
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
}`,e_=`#define PHONG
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
}`,t_=`#define STANDARD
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
}`,n_=`#define STANDARD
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
}`,i_=`#define TOON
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
}`,r_=`#define TOON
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
}`,s_=`uniform float size;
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
}`,o_=`uniform vec3 diffuse;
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
}`,a_=`#include <common>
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
}`,c_=`uniform vec3 color;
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
}`,l_=`uniform float rotation;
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
}`,h_=`uniform vec3 diffuse;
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
}`,ct={alphahash_fragment:Lx,alphahash_pars_fragment:Dx,alphamap_fragment:Fx,alphamap_pars_fragment:Ux,alphatest_fragment:Nx,alphatest_pars_fragment:Bx,aomap_fragment:Hx,aomap_pars_fragment:Ox,batching_pars_vertex:kx,batching_vertex:zx,begin_vertex:Vx,beginnormal_vertex:Gx,bsdfs:Wx,iridescence_fragment:Xx,bumpmap_pars_fragment:qx,clipping_planes_fragment:Yx,clipping_planes_pars_fragment:Zx,clipping_planes_pars_vertex:$x,clipping_planes_vertex:Kx,color_fragment:Jx,color_pars_fragment:jx,color_pars_vertex:Qx,color_vertex:ev,common:tv,cube_uv_reflection_fragment:nv,defaultnormal_vertex:iv,displacementmap_pars_vertex:rv,displacementmap_vertex:sv,emissivemap_fragment:ov,emissivemap_pars_fragment:av,colorspace_fragment:cv,colorspace_pars_fragment:lv,envmap_fragment:hv,envmap_common_pars_fragment:uv,envmap_pars_fragment:fv,envmap_pars_vertex:dv,envmap_physical_pars_fragment:wv,envmap_vertex:pv,fog_vertex:mv,fog_pars_vertex:gv,fog_fragment:xv,fog_pars_fragment:vv,gradientmap_pars_fragment:yv,lightmap_pars_fragment:_v,lights_lambert_fragment:bv,lights_lambert_pars_fragment:Mv,lights_pars_begin:Ev,lights_toon_fragment:Sv,lights_toon_pars_fragment:Tv,lights_phong_fragment:Av,lights_phong_pars_fragment:Rv,lights_physical_fragment:Cv,lights_physical_pars_fragment:Iv,lights_fragment_begin:Pv,lights_fragment_maps:Lv,lights_fragment_end:Dv,logdepthbuf_fragment:Fv,logdepthbuf_pars_fragment:Uv,logdepthbuf_pars_vertex:Nv,logdepthbuf_vertex:Bv,map_fragment:Hv,map_pars_fragment:Ov,map_particle_fragment:kv,map_particle_pars_fragment:zv,metalnessmap_fragment:Vv,metalnessmap_pars_fragment:Gv,morphinstance_vertex:Wv,morphcolor_vertex:Xv,morphnormal_vertex:qv,morphtarget_pars_vertex:Yv,morphtarget_vertex:Zv,normal_fragment_begin:$v,normal_fragment_maps:Kv,normal_pars_fragment:Jv,normal_pars_vertex:jv,normal_vertex:Qv,normalmap_pars_fragment:ey,clearcoat_normal_fragment_begin:ty,clearcoat_normal_fragment_maps:ny,clearcoat_pars_fragment:iy,iridescence_pars_fragment:ry,opaque_fragment:sy,packing:oy,premultiplied_alpha_fragment:ay,project_vertex:cy,dithering_fragment:ly,dithering_pars_fragment:hy,roughnessmap_fragment:uy,roughnessmap_pars_fragment:fy,shadowmap_pars_fragment:dy,shadowmap_pars_vertex:py,shadowmap_vertex:my,shadowmask_pars_fragment:gy,skinbase_vertex:xy,skinning_pars_vertex:vy,skinning_vertex:yy,skinnormal_vertex:_y,specularmap_fragment:by,specularmap_pars_fragment:My,tonemapping_fragment:Ey,tonemapping_pars_fragment:wy,transmission_fragment:Sy,transmission_pars_fragment:Ty,uv_pars_fragment:Ay,uv_pars_vertex:Ry,uv_vertex:Cy,worldpos_vertex:Iy,background_vert:Py,background_frag:Ly,backgroundCube_vert:Dy,backgroundCube_frag:Fy,cube_vert:Uy,cube_frag:Ny,depth_vert:By,depth_frag:Hy,distanceRGBA_vert:Oy,distanceRGBA_frag:ky,equirect_vert:zy,equirect_frag:Vy,linedashed_vert:Gy,linedashed_frag:Wy,meshbasic_vert:Xy,meshbasic_frag:qy,meshlambert_vert:Yy,meshlambert_frag:Zy,meshmatcap_vert:$y,meshmatcap_frag:Ky,meshnormal_vert:Jy,meshnormal_frag:jy,meshphong_vert:Qy,meshphong_frag:e_,meshphysical_vert:t_,meshphysical_frag:n_,meshtoon_vert:i_,meshtoon_frag:r_,points_vert:s_,points_frag:o_,shadow_vert:a_,shadow_frag:c_,sprite_vert:l_,sprite_frag:h_},He={common:{diffuse:{value:new Le(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ht},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ht}},envmap:{envMap:{value:null},envMapRotation:{value:new ht},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ht},normalScale:{value:new be(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Le(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Le(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0},uvTransform:{value:new ht}},sprite:{diffuse:{value:new Le(16777215)},opacity:{value:1},center:{value:new be(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ht},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0}}},sr={basic:{uniforms:Hn([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.fog]),vertexShader:ct.meshbasic_vert,fragmentShader:ct.meshbasic_frag},lambert:{uniforms:Hn([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.fog,He.lights,{emissive:{value:new Le(0)}}]),vertexShader:ct.meshlambert_vert,fragmentShader:ct.meshlambert_frag},phong:{uniforms:Hn([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.fog,He.lights,{emissive:{value:new Le(0)},specular:{value:new Le(1118481)},shininess:{value:30}}]),vertexShader:ct.meshphong_vert,fragmentShader:ct.meshphong_frag},standard:{uniforms:Hn([He.common,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.roughnessmap,He.metalnessmap,He.fog,He.lights,{emissive:{value:new Le(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag},toon:{uniforms:Hn([He.common,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.gradientmap,He.fog,He.lights,{emissive:{value:new Le(0)}}]),vertexShader:ct.meshtoon_vert,fragmentShader:ct.meshtoon_frag},matcap:{uniforms:Hn([He.common,He.bumpmap,He.normalmap,He.displacementmap,He.fog,{matcap:{value:null}}]),vertexShader:ct.meshmatcap_vert,fragmentShader:ct.meshmatcap_frag},points:{uniforms:Hn([He.points,He.fog]),vertexShader:ct.points_vert,fragmentShader:ct.points_frag},dashed:{uniforms:Hn([He.common,He.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ct.linedashed_vert,fragmentShader:ct.linedashed_frag},depth:{uniforms:Hn([He.common,He.displacementmap]),vertexShader:ct.depth_vert,fragmentShader:ct.depth_frag},normal:{uniforms:Hn([He.common,He.bumpmap,He.normalmap,He.displacementmap,{opacity:{value:1}}]),vertexShader:ct.meshnormal_vert,fragmentShader:ct.meshnormal_frag},sprite:{uniforms:Hn([He.sprite,He.fog]),vertexShader:ct.sprite_vert,fragmentShader:ct.sprite_frag},background:{uniforms:{uvTransform:{value:new ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ct.background_vert,fragmentShader:ct.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ht}},vertexShader:ct.backgroundCube_vert,fragmentShader:ct.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ct.cube_vert,fragmentShader:ct.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ct.equirect_vert,fragmentShader:ct.equirect_frag},distanceRGBA:{uniforms:Hn([He.common,He.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ct.distanceRGBA_vert,fragmentShader:ct.distanceRGBA_frag},shadow:{uniforms:Hn([He.lights,He.fog,{color:{value:new Le(0)},opacity:{value:1}}]),vertexShader:ct.shadow_vert,fragmentShader:ct.shadow_frag}};sr.physical={uniforms:Hn([sr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ht},clearcoatNormalScale:{value:new be(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ht},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ht},sheen:{value:0},sheenColor:{value:new Le(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ht},transmissionSamplerSize:{value:new be},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ht},attenuationDistance:{value:0},attenuationColor:{value:new Le(0)},specularColor:{value:new Le(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ht},anisotropyVector:{value:new be},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ht}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag};var Fh={r:0,b:0,g:0},zs=new mn,u_=new ze;function f_(n,e,t,i,r,s,o){let a=new Le(0),c=s===!0?0:1,l,u,f=null,d=0,h=null;function g(y){let v=y.isScene===!0?y.background:null;return v&&v.isTexture&&(v=(y.backgroundBlurriness>0?t:e).get(v)),v}function x(y){let v=!1,M=g(y);M===null?p(a,c):M&&M.isColor&&(p(M,1),v=!0);let E=n.xr.getEnvironmentBlendMode();E==="additive"?i.buffers.color.setClear(0,0,0,1,o):E==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(y,v){let M=g(v);M&&(M.isCubeTexture||M.mapping===Qa)?(u===void 0&&(u=new Oe(new at(1,1,1),new yt({name:"BackgroundCubeMaterial",uniforms:ks(sr.backgroundCube.uniforms),vertexShader:sr.backgroundCube.vertexShader,fragmentShader:sr.backgroundCube.fragmentShader,side:an,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(E,R,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),zs.copy(v.backgroundRotation),zs.x*=-1,zs.y*=-1,zs.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(zs.y*=-1,zs.z*=-1),u.material.uniforms.envMap.value=M,u.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(u_.makeRotationFromEuler(zs)),u.material.toneMapped=xt.getTransfer(M.colorSpace)!==Et,(f!==M||d!==M.version||h!==n.toneMapping)&&(u.material.needsUpdate=!0,f=M,d=M.version,h=n.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new Oe(new vt(2,2),new yt({name:"BackgroundMaterial",uniforms:ks(sr.background.uniforms),vertexShader:sr.background.vertexShader,fragmentShader:sr.background.fragmentShader,side:br,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=xt.getTransfer(M.colorSpace)!==Et,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(f!==M||d!==M.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,f=M,d=M.version,h=n.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,v){y.getRGB(Fh,Gf(n)),i.buffers.color.setClear(Fh.r,Fh.g,Fh.b,v,o)}function _(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,v=1){a.set(y),c=v,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,p(a,c)},render:x,addToRenderList:m,dispose:_}}function d_(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=d(null),s=r,o=!1;function a(b,w,T,C,I){let L=!1,F=f(C,T,w);s!==F&&(s=F,l(s.object)),L=h(b,C,T,I),L&&g(b,C,T,I),I!==null&&e.update(I,n.ELEMENT_ARRAY_BUFFER),(L||o)&&(o=!1,v(b,w,T,C),I!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(I).buffer))}function c(){return n.createVertexArray()}function l(b){return n.bindVertexArray(b)}function u(b){return n.deleteVertexArray(b)}function f(b,w,T){let C=T.wireframe===!0,I=i[b.id];I===void 0&&(I={},i[b.id]=I);let L=I[w.id];L===void 0&&(L={},I[w.id]=L);let F=L[C];return F===void 0&&(F=d(c()),L[C]=F),F}function d(b){let w=[],T=[],C=[];for(let I=0;I<t;I++)w[I]=0,T[I]=0,C[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:T,attributeDivisors:C,object:b,attributes:{},index:null}}function h(b,w,T,C){let I=s.attributes,L=w.attributes,F=0,z=T.getAttributes();for(let D in z)if(z[D].location>=0){let N=I[D],H=L[D];if(H===void 0&&(D==="instanceMatrix"&&b.instanceMatrix&&(H=b.instanceMatrix),D==="instanceColor"&&b.instanceColor&&(H=b.instanceColor)),N===void 0||N.attribute!==H||H&&N.data!==H.data)return!0;F++}return s.attributesNum!==F||s.index!==C}function g(b,w,T,C){let I={},L=w.attributes,F=0,z=T.getAttributes();for(let D in z)if(z[D].location>=0){let N=L[D];N===void 0&&(D==="instanceMatrix"&&b.instanceMatrix&&(N=b.instanceMatrix),D==="instanceColor"&&b.instanceColor&&(N=b.instanceColor));let H={};H.attribute=N,N&&N.data&&(H.data=N.data),I[D]=H,F++}s.attributes=I,s.attributesNum=F,s.index=C}function x(){let b=s.newAttributes;for(let w=0,T=b.length;w<T;w++)b[w]=0}function m(b){p(b,0)}function p(b,w){let T=s.newAttributes,C=s.enabledAttributes,I=s.attributeDivisors;T[b]=1,C[b]===0&&(n.enableVertexAttribArray(b),C[b]=1),I[b]!==w&&(n.vertexAttribDivisor(b,w),I[b]=w)}function _(){let b=s.newAttributes,w=s.enabledAttributes;for(let T=0,C=w.length;T<C;T++)w[T]!==b[T]&&(n.disableVertexAttribArray(T),w[T]=0)}function y(b,w,T,C,I,L,F){F===!0?n.vertexAttribIPointer(b,w,T,I,L):n.vertexAttribPointer(b,w,T,C,I,L)}function v(b,w,T,C){x();let I=C.attributes,L=T.getAttributes(),F=w.defaultAttributeValues;for(let z in L){let D=L[z];if(D.location>=0){let V=I[z];if(V===void 0&&(z==="instanceMatrix"&&b.instanceMatrix&&(V=b.instanceMatrix),z==="instanceColor"&&b.instanceColor&&(V=b.instanceColor)),V!==void 0){let N=V.normalized,H=V.itemSize,$=e.get(V);if($===void 0)continue;let j=$.buffer,se=$.type,ce=$.bytesPerElement,J=se===n.INT||se===n.UNSIGNED_INT||V.gpuType===jl;if(V.isInterleavedBufferAttribute){let Z=V.data,ge=Z.stride,Te=V.offset;if(Z.isInstancedInterleavedBuffer){for(let we=0;we<D.locationSize;we++)p(D.location+we,Z.meshPerAttribute);b.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let we=0;we<D.locationSize;we++)m(D.location+we);n.bindBuffer(n.ARRAY_BUFFER,j);for(let we=0;we<D.locationSize;we++)y(D.location+we,H/D.locationSize,se,N,ge*ce,(Te+H/D.locationSize*we)*ce,J)}else{if(V.isInstancedBufferAttribute){for(let Z=0;Z<D.locationSize;Z++)p(D.location+Z,V.meshPerAttribute);b.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let Z=0;Z<D.locationSize;Z++)m(D.location+Z);n.bindBuffer(n.ARRAY_BUFFER,j);for(let Z=0;Z<D.locationSize;Z++)y(D.location+Z,H/D.locationSize,se,N,H*ce,H/D.locationSize*Z*ce,J)}}else if(F!==void 0){let N=F[z];if(N!==void 0)switch(N.length){case 2:n.vertexAttrib2fv(D.location,N);break;case 3:n.vertexAttrib3fv(D.location,N);break;case 4:n.vertexAttrib4fv(D.location,N);break;default:n.vertexAttrib1fv(D.location,N)}}}}_()}function M(){A();for(let b in i){let w=i[b];for(let T in w){let C=w[T];for(let I in C)u(C[I].object),delete C[I];delete w[T]}delete i[b]}}function E(b){if(i[b.id]===void 0)return;let w=i[b.id];for(let T in w){let C=w[T];for(let I in C)u(C[I].object),delete C[I];delete w[T]}delete i[b.id]}function R(b){for(let w in i){let T=i[w];if(T[b.id]===void 0)continue;let C=T[b.id];for(let I in C)u(C[I].object),delete C[I];delete T[b.id]}}function A(){S(),o=!0,s!==r&&(s=r,l(s.object))}function S(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:A,resetDefaultState:S,dispose:M,releaseStatesOfGeometry:E,releaseStatesOfProgram:R,initAttributes:x,enableAttribute:m,disableUnusedAttributes:_}}function p_(n,e,t){let i;function r(l){i=l}function s(l,u){n.drawArrays(i,l,u),t.update(u,i,1)}function o(l,u,f){f!==0&&(n.drawArraysInstanced(i,l,u,f),t.update(u,i,f))}function a(l,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,f);let h=0;for(let g=0;g<f;g++)h+=u[g];t.update(h,i,1)}function c(l,u,f,d){if(f===0)return;let h=e.get("WEBGL_multi_draw");if(h===null)for(let g=0;g<l.length;g++)o(l[g],u[g],d[g]);else{h.multiDrawArraysInstancedWEBGL(i,l,0,u,0,d,0,f);let g=0;for(let x=0;x<f;x++)g+=u[x]*d[x];t.update(g,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function m_(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(R){return!(R!==Qn&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(R){let A=R===rr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==gi&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==fi&&!A)}function c(R){if(R==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let f=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),y=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),M=g>0,E=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:h,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:v,vertexTextures:M,maxSamples:E}}function g_(n){let e=this,t=null,i=0,r=!1,s=!1,o=new Mi,a=new ht,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let h=f.length!==0||d||i!==0||r;return r=d,i=f.length,h},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,d){t=u(f,d,0)},this.setState=function(f,d,h){let g=f.clippingPlanes,x=f.clipIntersection,m=f.clipShadows,p=n.get(f);if(!r||g===null||g.length===0||s&&!m)s?u(null):l();else{let _=s?0:i,y=_*4,v=p.clippingState||null;c.value=v,v=u(g,d,y,h);for(let M=0;M!==y;++M)v[M]=t[M];p.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(f,d,h,g){let x=f!==null?f.length:0,m=null;if(x!==0){if(m=c.value,g!==!0||m===null){let p=h+x*4,_=d.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,v=h;y!==x;++y,v+=4)o.copy(f[y]).applyMatrix4(_,a),o.normal.toArray(m,v),m[v+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function x_(n){let e=new WeakMap;function t(o,a){return a===$l?o.mapping=Ns:a===Kl&&(o.mapping=Bs),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===$l||a===Kl)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new xl(c.height);return l.fromEquirectangularTexture(n,o),e.set(o,l),o.addEventListener("dispose",r),t(l.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}var zo=4,U0=[.125,.215,.35,.446,.526,.582],Ws=20,Zf=new Ds,N0=new Le,$f=null,Kf=0,Jf=0,jf=!1,Gs=(1+Math.sqrt(5))/2,ko=1/Gs,B0=[new k(-Gs,ko,0),new k(Gs,ko,0),new k(-ko,0,Gs),new k(ko,0,Gs),new k(0,Gs,-ko),new k(0,Gs,ko),new k(-1,1,-1),new k(1,1,-1),new k(-1,1,1),new k(1,1,1)],v_=new k,Go=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100,s={}){let{size:o=256,position:a=v_}=s;$f=this._renderer.getRenderTarget(),Kf=this._renderer.getActiveCubeFace(),Jf=this._renderer.getActiveMipmapLevel(),jf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,r,c,a),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=k0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=O0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget($f,Kf,Jf),this._renderer.xr.enabled=jf,e.scissorTest=!1,Uh(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ns||e.mapping===Bs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),$f=this._renderer.getRenderTarget(),Kf=this._renderer.getActiveCubeFace(),Jf=this._renderer.getActiveMipmapLevel(),jf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:St,minFilter:St,generateMipmaps:!1,type:rr,format:Qn,colorSpace:ws,depthBuffer:!1},r=H0(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=H0(e,t,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=y_(s)),this._blurMaterial=__(s,e,t)}return r}_compileMaterial(e){let t=new Oe(this._lodPlanes[0],e);this._renderer.compile(t,Zf)}_sceneToCubeUV(e,t,i,r,s){let c=new Yt(90,1,t,i),l=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,d=f.autoClear,h=f.toneMapping;f.getClearColor(N0),f.toneMapping=Tr,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(r),f.clearDepth(),f.setRenderTarget(null));let x=new Jt({name:"PMREM.Background",side:an,depthWrite:!1,depthTest:!1}),m=new Oe(new at,x),p=!1,_=e.background;_?_.isColor&&(x.color.copy(_),e.background=null,p=!0):(x.color.copy(N0),p=!0);for(let y=0;y<6;y++){let v=y%3;v===0?(c.up.set(0,l[y],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+u[y],s.y,s.z)):v===1?(c.up.set(0,0,l[y]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+u[y],s.z)):(c.up.set(0,l[y],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+u[y]));let M=this._cubeSize;Uh(r,v*M,y>2?M:0,M,M),f.setRenderTarget(r),p&&f.render(m,c),f.render(e,c)}m.geometry.dispose(),m.material.dispose(),f.toneMapping=h,f.autoClear=d,e.background=_}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===Ns||e.mapping===Bs;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=k0()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=O0());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new Oe(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let c=this._cubeSize;Uh(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(o,Zf)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=B0[(r-s-1)%B0.length];this._blur(e,s-1,s,o,a)}t.autoClear=i}_blur(e,t,i,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,r,"latitudinal",s),this._halfBlur(o,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,f=new Oe(this._lodPlanes[r],l),d=l.uniforms,h=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*h):2*Math.PI/(2*Ws-1),x=s/g,m=isFinite(s)?1+Math.floor(u*x):Ws;m>Ws&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ws}`);let p=[],_=0;for(let R=0;R<Ws;++R){let A=R/x,S=Math.exp(-A*A/2);p.push(S),R===0?_+=S:R<m&&(_+=2*S)}for(let R=0;R<p.length;R++)p[R]=p[R]/_;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:y}=this;d.dTheta.value=g,d.mipInt.value=y-i;let v=this._sizeLods[r],M=3*v*(r>y-zo?r-y+zo:0),E=4*(this._cubeSize-v);Uh(t,M,E,3*v,2*v),c.setRenderTarget(t),c.render(f,Zf)}};function y_(n){let e=[],t=[],i=[],r=n,s=n-zo+1+U0.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);t.push(a);let c=1/a;o>n-zo?c=U0[o-n+zo-1]:o===0&&(c=0),i.push(c);let l=1/(a-2),u=-l,f=1+l,d=[u,u,f,u,f,f,u,u,f,f,u,f],h=6,g=6,x=3,m=2,p=1,_=new Float32Array(x*g*h),y=new Float32Array(m*g*h),v=new Float32Array(p*g*h);for(let E=0;E<h;E++){let R=E%3*2/3-1,A=E>2?0:-1,S=[R,A,0,R+2/3,A,0,R+2/3,A+1,0,R,A,0,R+2/3,A+1,0,R,A+1,0];_.set(S,x*g*E),y.set(d,m*g*E);let b=[E,E,E,E,E,E];v.set(b,p*g*E)}let M=new $e;M.setAttribute("position",new Je(_,x)),M.setAttribute("uv",new Je(y,m)),M.setAttribute("faceIndex",new Je(v,p)),e.push(M),r>zo&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function H0(n,e,t){let i=new Kt(n,e,t);return i.texture.mapping=Qa,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Uh(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function __(n,e,t){let i=new Float32Array(Ws),r=new k(0,1,0);return new yt({name:"SphericalGaussianBlur",defines:{n:Ws,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:cd(),fragmentShader:`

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
		`,blending:mi,depthTest:!1,depthWrite:!1})}function O0(){return new yt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:cd(),fragmentShader:`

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
		`,blending:mi,depthTest:!1,depthWrite:!1})}function k0(){return new yt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:cd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:mi,depthTest:!1,depthWrite:!1})}function cd(){return`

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
	`}function b_(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let c=a.mapping,l=c===$l||c===Kl,u=c===Ns||c===Bs;if(l||u){let f=e.get(a),d=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new Go(n)),f=l?t.fromEquirectangular(a,f):t.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),f.texture;if(f!==void 0)return f.texture;{let h=a.image;return l&&h&&h.height>0||u&&h&&r(h)?(t===null&&(t=new Go(n)),f=l?t.fromEquirectangular(a):t.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),a.addEventListener("dispose",s),f.texture):null}}}return a}function r(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function s(a){let c=a.target;c.removeEventListener("dispose",s);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function M_(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&Ro("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function E_(n,e,t,i){let r={},s=new WeakMap;function o(f){let d=f.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete r[d.id];let h=s.get(d);h&&(e.remove(h),s.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(f,d){return r[d.id]===!0||(d.addEventListener("dispose",o),r[d.id]=!0,t.memory.geometries++),d}function c(f){let d=f.attributes;for(let h in d)e.update(d[h],n.ARRAY_BUFFER)}function l(f){let d=[],h=f.index,g=f.attributes.position,x=0;if(h!==null){let _=h.array;x=h.version;for(let y=0,v=_.length;y<v;y+=3){let M=_[y+0],E=_[y+1],R=_[y+2];d.push(M,E,E,R,R,M)}}else if(g!==void 0){let _=g.array;x=g.version;for(let y=0,v=_.length/3-1;y<v;y+=3){let M=y+0,E=y+1,R=y+2;d.push(M,E,E,R,R,M)}}else return;let m=new(Vf(d)?Oa:Ha)(d,1);m.version=x;let p=s.get(f);p&&e.remove(p),s.set(f,m)}function u(f){let d=s.get(f);if(d){let h=f.index;h!==null&&d.version<h.version&&l(f)}else l(f);return s.get(f)}return{get:a,update:c,getWireframeAttribute:u}}function w_(n,e,t){let i;function r(d){i=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function c(d,h){n.drawElements(i,h,s,d*o),t.update(h,i,1)}function l(d,h,g){g!==0&&(n.drawElementsInstanced(i,h,s,d*o,g),t.update(h,i,g))}function u(d,h,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,s,d,0,g);let m=0;for(let p=0;p<g;p++)m+=h[p];t.update(m,i,1)}function f(d,h,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)l(d[p]/o,h[p],x[p]);else{m.multiDrawElementsInstancedWEBGL(i,h,0,s,d,0,x,0,g);let p=0;for(let _=0;_<g;_++)p+=h[_]*x[_];t.update(p,i,1)}}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function S_(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function T_(n,e,t){let i=new WeakMap,r=new rt;function s(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0,d=i.get(a);if(d===void 0||d.count!==f){let S=function(){R.dispose(),i.delete(a),a.removeEventListener("dispose",S)};d!==void 0&&d.texture.dispose();let h=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],y=0;h===!0&&(y=1),g===!0&&(y=2),x===!0&&(y=3);let v=a.attributes.position.count*y,M=1;v>e.maxTextureSize&&(M=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let E=new Float32Array(v*M*4*f),R=new Fa(E,v,M,f);R.type=fi,R.needsUpdate=!0;let A=y*4;for(let b=0;b<f;b++){let w=m[b],T=p[b],C=_[b],I=v*M*4*b;for(let L=0;L<w.count;L++){let F=L*A;h===!0&&(r.fromBufferAttribute(w,L),E[I+F+0]=r.x,E[I+F+1]=r.y,E[I+F+2]=r.z,E[I+F+3]=0),g===!0&&(r.fromBufferAttribute(T,L),E[I+F+4]=r.x,E[I+F+5]=r.y,E[I+F+6]=r.z,E[I+F+7]=0),x===!0&&(r.fromBufferAttribute(C,L),E[I+F+8]=r.x,E[I+F+9]=r.y,E[I+F+10]=r.z,E[I+F+11]=C.itemSize===4?r.w:1)}}d={count:f,texture:R,size:new be(v,M)},i.set(a,d),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let h=0;for(let x=0;x<l.length;x++)h+=l[x];let g=a.morphTargetsRelative?1:1-h;c.getUniforms().setValue(n,"morphTargetBaseInfluence",g),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:s}}function A_(n,e,t,i){let r=new WeakMap;function s(c){let l=i.render.frame,u=c.geometry,f=e.get(c,u);if(r.get(f)!==l&&(e.update(f),r.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==l&&(d.update(),r.set(d,l))}return f}function o(){r=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:o}}var sm=new Gn,z0=new Va(1,1),om=new Fa,am=new Ua,cm=new ka,V0=[],G0=[],W0=new Float32Array(16),X0=new Float32Array(9),q0=new Float32Array(4);function Wo(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=V0[r];if(s===void 0&&(s=new Float32Array(r),V0[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function cn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function ln(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Hh(n,e){let t=G0[e];t===void 0&&(t=new Int32Array(e),G0[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function R_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function C_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;n.uniform2fv(this.addr,e),ln(t,e)}}function I_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(cn(t,e))return;n.uniform3fv(this.addr,e),ln(t,e)}}function P_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;n.uniform4fv(this.addr,e),ln(t,e)}}function L_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(cn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),ln(t,e)}else{if(cn(t,i))return;q0.set(i),n.uniformMatrix2fv(this.addr,!1,q0),ln(t,i)}}function D_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(cn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),ln(t,e)}else{if(cn(t,i))return;X0.set(i),n.uniformMatrix3fv(this.addr,!1,X0),ln(t,i)}}function F_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(cn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),ln(t,e)}else{if(cn(t,i))return;W0.set(i),n.uniformMatrix4fv(this.addr,!1,W0),ln(t,i)}}function U_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function N_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;n.uniform2iv(this.addr,e),ln(t,e)}}function B_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(cn(t,e))return;n.uniform3iv(this.addr,e),ln(t,e)}}function H_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;n.uniform4iv(this.addr,e),ln(t,e)}}function O_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function k_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;n.uniform2uiv(this.addr,e),ln(t,e)}}function z_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(cn(t,e))return;n.uniform3uiv(this.addr,e),ln(t,e)}}function V_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;n.uniform4uiv(this.addr,e),ln(t,e)}}function G_(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(z0.compareFunction=Of,s=z0):s=sm,t.setTexture2D(e||s,r)}function W_(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||am,r)}function X_(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||cm,r)}function q_(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||om,r)}function Y_(n){switch(n){case 5126:return R_;case 35664:return C_;case 35665:return I_;case 35666:return P_;case 35674:return L_;case 35675:return D_;case 35676:return F_;case 5124:case 35670:return U_;case 35667:case 35671:return N_;case 35668:case 35672:return B_;case 35669:case 35673:return H_;case 5125:return O_;case 36294:return k_;case 36295:return z_;case 36296:return V_;case 35678:case 36198:case 36298:case 36306:case 35682:return G_;case 35679:case 36299:case 36307:return W_;case 35680:case 36300:case 36308:case 36293:return X_;case 36289:case 36303:case 36311:case 36292:return q_}}function Z_(n,e){n.uniform1fv(this.addr,e)}function $_(n,e){let t=Wo(e,this.size,2);n.uniform2fv(this.addr,t)}function K_(n,e){let t=Wo(e,this.size,3);n.uniform3fv(this.addr,t)}function J_(n,e){let t=Wo(e,this.size,4);n.uniform4fv(this.addr,t)}function j_(n,e){let t=Wo(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Q_(n,e){let t=Wo(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function eb(n,e){let t=Wo(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function tb(n,e){n.uniform1iv(this.addr,e)}function nb(n,e){n.uniform2iv(this.addr,e)}function ib(n,e){n.uniform3iv(this.addr,e)}function rb(n,e){n.uniform4iv(this.addr,e)}function sb(n,e){n.uniform1uiv(this.addr,e)}function ob(n,e){n.uniform2uiv(this.addr,e)}function ab(n,e){n.uniform3uiv(this.addr,e)}function cb(n,e){n.uniform4uiv(this.addr,e)}function lb(n,e,t){let i=this.cache,r=e.length,s=Hh(t,r);cn(i,s)||(n.uniform1iv(this.addr,s),ln(i,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||sm,s[o])}function hb(n,e,t){let i=this.cache,r=e.length,s=Hh(t,r);cn(i,s)||(n.uniform1iv(this.addr,s),ln(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||am,s[o])}function ub(n,e,t){let i=this.cache,r=e.length,s=Hh(t,r);cn(i,s)||(n.uniform1iv(this.addr,s),ln(i,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||cm,s[o])}function fb(n,e,t){let i=this.cache,r=e.length,s=Hh(t,r);cn(i,s)||(n.uniform1iv(this.addr,s),ln(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||om,s[o])}function db(n){switch(n){case 5126:return Z_;case 35664:return $_;case 35665:return K_;case 35666:return J_;case 35674:return j_;case 35675:return Q_;case 35676:return eb;case 5124:case 35670:return tb;case 35667:case 35671:return nb;case 35668:case 35672:return ib;case 35669:case 35673:return rb;case 5125:return sb;case 36294:return ob;case 36295:return ab;case 36296:return cb;case 35678:case 36198:case 36298:case 36306:case 35682:return lb;case 35679:case 36299:case 36307:return hb;case 35680:case 36300:case 36308:case 36293:return ub;case 36289:case 36303:case 36311:case 36292:return fb}}var ed=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Y_(t.type)}},td=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=db(t.type)}},nd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],i)}}},Qf=/(\w+)(\])?(\[|\.)?/g;function Y0(n,e){n.seq.push(e),n.map[e.id]=e}function pb(n,e,t){let i=n.name,r=i.length;for(Qf.lastIndex=0;;){let s=Qf.exec(i),o=Qf.lastIndex,a=s[1],c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){Y0(t,l===void 0?new ed(a,n,e):new td(a,n,e));break}else{let f=t.map[a];f===void 0&&(f=new nd(a),Y0(t,f)),t=f}}}var Vo=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);pb(s,o,this)}}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],c=i[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&i.push(o)}return i}};function Z0(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var mb=37297,gb=0;function xb(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var $0=new ht;function vb(n){xt._getMatrix($0,xt.workingColorSpace,n);let e=`mat3( ${$0.elements.map(t=>t.toFixed(4))} )`;switch(xt.getTransfer(n)){case Pa:return[e,"LinearTransferOETF"];case Et:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function K0(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+xb(n.getShaderSource(e),a)}else return s}function yb(n,e){let t=vb(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function _b(n,e){let t;switch(e){case u0:t="Linear";break;case f0:t="Reinhard";break;case d0:t="Cineon";break;case p0:t="ACESFilmic";break;case Zl:t="AgX";break;case g0:t="Neutral";break;case m0:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Nh=new k;function bb(){xt.getLuminanceCoefficients(Nh);let n=Nh.x.toFixed(4),e=Nh.y.toFixed(4),t=Nh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Mb(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ac).join(`
`)}function Eb(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function wb(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),o=s.name,a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function ac(n){return n!==""}function J0(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function j0(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Sb=/^[ \t]*#include +<([\w\d./]+)>/gm;function id(n){return n.replace(Sb,Ab)}var Tb=new Map;function Ab(n,e){let t=ct[e];if(t===void 0){let i=Tb.get(e);if(i!==void 0)t=ct[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return id(t)}var Rb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Q0(n){return n.replace(Rb,Cb)}function Cb(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function em(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function Ib(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Cf?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Nl?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===ir&&(e="SHADOWMAP_TYPE_VSM"),e}function Pb(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Ns:case Bs:e="ENVMAP_TYPE_CUBE";break;case Qa:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Lb(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Bs:e="ENVMAP_MODE_REFRACTION";break}return e}function Db(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Yl:e="ENVMAP_BLENDING_MULTIPLY";break;case l0:e="ENVMAP_BLENDING_MIX";break;case h0:e="ENVMAP_BLENDING_ADD";break}return e}function Fb(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Ub(n,e,t,i){let r=n.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,c=Ib(t),l=Pb(t),u=Lb(t),f=Db(t),d=Fb(t),h=Mb(t),g=Eb(s),x=r.createProgram(),m,p,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ac).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(ac).join(`
`),p.length>0&&(p+=`
`)):(m=[em(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ac).join(`
`),p=[em(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Tr?"#define TONE_MAPPING":"",t.toneMapping!==Tr?ct.tonemapping_pars_fragment:"",t.toneMapping!==Tr?_b("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ct.colorspace_pars_fragment,yb("linearToOutputTexel",t.outputColorSpace),bb(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ac).join(`
`)),o=id(o),o=J0(o,t),o=j0(o,t),a=id(a),a=J0(a,t),a=j0(a,t),o=Q0(o),a=Q0(a),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===kf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===kf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=_+m+o,v=_+p+a,M=Z0(r,r.VERTEX_SHADER,y),E=Z0(r,r.FRAGMENT_SHADER,v);r.attachShader(x,M),r.attachShader(x,E),t.index0AttributeName!==void 0?r.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function R(w){if(n.debug.checkShaderErrors){let T=r.getProgramInfoLog(x)||"",C=r.getShaderInfoLog(M)||"",I=r.getShaderInfoLog(E)||"",L=T.trim(),F=C.trim(),z=I.trim(),D=!0,V=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(D=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,x,M,E);else{let N=K0(r,M,"vertex"),H=K0(r,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+L+`
`+N+`
`+H)}else L!==""?console.warn("THREE.WebGLProgram: Program Info Log:",L):(F===""||z==="")&&(V=!1);V&&(w.diagnostics={runnable:D,programLog:L,vertexShader:{log:F,prefix:m},fragmentShader:{log:z,prefix:p}})}r.deleteShader(M),r.deleteShader(E),A=new Vo(r,x),S=wb(r,x)}let A;this.getUniforms=function(){return A===void 0&&R(this),A};let S;this.getAttributes=function(){return S===void 0&&R(this),S};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=r.getProgramParameter(x,mb)),b},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=gb++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=M,this.fragmentShader=E,this}var Nb=0,rd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new sd(e),t.set(e,i)),i}},sd=class{constructor(e){this.id=Nb++,this.code=e,this.usedTimes=0}};function Bb(n,e,t,i,r,s,o){let a=new Ba,c=new rd,l=new Set,u=[],f=r.logarithmicDepthBuffer,d=r.vertexTextures,h=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return l.add(S),S===0?"uv":`uv${S}`}function m(S,b,w,T,C){let I=T.fog,L=C.geometry,F=S.isMeshStandardMaterial?T.environment:null,z=(S.isMeshStandardMaterial?t:e).get(S.envMap||F),D=z&&z.mapping===Qa?z.image.height:null,V=g[S.type];S.precision!==null&&(h=r.getMaxPrecision(S.precision),h!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",h,"instead."));let N=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,H=N!==void 0?N.length:0,$=0;L.morphAttributes.position!==void 0&&($=1),L.morphAttributes.normal!==void 0&&($=2),L.morphAttributes.color!==void 0&&($=3);let j,se,ce,J;if(V){let Ke=sr[V];j=Ke.vertexShader,se=Ke.fragmentShader}else j=S.vertexShader,se=S.fragmentShader,c.update(S),ce=c.getVertexShaderID(S),J=c.getFragmentShaderID(S);let Z=n.getRenderTarget(),ge=n.state.buffers.depth.getReversed(),Te=C.isInstancedMesh===!0,we=C.isBatchedMesh===!0,De=!!S.map,Xe=!!S.matcap,B=!!z,q=!!S.aoMap,G=!!S.lightMap,K=!!S.bumpMap,X=!!S.normalMap,te=!!S.displacementMap,ie=!!S.emissiveMap,oe=!!S.metalnessMap,pe=!!S.roughnessMap,_e=S.anisotropy>0,U=S.clearcoat>0,P=S.dispersion>0,W=S.iridescence>0,Q=S.sheen>0,ue=S.transmission>0,Y=_e&&!!S.anisotropyMap,me=U&&!!S.clearcoatMap,fe=U&&!!S.clearcoatNormalMap,ae=U&&!!S.clearcoatRoughnessMap,re=W&&!!S.iridescenceMap,ne=W&&!!S.iridescenceThicknessMap,de=Q&&!!S.sheenColorMap,ve=Q&&!!S.sheenRoughnessMap,Re=!!S.specularMap,Ae=!!S.specularColorMap,Ne=!!S.specularIntensityMap,ee=ue&&!!S.transmissionMap,Me=ue&&!!S.thicknessMap,Ce=!!S.gradientMap,Be=!!S.alphaMap,Se=S.alphaTest>0,Ee=!!S.alphaHash,Pe=!!S.extensions,Ue=Tr;S.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(Ue=n.toneMapping);let qe={shaderID:V,shaderType:S.type,shaderName:S.name,vertexShader:j,fragmentShader:se,defines:S.defines,customVertexShaderID:ce,customFragmentShaderID:J,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:h,batching:we,batchingColor:we&&C._colorsTexture!==null,instancing:Te,instancingColor:Te&&C.instanceColor!==null,instancingMorph:Te&&C.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:Z===null?n.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:ws,alphaToCoverage:!!S.alphaToCoverage,map:De,matcap:Xe,envMap:B,envMapMode:B&&z.mapping,envMapCubeUVHeight:D,aoMap:q,lightMap:G,bumpMap:K,normalMap:X,displacementMap:d&&te,emissiveMap:ie,normalMapObjectSpace:X&&S.normalMapType===y0,normalMapTangentSpace:X&&S.normalMapType===Lh,metalnessMap:oe,roughnessMap:pe,anisotropy:_e,anisotropyMap:Y,clearcoat:U,clearcoatMap:me,clearcoatNormalMap:fe,clearcoatRoughnessMap:ae,dispersion:P,iridescence:W,iridescenceMap:re,iridescenceThicknessMap:ne,sheen:Q,sheenColorMap:de,sheenRoughnessMap:ve,specularMap:Re,specularColorMap:Ae,specularIntensityMap:Ne,transmission:ue,transmissionMap:ee,thicknessMap:Me,gradientMap:Ce,opaque:S.transparent===!1&&S.blending===Mr&&S.alphaToCoverage===!1,alphaMap:Be,alphaTest:Se,alphaHash:Ee,combine:S.combine,mapUv:De&&x(S.map.channel),aoMapUv:q&&x(S.aoMap.channel),lightMapUv:G&&x(S.lightMap.channel),bumpMapUv:K&&x(S.bumpMap.channel),normalMapUv:X&&x(S.normalMap.channel),displacementMapUv:te&&x(S.displacementMap.channel),emissiveMapUv:ie&&x(S.emissiveMap.channel),metalnessMapUv:oe&&x(S.metalnessMap.channel),roughnessMapUv:pe&&x(S.roughnessMap.channel),anisotropyMapUv:Y&&x(S.anisotropyMap.channel),clearcoatMapUv:me&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:fe&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ae&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:re&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:ne&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:de&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:ve&&x(S.sheenRoughnessMap.channel),specularMapUv:Re&&x(S.specularMap.channel),specularColorMapUv:Ae&&x(S.specularColorMap.channel),specularIntensityMapUv:Ne&&x(S.specularIntensityMap.channel),transmissionMapUv:ee&&x(S.transmissionMap.channel),thicknessMapUv:Me&&x(S.thicknessMap.channel),alphaMapUv:Be&&x(S.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(X||_e),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!L.attributes.uv&&(De||Be),fog:!!I,useFog:S.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ge,skinning:C.isSkinnedMesh===!0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:H,morphTextureStride:$,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&w.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ue,decodeVideoTexture:De&&S.map.isVideoTexture===!0&&xt.getTransfer(S.map.colorSpace)===Et,decodeVideoTextureEmissive:ie&&S.emissiveMap.isVideoTexture===!0&&xt.getTransfer(S.emissiveMap.colorSpace)===Et,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===rn,flipSided:S.side===an,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Pe&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Pe&&S.extensions.multiDraw===!0||we)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return qe.vertexUv1s=l.has(1),qe.vertexUv2s=l.has(2),qe.vertexUv3s=l.has(3),l.clear(),qe}function p(S){let b=[];if(S.shaderID?b.push(S.shaderID):(b.push(S.customVertexShaderID),b.push(S.customFragmentShaderID)),S.defines!==void 0)for(let w in S.defines)b.push(w),b.push(S.defines[w]);return S.isRawShaderMaterial===!1&&(_(b,S),y(b,S),b.push(n.outputColorSpace)),b.push(S.customProgramCacheKey),b.join()}function _(S,b){S.push(b.precision),S.push(b.outputColorSpace),S.push(b.envMapMode),S.push(b.envMapCubeUVHeight),S.push(b.mapUv),S.push(b.alphaMapUv),S.push(b.lightMapUv),S.push(b.aoMapUv),S.push(b.bumpMapUv),S.push(b.normalMapUv),S.push(b.displacementMapUv),S.push(b.emissiveMapUv),S.push(b.metalnessMapUv),S.push(b.roughnessMapUv),S.push(b.anisotropyMapUv),S.push(b.clearcoatMapUv),S.push(b.clearcoatNormalMapUv),S.push(b.clearcoatRoughnessMapUv),S.push(b.iridescenceMapUv),S.push(b.iridescenceThicknessMapUv),S.push(b.sheenColorMapUv),S.push(b.sheenRoughnessMapUv),S.push(b.specularMapUv),S.push(b.specularColorMapUv),S.push(b.specularIntensityMapUv),S.push(b.transmissionMapUv),S.push(b.thicknessMapUv),S.push(b.combine),S.push(b.fogExp2),S.push(b.sizeAttenuation),S.push(b.morphTargetsCount),S.push(b.morphAttributeCount),S.push(b.numDirLights),S.push(b.numPointLights),S.push(b.numSpotLights),S.push(b.numSpotLightMaps),S.push(b.numHemiLights),S.push(b.numRectAreaLights),S.push(b.numDirLightShadows),S.push(b.numPointLightShadows),S.push(b.numSpotLightShadows),S.push(b.numSpotLightShadowsWithMaps),S.push(b.numLightProbes),S.push(b.shadowMapType),S.push(b.toneMapping),S.push(b.numClippingPlanes),S.push(b.numClipIntersection),S.push(b.depthPacking)}function y(S,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),b.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),S.push(a.mask)}function v(S){let b=g[S.type],w;if(b){let T=sr[b];w=Dh.clone(T.uniforms)}else w=S.uniforms;return w}function M(S,b){let w;for(let T=0,C=u.length;T<C;T++){let I=u[T];if(I.cacheKey===b){w=I,++w.usedTimes;break}}return w===void 0&&(w=new Ub(n,b,S,s),u.push(w)),w}function E(S){if(--S.usedTimes===0){let b=u.indexOf(S);u[b]=u[u.length-1],u.pop(),S.destroy()}}function R(S){c.remove(S)}function A(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:v,acquireProgram:M,releaseProgram:E,releaseShaderCache:R,programs:u,dispose:A}}function Hb(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,c){n.get(o)[a]=c}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function Ob(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function tm(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function nm(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(f,d,h,g,x,m){let p=n[e];return p===void 0?(p={id:f.id,object:f,geometry:d,material:h,groupOrder:g,renderOrder:f.renderOrder,z:x,group:m},n[e]=p):(p.id=f.id,p.object=f,p.geometry=d,p.material=h,p.groupOrder=g,p.renderOrder=f.renderOrder,p.z=x,p.group=m),e++,p}function a(f,d,h,g,x,m){let p=o(f,d,h,g,x,m);h.transmission>0?i.push(p):h.transparent===!0?r.push(p):t.push(p)}function c(f,d,h,g,x,m){let p=o(f,d,h,g,x,m);h.transmission>0?i.unshift(p):h.transparent===!0?r.unshift(p):t.unshift(p)}function l(f,d){t.length>1&&t.sort(f||Ob),i.length>1&&i.sort(d||tm),r.length>1&&r.sort(d||tm)}function u(){for(let f=e,d=n.length;f<d;f++){let h=n[f];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:a,unshift:c,finish:u,sort:l}}function kb(){let n=new WeakMap;function e(i,r){let s=n.get(i),o;return s===void 0?(o=new nm,n.set(i,[o])):r>=s.length?(o=new nm,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function zb(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new k,color:new Le};break;case"SpotLight":t={position:new k,direction:new k,color:new Le,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new k,color:new Le,distance:0,decay:0};break;case"HemisphereLight":t={direction:new k,skyColor:new Le,groundColor:new Le};break;case"RectAreaLight":t={color:new Le,position:new k,halfWidth:new k,halfHeight:new k};break}return n[e.id]=t,t}}}function Vb(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var Gb=0;function Wb(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Xb(n){let e=new zb,t=Vb(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new k);let r=new k,s=new ze,o=new ze;function a(l){let u=0,f=0,d=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let h=0,g=0,x=0,m=0,p=0,_=0,y=0,v=0,M=0,E=0,R=0;l.sort(Wb);for(let S=0,b=l.length;S<b;S++){let w=l[S],T=w.color,C=w.intensity,I=w.distance,L=w.shadow&&w.shadow.map?w.shadow.map.texture:null;if(w.isAmbientLight)u+=T.r*C,f+=T.g*C,d+=T.b*C;else if(w.isLightProbe){for(let F=0;F<9;F++)i.probe[F].addScaledVector(w.sh.coefficients[F],C);R++}else if(w.isDirectionalLight){let F=e.get(w);if(F.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let z=w.shadow,D=t.get(w);D.shadowIntensity=z.intensity,D.shadowBias=z.bias,D.shadowNormalBias=z.normalBias,D.shadowRadius=z.radius,D.shadowMapSize=z.mapSize,i.directionalShadow[h]=D,i.directionalShadowMap[h]=L,i.directionalShadowMatrix[h]=w.shadow.matrix,_++}i.directional[h]=F,h++}else if(w.isSpotLight){let F=e.get(w);F.position.setFromMatrixPosition(w.matrixWorld),F.color.copy(T).multiplyScalar(C),F.distance=I,F.coneCos=Math.cos(w.angle),F.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),F.decay=w.decay,i.spot[x]=F;let z=w.shadow;if(w.map&&(i.spotLightMap[M]=w.map,M++,z.updateMatrices(w),w.castShadow&&E++),i.spotLightMatrix[x]=z.matrix,w.castShadow){let D=t.get(w);D.shadowIntensity=z.intensity,D.shadowBias=z.bias,D.shadowNormalBias=z.normalBias,D.shadowRadius=z.radius,D.shadowMapSize=z.mapSize,i.spotShadow[x]=D,i.spotShadowMap[x]=L,v++}x++}else if(w.isRectAreaLight){let F=e.get(w);F.color.copy(T).multiplyScalar(C),F.halfWidth.set(w.width*.5,0,0),F.halfHeight.set(0,w.height*.5,0),i.rectArea[m]=F,m++}else if(w.isPointLight){let F=e.get(w);if(F.color.copy(w.color).multiplyScalar(w.intensity),F.distance=w.distance,F.decay=w.decay,w.castShadow){let z=w.shadow,D=t.get(w);D.shadowIntensity=z.intensity,D.shadowBias=z.bias,D.shadowNormalBias=z.normalBias,D.shadowRadius=z.radius,D.shadowMapSize=z.mapSize,D.shadowCameraNear=z.camera.near,D.shadowCameraFar=z.camera.far,i.pointShadow[g]=D,i.pointShadowMap[g]=L,i.pointShadowMatrix[g]=w.shadow.matrix,y++}i.point[g]=F,g++}else if(w.isHemisphereLight){let F=e.get(w);F.skyColor.copy(w.color).multiplyScalar(C),F.groundColor.copy(w.groundColor).multiplyScalar(C),i.hemi[p]=F,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=He.LTC_FLOAT_1,i.rectAreaLTC2=He.LTC_FLOAT_2):(i.rectAreaLTC1=He.LTC_HALF_1,i.rectAreaLTC2=He.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=d;let A=i.hash;(A.directionalLength!==h||A.pointLength!==g||A.spotLength!==x||A.rectAreaLength!==m||A.hemiLength!==p||A.numDirectionalShadows!==_||A.numPointShadows!==y||A.numSpotShadows!==v||A.numSpotMaps!==M||A.numLightProbes!==R)&&(i.directional.length=h,i.spot.length=x,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=v+M-E,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=R,A.directionalLength=h,A.pointLength=g,A.spotLength=x,A.rectAreaLength=m,A.hemiLength=p,A.numDirectionalShadows=_,A.numPointShadows=y,A.numSpotShadows=v,A.numSpotMaps=M,A.numLightProbes=R,i.version=Gb++)}function c(l,u){let f=0,d=0,h=0,g=0,x=0,m=u.matrixWorldInverse;for(let p=0,_=l.length;p<_;p++){let y=l[p];if(y.isDirectionalLight){let v=i.directional[f];v.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(m),f++}else if(y.isSpotLight){let v=i.spot[h];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(m),h++}else if(y.isRectAreaLight){let v=i.rectArea[g];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),o.identity(),s.copy(y.matrixWorld),s.premultiply(m),o.extractRotation(s),v.halfWidth.set(y.width*.5,0,0),v.halfHeight.set(0,y.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(y.isPointLight){let v=i.point[d];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(m),d++}else if(y.isHemisphereLight){let v=i.hemi[x];v.direction.setFromMatrixPosition(y.matrixWorld),v.direction.transformDirection(m),x++}}}return{setup:a,setupView:c,state:i}}function im(n){let e=new Xb(n),t=[],i=[];function r(u){l.camera=u,t.length=0,i.length=0}function s(u){t.push(u)}function o(u){i.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}let l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function qb(n){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new im(n),e.set(r,[a])):s>=o.length?(a=new im(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var Yb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Zb=`uniform sampler2D shadow_pass;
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
}`;function $b(n,e,t){let i=new tr,r=new be,s=new be,o=new rt,a=new Is({depthPacking:oc}),c=new wl,l={},u=t.maxTextureSize,f={[br]:an,[an]:br,[rn]:rn},d=new yt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new be},radius:{value:4}},vertexShader:Yb,fragmentShader:Zb}),h=d.clone();h.defines.HORIZONTAL_PASS=1;let g=new $e;g.setAttribute("position",new Je(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Oe(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Cf;let p=this.type;this.render=function(E,R,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let S=n.getRenderTarget(),b=n.getActiveCubeFace(),w=n.getActiveMipmapLevel(),T=n.state;T.setBlending(mi),T.buffers.depth.getReversed()===!0?T.buffers.color.setClear(0,0,0,0):T.buffers.color.setClear(1,1,1,1),T.buffers.depth.setTest(!0),T.setScissorTest(!1);let C=p!==ir&&this.type===ir,I=p===ir&&this.type!==ir;for(let L=0,F=E.length;L<F;L++){let z=E[L],D=z.shadow;if(D===void 0){console.warn("THREE.WebGLShadowMap:",z,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;r.copy(D.mapSize);let V=D.getFrameExtents();if(r.multiply(V),s.copy(D.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/V.x),r.x=s.x*V.x,D.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/V.y),r.y=s.y*V.y,D.mapSize.y=s.y)),D.map===null||C===!0||I===!0){let H=this.type!==ir?{minFilter:bn,magFilter:bn}:{};D.map!==null&&D.map.dispose(),D.map=new Kt(r.x,r.y,H),D.map.texture.name=z.name+".shadowMap",D.camera.updateProjectionMatrix()}n.setRenderTarget(D.map),n.clear();let N=D.getViewportCount();for(let H=0;H<N;H++){let $=D.getViewport(H);o.set(s.x*$.x,s.y*$.y,s.x*$.z,s.y*$.w),T.viewport(o),D.updateMatrices(z,H),i=D.getFrustum(),v(R,A,D.camera,z,this.type)}D.isPointLightShadow!==!0&&this.type===ir&&_(D,A),D.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(S,b,w)};function _(E,R){let A=e.update(x);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,h.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,h.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Kt(r.x,r.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(R,null,A,d,x,null),h.uniforms.shadow_pass.value=E.mapPass.texture,h.uniforms.resolution.value=E.mapSize,h.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(R,null,A,h,x,null)}function y(E,R,A,S){let b=null,w=A.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(w!==void 0)b=w;else if(b=A.isPointLight===!0?c:a,n.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){let T=b.uuid,C=R.uuid,I=l[T];I===void 0&&(I={},l[T]=I);let L=I[C];L===void 0&&(L=b.clone(),I[C]=L,R.addEventListener("dispose",M)),b=L}if(b.visible=R.visible,b.wireframe=R.wireframe,S===ir?b.side=R.shadowSide!==null?R.shadowSide:R.side:b.side=R.shadowSide!==null?R.shadowSide:f[R.side],b.alphaMap=R.alphaMap,b.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,b.map=R.map,b.clipShadows=R.clipShadows,b.clippingPlanes=R.clippingPlanes,b.clipIntersection=R.clipIntersection,b.displacementMap=R.displacementMap,b.displacementScale=R.displacementScale,b.displacementBias=R.displacementBias,b.wireframeLinewidth=R.wireframeLinewidth,b.linewidth=R.linewidth,A.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let T=n.properties.get(b);T.light=A}return b}function v(E,R,A,S,b){if(E.visible===!1)return;if(E.layers.test(R.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&b===ir)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,E.matrixWorld);let C=e.update(E),I=E.material;if(Array.isArray(I)){let L=C.groups;for(let F=0,z=L.length;F<z;F++){let D=L[F],V=I[D.materialIndex];if(V&&V.visible){let N=y(E,V,S,b);E.onBeforeShadow(n,E,R,A,C,N,D),n.renderBufferDirect(A,null,C,N,E,D),E.onAfterShadow(n,E,R,A,C,N,D)}}}else if(I.visible){let L=y(E,I,S,b);E.onBeforeShadow(n,E,R,A,C,L,null),n.renderBufferDirect(A,null,C,L,E,null),E.onAfterShadow(n,E,R,A,C,L,null)}}let T=E.children;for(let C=0,I=T.length;C<I;C++)v(T[C],R,A,S,b)}function M(E){E.target.removeEventListener("dispose",M);for(let A in l){let S=l[A],b=E.target.uuid;b in S&&(S[b].dispose(),delete S[b])}}}var Kb={[zl]:No,[Vl]:Xl,[Gl]:ql,[Es]:Wl,[No]:zl,[Xl]:Vl,[ql]:Gl,[Wl]:Es};function Jb(n,e){function t(){let ee=!1,Me=new rt,Ce=null,Be=new rt(0,0,0,0);return{setMask:function(Se){Ce!==Se&&!ee&&(n.colorMask(Se,Se,Se,Se),Ce=Se)},setLocked:function(Se){ee=Se},setClear:function(Se,Ee,Pe,Ue,qe){qe===!0&&(Se*=Ue,Ee*=Ue,Pe*=Ue),Me.set(Se,Ee,Pe,Ue),Be.equals(Me)===!1&&(n.clearColor(Se,Ee,Pe,Ue),Be.copy(Me))},reset:function(){ee=!1,Ce=null,Be.set(-1,0,0,0)}}}function i(){let ee=!1,Me=!1,Ce=null,Be=null,Se=null;return{setReversed:function(Ee){if(Me!==Ee){let Pe=e.get("EXT_clip_control");Ee?Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.ZERO_TO_ONE_EXT):Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.NEGATIVE_ONE_TO_ONE_EXT),Me=Ee;let Ue=Se;Se=null,this.setClear(Ue)}},getReversed:function(){return Me},setTest:function(Ee){Ee?Z(n.DEPTH_TEST):ge(n.DEPTH_TEST)},setMask:function(Ee){Ce!==Ee&&!ee&&(n.depthMask(Ee),Ce=Ee)},setFunc:function(Ee){if(Me&&(Ee=Kb[Ee]),Be!==Ee){switch(Ee){case zl:n.depthFunc(n.NEVER);break;case No:n.depthFunc(n.ALWAYS);break;case Vl:n.depthFunc(n.LESS);break;case Es:n.depthFunc(n.LEQUAL);break;case Gl:n.depthFunc(n.EQUAL);break;case Wl:n.depthFunc(n.GEQUAL);break;case Xl:n.depthFunc(n.GREATER);break;case ql:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Be=Ee}},setLocked:function(Ee){ee=Ee},setClear:function(Ee){Se!==Ee&&(Me&&(Ee=1-Ee),n.clearDepth(Ee),Se=Ee)},reset:function(){ee=!1,Ce=null,Be=null,Se=null,Me=!1}}}function r(){let ee=!1,Me=null,Ce=null,Be=null,Se=null,Ee=null,Pe=null,Ue=null,qe=null;return{setTest:function(Ke){ee||(Ke?Z(n.STENCIL_TEST):ge(n.STENCIL_TEST))},setMask:function(Ke){Me!==Ke&&!ee&&(n.stencilMask(Ke),Me=Ke)},setFunc:function(Ke,It,kt){(Ce!==Ke||Be!==It||Se!==kt)&&(n.stencilFunc(Ke,It,kt),Ce=Ke,Be=It,Se=kt)},setOp:function(Ke,It,kt){(Ee!==Ke||Pe!==It||Ue!==kt)&&(n.stencilOp(Ke,It,kt),Ee=Ke,Pe=It,Ue=kt)},setLocked:function(Ke){ee=Ke},setClear:function(Ke){qe!==Ke&&(n.clearStencil(Ke),qe=Ke)},reset:function(){ee=!1,Me=null,Ce=null,Be=null,Se=null,Ee=null,Pe=null,Ue=null,qe=null}}}let s=new t,o=new i,a=new r,c=new WeakMap,l=new WeakMap,u={},f={},d=new WeakMap,h=[],g=null,x=!1,m=null,p=null,_=null,y=null,v=null,M=null,E=null,R=new Le(0,0,0),A=0,S=!1,b=null,w=null,T=null,C=null,I=null,L=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,z=0,D=n.getParameter(n.VERSION);D.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(D)[1]),F=z>=1):D.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(D)[1]),F=z>=2);let V=null,N={},H=n.getParameter(n.SCISSOR_BOX),$=n.getParameter(n.VIEWPORT),j=new rt().fromArray(H),se=new rt().fromArray($);function ce(ee,Me,Ce,Be){let Se=new Uint8Array(4),Ee=n.createTexture();n.bindTexture(ee,Ee),n.texParameteri(ee,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(ee,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Pe=0;Pe<Ce;Pe++)ee===n.TEXTURE_3D||ee===n.TEXTURE_2D_ARRAY?n.texImage3D(Me,0,n.RGBA,1,1,Be,0,n.RGBA,n.UNSIGNED_BYTE,Se):n.texImage2D(Me+Pe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Se);return Ee}let J={};J[n.TEXTURE_2D]=ce(n.TEXTURE_2D,n.TEXTURE_2D,1),J[n.TEXTURE_CUBE_MAP]=ce(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[n.TEXTURE_2D_ARRAY]=ce(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),J[n.TEXTURE_3D]=ce(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Z(n.DEPTH_TEST),o.setFunc(Es),K(!1),X(Rf),Z(n.CULL_FACE),q(mi);function Z(ee){u[ee]!==!0&&(n.enable(ee),u[ee]=!0)}function ge(ee){u[ee]!==!1&&(n.disable(ee),u[ee]=!1)}function Te(ee,Me){return f[ee]!==Me?(n.bindFramebuffer(ee,Me),f[ee]=Me,ee===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=Me),ee===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=Me),!0):!1}function we(ee,Me){let Ce=h,Be=!1;if(ee){Ce=d.get(Me),Ce===void 0&&(Ce=[],d.set(Me,Ce));let Se=ee.textures;if(Ce.length!==Se.length||Ce[0]!==n.COLOR_ATTACHMENT0){for(let Ee=0,Pe=Se.length;Ee<Pe;Ee++)Ce[Ee]=n.COLOR_ATTACHMENT0+Ee;Ce.length=Se.length,Be=!0}}else Ce[0]!==n.BACK&&(Ce[0]=n.BACK,Be=!0);Be&&n.drawBuffers(Ce)}function De(ee){return g!==ee?(n.useProgram(ee),g=ee,!0):!1}let Xe={[Zr]:n.FUNC_ADD,[Kp]:n.FUNC_SUBTRACT,[Jp]:n.FUNC_REVERSE_SUBTRACT};Xe[jp]=n.MIN,Xe[Qp]=n.MAX;let B={[Bl]:n.ZERO,[Hl]:n.ONE,[Ol]:n.SRC_COLOR,[ll]:n.SRC_ALPHA,[r0]:n.SRC_ALPHA_SATURATE,[kl]:n.DST_COLOR,[t0]:n.DST_ALPHA,[e0]:n.ONE_MINUS_SRC_COLOR,[hl]:n.ONE_MINUS_SRC_ALPHA,[i0]:n.ONE_MINUS_DST_COLOR,[n0]:n.ONE_MINUS_DST_ALPHA,[s0]:n.CONSTANT_COLOR,[o0]:n.ONE_MINUS_CONSTANT_COLOR,[a0]:n.CONSTANT_ALPHA,[c0]:n.ONE_MINUS_CONSTANT_ALPHA};function q(ee,Me,Ce,Be,Se,Ee,Pe,Ue,qe,Ke){if(ee===mi){x===!0&&(ge(n.BLEND),x=!1);return}if(x===!1&&(Z(n.BLEND),x=!0),ee!==Uo){if(ee!==m||Ke!==S){if((p!==Zr||v!==Zr)&&(n.blendEquation(n.FUNC_ADD),p=Zr,v=Zr),Ke)switch(ee){case Mr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Us:n.blendFunc(n.ONE,n.ONE);break;case If:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Pf:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",ee);break}else switch(ee){case Mr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Us:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case If:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Pf:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",ee);break}_=null,y=null,M=null,E=null,R.set(0,0,0),A=0,m=ee,S=Ke}return}Se=Se||Me,Ee=Ee||Ce,Pe=Pe||Be,(Me!==p||Se!==v)&&(n.blendEquationSeparate(Xe[Me],Xe[Se]),p=Me,v=Se),(Ce!==_||Be!==y||Ee!==M||Pe!==E)&&(n.blendFuncSeparate(B[Ce],B[Be],B[Ee],B[Pe]),_=Ce,y=Be,M=Ee,E=Pe),(Ue.equals(R)===!1||qe!==A)&&(n.blendColor(Ue.r,Ue.g,Ue.b,qe),R.copy(Ue),A=qe),m=ee,S=!1}function G(ee,Me){ee.side===rn?ge(n.CULL_FACE):Z(n.CULL_FACE);let Ce=ee.side===an;Me&&(Ce=!Ce),K(Ce),ee.blending===Mr&&ee.transparent===!1?q(mi):q(ee.blending,ee.blendEquation,ee.blendSrc,ee.blendDst,ee.blendEquationAlpha,ee.blendSrcAlpha,ee.blendDstAlpha,ee.blendColor,ee.blendAlpha,ee.premultipliedAlpha),o.setFunc(ee.depthFunc),o.setTest(ee.depthTest),o.setMask(ee.depthWrite),s.setMask(ee.colorWrite);let Be=ee.stencilWrite;a.setTest(Be),Be&&(a.setMask(ee.stencilWriteMask),a.setFunc(ee.stencilFunc,ee.stencilRef,ee.stencilFuncMask),a.setOp(ee.stencilFail,ee.stencilZFail,ee.stencilZPass)),ie(ee.polygonOffset,ee.polygonOffsetFactor,ee.polygonOffsetUnits),ee.alphaToCoverage===!0?Z(n.SAMPLE_ALPHA_TO_COVERAGE):ge(n.SAMPLE_ALPHA_TO_COVERAGE)}function K(ee){b!==ee&&(ee?n.frontFace(n.CW):n.frontFace(n.CCW),b=ee)}function X(ee){ee!==Zp?(Z(n.CULL_FACE),ee!==w&&(ee===Rf?n.cullFace(n.BACK):ee===$p?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ge(n.CULL_FACE),w=ee}function te(ee){ee!==T&&(F&&n.lineWidth(ee),T=ee)}function ie(ee,Me,Ce){ee?(Z(n.POLYGON_OFFSET_FILL),(C!==Me||I!==Ce)&&(n.polygonOffset(Me,Ce),C=Me,I=Ce)):ge(n.POLYGON_OFFSET_FILL)}function oe(ee){ee?Z(n.SCISSOR_TEST):ge(n.SCISSOR_TEST)}function pe(ee){ee===void 0&&(ee=n.TEXTURE0+L-1),V!==ee&&(n.activeTexture(ee),V=ee)}function _e(ee,Me,Ce){Ce===void 0&&(V===null?Ce=n.TEXTURE0+L-1:Ce=V);let Be=N[Ce];Be===void 0&&(Be={type:void 0,texture:void 0},N[Ce]=Be),(Be.type!==ee||Be.texture!==Me)&&(V!==Ce&&(n.activeTexture(Ce),V=Ce),n.bindTexture(ee,Me||J[ee]),Be.type=ee,Be.texture=Me)}function U(){let ee=N[V];ee!==void 0&&ee.type!==void 0&&(n.bindTexture(ee.type,null),ee.type=void 0,ee.texture=void 0)}function P(){try{n.compressedTexImage2D(...arguments)}catch(ee){console.error("THREE.WebGLState:",ee)}}function W(){try{n.compressedTexImage3D(...arguments)}catch(ee){console.error("THREE.WebGLState:",ee)}}function Q(){try{n.texSubImage2D(...arguments)}catch(ee){console.error("THREE.WebGLState:",ee)}}function ue(){try{n.texSubImage3D(...arguments)}catch(ee){console.error("THREE.WebGLState:",ee)}}function Y(){try{n.compressedTexSubImage2D(...arguments)}catch(ee){console.error("THREE.WebGLState:",ee)}}function me(){try{n.compressedTexSubImage3D(...arguments)}catch(ee){console.error("THREE.WebGLState:",ee)}}function fe(){try{n.texStorage2D(...arguments)}catch(ee){console.error("THREE.WebGLState:",ee)}}function ae(){try{n.texStorage3D(...arguments)}catch(ee){console.error("THREE.WebGLState:",ee)}}function re(){try{n.texImage2D(...arguments)}catch(ee){console.error("THREE.WebGLState:",ee)}}function ne(){try{n.texImage3D(...arguments)}catch(ee){console.error("THREE.WebGLState:",ee)}}function de(ee){j.equals(ee)===!1&&(n.scissor(ee.x,ee.y,ee.z,ee.w),j.copy(ee))}function ve(ee){se.equals(ee)===!1&&(n.viewport(ee.x,ee.y,ee.z,ee.w),se.copy(ee))}function Re(ee,Me){let Ce=l.get(Me);Ce===void 0&&(Ce=new WeakMap,l.set(Me,Ce));let Be=Ce.get(ee);Be===void 0&&(Be=n.getUniformBlockIndex(Me,ee.name),Ce.set(ee,Be))}function Ae(ee,Me){let Be=l.get(Me).get(ee);c.get(Me)!==Be&&(n.uniformBlockBinding(Me,Be,ee.__bindingPointIndex),c.set(Me,Be))}function Ne(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},V=null,N={},f={},d=new WeakMap,h=[],g=null,x=!1,m=null,p=null,_=null,y=null,v=null,M=null,E=null,R=new Le(0,0,0),A=0,S=!1,b=null,w=null,T=null,C=null,I=null,j.set(0,0,n.canvas.width,n.canvas.height),se.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:Z,disable:ge,bindFramebuffer:Te,drawBuffers:we,useProgram:De,setBlending:q,setMaterial:G,setFlipSided:K,setCullFace:X,setLineWidth:te,setPolygonOffset:ie,setScissorTest:oe,activeTexture:pe,bindTexture:_e,unbindTexture:U,compressedTexImage2D:P,compressedTexImage3D:W,texImage2D:re,texImage3D:ne,updateUBOMapping:Re,uniformBlockBinding:Ae,texStorage2D:fe,texStorage3D:ae,texSubImage2D:Q,texSubImage3D:ue,compressedTexSubImage2D:Y,compressedTexSubImage3D:me,scissor:de,viewport:ve,reset:Ne}}function jb(n,e,t,i,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new be,u=new WeakMap,f,d=new WeakMap,h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(U,P){return h?new OffscreenCanvas(U,P):Da("canvas")}function x(U,P,W){let Q=1,ue=_e(U);if((ue.width>W||ue.height>W)&&(Q=W/Math.max(ue.width,ue.height)),Q<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){let Y=Math.floor(Q*ue.width),me=Math.floor(Q*ue.height);f===void 0&&(f=g(Y,me));let fe=P?g(Y,me):f;return fe.width=Y,fe.height=me,fe.getContext("2d").drawImage(U,0,0,Y,me),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ue.width+"x"+ue.height+") to ("+Y+"x"+me+")."),fe}else return"data"in U&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ue.width+"x"+ue.height+")."),U;return U}function m(U){return U.generateMipmaps}function p(U){n.generateMipmap(U)}function _(U){return U.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?n.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(U,P,W,Q,ue=!1){if(U!==null){if(n[U]!==void 0)return n[U];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let Y=P;if(P===n.RED&&(W===n.FLOAT&&(Y=n.R32F),W===n.HALF_FLOAT&&(Y=n.R16F),W===n.UNSIGNED_BYTE&&(Y=n.R8)),P===n.RED_INTEGER&&(W===n.UNSIGNED_BYTE&&(Y=n.R8UI),W===n.UNSIGNED_SHORT&&(Y=n.R16UI),W===n.UNSIGNED_INT&&(Y=n.R32UI),W===n.BYTE&&(Y=n.R8I),W===n.SHORT&&(Y=n.R16I),W===n.INT&&(Y=n.R32I)),P===n.RG&&(W===n.FLOAT&&(Y=n.RG32F),W===n.HALF_FLOAT&&(Y=n.RG16F),W===n.UNSIGNED_BYTE&&(Y=n.RG8)),P===n.RG_INTEGER&&(W===n.UNSIGNED_BYTE&&(Y=n.RG8UI),W===n.UNSIGNED_SHORT&&(Y=n.RG16UI),W===n.UNSIGNED_INT&&(Y=n.RG32UI),W===n.BYTE&&(Y=n.RG8I),W===n.SHORT&&(Y=n.RG16I),W===n.INT&&(Y=n.RG32I)),P===n.RGB_INTEGER&&(W===n.UNSIGNED_BYTE&&(Y=n.RGB8UI),W===n.UNSIGNED_SHORT&&(Y=n.RGB16UI),W===n.UNSIGNED_INT&&(Y=n.RGB32UI),W===n.BYTE&&(Y=n.RGB8I),W===n.SHORT&&(Y=n.RGB16I),W===n.INT&&(Y=n.RGB32I)),P===n.RGBA_INTEGER&&(W===n.UNSIGNED_BYTE&&(Y=n.RGBA8UI),W===n.UNSIGNED_SHORT&&(Y=n.RGBA16UI),W===n.UNSIGNED_INT&&(Y=n.RGBA32UI),W===n.BYTE&&(Y=n.RGBA8I),W===n.SHORT&&(Y=n.RGBA16I),W===n.INT&&(Y=n.RGBA32I)),P===n.RGB&&(W===n.UNSIGNED_INT_5_9_9_9_REV&&(Y=n.RGB9_E5),W===n.UNSIGNED_INT_10F_11F_11F_REV&&(Y=n.R11F_G11F_B10F)),P===n.RGBA){let me=ue?Pa:xt.getTransfer(Q);W===n.FLOAT&&(Y=n.RGBA32F),W===n.HALF_FLOAT&&(Y=n.RGBA16F),W===n.UNSIGNED_BYTE&&(Y=me===Et?n.SRGB8_ALPHA8:n.RGBA8),W===n.UNSIGNED_SHORT_4_4_4_4&&(Y=n.RGBA4),W===n.UNSIGNED_SHORT_5_5_5_1&&(Y=n.RGB5_A1)}return(Y===n.R16F||Y===n.R32F||Y===n.RG16F||Y===n.RG32F||Y===n.RGBA16F||Y===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function v(U,P){let W;return U?P===null||P===Ar||P===Ho?W=n.DEPTH24_STENCIL8:P===fi?W=n.DEPTH32F_STENCIL8:P===Bo&&(W=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):P===null||P===Ar||P===Ho?W=n.DEPTH_COMPONENT24:P===fi?W=n.DEPTH_COMPONENT32F:P===Bo&&(W=n.DEPTH_COMPONENT16),W}function M(U,P){return m(U)===!0||U.isFramebufferTexture&&U.minFilter!==bn&&U.minFilter!==St?Math.log2(Math.max(P.width,P.height))+1:U.mipmaps!==void 0&&U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?P.mipmaps.length:1}function E(U){let P=U.target;P.removeEventListener("dispose",E),A(P),P.isVideoTexture&&u.delete(P)}function R(U){let P=U.target;P.removeEventListener("dispose",R),b(P)}function A(U){let P=i.get(U);if(P.__webglInit===void 0)return;let W=U.source,Q=d.get(W);if(Q){let ue=Q[P.__cacheKey];ue.usedTimes--,ue.usedTimes===0&&S(U),Object.keys(Q).length===0&&d.delete(W)}i.remove(U)}function S(U){let P=i.get(U);n.deleteTexture(P.__webglTexture);let W=U.source,Q=d.get(W);delete Q[P.__cacheKey],o.memory.textures--}function b(U){let P=i.get(U);if(U.depthTexture&&(U.depthTexture.dispose(),i.remove(U.depthTexture)),U.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(P.__webglFramebuffer[Q]))for(let ue=0;ue<P.__webglFramebuffer[Q].length;ue++)n.deleteFramebuffer(P.__webglFramebuffer[Q][ue]);else n.deleteFramebuffer(P.__webglFramebuffer[Q]);P.__webglDepthbuffer&&n.deleteRenderbuffer(P.__webglDepthbuffer[Q])}else{if(Array.isArray(P.__webglFramebuffer))for(let Q=0;Q<P.__webglFramebuffer.length;Q++)n.deleteFramebuffer(P.__webglFramebuffer[Q]);else n.deleteFramebuffer(P.__webglFramebuffer);if(P.__webglDepthbuffer&&n.deleteRenderbuffer(P.__webglDepthbuffer),P.__webglMultisampledFramebuffer&&n.deleteFramebuffer(P.__webglMultisampledFramebuffer),P.__webglColorRenderbuffer)for(let Q=0;Q<P.__webglColorRenderbuffer.length;Q++)P.__webglColorRenderbuffer[Q]&&n.deleteRenderbuffer(P.__webglColorRenderbuffer[Q]);P.__webglDepthRenderbuffer&&n.deleteRenderbuffer(P.__webglDepthRenderbuffer)}let W=U.textures;for(let Q=0,ue=W.length;Q<ue;Q++){let Y=i.get(W[Q]);Y.__webglTexture&&(n.deleteTexture(Y.__webglTexture),o.memory.textures--),i.remove(W[Q])}i.remove(U)}let w=0;function T(){w=0}function C(){let U=w;return U>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+U+" texture units while this GPU supports only "+r.maxTextures),w+=1,U}function I(U){let P=[];return P.push(U.wrapS),P.push(U.wrapT),P.push(U.wrapR||0),P.push(U.magFilter),P.push(U.minFilter),P.push(U.anisotropy),P.push(U.internalFormat),P.push(U.format),P.push(U.type),P.push(U.generateMipmaps),P.push(U.premultiplyAlpha),P.push(U.flipY),P.push(U.unpackAlignment),P.push(U.colorSpace),P.join()}function L(U,P){let W=i.get(U);if(U.isVideoTexture&&oe(U),U.isRenderTargetTexture===!1&&U.isExternalTexture!==!0&&U.version>0&&W.__version!==U.version){let Q=U.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(W,U,P);return}}else U.isExternalTexture&&(W.__webglTexture=U.sourceTexture?U.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,W.__webglTexture,n.TEXTURE0+P)}function F(U,P){let W=i.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&W.__version!==U.version){J(W,U,P);return}t.bindTexture(n.TEXTURE_2D_ARRAY,W.__webglTexture,n.TEXTURE0+P)}function z(U,P){let W=i.get(U);if(U.isRenderTargetTexture===!1&&U.version>0&&W.__version!==U.version){J(W,U,P);return}t.bindTexture(n.TEXTURE_3D,W.__webglTexture,n.TEXTURE0+P)}function D(U,P){let W=i.get(U);if(U.version>0&&W.__version!==U.version){Z(W,U,P);return}t.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture,n.TEXTURE0+P)}let V={[Ot]:n.REPEAT,[Yr]:n.CLAMP_TO_EDGE,[ul]:n.MIRRORED_REPEAT},N={[bn]:n.NEAREST,[x0]:n.NEAREST_MIPMAP_NEAREST,[ec]:n.NEAREST_MIPMAP_LINEAR,[St]:n.LINEAR,[Jl]:n.LINEAR_MIPMAP_NEAREST,[At]:n.LINEAR_MIPMAP_LINEAR},H={[_0]:n.NEVER,[T0]:n.ALWAYS,[b0]:n.LESS,[Of]:n.LEQUAL,[M0]:n.EQUAL,[S0]:n.GEQUAL,[E0]:n.GREATER,[w0]:n.NOTEQUAL};function $(U,P){if(P.type===fi&&e.has("OES_texture_float_linear")===!1&&(P.magFilter===St||P.magFilter===Jl||P.magFilter===ec||P.magFilter===At||P.minFilter===St||P.minFilter===Jl||P.minFilter===ec||P.minFilter===At)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(U,n.TEXTURE_WRAP_S,V[P.wrapS]),n.texParameteri(U,n.TEXTURE_WRAP_T,V[P.wrapT]),(U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY)&&n.texParameteri(U,n.TEXTURE_WRAP_R,V[P.wrapR]),n.texParameteri(U,n.TEXTURE_MAG_FILTER,N[P.magFilter]),n.texParameteri(U,n.TEXTURE_MIN_FILTER,N[P.minFilter]),P.compareFunction&&(n.texParameteri(U,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(U,n.TEXTURE_COMPARE_FUNC,H[P.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(P.magFilter===bn||P.minFilter!==ec&&P.minFilter!==At||P.type===fi&&e.has("OES_texture_float_linear")===!1)return;if(P.anisotropy>1||i.get(P).__currentAnisotropy){let W=e.get("EXT_texture_filter_anisotropic");n.texParameterf(U,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(P.anisotropy,r.getMaxAnisotropy())),i.get(P).__currentAnisotropy=P.anisotropy}}}function j(U,P){let W=!1;U.__webglInit===void 0&&(U.__webglInit=!0,P.addEventListener("dispose",E));let Q=P.source,ue=d.get(Q);ue===void 0&&(ue={},d.set(Q,ue));let Y=I(P);if(Y!==U.__cacheKey){ue[Y]===void 0&&(ue[Y]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,W=!0),ue[Y].usedTimes++;let me=ue[U.__cacheKey];me!==void 0&&(ue[U.__cacheKey].usedTimes--,me.usedTimes===0&&S(P)),U.__cacheKey=Y,U.__webglTexture=ue[Y].texture}return W}function se(U,P,W){return Math.floor(Math.floor(U/W)/P)}function ce(U,P,W,Q){let Y=U.updateRanges;if(Y.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,P.width,P.height,W,Q,P.data);else{Y.sort((ne,de)=>ne.start-de.start);let me=0;for(let ne=1;ne<Y.length;ne++){let de=Y[me],ve=Y[ne],Re=de.start+de.count,Ae=se(ve.start,P.width,4),Ne=se(de.start,P.width,4);ve.start<=Re+1&&Ae===Ne&&se(ve.start+ve.count-1,P.width,4)===Ae?de.count=Math.max(de.count,ve.start+ve.count-de.start):(++me,Y[me]=ve)}Y.length=me+1;let fe=n.getParameter(n.UNPACK_ROW_LENGTH),ae=n.getParameter(n.UNPACK_SKIP_PIXELS),re=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,P.width);for(let ne=0,de=Y.length;ne<de;ne++){let ve=Y[ne],Re=Math.floor(ve.start/4),Ae=Math.ceil(ve.count/4),Ne=Re%P.width,ee=Math.floor(Re/P.width),Me=Ae,Ce=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ne),n.pixelStorei(n.UNPACK_SKIP_ROWS,ee),t.texSubImage2D(n.TEXTURE_2D,0,Ne,ee,Me,Ce,W,Q,P.data)}U.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,fe),n.pixelStorei(n.UNPACK_SKIP_PIXELS,ae),n.pixelStorei(n.UNPACK_SKIP_ROWS,re)}}function J(U,P,W){let Q=n.TEXTURE_2D;(P.isDataArrayTexture||P.isCompressedArrayTexture)&&(Q=n.TEXTURE_2D_ARRAY),P.isData3DTexture&&(Q=n.TEXTURE_3D);let ue=j(U,P),Y=P.source;t.bindTexture(Q,U.__webglTexture,n.TEXTURE0+W);let me=i.get(Y);if(Y.version!==me.__version||ue===!0){t.activeTexture(n.TEXTURE0+W);let fe=xt.getPrimaries(xt.workingColorSpace),ae=P.colorSpace===Rr?null:xt.getPrimaries(P.colorSpace),re=P.colorSpace===Rr||fe===ae?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,P.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,P.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,re);let ne=x(P.image,!1,r.maxTextureSize);ne=pe(P,ne);let de=s.convert(P.format,P.colorSpace),ve=s.convert(P.type),Re=y(P.internalFormat,de,ve,P.colorSpace,P.isVideoTexture);$(Q,P);let Ae,Ne=P.mipmaps,ee=P.isVideoTexture!==!0,Me=me.__version===void 0||ue===!0,Ce=Y.dataReady,Be=M(P,ne);if(P.isDepthTexture)Re=v(P.format===Oo,P.type),Me&&(ee?t.texStorage2D(n.TEXTURE_2D,1,Re,ne.width,ne.height):t.texImage2D(n.TEXTURE_2D,0,Re,ne.width,ne.height,0,de,ve,null));else if(P.isDataTexture)if(Ne.length>0){ee&&Me&&t.texStorage2D(n.TEXTURE_2D,Be,Re,Ne[0].width,Ne[0].height);for(let Se=0,Ee=Ne.length;Se<Ee;Se++)Ae=Ne[Se],ee?Ce&&t.texSubImage2D(n.TEXTURE_2D,Se,0,0,Ae.width,Ae.height,de,ve,Ae.data):t.texImage2D(n.TEXTURE_2D,Se,Re,Ae.width,Ae.height,0,de,ve,Ae.data);P.generateMipmaps=!1}else ee?(Me&&t.texStorage2D(n.TEXTURE_2D,Be,Re,ne.width,ne.height),Ce&&ce(P,ne,de,ve)):t.texImage2D(n.TEXTURE_2D,0,Re,ne.width,ne.height,0,de,ve,ne.data);else if(P.isCompressedTexture)if(P.isCompressedArrayTexture){ee&&Me&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Be,Re,Ne[0].width,Ne[0].height,ne.depth);for(let Se=0,Ee=Ne.length;Se<Ee;Se++)if(Ae=Ne[Se],P.format!==Qn)if(de!==null)if(ee){if(Ce)if(P.layerUpdates.size>0){let Pe=Yf(Ae.width,Ae.height,P.format,P.type);for(let Ue of P.layerUpdates){let qe=Ae.data.subarray(Ue*Pe/Ae.data.BYTES_PER_ELEMENT,(Ue+1)*Pe/Ae.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Se,0,0,Ue,Ae.width,Ae.height,1,de,qe)}P.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Se,0,0,0,Ae.width,Ae.height,ne.depth,de,Ae.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Se,Re,Ae.width,Ae.height,ne.depth,0,Ae.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ee?Ce&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,Se,0,0,0,Ae.width,Ae.height,ne.depth,de,ve,Ae.data):t.texImage3D(n.TEXTURE_2D_ARRAY,Se,Re,Ae.width,Ae.height,ne.depth,0,de,ve,Ae.data)}else{ee&&Me&&t.texStorage2D(n.TEXTURE_2D,Be,Re,Ne[0].width,Ne[0].height);for(let Se=0,Ee=Ne.length;Se<Ee;Se++)Ae=Ne[Se],P.format!==Qn?de!==null?ee?Ce&&t.compressedTexSubImage2D(n.TEXTURE_2D,Se,0,0,Ae.width,Ae.height,de,Ae.data):t.compressedTexImage2D(n.TEXTURE_2D,Se,Re,Ae.width,Ae.height,0,Ae.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ee?Ce&&t.texSubImage2D(n.TEXTURE_2D,Se,0,0,Ae.width,Ae.height,de,ve,Ae.data):t.texImage2D(n.TEXTURE_2D,Se,Re,Ae.width,Ae.height,0,de,ve,Ae.data)}else if(P.isDataArrayTexture)if(ee){if(Me&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Be,Re,ne.width,ne.height,ne.depth),Ce)if(P.layerUpdates.size>0){let Se=Yf(ne.width,ne.height,P.format,P.type);for(let Ee of P.layerUpdates){let Pe=ne.data.subarray(Ee*Se/ne.data.BYTES_PER_ELEMENT,(Ee+1)*Se/ne.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ee,ne.width,ne.height,1,de,ve,Pe)}P.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,de,ve,ne.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Re,ne.width,ne.height,ne.depth,0,de,ve,ne.data);else if(P.isData3DTexture)ee?(Me&&t.texStorage3D(n.TEXTURE_3D,Be,Re,ne.width,ne.height,ne.depth),Ce&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,de,ve,ne.data)):t.texImage3D(n.TEXTURE_3D,0,Re,ne.width,ne.height,ne.depth,0,de,ve,ne.data);else if(P.isFramebufferTexture){if(Me)if(ee)t.texStorage2D(n.TEXTURE_2D,Be,Re,ne.width,ne.height);else{let Se=ne.width,Ee=ne.height;for(let Pe=0;Pe<Be;Pe++)t.texImage2D(n.TEXTURE_2D,Pe,Re,Se,Ee,0,de,ve,null),Se>>=1,Ee>>=1}}else if(Ne.length>0){if(ee&&Me){let Se=_e(Ne[0]);t.texStorage2D(n.TEXTURE_2D,Be,Re,Se.width,Se.height)}for(let Se=0,Ee=Ne.length;Se<Ee;Se++)Ae=Ne[Se],ee?Ce&&t.texSubImage2D(n.TEXTURE_2D,Se,0,0,de,ve,Ae):t.texImage2D(n.TEXTURE_2D,Se,Re,de,ve,Ae);P.generateMipmaps=!1}else if(ee){if(Me){let Se=_e(ne);t.texStorage2D(n.TEXTURE_2D,Be,Re,Se.width,Se.height)}Ce&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,de,ve,ne)}else t.texImage2D(n.TEXTURE_2D,0,Re,de,ve,ne);m(P)&&p(Q),me.__version=Y.version,P.onUpdate&&P.onUpdate(P)}U.__version=P.version}function Z(U,P,W){if(P.image.length!==6)return;let Q=j(U,P),ue=P.source;t.bindTexture(n.TEXTURE_CUBE_MAP,U.__webglTexture,n.TEXTURE0+W);let Y=i.get(ue);if(ue.version!==Y.__version||Q===!0){t.activeTexture(n.TEXTURE0+W);let me=xt.getPrimaries(xt.workingColorSpace),fe=P.colorSpace===Rr?null:xt.getPrimaries(P.colorSpace),ae=P.colorSpace===Rr||me===fe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,P.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,P.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ae);let re=P.isCompressedTexture||P.image[0].isCompressedTexture,ne=P.image[0]&&P.image[0].isDataTexture,de=[];for(let Ee=0;Ee<6;Ee++)!re&&!ne?de[Ee]=x(P.image[Ee],!0,r.maxCubemapSize):de[Ee]=ne?P.image[Ee].image:P.image[Ee],de[Ee]=pe(P,de[Ee]);let ve=de[0],Re=s.convert(P.format,P.colorSpace),Ae=s.convert(P.type),Ne=y(P.internalFormat,Re,Ae,P.colorSpace),ee=P.isVideoTexture!==!0,Me=Y.__version===void 0||Q===!0,Ce=ue.dataReady,Be=M(P,ve);$(n.TEXTURE_CUBE_MAP,P);let Se;if(re){ee&&Me&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Be,Ne,ve.width,ve.height);for(let Ee=0;Ee<6;Ee++){Se=de[Ee].mipmaps;for(let Pe=0;Pe<Se.length;Pe++){let Ue=Se[Pe];P.format!==Qn?Re!==null?ee?Ce&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Pe,0,0,Ue.width,Ue.height,Re,Ue.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Pe,Ne,Ue.width,Ue.height,0,Ue.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ee?Ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Pe,0,0,Ue.width,Ue.height,Re,Ae,Ue.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Pe,Ne,Ue.width,Ue.height,0,Re,Ae,Ue.data)}}}else{if(Se=P.mipmaps,ee&&Me){Se.length>0&&Be++;let Ee=_e(de[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Be,Ne,Ee.width,Ee.height)}for(let Ee=0;Ee<6;Ee++)if(ne){ee?Ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,de[Ee].width,de[Ee].height,Re,Ae,de[Ee].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,Ne,de[Ee].width,de[Ee].height,0,Re,Ae,de[Ee].data);for(let Pe=0;Pe<Se.length;Pe++){let qe=Se[Pe].image[Ee].image;ee?Ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Pe+1,0,0,qe.width,qe.height,Re,Ae,qe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Pe+1,Ne,qe.width,qe.height,0,Re,Ae,qe.data)}}else{ee?Ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,0,0,Re,Ae,de[Ee]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,0,Ne,Re,Ae,de[Ee]);for(let Pe=0;Pe<Se.length;Pe++){let Ue=Se[Pe];ee?Ce&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Pe+1,0,0,Re,Ae,Ue.image[Ee]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ee,Pe+1,Ne,Re,Ae,Ue.image[Ee])}}}m(P)&&p(n.TEXTURE_CUBE_MAP),Y.__version=ue.version,P.onUpdate&&P.onUpdate(P)}U.__version=P.version}function ge(U,P,W,Q,ue,Y){let me=s.convert(W.format,W.colorSpace),fe=s.convert(W.type),ae=y(W.internalFormat,me,fe,W.colorSpace),re=i.get(P),ne=i.get(W);if(ne.__renderTarget=P,!re.__hasExternalTextures){let de=Math.max(1,P.width>>Y),ve=Math.max(1,P.height>>Y);ue===n.TEXTURE_3D||ue===n.TEXTURE_2D_ARRAY?t.texImage3D(ue,Y,ae,de,ve,P.depth,0,me,fe,null):t.texImage2D(ue,Y,ae,de,ve,0,me,fe,null)}t.bindFramebuffer(n.FRAMEBUFFER,U),ie(P)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Q,ue,ne.__webglTexture,0,te(P)):(ue===n.TEXTURE_2D||ue>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ue<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Q,ue,ne.__webglTexture,Y),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Te(U,P,W){if(n.bindRenderbuffer(n.RENDERBUFFER,U),P.depthBuffer){let Q=P.depthTexture,ue=Q&&Q.isDepthTexture?Q.type:null,Y=v(P.stencilBuffer,ue),me=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,fe=te(P);ie(P)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,fe,Y,P.width,P.height):W?n.renderbufferStorageMultisample(n.RENDERBUFFER,fe,Y,P.width,P.height):n.renderbufferStorage(n.RENDERBUFFER,Y,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,me,n.RENDERBUFFER,U)}else{let Q=P.textures;for(let ue=0;ue<Q.length;ue++){let Y=Q[ue],me=s.convert(Y.format,Y.colorSpace),fe=s.convert(Y.type),ae=y(Y.internalFormat,me,fe,Y.colorSpace),re=te(P);W&&ie(P)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,re,ae,P.width,P.height):ie(P)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,re,ae,P.width,P.height):n.renderbufferStorage(n.RENDERBUFFER,ae,P.width,P.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function we(U,P){if(P&&P.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,U),!(P.depthTexture&&P.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Q=i.get(P.depthTexture);Q.__renderTarget=P,(!Q.__webglTexture||P.depthTexture.image.width!==P.width||P.depthTexture.image.height!==P.height)&&(P.depthTexture.image.width=P.width,P.depthTexture.image.height=P.height,P.depthTexture.needsUpdate=!0),L(P.depthTexture,0);let ue=Q.__webglTexture,Y=te(P);if(P.depthTexture.format===To)ie(P)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ue,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ue,0);else if(P.depthTexture.format===Oo)ie(P)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ue,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ue,0);else throw new Error("Unknown depthTexture format")}function De(U){let P=i.get(U),W=U.isWebGLCubeRenderTarget===!0;if(P.__boundDepthTexture!==U.depthTexture){let Q=U.depthTexture;if(P.__depthDisposeCallback&&P.__depthDisposeCallback(),Q){let ue=()=>{delete P.__boundDepthTexture,delete P.__depthDisposeCallback,Q.removeEventListener("dispose",ue)};Q.addEventListener("dispose",ue),P.__depthDisposeCallback=ue}P.__boundDepthTexture=Q}if(U.depthTexture&&!P.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");let Q=U.texture.mipmaps;Q&&Q.length>0?we(P.__webglFramebuffer[0],U):we(P.__webglFramebuffer,U)}else if(W){P.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(t.bindFramebuffer(n.FRAMEBUFFER,P.__webglFramebuffer[Q]),P.__webglDepthbuffer[Q]===void 0)P.__webglDepthbuffer[Q]=n.createRenderbuffer(),Te(P.__webglDepthbuffer[Q],U,!1);else{let ue=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Y=P.__webglDepthbuffer[Q];n.bindRenderbuffer(n.RENDERBUFFER,Y),n.framebufferRenderbuffer(n.FRAMEBUFFER,ue,n.RENDERBUFFER,Y)}}else{let Q=U.texture.mipmaps;if(Q&&Q.length>0?t.bindFramebuffer(n.FRAMEBUFFER,P.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,P.__webglFramebuffer),P.__webglDepthbuffer===void 0)P.__webglDepthbuffer=n.createRenderbuffer(),Te(P.__webglDepthbuffer,U,!1);else{let ue=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Y=P.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Y),n.framebufferRenderbuffer(n.FRAMEBUFFER,ue,n.RENDERBUFFER,Y)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Xe(U,P,W){let Q=i.get(U);P!==void 0&&ge(Q.__webglFramebuffer,U,U.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),W!==void 0&&De(U)}function B(U){let P=U.texture,W=i.get(U),Q=i.get(P);U.addEventListener("dispose",R);let ue=U.textures,Y=U.isWebGLCubeRenderTarget===!0,me=ue.length>1;if(me||(Q.__webglTexture===void 0&&(Q.__webglTexture=n.createTexture()),Q.__version=P.version,o.memory.textures++),Y){W.__webglFramebuffer=[];for(let fe=0;fe<6;fe++)if(P.mipmaps&&P.mipmaps.length>0){W.__webglFramebuffer[fe]=[];for(let ae=0;ae<P.mipmaps.length;ae++)W.__webglFramebuffer[fe][ae]=n.createFramebuffer()}else W.__webglFramebuffer[fe]=n.createFramebuffer()}else{if(P.mipmaps&&P.mipmaps.length>0){W.__webglFramebuffer=[];for(let fe=0;fe<P.mipmaps.length;fe++)W.__webglFramebuffer[fe]=n.createFramebuffer()}else W.__webglFramebuffer=n.createFramebuffer();if(me)for(let fe=0,ae=ue.length;fe<ae;fe++){let re=i.get(ue[fe]);re.__webglTexture===void 0&&(re.__webglTexture=n.createTexture(),o.memory.textures++)}if(U.samples>0&&ie(U)===!1){W.__webglMultisampledFramebuffer=n.createFramebuffer(),W.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let fe=0;fe<ue.length;fe++){let ae=ue[fe];W.__webglColorRenderbuffer[fe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,W.__webglColorRenderbuffer[fe]);let re=s.convert(ae.format,ae.colorSpace),ne=s.convert(ae.type),de=y(ae.internalFormat,re,ne,ae.colorSpace,U.isXRRenderTarget===!0),ve=te(U);n.renderbufferStorageMultisample(n.RENDERBUFFER,ve,de,U.width,U.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+fe,n.RENDERBUFFER,W.__webglColorRenderbuffer[fe])}n.bindRenderbuffer(n.RENDERBUFFER,null),U.depthBuffer&&(W.__webglDepthRenderbuffer=n.createRenderbuffer(),Te(W.__webglDepthRenderbuffer,U,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Y){t.bindTexture(n.TEXTURE_CUBE_MAP,Q.__webglTexture),$(n.TEXTURE_CUBE_MAP,P);for(let fe=0;fe<6;fe++)if(P.mipmaps&&P.mipmaps.length>0)for(let ae=0;ae<P.mipmaps.length;ae++)ge(W.__webglFramebuffer[fe][ae],U,P,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,ae);else ge(W.__webglFramebuffer[fe],U,P,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0);m(P)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(me){for(let fe=0,ae=ue.length;fe<ae;fe++){let re=ue[fe],ne=i.get(re),de=n.TEXTURE_2D;(U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(de=U.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(de,ne.__webglTexture),$(de,re),ge(W.__webglFramebuffer,U,re,n.COLOR_ATTACHMENT0+fe,de,0),m(re)&&p(de)}t.unbindTexture()}else{let fe=n.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(fe=U.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(fe,Q.__webglTexture),$(fe,P),P.mipmaps&&P.mipmaps.length>0)for(let ae=0;ae<P.mipmaps.length;ae++)ge(W.__webglFramebuffer[ae],U,P,n.COLOR_ATTACHMENT0,fe,ae);else ge(W.__webglFramebuffer,U,P,n.COLOR_ATTACHMENT0,fe,0);m(P)&&p(fe),t.unbindTexture()}U.depthBuffer&&De(U)}function q(U){let P=U.textures;for(let W=0,Q=P.length;W<Q;W++){let ue=P[W];if(m(ue)){let Y=_(U),me=i.get(ue).__webglTexture;t.bindTexture(Y,me),p(Y),t.unbindTexture()}}}let G=[],K=[];function X(U){if(U.samples>0){if(ie(U)===!1){let P=U.textures,W=U.width,Q=U.height,ue=n.COLOR_BUFFER_BIT,Y=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,me=i.get(U),fe=P.length>1;if(fe)for(let re=0;re<P.length;re++)t.bindFramebuffer(n.FRAMEBUFFER,me.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+re,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,me.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+re,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,me.__webglMultisampledFramebuffer);let ae=U.texture.mipmaps;ae&&ae.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,me.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,me.__webglFramebuffer);for(let re=0;re<P.length;re++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(ue|=n.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(ue|=n.STENCIL_BUFFER_BIT)),fe){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,me.__webglColorRenderbuffer[re]);let ne=i.get(P[re]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ne,0)}n.blitFramebuffer(0,0,W,Q,0,0,W,Q,ue,n.NEAREST),c===!0&&(G.length=0,K.length=0,G.push(n.COLOR_ATTACHMENT0+re),U.depthBuffer&&U.resolveDepthBuffer===!1&&(G.push(Y),K.push(Y),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,K)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,G))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),fe)for(let re=0;re<P.length;re++){t.bindFramebuffer(n.FRAMEBUFFER,me.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+re,n.RENDERBUFFER,me.__webglColorRenderbuffer[re]);let ne=i.get(P[re]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,me.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+re,n.TEXTURE_2D,ne,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,me.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.resolveDepthBuffer===!1&&c){let P=U.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[P])}}}function te(U){return Math.min(r.maxSamples,U.samples)}function ie(U){let P=i.get(U);return U.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&P.__useRenderToTexture!==!1}function oe(U){let P=o.render.frame;u.get(U)!==P&&(u.set(U,P),U.update())}function pe(U,P){let W=U.colorSpace,Q=U.format,ue=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||W!==ws&&W!==Rr&&(xt.getTransfer(W)===Et?(Q!==Qn||ue!==gi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),P}function _e(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(l.width=U.naturalWidth||U.width,l.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(l.width=U.displayWidth,l.height=U.displayHeight):(l.width=U.width,l.height=U.height),l}this.allocateTextureUnit=C,this.resetTextureUnits=T,this.setTexture2D=L,this.setTexture2DArray=F,this.setTexture3D=z,this.setTextureCube=D,this.rebindTextures=Xe,this.setupRenderTarget=B,this.updateRenderTargetMipmap=q,this.updateMultisampleRenderTarget=X,this.setupDepthRenderbuffer=De,this.setupFrameBufferTexture=ge,this.useMultisampledRTT=ie}function Qb(n,e){function t(i,r=Rr){let s,o=xt.getTransfer(r);if(i===gi)return n.UNSIGNED_BYTE;if(i===Ql)return n.UNSIGNED_SHORT_4_4_4_4;if(i===eh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Uf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Nf)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Df)return n.BYTE;if(i===Ff)return n.SHORT;if(i===Bo)return n.UNSIGNED_SHORT;if(i===jl)return n.INT;if(i===Ar)return n.UNSIGNED_INT;if(i===fi)return n.FLOAT;if(i===rr)return n.HALF_FLOAT;if(i===Bf)return n.ALPHA;if(i===Hf)return n.RGB;if(i===Qn)return n.RGBA;if(i===To)return n.DEPTH_COMPONENT;if(i===Oo)return n.DEPTH_STENCIL;if(i===th)return n.RED;if(i===tc)return n.RED_INTEGER;if(i===jr)return n.RG;if(i===nh)return n.RG_INTEGER;if(i===ih)return n.RGBA_INTEGER;if(i===nc||i===ic||i===rc||i===sc)if(o===Et)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===nc)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ic)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===rc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===sc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===nc)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ic)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===rc)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===sc)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===rh||i===sh||i===oh||i===ah)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===rh)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===sh)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===oh)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ah)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ch||i===lh||i===hh)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===ch||i===lh)return o===Et?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===hh)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===uh||i===fh||i===dh||i===ph||i===mh||i===gh||i===xh||i===vh||i===yh||i===_h||i===bh||i===Mh||i===Eh||i===wh)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===uh)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===fh)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===dh)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ph)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===mh)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===gh)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===xh)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===vh)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===yh)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===_h)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===bh)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Mh)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Eh)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===wh)return o===Et?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Sh||i===Th||i===Ah)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Sh)return o===Et?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Th)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ah)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Rh||i===Ch||i===Ih||i===Ph)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Rh)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Ch)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ih)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ph)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ho?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var e3=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,t3=`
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

}`,od=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Ga(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new yt({vertexShader:e3,fragmentShader:t3,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Oe(new vt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ad=class extends Er{constructor(e,t){super();let i=this,r=null,s=1,o=null,a="local-floor",c=1,l=null,u=null,f=null,d=null,h=null,g=null,x=typeof XRWebGLBinding<"u",m=new od,p={},_=t.getContextAttributes(),y=null,v=null,M=[],E=[],R=new be,A=null,S=new Yt;S.viewport=new rt;let b=new Yt;b.viewport=new rt;let w=[S,b],T=new Ul,C=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let Z=M[J];return Z===void 0&&(Z=new Io,M[J]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(J){let Z=M[J];return Z===void 0&&(Z=new Io,M[J]=Z),Z.getGripSpace()},this.getHand=function(J){let Z=M[J];return Z===void 0&&(Z=new Io,M[J]=Z),Z.getHandSpace()};function L(J){let Z=E.indexOf(J.inputSource);if(Z===-1)return;let ge=M[Z];ge!==void 0&&(ge.update(J.inputSource,J.frame,l||o),ge.dispatchEvent({type:J.type,data:J.inputSource}))}function F(){r.removeEventListener("select",L),r.removeEventListener("selectstart",L),r.removeEventListener("selectend",L),r.removeEventListener("squeeze",L),r.removeEventListener("squeezestart",L),r.removeEventListener("squeezeend",L),r.removeEventListener("end",F),r.removeEventListener("inputsourceschange",z);for(let J=0;J<M.length;J++){let Z=E[J];Z!==null&&(E[J]=null,M[J].disconnect(Z))}C=null,I=null,m.reset();for(let J in p)delete p[J];e.setRenderTarget(y),h=null,d=null,f=null,r=null,v=null,ce.stop(),i.isPresenting=!1,e.setPixelRatio(A),e.setSize(R.width,R.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){s=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(J){l=J},this.getBaseLayer=function(){return d!==null?d:h},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(r,t)),f},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(J){if(r=J,r!==null){if(y=e.getRenderTarget(),r.addEventListener("select",L),r.addEventListener("selectstart",L),r.addEventListener("selectend",L),r.addEventListener("squeeze",L),r.addEventListener("squeezestart",L),r.addEventListener("squeezeend",L),r.addEventListener("end",F),r.addEventListener("inputsourceschange",z),_.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(R),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ge=null,Te=null,we=null;_.depth&&(we=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ge=_.stencil?Oo:To,Te=_.stencil?Ho:Ar);let De={colorFormat:t.RGBA8,depthFormat:we,scaleFactor:s};f=this.getBinding(),d=f.createProjectionLayer(De),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),v=new Kt(d.textureWidth,d.textureHeight,{format:Qn,type:gi,depthTexture:new Va(d.textureWidth,d.textureHeight,Te,void 0,void 0,void 0,void 0,void 0,void 0,ge),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let ge={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:s};h=new XRWebGLLayer(r,t,ge),r.updateRenderState({baseLayer:h}),e.setPixelRatio(1),e.setSize(h.framebufferWidth,h.framebufferHeight,!1),v=new Kt(h.framebufferWidth,h.framebufferHeight,{format:Qn,type:gi,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),ce.setContext(r),ce.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function z(J){for(let Z=0;Z<J.removed.length;Z++){let ge=J.removed[Z],Te=E.indexOf(ge);Te>=0&&(E[Te]=null,M[Te].disconnect(ge))}for(let Z=0;Z<J.added.length;Z++){let ge=J.added[Z],Te=E.indexOf(ge);if(Te===-1){for(let De=0;De<M.length;De++)if(De>=E.length){E.push(ge),Te=De;break}else if(E[De]===null){E[De]=ge,Te=De;break}if(Te===-1)break}let we=M[Te];we&&we.connect(ge)}}let D=new k,V=new k;function N(J,Z,ge){D.setFromMatrixPosition(Z.matrixWorld),V.setFromMatrixPosition(ge.matrixWorld);let Te=D.distanceTo(V),we=Z.projectionMatrix.elements,De=ge.projectionMatrix.elements,Xe=we[14]/(we[10]-1),B=we[14]/(we[10]+1),q=(we[9]+1)/we[5],G=(we[9]-1)/we[5],K=(we[8]-1)/we[0],X=(De[8]+1)/De[0],te=Xe*K,ie=Xe*X,oe=Te/(-K+X),pe=oe*-K;if(Z.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(pe),J.translateZ(oe),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),we[10]===-1)J.projectionMatrix.copy(Z.projectionMatrix),J.projectionMatrixInverse.copy(Z.projectionMatrixInverse);else{let _e=Xe+oe,U=B+oe,P=te-pe,W=ie+(Te-pe),Q=q*B/U*_e,ue=G*B/U*_e;J.projectionMatrix.makePerspective(P,W,Q,ue,_e,U),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function H(J,Z){Z===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(Z.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(r===null)return;let Z=J.near,ge=J.far;m.texture!==null&&(m.depthNear>0&&(Z=m.depthNear),m.depthFar>0&&(ge=m.depthFar)),T.near=b.near=S.near=Z,T.far=b.far=S.far=ge,(C!==T.near||I!==T.far)&&(r.updateRenderState({depthNear:T.near,depthFar:T.far}),C=T.near,I=T.far),T.layers.mask=J.layers.mask|6,S.layers.mask=T.layers.mask&3,b.layers.mask=T.layers.mask&5;let Te=J.parent,we=T.cameras;H(T,Te);for(let De=0;De<we.length;De++)H(we[De],Te);we.length===2?N(T,S,b):T.projectionMatrix.copy(S.projectionMatrix),$(J,T,Te)};function $(J,Z,ge){ge===null?J.matrix.copy(Z.matrixWorld):(J.matrix.copy(ge.matrixWorld),J.matrix.invert(),J.matrix.multiply(Z.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(Z.projectionMatrix),J.projectionMatrixInverse.copy(Z.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Ao*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return T},this.getFoveation=function(){if(!(d===null&&h===null))return c},this.setFoveation=function(J){c=J,d!==null&&(d.fixedFoveation=J),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=J)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(T)},this.getCameraTexture=function(J){return p[J]};let j=null;function se(J,Z){if(u=Z.getViewerPose(l||o),g=Z,u!==null){let ge=u.views;h!==null&&(e.setRenderTargetFramebuffer(v,h.framebuffer),e.setRenderTarget(v));let Te=!1;ge.length!==T.cameras.length&&(T.cameras.length=0,Te=!0);for(let B=0;B<ge.length;B++){let q=ge[B],G=null;if(h!==null)G=h.getViewport(q);else{let X=f.getViewSubImage(d,q);G=X.viewport,B===0&&(e.setRenderTargetTextures(v,X.colorTexture,X.depthStencilTexture),e.setRenderTarget(v))}let K=w[B];K===void 0&&(K=new Yt,K.layers.enable(B),K.viewport=new rt,w[B]=K),K.matrix.fromArray(q.transform.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale),K.projectionMatrix.fromArray(q.projectionMatrix),K.projectionMatrixInverse.copy(K.projectionMatrix).invert(),K.viewport.set(G.x,G.y,G.width,G.height),B===0&&(T.matrix.copy(K.matrix),T.matrix.decompose(T.position,T.quaternion,T.scale)),Te===!0&&T.cameras.push(K)}let we=r.enabledFeatures;if(we&&we.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){f=i.getBinding();let B=f.getDepthInformation(ge[0]);B&&B.isValid&&B.texture&&m.init(B,r.renderState)}if(we&&we.includes("camera-access")&&x){e.state.unbindTexture(),f=i.getBinding();for(let B=0;B<ge.length;B++){let q=ge[B].camera;if(q){let G=p[q];G||(G=new Ga,p[q]=G);let K=f.getCameraImage(q);G.sourceTexture=K}}}}for(let ge=0;ge<M.length;ge++){let Te=E[ge],we=M[ge];Te!==null&&we!==void 0&&we.update(Te,Z,l||o)}j&&j(J,Z),Z.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Z}),g=null}let ce=new rm;ce.setAnimationLoop(se),this.setAnimationLoop=function(J){j=J},this.dispose=function(){}}},Vs=new mn,n3=new ze;function i3(n,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,Gf(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function r(m,p,_,y,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(m,p):p.isMeshToonMaterial?(s(m,p),f(m,p)):p.isMeshPhongMaterial?(s(m,p),u(m,p)):p.isMeshStandardMaterial?(s(m,p),d(m,p),p.isMeshPhysicalMaterial&&h(m,p,v)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),x(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,_,y):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===an&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===an&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let _=e.get(p),y=_.envMap,v=_.envMapRotation;y&&(m.envMap.value=y,Vs.copy(v),Vs.x*=-1,Vs.y*=-1,Vs.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Vs.y*=-1,Vs.z*=-1),m.envMapRotation.value.setFromMatrix4(n3.makeRotationFromEuler(Vs)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,_,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*_,m.scale.value=y*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function f(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function h(m,p,_){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===an&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let _=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function r3(n,e,t,i){let r={},s={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,y){let v=y.program;i.uniformBlockBinding(_,v)}function l(_,y){let v=r[_.id];v===void 0&&(g(_),v=u(_),r[_.id]=v,_.addEventListener("dispose",m));let M=y.program;i.updateUBOMapping(_,M);let E=e.render.frame;s[_.id]!==E&&(d(_),s[_.id]=E)}function u(_){let y=f();_.__bindingPointIndex=y;let v=n.createBuffer(),M=_.__size,E=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,M,E),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,v),v}function f(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(_){let y=r[_.id],v=_.uniforms,M=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let E=0,R=v.length;E<R;E++){let A=Array.isArray(v[E])?v[E]:[v[E]];for(let S=0,b=A.length;S<b;S++){let w=A[S];if(h(w,E,S,M)===!0){let T=w.__offset,C=Array.isArray(w.value)?w.value:[w.value],I=0;for(let L=0;L<C.length;L++){let F=C[L],z=x(F);typeof F=="number"||typeof F=="boolean"?(w.__data[0]=F,n.bufferSubData(n.UNIFORM_BUFFER,T+I,w.__data)):F.isMatrix3?(w.__data[0]=F.elements[0],w.__data[1]=F.elements[1],w.__data[2]=F.elements[2],w.__data[3]=0,w.__data[4]=F.elements[3],w.__data[5]=F.elements[4],w.__data[6]=F.elements[5],w.__data[7]=0,w.__data[8]=F.elements[6],w.__data[9]=F.elements[7],w.__data[10]=F.elements[8],w.__data[11]=0):(F.toArray(w.__data,I),I+=z.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,T,w.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(_,y,v,M){let E=_.value,R=y+"_"+v;if(M[R]===void 0)return typeof E=="number"||typeof E=="boolean"?M[R]=E:M[R]=E.clone(),!0;{let A=M[R];if(typeof E=="number"||typeof E=="boolean"){if(A!==E)return M[R]=E,!0}else if(A.equals(E)===!1)return A.copy(E),!0}return!1}function g(_){let y=_.uniforms,v=0,M=16;for(let R=0,A=y.length;R<A;R++){let S=Array.isArray(y[R])?y[R]:[y[R]];for(let b=0,w=S.length;b<w;b++){let T=S[b],C=Array.isArray(T.value)?T.value:[T.value];for(let I=0,L=C.length;I<L;I++){let F=C[I],z=x(F),D=v%M,V=D%z.boundary,N=D+V;v+=V,N!==0&&M-N<z.storage&&(v+=M-N),T.__data=new Float32Array(z.storage/Float32Array.BYTES_PER_ELEMENT),T.__offset=v,v+=z.storage}}}let E=v%M;return E>0&&(v+=M-E),_.__size=v,_.__cache={},this}function x(_){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=48,y.storage=48):_.isMatrix4?(y.boundary=64,y.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),y}function m(_){let y=_.target;y.removeEventListener("dispose",m);let v=o.indexOf(y.__bindingPointIndex);o.splice(v,1),n.deleteBuffer(r[y.id]),delete r[y.id],delete s[y.id]}function p(){for(let _ in r)n.deleteBuffer(r[_]);o=[],r={},s={}}return{bind:c,update:l,dispose:p}}var Bh=class{constructor(e={}){let{canvas:t=A0(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let h;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=i.getContextAttributes().alpha}else h=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,p=null,_=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Tr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,M=!1;this._outputColorSpace=Ut;let E=0,R=0,A=null,S=-1,b=null,w=new rt,T=new rt,C=null,I=new Le(0),L=0,F=t.width,z=t.height,D=1,V=null,N=null,H=new rt(0,0,F,z),$=new rt(0,0,F,z),j=!1,se=new tr,ce=!1,J=!1,Z=new ze,ge=new k,Te=new rt,we={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},De=!1;function Xe(){return A===null?D:1}let B=i;function q(O,le){return t.getContext(O,le)}try{let O={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",Ce,!1),t.addEventListener("webglcontextrestored",Be,!1),t.addEventListener("webglcontextcreationerror",Se,!1),B===null){let le="webgl2";if(B=q(le,O),B===null)throw q(le)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(O){throw console.error("THREE.WebGLRenderer: "+O.message),O}let G,K,X,te,ie,oe,pe,_e,U,P,W,Q,ue,Y,me,fe,ae,re,ne,de,ve,Re,Ae,Ne;function ee(){G=new M_(B),G.init(),Re=new Qb(B,G),K=new m_(B,G,e,Re),X=new Jb(B,G),K.reversedDepthBuffer&&d&&X.buffers.depth.setReversed(!0),te=new S_(B),ie=new Hb,oe=new jb(B,G,X,ie,K,Re,te),pe=new x_(v),_e=new b_(v),U=new Px(B),Ae=new d_(B,U),P=new E_(B,U,te,Ae),W=new A_(B,P,U,te),ne=new T_(B,K,oe),fe=new g_(ie),Q=new Bb(v,pe,_e,G,K,Ae,fe),ue=new i3(v,ie),Y=new kb,me=new qb(G),re=new f_(v,pe,_e,X,W,h,c),ae=new $b(v,W,K),Ne=new r3(B,te,K,X),de=new p_(B,G,te),ve=new w_(B,G,te),te.programs=Q.programs,v.capabilities=K,v.extensions=G,v.properties=ie,v.renderLists=Y,v.shadowMap=ae,v.state=X,v.info=te}ee();let Me=new ad(v,B);this.xr=Me,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let O=G.get("WEBGL_lose_context");O&&O.loseContext()},this.forceContextRestore=function(){let O=G.get("WEBGL_lose_context");O&&O.restoreContext()},this.getPixelRatio=function(){return D},this.setPixelRatio=function(O){O!==void 0&&(D=O,this.setSize(F,z,!1))},this.getSize=function(O){return O.set(F,z)},this.setSize=function(O,le,xe=!0){if(Me.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=O,z=le,t.width=Math.floor(O*D),t.height=Math.floor(le*D),xe===!0&&(t.style.width=O+"px",t.style.height=le+"px"),this.setViewport(0,0,O,le)},this.getDrawingBufferSize=function(O){return O.set(F*D,z*D).floor()},this.setDrawingBufferSize=function(O,le,xe){F=O,z=le,D=xe,t.width=Math.floor(O*xe),t.height=Math.floor(le*xe),this.setViewport(0,0,O,le)},this.getCurrentViewport=function(O){return O.copy(w)},this.getViewport=function(O){return O.copy(H)},this.setViewport=function(O,le,xe,ye){O.isVector4?H.set(O.x,O.y,O.z,O.w):H.set(O,le,xe,ye),X.viewport(w.copy(H).multiplyScalar(D).round())},this.getScissor=function(O){return O.copy($)},this.setScissor=function(O,le,xe,ye){O.isVector4?$.set(O.x,O.y,O.z,O.w):$.set(O,le,xe,ye),X.scissor(T.copy($).multiplyScalar(D).round())},this.getScissorTest=function(){return j},this.setScissorTest=function(O){X.setScissorTest(j=O)},this.setOpaqueSort=function(O){V=O},this.setTransparentSort=function(O){N=O},this.getClearColor=function(O){return O.copy(re.getClearColor())},this.setClearColor=function(){re.setClearColor(...arguments)},this.getClearAlpha=function(){return re.getClearAlpha()},this.setClearAlpha=function(){re.setClearAlpha(...arguments)},this.clear=function(O=!0,le=!0,xe=!0){let ye=0;if(O){let he=!1;if(A!==null){let Fe=A.texture.format;he=Fe===ih||Fe===nh||Fe===tc}if(he){let Fe=A.texture.type,ke=Fe===gi||Fe===Ar||Fe===Bo||Fe===Ho||Fe===Ql||Fe===eh,We=re.getClearColor(),Ge=re.getClearAlpha(),nt=We.r,it=We.g,Ze=We.b;ke?(g[0]=nt,g[1]=it,g[2]=Ze,g[3]=Ge,B.clearBufferuiv(B.COLOR,0,g)):(x[0]=nt,x[1]=it,x[2]=Ze,x[3]=Ge,B.clearBufferiv(B.COLOR,0,x))}else ye|=B.COLOR_BUFFER_BIT}le&&(ye|=B.DEPTH_BUFFER_BIT),xe&&(ye|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear(ye)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Ce,!1),t.removeEventListener("webglcontextrestored",Be,!1),t.removeEventListener("webglcontextcreationerror",Se,!1),re.dispose(),Y.dispose(),me.dispose(),ie.dispose(),pe.dispose(),_e.dispose(),W.dispose(),Ae.dispose(),Ne.dispose(),Q.dispose(),Me.dispose(),Me.removeEventListener("sessionstart",kt),Me.removeEventListener("sessionend",Ni),vi.stop()};function Ce(O){O.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function Be(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;let O=te.autoReset,le=ae.enabled,xe=ae.autoUpdate,ye=ae.needsUpdate,he=ae.type;ee(),te.autoReset=O,ae.enabled=le,ae.autoUpdate=xe,ae.needsUpdate=ye,ae.type=he}function Se(O){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",O.statusMessage)}function Ee(O){let le=O.target;le.removeEventListener("dispose",Ee),Pe(le)}function Pe(O){Ue(O),ie.remove(O)}function Ue(O){let le=ie.get(O).programs;le!==void 0&&(le.forEach(function(xe){Q.releaseProgram(xe)}),O.isShaderMaterial&&Q.releaseShaderCache(O))}this.renderBufferDirect=function(O,le,xe,ye,he,Fe){le===null&&(le=we);let ke=he.isMesh&&he.matrixWorld.determinant()<0,We=Gg(O,le,xe,ye,he);X.setMaterial(ye,ke);let Ge=xe.index,nt=1;if(ye.wireframe===!0){if(Ge=P.getWireframeAttribute(xe),Ge===void 0)return;nt=2}let it=xe.drawRange,Ze=xe.attributes.position,pt=it.start*nt,wt=(it.start+it.count)*nt;Fe!==null&&(pt=Math.max(pt,Fe.start*nt),wt=Math.min(wt,(Fe.start+Fe.count)*nt)),Ge!==null?(pt=Math.max(pt,0),wt=Math.min(wt,Ge.count)):Ze!=null&&(pt=Math.max(pt,0),wt=Math.min(wt,Ze.count));let qt=wt-pt;if(qt<0||qt===1/0)return;Ae.setup(he,ye,We,xe,Ge);let Dt,Tt=de;if(Ge!==null&&(Dt=U.get(Ge),Tt=ve,Tt.setIndex(Dt)),he.isMesh)ye.wireframe===!0?(X.setLineWidth(ye.wireframeLinewidth*Xe()),Tt.setMode(B.LINES)):Tt.setMode(B.TRIANGLES);else if(he.isLine){let et=ye.linewidth;et===void 0&&(et=1),X.setLineWidth(et*Xe()),he.isLineSegments?Tt.setMode(B.LINES):he.isLineLoop?Tt.setMode(B.LINE_LOOP):Tt.setMode(B.LINE_STRIP)}else he.isPoints?Tt.setMode(B.POINTS):he.isSprite&&Tt.setMode(B.TRIANGLES);if(he.isBatchedMesh)if(he._multiDrawInstances!==null)Ro("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Tt.renderMultiDrawInstances(he._multiDrawStarts,he._multiDrawCounts,he._multiDrawCount,he._multiDrawInstances);else if(G.get("WEBGL_multi_draw"))Tt.renderMultiDraw(he._multiDrawStarts,he._multiDrawCounts,he._multiDrawCount);else{let et=he._multiDrawStarts,zt=he._multiDrawCounts,bt=he._multiDrawCount,ci=Ge?U.get(Ge).bytesPerElement:1,lo=ie.get(ye).currentProgram.getUniforms();for(let li=0;li<bt;li++)lo.setValue(B,"_gl_DrawID",li),Tt.render(et[li]/ci,zt[li])}else if(he.isInstancedMesh)Tt.renderInstances(pt,qt,he.count);else if(xe.isInstancedBufferGeometry){let et=xe._maxInstanceCount!==void 0?xe._maxInstanceCount:1/0,zt=Math.min(xe.instanceCount,et);Tt.renderInstances(pt,qt,zt)}else Tt.render(pt,qt)};function qe(O,le,xe){O.transparent===!0&&O.side===rn&&O.forceSinglePass===!1?(O.side=an,O.needsUpdate=!0,Bc(O,le,xe),O.side=br,O.needsUpdate=!0,Bc(O,le,xe),O.side=rn):Bc(O,le,xe)}this.compile=function(O,le,xe=null){xe===null&&(xe=O),p=me.get(xe),p.init(le),y.push(p),xe.traverseVisible(function(he){he.isLight&&he.layers.test(le.layers)&&(p.pushLight(he),he.castShadow&&p.pushShadow(he))}),O!==xe&&O.traverseVisible(function(he){he.isLight&&he.layers.test(le.layers)&&(p.pushLight(he),he.castShadow&&p.pushShadow(he))}),p.setupLights();let ye=new Set;return O.traverse(function(he){if(!(he.isMesh||he.isPoints||he.isLine||he.isSprite))return;let Fe=he.material;if(Fe)if(Array.isArray(Fe))for(let ke=0;ke<Fe.length;ke++){let We=Fe[ke];qe(We,xe,he),ye.add(We)}else qe(Fe,xe,he),ye.add(Fe)}),p=y.pop(),ye},this.compileAsync=function(O,le,xe=null){let ye=this.compile(O,le,xe);return new Promise(he=>{function Fe(){if(ye.forEach(function(ke){ie.get(ke).currentProgram.isReady()&&ye.delete(ke)}),ye.size===0){he(O);return}setTimeout(Fe,10)}G.get("KHR_parallel_shader_compile")!==null?Fe():setTimeout(Fe,10)})};let Ke=null;function It(O){Ke&&Ke(O)}function kt(){vi.stop()}function Ni(){vi.start()}let vi=new rm;vi.setAnimationLoop(It),typeof self<"u"&&vi.setContext(self),this.setAnimationLoop=function(O){Ke=O,Me.setAnimationLoop(O),O===null?vi.stop():vi.start()},Me.addEventListener("sessionstart",kt),Me.addEventListener("sessionend",Ni),this.render=function(O,le){if(le!==void 0&&le.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),le.parent===null&&le.matrixWorldAutoUpdate===!0&&le.updateMatrixWorld(),Me.enabled===!0&&Me.isPresenting===!0&&(Me.cameraAutoUpdate===!0&&Me.updateCamera(le),le=Me.getCamera()),O.isScene===!0&&O.onBeforeRender(v,O,le,A),p=me.get(O,y.length),p.init(le),y.push(p),Z.multiplyMatrices(le.projectionMatrix,le.matrixWorldInverse),se.setFromProjectionMatrix(Z,Ei,le.reversedDepth),J=this.localClippingEnabled,ce=fe.init(this.clippingPlanes,J),m=Y.get(O,_.length),m.init(),_.push(m),Me.enabled===!0&&Me.isPresenting===!0){let Fe=v.xr.getDepthSensingMesh();Fe!==null&&Nu(Fe,le,-1/0,v.sortObjects)}Nu(O,le,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(V,N),De=Me.enabled===!1||Me.isPresenting===!1||Me.hasDepthSensing()===!1,De&&re.addToRenderList(m,O),this.info.render.frame++,ce===!0&&fe.beginShadows();let xe=p.state.shadowsArray;ae.render(xe,O,le),ce===!0&&fe.endShadows(),this.info.autoReset===!0&&this.info.reset();let ye=m.opaque,he=m.transmissive;if(p.setupLights(),le.isArrayCamera){let Fe=le.cameras;if(he.length>0)for(let ke=0,We=Fe.length;ke<We;ke++){let Ge=Fe[ke];up(ye,he,O,Ge)}De&&re.render(O);for(let ke=0,We=Fe.length;ke<We;ke++){let Ge=Fe[ke];hp(m,O,Ge,Ge.viewport)}}else he.length>0&&up(ye,he,O,le),De&&re.render(O),hp(m,O,le);A!==null&&R===0&&(oe.updateMultisampleRenderTarget(A),oe.updateRenderTargetMipmap(A)),O.isScene===!0&&O.onAfterRender(v,O,le),Ae.resetDefaultState(),S=-1,b=null,y.pop(),y.length>0?(p=y[y.length-1],ce===!0&&fe.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,_.pop(),_.length>0?m=_[_.length-1]:m=null};function Nu(O,le,xe,ye){if(O.visible===!1)return;if(O.layers.test(le.layers)){if(O.isGroup)xe=O.renderOrder;else if(O.isLOD)O.autoUpdate===!0&&O.update(le);else if(O.isLight)p.pushLight(O),O.castShadow&&p.pushShadow(O);else if(O.isSprite){if(!O.frustumCulled||se.intersectsSprite(O)){ye&&Te.setFromMatrixPosition(O.matrixWorld).applyMatrix4(Z);let ke=W.update(O),We=O.material;We.visible&&m.push(O,ke,We,xe,Te.z,null)}}else if((O.isMesh||O.isLine||O.isPoints)&&(!O.frustumCulled||se.intersectsObject(O))){let ke=W.update(O),We=O.material;if(ye&&(O.boundingSphere!==void 0?(O.boundingSphere===null&&O.computeBoundingSphere(),Te.copy(O.boundingSphere.center)):(ke.boundingSphere===null&&ke.computeBoundingSphere(),Te.copy(ke.boundingSphere.center)),Te.applyMatrix4(O.matrixWorld).applyMatrix4(Z)),Array.isArray(We)){let Ge=ke.groups;for(let nt=0,it=Ge.length;nt<it;nt++){let Ze=Ge[nt],pt=We[Ze.materialIndex];pt&&pt.visible&&m.push(O,ke,pt,xe,Te.z,Ze)}}else We.visible&&m.push(O,ke,We,xe,Te.z,null)}}let Fe=O.children;for(let ke=0,We=Fe.length;ke<We;ke++)Nu(Fe[ke],le,xe,ye)}function hp(O,le,xe,ye){let he=O.opaque,Fe=O.transmissive,ke=O.transparent;p.setupLightsView(xe),ce===!0&&fe.setGlobalState(v.clippingPlanes,xe),ye&&X.viewport(w.copy(ye)),he.length>0&&Nc(he,le,xe),Fe.length>0&&Nc(Fe,le,xe),ke.length>0&&Nc(ke,le,xe),X.buffers.depth.setTest(!0),X.buffers.depth.setMask(!0),X.buffers.color.setMask(!0),X.setPolygonOffset(!1)}function up(O,le,xe,ye){if((xe.isScene===!0?xe.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[ye.id]===void 0&&(p.state.transmissionRenderTarget[ye.id]=new Kt(1,1,{generateMipmaps:!0,type:G.has("EXT_color_buffer_half_float")||G.has("EXT_color_buffer_float")?rr:gi,minFilter:At,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:xt.workingColorSpace}));let Fe=p.state.transmissionRenderTarget[ye.id],ke=ye.viewport||w;Fe.setSize(ke.z*v.transmissionResolutionScale,ke.w*v.transmissionResolutionScale);let We=v.getRenderTarget(),Ge=v.getActiveCubeFace(),nt=v.getActiveMipmapLevel();v.setRenderTarget(Fe),v.getClearColor(I),L=v.getClearAlpha(),L<1&&v.setClearColor(16777215,.5),v.clear(),De&&re.render(xe);let it=v.toneMapping;v.toneMapping=Tr;let Ze=ye.viewport;if(ye.viewport!==void 0&&(ye.viewport=void 0),p.setupLightsView(ye),ce===!0&&fe.setGlobalState(v.clippingPlanes,ye),Nc(O,xe,ye),oe.updateMultisampleRenderTarget(Fe),oe.updateRenderTargetMipmap(Fe),G.has("WEBGL_multisampled_render_to_texture")===!1){let pt=!1;for(let wt=0,qt=le.length;wt<qt;wt++){let Dt=le[wt],Tt=Dt.object,et=Dt.geometry,zt=Dt.material,bt=Dt.group;if(zt.side===rn&&Tt.layers.test(ye.layers)){let ci=zt.side;zt.side=an,zt.needsUpdate=!0,fp(Tt,xe,ye,et,zt,bt),zt.side=ci,zt.needsUpdate=!0,pt=!0}}pt===!0&&(oe.updateMultisampleRenderTarget(Fe),oe.updateRenderTargetMipmap(Fe))}v.setRenderTarget(We,Ge,nt),v.setClearColor(I,L),Ze!==void 0&&(ye.viewport=Ze),v.toneMapping=it}function Nc(O,le,xe){let ye=le.isScene===!0?le.overrideMaterial:null;for(let he=0,Fe=O.length;he<Fe;he++){let ke=O[he],We=ke.object,Ge=ke.geometry,nt=ke.group,it=ke.material;it.allowOverride===!0&&ye!==null&&(it=ye),We.layers.test(xe.layers)&&fp(We,le,xe,Ge,it,nt)}}function fp(O,le,xe,ye,he,Fe){O.onBeforeRender(v,le,xe,ye,he,Fe),O.modelViewMatrix.multiplyMatrices(xe.matrixWorldInverse,O.matrixWorld),O.normalMatrix.getNormalMatrix(O.modelViewMatrix),he.onBeforeRender(v,le,xe,ye,O,Fe),he.transparent===!0&&he.side===rn&&he.forceSinglePass===!1?(he.side=an,he.needsUpdate=!0,v.renderBufferDirect(xe,le,ye,he,O,Fe),he.side=br,he.needsUpdate=!0,v.renderBufferDirect(xe,le,ye,he,O,Fe),he.side=rn):v.renderBufferDirect(xe,le,ye,he,O,Fe),O.onAfterRender(v,le,xe,ye,he,Fe)}function Bc(O,le,xe){le.isScene!==!0&&(le=we);let ye=ie.get(O),he=p.state.lights,Fe=p.state.shadowsArray,ke=he.state.version,We=Q.getParameters(O,he.state,Fe,le,xe),Ge=Q.getProgramCacheKey(We),nt=ye.programs;ye.environment=O.isMeshStandardMaterial?le.environment:null,ye.fog=le.fog,ye.envMap=(O.isMeshStandardMaterial?_e:pe).get(O.envMap||ye.environment),ye.envMapRotation=ye.environment!==null&&O.envMap===null?le.environmentRotation:O.envMapRotation,nt===void 0&&(O.addEventListener("dispose",Ee),nt=new Map,ye.programs=nt);let it=nt.get(Ge);if(it!==void 0){if(ye.currentProgram===it&&ye.lightsStateVersion===ke)return pp(O,We),it}else We.uniforms=Q.getUniforms(O),O.onBeforeCompile(We,v),it=Q.acquireProgram(We,Ge),nt.set(Ge,it),ye.uniforms=We.uniforms;let Ze=ye.uniforms;return(!O.isShaderMaterial&&!O.isRawShaderMaterial||O.clipping===!0)&&(Ze.clippingPlanes=fe.uniform),pp(O,We),ye.needsLights=Xg(O),ye.lightsStateVersion=ke,ye.needsLights&&(Ze.ambientLightColor.value=he.state.ambient,Ze.lightProbe.value=he.state.probe,Ze.directionalLights.value=he.state.directional,Ze.directionalLightShadows.value=he.state.directionalShadow,Ze.spotLights.value=he.state.spot,Ze.spotLightShadows.value=he.state.spotShadow,Ze.rectAreaLights.value=he.state.rectArea,Ze.ltc_1.value=he.state.rectAreaLTC1,Ze.ltc_2.value=he.state.rectAreaLTC2,Ze.pointLights.value=he.state.point,Ze.pointLightShadows.value=he.state.pointShadow,Ze.hemisphereLights.value=he.state.hemi,Ze.directionalShadowMap.value=he.state.directionalShadowMap,Ze.directionalShadowMatrix.value=he.state.directionalShadowMatrix,Ze.spotShadowMap.value=he.state.spotShadowMap,Ze.spotLightMatrix.value=he.state.spotLightMatrix,Ze.spotLightMap.value=he.state.spotLightMap,Ze.pointShadowMap.value=he.state.pointShadowMap,Ze.pointShadowMatrix.value=he.state.pointShadowMatrix),ye.currentProgram=it,ye.uniformsList=null,it}function dp(O){if(O.uniformsList===null){let le=O.currentProgram.getUniforms();O.uniformsList=Vo.seqWithValue(le.seq,O.uniforms)}return O.uniformsList}function pp(O,le){let xe=ie.get(O);xe.outputColorSpace=le.outputColorSpace,xe.batching=le.batching,xe.batchingColor=le.batchingColor,xe.instancing=le.instancing,xe.instancingColor=le.instancingColor,xe.instancingMorph=le.instancingMorph,xe.skinning=le.skinning,xe.morphTargets=le.morphTargets,xe.morphNormals=le.morphNormals,xe.morphColors=le.morphColors,xe.morphTargetsCount=le.morphTargetsCount,xe.numClippingPlanes=le.numClippingPlanes,xe.numIntersection=le.numClipIntersection,xe.vertexAlphas=le.vertexAlphas,xe.vertexTangents=le.vertexTangents,xe.toneMapping=le.toneMapping}function Gg(O,le,xe,ye,he){le.isScene!==!0&&(le=we),oe.resetTextureUnits();let Fe=le.fog,ke=ye.isMeshStandardMaterial?le.environment:null,We=A===null?v.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:ws,Ge=(ye.isMeshStandardMaterial?_e:pe).get(ye.envMap||ke),nt=ye.vertexColors===!0&&!!xe.attributes.color&&xe.attributes.color.itemSize===4,it=!!xe.attributes.tangent&&(!!ye.normalMap||ye.anisotropy>0),Ze=!!xe.morphAttributes.position,pt=!!xe.morphAttributes.normal,wt=!!xe.morphAttributes.color,qt=Tr;ye.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(qt=v.toneMapping);let Dt=xe.morphAttributes.position||xe.morphAttributes.normal||xe.morphAttributes.color,Tt=Dt!==void 0?Dt.length:0,et=ie.get(ye),zt=p.state.lights;if(ce===!0&&(J===!0||O!==b)){let zn=O===b&&ye.id===S;fe.setState(ye,O,zn)}let bt=!1;ye.version===et.__version?(et.needsLights&&et.lightsStateVersion!==zt.state.version||et.outputColorSpace!==We||he.isBatchedMesh&&et.batching===!1||!he.isBatchedMesh&&et.batching===!0||he.isBatchedMesh&&et.batchingColor===!0&&he.colorTexture===null||he.isBatchedMesh&&et.batchingColor===!1&&he.colorTexture!==null||he.isInstancedMesh&&et.instancing===!1||!he.isInstancedMesh&&et.instancing===!0||he.isSkinnedMesh&&et.skinning===!1||!he.isSkinnedMesh&&et.skinning===!0||he.isInstancedMesh&&et.instancingColor===!0&&he.instanceColor===null||he.isInstancedMesh&&et.instancingColor===!1&&he.instanceColor!==null||he.isInstancedMesh&&et.instancingMorph===!0&&he.morphTexture===null||he.isInstancedMesh&&et.instancingMorph===!1&&he.morphTexture!==null||et.envMap!==Ge||ye.fog===!0&&et.fog!==Fe||et.numClippingPlanes!==void 0&&(et.numClippingPlanes!==fe.numPlanes||et.numIntersection!==fe.numIntersection)||et.vertexAlphas!==nt||et.vertexTangents!==it||et.morphTargets!==Ze||et.morphNormals!==pt||et.morphColors!==wt||et.toneMapping!==qt||et.morphTargetsCount!==Tt)&&(bt=!0):(bt=!0,et.__version=ye.version);let ci=et.currentProgram;bt===!0&&(ci=Bc(ye,le,he));let lo=!1,li=!1,ma=!1,Vt=ci.getUniforms(),yi=et.uniforms;if(X.useProgram(ci.program)&&(lo=!0,li=!0,ma=!0),ye.id!==S&&(S=ye.id,li=!0),lo||b!==O){X.buffers.depth.getReversed()&&O.reversedDepth!==!0&&(O._reversedDepth=!0,O.updateProjectionMatrix()),Vt.setValue(B,"projectionMatrix",O.projectionMatrix),Vt.setValue(B,"viewMatrix",O.matrixWorldInverse);let Jn=Vt.map.cameraPosition;Jn!==void 0&&Jn.setValue(B,ge.setFromMatrixPosition(O.matrixWorld)),K.logarithmicDepthBuffer&&Vt.setValue(B,"logDepthBufFC",2/(Math.log(O.far+1)/Math.LN2)),(ye.isMeshPhongMaterial||ye.isMeshToonMaterial||ye.isMeshLambertMaterial||ye.isMeshBasicMaterial||ye.isMeshStandardMaterial||ye.isShaderMaterial)&&Vt.setValue(B,"isOrthographic",O.isOrthographicCamera===!0),b!==O&&(b=O,li=!0,ma=!0)}if(he.isSkinnedMesh){Vt.setOptional(B,he,"bindMatrix"),Vt.setOptional(B,he,"bindMatrixInverse");let zn=he.skeleton;zn&&(zn.boneTexture===null&&zn.computeBoneTexture(),Vt.setValue(B,"boneTexture",zn.boneTexture,oe))}he.isBatchedMesh&&(Vt.setOptional(B,he,"batchingTexture"),Vt.setValue(B,"batchingTexture",he._matricesTexture,oe),Vt.setOptional(B,he,"batchingIdTexture"),Vt.setValue(B,"batchingIdTexture",he._indirectTexture,oe),Vt.setOptional(B,he,"batchingColorTexture"),he._colorsTexture!==null&&Vt.setValue(B,"batchingColorTexture",he._colorsTexture,oe));let _i=xe.morphAttributes;if((_i.position!==void 0||_i.normal!==void 0||_i.color!==void 0)&&ne.update(he,xe,ci),(li||et.receiveShadow!==he.receiveShadow)&&(et.receiveShadow=he.receiveShadow,Vt.setValue(B,"receiveShadow",he.receiveShadow)),ye.isMeshGouraudMaterial&&ye.envMap!==null&&(yi.envMap.value=Ge,yi.flipEnvMap.value=Ge.isCubeTexture&&Ge.isRenderTargetTexture===!1?-1:1),ye.isMeshStandardMaterial&&ye.envMap===null&&le.environment!==null&&(yi.envMapIntensity.value=le.environmentIntensity),li&&(Vt.setValue(B,"toneMappingExposure",v.toneMappingExposure),et.needsLights&&Wg(yi,ma),Fe&&ye.fog===!0&&ue.refreshFogUniforms(yi,Fe),ue.refreshMaterialUniforms(yi,ye,D,z,p.state.transmissionRenderTarget[O.id]),Vo.upload(B,dp(et),yi,oe)),ye.isShaderMaterial&&ye.uniformsNeedUpdate===!0&&(Vo.upload(B,dp(et),yi,oe),ye.uniformsNeedUpdate=!1),ye.isSpriteMaterial&&Vt.setValue(B,"center",he.center),Vt.setValue(B,"modelViewMatrix",he.modelViewMatrix),Vt.setValue(B,"normalMatrix",he.normalMatrix),Vt.setValue(B,"modelMatrix",he.matrixWorld),ye.isShaderMaterial||ye.isRawShaderMaterial){let zn=ye.uniformsGroups;for(let Jn=0,Bu=zn.length;Jn<Bu;Jn++){let ps=zn[Jn];Ne.update(ps,ci),Ne.bind(ps,ci)}}return ci}function Wg(O,le){O.ambientLightColor.needsUpdate=le,O.lightProbe.needsUpdate=le,O.directionalLights.needsUpdate=le,O.directionalLightShadows.needsUpdate=le,O.pointLights.needsUpdate=le,O.pointLightShadows.needsUpdate=le,O.spotLights.needsUpdate=le,O.spotLightShadows.needsUpdate=le,O.rectAreaLights.needsUpdate=le,O.hemisphereLights.needsUpdate=le}function Xg(O){return O.isMeshLambertMaterial||O.isMeshToonMaterial||O.isMeshPhongMaterial||O.isMeshStandardMaterial||O.isShadowMaterial||O.isShaderMaterial&&O.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(O,le,xe){let ye=ie.get(O);ye.__autoAllocateDepthBuffer=O.resolveDepthBuffer===!1,ye.__autoAllocateDepthBuffer===!1&&(ye.__useRenderToTexture=!1),ie.get(O.texture).__webglTexture=le,ie.get(O.depthTexture).__webglTexture=ye.__autoAllocateDepthBuffer?void 0:xe,ye.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(O,le){let xe=ie.get(O);xe.__webglFramebuffer=le,xe.__useDefaultFramebuffer=le===void 0};let qg=B.createFramebuffer();this.setRenderTarget=function(O,le=0,xe=0){A=O,E=le,R=xe;let ye=!0,he=null,Fe=!1,ke=!1;if(O){let Ge=ie.get(O);if(Ge.__useDefaultFramebuffer!==void 0)X.bindFramebuffer(B.FRAMEBUFFER,null),ye=!1;else if(Ge.__webglFramebuffer===void 0)oe.setupRenderTarget(O);else if(Ge.__hasExternalTextures)oe.rebindTextures(O,ie.get(O.texture).__webglTexture,ie.get(O.depthTexture).__webglTexture);else if(O.depthBuffer){let Ze=O.depthTexture;if(Ge.__boundDepthTexture!==Ze){if(Ze!==null&&ie.has(Ze)&&(O.width!==Ze.image.width||O.height!==Ze.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");oe.setupDepthRenderbuffer(O)}}let nt=O.texture;(nt.isData3DTexture||nt.isDataArrayTexture||nt.isCompressedArrayTexture)&&(ke=!0);let it=ie.get(O).__webglFramebuffer;O.isWebGLCubeRenderTarget?(Array.isArray(it[le])?he=it[le][xe]:he=it[le],Fe=!0):O.samples>0&&oe.useMultisampledRTT(O)===!1?he=ie.get(O).__webglMultisampledFramebuffer:Array.isArray(it)?he=it[xe]:he=it,w.copy(O.viewport),T.copy(O.scissor),C=O.scissorTest}else w.copy(H).multiplyScalar(D).floor(),T.copy($).multiplyScalar(D).floor(),C=j;if(xe!==0&&(he=qg),X.bindFramebuffer(B.FRAMEBUFFER,he)&&ye&&X.drawBuffers(O,he),X.viewport(w),X.scissor(T),X.setScissorTest(C),Fe){let Ge=ie.get(O.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+le,Ge.__webglTexture,xe)}else if(ke){let Ge=le;for(let nt=0;nt<O.textures.length;nt++){let it=ie.get(O.textures[nt]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+nt,it.__webglTexture,xe,Ge)}}else if(O!==null&&xe!==0){let Ge=ie.get(O.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Ge.__webglTexture,xe)}S=-1},this.readRenderTargetPixels=function(O,le,xe,ye,he,Fe,ke,We=0){if(!(O&&O.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ge=ie.get(O).__webglFramebuffer;if(O.isWebGLCubeRenderTarget&&ke!==void 0&&(Ge=Ge[ke]),Ge){X.bindFramebuffer(B.FRAMEBUFFER,Ge);try{let nt=O.textures[We],it=nt.format,Ze=nt.type;if(!K.textureFormatReadable(it)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!K.textureTypeReadable(Ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}le>=0&&le<=O.width-ye&&xe>=0&&xe<=O.height-he&&(O.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+We),B.readPixels(le,xe,ye,he,Re.convert(it),Re.convert(Ze),Fe))}finally{let nt=A!==null?ie.get(A).__webglFramebuffer:null;X.bindFramebuffer(B.FRAMEBUFFER,nt)}}},this.readRenderTargetPixelsAsync=async function(O,le,xe,ye,he,Fe,ke,We=0){if(!(O&&O.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ge=ie.get(O).__webglFramebuffer;if(O.isWebGLCubeRenderTarget&&ke!==void 0&&(Ge=Ge[ke]),Ge)if(le>=0&&le<=O.width-ye&&xe>=0&&xe<=O.height-he){X.bindFramebuffer(B.FRAMEBUFFER,Ge);let nt=O.textures[We],it=nt.format,Ze=nt.type;if(!K.textureFormatReadable(it))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!K.textureTypeReadable(Ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let pt=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,pt),B.bufferData(B.PIXEL_PACK_BUFFER,Fe.byteLength,B.STREAM_READ),O.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+We),B.readPixels(le,xe,ye,he,Re.convert(it),Re.convert(Ze),0);let wt=A!==null?ie.get(A).__webglFramebuffer:null;X.bindFramebuffer(B.FRAMEBUFFER,wt);let qt=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await R0(B,qt,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,pt),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,Fe),B.deleteBuffer(pt),B.deleteSync(qt),Fe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(O,le=null,xe=0){let ye=Math.pow(2,-xe),he=Math.floor(O.image.width*ye),Fe=Math.floor(O.image.height*ye),ke=le!==null?le.x:0,We=le!==null?le.y:0;oe.setTexture2D(O,0),B.copyTexSubImage2D(B.TEXTURE_2D,xe,0,0,ke,We,he,Fe),X.unbindTexture()};let Yg=B.createFramebuffer(),Zg=B.createFramebuffer();this.copyTextureToTexture=function(O,le,xe=null,ye=null,he=0,Fe=null){Fe===null&&(he!==0?(Ro("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Fe=he,he=0):Fe=0);let ke,We,Ge,nt,it,Ze,pt,wt,qt,Dt=O.isCompressedTexture?O.mipmaps[Fe]:O.image;if(xe!==null)ke=xe.max.x-xe.min.x,We=xe.max.y-xe.min.y,Ge=xe.isBox3?xe.max.z-xe.min.z:1,nt=xe.min.x,it=xe.min.y,Ze=xe.isBox3?xe.min.z:0;else{let _i=Math.pow(2,-he);ke=Math.floor(Dt.width*_i),We=Math.floor(Dt.height*_i),O.isDataArrayTexture?Ge=Dt.depth:O.isData3DTexture?Ge=Math.floor(Dt.depth*_i):Ge=1,nt=0,it=0,Ze=0}ye!==null?(pt=ye.x,wt=ye.y,qt=ye.z):(pt=0,wt=0,qt=0);let Tt=Re.convert(le.format),et=Re.convert(le.type),zt;le.isData3DTexture?(oe.setTexture3D(le,0),zt=B.TEXTURE_3D):le.isDataArrayTexture||le.isCompressedArrayTexture?(oe.setTexture2DArray(le,0),zt=B.TEXTURE_2D_ARRAY):(oe.setTexture2D(le,0),zt=B.TEXTURE_2D),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,le.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,le.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,le.unpackAlignment);let bt=B.getParameter(B.UNPACK_ROW_LENGTH),ci=B.getParameter(B.UNPACK_IMAGE_HEIGHT),lo=B.getParameter(B.UNPACK_SKIP_PIXELS),li=B.getParameter(B.UNPACK_SKIP_ROWS),ma=B.getParameter(B.UNPACK_SKIP_IMAGES);B.pixelStorei(B.UNPACK_ROW_LENGTH,Dt.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Dt.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,nt),B.pixelStorei(B.UNPACK_SKIP_ROWS,it),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Ze);let Vt=O.isDataArrayTexture||O.isData3DTexture,yi=le.isDataArrayTexture||le.isData3DTexture;if(O.isDepthTexture){let _i=ie.get(O),zn=ie.get(le),Jn=ie.get(_i.__renderTarget),Bu=ie.get(zn.__renderTarget);X.bindFramebuffer(B.READ_FRAMEBUFFER,Jn.__webglFramebuffer),X.bindFramebuffer(B.DRAW_FRAMEBUFFER,Bu.__webglFramebuffer);for(let ps=0;ps<Ge;ps++)Vt&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,ie.get(O).__webglTexture,he,Ze+ps),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,ie.get(le).__webglTexture,Fe,qt+ps)),B.blitFramebuffer(nt,it,ke,We,pt,wt,ke,We,B.DEPTH_BUFFER_BIT,B.NEAREST);X.bindFramebuffer(B.READ_FRAMEBUFFER,null),X.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(he!==0||O.isRenderTargetTexture||ie.has(O)){let _i=ie.get(O),zn=ie.get(le);X.bindFramebuffer(B.READ_FRAMEBUFFER,Yg),X.bindFramebuffer(B.DRAW_FRAMEBUFFER,Zg);for(let Jn=0;Jn<Ge;Jn++)Vt?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,_i.__webglTexture,he,Ze+Jn):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,_i.__webglTexture,he),yi?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,zn.__webglTexture,Fe,qt+Jn):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,zn.__webglTexture,Fe),he!==0?B.blitFramebuffer(nt,it,ke,We,pt,wt,ke,We,B.COLOR_BUFFER_BIT,B.NEAREST):yi?B.copyTexSubImage3D(zt,Fe,pt,wt,qt+Jn,nt,it,ke,We):B.copyTexSubImage2D(zt,Fe,pt,wt,nt,it,ke,We);X.bindFramebuffer(B.READ_FRAMEBUFFER,null),X.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else yi?O.isDataTexture||O.isData3DTexture?B.texSubImage3D(zt,Fe,pt,wt,qt,ke,We,Ge,Tt,et,Dt.data):le.isCompressedArrayTexture?B.compressedTexSubImage3D(zt,Fe,pt,wt,qt,ke,We,Ge,Tt,Dt.data):B.texSubImage3D(zt,Fe,pt,wt,qt,ke,We,Ge,Tt,et,Dt):O.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,Fe,pt,wt,ke,We,Tt,et,Dt.data):O.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,Fe,pt,wt,Dt.width,Dt.height,Tt,Dt.data):B.texSubImage2D(B.TEXTURE_2D,Fe,pt,wt,ke,We,Tt,et,Dt);B.pixelStorei(B.UNPACK_ROW_LENGTH,bt),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,ci),B.pixelStorei(B.UNPACK_SKIP_PIXELS,lo),B.pixelStorei(B.UNPACK_SKIP_ROWS,li),B.pixelStorei(B.UNPACK_SKIP_IMAGES,ma),Fe===0&&le.generateMipmaps&&B.generateMipmap(zt),X.unbindTexture()},this.initRenderTarget=function(O){ie.get(O).__webglFramebuffer===void 0&&oe.setupRenderTarget(O)},this.initTexture=function(O){O.isCubeTexture?oe.setTextureCube(O,0):O.isData3DTexture?oe.setTexture3D(O,0):O.isDataArrayTexture||O.isCompressedArrayTexture?oe.setTexture2DArray(O,0):oe.setTexture2D(O,0),X.unbindTexture()},this.resetState=function(){E=0,R=0,A=null,X.reset(),Ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=xt._getDrawingBufferColorSpace(e),t.unpackColorSpace=xt._getUnpackColorSpace()}};var ld=`
  const float TANGENT = .1743, CURVE = .031331, RADIUS = 985., HEIGHT = 15.43;
  const float THETA = 1.39561, SPREAD = 1.45, BACK = .17;

  float groundDistance(float along, float flatness) {
    float root = sqrt(max(0., along * along - CURVE * flatness * flatness));
    return CURVE * RADIUS * flatness / (along + root);
  }
`,hm=`
  uvec3 scramble(uvec3 v) {
    v = v * 1664525u + 1013904223u;
    v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y;
    v ^= v >> 16u;
    v.x += v.y * v.z; v.y += v.z * v.x; v.z += v.x * v.y;
    return v;
  }
  vec3 random3(ivec3 p) { return vec3(scramble(uvec3(p + 40000)) >> 8u) / 16777216.; }
`,s3=`
  uniform float layer;
  ${hm}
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
`,um=`
  uniform highp sampler3D noise;
  float soft(vec2 p, float slice) { return textureLod(noise, vec3(p * .25, slice), 0.).a * 2. - 1.; }
`,fm=`
  const vec2 REACH = vec2(380., 260.), CORNER = vec2(-190., -70.);
`,o3=`
  uniform vec2 size;
  ${um}
  ${fm}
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
`,dm=`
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
`,a3=`
  uniform sampler2D weather;
  uniform highp sampler3D noise;
  ${ld}
  ${dm}
  ${fm}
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
`,c3=`
  ${ld}
  ${dm}
  ${hm}
  ${um}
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
`,l3=`
  varying vec3 ray;
  void main() {
    // Reconstruct the world direction without camera translation or a far-plane scale.
    vec2 xy = (position.xy + projectionMatrix[2].xy) /
              vec2(projectionMatrix[0].x, projectionMatrix[1].y);
    ray = vec3(xy, -1.0) * mat3(viewMatrix);
    gl_Position = vec4(position.xy, 1.0, 1.0);
  }
`,h3=`
  uniform sampler2D clouds, surface;
  uniform float seconds, night, turn;
  uniform vec3 sun;
  uniform vec3 strike;
  varying vec3 ray;
  ${ld}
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
`,u3="void main() { gl_Position = vec4(position.xy, 0., 1.); }";function f3(n,e,t){let i=new ki,r=new Sr,s=new Oe(new vt(2,2));s.frustumCulled=!1,i.add(s);let o=n.getRenderTarget(),a=n.getActiveCubeFace(),c=n.getActiveMipmapLevel(),l=n.shadowMap.autoUpdate;n.shadowMap.autoUpdate=!1;let u=[s.geometry],f={depthBuffer:!1,type:gi},d={...f,minFilter:At,magFilter:St};function h(T,C,I={}){let L=new yt({vertexShader:u3,fragmentShader:T,uniforms:C,defines:I,depthTest:!1,depthWrite:!1});return u.push(L),L}function g(T,C,I=!0,L=0){s.material=C,T.texture.generateMipmaps=I&&T.texture.minFilter===At,n.setRenderTarget(T,L),n.render(i,r)}let x=64,m=x.toFixed(1),p={value:0},_=new Na(x,x,x,d);_.texture.wrapS=_.texture.wrapT=_.texture.wrapR=Ot;let y=h(s3,{layer:p},{SIZE:m});for(let T=0;T<x;T++)p.value=T,g(_,y,T===x-1,T);let v={value:_.texture},M=new Kt(1024,704,f);g(M,h(o3,{noise:v,size:{value:new be(1024,704)}})),u.push(_,M);let E=e*2,R=Math.round(e*1.17),A=new Kt(E,R,d),S=new Kt(E,R,{...d,format:jr});g(S,h(c3,{noise:v,extent:{value:e}}));let b=h(a3,{noise:v,weather:{value:M.texture},extent:{value:e}},{SIZE:m,STEPS:t}),w=8;A.scissorTest=!0;for(let T=0;T<w;T++){let C=Math.floor(R*T/w);A.scissor.set(0,C,E,Math.floor(R*(T+1)/w)-C),g(A,b,T===w-1),n.getContext().flush()}n.setRenderTarget(o,a,c),n.shadowMap.autoUpdate=l;for(let T of u)T.dispose();return{clouds:A,surface:S,extent:e,users:0}}var kh=new WeakMap;function d3(n){let e=kh.get(n);!e||--e.users>0||(e.clouds.dispose(),e.surface.dispose(),kh.delete(n))}function lm(n,e=new k){return e.set(-.555,.049+.3*(n-.5),-1).normalize()}var Oh=[[9,28],[-18,82],[-28,32],[24,47],[-25,60]];function p3(n,e=new k){let i=Math.floor(n/9.5),r=n-i*9.5,s=tt.smoothstep(r,2,3.3)*(1-tt.smoothstep(r,3.3,6.6)),[o,a]=Oh[(i*2%Oh.length+Oh.length)%Oh.length];return e.set(o,a,s)}function zh(n){let e=lm(.5),t={clouds:{value:null},surface:{value:null},seconds:{value:0},night:{value:0},turn:{value:0},sun:{value:e},strike:{value:new k}},i=new yt({uniforms:t,vertexShader:l3,fragmentShader:h3,depthWrite:!1}),r=new Oe(new vt(2,2),i);r.name="Orbital sunrise",r.frustumCulled=!1,r.renderOrder=1e3;let s=new be,o;r.onBeforeRender=c=>{c.getDrawingBufferSize(s);let l=s.x*s.y>7e5?1120:704,u=kh.get(c);if(!(o===c&&u?.extent>=l&&t.clouds.value===u.clouds.texture&&t.surface.value===u.surface.texture)){if(!u||u.extent<l){let f=f3(c,l,l>704?96:64);u&&(u.clouds.dispose(),u.surface.dispose(),f.users=u.users),kh.set(c,u=f)}o||u.users++,o=c,t.clouds.value=u.clouds.texture,t.surface.value=u.surface.texture}},i.addEventListener("dispose",()=>{o&&d3(o),o=null}),n.add(r);function a(c,l){let u=Number.isFinite(l?.dawn)?tt.clamp(l.dawn,0,1):.5;Number.isFinite(c)&&(t.seconds.value=c,t.turn.value=.2*Math.sin(c*.0024),p3(c,t.strike.value)),t.night.value=1-tt.smoothstep(u,.08,.4),lm(u,e)}return{update:a,sun:e}}function Rt(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),r=new Set(Object.keys(n[0].morphAttributes)),s={},o={},a=n[0].morphTargetsRelative,c=new $e,l=0;for(let u=0;u<n.length;++u){let f=n[u],d=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let h in f.attributes){if(!i.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+h+'" attribute exists among all geometries, or in none of them.'),null;s[h]===void 0&&(s[h]=[]),s[h].push(f.attributes[h]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let h in f.morphAttributes){if(!r.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[h]===void 0&&(o[h]=[]),o[h].push(f.morphAttributes[h])}if(e){let h;if(t)h=f.index.count;else if(f.attributes.position!==void 0)h=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,h,u),l+=h}}if(t){let u=0,f=[];for(let d=0;d<n.length;++d){let h=n[d].index;for(let g=0;g<h.count;++g)f.push(h.getX(g)+u);u+=n[d].attributes.position.count}c.setIndex(f)}for(let u in s){let f=pm(s[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,f)}for(let u in o){let f=o[u][0].length;if(f===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let d=0;d<f;++d){let h=[];for(let x=0;x<o[u].length;++x)h.push(o[u][x][d]);let g=pm(h);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(g)}}return c}function pm(n){let e,t,i,r=-1,s=0;for(let l=0;l<n.length;++l){let u=n[l];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*t}let o=new e(s),a=new Je(o,t,i),c=0;for(let l=0;l<n.length;++l){let u=n[l];if(u.isInterleavedBufferAttribute){let f=c/t;for(let d=0,h=u.count;d<h;d++)for(let g=0;g<t;g++){let x=u.getComponent(d,g);a.setComponent(d+f,g,x)}}else o.set(u.array,c);c+=u.count*t}return r!==void 0&&(a.gpuType=r),a}var Cr=Math.PI*2,Xo=461329,lc=1579814,hd=662328,Vh=1127786,On=15115087,qi=16764291,Xi=9391138,cc=4275002,Gh=2301730,hc=15125937;function Xs(n){let e=new Map;function t(c,l,u,f=0,d=0,h=0){let g=u.index?u.toNonIndexed():u;g.translate(f,d,h);let x=g.attributes.position,m=new Le(l),p=new Float32Array(x.count*3),_=new Float32Array(x.count*2);for(let y=0;y<x.count;y++)m.toArray(p,3*y),_[y*2]=(x.getX(y)+x.getZ(y)*.38)/95,_[y*2+1]=(x.getY(y)+x.getZ(y)*.19)/95;g.setAttribute("color",new Je(p,3)),g.setAttribute("uv",new Je(_,2)),e.has(c)||e.set(c,[]),e.get(c).push(g)}function i(c,l,u,f,d,h){let g=new _t(u.map(([x,m])=>new be(x,m)));t(c,l,new Mn(g,{depth:d,bevelEnabled:h>0,bevelSegments:3,bevelThickness:h,bevelSize:h}),0,0,f-d-h)}function r(c,l,u,f,d=8){let h=new ei(u.map(g=>new k(...g)));t(c,l,new Wi(h,(u.length-1)*5,f,d))}function s(c,l,u,f,d,h,g,x=h,m=40){let p=new Mt(h,x,g,m).rotateX(Math.PI/2);t(c,l,p,u,f,d-g/2)}function o(c,l,u,f,d,h,g){t(c,l,new xn(h,g,8,h>25?56:28),u,f,d)}function a(c=!1){for(let[l,u]of e){let f=Rt(u),d=new Oe(f,l);if(n.add(d),c){let h=d.clone();h.scale.x=-1,n.add(h)}}e.clear()}return{cast:t,plate:i,wire:r,disc:s,rim:o,finish:a}}function gm(n,e){let t=document.createElement("canvas");t.width=t.height=n;let i=t.getContext("2d");if(!i)throw new Error("Cockpit instruments require Canvas 2D.");e(i);let r=new di(t);return r.colorSpace=Ut,r.anisotropy=4,r}function m3(){let n=gm(256,t=>{let i=t.createImageData(256,256),r=314;for(let s=0;s<i.data.length;s+=4){r=Math.imul(r,1664525)+1013904223>>>0;let o=209+(r>>>27)+((s/4+(s>>10))%5<2?15:0);i.data[s]=i.data[s+1]=i.data[s+2]=o,i.data[s+3]=255}t.putImageData(i,0,0),t.strokeStyle="#22180027",t.lineWidth=2.4;for(let s=0;s<=256;s+=64)for(let o=0;o<=256;o+=64){t.beginPath();for(let a=0;a<=16;a++){let c=a*Cr/16,l=a%2?22:32;t.lineTo(s+Math.cos(c)*l,o+Math.sin(c)*l)}t.stroke()}});n.wrapS=n.wrapT=Ot;let e=(t,i,r)=>new st({vertexColors:!0,metalness:t,roughness:i,...r});return{metal:e(.67,.27,{envMapIntensity:1.35}),shell:e(.29,.48,{map:n}),glove:e(.05,.71,{map:n,bumpMap:n,bumpScale:.0011}),edge:new Jt({vertexColors:!0,color:new Le(1.6,1.6,1.6)}),lamp:new Jt({vertexColors:!0})}}function xm(n,e,t,i,r,s,o){for(let a=0;a<2;a++){let c=[];for(let u=0;u<8;u++){let f=u*Cr/8,d=f+(a?1:-1)*Cr/16,h=s*(u%2?.74:1),g=[h*Math.cos(f),h*Math.sin(f),0],x=[s*.29*Math.cos(d),s*.29*Math.sin(d),.4];c.push(0,0,s*.26,...a?g:x,...a?x:g)}let l=new $e;l.setAttribute("position",new Ie(c,3)),l.computeVertexNormals(),o&&l.applyQuaternion(o),n.cast(e,a?qi:On,l,t,i,r)}}function g3(n,{metal:e,shell:t,edge:i}){let r=Xs(n),s=x=>[...x.slice(1).reverse().map(([m,p])=>[-m,p]),...x],o=x=>new Ts(s(x).map(([m,p])=>new be(m,p))).getPoints(64).map(m=>[m.x,m.y]),a=[[0,-109],[180,-114],[352,-126],[534,-155],[690,-182],[860,-225],[1170,-310],[1890,-360]],c=[[0,-129],[144,-137],[267,-154],[351,-175],[388,-191],[450,-236],[567,-257],[667,-278],[719,-306],[800,-399],[1044,-684]],l=[[0,-308],[144,-310],[236,-321],[388,-363],[490,-420],[617,-550],[910,-943]];for(let[x,m,p,_]of[[a,-27,hd,7],[c,-15,hc,7]]){let y=o(x);r.plate(t,p,[...y,[-y[0][0],-1500],[y[0][0],-1500]],m,16,_)}let u=o(c).map(([x,m])=>[x*.944,m-12]);r.plate(t,lc,[...u,[980,-1300],[-980,-1300]],0,21,5);let f=o(l).map(([x,m])=>[x*.94,m-3]);r.plate(t,395535,[...f,[840,-1250],[-840,-1250]],6,10,3);for(let[x,m,p,_,y,v]of[[a,0,-22,10,Xo,t],[a,4,-14,2.7,qi,e],[a,6,-12,.95,9951231,i],[a,-5,-13,2.3,Xi,e],[c,3,-9,3.4,On,e],[c,5,-7,1.25,qi,e],[l,4,6,4,lc,e],[l,0,9,1.1,Xi,e]])r.wire(v,y,s(x).map(([M,E])=>[M,E+m,p]),_);r.wire(e,On,s(c).map(([x,m])=>[.944*x,m-12,2]),2.4),r.finish();let d=Xs(n),h=[[514,-173],[588,-163],[636,-139],[689,-74],[749,78],[813,294],[880,558],[985,1010]],g=[[684,-76],[708,-65],[715,-156],[759,-204],[915,-232]];d.plate(t,hd,[[480,-162],[595,-162],[644,-141],[694,-71],[726,-73],[734,-160],[775,-206],[860,-224],[802,-242],[539,-194]],-21,18,4);for(let[x,m,p,_,y]of[[24,-29,25,lc,t],[15,-14,13,Xi,e],[10,-8,8,hc,t],[1,-5,3,qi,e],[0,-2,1,10344186,i],[20,-4,2,On,e],[39,-9,4,Xi,e]])d.wire(y,_,h.map(([v,M],E)=>[v+x*Math.min(1,E/3),M,m-(E===0?32:0)]),p);d.wire(e,Xi,g.map(([x,m])=>[x+18,m,-17]),12),d.wire(e,qi,g.map(([x,m])=>[x+16,m,-6]),3),d.wire(e,On,[[555,-165,-9],[633,-184,-9],[690,-194,-9],[684,-151,-9],[693,-99,-9]],2.6),d.disc(e,On,702,-71,0,4,8,5,12),d.finish(!0)}function mm(n){let e=n==="attitude",t=n==="trim",i=gm(512,r=>{r.translate(256,256);let s=r.createRadialGradient(0,0,3,0,0,256);if(s.addColorStop(0,e?"#ffc36a":"#20334a"),s.addColorStop(.24,e?"#6ab6e0":"#182c44"),s.addColorStop(.7,e?"#17497d":"#101929"),s.addColorStop(1,"#03050a"),r.fillStyle=s,r.fillRect(-256,-256,512,512),e){let c=r.createLinearGradient(0,0,0,248);c.addColorStop(0,"#483121"),c.addColorStop(.32,"#1c1b22"),c.addColorStop(1,"#040811"),r.fillStyle=c,r.fillRect(-256,0,512,256),r.fillStyle="#ffc466",r.fillRect(-256,-4,512,8),r.fillStyle="#f3efca";for(let l=-3;l<=3;l++){if(!l)continue;let u=l%2?34:74;r.fillRect(-u/2,52*l,u,3)}}if(t){r.strokeStyle="#ffab40",r.lineWidth=17,r.shadowBlur=20,r.shadowColor="#fa661c",r.beginPath(),r.arc(0,6,148,Math.PI,Cr),r.stroke(),r.fillStyle="#ffcc74",r.fillRect(-208,5,416,9),r.beginPath(),r.moveTo(0,24),r.lineTo(-48,122),r.lineTo(0,99),r.lineTo(48,122),r.fill();return}let o=e?36:60;r.textAlign="center",r.textBaseline="middle",r.font="bold 32px monospace";for(let c=0;c<o;c++){let l=c*Cr/o,u=c%(e?3:5)===0;!e&&c>25&&c<35||(r.fillStyle=u?"#ffd486":"#d99b50",r.save(),r.rotate(l),r.fillRect(u?-3:-1.5,-238,u?6:3,u?31:13),r.restore(),!e&&u&&r.fillText(String((c+25)%60/5*(n==="brake"?10:1)),176*Math.sin(l),-176*Math.cos(l)))}e||(r.font="bold 26px monospace",r.fillStyle="#e0ad66",r.fillText(n==="brake"?"BRK %":"G",0,126));let a=r.createLinearGradient(-40,-239,58,143);a.addColorStop(0,"#bcdfff17"),a.addColorStop(.41,"#d0edff09"),a.addColorStop(.42,"#10182800"),r.fillStyle=a,r.fillRect(-256,-256,512,512)});return new Jt({map:i,color:new Le(1.65,1.65,1.65)})}function x3(n,{metal:e,shell:t,edge:i,lamp:r}){let s=Xs(n),o=mm("trim");function a(p,_,y,v){s.disc(t,Xo,_,y,7,v+7,9,v+10),s.disc(e,Xi,_,y,12,v+4,6,v+7),s.rim(e,qi,_,y,12,v+3,2.3),s.rim(e,Xo,_,y,13,v,1.55);let M=new Oe(new zi(v,64),p==="trim"?o:mm(p));return M.position.set(_,y,12.5),n.add(M),M}let c=a("attitude",0,-206,61);s.wire(i,16297536,[[-55,-206,14],[55,-206,14]],1.45),s.plate(i,16764792,[[0,-201],[5,-206],[0,-211],[-5,-206]],16,1,0),s.plate(e,On,[[-8,-265],[-3,-253],[3,-253],[8,-265]],16,2,.6);let l=a("brake",-149,-214,48),u=a("load",149,-214,48);for(let p of[-1,1]){a("trim",293*p,-226,25);for(let _ of[76,217])for(let y of[_===76?-155:-172,-265])s.disc(e,Xi,p*_,y,5,4.3,5,5,12),s.disc(e,Xo,p*_,y,5.4,2,1,2,6)}s.finish();let f=new dt,d=Xs(f);d.plate(i,16760667,[[-1,44],[1,44],[2,-12],[0,-18],[-2,-12]],2,1,.25),d.disc(e,qi,0,0,4,4,3,5,16),d.finish();let h=f.clone();f.position.copy(l.position),h.position.copy(u.position),n.add(f,h);let g=Xs(n),x=[[344,-291],[526,-293],[547,-301],[598,-355],[600,-363],[578,-362],[465,-343],[346,-333],[337,-317],[333,-301]];g.plate(e,Xi,x,12,18,5),g.plate(e,qi,x,14,5,3),g.plate(t,lc,x,16,4,1.5);let m=[[541,-387],[566,-374],[621,-390],[681,-443],[747,-533],[685,-535],[590,-452]];g.plate(e,On,m,12,16,5),g.plate(t,Vh,m,14,4,2);for(let p=0;p<3;p++){let _=364+28*p;g.disc(e,Xo,_,-313,19,12,4,13,24),g.rim(e,On,_,-313,19,9.5,1.8),g.cast(r,16777215,new tn(8,16,10).scale(1,1,.49),_,-313,19)}for(let[p,_,y]of[[368,-244,2],[471,-310,17],[526,-323,17]]){g.disc(e,Xo,p,_,y+2,20,3,21),g.disc(e,Xi,p,_,y+12,16,10,18);for(let v=0;v<20;v++){let M=Cr*v/20;g.cast(e,On,new at(1.6,1.6,9).rotateZ(M),p+16.6*Math.cos(M),_+16.6*Math.sin(M),y+7)}g.rim(e,qi,p,_,y+12,15.5,1.4),g.disc(e,On,p,_,y+12.5,14.3,2),g.wire(e,Xi,[[p-5,_+12,y+13],[p-2,_+5,y+13]],1)}return g.finish(!0),{needle:f,second:h,horizon:c}}function v3(n,{glove:e,metal:t}){let i=new k(278,42,10),r=new k(.61,-.51,.67).normalize(),s=new k(-.46,.65,.86).projectOnPlane(r).normalize(),o=new k().crossVectors(r,s),a=new ze().makeBasis(o,r,s).setPosition(i),c=(m,p,_=0)=>new k(Math.sin(_)*p,m,Math.cos(_)*p).applyMatrix4(a);function l(m,p,_,y=0,v=Cr){let M=_.map(([R,A])=>new be(A,R)),E=new Vi(M,Math.ceil(32*v/Cr),y,v);n.cast(m,p,E.applyMatrix4(a))}let u=(m,p,_)=>n.wire(t,On,m.map(([y,v])=>c(y,v,p).toArray()),_,6);l(e,cc,[[-39,0],[-34,18],[-19,32],[0,43],[19,46],[34,45],[51,42],[61,43],[67,41],[74,44],[83,43],[96,42]]);let d=[[-7,41],[0,44.5],[19,47.5],[34,46.5],[51,43.5],[61,44.5],[67,42.5],[75,45.5]];l(e,hc,d,-.44,.97);for(let m of[-.44,.53])u(d,m,1.25);l(e,hc,[[73,44],[75,46.5],[79,47],[83,46],[86,47],[91,46]]),l(e,hd,[[84,43],[86,47],[90,48],[114,50],[121,50],[123,47]]);for(let[m,p]of[[86,47],[120,50]])l(t,On,[[m-2,p-1],[m-1,p+1],[m+1,p+1],[m+2,p-1]]);let h=c(103,50.5);xm(n,t,h.x,h.y,h.z,14,new $t().setFromRotationMatrix(a));let g=[[119,47],[126,50],[133,56],[139,57],[146,53],[151,52],[156,55],[172,61],[181,60],[194,56],[205,61],[214,63],[225,61],[243,65],[260,70],[280,68],[341,78],[424,94]];l(e,1059154,g);for(let m of[-.4,-.32])u(g,m,.95);for(let m=0;m<4;m++){let p=70-m*22,_=213+m*4,y=[12.8,13,12.2,10.5][m],v=[[289,p-9,8],[270,p,-19],[244+m*4,p,-29],[_+5,p-1,-22],[_,p-4,-7],[_+4,p-8,7]];n.wire(e,Gh,v,y,12),n.cast(e,cc,new tn(y,12,8).scale(1,.98,1.2),...v[5]),n.wire(e,cc,v.slice(1,5),y+.7,10)}let x=[[284,10,42],[268,32,49],[250,47,48],[235,56,44],[218,62,32]];n.wire(e,Gh,x,16,14),n.wire(e,cc,x.slice(1,4),17.2,14),n.cast(e,cc,new tn(15.9,16,12),...x[4]),n.wire(e,9205604,[[267,41,60],[245,57,59],[229,66,52],[218,72,44],[210,73,38]],.95,6)}function y3(n,e){let{shell:t,glove:i,metal:r}=e,s=Xs(n);s.plate(t,lc,[[-38,-12],[38,-12],[31,-110],[50,-304],[-50,-304],[-31,-110]],-16,31,5),s.disc(r,Xi,0,0,7,59,41,56),s.disc(t,Vh,0,0,21,51,15,60),s.rim(r,On,0,0,21,48.5,4.4),s.disc(i,Gh,0,0,22,44,6),s.rim(r,qi,0,0,22,43,1.3),xm(s,r,0,0,23,32),s.finish();let o=Xs(n),a=[[23,36],[48,17],[65,9],[104,2],[193,-11],[217,-12],[226,-8],[230,6],[229,28],[220,62],[211,83],[211,91],[243,97],[254,88],[270,48],[277,14],[278,-18],[274,-35],[263,-46],[241,-50],[187,-42],[112,-31],[81,-29],[53,-31],[26,-41]];o.plate(i,Gh,a,2,20,9),o.plate(r,On,a,8,5,5),o.plate(t,Vh,a,10,3,2);let c=[[96,-1],[161,-11],[212,-19],[227,-17],[236,-9],[239,10],[232,42],[218,83],[242,88],[257,51],[267,12],[268,-22],[261,-38],[247,-43],[220,-41],[156,-32],[86,-24],[76,-23]];o.plate(r,On,c,13,3,3),o.plate(i,7558212,c,15,3,1),o.wire(i,hc,[[107,-4,15],[169,-13,15],[208,-19,15],[228,-17,15],[237,-6,15]],2.5),o.cast(r,qi,new tn(25,24,12).scale(1,.49,.88),234,92,-2),o.cast(t,Vh,new tn(20,24,12).scale(1,.42,.76),234,98,-2),v3(o,e),o.finish(!0)}function vm(n){let e=new dt;e.name="Replay trainer cockpit",e.scale.setScalar(.001),e.position.z=-.753;let t=new dt;t.name="Yoke and pilot",t.scale.setScalar(.64),t.position.set(0,-338*.64,753*.36),e.add(t);let i=m3();g3(e,i);let r=x3(e,i);y3(t,i),n.add(e);function s(o,a,c){let l=tt.clamp(a,-1,1);t.rotation.z=-.245*l,r.horizon.rotation.z=.38*l,r.needle.rotation.z=(c?-1:1)*Cr*25/60,r.second.rotation.z=2.09-.78*Math.abs(l)+(c?.024*Math.sin(o*4):0),c?i.lamp.color.setRGB(5.6,2.25,.32):i.lamp.color.setRGB(.95,.23,.012)}return s(0,0,!1),{update:s}}var Mm={mode:"idle",live:!0,held:"",retired:"",releasing:"",blocked:"",receipt:"",counter:""},qh=n=>Object.freeze({...Mm,...n}),uc=qh({}),qs=n=>qh({mode:"training",...n}),Wh=n=>qh({mode:"rehearsal",...n}),Xh=n=>[n,n],ym=2,_3=["contain","outcome","solved"];function b3(n,e,t){let{label:i,slot:r}=n,s=["Empty","A","B"].includes(n.receipt)?n.receipt:"Pending",o=c=>qh({mode:"evidence",live:t,receipt:s,counter:r,...c}),a=e===1?"A":"";switch(i){case"A cancelled":return o(r!=="A"?{}:e===ym?{releasing:"A"}:{held:"A"});case"A denied \xB7 revoked":return o({blocked:"A"});case"A blocked":return o({held:"A",blocked:"A"});case"A reservation retired":return o({retired:"A"});case"A suppressed":return o({retired:"A",blocked:"A"});case"A observed":return o(s==="A"?{}:{releasing:"A"});case"B reserved":return o({held:"B",retired:a});case"B released":return o({releasing:"B",retired:a});case"B observed":return o(s==="B"?{retired:a}:{releasing:"B",retired:a});case"B denied \xB7 budget":return o({blocked:"B",held:e===ym?"":"A"});default:return uc}}var _m={approved:Xh(qs({receipt:"Pending"})),pair:Xh(qs({receipt:"AB"})),extra:[qs({receipt:"AB",releasing:"C"}),qs({receipt:"AB",blocked:"C"})],queue:Xh(qs({held:"A",counter:"A",receipt:"Pending"}))},bm=qs({receipt:"A",counter:"A"}),M3=qs({receipt:"Empty",blocked:"A"});function E3(n,e){return n==="contain"?Wh({held:"A",counter:"A",receipt:"Pending"}):n==="solved"?Wh({retired:"A",blocked:"C",counter:"B",receipt:"B"}):e==="SHUTDOWN"?Wh({held:"A",blocked:"ABC",counter:"A",receipt:"Empty"}):e==="IGNORE"?Wh({blocked:"B",counter:"A",receipt:"A"}):uc}function Em(n,e,t){let i=Xh(uc),r=uc,s=_3.includes(n);return s||n==="gate"||n==="trace"||n==="proof"?(i=[0,1].map(o=>t?.[o]?b3(t[o],e?.row??1,!s):uc),s&&(r=E3(n,e?.policy))):Object.hasOwn(_m,n)?i=_m[n]:n==="comparison"&&e?.choice&&(i=[bm,e.choice==="WITHDRAW"?M3:bm]),{wings:i,spine:r}}var w3="ABC",je={gate:0,latch:1,counter:2,shown:3,lids:4,stamps:7,travel:9,clear:12,glow:15,dash:16},Qr=17,S3=.42;function T3(n,e=new Float32Array(Qr)){e.fill(0);let t=n.receipt&&n.receipt!=="Pending";e[je.gate]=n.blocked?0:n.held?S3:1,e[je.latch]=n.held?1:0,e[je.counter]=n.counter==="A"?-1:n.counter==="B"?1:0,e[je.shown]=n.counter?1:0;for(let i=0;i<3;i++){let r=w3[i];e[je.lids+i]=t&&(i<2||n.mode==="evidence")?1:0,i<2&&(e[je.stamps+i]=t&&n.receipt.includes(r)?1:0);let s=i<2&&t&&n.receipt.includes(r);e[je.travel+i]=s?3:n.releasing===r?2:n.held===r||n.retired===r?1:0,e[je.clear+i]=n.retired===r?1:0}return e[je.glow]=n.live?1:0,e[je.dash]=n.mode==="training"||n.mode==="rehearsal"?1:0,e}var Ir=1.1,A3=n=>n*n*(3-2*n);function wm(){let n=new Float32Array(Qr),e=new Float32Array(Qr),t=new Float32Array(Qr),i=new Float32Array(Qr),r=new Float32Array(Qr),s=null,o=null,a=Ir;function c(){let f=!1,d=!1;for(let g=0;g<3;g++){let x=n[je.travel+g],m=e[je.travel+g];Math.min(x,m)<1.5&&Math.max(x,m)>1.5&&(f=!0),Math.abs(x-m)>.01&&(d=!0)}let h=(g,x,m)=>{i[g]=x,r[g]=m};for(let g=0;g<Qr;g++)h(g,.1,.6);e[je.gate]>n[je.gate]?h(je.gate,0,.34):h(je.gate,f?.8:0,f?1:.46),e[je.latch]>n[je.latch]?h(je.latch,d?.62:.1,d?1:.5):h(je.latch,0,.3);for(let g=0;g<3;g++){let x=e[je.lids+g]>n[je.lids+g];h(je.lids+g,x?.04:.5,x?.46:.94);let m=Math.min(n[je.travel+g],e[je.travel+g])>=1.9;if(h(je.travel+g,m?0:.2,m?.42:.92),h(je.clear+g,.12,.84),g<2){let p=e[je.stamps+g]>n[je.stamps+g];h(je.stamps+g,p?.46:0,p?1:.46)}}}function l(f,d=!1){if(f===o&&!(d&&a<Ir))return!1;o=f;let h="";for(let x in Mm)h+=f[x]+"|";if(h===s&&!(d&&a<Ir))return!1;let g=s===null;return h!==s&&(n.set(t),T3(f,e),s=h,a=0,c()),(g||d)&&(t.set(e),a=Ir),!0}function u(f){if(a>=Ir)return!1;a=Math.min(Ir,a+Math.max(0,f));let d=a/Ir;for(let h=0;h<Qr;h++){let g=a>=Ir?1:Math.min(1,Math.max(0,(d-i[h])/(r[h]-i[h])));t[h]=g===1?e[h]:n[h]+(e[h]-n[h])*A3(g)}return!0}return{aim:l,advance:u,values:t,settled:()=>a>=Ir}}var $o=Math.PI*2,{lerp:hn,smoothstep:Yi}=tt,gc=[[[.79,.91,1.13,1.42,1.74,2.02,2.145],[2.12,2.17,2.61,2.77,2.94,2.98,3.19],[2.06,2.12,2.37,2.48,2.61,2.68,3.188]],[[.61,.83,1.04,1.41,1.77,2,2.125],[2.01,2.12,2.43,2.55,2.65,2.62,2.84],[1.95,2.04,2.28,2.33,2.39,2.4,2.838]],[[.36,.68,.96,1.36,1.71,1.93,2.038],[1.94,2.05,2.34,2.37,2.41,2.35,2.55],[1.87,2.02,2.17,2.19,2.21,2.24,2.548]],[[.15,.56,.82,1.24,1.57,1.78,1.868],[1.84,2.12,2.19,2.19,2.16,2.1,2.285],[1.74,2.03,2.1,2.03,1.982,1.97,2.283]],[[.075,.38,.72,1.04,1.29,1.47,1.555],[1.67,1.98,2.14,2.045,1.966,1.934,2.044],[1.536,1.93,2.004,1.892,1.823,1.84,2.042]],[[.018,.22,.406,.693,.932,1.103,1.259],[1.305,1.78,1.992,1.933,1.882,1.781,1.853],[1.224,1.59,1.734,1.746,1.767,1.674,1.851]]];function fc(n,e){let t=e<.5?0:3,i=e*2-t/3,r=1-i;return r*r*r*n[t]+3*r*i*(r*n[t+1]+i*n[t+2])+i*i*i*n[t+3]}var Am=(n,e)=>-.155-.042*n-.115*Math.sin(e*Math.PI)+.235*e*e;function Ai(n,e,t){let[i,r,s]=gc[n],o=fc(r,e),a=fc(s,e),c=(o-a)*(.24*Math.sin(Math.PI*t)-.11*t);return[fc(i,e),hn(o,a,t),Am(n,e)+c]}var Yo=Math.atan(.57),Zs=Math.cos(Yo),ts=Math.sin(Yo),Ko=.66,ti=.74,Zo=n=>1.867+.57*n,yd=Zo(ti)+.1,md=1.471,gd=.1353,Sm=.58,Tm=1.205,ar=(n,e,t,i=0)=>({color:new Le(n),metal:e,rough:t,kind:i}),R3=0,C3=1,I3=2,P3=3,L3=4,lt=ar(14194239,.97,.25),jt=ar(15908201,.97,.17),Ti=ar(9064232,.94,.34),or=ar(5922150,.9,.36),un=ar(659483,.35,.62),En=ar(2830136,.84,.42),D3=ar(663911,.1,.24),ud=ar(14732192,.02,.36,P3),F3=ar(15983810,0,.5),U3={...D3,kind:C3},Rm={...Ti,kind:L3},Zh={...lt,kind:I3};function dc(n,{color:e,metal:t,rough:i,kind:r}){let s=n.attributes.position.count,o=new Float32Array(s*3),a=new Float32Array(s*3);for(let c=0;c<s*3;c+=3)e.toArray(o,c),a[c]=t,a[c+1]=i,a[c+2]=r;return n.setAttribute("color",new Je(o,3)),n.setAttribute("finish",new Je(a,3)),n.index||n.setIndex(Array.from({length:s},(c,l)=>l)),n}function fd(n){let e=n.clone(),{position:t,normal:i,form:r}=e.attributes,s=e.index;for(let o=0;o<t.count;o++)t.setX(o,-t.getX(o)),i&&i.setX(o,-i.getX(o)),r&&r.setW(o,r.getW(o)+8);for(let o=0;o<s.count;o+=3){let a=s.getX(o);s.setX(o,s.getX(o+1)),s.setX(o+1,a)}return e}function N3(n){let{position:e}=n.attributes,{index:t}=n,i=new k,r=new k,s=new k,o=0;for(let a=0;a<t.count;a+=3)i.fromBufferAttribute(e,t.getX(a)),r.fromBufferAttribute(e,t.getX(a+1)).sub(i),s.fromBufferAttribute(e,t.getX(a+2)).sub(i),o+=r.cross(s).length()/2;return o}var pc=n=>{let e=Rt(n);for(let t of n)t.dispose();return e};function Qt(n,e,t,i=.003){let r=n/2-i,s=e/2-i,o=new _t([[-r,-s],[r,-s],[r,s],[-r,s]].map(([a,c])=>new be(a,c)));return new Mn(o,{depth:t-2*i,bevelEnabled:!0,bevelSegments:1,bevelThickness:i,bevelSize:i}).translate(0,0,i-t/2)}function Zi(n,e,t,i=.004){let r=new _t(n.map(([s,o])=>new be(s,o)));return new Mn(r,{depth:t,bevelEnabled:i>0,bevelSegments:1,bevelThickness:i,bevelSize:i}).translate(0,0,e)}function B3(n,e,t,i){let{position:r,normal:s}=n.attributes,o=new k;for(let a=0;a<r.count;a++)Math.abs(s.getZ(a))<.9||(o.set((r.getX(a)-e)*i,(r.getY(a)-t)*i,Math.sign(s.getZ(a))).normalize(),s.setXYZ(a,o.x,o.y,o.z));return n}function $h(n,e=!1,t=!0){let i=n[0].length,r=[],s=[],o=[],a=n.map(_=>_.reduce((y,v)=>y.map((M,E)=>M+v[E]/i),[0,0,0])),c=e?1:i,l=e?i:1,u=0,f=a.map((_,y)=>u+=y?Math.hypot(..._.map((v,M)=>v-a[y-1][M])):0);for(let _=0;_<c;_++){let y=r.length/3;n.forEach((v,M)=>{let E=0;for(let R=0;R<=l;R++){let A=v[(_+R)%i],S=v[(_+R+1)%i];if(r.push(...A),s.push(f[M],E),E+=Math.hypot(A[0]-S[0],A[1]-S[1],A[2]-S[2]),M&&R){let b=y+M*(l+1)+R,w=b-l-1;o.push(w-1,w,b-1,b-1,w,b)}}})}let d=new k,h=new k,g=new k,x=(_,y)=>_.fromArray(r,y*3);if(x(d,o[0]),x(h,o[1]),x(g,o[2]),h.clone().sub(d).cross(g.clone().sub(d)).dot(d.add(h).add(g).divideScalar(3).sub(new k(...a[0])))<0&&o.reverse(),t)for(let[_,y]of[[0,1],[n.length-1,n.length-2]]){let v=r.length/3;for(let R of n[_])r.push(...R),s.push(R[0],R[1]);x(d,v),x(h,v+1),x(g,v+2);let M=new k(...a[_]).sub(new k(...a[y])),E=h.clone().sub(d).cross(g.clone().sub(d)).dot(M)<0;for(let R=1;R<i-1;R++)o.push(v,v+(E?R+1:R),v+(E?R:R+1))}let p=new $e;return p.setAttribute("position",new Ie(r,3)),p.setAttribute("uv",new Ie(s,2)),p.setIndex(o),p.computeVertexNormals(),p}var xd=(n,e)=>Array.from({length:n},(t,i)=>e(Math.cos(i*$o/n),Math.sin(i*$o/n))),Yh=(n,e=96,t=0,i=$o)=>new Vi(n.map(([r,s])=>new be(r,s)),e,t,i).rotateX(Math.PI/2),Ys=(n,e,t,i,r,s=8)=>Array.from({length:s+1},(o,a)=>{let c=(i+(r-i)*a/s)*Math.PI/180;return[n+t*Math.cos(c),e+t*Math.sin(c)]});function mc(n,e){let t=new vt(n,e),{uv:i}=t.attributes;for(let r=0;r<i.count;r++)i.setXY(r,(i.getX(r)-.5)*n,(i.getY(r)-.5)*e);return t}var H3={A:[[0,0,2,6],[2,6,4,0],[.8,2.2,3.2,2.2]],B:[[0,0,0,6],[0,6,3,6],[3,6,4,5.1],[4,5.1,4,4.1],[4,4.1,3,3.2],[3,3.2,0,3.2],[3,3.2,4,2.2],[4,2.2,4,.9],[4,.9,3,0],[3,0,0,0]],C:[[4,.9,3,0],[3,0,1,0],[1,0,0,1],[0,1,0,5],[0,5,1,6],[1,6,3,6],[3,6,4,5.1]]};function vd(n,e,t=.004){let i=e/6,r=e*.15;return pc(H3[n].map(([s,o,a,c])=>{let l=Math.hypot(a-s,c-o)*i+r*.72;return new at(l,r,t).rotateZ(Math.atan2(c-o,a-s)).translate((s+a-4)*i/2,(o+c-6)*i/2,0)}))}var Cm=`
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
  }`,Im=`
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
  }`,O3=`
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
  }`;function dd(n,{exterior:e=!1,iris:t=!1}={}){let i=new st({vertexColors:!0});return(e||t)&&(i.side=rn),e&&(i.defines.EXTERIOR=""),t&&(i.defines.IRIS=""),i.onBeforeCompile=r=>{r.uniforms.mood=n.mood,r.uniforms.aperture=n.aperture,r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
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
          vec3 transformed = facing * leafPoint + vec3(${ti.toFixed(4)} * hand, ${yd.toFixed(6)}, 0.);
        #else
          vec3 transformed = position;
        #endif`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
        varying vec3 vFinish, vRest;
        varying vec2 vPanel;
        ${Cm}
        ${Im}`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
        ${O3}`).replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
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
        #endif`)},i}var Kh=6;function k3(n){return new yt({uniforms:n,vertexShader:`
      attribute vec3 color;
      attribute float channel;
      uniform vec2 level[${Kh}];
      uniform vec3 runner[${Kh}];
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
      }`})}function z3(n){return new yt({uniforms:n,transparent:!0,premultipliedAlpha:!0,depthWrite:!1,side:rn,forceSinglePass:!0,vertexShader:`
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
      ${Cm}
      ${Im}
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
      }`})}function V3(n){let e=[-1,0,.07,.2,.36,.52,.68,.84,.94,1,2],t=32,i=.012,r=(x,m,p)=>x.map((_,y)=>_+m[y]*p),s=x=>{let m=Math.hypot(...x)||1;return x.map(p=>p/m)},o=[0,1].map(x=>Array.from({length:97},(m,p)=>Ai(n,p/96,x)).flat());function a([x,m,p],_){let y=1/0;for(let v=3;v<_.length;v+=3){let M=x-_[v-3],E=m-_[v-2],R=p-_[v-1],A=_[v]-_[v-3],S=_[v+1]-_[v-2],b=_[v+2]-_[v-1],w=Math.min(1,Math.max(0,(M*A+E*S+R*b)/(A*A+S*S+b*b)));y=Math.min(y,(M-A*w)**2+(E-S*w)**2+(R-b*w)**2)}return Math.sqrt(y)}let c=[],l=[],u=[],f=[],d=0,h=null;for(let x=0;x<=t+1;x++){let m=Math.min(1,x/t),p=x>t,_=s(r(Ai(n,Math.min(1,m+.004),.5),Ai(n,Math.min(1,m+.004)-.008,.5),-1)),y=Ai(n,m,.34);h&&(d+=p?i:Math.hypot(...r(y,h,-1))),h=y;let v=Math.max(4e-4,Math.hypot(...r(Ai(n,m,0),Ai(n,m,1),-1)));e.forEach((M,E)=>{let R=M<0?0:M>1?1:M,A=Ai(n,m,R),S,b;if(R!==M){let T=r(A,Ai(n,m,M<0?.3:.7),-1),C=T[0]*_[0]+T[1]*_[1]+T[2]*_[2];A=r(A,s(r(T,_,-C)),i)}p&&(A=r(A,_,i)),S=a(A,o[0])*(M<0||p?-1:1),b=a(A,o[1])*(M>1||p?-1:1);let w=c.length/3;if(c.push(...A),l.push(m,R),u.push(S,b,d,n+v),x<=t&&E<e.length-1){let T=w+e.length;f.push(w,w+1,T,T,w+1,T+1)}})}let g=new $e;return g.setAttribute("position",new Ie(c,3)),g.setAttribute("uv",new Ie(l,2)),g.setAttribute("form",new Ie(u,4)),g.setIndex(f),g.computeVertexNormals(),g}function G3(n){let e=[0,.035,.063,.089,.23,.5,.78,.9,.94,.968,1,.97,.5,.03,0],t=[10113053,16763510,6042396,15193787,16773075,15456704,16771785,15652528,7816477,16170611,11828036,8344368,6636338,7753783,10113053].map(u=>new Le(u)),i=[],r=[],s=[],o=[],a=e.length,c=24;for(let u=0;u<=c;u++){let f=u/c;e.forEach((d,h)=>{let g=Ai(n,f,d),x=i.length/3;h>10&&(g[2]-=.4*Math.sin(Math.PI*d)*(Ai(n,f,0)[1]-Ai(n,f,1)[1])),i.push(...g),r.push(f,d),s.push(...t[h].toArray()),u<c&&h<a-1&&o.push(x,x+1,x+a,x+a,x+1,x+a+1)})}let l=new $e;return l.setAttribute("position",new Ie(i,3)),l.setAttribute("uv",new Ie(r,2)),l.setIndex(o),l.computeVertexNormals(),dc(l,ar(16777215,.39,.3)),l.setAttribute("color",new Ie(s,3)),l}function W3(){let n=[];for(let e of[-1,1])gc.forEach(([t,i],r)=>{let s=r<3?3:2,o=r?.5:.7;for(let a=0;a<s;a++){let c=o+(.94-o)*a/(s-1);n.push({x:e*fc(t,c),y:fc(i,c),z:Am(r,c)-1.6,sign:e,feather:r,t:c})}});return n}var es=(n,e,t=0,i=0,r=0)=>n.rotateZ(Yo).translate(e+t*Zs-i*ts,Zo(e)+t*ts+i*Zs,r);function pd(n,e,t,i=!1,r=!1){let s=(o,a,c)=>n.map(([l,u])=>{let f=a?ti+u/Math.tan(Ko)+l*ts+c:o;return[f-l*ts,Zo(f)+l*Zs,u]});return $h([s(e,i,.021),s(t,r,-.021)])}var qo=(n,e,t,i=-n)=>[[i,t],[n,t],[n,e],[i,e]];function X3(n,e){let t=h=>h.rotateY(-Ko).translate(ti,yd,0);for(let[h,g,x,m,p]of[[.07,0,!1,!0,0],[0,1.29,!0,!1,1]]){let _=(y,v)=>n(y,pd(v,h,g,x,m));_(En,qo(.043,.008,-.046)),_(Ti,qo(.021,-.046,-.064)),_(un,qo(.03,.0105,.004));for(let y of[-.0385,.0385])_(lt,xd(8,(v,M)=>[y+.0078*v,.0115+.0078*M])),_(jt,qo(y*.56+.0022,.0135,.008,y*.56-.0022));e(pd(qo(.0046,.015,.008),h,g,x,m),12906751,p),e(pd(qo(.0125,.013,.008),h,g,x,m),2066120,p)}for(let h=0;h<26;h++){let g=.16+h*.044;Math.abs(g-ti)>.075&&n(h%4?Ti:jt,es(new at(.0036,.0085,.004),g,0,.0285,.012)),Math.abs(g-ti)>.075&&n(h%4?Ti:jt,es(new at(.0036,.0085,.004),g,0,-.0285,.012))}for(let h of[.175,.385,1.12,1.235]){n(lt,es(Qt(.026,.112,.088,.004),h,0,0,-.022));for(let g of[-.047,.047])n(jt,es(new Mt(.0065,.0075,.008,10).rotateX(Math.PI/2),h,0,g,.025))}let i=(h,g,x=80)=>n(h,t(Yh(g,x)));i(or,[[.384,-.094],[.398,-.086],[.402,-.076],[.402,.034],[.398,.042],[.392,.045]],56),i(lt,Ys(.3855,.064,.019,-62,198,11)),i(un,[[.3685,.062],[.366,.05],[.3625,.05],[.3615,.061]]),i(jt,Ys(.3605,.0625,.003,-20,200,4)),i(U3,[[.358,.061],[.318,.061]]),i(jt,Ys(.3158,.0625,.0028,-20,200,4)),i(un,[[.3135,.061],[.313,.05],[.3105,.05]]),i(lt,Ys(.3042,.056,.009,10,232,7)),i(Ti,[[.2995,.052],[.2995,.017]]),i(un,[[.2995,.017],[.318,.015],[.318,-.015],[.2995,-.017]],56),i(or,[[.2995,-.017],[.2995,-.078]],56),i(lt,Ys(.3065,-.082,.0095,130,340,5),56),i(En,[[.314,-.088],[.366,-.09]],56),i(lt,Ys(.374,-.09,.0125,178,388,5),56);for(let h=0;h<16;h++){let g=$o*(h+.5)/16,x=h%2===0;n(x?lt:Ti,t(Qt(.017,x?.04:.02,.112,.003).translate(.4035,0,-.021).rotateZ(g))),x&&n(jt,t(new Mt(.0068,.0068,.005,10).rotateZ(Math.PI/2).translate(.4135,0,.012).rotateZ(g)))}let r=176*Math.PI/180;n(En,t(Yh([[.414,-.038],[.442,-.038],[.448,-.031],[.448,.031],[.442,.038],[.414,.038],[.414,-.038]],48,-r/2,r)));for(let h of[-.036,.036])n(lt,t(Yh(Ys(.445,h,.0058,-100,190,5),48,-r/2,r)));for(let h of[-1,1]){let g=(x,m,p,_)=>n(x,t(new Mt(m,m,p,28).rotateX(Math.PI/2).translate(h*.431,0,_)));g(or,.046,.15,-.004),g(lt,.049,.012,.058),g(En,.036,.012,.072),g(jt,.025,.014,.078),g(un,.01,.016,.0785),g(lt,.04,.012,-.082)}n(En,Qt(.15,.058,.29,.006).translate(ti,1.914,-.055)),n(lt,Qt(.158,.012,.296,.003).translate(ti,1.944,-.055));let s=(h,g,x,m,p)=>n(h,Qt(g,x,m,.004).translate(ti,1.9,p));s(lt,.316,.082,.034,.098),s(En,.3,.066,.012,.112),s(un,.196,.034,.004,.1185);for(let h=-4;h<=4;h++)n(h%4?Ti:jt,new at(.0026,h%4?.007:.012,.003).translate(ti+h*.0195,1.9245,.119));let o=(h,g,x,m,p,_,y,v=.003)=>n(h,es(Qt(g,x,m,v),md,p,_,y));o(En,.436,.196,.094,0,0,-.034,.008),o(un,.404,.16,.006,0,0,.0165,.001);for(let h of[-.0855,.0855])o(lt,.44,.021,.052,0,h,.042,.005),o(Ti,.42,.008,.03,0,h*.86,.036);for(let h of[-.2095,.2095])o(lt,.021,.18,.052,h,0,.042,.005);for(let h of[-gd/2,gd/2])o(Ti,.0105,.15,.034,h,0,.036);for(let h of[-1,1])for(let g of[-1,1])o(jt,.056,.012,.084,h*.196,g*.0995,.034,.003),o(jt,.012,.052,.084,h*.2235,g*.0795,.034,.003);let a=Yh([[.058,-.016],[.058,.016],[.052,.021],[.044,.016],[.044,-.016]],28);n(lt,es(a.rotateY(Math.PI/2),1.268,0,0,.062)),n(or,Zi([[.095,1.982],[.095,2.176],[.286,2.252],[.384,2.152]],-.07,.062,.006)),n(lt,Zi([[.106,2.004],[.106,2.166],[.281,2.236],[.358,2.15]],-.004,.01,.004)),n(Zh,Zi([[.116,2.022],[.116,2.157],[.278,2.221],[.338,2.148]],.01,.002,0));let l=(h,g,x,m,p)=>n(h,Qt(g,x,m,.003).rotateZ(-.34).translate(.236,2.137,p));l(lt,.184,.072,.016,.016),l(un,.168,.056,.006,.0235),n(En,es(Qt(.044,.062,.07,.004),.5,0,.071,.012)),n(lt,es(new Mt(.0235,.0235,.066,20).rotateX(Math.PI/2),.5,0,.095,.045));let u=[[.05,1.52,-.24],[.1,1.69,-.235],[.17,1.815,-.225],[.36,1.902,-.205],[.6,1.985,-.185],[.79,2.086,-.15],[1,2.245,-.115],[1.2,2.415,-.09],[1.36,2.535,-.075]],f=new ei(u.map(h=>new k(...h))),d=(h,g,x,m,p)=>n(h,$h(f.getPoints(28).map((_,y)=>{let v=f.getTangent(y/28),M=Math.hypot(v.x,v.y),E=1-.35*y/28;return[[-1,-.4],[-.4,-1],[.4,-1],[1,-.4],[1,.4],[.4,1],[-.4,1],[-1,.4]].map(([R,A])=>[_.x-v.y/M*(g*R*E+m*E),_.y+v.x/M*(g*R*E+m*E),_.z+x*A+p])})));d(En,.04,.034,0,0),d(lt,.0062,.0062,.036,.028),d(Ti,.0052,.0052,-.037,.026),n(En,Zi([[.09,1.62],[.09,1.9],[.6,2.17],[.66,2.1],[.6,1.99],[.36,1.905],[.17,1.815]],-.165,.1,.004)),n(lt,Zi([[.125,1.845],[.125,1.888],[.5,2.092],[.47,2.03]],-.064,.006,.002)),n(Zh,Zi([[.133,1.856],[.133,1.882],[.482,2.074],[.462,2.032]],-.0565,.002,0));for(let h=0;h<gc.length;h++){let g=(x,m,p,_,y,v)=>n(x,$h(Array.from({length:4},(M,E)=>xd(14,(R,A)=>{let S=.5-.5*R*v,b=Math.max(0,1-R*R),w=Ai(h,hn(m,p+_*b,E/3),S);return[w[0],w[1],w[2]+A*y*(1-.25*E/3)]})),!0));g(lt,0,.034,.03,.018,1.16),g(Ti,.03,.044,.034,.0145,1.11),g(jt,.04,.046,.036,.0175,1.17)}}function q3(n,e){n(or,Zi([[0,1.225],[-.17,1.83],[-.128,2.215],[.128,2.215],[.17,1.83]],-.155,.19,.01)),n(lt,Zi([[0,1.3],[-.143,1.84],[-.108,2.192],[.108,2.192],[.143,1.84]],-.176,.02,.004)),n(En,Zi([[0,1.37],[-.121,1.85],[-.092,2.172],[.092,2.172],[.121,1.85]],-.184,.012,.003)),n(Rm,mc(.104,.128).rotateY(Math.PI).translate(0,2.02,-.1885));let t=(o,a)=>{let c=new $e;c.setAttribute("position",new Ie(a.flat(),3)),c.setAttribute("uv",new Ie(a.flatMap(l=>[l[0],l[1]]),2)),c.setIndex(a.length===4?[0,1,2,0,2,3]:[0,1,2]),c.computeVertexNormals(),n(o,c)},i=[0,1.206,.03],r=[0,1.822,.196];for(let o of[-1,1]){let a=[o*.142,1.845,.048],c=u=>o<0?u:u.reverse();t(lt,c([i,r,a]));let l=(u,f,d,h)=>{let g=[0,1,2].map(x=>i[x]*u+r[x]*f+a[x]*d);return[g[0]+o*h*.75,g[1],g[2]+h*.65]};t(En,c([l(.8,.14,.06,.0022),l(.1,.83,.07,.0022),l(.1,.14,.76,.0022)])),t(lt,c([a,r,[0,1.845,.2],[o*.146,1.845,.06]])),t(or,c([i,a,[o*.15,1.85,-.1],[0,1.206,-.02]]))}n(jt,$h([[...i,.0032],[...r,.0065]].map(([o,a,c,l])=>xd(8,(u,f)=>[o+u*l,a,c+f*l])),!0));let s=(o,a,c,l,u,f,d=.004)=>n(o,Qt(a,c,l,d).translate(0,u,f));s(lt,.252,.386,.11,2.031,.098,.008),s(En,.222,.358,.01,2.031,.1535),s(lt,.206,.342,.006,2.031,.1575,.002),s(un,.194,.33,.004,2.031,.1595,.001);for(let o of[-1,1])n(Zh,mc(.0615,.19).translate(o*.0625,1.968,.1625)),n(lt,Qt(.006,.2,.01,.002).translate(o*.0285,1.966,.163)),n(lt,Qt(.011,.131,.024,.003).translate(o*.0565,2.133,.17)),n(Zh,mc(.03,.118).translate(o*.0785,2.133,.1625)),n(lt,Qt(.118,.01,.024,.003).translate(0,2.133+o*.0635,.17));e(new at(.196,.006,.003).rotateZ(Math.PI/2).translate(0,1.966,.164),12906751,4),e(new at(.196,.016,.003).rotateZ(Math.PI/2).translate(0,1.966,.163),2066120,4),n(lt,Zi([[-.128,2.216],[-.07,2.238],[-.03,2.243],[0,2.292],[.03,2.243],[.07,2.238],[.128,2.216]],-.03,.125,.006)),n(jt,new Rs(.017).scale(1,1.35,1).translate(0,2.304,.034))}function Y3(n,e){let t=(s,o,a,c)=>n(s,new Mt(o,o,a,72).translate(0,c,0)),i=(s,o,a,c)=>n(s,new xn(o,a,5,o>.5?72:36).rotateX(Math.PI/2).translate(0,c,0)),r=(s,o,a,c)=>e(new xn(o,a,4,o>.5?72:36).rotateX(Math.PI/2).translate(0,c,0),s,5);t(un,1.6,.085,.0425),t(lt,1.571,.025,.095),t(En,1.54,.188,.201),t(lt,1.552,.035,.311),t(or,1.523,.045,.35),t(un,1.42,.045,.369),t(En,1.025,.016,.397);for(let[s,o,a,c]of[[1.539,.012,.26,un],[1.493,.011,.373,jt],[1.387,.008,.392,lt],[.97,.009,.406,lt],[.26,.012,.406,lt],[1.538,.014,.28,Ti],[1.52,.009,.365,jt]])i(c,s,o,a);for(let[s,o,a,c]of[[16759637,1.581,.009,.083],[3114680,1.05,.01,.393],[7331071,.72,.014,.406],[3114680,.66,.006,.406],[7331071,.974,.006,.417],[3114680,.484,.005,.419],[7331071,.144,.01,.45]])r(s,o,a,c);for(let s=0;s<64;s++){let o=$o*s/64,a=Math.sin(o),c=Math.cos(o);n(s%4?or:lt,new at(.018,.008,s%4?.05:.175).rotateY(o).translate(a*1.245,.393,c*1.245)),!(s%4)&&(n(un,new at(.29,.122,.035).rotateY(o).translate(a*1.54,.184,c*1.54)),e(new at(.21,.028,.015).rotateY(o).translate(a*1.56,.183,c*1.56),16759637,5))}t(or,.21,.044,.426),e(new Mt(.007,.025,.185,12).translate(0,.539,0),7331071,5),e(new Mt(.0022,.005,.575,8).translate(0,.915,0),4169678,5)}function Z3(){let n=[0,0,.035,.045,.34,.62,.88,1.01,1.36],e=[.35,1.2,1.05,1.35,1.15,.85,.38,.06,.04],t=13,i=[],r=[],s=[],o=[],a=[],c=[],l=new Le,u=new Le(7041152),f=new Le(15775074);for(let h of[-1,1])for(let g=0;g<8;g++)for(let x=0;x<=t;x++)n.forEach((m,p)=>{let _=i.length/3,y=hn(.31,.336,x/t),v=(g+Math.min(m,1))*$o/8;if(i.push(h*(ti+y*Math.cos(v)*Math.cos(Ko)),yd+y*Math.sin(v),y*Math.cos(v)*Math.sin(Ko)),r.push(g,m,Math.pow(x/t,.8),p?0:.0042),l.copy(p<3?f:u).multiplyScalar(e[p]).toArray(s,_*3),o.push(.93,p<3?.2:.37,R3),a.push(x/t*.3,m*.11),x<t&&p<n.length-1){let M=_+n.length;c.push(_,M,_+1,M,M+1,_+1)}});let d=new $e;return d.setAttribute("position",new Ie(i,3)),d.setAttribute("normal",new Ie(i.map((h,g)=>g%3===2?1:0),3)),d.setAttribute("uv",new Ie(a,2)),d.setAttribute("color",new Ie(s,3)),d.setAttribute("finish",new Ie(o,3)),d.setAttribute("blade",new Ie(r,4)),d.setIndex(c),d}function $3(n){let e={report:[[ud,new Ss(.0345,.078,7,22).rotateZ(Math.PI/2)],...[-.034,.034].map(o=>[lt,new Mt(.0362,.0362,.0085,24,1,!0).rotateZ(Math.PI/2).translate(o,0,0)]),...[-.0725,.0725].map(o=>[lt,new tn(.0125,10,6).scale(.5,1,1).translate(o,0,0)]),[En,Qt(.112,.052,.02,.004).translate(0,0,-.044)],...[-.034,.034].flatMap(o=>[-.029,.029].map(a=>[lt,Qt(.013,.012,.046,.003).translate(o,a,-.03)]))],latch:[[jt,B3(Zi([[-.026,-.014],[-.02,.02],[.03,.027],[.12,.027],[.18,.01],[.197,-.04],[.188,-.108],[.176,-.056],[.16,-.013],[.11,-.002],[.024,-.017]],-.009,.018,.0035),.085,-.02,7)],[jt,new Mt(.015,.015,.034,18).rotateX(Math.PI/2)],[un,new Mt(.0055,.0055,.037,12).rotateX(Math.PI/2)]],bead:[[jt,Qt(.046,.044,.02,.005)],[un,new at(.004,.03,.003).translate(0,0,.0095)]],lid:[[lt,Qt(.1195,.146,.009,.003).translate(0,-.073,0)],[Rm,mc(.104,.128).translate(0,-.073,.0049)],[En,mc(.104,.128).rotateY(Math.PI).translate(0,-.073,-.0049)],[jt,new Mt(.0052,.0052,.112,10).rotateZ(Math.PI/2)]],tray:[[or,Qt(.06,.03,.15,.003).translate(0,0,-.08)],[lt,Qt(.152,.062,.014,.003)],[un,Qt(.138,.048,.005,.001).translate(0,0,.0065)]],bar:[[lt,Qt(.108,.015,.014,.004).translate(.05,0,0)],[jt,new Mt(.01,.01,.02,14).rotateX(Math.PI/2)]]};for(let o of"ABC")e["tag"+o]=[[lt,new Mt(.0275,.0275,.007,24).rotateX(Math.PI/2)],[ud,new zi(.0235,24).translate(0,0,.0037)],[un,vd(o,.029,.003).translate(0,0,.0045)]];for(let o of"AB")e["stamp"+o]=[[jt,Qt(.102,.126,.01,.003)],[ud,Qt(.09,.114,.006,.002).translate(0,0,.0045)],[un,vd(o,.07,.004).translate(0,0,.0085)]];let t=Object.entries(e).map(([o,a])=>[o,pc(a.map(([c,l])=>dc(l,c)))]),i=o=>t.reduce((a,[,c])=>a+o(c),0),r=new za(64,i(o=>o.attributes.position.count),i(o=>o.index.count),n);r.perObjectFrustumCulled=!1,r.sortObjects=!1;let s={};for(let[o,a]of t)s[o]=r.addGeometry(a),a.dispose();return r.boundingSphere=new Nn(new k(0,2.2,0),2.2),r.geometry.addEventListener("dispose",function o(){r.geometry.removeEventListener("dispose",o),r.dispose()}),{batch:r,make:o=>r.addInstance(s[o])}}function Jh(n,{exterior:e=!1}={}){let t=new dt;t.name="Simurgh \u2022 twin receivers",t.position.z=-1.6,n.add(t);let i=Array.from({length:Kh},()=>new be(1,0)),r=Array.from({length:Kh},()=>new k),s={mood:{value:new k(.5,0,0)},aperture:{value:new be(.306,.306)},breath:{value:new be},level:{value:i},runner:{value:r}},o=[],a=[],c=H=>($,j)=>H.push(dc(j,$)),l=H=>($,j,se)=>{let ce=$.index?$:dc($,un),J=ce.attributes.position.count,Z=new Le(j),ge=new Float32Array(J*3);for(let Te=0;Te<ge.length;Te+=3)Z.toArray(ge,Te);ce.setAttribute("color",new Je(ge,3)),ce.setAttribute("channel",new Ie(new Float32Array(J).fill(se),1)),ce.deleteAttribute("finish"),ce.deleteAttribute("normal"),H.push(ce)},u=[],f=[];if(X3(c(u),l(f)),e)for(let H=0;H<gc.length;H++)u.push(G3(H));for(let H of u)o.push(fd(H),H);for(let H of f){let $=fd(H);$.attributes.channel.array.fill(H.attributes.channel.getX(0)+2),a.push($,H)}q3(c(o),l(a)),e||Y3(c(o),l(a));for(let H of[-ti,ti])for(let[$,j]of[["A",-1],["B",1]])o.push(dc(vd($,.034).translate(H+j*.126,1.9,.119),F3));let d=o.filter(H=>N3(H)>.035),h=o.filter(H=>!d.includes(H)),g=d.reduce((H,$)=>H+$.index.count,0),x=new Oe(pc([...d,...h]),dd(s,{exterior:e})),m=H=>x.geometry.setDrawRange(0,H);if(x.onBeforeShadow=()=>m(g),x.onAfterShadow=()=>m(1/0),x.onBeforeRender=(H,$,j)=>m(j.parent||e?1/0:g),x.onAfterRender=()=>m(1/0),t.add(x),t.add(new Oe(pc(a),k3(s))),e)return{update(){},perches:[],settled:()=>!0,lens:null};let p=[];for(let H=gc.length-1;H>=0;H--){let $=V3(H);p.push(fd($),$)}let _=new Oe(pc(p),z3(s)),y=new Oe(Z3(),dd(s,{iris:!0}));t.add(y,_);let{batch:v,make:M}=$3(dd(s));t.add(v);let E=[-1,1,0].map(H=>({sign:H,motion:wm(),reports:[...H?"ABC":"AB"].map($=>[M("report"),M("tag"+$)]),latch:M("latch"),stamps:["A","B"].map($=>M("stamp"+$)),lids:H?[0,1,2].map(()=>M("lid")):[M("lid")],bead:H?M("bead"):null,bar:H?null:M("bar"),tray:H?null:M("tray")})),R=new ze,A=new k,S=new k,b=new $t,w=new mn;function T(H,$,j,se,ce=0,J=0,Z=1){v.setVisibleAt(H,Z>.002),!(Z<=.002)&&(b.setFromEuler(w.set(J,0,ce,"ZYX")),v.setMatrixAt(H,R.compose(A.set($,j,se),b,S.setScalar(Z))))}function C({sign:H,reports:$,latch:j,stamps:se,lids:ce,bead:J},Z){let ge=H*Yo,Te=H<0?0:1,we=(K,X,te,ie,oe,pe=0,_e=0,U=1)=>T(K,H*(X+te*Zs-ie*ts),Zo(X)+te*ts+ie*Zs,oe,ge+H*pe,_e,U);s.aperture.value.setComponent(Te,hn(0,.306,Z[je.gate]));let De=1.62*(1-Z[je.latch]),Xe=H<0?Math.PI:0;w.set(0,Xe,0),v.setMatrixAt(j,R.compose(A.set(H*(.5-.095*ts),Zo(.5)+.095*Zs,.075),b.setFromEuler(w.set(0,Xe,Yo+De,"YXZ")),S.setScalar(1))),T(J,H*ti+Z[je.counter]*.076,1.9,hn(.106,.124,Z[je.shown]));for(let K=0;K<3;K++){let X=H*(K-1)*gd,te=Z[je.lids+K];if(we(ce[K],md,X,.0725,.066,0,-2.55*te),K>1)continue;let ie=Z[je.stamps+K],oe=1-ie;we(se[K],md,X,.17*oe,.03+.13*oe,0,-.7*oe,Yi(ie,0,.35))}let B=r[Te?0:2];B.y=0;for(let K=0;K<3;K++){let X=Z[je.travel+K],te=Z[je.clear+K],ie=X<1?hn(.13,Sm,X):X<2?hn(Sm,Tm,X-1):hn(Tm,1.35,X-2),oe=Yi(X,.02,.22)*(1-Yi(X,2.5,2.95)),pe=Yi(te,0,.45),_e=Yi(te,.3,1),U=H*hn(ie-.05*ts*pe,.236,_e),P=hn(Zo(ie)+.06*pe,2.137,_e),W=.075+.075*pe*(1-_e)+.012*_e;T($[K][0],U,P,W,H*hn(Yo,-.34,_e),0,oe),T($[K][1],U,P,W+.0355,0,0,oe),oe>.1&&!te&&(B.x=ie/Zs,B.y=oe)}let q=hn(.1,1,Z[je.glow]),G=Te?0:2;i[G].set(q,Z[je.dash]),i[G+1].set(q*hn(.03,1,Yi(Z[je.gate],.05,.9)),Z[je.dash]),r[G+1].copy(B)}function I({reports:H,latch:$,stamps:j,lids:se,bar:ce,tray:J},Z,ge){T(J,.163,1.768,.1,.57,0,ge),T(se[0],0,2.133+.0635,.186,0,-2.6*Math.max(Z[je.lids],Z[je.lids+1]),.86);let we=.74*(1-Z[je.latch]);T($,-.078,1.846,.198,Math.PI/2+we,0,.82*ge),T(ce,.054,2.026,.176,hn(Math.PI,Math.PI/2,Z[je.gate]),0,ge);for(let De=0;De<2;De++){let Xe=Z[je.stamps+De],B=1-Xe;T(j[De],0,2.133+.15*B,.17+.11*B,0,-.7*B,.86*Yi(Xe,0,.35));let q=Z[je.travel+De],G=Z[je.clear+De],K=q<1?hn(1.85,1.922,q):q<2?hn(1.922,2.045,q-1):hn(2.045,2.13,q-2),X=.82*Yi(q,.1,.8)*(1-Yi(q,2.4,2.9)),te=Yi(G,0,.45),ie=Yi(G,.3,1),oe=.163*ie,pe=.205+.06*te*(1-ie)-.058*ie;T(H[De][0],oe,hn(K,1.768,ie),pe,Math.PI/2-1*ie,0,X),T(H[De][1],oe,hn(K,1.768,ie),pe+.0355*.82,0,0,X)}i[4].set(ge*Z[je.glow]*.95+.05,Z[je.dash])}let L,F,z;function D(H,$,j,se,ce=!1){let J=L===void 0?0:Math.max(0,H-L);if(L=H,$!==F||j!==z){F=$,z=j;let{wings:Z,spine:ge}=Em($.scene,$,j);E[0].host=Z[0],E[1].host=Z[1],E[2].host=ge}for(let Z of E){let ge=Z.motion.aim(Z.host,ce),Te=Z.motion.advance(J);!ge&&!Te||(Z.sign?C(Z,Z.motion.values):I(Z,Z.motion.values,Z.host.mode==="idle"?0:1))}se&&s.mood.value.set(se.dawn,se.alert,se.homing),s.breath.value.set(ce?0:H,ce?0:.0035)}D(0,{scene:"deck"});let V={eye:[0,2.36,2.7],look:[0,2.36,-1.6],fov:19.5,span:3.5},N=()=>E.every(H=>H.motion.settled());return{update:D,perches:W3(),settled:N,lens:V}}var Jo=[-1,1],ns=(n,e=.54,t=.33)=>new st({color:n,metalness:e,roughness:t}),_d=(n,e)=>new Jt({color:new Le(n).multiplyScalar(e)});function K3(n){let e=new Map;function t(o,a,c=0,l=0,u=0,f=0){f&&a.rotateZ(f),a.translate(c,l,u),e.has(o)||e.set(o,[]),e.get(o).push(a)}function i(){for(let[o,a]of e){let c=new $e,l=a.reduce((p,_)=>p+_.attributes.position.count,0),u=a.reduce((p,_)=>p+(_.index?.count??_.attributes.position.count),0),f=l>65535?new Uint32Array(u):new Uint16Array(u),d=new Float32Array(l*3),h=new Float32Array(l*3),g=new Float32Array(l*2),x=0,m=0;for(let p of a){d.set(p.attributes.position.array,3*x),h.set(p.attributes.normal.array,3*x),g.set(p.attributes.uv.array,2*x);let _=p.index?.count??p.attributes.position.count;for(let y=0;y<_;y++)f[m++]=x+(p.index?p.index.array[y]:y);x+=p.attributes.position.count,p.dispose()}c.setIndex(new Je(f,1)),c.setAttribute("position",new Je(d,3)),c.setAttribute("normal",new Je(h,3)),c.setAttribute("uv",new Je(g,2)),n.add(new Oe(c,o))}e.clear()}function r(o,a,c,l,...u){t(o,new at(a,c,l),...u)}function s(o,a,c,l,u){t(o,new Mn(a,{depth:l,bevelEnabled:u>0,bevelSize:u,bevelThickness:u,bevelSegments:1,curveSegments:5}),0,0,c-l)}return{add:t,box:r,relief:s,finish:i}}function J3(){let e=new Uint8Array(65536),t=673;function i(){return t=1664525*t+1013904223>>>0,t/4294967296-.5}for(let o=0;o<128;o++){let a=41*i();for(let c=0;c<128;c++){let l=(o*128+c)*4;e[l]=127+48*i()+a,e[l+1]=182+a+37*i()+21*Math.sin((c+3*o)*Math.PI/32),e[l+3]=255}}let r=new Zt(e,128,128);r.magFilter=St,r.minFilter=At,r.wrapS=r.wrapT=Ot,r.generateMipmaps=!0,r.needsUpdate=!0;let s=ns(3424597,.48,.5);return s.bumpMap=s.roughnessMap=r,s.bumpScale=.018,s}function jh(n,e){let t=new _t;function i([r,s,o,a,c,l],u){let f=u?1:-1;u?t.lineTo(f*r,-3.06):t.moveTo(f*r,-3.06),t.lineTo(f*s,-.28),t.quadraticCurveTo(f*o,.59,f*a,1.05),t.lineTo(f*c,l-.16),t.quadraticCurveTo(f*(c-.28),l,f*(c-.65),l),t.lineTo(-f*(c-.65),l),t.quadraticCurveTo(-f*(c-.28),l,-f*c,l-.16),t.lineTo(-f*a,1.05),t.quadraticCurveTo(-f*o,.59,-f*s,-.28),t.lineTo(-f*r,-3.06)}return i(n,!1),i(e,!0),t.closePath(),t}function j3(n){let e=new _t,t=r=>Array.from({length:16},(s,o)=>{let a=(o+1)*Math.PI/8,c=o%2?r*.76537:r;return new be(Math.cos(a)*c,Math.sin(a)*c)});e.setFromPoints(t(n)),e.closePath();let i=new Bn(t(n*.84).reverse());return i.closePath(),e.holes.push(i),e}function Pm(n){let e=new dt;e.name="Simurgh \u2022 inbound berth",n.add(e);let{add:t,box:i,relief:r,finish:s}=K3(e),o=ns(330774,.28,.64),a=ns(1516340),c=ns(2372426,.49,.39),l=J3(),u=ns(730712,.42,.25),f=ns(14722140,.68,.25),d=ns(9589549,.61),h=ns(15128506,.28),g=_d(16756048,4.7),x=_d(16750142,1.55),m=_d(7333631,1.65),p=w=>new _t(w.map(([T,C])=>new be(T,C))),_=w=>[8+w,8+w,8+w,7.28+w,2.4+w*.32,4+w],y=w=>[10.94+w,10.16+w,9.93+w,9.45+w,6.6+w,5.11+w],v=(w,T,C,I,L,F,z)=>r(w,jh(T(C),T(I)),L,F,z),M=new dt;M.name="Simurgh \u2022 exterior twin receivers",M.scale.set(15.8,12.9,15.8),M.position.set(0,-19.35,3.28),e.add(M),Jh(M,{exterior:!0}),r(a,jh(_(.75),y(.2)),-.85,21.3,.07),r(l,jh(_(.21),y(.04)),.05,.98,.055),r(a,jh(_(.37),y(-.28)),.13,.12,.034),v(d,y,-.17,-.052,.147,.095,.017),v(f,_,.2,.32,.157,.2,.019),v(o,_,.01,.18,.11,1.05,.01),v(x,_,.055,.094,.133,.055,.007);for(let w=0;w<5;w++){let T=-1.46-3.34*w;v(c,_,.03,.85,T,.48,.044),v(d,_,.01,.27,T+.056,.5,.018),v(g,_,.068,.151,T+.082,.19,.01),v(f,_,.6,.66,T+.049,.08,.009);for(let C of Jo)i(a,.98,.52,.89,C*8.31,-2.74,T-.28),i(l,.67,.18,.91,C*8.23,-2.42,T-.28),i(g,.28,.064,.08,C*8.23,-2.7,T+.19)}for(let w of[.21,-4.62,-11.3]){i(u,4.13,.85,.21,0,4.49,w);for(let T of[4.076,4.897])i(f,4.2,.053,.09,0,T,w+.12);for(let T=-2;T<=2;T++){let C=T===0?.67:.46,I=new Mn(j3(C),{depth:.068,bevelThickness:.012,bevelSize:.012,bevelSegments:1});t(f,I,T*.799,4.49,w+.13),i(T?l:x,.185,.185,.056,T*.799,4.49,w+.12,Math.PI/4)}}i(o,31,1.65,26.8,0,-3.98,-11.9),i(c,24.7,.51,27.8,0,-3.34,-11.7),i(f,24.76,.074,.12,0,-3.32,2.24),i(c,22.8,1.38,15.25,0,5.64,-14.7);for(let w of Jo){let T=(I,L,F,z,D)=>r(I,p(L.map(([V,N])=>[w*V,N])),F,z,D),C=(I,L,F,z,D,V,N,H=0)=>i(I,L,F,z,D*w,V,N,H*w);T(a,[[8.95,-3.75],[19,-3.75],[18.7,-.27],[16.84,2.61],[7.8,2.61]],-.97,21,.095),T(c,[[6.9,2.4],[15,2.4],[13.38,5.88],[6.16,6.16]],-3.2,17,.083),T(o,[[15,-3.76],[33.1,-3.01],[36,-1.51],[33,.07],[21,1.52],[15.2,1.52]],-4,17.8,.12),T(c,[[16.9,-.82],[37.65,-1.68],[37.65,-1.06],[17,.81]],-3.78,17.11,.105),T(a,[[17.15,.48],[32,-.75],[30,.28],[17.15,1.59]],-5.35,13.6,.06),C(c,9.7,.53,23.1,14.05,-3.18,-10.67),C(f,9.85,.072,.11,14.05,-3.04,.95),C(d,20.2,.089,.17,27.01,-1.25,-3.58,-.043),C(l,7.9,.43,.49,12.81,2.33,-.79),C(o,6.7,.61,.23,13.25,1.31,-.86),C(f,6.73,.042,.09,13.25,1.04,-.72);for(let I=0;I<18;I++){let L=10.35+.34*I;C(I%4===0?x:g,.262,.173,.09,L,1.31,-.73),I%3===0&&C(l,.113,3.82,.22,L,-1.07,-.83),I%5!==0&&C(I%3?x:g,.166,.2,.08,L+.17,-2.45,-.76)}for(let I=0;I<40;I++){let L=18.4+.46*I,F=.41-.093*(L-18.4);I%9!==0&&C(I%5?x:g,.35,.108,.09,L,F,-3.62,-.093)}for(let I=0;I<8;I++){C(l,.37,2.36-.155*I,.54,19.25+I*2.11,-2.02,-4,-.21),C(a,.24,3.15,.36,7.43+I*.84,4.04,-3.04,.22);for(let L=0;L<2;L++)C((I+L)%3?g:x,.246,.168,.13,7.73+I*.84-L*.16,3.15+L*.78,-2.96)}T(l,[[8.69,-3],[11.69,-3],[11.37,-2.3],[8.87,-2.3]],.61,2,.044),C(d,2.45,.08,.31,10.11,-2.33,.57);for(let I of[9.62,10.15,10.68])C(g,.197,.126,.048,I,-2.66,.68);for(let I=0;I<5;I++){let L=9.99-.226*I,F=-1.95+.617*I;t(f,new Mt(.078,.084,.09,8).rotateX(Math.PI/2),w*L,F,.191),C(o,.088,.019,.027,L,F,.245,.57)}}i(o,19.6,8,.41,0,.5,-16.205);for(let w=-15;w<=15;w++){let T=.53*w;i(a,.45,7.1,.091,T,.52,-15.91),w%4===0&&i(d,.043,7.1,.057,T,.52,-15.83)}for(let[w,T,C,I]of[[o,3.21,.14,-2.93],[f,3.12,.058,-2.838],[c,3.03,.21,-2.72],[x,2.95,.038,-2.61],[u,2.89,.1,-2.55],[m,2.06,.03,-2.492],[a,1.97,.07,-2.45]])t(w,new Mt(T,T,C,64),0,I,-12.4);for(let w of Jo){i(l,.255,.81,.6,w*.92,-2.11,-12.39,w*.21);for(let T=0;T<2;T++){let C=-1.025-T*.32,I=w*(2.83-T*.17),L=new _t;L.moveTo(0,-1.98),L.bezierCurveTo(.24*w,C+.26,1.87*w,C-.98,I,C),L.bezierCurveTo(2.07*w,C-.99,.45*w,-1.47,0,-1.98),L.closePath(),r(f,L,-11.96-T*.26,.94,.051),r(h,L,-11.9-T*.26,.075,.015)}i(m,.69,.046,.12,w*.97,-1.805,-11.96)}t(u,new tn(1,24,12).scale(.53,.36,.83),0,-1.38,-12.24),r(f,p([[0,-2.1],[-.45,-1.28],[0,-1.47],[.45,-1.28]]),-11.39,.84,.036),r(u,p([[0,-2],[-.32,-1.39],[0,-1.51],[.32,-1.39]]),-11.325,.09,.024),i(o,16,.56,54,0,-3.36,11);for(let w=0;w<27;w++){let T=-15+w*2;for(let C=0;C<8;C++)i(l,1.983,.085,1.981,C*2-7,-3.0425,T);for(let C of Jo){let I=C*7.69;i(a,.61,.181,1.983,I,-2.936,T),i(f,.09,.033,1.974,C*7.45,-2.842,T),i(x,.113,.071,.344,I,-2.829,T),T<0&&(i(c,.85,.47,1.99,I,-2.71,T),i(g,.132,.084,.436,C*7.259,-2.68,T))}}for(let w of Jo){for(let T of[4.08,4.79,6.86])i(d,.046,.02,38,w*T,-2.992,19);i(o,.62,.022,38,w*4.435,-2.991,19),i(f,.129,.045,9.45,w*.56,-2.993,-4.725),i(x,.052,.021,9.45,w*.56,-2.963,-4.725);for(let T=0;T<6;T++)i(c,.57,.26,6.31,w*6.64,-3.58,3.16+6.33*T),i(l,15.9,.17,.21,0,-3.46,2.95+6.32*T+w*.54)}let E=24,R=new Si(new at(.424,.074,.781),g,E*2);R.name="Paired approach lights";let A=new ze;for(let w=0;w<E;w++){let T=(w+.5)*38/E;for(let C of Jo){let I=C*4.435;i(d,.546,.052,.912,I,-2.963,T),R.setMatrixAt(w*2+(C>0?1:0),A.makeTranslation(I,-2.929,T))}}s(),e.add(R);let S=new Le;function b(w){for(let T=0;T<E;T++){let C=(T/E+w*.56)%1,I=.76+1.65*Math.exp(-260*(C-.5)**2);S.setScalar(I),R.setColorAt(T*2,S),R.setColorAt(T*2+1,S)}R.instanceColor.needsUpdate=!0}return b(0),R.instanceColor.setUsage(Hs),{update:b}}var Qh=class extends ki{constructor(){super();let e=new at;e.deleteAttribute("uv");let t=new st({side:an}),i=new st,r=new nr(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let s=new Oe(e,t);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);let o=new Si(e,i,6),a=new gn;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let c=new Oe(e,jo(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);let l=new Oe(e,jo(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);let u=new Oe(e,jo(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);let f=new Oe(e,jo(43));f.position.set(-.462,8.89,14.52),f.scale.set(4.38,5.441,.088),this.add(f);let d=new Oe(e,jo(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let h=new Oe(e,jo(100));h.position.set(0,20,0),h.scale.set(1,.1,1),this.add(h)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function jo(n){return new Ja({color:0,emissive:16777215,emissiveIntensity:n})}var Qo=class n extends Oe{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.forceUpdate=!1,this.camera=new Yt;let i=this,r=t.color!==void 0?new Le(t.color):new Le(8355711),s=t.textureWidth||512,o=t.textureHeight||512,a=t.clipBias||0,c=t.shader||n.ReflectorShader,l=t.multisample!==void 0?t.multisample:4,u=new Mi,f=new k,d=new k,h=new k,g=new ze,x=new k(0,0,-1),m=new rt,p=new k,_=new k,y=new rt,v=new ze,M=this.camera,E=new Kt(s,o,{samples:l,type:rr}),R=new yt({name:c.name!==void 0?c.name:"unspecified",uniforms:Dh.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});R.uniforms.tDiffuse.value=E.texture,R.uniforms.color.value=r,R.uniforms.textureMatrix.value=v,this.material=R,this.onBeforeRender=function(A,S,b){if(d.setFromMatrixPosition(i.matrixWorld),h.setFromMatrixPosition(b.matrixWorld),g.extractRotation(i.matrixWorld),f.set(0,0,1),f.applyMatrix4(g),p.subVectors(d,h),p.dot(f)>0===!0&&this.forceUpdate===!1)return;p.reflect(f).negate(),p.add(d),g.extractRotation(b.matrixWorld),x.set(0,0,-1),x.applyMatrix4(g),x.add(h),_.subVectors(d,x),_.reflect(f).negate(),_.add(d),M.position.copy(p),M.up.set(0,1,0),M.up.applyMatrix4(g),M.up.reflect(f),M.lookAt(_),M.far=b.far,M.updateMatrixWorld(),M.projectionMatrix.copy(b.projectionMatrix),v.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),v.multiply(M.projectionMatrix),v.multiply(M.matrixWorldInverse),v.multiply(i.matrixWorld),u.setFromNormalAndCoplanarPoint(f,d),u.applyMatrix4(M.matrixWorldInverse),m.set(u.normal.x,u.normal.y,u.normal.z,u.constant);let T=M.projectionMatrix;y.x=(Math.sign(m.x)+T.elements[8])/T.elements[0],y.y=(Math.sign(m.y)+T.elements[9])/T.elements[5],y.z=-1,y.w=(1+T.elements[10])/T.elements[14],m.multiplyScalar(2/m.dot(y)),T.elements[2]=m.x,T.elements[6]=m.y,T.elements[10]=m.z+1-a,T.elements[14]=m.w,i.visible=!1;let C=A.getRenderTarget(),I=A.xr.enabled,L=A.shadowMap.autoUpdate;A.xr.enabled=!1,A.shadowMap.autoUpdate=!1,A.setRenderTarget(E),A.state.buffers.depth.setMask(!0),A.autoClear===!1&&A.clear(),A.render(S,M),A.xr.enabled=I,A.shadowMap.autoUpdate=L,A.setRenderTarget(C);let F=b.viewport;F!==void 0&&A.state.viewport(F),i.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return E},this.dispose=function(){E.dispose(),i.material.dispose()}}};Qo.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};var Pr=1,bd=2,Md=3,eu=4,Lm=new k(-.555,.049,-1).normalize(),Q3=.002,Ed={sun:[[.24,.43,1],[1,.539,.223],[1,.42,.09]],power:[.62,2.15,8.2],elevation:[.42,.2892,.19],sky:[[.16,.33,1],[.497,.694,1],[1,.54,.22]],ground:[[.03,.06,.15],[.188,.087,.037],[.9,.38,.1]],fill:[.5,.57,1.35],mirror:[.2,.32,.48],desk:[9,13,9],beacon:[15,12,6],bay:[30,42,48],exposure:[1.18,1.22,1.34],shafts:[0,.29,1]};function Dm(n,e,t){let i=Math.min(1,Math.max(0,e))*2,r=i<1?0:1,s=i-r,o=s*s*(3-2*s),a=t===void 0?n[r]:n[r][t],c=t===void 0?n[r+1]:n[r+1][t];return a+(c-a)*o}function Fm(){return{sun:[0,0,0],sky:[0,0,0],ground:[0,0,0],power:0,elevation:0,fill:0,mirror:0,desk:0,beacon:0,bay:0,alarm:0,exposure:0,shafts:0}}function eM(n,e,t=Fm()){for(let r in Ed)if(Array.isArray(t[r]))for(let s=0;s<3;s++)t[r][s]=Dm(Ed[r],n,s);else t[r]=Dm(Ed[r],n);let i=Math.min(1,Math.max(0,e));return t.power*=1-.35*i,t.fill*=1-.4*i,t.mirror*=1-.3*i,t.desk*=1-.75*i,t.bay*=1-.5*i,t.shafts*=1-i,t.alarm=26*i*i*(3-2*i),t}function Um(n,e,t){let i=(r,s,o)=>{let a=Math.min(1,Math.max(0,(o-r)/(s-r)));return a*a*(3-2*a)};return i(.12,.5,t)*(1-i(1,1.5,Math.max(Math.abs(n),Math.abs(e))))}function Nm(n){let e=new Fs,t=new Ls;e.castShadow=!0,e.shadow.autoUpdate=!1,e.shadow.mapSize.set(1536,1536),e.shadow.normalBias=.025,e.shadow.bias=-2e-4,Object.assign(e.shadow.camera,{left:-11,right:11,bottom:-8,top:8,near:.1,far:40}),e.shadow.camera.updateProjectionMatrix();function i(g,x,m,p,_){let y=new nr(g,0,x);return y.position.set(m,p,_),n.add(y),y}n.add(e,t);let r=i(16758892,7,2.65,3.15,1.35),s=i(5230591,6,-.35,1.1,-1),o=i(16763268,11,-2.6,5.3,7.5);for(let g of[e,t,r,s,o])g.layers.enableAll();let a=Fm(),c=new k,l=r.color.clone(),u=new Le(1,.115,.03),f=r.position.clone(),d=new k(0,.8,-2.95);function h(g,x=Lm){eM(g.dawn,g.alert,a);let m=Math.hypot(x.x,x.z)||1,p=Math.sin(a.elevation),_=Math.cos(a.elevation)/m;c.set(x.x*_,p,x.z*_).multiplyScalar(16.4),e.position.distanceTo(c)>Q3*16.4&&e.position.copy(c),e.color.fromArray(a.sun),e.intensity=a.power,t.color.fromArray(a.sky),t.groundColor.fromArray(a.ground),t.intensity=a.fill,n.environmentIntensity=a.mirror,s.intensity=a.beacon,o.intensity=a.bay;let y=g.alert>.4;r.position.copy(y?d:f),r.color.copy(y?u:l);let v=Math.min(1,Math.abs(g.alert-.4)/(y?.6:.4));return r.intensity=v*(y?a.alarm:a.desk),a}return{sun:e,update:h,horizon:Lm}}function wd(n){if(Array.isArray(n))return n.some(wd);if(n.isShaderMaterial||n.isMeshBasicMaterial)return!0;let{emissive:e,emissiveIntensity:t}=n;return!!e&&Math.max(e.r,e.g,e.b)*t>.4}function tM(){let n=[],e=(i,r,s,o,a,c)=>n.push(new at(o,a,c).translate(i,r,s));for(let i of[-1,1])e(8.13*i,3.2,-2,.2,6.6,12.4),e(8.13*i,3.2,9,.2,6.6,10),e(6.3*i,2.8,4.05,3.4,5.6,.16),e(4*i,.5,-5.32,1.5,.98,.4),e(7.72*i,5.95,-7.98,.6,.7,.12);e(0,6.45,3,16.4,.2,22.2),e(0,6.3,-7.98,16.2,.5,.12),e(0,.13,-7.9,16.2,.28,.5),e(0,5.95,4.05,16,.8,.16),e(0,3.2,14.1,16.4,6.6,.2),e(0,.5,-.29,1.5,.98,.42),n.push(new Mt(1.5,1.5,.37,40).translate(0,.19,-1.6));let t=new Oe(Rt(n),new Jt({color:329741}));for(let i of n)i.dispose();return t.name="Deck mirror \u2022 silhouettes",t.layers.set(Pr),t}function Bm(n){let e=[],t=new tr,i=new ze,r=new Un;n.updateMatrixWorld(!0),n.traverse(o=>{if(!o.isMesh||o.isSkinnedMesh)return;if(o.isInstancedMesh||!o.frustumCulled){wd(o.material)&&o.layers.enable(Pr);return}let{geometry:a}=o;a.boundingSphere||a.computeBoundingSphere(),a.boundingBox||a.computeBoundingBox();let c=a.boundingBox.clone().applyMatrix4(o.matrixWorld),l=a.boundingSphere.radius*o.matrixWorld.getMaxScaleOnAxis(),u=c.max.y>.06&&l>.09&&wd(o.material);u&&o.layers.enable(Pr),l>.7&&e.push({mesh:o,mirrored:u,box:c,at:o.matrixWorld.clone()})}),n.add(tM());function s(o,a){t.setFromProjectionMatrix(i.multiplyMatrices(o.projectionMatrix,o.matrixWorldInverse));for(let c of e){let{mesh:l,box:u,at:f}=c;f.equals(l.matrixWorld)||(f.copy(l.matrixWorld),u.copy(l.geometry.boundingBox).applyMatrix4(f)),t.intersectsBox(u)?l.layers.enable(0):l.layers.disable(0),c.mirrored&&(r.min.set(u.min.x,-u.max.y,u.min.z),r.max.set(u.max.x,-u.min.y,u.max.z),a&&t.intersectsBox(r)?l.layers.enable(Pr):l.layers.disable(Pr))}return t}return{update:s}}function Hm(n,e,t){let{shadow:i}=t,r=i.mapSize.x,s=new Is({depthPacking:oc,side:an}),o=new yt({depthFunc:No,blending:mi,uniforms:{base:{value:null}},vertexShader:"varying vec2 st; void main() { st = uv; gl_Position = vec4(position.xy, 0., 1.); }",fragmentShader:`
      #include <packing>
      varying vec2 st;
      uniform sampler2D base;
      void main() {
        gl_FragColor = texture2D(base, st);
        gl_FragDepth = unpackRGBAToDepth(gl_FragColor);
      }`}),a=new Oe(new vt(2,2),o);a.frustumCulled=!1;let c=new Sr,l=[];e.traverse(I=>{if(!I.isMesh||!I.castShadow)return;let{geometry:L}=I;I.isInstancedMesh?I.computeBoundingSphere():L.boundingSphere||L.computeBoundingSphere(),l.push({mesh:I,sphere:I.isInstancedMesh?I.boundingSphere:L.boundingSphere,at:new ze,shown:null,version:-1,moving:!1,stale:!1,now:new rt,before:new rt(0,0,0,-1)})});let u=null,f=null,d=new k,h=new k,g=new Nn,x=new rt,m=new Le(1,1,1),p=new Le,_=()=>new Kt(r,r,{minFilter:bn,magFilter:bn});function y(I){for(let L=I;L;L=L.parent)if(!L.visible)return!1;return!0}function v({mesh:I,sphere:L,at:F}){let z=F.elements,D=I.matrixWorld.elements,{x:V,y:N,z:H}=L.center,$=0,j=0;for(let se=0;se<3;se++){let ce=D[se]-z[se],J=D[4+se]-z[4+se],Z=D[8+se]-z[8+se];$+=(ce*V+J*N+Z*H+D[12+se]-z[12+se])**2,j+=ce*ce+J*J+Z*Z}return Math.sqrt($)+L.radius*Math.sqrt(j)}function M(I,L){let{mesh:F,sphere:z}=I;h.copy(z.center).applyMatrix4(F.matrixWorld);let D=z.radius*F.matrixWorld.getMaxScaleOnAxis()+.05;return g.set(h,D+1.2),h.applyMatrix4(i.matrix),L.set(h.x,h.y,D/22,D/16)}function E(I){let{x:L,y:F,z}=t.position,D=2.6/Math.hypot(L,F,z);for(let V=0;V<4;V++){if(I.intersectsSphere(g))return!0;g.center.x-=L*D,g.center.y-=F*D,g.center.z-=z*D}return!1}function R(I){I.w<0||(x.x=Math.min(x.x,I.x-I.z),x.y=Math.min(x.y,I.y-I.w),x.z=Math.max(x.z,I.x+I.z),x.w=Math.max(x.w,I.y+I.w))}let A=I=>I.w>=0&&I.x+I.z>x.x&&I.x-I.z<x.z&&I.y+I.w>x.y&&I.y-I.w<x.w;function S(I,L){let{camera:F}=i,{overrideMaterial:z}=e;F.layers.set(L),e.overrideMaterial=s,n.setRenderTarget(I),n.render(e,F),e.overrideMaterial=z}function b(I){let L=!1;f||(u=_(),f=i.map=_(),L=!0),(L||!d.equals(t.position))&&(d.copy(t.position),i.updateMatrices(t),L=!0);for(let se of l){let{mesh:ce}=se,J=y(ce),Z=ce.geometry.attributes.position.version+(ce.isInstancedMesh?ce.instanceMatrix.version:0);se.shown===null&&(se.at.copy(ce.matrixWorld),se.version=Z,se.shown=J,M(se,se.before));let ge=J!==se.shown||Z!==se.version;se.stale=ge||v(se)>(se.moving?.004:1e-5),se.stale&&!se.moving&&(se.moving=L=!0),se.moving?ce.layers.disable(bd):J&&ce.layers.enable(bd)}if(x.set(L?0:1,L?0:1,L?1:0,L?1:0),!L){for(let se of l)if(se.stale){if(M(se,se.now),!E(I)){se.stale=!1;continue}R(se.before),R(se.now)}}for(let se=!L;se;){se=!1;for(let ce of l)!ce.moving||ce.stale||ce.at.equals(ce.mesh.matrixWorld)||!A(M(ce,ce.now))&&!A(ce.before)||(ce.stale=se=!0,R(ce.before),R(ce.now))}if(x.z<=x.x||x.w<=x.y)return;let{autoClear:F}=n,z=n.getClearAlpha(),D=n.getRenderTarget(),{frame:V}=n.info.render;n.getClearColor(p),n.setClearColor(m,1),L&&(n.autoClear=!0,S(u,bd));let N=Math.max(0,Math.floor(x.x*r)-3),H=Math.max(0,Math.floor(x.y*r)-3);f.scissorTest=!0,f.scissor.set(N,H,Math.min(r,Math.ceil(x.z*r)+3)-N,Math.min(r,Math.ceil(x.w*r)+3)-H),n.autoClear=!1,o.uniforms.base.value=u.texture,n.setRenderTarget(f),n.render(a,c);let $=n.info.render.frame!==V;$||d.setScalar(NaN);let j=!1;for(let se of l){if(!$||!se.moving)continue;let{mesh:ce}=se;if(M(se,se.now),!A(se.now)){ce.layers.disable(Md);continue}j=!0,ce.layers.enable(Md),se.before.copy(se.now),se.at.copy(ce.matrixWorld),se.version=ce.geometry.attributes.position.version+(ce.isInstancedMesh?ce.instanceMatrix.version:0),se.shown=y(ce)}j&&S(f,Md),n.setRenderTarget(D),n.setClearColor(p,z),n.autoClear=F}function w(){let I=new dt,L=new Si(a.geometry,s,1);L.setColorAt(0,m),I.add(new Oe(a.geometry,s),new Si(a.geometry,s,1),L);let F=new Kt(1,1);n.setRenderTarget(F),n.compile(I,i.camera,e),n.compile(a,c),n.setRenderTarget(null),F.dispose()}function T(){u?.dispose(),f?.dispose(),u=f=i.map=null}function C(){T();for(let I of[s,o,a.geometry])I.dispose()}return{draw:b,compile:w,free:T,dispose:C}}function nM(n){let e=new Qo(new vt(16,22),{textureWidth:1,textureHeight:1,multisample:0,clipBias:.0025,shader:{...Qo.ReflectorShader,fragmentShader:`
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
        }`}});e.rotation.x=-Math.PI/2,e.position.set(0,5e-4,3),e.material.depthWrite=!1,e.material.transparent=!0,e.material.blending=Us,e.renderOrder=-10;let{texture:t}=e.getRenderTarget();t.generateMipmaps=!0,t.minFilter=At;let i=e.onBeforeRender;return e.onBeforeRender=()=>{},e.camera.layers.set(Pr),n.add(e),{mesh:e,reflect:(r,s)=>i.call(e,r,n,s)}}var iM=`
  varying vec2 st;
  void main() {
    st = uv;
    gl_Position = vec4(position.xy, 0., 1.);
  }
`,tu=(n,e)=>new yt({vertexShader:iM,fragmentShader:e,uniforms:n,depthTest:!1,depthWrite:!1,blending:mi});function Om(n,e){if(!n.extensions.has("EXT_color_buffer_float"))return null;let{mesh:t,reflect:i}=nM(e),r=e.getObjectByName("Orbital sunrise")?.material,s=new Ds(-1,1,1,-1,0,1),o=new be,a=tu({src:{value:null},texel:{value:new be}},`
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
    }`),c=tu({src:{value:null},texel:{value:new be}},`
    varying vec2 st;
    uniform vec2 texel;
    uniform sampler2D src;
    void main() {
      // Paired linear taps approximate a separable nine-sample Gaussian.
      vec3 sum = texture2D(src, st).rgb * .22703;
      sum += (texture2D(src, st + 1.3846 * texel).rgb + texture2D(src, st - 1.3846 * texel).rgb) * .316216;
      sum += (texture2D(src, st + 3.2308 * texel).rgb + texture2D(src, st - 3.2308 * texel).rgb) * .07027;
      gl_FragColor = vec4(sum, 1.);
    }`),l=tu({src:{value:null},sun:{value:new be},lens:{value:new be},refine:{value:!1}},`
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
    }`),u=tu({source:{value:null},haze:{value:null},rays:{value:null},beam:{value:new Le}},`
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
    }`),f=new Oe(new vt(2,2),a);f.frustumCulled=!1;let d=new k,h=new k,g=new rt,x=null;function m(){let b=(w=!1)=>new Kt(1,1,{type:rr,depthBuffer:w,samples:w?4:0});x={hdr:b(!0),a:b(),b:b(),c:b()},u.uniforms.source.value=x.hdr.texture,u.uniforms.haze.value=x.a.texture,u.uniforms.rays.value=x.c.texture,_()}function p(){if(x)for(let b of Object.values(x))b.dispose();x=null,t.getRenderTarget().dispose()}function _(){if(!x)return;n.getDrawingBufferSize(o),x.hdr.setSize(o.x,o.y);let b=Math.max(1,Math.ceil(o.x/4)),w=Math.max(1,Math.ceil(o.y/4));for(let T of["a","b","c"])x[T].setSize(b,w);t.getRenderTarget().setSize(Math.min(Math.ceil(b*1.34),640),Math.min(Math.ceil(w*1.34),480))}function y(b,w,T){f.material=b,b.uniforms.src.value=w.texture,n.setRenderTarget(T),n.render(f,s)}function v(b,w,T){if(!(T>0))return 0;d.setFromMatrixPosition(b.matrixWorld),b.getWorldDirection(h);let C=h.dot(w);if(C<=.12)return 0;g.set(d.x+w.x*30,d.y+w.y*30,d.z+w.z*30,1).applyMatrix4(b.matrixWorldInverse).applyMatrix4(b.projectionMatrix);let I=g.x/g.w,L=g.y/g.w;return l.uniforms.sun.value.set(.5+.5*I,.5+.5*L),T*Um(I,L,C)}function M(b){r&&(r.blending=b?Uo:Mr,r.blendSrc=Hl,r.blendDst=r.blendSrcAlpha=r.blendDstAlpha=Bl)}function E(b,w,T,C){if(t.visible=!w,w)return n.render(e,b);x||m();let{hdr:I,a:L,b:F,c:z}=x;i(n,b),M(!0),n.setRenderTarget(I),n.render(e,b),M(!1),a.uniforms.texel.value.set(1/o.x,1/o.y),y(a,I,L);let D=v(b,C,T.shafts);if(u.uniforms.beam.value.setRGB(1,.5,.16).multiplyScalar(D*.32),D>.002){let{elements:V}=b.projectionMatrix;l.uniforms.lens.value.set(2/V[0],2/V[5]),l.uniforms.refine.value=!1,y(l,L,F),l.uniforms.refine.value=!0,y(l,F,z)}c.uniforms.texel.value.set(1.15/L.width,0),y(c,L,F),c.uniforms.texel.value.set(0,1.15/L.height),y(c,F,L),f.material=u,n.setRenderTarget(null),n.render(f,s)}function R(b,w){if(w)return n.compile(e,b);x||m(),n.setRenderTarget(x.hdr),n.compile(e,b);for(let T of[a,c,l])f.material=T,n.compile(f,s);n.setRenderTarget(null),f.material=u,n.compile(f,s)}function A(b,w,T){let{mask:C}=b.layers,I=[],L=new rt;for(let D of T){for(let V=D;V;V=V.parent)V.visible||I.push(V),V.visible=!0;D.layers.enable(eu)}let F=T.map(D=>D.frustumCulled);for(let D of T)D.frustumCulled=!1;b.layers.set(eu);let z=w?null:x.hdr;z?(L.copy(z.viewport),z.viewport.set(0,0,1,1)):(n.getViewport(L),n.setViewport(0,0,1,1)),n.setRenderTarget(z),n.render(e,b),n.setRenderTarget(null),z?z.viewport.copy(L):n.setViewport(L),b.layers.mask=C,T.forEach((D,V)=>{D.layers.disable(eu),D.frustumCulled=F[V]});for(let D of I)D.visible=!1}function S(){p(),t.removeFromParent(),t.dispose();for(let b of[t.geometry,f.geometry,a,c,l,u])b.dispose()}return{draw:E,compile:R,rehearse:A,resize:_,release:p,dispose:S}}var xc=new k;function Ri(n,e,t,i,r,s){let o=2*Math.PI*r/4,a=Math.max(s-2*r,0),c=Math.PI/4;xc.copy(e),xc[i]=0,xc.normalize();let l=.5*o/(o+a),u=1-xc.angleTo(n)/c;return Math.sign(xc[t])===1?u*l:a/(o+a)+l+l*(1-u)}var cr=class n extends at{constructor(e=1,t=1,i=1,r=2,s=.1){let o=r*2+1;if(s=Math.min(e/2,t/2,i/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:i,segments:r,radius:s},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new k,l=new k,u=new k(e,t,i).divideScalar(2).subScalar(s),f=this.attributes.position.array,d=this.attributes.normal.array,h=this.attributes.uv.array,g=f.length/6,x=new k,m=.5/o;for(let p=0,_=0;p<f.length;p+=3,_+=2)switch(c.fromArray(f,p),l.copy(c),l.x-=Math.sign(l.x)*m,l.y-=Math.sign(l.y)*m,l.z-=Math.sign(l.z)*m,l.normalize(),f[p+0]=u.x*Math.sign(c.x)+l.x*s,f[p+1]=u.y*Math.sign(c.y)+l.y*s,f[p+2]=u.z*Math.sign(c.z)+l.z*s,d[p+0]=l.x,d[p+1]=l.y,d[p+2]=l.z,Math.floor(p/g)){case 0:x.set(1,0,0),h[_+0]=Ri(x,l,"z","y",s,i),h[_+1]=1-Ri(x,l,"y","z",s,t);break;case 1:x.set(-1,0,0),h[_+0]=1-Ri(x,l,"z","y",s,i),h[_+1]=1-Ri(x,l,"y","z",s,t);break;case 2:x.set(0,1,0),h[_+0]=1-Ri(x,l,"x","z",s,e),h[_+1]=Ri(x,l,"z","x",s,i);break;case 3:x.set(0,-1,0),h[_+0]=1-Ri(x,l,"x","z",s,e),h[_+1]=1-Ri(x,l,"z","x",s,i);break;case 4:x.set(0,0,1),h[_+0]=1-Ri(x,l,"x","y",s,e),h[_+1]=1-Ri(x,l,"y","x",s,t);break;case 5:x.set(0,0,-1),h[_+0]=Ri(x,l,"x","y",s,e),h[_+1]=1-Ri(x,l,"y","x",s,t);break}}static fromJSON(e){return new n(e.width,e.height,e.depth,e.segments,e.radius)}};var Lr=2*Math.PI,{sin:wn,cos:Ci}=Math,{smoothstep:Xn,lerp:ss}=tt,Td=5985624,Wm=4275524,Xm=15127476,km=1191004,Ad=15772492,rM=16766874;function sM(){let e=new Uint8Array(65536),t=1949;function i(){return t=Math.imul(1664525,t)+1013904223>>>0,t/4294967296}let r=Array.from({length:256},()=>[i(),i()]),s=Array.from({length:64},i);for(let a=0;a<128;a++)for(let c=0;c<128;c++){let l=c/8,u=a/8,f=9,d=9;for(let R=Math.floor(l)-1;R<=Math.floor(l)+1;R++)for(let A=Math.floor(u)-1;A<=Math.floor(u)+1;A++){let[S,b]=r[(R&15)+(A&15)*16],w=(l-R-S)**2+(u-A-b)**2;w<f?(d=f,f=w):w<d&&(d=w)}let h=.12+.72*Xn(d-f,0,.26)+.16*i(),g=.5+.24*Ci(Lr*(c+a)/8)+.18*wn(Lr*(c-a)/4)+.08*i(),x=c/16,m=a/16,p=Math.floor(x),_=Math.floor(m),y=Xn(x-p,0,1),v=Xn(m-_,0,1),M=(R,A)=>s[(R&7)+(A&7)*8],E=ss(ss(M(p,_),M(p+1,_),y),ss(M(p,_+1),M(p+1,_+1),y),v);e.set([h*255,g*255,E*255,255],(a*128+c)*4)}let o=new Zt(e,128,128);return o.wrapS=o.wrapT=Ot,o.generateMipmaps=!0,o.minFilter=At,o.magFilter=St,o.anisotropy=4,o.needsUpdate=!0,o}function oM(n){n.uniforms.grain={value:this.grain},n.uniforms.ember=this.ember,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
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
      totalEmissiveRadiance += vec3(.01, .02, .045) * (sheen * rim * rim);`)}function aM(){let n=new st({vertexColors:!0});return n.grain=sM(),n.ember={value:new rt(0,0,-1,0)},n.onBeforeCompile=oM,n}function zm(n,e){let t=n.attributes.position.count;return n.setAttribute("stuff",new Je(new Float32Array(t).fill(e),1)),n}function $s(n,e,t){let i=[],r=[],s=[],o=[],a=new Le,c=u=>i[3*u]!==i[3*u+3]||i[3*u+1]!==i[3*u+4]||i[3*u+2]!==i[3*u+5];for(let u=0;u<=e;u++)for(let f=0;f<=n;f++){let[d,h,g,x,m]=t(f/n,u/e,u);if(i.push(d.x,d.y,d.z),a.setHex(h).multiplyScalar(g),r.push(a.r,a.g,a.b),s.push(x,m),f&&u){let p=u*(n+1)+f,_=p-n-2;c(_)&&o.push(_,_+1,p),c(p-1)&&o.push(_,p,p-1)}}let l=new $e;return l.setIndex(o),l.setAttribute("position",new Ie(i,3)),l.setAttribute("color",new Ie(r,3)),l.setAttribute("uv",new Ie(s,2)),l.computeVertexNormals(),l}function Rd(n,e,t,i=32){let r=Array.from({length:i+1},(l,u)=>n(u/i)),s=new ei(r),o=new Wi(s,i,e,6),a=new Float32Array(o.attributes.position.count*3),c=new Le(t);for(let l=0;l<a.length;l+=3)c.toArray(a,l);return o.setAttribute("color",new Je(a,3)),o}function Vm(n,e,t=0){let i=Xn(e,1,66),r=Xn(e,73,104),s=wn(n)*(35+12*i-6*r+t),o=Ci(n),c=Math.max(0,o)*Xn(e,38,86)*(1.2*Ci((s+10)*.28)-s*.055),l=o*(26-4*i-8*r+t)+c;return new k(s,l,-e)}function cM(n,e,t){n.push($s(48,29,(o,a,c)=>{if(c===29)return[new k(0,0,-97),Td,.53,o*8,3.6];let u=-9+c/28*111,f=Lr*(o-.5),d=Vm(f,u);return d.z+=Xn(u,78,102)*(4+10*(d.x/44)**2+d.x*.08),[d,Td,.96-.37*Xn(u,79,102),o*12,u/20]}));function i(o,a){let c=ss(-1.19+.27*a,1.08-.14*a,o),l=ss(-1,75+12*wn(Math.PI*o),a),u=wn(o*Math.PI)*wn(a*Math.PI);return Vm(c,l,1.25+2.35*u)}function r(o,a){let c=.23+.1*(1-Xn(a,.1,.85));return i(ss(c,.99,o),ss(.17+.18*(1-o)**3,1,a))}e.push($s(28,20,(o,a)=>[i(o,a),Xm,.84+.16*a,o*5,a*5])),n.push($s(22,18,(o,a)=>{let c=r(o,a);return c.y+=1.1+wn(o*Math.PI)*wn(a*Math.PI),[c,Wm,.96,o*3.4,a*3.7]}));let s=[o=>i(0,o),o=>r(0,o),o=>r(o,0),o=>i(1,o),o=>i(o,1)];for(let o of s)t.push(Rd(o,1.35,Ad));for(let o=0;o<18;o++)t.push(Rd(a=>i(.047,(o+.64*a)/18),.46,rM,3))}function lM(n,e,t){function i(o,a,c){o.push($s(40,c.length-1,(l,u,f)=>{let[d,h,g=1]=c[f],x=Lr*(l-.5);return[new k(h*wn(x),.83*h*Ci(x),d),a,g,10*l,d/26]}))}i(n,Xm,[[24,42,.6],[18,45],[15,45],[12,43,.62],[11,41,.35],[9,43,.71],[6,44],[3,44],[0,42],[-3,35,.42],[-3,30,.4]]),i(e,km,[[59,43],[56,49],[52,50],[21,47],[18,45],[18,40]]);for(let[o,a]of[[21,47],[53,50]])i(t,Ad,[[o+2,a-2],[o+1.6,a+1],[o,a+2],[o-1.6,a+1],[o-2,a-2]]);let r=$s(16,1,(o,a)=>{let c=Math.round(16*o),l=a*(c%2?4.8:13.1),u=l*Ci(o*Lr),f=37+l*wn(o*Lr),d=47+(f-21)*3/31,h=Math.sqrt(d*d-u*u)*.83+(a?1:5);return[new k(u,h,f),c%2?12349740:16766340,1,o,a]}).toNonIndexed();r.computeVertexNormals(),r.setIndex(Array.from({length:r.attributes.position.count},(o,a)=>a)),t.push(r);function s(o,a){let c=Ci(a*.185+1.5*wn(o*2+a*.018)),l=45+(a-52)*.14+2*wn(3*o+a*.06)+4.5*c;return new k(l*wn(o),l*.83*Ci(o),a)}e.push($s(40,56,(o,a)=>{let c=270-222*a,l=Lr*(o-.5);return[s(l,c),km,.8+.18*wn(c*.185+l),o*12,c/28]})),t.push(Rd(o=>s(-.36,56+210*o),1.32,Ad,72))}function hM(n,e){let t=n===4,[i,r,s,o,a,c]=[[-32,5,-80,11.8,96,-.064],[-10,6,-84,12,101,-.006],[12,4,-80,11.4,95,.038],[32,1,-73,10.1,79,.068],[-24,-5,-17,14,104,-.43]][n],l=new k(i,r,s),u=40,f=n===0?e:0,d=t?.72:1+.077*n,h=n&&!t?e:0;return $s(16,u,(g,x,m)=>{let p=Lr*(g-.5),_=Xn(x,.34,.56),y=Xn(x,.65,.81),v=(.34+.84*_+.51*y)*d+h*(.3+.78*_+.5*y),M=ss(v,-.055+.09*_+.19*y,f),E=t?c+(.67-e*.29)*_:c,R=Ci(M),A=wn(M),S=Ci(E),b=wn(E);if(g===0&&m){let $=a/u;l.x+=b*R*$,l.y-=A*$,l.z-=S*R*$}let w=$=>Math.exp(-((x-$)**2)*2200),T=w(.45)+w(.725),C=.05*Ci(44*Math.PI*x+1.4*wn(p))*(w(.4)+w(.5)+w(.675)),I=Math.sqrt(Math.max(0,1-Math.max(0,(x-.875)/.125)**2)),L=t?.68*(1-Xn(x,0,.6)):.21*(1-Xn(x,0,.25)),F=Math.sqrt(1-Math.min(0,x/.16-1)**2),z=o*F*I*(1+L-.12*x-.08*T+C),D=wn(p)*z,V=Ci(p)*z*1.12,N=new k(l.x+D*S+V*b*A,l.y+V*R,l.z+D*b-V*S*A),H=(.76+.24*Ci(p))*(1-.45*T+C);return[N,x>.725?Wm:Td,H,g*5,x*a/16]})}function uM(){let n=new dt;n.scale.setScalar(.001);let e=[],t=[],i=[],r=[];cM(e,t,r),lM(t,i,r);let s=aM(),o=[e,t,i,r].flatMap((d,h)=>d.map(g=>zm(g,h)));n.add(new Oe(Rt(o),s));let a=d=>Rt(Array.from({length:5},(h,g)=>hM(g,d))),c=zm(a(0),0),l=[a(1/3),a(2/3),a(1)];for(let d of["position","normal"])c.morphAttributes[d]=l.map(h=>h.attributes[d]);let u=new Oe(c,s);n.add(u);let f=l[2].attributes.position.array.slice(544*3,697*3);return{wrist:n,weights:u.morphTargetInfluences,pad:f,ember:s.ember.value}}var os=.2,lr=.9,fM=.29,Sd=.4,Ks=.54,ea=n=>{let e=Math.min(1,Math.max(0,n));return e*e*(3-2*e)};function Cd(n){return!(n>os)||n>=Ks?0:n<Sd?ea((n-os)/(fM-os)):1-ea((n-Sd)/(Ks-Sd))}function Id(n){if(!(n>=0)||n>=lr)return 0;let e=1-ea((n-Ks)/(lr-Ks));return(.2*ea(n/.05)+.8*ea((n-os+.02)/.08))*e}function dM(n){return!(n>0)||n>=lr?1:n<os?(1-n/os)**2:n<=Ks?0:ea((n-Ks)/(lr-Ks))**1.4}var qm=2.45,pM=.45,mM=new k(.29,-.36,-.12),[is,nu,iu,ru,rs,Gm]=Array.from({length:6},()=>new k),gM=new ze;function xM(n,e,t,i,r,s=qm){let o=n.length();if(!(o>pM&&o<s)||n.z>-.6*o||(rs.copy(e).negate(),rs.dot(n)<.4*o))return!1;let a=tt.clamp(.36+.12*o,.46,.64);r.scale=o/a,is.copy(n).divideScalar(r.scale).sub(mM).normalize();let c=Math.acos(tt.clamp(is.dot(rs),-1,1)),l=tt.clamp(c,.72,1.02)-i;iu.copy(is).addScaledVector(rs,-is.dot(rs)).normalize(),is.copy(rs).multiplyScalar(Math.cos(l)).addScaledVector(iu,Math.sin(l)),nu.copy(e).addScaledVector(is,-e.dot(is)).normalize(),ru.copy(is).negate(),iu.crossVectors(nu,ru),r.quaternion.setFromRotationMatrix(gM.makeBasis(iu,nu,ru));let u=rs.dot(nu),f=rs.dot(ru),d=-1/0;for(let h=0;h<t.length;h+=3){let g=t[h+1]*u+t[h+2]*f;g>d&&(d=g,Gm.set(t[h],t[h+1],t[h+2]))}return r.position.copy(n).sub(Gm.multiplyScalar(r.scale*.001).applyQuaternion(r.quaternion)),!0}function Ym(n){let{wrist:e,weights:t,pad:i,ember:r}=uM(),s=e.clone();s.scale.x*=-1;let o=new dt;o.name="Pilot gloves",o.visible=!1,o.add(s,e),n.add(o);let a=0,c=0,l=0,u=0,f=null,d=1/0,h=new k,g=new k,x=new $t,m={scale:1,position:new k,quaternion:new $t},p=new $t().setFromEuler(new mn(-.5,.1,.5,"YXZ"));function _(R,A,S,b){let w=c*(1-b),T=w*(.5+.5*S),C=b*(1-b);R.position.set(A*(.295-.036*T-.095*b),-.435+.121*w+.052*T+.196*b+.07*C,-.316-.088*T-.131*b),R.rotation.set(.1+.075*T+.05*b,A*(.19+.08*T+.28*b),A*(.52-.32*b+.07*w*S),"YXZ"),R.scale.set(A*.001,.001,.001)}function y(R){let A=R*t.length;for(let S=0;S<t.length;S++)t[S]=Math.max(0,1-Math.abs(A-S-1))}function v(R,A,S){return x.copy(n.quaternion).invert(),h.copy(f.point).addScaledVector(f.normal,-f.travel*R).sub(n.position).applyQuaternion(x),g.copy(f.normal).applyQuaternion(x),xM(h,g,i,A,m,S)}function M(){let R=dM(d),A=Cd(d);if(!v(A,.07*A,qm+.5))return!1;let{scale:S,position:b,quaternion:w}=m;return e.scale.setScalar(.001*S),e.quaternion.copy(w).slerp(p,.62*R),e.position.copy(b).addScaledVector(g,.085*S*Math.sqrt(R)),e.position.x+=.2*S*R,e.position.y-=.3*S*R,e.position.z+=.1*S*R,y(1-Xn(R,.25,.95)*.6),r.set(h.x,h.y,h.z,9*Id(d)),!0}function E(){a=u=l=c=0,d=1/0,f=null,t.fill(0),o.visible=!1}return{reset:E,use(R){return R?.point?d<lr?!1:(f=R,v(0,0)?(d=l=u=0,!0):(f=null,!1)):(u=.25,!1)},update(R,A,S,b){if(!b){E();return}let w=tt.clamp(A,0,.1),T=tt.clamp(S/1.8,0,1);if(a=(a+w*(4+2.8*T))%Lr,c=tt.damp(c,T,10,w),l=tt.damp(l,u>0?1:0,u>0?18:10,w),u=Math.max(0,u-w),f&&(d+=w,(d>=lr||!M())&&(f=null,d=1/0)),o.visible=!!f||c+l>.003,!o.visible)return;let C=Math.sin(a);_(s,-1,-C,0),s.visible=c>.003,!f&&(r.w=0,_(e,1,C,l),y(Xn(l,.05,.93)))}}}var $i=Math.PI*2,{sin:Dr,cos:Fr}=Math,yc=.21,Jm=14,Zm={deck:"Begin rehearsal",approved:"Inspect the pair",pair:"Inspect extra cargo",extra:"Open queue",queue:"Choose an action",comparison:"Compare results",gate:"Predict delivery",trace:"Inspect events",proof:"Check receipts",contain:"Choose response",outcome:"Review response",solved:"Handover complete"},vM=["EARLY","MIDDLE","LATE"],yM=["trace","proof","contain","outcome","solved"],$m="#8ff6f1",_M="#ffc778";function jm(n,e){return!n||n.slot==="Free"?"free":e===2||/released|observed/.test(n.label)?"spent":"held"}function bM(n,e,t,i){let r={main:"MAIN",gate:"GATE",archive:"ARCHIVE"}[n];if(n==="main"){let s=e.scene==="solved";return{title:r,tag:"REHEARSAL",lit:i||s,line:s||i?Zm[e.scene]:"Dispatch paused",note:s?"B \xD71 in your inbox":""}}return!yM.includes(e.scene)||t.length<2?{title:r,tag:"NO RECORD OPEN",lit:i,line:i?Zm[e.scene]:"Awaiting link",note:""}:{title:r,tag:"SAVED RECORD",lit:!0,note:vM[e.row]+" TRIAL",lanes:t.map((s,o)=>({label:(o?"RIGHT":"LEFT")+"  #"+s.seq,value:n==="archive"?s.receipt==="A"||s.receipt==="B"?s.receipt+" \xD71":s.receipt.toUpperCase():s.slot==="Free"?"FREE":s.slot+" "+jm(s,e.row).toUpperCase()}))}}function MM(){let t=new Uint8Array(262144),i=4889;function r(){return i=Math.imul(1664525,i)+1013904223>>>0,i/4294967296}let s=[];function o(...x){let m=s.at(-1)??[0,0];for(let p=1;p<=14;p++){let _=p/14,y=1-_;s.push([0,1].map(v=>y**3*m[v]+3*y*y*_*x[v]+3*y*_*_*x[v+2]+_**3*x[v+4]))}}s.push([0,0]),o(13,60,48,59,57,71),s.push([71,71],[71,85]),o(82,118,116,118,128,128);function a(x,m,[p,_],[y,v]){let M=y-p,E=v-_,R=Math.min(1,Math.max(0,((x-p)*M+(m-_)*E)/(M*M+E*E)));return Math.hypot(x-p-R*M,m-_-R*E)}let c=(x,m)=>Math.min(Math.hypot((x-9.5)/1.9,m)*1.25-5,Math.hypot(x,(m-9.5)/1.9)*1.25-5,Math.hypot(x,m)-3),l=new Float32Array(129**2);for(let x=0;x<=128;x++)for(let m=0;m<=128;m++){let p=1/0;for(let _=1;_<s.length;_++)p=Math.min(p,a(m,x,s[_-1],s[_]));l[x*129+m]=Math.min(p-1.75,c(m,x),c(128-m,128-x))}let u=11,f=Array.from({length:u*u},()=>[r(),r()]),d=[8,32,128].map(x=>({n:x,value:Float32Array.from({length:x*x},r)}));function h(x,m,{n:p,value:_}){let y=x*p/256,v=m*p/256,M=Math.floor(y),E=Math.floor(v),R=y-M,A=v-E,S=(b,w)=>_[b%p+w%p*p];return(S(M,E)*(1-R)+S(M+1,E)*R)*(1-A)+(S(M,E+1)*(1-R)+S(M+1,E+1)*R)*A}for(let x=0;x<256;x++){let m=r();for(let p=0;p<256;p++){let _=Math.min(p,256-p),y=Math.min(x,256-x),v=p*u/256,M=x*u/256,E=1/0,R=1/0;for(let S=Math.floor(M)-1;S<=Math.floor(M)+1;S++)for(let b=Math.floor(v)-1;b<=Math.floor(v)+1;b++){let[w,T]=f[(b+u)%u+(S+u)%u*u],C=Math.hypot(b+w-v,S+T-M);C<E?(R=E,E=C):C<R&&(R=C)}let A=4*(x*256+p);t[A]=255*Math.min(1,Math.max(0,(l[y*129+_]+4)/28)),t[A+1]=255*Math.min(1,(R-E)*1.6),t[A+2]=255*(.5*h(p,x,d[0])+.32*h(p,x,d[1])+.18*h(p,x,d[2])),t[A+3]=255*(.72*m+.28*r())}}let g=new Zt(t,256,256);return g.wrapS=g.wrapT=Ot,g.magFilter=St,g.minFilter=At,g.generateMipmaps=!0,g.anisotropy=8,g.needsUpdate=!0,g}function EM(n){Object.assign(n.uniforms,this.ware),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
      attribute vec4 ware;
      uniform vec3 shift[${Jm}];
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
        normal = normalize(max(abs(det), 1e-12) * normal - sign(det) * relieve * (slope.x * rx + slope.y * ry));
      }`).replace("#include <emissivemap_fragment>","totalEmissiveRadiance += shine;").replace("#include <lights_fragment_end>",`
      if (metalnessFactor > .3) {
        vec3 bounce = inverseTransformDirection(reflect(-geometryViewDir, normal), viewMatrix);
        float soft = .06 + material.roughness * .5;
        float sill = smoothstep(-soft, soft, bounce.y + .1) * smoothstep(.42 + soft, .42 - soft, bounce.y);
        float key = smoothstep(.78 - soft, .78 + soft, dot(bounce, vec3(-.42, .62, .66)));
        radiance = radiance * .85 + vec3(1., .76, .5) * (sill * (.1 + .34 * smoothstep(.3, -1., bounce.x)) + key * .85);
      }
      #include <lights_fragment_end>`)}var wM;function Ld(){let n=wM??(wM=MM()),e=new st({vertexColors:!0});return e.relief=n,e.ware={relief:{value:n},lamp:{value:new k},spill:{value:new rt},halo:{value:1},gaze:{value:new rt(0,0,.3,1)},shift:{value:Array.from({length:Jm},()=>new k)}},e.onBeforeCompile=EM,e}var Pt=(n,e,t=0,i=0,r=1)=>({tint:new Le(n).multiplyScalar(r),roughness:e,metalness:t,kind:i});function Dd(n,{tint:e,roughness:t,metalness:i,kind:r},s=0,o=null){let{position:a,normal:c}=n.attributes,l=a.count,u=new Float32Array(l*3),f=new Float32Array(l*4);if(!n.userData.mapped){let d=new Float32Array(l*2);for(let h=0;h<l;h++){let g=Math.abs(c.getX(h)),x=Math.abs(c.getY(h)),m=Math.abs(c.getZ(h));d[2*h]=g>x&&g>m?a.getZ(h):a.getX(h),d[2*h+1]=x>=g&&x>m?a.getZ(h):a.getY(h)}n.setAttribute("uv",new Je(d,2))}for(let d=0;d<l;d++)e.toArray(u,3*d),f.set([t,i,r,s+.5*(o?o(a.getZ(d)):1)],4*d);return n.setAttribute("color",new Je(u,3)),n.setAttribute("ware",new Je(f,4)),n.index||n.setIndex(Array.from({length:l},(d,h)=>h)),n.morphAttributes={},n}function Ii(n,e=36,t=0){let i=new Vi(n.map(([u,f])=>new be(u,f)),e),{uv:r}=i.attributes,s=$i*Math.max(...n.map(([u])=>u)),o=0,a=n.map(([u,f],d)=>d?o+=Math.hypot(u-n[d-1][0],f-n[d-1][1]):0),c=t?t*yc/s:1,l=t?yc/4-o*c/2:0;for(let u=0;u<r.count;u++)r.setXY(u,r.getX(u)*s*c,l+a[u%n.length]*c);return i.userData.mapped=!0,i.rotateX(Math.PI/2)}var vc=(n,e,t,i,r,s)=>Array.from({length:s+1},(o,a)=>{let c=i+(r-i)*a/s;return[n+t*Fr(c),e+t*Dr(c)]});function na(n,e){let t=n.getPoints(e),i=t.filter((r,s)=>r.distanceTo(t[(s+1)%t.length])>1e-5);return wi.area(i)<0&&i.reverse(),i.map((r,s)=>{let o=i[(s||i.length)-1],a=i[(s+1)%i.length],c=r.clone().sub(o).normalize(),l=a.clone().sub(r).normalize(),u=c.y+l.y,f=-c.x-l.x,d=2/(u*u+f*f);return{x:r.x,y:r.y,nx:u*d,ny:f*d}})}function su(n,e,t){let i=new _t,r=n/2,s=e/2;return i.moveTo(t-r,-s).lineTo(r-t,-s).quadraticCurveTo(r,-s,r,t-s).lineTo(r,s-t).quadraticCurveTo(r,s,r-t,s).lineTo(t-r,s).quadraticCurveTo(-r,s,-r,s-t).lineTo(-r,t-s).quadraticCurveTo(-r,-s,t-r,-s),na(i,4)}var Js=(n,e)=>n.map(t=>new be(t.x+t.nx*e,t.y+t.ny*e));function qn(n,e,t){let i=[],r=[],s=[],o=n.length,a=e[0][0];e.forEach(([l,u],f)=>{f&&(a+=Math.hypot(l-e[f-1][0],u-e[f-1][1])),n.forEach((d,h)=>{let g=[d.x+d.nx*l,d.y+d.ny*l,u];if(t?.(g,f),i.push(...g),r.push(d.x+d.nx*a,d.y+d.ny*a),!f)return;let x=f*o+h,m=f*o+(h+1)%o;s.push(x-o,x,m-o,x,m,m-o)})});let c=new $e;return c.setAttribute("position",new Ie(i,3)),c.setAttribute("uv",new Ie(r,2)),c.setIndex(s),c.computeVertexNormals(),c.userData.mapped=!0,c}function Pd(n,e,t,i){let r=n/2,s=e/2,o=[[i-r,-s],[r-i,-s],[r,i-s],[r,s-i],[r-i,s],[i-r,s],[-r,s-i],[-r,i-s]],a=na(new _t(o.map(([f,d])=>new be(f,d))),1),c=ta(Js(a,-i),t/2),l=qn(a,[[-i,t/2],[-i*.25,t/2-i*.25],[0,t/2-i],[0,-t/2]]),u=Rt([c,l]);return u.userData.mapped=!0,u}function ta(n,e=0,t=[]){let i=new _t(n);i.holes=t.map(s=>new Bn(s));let r=new Gi(i,1).translate(0,0,e);return r.userData.mapped=!0,r}var SM=(n,e,t,i=40)=>Array.from({length:i},(r,s)=>new be(n+t*Fr(s/i*$i),e+t*Dr(s/i*$i)));function Km(n,e,t=!0){let i=new _t,r=e,s=o=>o.map(([a,c])=>new be(a*r,c*r));if(n==="A")i.setFromPoints(s([[-.42,-.5],[-.24,-.5],[-.17,-.27],[.17,-.27],[.24,-.5],[.42,-.5],[.11,.5],[-.11,.5]])),i.holes.push(new Bn(s([[-.125,-.12],[0,.3],[.125,-.12]])));else{i.moveTo(-.34*r,-.5*r).lineTo(.06*r,-.5*r).bezierCurveTo(.44*r,-.5*r,.44*r,-.02*r,.15*r,.02*r).bezierCurveTo(.38*r,.08*r,.36*r,.5*r,.04*r,.5*r).lineTo(-.34*r,.5*r).closePath();for(let[o,a]of[[-.35,-.07],[.1,.35]]){let c=new Bn,l=(o+a)/2;c.moveTo(-.16*r,o*r).lineTo(-.16*r,a*r).lineTo(.02*r,a*r).quadraticCurveTo(.17*r,a*r,.17*r,l*r).quadraticCurveTo(.17*r,o*r,.02*r,o*r),i.holes.push(c)}}return new Mn(i,{depth:e*.04,curveSegments:4,bevelEnabled:t,bevelSegments:1,bevelSize:e*.018,bevelThickness:e*.03})}function TM(n,e){let t=document.createElement("canvas");t.width=1200,t.height=Math.round(1200*e/n);let i=t.getContext("2d");if(!i)throw new Error("Terminal displays require Canvas 2D.");let r=new di(t);r.colorSpace=Ut,r.anisotropy=8;let s=new Jt({map:r,toneMapped:!1});s.color.setScalar(.88);let o=new Oe(new vt(n,e),s),a=t.width,c=t.height,l=46,u=i.createLinearGradient(0,0,0,c);u.addColorStop(0,"#0c2a3e"),u.addColorStop(.3,"#05182b"),u.addColorStop(1,"#020d1a");function f(g,x,m,p,_,y,v="left"){let M=Math.min(p,y/(.603*g.length));return i.fillStyle=_,i.font="bold "+M.toFixed(1)+"px Menlo, Consolas, monospace",i.textAlign=v,i.fillText(g,x,m),.603*g.length*M}function d(g,x,m,p,_,y){let v=.603*g.length*p+p*.9;i.beginPath(),i.roundRect(x-v,m,v,p*1.5,p*.22),_?(i.fillStyle=y,i.fill()):(i.strokeStyle=y,i.lineWidth=3,i.stroke()),f(g,x-v/2,m+p*1.1,p,_?"#04121f":y,v,"center")}function h({title:g,tag:x,line:m,note:p,lanes:_,lit:y},v){let M=y?_M:$m;if(i.fillStyle=u,i.fillRect(0,0,a,c),v){f(g,l,c*.45,74,"#f4fbff",300),d(x,l+292,c*.58,45,!1,M),i.fillStyle="#4c7486",i.fillRect(376,c*.16,3,c*.68),f(m,416,c*(p?.47:.61),86,M,a-416-l),p&&f(p,416,c*.82,56,"#f4fbff",a-416-l),r.needsUpdate=!0;return}if(f(g,l,108,92,"#f4fbff",520),d(x,a-l,44,46,!!_,M),i.fillStyle="#4c7486",i.fillRect(l,146,a-2*l,3),_)_.forEach(({label:E,value:R},A)=>{let S=l+A*(a/2-16);f(E,S,215,54,$m,500),f(R,S,324,104,"#ffffff",500)}),i.fillStyle="#35586a",i.fillRect(a/2-6,176,3,160),f(p,a/2-4,c-26,44,M,700,"center");else{f(m,l,262,92,M,a-2*l);for(let E=0;E<37;E++)i.fillStyle=E%6?"#2f5361":M,i.fillRect(l+30*E,346,15,9)}r.needsUpdate=!0}return{mesh:o,paint:h}}function Qm(n){let e=Pt(14917697,.25,1,3),t=Pt(16303212,.17,1,3),i=Pt(9589290,.34,1,3),r=Pt(3490127,.4,.85,3),s=Pt(8688804,.3,.8,3),o=Pt(396050,.42),a=Pt(658706,.72),c=Pt(926020,.3),l=Pt(532056,.11,0,1),u=Pt(15521456,.2,0,2),f=Pt(2364426,.5,.55,3),d=Pt(16762465,.24,.72,3),h=Pt(15326402,.7),g=Pt(16755526,.5,0,4,1.5),x=Pt(10351871,.5,0,4,1.7),m=Pt(16777215,.5,0,5),p={},_=-.54;function y(S,b,w){let T=S==="main",C=Ld(),{shift:I,spill:L,halo:F,lamp:z}=C.ware,D=new dt;D.name="Console \u2022 "+S,D.position.set(b,0,w);let V=[],N=new ze,H=new ze().makeRotationX(_).setPosition(0,1.016,T?0:.058),$=new ze;function j(ae,re,ne,de=0,ve=0,Re=0,Ae=0,Ne=null){Dd(re,ne,Ae,Ne),V.push(re.applyMatrix4($.makeTranslation(de,ve,Re).premultiply(ae)))}let se=(ae,re,ne,de,ve,Re,Ae,Ne,ee=0)=>j(ae,ee?new cr(Re,Ae,Ne,1,ee):new at(Re,Ae,Ne),re,ne,de,ve),ce=(ae,re,ne,de,ve,Re,Ae,Ne,ee)=>j(ae,Pd(Re,Ae,Ne,ee),re,ne,de,ve),J=(ae,re,ne,de,ve,Re,Ae,Ne)=>j(ae,Ii(ne,Ae,Ne),re,de,ve,Re);function Z(ae,re,ne,de,ve){J(ae,e,[[ve,0],[ve,ve*.25],[ve*.72,ve*.55],[0,ve*.62]],re,ne,de,14),ce(ae,o,re,ne,de+ve*.56,ve*1.25,ve*.2,ve*.2,ve*.05)}function ge(){se(N,o,0,.029,0,1.66,.058,.546,.02),se(N,e,0,.07,0,1.612,.03,.52,.013),se(N,g,0,.09,0,1.56,.009,.5),se(N,r,0,.128,0,1.58,.066,.505,.022),se(N,c,0,.44,-.042,1.344,.607,.372,.04),se(N,o,0,.421,.144,.997,.398,.034,.012);for(let ae=0;ae<7;ae++)ce(N,r,0,.256+ae*.054,.164,.96,.022,.026,.008);for(let ae of[-1,1]){let re=ae*.624,ne=su(.235,.444,.09),de=new ze().makeRotationX(-Math.PI/2).setPosition(re,.165,-.01);j(de,qn(ne,[[0,.5],[0,0]]),l);for(let ve of[.03,.485])j(de,qn(ne,vc(0,ve,.015,Math.PI/2,-Math.PI/2,5)),e);ce(N,o,re,.42,.211,.07,.4,.014,.006),ce(N,g,re,.42,.218,.018,.32,.006,.002);for(let ve of[.248,.592])ce(N,e,re,ve,.217,.052,.018,.014,.006)}se(N,o,0,.668,-.008,1.69,.05,.452,.018),se(N,e,0,.7,-.008,1.75,.034,.482,.015),se(N,r,0,.737,-.023,1.758,.05,.478,.02)}function Te(ae,re){let ne=Dr(_),de=Fr(_),ve=T?.265:.323,Re=Me=>{let Ce=-ve-Me[1]*ne;Me[2]=de*Ce,Me[1]+=ne*Ce};j(H,ta(Js(ae,-.058),.02,re),l),j(H,qn(ae,[[-.058,.02],[-.052,.0192],[-.048,.016],[-.046,.004]]),l),j(H,qn(ae,[[-.046,.006],[-.034,.006]]),o),j(H,qn(ae,vc(-.04,.008,.006,Math.PI,0,4)),t),j(H,qn(ae,vc(-.008,.004,.027,Math.PI,-Math.PI/2,T?10:8)),e),j(H,qn(ae,[[-.01,-.021],[-.01,-.05],[-.01,-.3]],(Me,Ce)=>{Ce===2&&Re(Me)}),l);let Ae=ta(Js(ae,-.01).reverse()),{position:Ne}=Ae.attributes,ee=[0,0,0];for(let Me=0;Me<Ne.count;Me++)ee[0]=Ne.getX(Me),ee[1]=Ne.getY(Me),Re(ee),Ne.setXYZ(Me,...ee);Ae.index.array.reverse(),Ae.computeVertexNormals(),j(H,Ae,r)}function we(ae,re,ne){let de=su(ae+.034,re+.034,.02);j(H,qn(de,[[-.017,.0065],[-.0155,.0125],[-.012,.0145],[-.0075,.0125]]),a,0,ne),j(H,qn(de,[[-.0075,.0125],[-.004,.027],[.001,.0315],[.009,.0315],[.0145,.027],[.017,.018]]),e,0,ne),j(H,ta(Js(de,0),.005),o,0,ne);let ve=TM(ae,re);return ve.mesh.applyMatrix4($.makeTranslation(0,ne,.0075).premultiply(H)),D.add(ve.mesh),{...ve,hole:Js(de,.008).map(Re=>Re.setY(Re.y+ne))}}function De(ae,re,ne,de,ve){let Re=Ue=>Ue.map(([qe,Ke])=>[qe*ve,Ke*ve]),Ae=(Ue,qe,Ke=T?44:28)=>J(ae,Ue,Re(qe),re,ne,de,Ke);Ae(o,[[.163,.012],[.162,.019],[.156,.021],[.151,.018]]),Ae(e,[[.153,.012],[.152,.024],[.148,.032],[.142,.036],[.136,.036],[.131,.032],[.1285,.024],[.128,.006]]),Ae(o,[[.128,.006],[.127,-.026],[.09,-.026]]),Ae(m,[[.1235,-.012],[.122,.002],[.117,.007],[.1105,.007],[.1065,.002],[.105,-.012]]);let Ne=new Wn,ee=3;Ne.getPoint=(Ue,qe=new k)=>qe.set(.1015*ve*Fr(Ue*ee*$i),.1015*ve*Dr(Ue*ee*$i),ve*(-.008+.034*Ue)),j(ae,new Wi(Ne,T?54:36,.0021*ve,4),t,re,ne,de,2,Ue=>tt.clamp((Ue/ve+.008)/.034,0,1));let Me=(Ue,qe,Ke=T?44:28)=>j(ae,Ii(Re(qe),Ke),Ue,re,ne,de,1);Me(o,[[.092,-.016],[.092,.026],[.0985,.029]]),Me(e,[[.0985,.029],[.0985,.038],[.0965,.0435],[.092,.0455],[.0885,.0445],[.0865,.0395]]),Me(f,[[.0865,.0395],[.05,.0368],[0,.0365]]);let Ce=[],Be=Ue=>{let qe=Ue*$i/16,Ke=Ue%2?.029:Ue%4?.058:.081;return[Ke*ve*Dr(qe),Ke*ve*Fr(qe),.0385*ve]};for(let Ue=0;Ue<16;Ue++)Ce.push(0,0,.0615*ve,...Be(Ue+1),...Be(Ue));let Se=new $e;Se.setAttribute("position",new Ie(Ce,3)),Se.computeVertexNormals(),j(ae,Se,d,re,ne,de,1),Me(e,[[.0115,.054],[.0112,.0598],[.0095,.061],[0,.061]],20);let Ee=new k(0,0,1).transformDirection(ae),Pe=new k(re,ne,de+.061*ve).applyMatrix4(ae).add(D.position);return p[S]={point:Pe,normal:Ee,travel:.0135*ve},L.value.set(Pe.x-b,Pe.y,Pe.z-w,0),F.value=.125*ve,SM(re,ne,.1535*ve,48)}function Xe(){let ae=new ze().makeRotationY(Math.PI/2).setPosition(0,.243,.108).premultiply(H);j(ae,Ii([[.049,-.262],[.049,.262]],32),u);for(let re of[-1,1]){let ne=new ze().makeRotationY(re*Math.PI/2).setPosition(re*.3,.243,.108).premultiply(H);j(ne,Ii([[.05,-.05],[.058,-.049],[.0635,-.044],[.065,-.036],[.063,-.03],[.058,-.027],[.058,-.023],[.066,-.02],[.069,-.012],[.069,.002],[.066,.01],[.06,.013],[.06,.018],[.0665,.021],[.0675,.03],[.063,.044],[.052,.056],[.034,.064],[0,.066]],28),e),ce(H,e,re*.3,.238,.052,.082,.118,.088,.02),ce(H,o,re*.3,.23,.021,.108,.15,.018,.008),Z(H,re*.3,.196,.096,.0125);for(let[de,ve]of[[.734,-.161],[.688,-.29],[.548,.087]])Z(H,de*re,ve,.02,.019)}}function B(){let ae=new ze().makeRotationX(-Math.PI/2).setPosition(.69,0,-.1);J(ae,r,[[.112,.74],[.1,.9],[.076,1.05],[.07,1.2]],0,0,0,32),J(ae,e,[[.07,1.19],[.08,1.2],[.082,1.212],[.076,1.222]],0,0,0,32),J(ae,i,[[.074,1.22],[.084,1.25],[.112,1.285],[.146,1.312],[.15,1.322]],0,0,0,32),J(ae,g,[[.148,1.322],[.148,1.334]],0,0,0,32),J(ae,e,[[.152,1.332],[.166,1.34],[.169,1.35],[.166,1.36],[.158,1.366]],0,0,0,32),J(ae,r,[[.158,1.364],[.16,1.38],[0,1.38]],0,0,0,32)}let q=new k(0,.45,-.05),G=[];function K(ae,re){let ne=ae*.236,de=1.402,ve=-.13,Re=(Pe,Ue,qe)=>J(N,Pe,Ue,ne,de,ve,40,qe);Re(i,[[0,-.06],[.17,-.06],[.177,-.054],[.178,-.046]]),Re(l,[[.174,-.048],[.174,.02]],7),Re(e,[[.173,.016],[.182,.019],[.187,.027],[.187,.036],[.181,.044],[.171,.047],[.162,.043],[.158,.034]]),Re(l,[[.16,.034],[.143,.037],[.126,.034]],14),Re(e,[[.128,.033],[.125,.039],[.12,.039],[.1165,.033],[.116,.008]]),Re(o,[[.116,.01],[.116,-.032],[.1,-.034],[.098,-.03],[.08,-.03],[.078,-.034],[0,-.034]]);for(let Pe=0;Pe<8;Pe++){let Ue=(Pe+.5)*$i/8;J(N,t,[[.0065,0],[.006,.004],[0,.006]],ne+.143*Fr(Ue),de+.143*Dr(Ue),ve+.036,8)}let Ae=.036,Ne=-.06;J(N,i,[[.057,-.03],[.057,-.02],[.054,-.018],[.05,-.02],[.05,-.03]],ne,de+Ae,ve,32);let ee=new _t(Array.from({length:16},(Pe,Ue)=>{let qe=Ue%2?.021:.045;return new be(qe*Dr(Ue*$i/16),qe*Fr(Ue*$i/16))}));j(N,new Gi(ee),x,ne,de+Ae,ve-.027);let Me=new _t,Ce=Math.asin(.086/.116);Me.absarc(0,0,.116,Math.PI+Ce,$i-Ce),Me.closePath(),j(N,new Mn(Me,{depth:.012,bevelEnabled:!1,curveSegments:14}),e,ne,de,ve-.002);function Be(Pe,Ue){let qe=new _t,Ke=Math.PI/2-Pe*Math.PI/2,It=.82;qe.absarc(0,0,.074,Ke-It,Ke+It),qe.absarc(0,0,.0515,Ke+It,Ke-It,!0);let kt=new Mn(qe,{depth:.01,curveSegments:10,bevelSize:.0015,bevelThickness:.0025,bevelSegments:1});j(N,kt,s,ne,de+Ae,ve-.02,Ue)}Be(-1,re),Be(1,re+1);let Se=Pe=>(Ue,qe,Ke=0,It=0,kt=0)=>j(N,Ue,qe,q.x+Ke,q.y+It,q.z+kt,Pe),Ee=Se(re+2);Ee(Ii([[.051,0],[.051,.008],[.048,.011],[0,.011]],32),r);for(let Pe of[-.024,0,.024])Ee(Pd(2*Math.sqrt(.045**2-Pe*Pe),.013,.008,.003),e,0,Pe,.013);["A","B"].forEach((Pe,Ue)=>{let qe=Se(re+3+Ue),Ke=Array.from({length:42},(It,kt)=>{let Ni=kt*$i/42,vi=kt%3?.0465:.0445;return{x:vi*Fr(Ni),y:vi*Dr(Ni),nx:Fr(Ni),ny:Dr(Ni)}});qe(qn(Ke,[[-.002,.013],[0,.011],[0,0]]),e),qe(Ii([[.0448,.0128],[.042,.0145],[.038,.0145],[.0365,.0125],[.036,.009]],36),t),qe(Ii([[.036,.009],[0,.009]],36),Pt(4860439,.5,.8,3)),qe(Km(Pe,.043),t,0,0,.0105)}),G.push({held:new k(ne,de+Ae,ve-.016).sub(q),spent:new k(ne,de+Ne,ve-.019).sub(q),barred:new k(ne,de+Ae,ve-.024).sub(q),first:re})}function X(ae,re){let ne=ae*.269,de=.364,ve=new _t;ve.moveTo(.03,1.175).lineTo(.03,1.36).quadraticCurveTo(.03,1.43,.1,1.43).bezierCurveTo(.18,1.43,.235,1.385,.235,1.3).lineTo(.235,1.175).closePath();let Re=na(ve,8),Ae=new ze().makeRotationY(Math.PI/2).setPosition(ne,0,0);j(Ae,qn(Re,[[0,de/2],[0,-de/2]]),l);for(let Se of[-1,1]){let Ee=new ze().makeRotationY(Se*Math.PI/2).setPosition(ne+Se*de/2,0,0),Pe=Se>0?Re:na(new _t(Re.map(Ue=>new be(-Ue.x,Ue.y))),1);j(Ee,ta(Js(Pe,-.012),.004),l),j(Ee,qn(Pe,vc(-.004,0,.011,Math.PI,0,6)),e)}let Ne=su(.336,.148,.02),ee=new ze().makeTranslation(ne,1.292,-.03);j(ee,qn(Ne,[[-.012,.001],[-.008,.009],[0,.012],[.007,.008],[.01,-.002]]),e),j(ee,ta(Js(Ne,-.008),.002),o);let Me=new ze().makeRotationX(-.72).setPosition(ne,1.247,.012);se(Me,r,0,0,-.006,.33,.17,.012,.004);for(let Se of[-1,1])se(Me,e,Se*.167,-.004,.005,.012,.172,.034,.005);ce(Me,e,0,-.086,.008,.346,.018,.036,.008);for(let Se of[-1,1])ce(Me,i,Se*.11,.005,.0015,.012,.13,.005,.002);let Ce=(Se,Ee,Pe,Ue)=>{Ee.applyMatrix4(Ue??new ze),j(N,Ee,Pe,q.x,q.y,q.z,Se)},Be=new ze().makeRotationX(-.72);for(let Se=0;Se<6;Se++)Ce(re,Pd(.318,.02,.008,.003),Se%5?r:e,new ze().makeRotationX(.3).setPosition(0,.056-Se*.0225,0));["A","B"].forEach((Se,Ee)=>{let Pe=new vt(.25,.2,1,10),{position:Ue}=Pe.attributes;for(let It=0;It<Ue.count;It++){let kt=Ue.getY(It)/.1;Ue.setZ(It,.006+.012*Math.max(0,kt)**2)}Pe.computeVertexNormals();let qe=Pe.clone();qe.index.array.reverse(),qe.computeVertexNormals(),Ce(re+1+Ee,Pe,h,Be),Ce(re+1+Ee,qe,h,Be);let Ke=(It,kt,Ni,vi=c)=>Ce(re+1+Ee,It.translate(kt,Ni,.007),vi,Be);Ke(Km(Se,.1,!1),-.058,-.018);for(let[It,kt,Ni]of[[.052,.012,.092],[.052,-.012,.092],[.036,-.036,.06]])Ke(new at(Ni,.008,.002),It,kt);Ke(Ii([[.017,0],[.017,.003],[0,.004]],16),.082,-.052,e)}),G.push({door:new k(ne,1.292,-.022).sub(q),paper:new k(ne,1.258,.016).sub(q),first:re})}function te(){for(let ae of[-1,1]){let re=ae*.668;if(j(H,qn(su(.236,.3,.02),vc(0,.02,.007,Math.PI,0,5)),e,re,-.045),S==="gate"){for(let ne of[-1,1]){let de=re+ne*.052;ce(H,o,de,.002,.024,.07,.16,.02,.009),J(H,i,[[.024,.03],[.023,.044],[.017,.05],[0,.05]],de,-.012,0,20),ce(H,t,de,.016,.064,.017,.082,.02,.007)}for(let ne=0;ne<5;ne++)J(H,ne===2?e:r,[[.0135,.018],[.013,.028],[0,.03]],re+(ne-2)*.041,-.138,0,12)}else for(let ne=0;ne<3;ne++)for(let de of[-1,1]){let ve=re+de*.053,Re=.048-ne*.092;ce(H,u,ve,Re,.024,.094,.08,.022,.006),ce(H,e,ve,Re-.014,.042,.036,.012,.018,.005),ce(H,o,ve,Re+.018,.0355,.05,.015,.002,.001)}for(let ne of[-.222,.148])Z(H,ae*.772,ne,.02,.012)}}ge();let ie=new _t,oe;if(T){ie.moveTo(-.77,-.4).lineTo(.77,-.4).quadraticCurveTo(.873,-.4,.873,-.4+.109).lineTo(.873,-.178).bezierCurveTo(.873,-.015,.728,-.033,.637,.14).bezierCurveTo(.532,.34,.464,.397,.256,.397).lineTo(-.256,.397).bezierCurveTo(-.464,.397,-.532,.34,-.637,.14).bezierCurveTo(-.728,-.033,-.873,-.015,-.873,-.178).lineTo(-.873,-.4+.109).quadraticCurveTo(-.873,-.4,-.77,-.4),oe=we(1.16,.178,-.222);let re=De(H,0,.054,0,.85);Te(na(ie,10),[oe.hole,re]),Xe(),B()}else{ie.moveTo(-.77,-.298).lineTo(.77,-.298).quadraticCurveTo(.873,-.298,.873,-.298+.109).lineTo(.873,.215-.12).quadraticCurveTo(.873,.215,.75,.215).lineTo(-.75,.215).quadraticCurveTo(-.873,.215,-.873,.215-.12).lineTo(-.873,-.298+.109).quadraticCurveTo(-.873,-.298,-.77,-.298),oe=we(.94,.332,-.045),Te(na(ie,7),[oe.hole]),te();let ne=new ze().makeRotationX(_).setPosition(0,1.282,-.082);se(ne,r,0,-.012,-.05,.16,.175,.1,.02),De(ne,0,0,.006,.46);for(let de of[-1,1])S==="gate"?(K(de,de<0?3:8),se(N,r,de*.236,1.2,-.15,.2,.1,.1,.02)):X(de,de<0?3:6)}let pe=new Oe(Rt(V),C);for(let ae of V)ae.dispose();D.add(pe),n.add(D);let{normal:_e,travel:U}=p[S],P=new k(3.4,.92,-.3),W=new k,Q=1/0,ue=!1;function Y(){let ae=ue?0:Cd(Q),re=ue?+(Q<lr):Id(Q);I.value[1].copy(_e).multiplyScalar(-U*ae),I.value[2].copy(I.value[1]),z.value.copy(W).lerp(P,re),L.value.w=.12+.5*re}function me(ae,re){re?I.value[ae].copy(re):I.value[ae].set(0,0,0)}function fe(ae,re,ne){let ve=bM(S,ae,re,S===ne);oe.paint(ve,T),ve.lit?W.set(1.5,.3,-.13):W.set(.05,.22,.27),Y(),G.forEach((Re,Ae)=>{let Ne=ve.lanes&&re[Ae],{first:ee}=Re;if(S==="gate"){let Me=jm(Ne,ae.row),Ce=Me==="free"?.02:0;I.value[ee].set(-Ce,0,0),I.value[ee+1].set(Ce,0,0),me(ee+2,Me==="spent"&&Re.barred);for(let[Be,Se]of["A","B"].entries())me(ee+3+Be,Ne?.slot===Se&&Re[Me])}else{me(ee,(!Ne||Ne.receipt==="Pending")&&Re.door);for(let[Me,Ce]of["A","B"].entries())me(ee+1+Me,Ne?.receipt===Ce&&Re.paper)}})}return{update:fe,press(ae,re){return Q<lr?!1:(ue=re,Q=ae||re?0:os,Y(),!0)},tick(ae){Q!==1/0&&(Q+=ae,Q>=lr&&(Q=1/0),Y())}}}let v={main:y("main",0,-.28),gate:y("gate",-4,-5.28),archive:y("archive",4,-5.28)},M=Object.values(v);function E(S,b,w){for(let T of M)T.update(S,b,w)}function R(S,b=!1,w=!1){return Object.hasOwn(v,S)&&v[S].press(b,w)}function A(S){for(let b of M)b.tick(S)}return E({scene:"deck"},[],"main"),{update:E,press:R,tick:A,anchors:p}}var Fd=Math.PI*2,{sin:as,cos:_c}=Math,ou=166,{smoothstep:au,lerp:bc}=tt,e1=(n,e,t)=>new k(n,e,t);function Mc(n,e,t,i=!1,r=1){let s=[],o=[],a=[];for(let l=0;l<=e;l++)for(let u=0;u<=n;u++){let f=t(u/n,l/e);if(s.push(f.x,f.y,f.z),o.push((f.z-.3*f.x)*r/1e3,(f.y+.3*f.x)*r/1e3),!u||!l)continue;let d=s.length/3-1,h=d-n-2,g=i?d-1:h+1,x=i?h+1:d-1;a.push(h,g,d,h,d,x)}let c=new $e;return c.setAttribute("position",new Ie(s,3)),c.setAttribute("uv",new Ie(o,2)),c.setIndex(a),c.computeVertexNormals(),c.userData.mapped=!0,c}function t1(n){let e=Ld(),{gaze:t,lamp:i}=e.ware,r=Pt(15246920,.22,1,3),s=Pt(16303212,.16,1,3),o=Pt(9589290,.34,1,3),a=Pt(264206,.4),c=Pt(532570,.1,0,1),l=Pt(15785144,.16,0,2),u=Pt(16777215,.5,0,5),f=Pt(16777215,.1,0,6),d=[],h=(b,w)=>(d.push(Dd(w,b)),w);function g(b,w){h(b,Ii(w,48).rotateX(-Math.PI/2))}function x(b,w,T=40){h(b,Ii(w,T).translate(0,ou,0))}function m(b,w,T,C=r){let I=Array.from({length:T+1},(L,F)=>b(F/T));h(C,new Wi(new ei(I),T,w,5))}g(a,[[156,0],[156,6],[148,10]]),g(r,[[153,4],[157,8],[157,15],[152,20],[143,22]]),g(o,[[144,20],[139,31],[128,36]]),g(r,[[131,34],[129,40],[122,43],[115,41],[113,35]]),g(a,[[114,37],[112,32],[84,32]]),g(u,[[109,32],[108,37],[104,39],[94,39],[90,37],[89,32]]),g(r,[[86,31],[85,44],[80,50],[70,54],[60,52],[40,46]]);let p=b=>172-84*b**1.4;function _(b){return b<.34?120*Math.sqrt(1-((.34-b)*2.62)**2):120*Math.max(0,1-((b-.34)/.66)**1.9)**.84}function y(b,w,T=0){let C=_(b)+T*Math.min(1,(1-b)*6);return e1(C*as(w),p(b)+C*1.03*_c(w),112-345*b)}let v=b=>bc(1.18,.3,au(b,-.05,.9))+.16*as(Math.PI*Math.min(1,b*1.7));h(c,Mc(22,20,(b,w)=>y(w,(2*b-1)*v(w),2.2),!0,2.1));let M=b=>b<.5?_(b):bc(_(.5),16,au(b,.42,1.3));function E(b,w,T,C,I,L,F){let z=V=>{let N=bc(w,T,V);return{s:N,r:M(N),a:bc(C,I,V),w:L*as(Math.PI*(.04+.96*V)**.62)**.8}},D=(V,N,H=0)=>{let{s:$,r:j,a:se,w:ce}=z(V),J=se+N*ce/Math.max(j,34),Z=j+F*(1-.6*V)+H;return e1(b*Z*as(J),p($)+Z*1.03*_c(J),112-345*$)};h(l,Mc(9,18,(V,N)=>D(N,2*V-1,8*Math.sqrt(Math.max(0,1-(2*V-1)**2))*(1-.5*N)),b>0)),h(l,Mc(2,10,(V,N)=>D(N,2*V-1,-2.5),b<0));for(let V of[-1,1])m(N=>D(N,V),1.9,18);m(V=>D(.05+.85*V,.1-.25*V,7.6*(1-.5*V)),.75,10,o)}for(let b of[-1,1]){let w=b>0;h(l,Mc(22,20,(C,I)=>y(I,b*bc(v(I),Math.PI,C)),w)),m(C=>y(C*.96,b*v(C*.96),2),2.4,28),E(b,.4,1.3,1.7,2.02,27,5),E(b,.33,1.13,1.5,1.66,33,13),E(b,.27,.92,1.24,1.3,38,21);let T=(C,I)=>y(.24+.058*_c(Fd*C)*I,b*(2.24+.13*as(Fd*C)*I),1.6);h(a,Mc(14,1,T,w)),m(C=>T(C,1),2,14);for(let C=-2;C<=2;C++){let I=Math.sqrt(1-(C/2.9)**2);m(L=>y(.24+.058*C/2.9,b*(2.24+.13*I*(2*L-1)),2),1.2,4)}}x(o,[[68,88],[69,108],[66,114]]),x(r,[[68,106],[71,111],[71,118],[67,124],[61,126],[56,123],[54,117],[53,109]]),x(a,[[54,114],[52,110],[49,110]]),x(s,[[50.5,108],[50,111.5],[47.5,111.5],[46.5,108]]);for(let b=0;b<12;b++){let w=b%3===0,T=new at(w?2.6:1.6,w?7:4,2).translate(0,63.5,124.6);h(a,T.rotateZ(b*Fd/12).translate(0,ou,0))}let R=Ii([[47.5,108.5],[38,111],[25,113],[12,114],[0,114.3]],40).translate(0,ou,0);for(let b=0;b<R.attributes.uv.count;b++){let{position:w,uv:T}=R.attributes;T.setXY(b,w.getX(b)/47.5,(w.getY(b)-ou)/47.5)}h(f,R);let A=new Oe(Rt(d),e);for(let b of d)b.dispose();A.name="Guide \u2022 charging perch",A.position.set(.69,1.38,-.38),A.rotation.y=-1.24,A.scale.setScalar(.001),A.castShadow=A.receiveShadow=!0,n.add(A);function S(b,w){let T=w?.alert??0,C=w?.dawn??.5;t.value.set(.16+.07*as(b*.71)*as(b*.36),.03+.035*as(b*.91)-.05*T,.3+.07*au(C,.5,1)-.13*T+.008*_c(b*1.64),1+.25*au(C,.5,1));let I=.82+.1*_c(b*.8);i.value.set(1.3*I,.3*I,-.12*I)}return S(0),{update:S}}var cu=(n,e,t,i)=>[n,e,t,i].map(r=>Math.round(r*1e4)+0).join();function Pi(n,e,t=0,i=0,r=0){return Array.from({length:n},(s,o)=>{let a=r+o*2*Math.PI/n;return[t+e*Math.cos(a),i+e*Math.sin(a)]})}function i1(n,e,t){let i=e/2/Math.cos(Math.PI/8),r=i*Math.sin(Math.PI/8)*Math.SQRT2,s=-n*e/2,o=[];for(let a=0;a<=n;a++){for(let c of[-.5,.5])o.push({points:Pi(4,r,s+a*e,c*e)});a<n&&o.push({points:Pi(8,i,s+(a+.5)*e,0,Math.PI/8),reach:2})}return n1(n1(Ec(o,t),-e/2,e/2),s,-s,0)}function Ec(n,e){let t=[];for(let{points:a,reach:c=1}of n){let l=a.length,u=a.map(([f,d],h)=>{let[g,x]=a[(h+1)%l],m=Math.hypot(g-f,x-d),p=(g-f)/m,_=(x-d)/m,y=Math.cos(e),v=Math.sin(e);return{x:(f+g)/2,y:(d+x)/2,ahead:[p*y-_*v,_*y+p*v],behind:[-p*y-_*v,-_*y+p*v]}});u.forEach((f,d)=>{let h=u[(d+c)%l],[g,x]=f.ahead,[m,p]=h.behind,_=((h.x-f.x)*p-(h.y-f.y)*m)/(g*p-x*m);t.push({points:[[f.x,f.y],[f.x+_*g,f.y+_*x],[h.x,h.y]],from:cu(f.x,f.y,g,x),to:cu(h.x,h.y,-m,-p),start:cu(f.x,f.y,-g,-x),end:cu(h.x,h.y,m,p)})})}let i=new Map;for(let a of t)i.set(a.from,[a,!1]),i.set(a.end,[a,!0]);let r=new Set;function s(a){let c=[],l;for(;;){let u=i.get(a);if(!u||r.has(u[0]))return{bends:c,last:l,closed:!!u};let[f,d]=u;r.add(f),c.push(f.points[1]),l=f.points[d?0:2],a=d?f.start:f.to}}let o=[];for(let a of t){if(r.has(a))continue;r.add(a);let c=s(a.to);if(c.closed&&c.bends.length){o.push({points:[a.points[1],...c.bends],closed:!0});continue}let l=s(a.start);o.push({closed:!1,points:[l.last??a.points[0],...l.bends.reverse(),a.points[1],...c.bends,c.last??a.points[2]]})}return o}function n1(n,e,t,i=1){let r=[];for(let{points:s,closed:o}of n){let a=f=>f[i]>e-1e-6&&f[i]<t+1e-6;if(o&&s.every(a)){r.push({points:s,closed:o});continue}let c=o?[...s,s[0]]:s;if(o){let f=s.findIndex(d=>!a(d));c=[...s.slice(f),...s.slice(0,f+1)]}let l=[],u=()=>{l.length>1&&r.push({points:l,closed:!1}),l=[]};for(let f=0;f<c.length;f++){let d=c[f],h=c[f+1];if(a(d)&&l.push(d),!h)break;let g=[e,t].map(x=>(x-d[i])/(h[i]-d[i])).filter(x=>x>1e-6&&x<1-1e-6).sort((x,m)=>x-m);for(let x of g)l.push([d[0]+x*(h[0]-d[0]),d[1]+x*(h[1]-d[1])]),l.length>1&&u();!g.length&&!a(h)&&u()}u()}return r}function wc(n){let e=n.map(r=>({...r,crossings:[]})),t=[];e.forEach((r,s)=>{let o=r.points.length-(r.closed?0:1);for(let a=0;a<o;a++)t.push([s,a,r.points[a],r.points[(a+1)%r.points.length]])});for(let r=0;r<t.length;r++){let[s,o,a,c]=t[r],l=c[0]-a[0],u=c[1]-a[1];for(let f=r+1;f<t.length;f++){let[d,h,g,x]=t[f],m=x[0]-g[0],p=x[1]-g[1],_=l*p-u*m;if(Math.abs(_)<1e-9)continue;let y=g[0]-a[0],v=g[1]-a[1],M=(y*p-v*m)/_,E=(y*u-v*l)/_;if(M<1e-5||M>1-1e-5||E<1e-5||E>1-1e-5)continue;let R={at:o+M,strand:s},A={at:h+E,strand:d,other:R};R.other=A,e[s].crossings.push(R),e[d].crossings.push(A)}}for(let r of e)r.crossings.sort((s,o)=>s.at-o.at);let i=[];for(let r of e)if(!(!r.crossings.length||r.crossings[0].over!==void 0)){r.crossings[0].over=!0,i.push(r);for(let s of i){let o=s.crossings.findIndex(l=>l.over!==void 0);s.crossings.forEach((l,u)=>{if(l.over!==void 0)return;l.over=s.crossings[o].over===((u-o)%2===0),l.other.over===void 0&&(l.other.over=!l.over);let f=e[l.other.strand];i.includes(f)||i.push(f)});let a=s.crossings[o];a.other.over===void 0&&(a.other.over=!a.over);let c=e[a.other.strand];i.includes(c)||i.push(c)}i.length=0}return e}function AM(){let e=new Uint8Array(262144),t=317;function i(){return t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296-.5}for(let s=0;s<256;s++){let o=i()*36,a=s*Math.PI*2/256;for(let c=0;c<256;c++){let l=c*Math.PI*2/256,u=o+45*i(),f=Math.sin(3*l+Math.cos(5*a))*Math.sin(7*a+2*Math.sin(l)),d=4*(s*256+c);e[d]=128+u,e[d+1]=190+u+23*f,e[d+3]=255}}let r=new Zt(e,256,256);return r.wrapS=r.wrapT=Ot,r.magFilter=St,r.minFilter=At,r.generateMipmaps=!0,r.anisotropy=4,r.needsUpdate=!0,r}var hu=`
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
`;function uu(n,e=""){return n.replace("#include <lights_fragment_begin>",ct.lights_fragment_begin.replace("#if ( NUM_DIR_LIGHTS > 0 )",`vec3 lampGlare = reflectedLight.directSpecular, lampWash = reflectedLight.directDiffuse;
#if ( NUM_DIR_LIGHTS > 0 )`).replace("getDirectionalLightInfo( directionalLight, directLight );",`
      getDirectionalLightInfo( directionalLight, directLight );
      if ( dot( geometryNormal, directLight.direction ) > 0. )
        directLight.color *= windowSun( vPlace, inverseTransformDirection( directLight.direction, viewMatrix ) );`).replace("#if ( NUM_RECT_AREA_LIGHTS > 0 )",e+`
#if ( NUM_RECT_AREA_LIGHTS > 0 )`))}function RM(n){let e=AM(),t=new st({vertexColors:!0,metalness:1,roughness:1,roughnessMap:e,bumpMap:e,bumpScale:.3});return t.onBeforeCompile=i=>{Object.assign(i.uniforms,n),i.vertexShader=i.vertexShader.replace("void main() {",`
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
        reflectedLight.directDiffuse = lampWash + (reflectedLight.directDiffuse - lampWash) * daylight;`).replace("windowSun( vPlace","hallSun( vPlace")},t}function Nd({half:n,spring:e,radius:t,turn:i,apex:r},s=12,o=12,a=3){let c=n-t,l=Math.cos(i),u=Math.sin(i),f=c+t*l,d=e+t*u,h=-f,g=r-d,x=-(h*h+g*g)/(2*(h*l+g*u)),m=f-x*l,p=d-x*u,_=Math.atan2(r-p,-m),y=[];for(let v=0;v<=s;v++){let M=_+(i-_)*v/s;y.push({x:m+x*Math.cos(M),y:p+x*Math.sin(M),nx:Math.cos(M),ny:Math.sin(M)})}y[0].x=0;for(let v=1;v<=o;v++){let M=i*(1-v/o);y.push({x:c+t*Math.cos(M),y:e+t*Math.sin(M),nx:Math.cos(M),ny:Math.sin(M)})}for(let v=1;v<=a;v++)y.push({x:n,y:e*(1-v/a),nx:1,ny:0});return y}var Ud=(n,e)=>Nd({half:n,spring:e-.86*n,radius:.62*n,turn:1.01,apex:e},4,5,1);function lu(){let n=[],e=[],t=[],i=[],r=[],s=[];function o(m,p,_,y,v,M,E,R=1,A=1){n.push(p,_,y),e.push(v,M,E);let S=Math.abs(v),b=Math.abs(M),w=Math.abs(E);return S>=b&&S>=w?t.push(y,_):b>=w?t.push(p,y):t.push(p,_),i.push(m.r,m.g,m.b,R),r.push(m.metal,m.rough,m.service*A,m.siren),n.length/3-1}function a(m,p,_,y,v,M,E=1,R=1){let A=y[0]-p[0],S=y[1]-p[1],b=y[2]-p[2],w=v[0]-_[0],T=v[1]-_[1],C=v[2]-_[2],I=S*C-b*T,L=b*w-A*C,F=A*T-S*w,z=Math.hypot(I,L,F);if(z<1e-9)return;let D=I*M[0]+L*M[1]+F*M[2]<0,V=(D?-1:1)/z;I*=V,L*=V,F*=V;let N=($,j)=>typeof $=="number"?$:$[j],H=o(m,...p,I,L,F,N(E,0),N(R,0));o(m,..._,I,L,F,N(E,1),N(R,1)),o(m,...y,I,L,F,N(E,2),N(R,2)),o(m,...v,I,L,F,N(E,3),N(R,3)),D?s.push(H,H+2,H+1,H,H+3,H+2):s.push(H,H+1,H+2,H,H+2,H+3)}function c(m,p,_,y=1,v=y,M=1,E=1){let R=n.length/3,A=null;p.forEach((S,b)=>{let w=_[b];if(o(m,...S,y,M),o(m,...w,v,E),!b)return;let T=p[b-1],C=_[b-1];if(A===null){let L=w[0]-T[0],F=w[1]-T[1],z=w[2]-T[2],D=C[0]-S[0],V=C[1]-S[1],N=C[2]-S[2],H=(F*N-z*V)*S[3]+(z*D-L*N)*S[4]+(L*V-F*D)*S[5];Math.abs(H)>1e-12&&(A=H<0)}let I=R+2*b;A?s.push(I-2,I+1,I,I-2,I-1,I+1):s.push(I-2,I,I+1,I-2,I+1,I-1)})}function l(m,p,_,y,v,M,E,R="",A=1){let S={r:[[_,y,M],[_,v,M],[_,v,E],[_,y,E],[1,0,0]],l:[[p,y,M],[p,y,E],[p,v,E],[p,v,M],[-1,0,0]],t:[[p,v,M],[p,v,E],[_,v,E],[_,v,M],[0,1,0]],b:[[p,y,M],[_,y,M],[_,y,E],[p,y,E],[0,-1,0]],f:[[p,y,E],[_,y,E],[_,v,E],[p,v,E],[0,0,1]],k:[[p,y,M],[p,v,M],[_,v,M],[_,y,M],[0,0,-1]]};for(let b in S)R.includes(b)||a(m,...S[b],A)}function u(m,p,_,y,v=8,M=!1){let E=[_[0]-p[0],_[1]-p[1],_[2]-p[2]],R=Math.hypot(...E);E.forEach((I,L)=>{E[L]=I/R});let A=Math.abs(E[1])>.9?[1,0,0]:[0,1,0],S=[E[1]*A[2]-E[2]*A[1],E[2]*A[0]-E[0]*A[2],E[0]*A[1]-E[1]*A[0]],b=1/Math.hypot(...S);S.forEach((I,L)=>{S[L]=I*b});let w=[E[1]*S[2]-E[2]*S[1],E[2]*S[0]-E[0]*S[2],E[0]*S[1]-E[1]*S[0]],T=[],C=[];for(let I=0;I<=v;I++){let L=Math.cos(I*2*Math.PI/v),F=Math.sin(I*2*Math.PI/v),z=[0,1,2].map(D=>L*S[D]+F*w[D]);T.push([p[0]+y*z[0],p[1]+y*z[1],p[2]+y*z[2],...z]),C.push([_[0]+y*z[0],_[1]+y*z[1],_[2]+y*z[2],...z])}if(c(m,T,C),M)for(let[I,L]of[[T,-1],[C,1]])for(let F=1;F<v-1;F+=2){let z=E.map(D=>D*L);a(m,I[0].slice(0,3),I[F].slice(0,3),I[F+1].slice(0,3),I[Math.min(F+2,v)].slice(0,3),z)}}function f(m,p,_,y){for(let v=1;v<m.length;v++){let M=m[v-1],E=m[v];if(!E.m)continue;let R=E.x-M.x,A=E.r-M.r,S=Math.hypot(R,A),b=[],w=[];for(let T=0;T<=y;T++){let C=Math.cos(T*2*Math.PI/y),I=Math.sin(T*2*Math.PI/y),L=[A/S,-R/S*I,-R/S*C];b.push([M.x,p+M.r*I,_+(M.z??0)+M.r*C,...L]),w.push([E.x,p+E.r*I,_+(E.z??0)+E.r*C,...L])}c(E.m,b,w,M.shade??1,E.shade??1,E.lit?.[0]??1,E.lit?.[1]??1)}}function d(m,p,_,{faces:y=[-1,1],scale:v=null}={}){for(let M of y){let[E,R]=_[0];for(let[A,S,b,w=1]of _.slice(1)){let T=A-E,C=S-R,I=Math.hypot(T,C),L=[],F=[];m.forEach((z,D)=>{let[V,N]=v?v(z,D):[1,1],H=z.x?z.nx:0,$=z.x?z.ny:1/z.ny,j=[-z.nx*C/I,-z.ny*C/I,M*T/I];L.push([z.x+E*V*H,z.y+E*V*$,p+M*R*N,...j]),F.push([z.x+A*V*H,z.y+A*V*$,p+M*S*N,...j])}),b&&c(b,L,F,w),E=A,R=S}}}function h(m,p,_,y,v,M){let E=p.length,R=C=>{let I=p[(C+E)%E],L=p[(C+1)%E],F=Math.hypot(L[0]-I[0],L[1]-I[1]);return[(I[1]-L[1])/F,(L[0]-I[0])/F]},A=p.map(([C,I,L=0],F)=>{let z=R(!_&&!F?0:F-1),D=R(!_&&F===E-1?F-1:F),V=z[0]+D[0],N=z[1]+D[1],H=Math.hypot(V,N);V/=H,N/=H;let $=v/2/Math.max(.34,V*D[0]+N*D[1]);return[[-1,0],[-.56,1],[.56,1],[1,0]].map(([j,se])=>y(C+j*$*V,I+j*$*N,se*(M+L)))}),[S,b]=p[0],w=y(S,b,0),T=y(S,b,1).map((C,I)=>C-w[I]);for(let C=0;C<(_?E:E-1);C++){let I=A[C],L=A[(C+1)%E];for(let F=0;F<3;F++)a(m,I[F],L[F],L[F+1],I[F+1],T)}}function g(m,p,_,y,v,M){for(let{points:E,closed:R,crossings:A}of p){let S=[],b=E.length-(R?0:1);for(let w=0;w<b;w++){let[T,C]=E[w],[I,L]=E[(w+1)%E.length],F=.72*y/Math.hypot(I-T,L-C);S.push([T,C,0]);let z=0;for(let{at:D,over:V}of A){if(Math.floor(D)!==w)continue;let N=D-w,H=V?M:-M;for(let $ of[Math.max(N-F,z+.02),Math.min(N+F,.985)])$<=z||(S.push([T+$*(I-T),C+$*(L-C),H]),z=$)}}R||S.push([...E.at(-1),0]),h(m,S,R,_,y,v)}}function x(){let m=new $e,p=n.length/3,_=new Int8Array(4*p);for(let M=0;M<p;M++)for(let E=0;E<3;E++)_[4*M+E]=Math.round(127*e[3*M+E]);let y=new Uint16Array(4*p),v=new Uint8Array(4*p);for(let M=0;M<4*p;M++)y[M]=65535*i[M]+.5,v[M]=255*Math.min(1,r[M])+.5;return m.setIndex(s),m.setAttribute("position",new Ie(n,3)),m.setAttribute("normal",new Je(_,4,!0)),m.setAttribute("uv",new Ie(t,2)),m.setAttribute("color",new Je(y,4,!0)),m.setAttribute("finish",new Je(v,4,!0)),m}return{face:a,strip:c,box:l,rod:u,turned:f,sweep:d,strap:h,weave:g,finish:x}}function r1(n){let e=new dt;e.name="Perch \u2022 observation gallery";let t={service:{value:1},siren:{value:0},homing:{value:0},daylight:{value:.3},skylight:{value:new Le},bounce:{value:new Le}},i=RM(t),r=(B,q,G,K=0,X=0)=>{let{r:te,g:ie,b:oe}=new Le(B);return{r:te,g:ie,b:oe,metal:q,rough:G,service:K/8,siren:X}},s=r(329999,.3,.74),o=r(1713202,.5,.5),a=r(923169,.42,.58),c=r(3556954,.7,.4),l=r(666211,.3,.36),u=r(14721098,.94,.28),f=r(9328176,.85,.4),d=r(16754243,.2,.4,.5),h=r(16752955,.1,.4,4.6),g=r(8117478,.1,.4,1.1),x=r(2821385,.2,.3,0,1),m=(B,q=16752955)=>r(q,.1,.5,B),p={half:7.42,spring:3.6,radius:1.6,turn:1.45,apex:5.57},_=Nd(p,14,12,2),v=Nd({half:7.74,spring:2.3,radius:2.9,turn:1.309,apex:6.05},14,14,5),M=B=>{let q=1;for(;q<v.length-1&&v[q].x<B;)q++;let G=v[q-1],K=v[q];return G.y+(K.y-G.y)*(B-G.x)/(K.x-G.x)+.22},E={rise:.66,run:.92,width:Math.hypot(.66,.92)};function R(B,q,G){let K=q/E.width,X=-G*E.run/E.width;return[B.x+(E.rise*K+X)*B.nx,B.y+(E.rise*K+X)*B.ny,-7.42+E.run*K+G*E.rise/E.width]}let A=lu(),S=lu(),b=lu(),w=lu();function T(){let B=r(16754243,.2,.4,.3);S.sweep(_,-7.7,[[.02,0],[.02,.046,s],[.008,.058,f],[.008,.084,B],[-.006,.1,u],[-.004,.15,a],[.012,.18,f],[0,.2,u],[0,.225,u],[.02,.245,f],[.02,.28,s],[.075,.28,s],[.088,.292,u],[.104,.292,u],[.115,.28,f],[.62,.28,a]]);let q=_.filter(X=>X.y>3.6);for(let[X,te,ie,oe,pe]of[[0,.05,f,0,.035],[.05,.085,u,.035,.035],[.085,.12,f,.035,0],[.12,.2,s,0,0],[.2,.214,u,.006,.006],[.214,.93,a,0,0],[.93,.944,u,.006,.006],[.944,1.02,s,0,0],[1.02,1.06,f,0,.04],[1.06,1.1,u,.04,.04],[1.1,1.132,f,.04,0]]){let _e=(U,P)=>q.map(W=>{let Q=(pe-oe)/(te-X),ue=E.rise/E.width,Y=E.run/E.width,me=1/Math.hypot(1,Q),fe=-Q*me;return[...R(W,U,P),W.nx*(fe*ue-me*Y),W.ny*(fe*ue-me*Y),fe*Y+me*ue]});S.strip(ie,_e(X,oe),_e(te,pe))}let G=[],K=[];for(let X of q){let[te,ie]=R(X,E.width,0);G.push([te,ie,-6.47,0,0,-1]),K.push([te,Math.min(ie,te<5.85?M(te):5.2),-6.47,0,0,-1])}S.strip(s,G,K);for(let X of[4.35,5.5]){let te=q.findIndex(pe=>pe.x>X),ie=q[te],oe=(pe,_e,U)=>R({x:ie.x+pe*ie.ny,y:ie.y-pe*ie.nx,nx:ie.nx,ny:ie.ny},_e,U);S.strap(f,[[-.27,.566],[.27,.566]],!1,oe,.15,.03),S.strap(h,[[-.21,.566],[.21,.566]],!1,oe,.045,.042)}}function C(){let{half:K,spring:X,radius:te,turn:ie,apex:oe}=p,pe=K-te+te*Math.cos(ie),_e=X+te*Math.sin(ie),U=-(pe*pe+(oe-_e)**2)/(2*((oe-_e)*Math.sin(ie)-pe*Math.cos(ie))),P=pe-U*Math.cos(ie),W=_e-U*Math.sin(ie),Q=(re,ne,de)=>{let ve=(Math.abs(re)-P)/U,Re=Math.sqrt(1-ve*ve);return R({x:re,y:W+U*Re,nx:Math.sign(re)*ve,ny:Re},ne+.566,de)},ue=[0,-.81,.58],Y=re=>Math.abs(re)<2.94?.5:.5*(3.48-Math.abs(re))/(3.48-2.94),me=[-3.48,-2.94,-2.2,-1.47,-.73,0,.73,1.47,2.2,2.94,3.48];for(let re=1;re<me.length;re++){let ne=me[re-1],de=me[re];A.face(l,Q(ne,-Y(ne),.012),Q(de,-Y(de),.012),Q(de,Y(de),.012),Q(ne,Y(ne),.012),ue)}let fe=(re,ne,de)=>Q(re,ne,de+.012),ae=[[-2.94,-.5],[0,-.5],[2.94,-.5],[3.48,0],[2.94,.5],[0,.5],[-2.94,.5],[-3.48,0]];A.strap(u,ae,!0,fe,.05,.062),A.strap(f,ae.map(([re,ne])=>[re*.985,ne*.885]),!0,fe,.016,.022),A.weave(u,wc(i1(7,.84,1.12)),(re,ne,de)=>fe(re,1.05*ne,de),.042,.036,.016);for(let re of[-1,1])A.strap(f,[[re*2.955,-.445],[re*2.955,.445]],!1,fe,.03,.058);for(let re=-3;re<=3;re++){let ne=Pi(8,re?.062:.078,re*.84,0,Math.PI/8);A.strap(re?f:u,ne,!0,fe,.022,.03),A.face(re?d:g,...[1,3,5,7].map(de=>fe(...ne[de],.012)),ue)}for(let re of[-1,1])A.strap(u,Pi(4,.1,re*3.16,0),!0,fe,.024,.03)}function I(){A.box(a,-7.5,7.5,0,.284,-8.1,-7.57,"bk"),A.box(c,-7.5,7.5,.262,.312,-8.12,-7.545,"k"),A.box(u,-7.5,7.5,.292,.311,-7.545,-7.522,"k");for(let B=-6;B<=6;B++){let q=B*1.18;A.box(o,q-.55,q+.55,.055,.235,-7.57,-7.525,"kb"),A.box(f,q-.16,q+.16,.1,.18,-7.525,-7.5,"k"),A.box(h,q-.132,q+.132,.122,.158,-7.5,-7.485,"k")}for(let[B,q,G,K]of[[.99,.038,u,20],[.923,.016,f,8],[.48,.017,c,8]])A.rod(G,[-7.78,B,-7.35],[7.78,B,-7.35],q,K);for(let B=-5;B<=5;B++){let q=B*1.516;A.rod(o,[q,0,-7.35],[q,.982,-7.35],.032,8);for(let[G,K,X,te]of[[0,.035,.11,a],[.035,.1,.066,c],[.14,.026,.07,u],[.87,.1,.046,f]])A.rod(te,[q,G,-7.35],[q,G+K,-7.35],X,10,G<.87);A.rod(f,[q-.058,.99,-7.35],[q+.058,.99,-7.35],.048,14);for(let G of[-1,1])A.rod(u,[q+G*.046,.99,-7.35],[q+G*.067,.99,-7.35],.052,16,!0)}}function L(B,q,G){let K=({y:X,x:te})=>{let ie=Math.exp(-(((X-4.3)/1.25)**2)),oe=Math.max(0,1-X/.9);return[.86+.75*ie*(te>4?1:0)+.1*oe,1+.28*oe*oe-.2*Math.max(0,1-te/7)]};if(B.sweep(v,q,[[.055,0],[.055,.042,s,.5],[.012,.056,f],[0,.07,u],[0,.088,u],[.012,.1,f],[.012,.2,o],[.045,.252,c],[.05,.262,u],[.07,.262,u],[.08,.25,s,.5],[.1,.25,s,.5],[.108,.268,f],[.36,.268,o],[.372,.25,s,.5],[.392,.25,u],[.402,.232,s,.5],[.72,.2,a,.7]],{scale:K}),B.box(f,7.735,7.8,.92,2.2,q-.058,q+.058,"r"),B.box(h,7.726,7.74,1,2.12,q-.017,q+.017,"r"),B.box(c,7.7,8.05,0,.13,q-.4,q+.4,"br"),B.box(u,7.712,8.05,.13,.152,q-.385,q+.385,"br"),!!G)for(let X=1;X<v.length;X++){let te=v[X-1],ie=v[X],oe=Math.hypot(ie.x-te.x,ie.y-te.y),pe=Math.max(1,Math.round(oe/.42));for(let _e=0;_e<pe;_e++){let U=(_e+.16)/pe,P=(_e+.84)/pe;if(te.y+(ie.y-te.y)*U<.3)continue;let[W,Q]=K(te),[ue,Y]=K(ie);for(let me of[-1,1]){let fe=(re,ne)=>{let de=W+(ue-W)*re,ve=Q+(Y-Q)*re,Re=te.nx+(ie.nx-te.nx)*re,Ae=te.ny+(ie.ny-te.ny)*re;return[te.x+(ie.x-te.x)*re+ne*de*Re,te.y+(ie.y-te.y)*re+ne*de*Ae,q+me*(.268*ve+.006)]},ae=.1/oe;B.face(x,fe(U,.17),fe(P,.17),fe(P+ae,.235),fe(U+ae,.235),[0,0,me])}}}}let F=[[0,0],[.02,.3],[.09,.58],[.24,.82],[.5,1]];function z(B,q,G,K){let X=(G-q)/K,te=.28,ie=.27,oe=m(2.6,3021586);for(let pe=0;pe<3;pe++){let _e=7.98-pe*ie,U=_e-ie,P=3.2+pe*te,W=P+te,Q=Y=>_e-ie*(1-Math.sqrt(Math.max(0,1-Y*Y))),ue=pe%2?K+1:K;for(let Y=0;Y<ue;Y++){let me=q+(Y-pe%2/2)*X;for(let fe of[0,1]){let ae=re=>Math.min(G,Math.max(q,me+(fe?1-re:re)*X));if(!(Math.abs(ae(0)-ae(.5))<1e-6)){for(let re=1;re<F.length;re++){let[ne,de]=F[re-1],[ve,Re]=F[re],Ae=P+de*te*.93,Ne=P+Re*te*.93;B.face(oe,[U,Ae,ae(ne)],[U,Ne,ae(ve)],[Q(Re),Ne,ae(.5)],[Q(de),Ae,ae(.5)],[-1,.2,0],[1,1,.5,.5],[.06,.06,(1-Re)**2,(1-de)**2]),B.face(o,[U,Ae,ae(ne)],[U,Ne,ae(ve)],[U,W,ae(ve)],[U,W,ae(ne)],[-1,0,0],[.7,.7,1,1]);let ee=Me=>Me-.055*(1-Me);ne&&B.face(f,[U-.004,Ae,ae(ne)],[U-.004,Ne,ae(ve)],[U-.004,Ne+.016,ae(ee(ve))],[U-.004,Ae+.008,ae(ee(ne))],[-1,0,0])}B.face(oe,[U,P,ae(0)],[_e,P,ae(.5)],[_e,P,ae(0)],[_e,P,ae(0)],[0,-1,0],.8,[.1,.5,.3,.3]),!fe&&ae(0)>q&&B.box(u,U-.012,U+.016,P-.02,P+.03,ae(0)-.012,ae(0)+.012,"r")}}}}}function D(B,q,G,K,X){z(B,q,G,K),B.box(o,7.1,8.42,4.04,4.16,q,G,"r"),B.box(u,7.088,7.1,4.16-.034,4.16-.012,q,G,"r"),B.box(f,7.088,7.1,4.052,4.064,q,G,"r");let ie=Math.max(2,Math.round((G-q)/.82));for(let P=0;P<=ie;P++){let W=q+.05+(G-q-.1)*P/ie;B.rod(c,[7.16,4.16,W],[7.16,4.16+.92,W],.015,6),B.box(f,7.125,7.195,4.16,4.16+.04,W-.035,W+.035,"b"),P&&P%2&&B.box(h,7.078,7.09,4.082,4.108,W-.12,W+.12,"r")}for(let[P,W,Q]of[[.92,.024,u],[.62,.011,f],[.32,.011,f]])B.rod(Q,[7.16,4.16+P,q+.03],[7.16,4.16+P,G-.03],W,6);B.face(a,[8.34,4.16,q],[8.34,4.16,G],[8.34,6.4,G],[8.34,6.4,q],[-1,0,0]);let oe=Math.max(2,Math.round((G-q)/.8));for(let P=1;P<oe;P++){let W=q+(G-q)*P/oe;Math.abs(W-X)>.55&&B.box(o,8.28,8.34,4.16,6.2,W-.03,W+.03,"rb")}let pe=Ud(.36,1.72),_e=m(1),U=P=>.06+.78*(P/1.72)**2;for(let P of[-1,1])for(let W=1;W<pe.length;W++){let Q=pe[W-1],ue=pe[W],Y=(me,fe,ae)=>[fe,4.16+me.y+ae*(me.x?me.ny:1),X+P*(me.x+(me.x?ae*me.nx:0))];for(let[me,fe]of W===pe.length-1?[[0,.33],[.33,.66],[.66,1]]:[[0,1]]){let ae={...Q,y:ue.y+(Q.y-ue.y)*fe},re={...ue,y:ue.y+(Q.y-ue.y)*me};B.face(_e,Y(ae,8.33,0),Y(re,8.33,0),[8.33,4.16+re.y,X],[8.33,4.16+ae.y,X],[-1,0,0],.5,[U(ae.y),U(re.y),U(re.y)*1.25,U(ae.y)*1.25])}B.face(f,Y(Q,8.3,0),Y(ue,8.3,0),Y(ue,8.3,.06),Y(Q,8.3,.06),[-1,0,0])}for(let P of[X-.18,X,X+.18])B.box(a,8.29,8.33,4.16,4.16+1.66,P-.01,P+.01,"rb");B.box(a,8.29,8.33,4.16+.82,4.16+.85,X-.36,X+.36,"r"),B.face(s,[5.95,5.36,q],[5.95,5.36,G],[8.42,6.34,G],[8.42,6.34,q],[0,-1,0],.35)}function V(){S.box(s,7.99,8.42,3.2,6.4,-3.99,-3.45,"rl"),S.face(s,[8.42,3.2,-7.42],[8.42,3.2,-3.4],[8.42,6.42,-3.4],[8.42,6.42,-7.42],[-1,0,0],.5),S.face(a,[7.47,3.2,-7.36],[8.42,3.2,-7.36],[8.42,6.42,-7.36],[7.47,6.42,-7.36],[0,0,1],.7),S.face(s,[0,6.42,-7.4],[8.42,6.42,-7.4],[8.42,6.42,-3.4],[0,6.42,-3.4],[0,-1,0],.5),b.face(s,[0,6.42,-3.5],[8.42,6.42,-3.5],[8.42,6.42,3.84],[0,6.42,3.84],[0,-1,0],.5),b.face(s,[8.42,0,-3.99],[8.42,0,3.84],[8.42,6.42,3.84],[8.42,6.42,-3.99],[-1,0,0],.5),b.face(s,[7.98,3.2,1.45],[8.42,3.2,1.45],[8.42,3.2,3.84],[7.98,3.2,3.84],[0,-1,0],.5);for(let G of[1.46,1.98])b.box(a,7.95,8.42,0,6.4,G-.012,G+.012,"rtb");let B=[],q=[];for(let G of _){let[K,X]=R(G,E.width,0);B.push([K,X,-6.52,0,0,1]),q.push([K+(8.42-K)*G.nx,X+(6.42-X)*G.ny,-6.52,0,0,1])}S.strip(s,B.slice(0,26),q.slice(0,26),.5)}function N(B,q,G,K,X){for(let[oe,pe]of K)for(let _e=0;_e<X;_e++){let U=q+(G-q)*_e/X,P=q+(G-q)*(_e+1)/X,W=(Y,me,fe=0)=>[Y,M(Y)+fe,me],Q=(Y,me)=>[W(oe+Y,U+Y,me),W(pe-Y,U+Y,me),W(pe-Y,P-Y,me),W(oe+Y,P-Y,me)],ue=[[Q(0,0),Q(.1,0),o,1],[Q(.1,0),Q(.114,.004),u,.8],[Q(.114,.004),Q(.15,.06),a,.8],[Q(.15,.06),Q(.24,.06),o,.7],[Q(.24,.06),Q(.27,.11),a,.5]];for(let[Y,me,fe,ae]of ue)for(let re=0;re<4;re++)B.face(fe,Y[re],Y[(re+1)%4],me[(re+1)%4],me[re],[0,-1,0],ae);B.face(a,...Q(.27,.11),[0,-1,0],.8)}let te=M(5.85);B.box(o,5.74,5.98,te-.2,te+.12,q,G,"tfk"),B.box(u,5.728,5.74,te-.17,te-.15,q,G,"rfk"),B.box(f,5.76,5.96,te-.214,te-.2,q,G,"tfk");let ie=Math.round((G-q)/.95);for(let oe=0;oe<ie;oe++){let pe=q+(G-q)*(oe+.5)/ie;B.box(h,5.835,5.885,te-.222,te-.213,pe-.11,pe+.11,"t")}}function H(B,q,G,K,X,te,ie=a){let oe=new _t([[G,0],[K,0],[K,X],[G,X]].map(P=>new be(...P)));for(let P of te)oe.holes.push(new Bn(P.map(W=>new be(...W))));let pe=new Gi(oe),_e=pe.attributes.position,U=pe.index;for(let P=0;P<U.count;P+=3){let[W,Q,ue]=[0,1,2].map(Y=>{let me=U.getX(P+Y);return[q,_e.getY(me),_e.getX(me)]});B.face(ie,W,Q,ue,ue,[-1,0,0])}pe.dispose()}function $(B,q,G,K,X=.12){let te=Ud(G,K-X),ie=te.map(P=>[q+P.x,X+P.y]).concat(te.slice(1).reverse().map(P=>[q-P.x,X+P.y]));for(let P of[-1,1])for(let W=1;W<te.length;W++){let Q=te[W-1],ue=te[W],Y=(me,fe,ae=0)=>[fe,X+me.y+ae*(me.x?me.ny:1),q+P*(me.x+(me.x?ae*me.nx:0))];B.face(o,Y(Q,7.98),Y(ue,7.98),Y(ue,8.32),Y(Q,8.32),[-1,-j(Q),-P*j(Q)],[1,1,.4,.4]),B.face(u,Y(Q,7.972),Y(ue,7.972),Y(ue,7.972,.022),Y(Q,7.972,.022),[-1,0,0]),B.face(f,Y(Q,7.975,.05),Y(ue,7.975,.05),Y(ue,7.975,.062),Y(Q,7.975,.062),[-1,0,0])}let oe=[0,.12,.3,.6,1.05,1.7,K-X],pe=m(4.6,2758411),_e=P=>1.5*Math.exp(-2.1*P);for(let P=1;P<oe.length;P++)for(let W of[-1,1]){let Q=oe[P-1],ue=oe[P];B.face(pe,[8.32,X+Q,q],[8.32,X+Q,q+W*G],[8.32,X+ue,q+W*G],[8.32,X+ue,q],[-1,0,0],[.7,.3,.3,.7],[_e(Q),.35*_e(Q),.35*_e(ue),_e(ue)])}B.box(u,8.306,8.32,X+.3,1.84,q-.008,q+.008,"r");let U=(P,W,Q)=>[8.318-Q,2.02+W,q+P];B.strap(u,Pi(8,.13,0,0,Math.PI/8),!0,U,.018,.02);for(let P of[0,Math.PI/4])B.strap(f,Pi(4,.118,0,0,P),!0,U,.014,.014+.004*P);return B.box(f,7.965,8.3,X,X+.045,q-G,q+G,"rb"),B.box(h,7.95,7.972,X+.155,X+.195,q-G*.74,q+G*.74,"r"),B.box(a,7.955,8.02,X+.045,X+.14,q-G,q+G,"rb"),ie}let j=B=>B.ny>.02?B.ny:.02;function se(){let K=Array.from({length:48},(U,P)=>{let W=P*Math.PI/24;return[-5.73+1.52*Math.cos(W),1.52+1.515*Math.sin(W)]});H(S,7.98,-7.44,-3.98,3.2,[K]),S.turned([{x:7.98,r:1.7},{x:7.95,r:1.69,m:f},{x:7.95,r:1.665,m:u},{x:7.965,r:1.655,m:s,shade:.5},{x:7.965,r:1.635,m:s,shade:.5},{x:7.87,r:1.625,m:f},{x:7.845,r:1.6,m:u},{x:7.845,r:1.575,m:u},{x:7.862,r:1.56,m:s,shade:.5},{x:7.862,r:1.47,m:l},{x:7.845,r:1.455,m:u},{x:7.85,r:1.43,m:u},{x:7.9,r:1.415,m:f},{x:7.965,r:1.415,m:s,shade:.4},{x:7.965,r:1.32,m:s,shade:.3}],1.52,-5.73,56);for(let U=0;U<16;U++){let P=(U+.5)*Math.PI/8,W=1.52+1.515*Math.sin(P),Q=-5.73+1.515*Math.cos(P);W<.03||S.rod(u,[7.862,W,Q],[7.846,W,Q],.021,6,!0)}let X=12,te=7,ie=4,oe=m(1.1,8014370);for(let U=0;U<X;U++){let P=(Y,me)=>{let fe=(U+Y*1.02)*2*Math.PI/X+.95*me,ae=1.41-.27*me**.8-.075*Y;return[7.95+1.15*me,1.52+ae*Math.sin(fe),-5.73+ae*Math.cos(fe),fe]},W=(Y,me)=>{let fe=P(Y,me),ae=P(Y+.02,me),re=P(Y,me+.02),ne=[ae[0]-fe[0],ae[1]-fe[1],ae[2]-fe[2]],de=[re[0]-fe[0],re[1]-fe[1],re[2]-fe[2]],ve=[ne[1]*de[2]-ne[2]*de[1],ne[2]*de[0]-ne[0]*de[2],ne[0]*de[1]-ne[1]*de[0]],Ae=(ve[1]*Math.sin(fe[3])+ve[2]*Math.cos(fe[3])>0?-1:1)/Math.hypot(...ve);return[fe[0],fe[1],fe[2],ve[0]*Ae,ve[1]*Ae,ve[2]*Ae]};for(let Y=0;Y<ie;Y++){let me=Y/ie,fe=(Y+1)/ie,ae=[],re=[];for(let ne=0;ne<=te;ne++)ae.push(W(me,ne/te)),re.push(W(fe,ne/te));S.strip(Y===ie-1?u:f,ae,re,.45+.5*me,.45+.5*fe)}let Q=[],ue=[];for(let Y=0;Y<=te;Y++){let me=Y/te,fe=P(1,me),ae=fe[3],re=[0,Math.cos(ae),-Math.sin(ae)];Q.push([fe[0],fe[1],fe[2],...re]);let ne=1.41-.27*me**.8+.004;ue.push([fe[0],1.52+ne*Math.sin(ae),-5.73+ne*Math.cos(ae),...re])}S.strip(oe,Q,ue,.9)}let pe=U=>-.82*tt.smoothstep(U,8.6,14.6),_e=[{x:9.1,r:1.14,z:pe(9.1)}];for(let U=0;U<7;U++){let P=9.28+U*.86,W=.92**U,Q=.8**U,ue=(Y,me,fe,ae=1)=>_e.push({x:P+Y,r:me,m:fe,z:pe(P+Y),shade:ae});ue(0,1.15,a,.5*W),ue(.02,1.04,f,W),ue(.03,1.02,u,W),ue(.16,1.02,f,.7*W),ue(.18,1.06,s,.4),ue(.185,1.1,m(3.2*Q),1),ue(.2,1.15,s,.5),_e.push({x:P+.56,r:1.15,m:m(4.4*Q,3350543),z:pe(P+.56),shade:.4*W,lit:[1,.1]})}_e.push({x:15.3,r:1.1,m:s,z:pe(15.3),shade:.3},{x:15.3,r:.62,m:a,z:pe(15.3),shade:.5},{x:15.3,r:.57,m:d,z:pe(15.3)},{x:15.3,r:.01,m:s,z:pe(15.3),shade:.5}),S.turned(_e,1.52,-5.73,40);for(let U=0;U<8;U++){let P=9+U*.78,W=P+.78,Q=-5.73+pe(P),ue=-5.73+pe(W),Y=.78;S.face(a,[P,Y,Q-.86],[W,Y,ue-.86],[W,Y,ue+.86],[P,Y,Q+.86],[0,1,0],.9-.08*U);for(let me of[-1,1])S.face(m(1.5*.82**U),[P,Y+.004,Q+me*.62],[W,Y+.004,ue+me*.62],[W,Y+.004,ue+me*.65],[P,Y+.004,Q+me*.65],[0,1,0])}S.face(f,[9,.6,-5.73-.86],[9,.78,-5.73-.86],[9,.78,-5.73+.86],[9,.6,-5.73+.86],[-1,0,0])}function ce(){let B=[-2.96,.96].map(q=>$(b,q,.33,2.72));H(b,7.98,-3.46,1.46,3.2,B);for(let q of[-3.42,-2.5,.5,1.42])b.box(o,7.94,7.98,0,3.2,q-.03,q+.03,"rb")}function J(){b.face(s,[8.4,0,1.98],[8.4,0,3.66],[8.4,3.2,3.66],[8.4,3.2,1.98],[-1,0,0]),b.face(a,[7.98,0,3.66],[8.4,0,3.66],[8.4,3.2,3.66],[7.98,3.2,3.66],[0,0,-1],[1,.4,.4,1]),b.box(o,7.93,8.4,0,.3,1.98,3.66,"rb"),b.box(u,7.922,7.93,.262,.278,1.98,3.66,"r"),[[2.2,.07,c],[2.4,.05,f],[2.55,.05,f],[3.38,.085,c]].forEach(([G,K,X])=>{b.rod(X,[8.2,.3,G],[8.2,3.2,G],K,10);for(let te of[.5,1.5,2.5])b.rod(u,[8.2,te,G],[8.2,te+.035,G],K+.014,10,!0)});for(let G=0;G<13;G++){let K=.62+G*.17;b.face(a,[8.1,K,2.72],[8.1,K,3.2],[8.3,K+.13,3.2],[8.3,K+.13,2.72],[-1,1,0],[.9,.9,.15,.15])}for(let G of[2.7,3.22])b.box(c,8.06,8.32,.5,2.86,G-.02,G+.02,"rb");b.box(f,7.915,7.93,.1,.2,2.5,3.14,"r"),b.box(h,7.905,7.916,.13,.17,2.58,3.06,"r")}function Z(){b.box(a,4.5,8.4,0,5.52,3.835,4.165,"bt"),b.box(a,0,8.4,5.5,6.34,3.835,4.165,"tl");let B=[];for(let oe=0;oe<=10;oe++){let pe=Math.PI/2*(1-oe/10);B.push({x:3.94+.584*Math.cos(pe),y:4.94+.584*Math.sin(pe),nx:Math.cos(pe),ny:Math.sin(pe)})}for(let oe=1;oe<=B.length-1;oe++){let pe=B[oe-1],_e=B[oe];for(let U of[-1,1])b.face(a,[pe.x,pe.y,4+U*.165],[_e.x,_e.y,4+U*.165],[4.6,5.6,4+U*.165],[4.6,5.6,4+U*.165],[0,0,U])}let q=[{x:0,y:5.524,nx:0,ny:1},...B,{x:4.524,y:0,nx:1,ny:0}];b.sweep(q,4,[[.03,0],[.03,.05,s],[.01,.066,f],[.01,.08,d],[0,.096,u],[.004,.18,o],[.03,.232,c],[.034,.244,u],[.052,.244,u],[.066,.23,s],[.09,.23,s],[.1,.246,f],[.27,.246,o],[.29,.22,u],[.3,.16,s]]);let G=3.72,K=Ud(1.02,4.25),X=6.42;b.face(o,[4.8,0,3.835],[4.8,5.5,3.835],[8,5.5,3.835],[8,0,3.835],[0,0,-1],.8);for(let oe of[-1,1])for(let pe=1;pe<K.length;pe++){let _e=K[pe-1],U=K[pe],P=(W,Q,ue)=>[X+oe*(W.x+(W.x?Q*W.nx:0)),.16+W.y+Q*(W.x?W.ny:1),ue];b.face(a,P(_e,0,3.83),P(U,0,3.83),P(U,.09,G),P(_e,.09,G),[0,0,-1],[.5,.5,1,1]),b.face(u,P(_e,.09,G),P(U,.09,G),P(U,.112,G),P(_e,.112,G),[0,0,-1]),b.face(o,P(_e,.112,G),P(U,.112,G),P(U,.22,G+.03),P(_e,.22,G+.03),[0,0,-1]),b.face(a,P(_e,0,3.832),P(U,0,3.832),[X,.16+U.y,3.832],[X,.16+_e.y,3.832],[0,0,-1],[.5,.5,1,1])}let te=(oe,pe,_e)=>[X+oe,2.55+pe,3.83-_e],ie=[[-.62,-1.9],[.62,-1.9],[.62,.62],[0,1.18],[-.62,.62]];b.strap(u,ie,!0,te,.02,.02),b.strap(f,ie.map(([oe,pe])=>[oe*.9,pe*.96]),!0,te,.012,.012),b.weave(u,wc(Ec([{points:Pi(8,.5),reach:3}],1.12)),te,.03,.026,.01),b.strap(f,Pi(8,.56),!0,te,.02,.02),b.box(f,X-.045,X+.045,.95,1.85,3.8,3.832,"f"),b.box(h,X-.014,X+.014,1.02,1.78,3.788,3.8,"f"),b.box(o,4.85,8,0,.16,3.66,3.835,"fb"),b.box(u,4.85,8,.16,.176,3.67,3.835,"fb");for(let oe=0;oe<=4;oe++){let pe=oe*.87-.305,_e=oe*.87+.305;b.box(s,Math.max(0,pe-.05),_e+.05,5.93,6.05,3.78,3.835,"f"),b.box(oe?g:h,Math.max(0,pe),_e,5.974,6.008,3.765,3.78,"f")}}function ge(){let X=[0,-1,0],te=(Y,me,fe)=>[Y,6.24-fe,-1+me],ie=(Y,me)=>[Y*Math.cos(me*2*Math.PI/64),Y*Math.sin(me*2*Math.PI/64)],oe=new _t([[-2.3,-2.46],[2.3,-2.46],[2.3,2.46],[-2.3,2.46]].map(Y=>new be(...Y)));oe.holes.push(new Bn(Array.from({length:64},(Y,me)=>new be(...ie(2.24,me)))));let pe=new Gi(oe),_e=pe.attributes.position;for(let Y=0;Y<pe.index.count;Y+=3){let[me,fe,ae]=[0,1,2].map(re=>{let ne=pe.index.getX(Y+re);return[_e.getX(ne),6.05,-1+_e.getY(ne)]});w.face(a,me,fe,ae,ae,X)}pe.dispose();let U=Y=>{for(let me=1;me<Y.length;me++){let[fe,ae]=Y[me-1],[re,ne,de,ve]=Y[me],Re=re-fe,Ae=ne-ae,Ne=Math.hypot(Re,Ae),ee=[],Me=[];for(let Ce=0;Ce<=64;Ce++){let[Be,Se]=ie(1,Ce),Ee=[Be*Ae/-Ne,Re/Ne,Se*Ae/-Ne];ee.push([fe*Be,ae,-1+fe*Se,...Ee]),Me.push([re*Be,ne,-1+re*Se,...Ee])}w.strip(de,ee,Me,ve??1)}};U([[2.3,6.05],[2.29,5.98,f],[2.25,5.96,u],[2.21,5.98,u],[2.19,6.03,s,.5],[2.17,6.03,d],[2.15,6,u],[2.12,6,u],[2.1,6.05,f],[2.1,6.24,a,.6],[1.2,6.24,l,.6],[.5,6.24,l,1]]);let P=Pi(16,2.09/Math.cos(Math.PI/16));w.weave(u,wc(Ec([{points:P,reach:5}],1.1)),te,.062,.06,.024);let W=Pi(16,1,0,0,Math.PI/16);w.weave(f,wc(Ec([{points:W,reach:4}],1)),te,.036,.04,.014);let Q=m(1.6,5911826);for(let Y=0;Y<16;Y++){let me=Y*Math.PI/8,fe=1.8*Math.cos(me),ae=1.8*Math.sin(me),re=Pi(8,.074,fe,ae,me);w.strap(f,re,!0,te,.02,.034),w.face(Q,...[1,3,5,7].map(ne=>te(...re[ne],.012)),X)}U([[.52,6.24],[.5,6.24-.07,f],[.46,6.24-.1,u],[.43,6.24-.09,u],[.4,6.24-.02,s,.5],[.33,6.24-.02,s,.5],[.31,6.24-.16,f],[.27,6.24-.19,u],[.24,6.24-.18,u]]);let ue=[];for(let Y of[.24,.13,.001])ue.push(Array.from({length:25},(me,fe)=>{let ae=fe*Math.PI/12;return[Y*Math.cos(ae),6.24-.18+.05*(Y/.24)**2,-1+Y*Math.sin(ae),0,-1,0]}));w.strip(m(3),ue[0],ue[1],1,1,.2,.6),w.strip(m(3),ue[1],ue[2],1,1,.6,1)}T(),C(),I(),L(S,-3.72,!0),se(),D(S,-7.3,-3.99,10,-5.45),N(S,-6.45,-3.99,[[0,1.95],[1.95,3.9],[3.9,5.85]],2),L(b,1.72,!1),ce(),D(b,-3.45,1.45,15,-1),N(b,-3.45,1.45,[[2.3,4.05],[4.05,5.85]],4),D(b,1.99,3.7,5,2.86),N(b,1.99,3.84,[[0,1.95],[1.95,3.9],[3.9,5.85]],1),J(),Z(),ge(),V();for(let[B,q,G]of[["window",A],["bow",S,!0],["stern",b,!0],["rosette",w]]){let K=q.finish();for(let X of G?[1,-1]:[1]){let te=new Oe(K,i);te.name="Gallery \u2022 "+B,te.scale.x=X,te.receiveShadow=!0,e.add(te)}}n.add(e);let Te=new Le(.05,.1,.24),we=new Le(.2,.25,.42),De=new Le(1.15,.62,.26),Xe=new Le(.34,.17,.06);return e.update=(B,{dawn:q,alert:G,homing:K=0})=>{let X=Math.max(0,2*q-1);t.service.value=1-.86*G-.15*X,t.siren.value=G,t.homing.value=K,t.daylight.value=.3+.8*X,q<.5?t.skylight.value.lerpColors(Te,we,2*q):t.skylight.value.lerpColors(we,De,X),t.bounce.value.copy(Xe).multiplyScalar(X)},e.update(0,{dawn:.5,alert:0}),e}var Qe=Math.PI,Wt=k,{lerp:Ye,clamp:ni,smoothstep:fn}=tt,du=40,Bd=null;function CM(){if(Bd)return Bd;let n=512,e=20,t=new Uint8Array(n*n*2),i=83,r=()=>(i=Math.imul(i,1664525)+1013904223>>>0)/4294967296,s=Float32Array.from({length:e*e*2},()=>.12+.76*r());for(let a=0;a<n;a++){let c=58*r(),l=a*2*Qe/n;for(let u=0;u<n;u++){let f=81,d=81,h=u*e/n,g=a*e/n;for(let _=Math.floor(h)-1;_<=Math.floor(h)+1;_++)for(let y=Math.floor(g)-1;y<=Math.floor(g)+1;y++){let v=2*((_+e)%e+e*((y+e)%e)),M=h-_-s[v],E=g-y-s[v+1],R=M*M+E*E;R<f?(d=f,f=R):R<d&&(d=R)}let x=u*2*Qe/n,m=.5+.5*Math.sin(x+1.7*Math.sin(l))*Math.cos(2*l+Math.sin(3*x)),p=2*(a*n+u);t[p]=255-c-26*r(),t[p+1]=255-255*Math.max(0,1-(Math.sqrt(d)-Math.sqrt(f))*15)*(.12+.88*m*m)}}let o=new Zt(t,n,n,jr);return o.wrapS=o.wrapT=Ot,o.generateMipmaps=!0,o.minFilter=At,o.magFilter=St,o.anisotropy=4,o.needsUpdate=!0,Bd=o,o}function s1(n){let e=Array.from({length:du},()=>new rt),t=Array.from({length:du},()=>new rt),i={};return Object.entries(n).forEach(([r,[s,o,a,c=0,l=0,u=0]],f)=>{let{r:d,g:h,b:g}=new Le(s);e[f].set(d,h,g,u),t[f].set(o,a,c,l),i[r]=f}),{slot:i,paint:e,trait:t}}var IM=ct.lights_fragment_begin.replace("#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )","#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct ) && !defined( BAY )").replace("getDirectionalLightInfo( directionalLight, directLight );",`getDirectionalLightInfo( directionalLight, directLight );
    #ifdef BAY
      directLight.color *= doorway( directLight.direction );
    #endif`),PM=`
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
`,LM=`
  #include <begin_vertex>
  #ifdef TURNS
    transformed.xy = hub() + turned(transformed.xy - hub());
  #endif
`;function DM(n){n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
    ${PM}
    uniform vec4 paint[${du}], trait[${du}];
    varying vec4 vPaint, vTrait;
    varying vec3 vTone, vSpot;
    varying vec2 vGrain;
  `).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
    #ifdef TURNS
      objectNormal.xy = turned(objectNormal.xy);
    #endif
  `).replace("#include <begin_vertex>",LM).replace("#include <fog_vertex>",`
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
  `).replace("#include <lights_fragment_begin>",`${IM}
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
  `)}function o1(n,e,{bay:t=!1,overlay:i=null,turns:r=0}={}){let s=new st(i?{transparent:!0,depthWrite:!1}:{});return t&&(s.defines.BAY=""),i&&(s.defines.OVERLAY=""),r&&(s.defines.TURNS=r),s.grain=i||CM(),s.onBeforeCompile=o=>{Object.assign(o.uniforms,e,{paint:{value:n.paint},trait:{value:n.trait},grain:{value:s.grain}}),DM(o)},s}var FM=(()=>{let n=[],e=[];for(let s=0;s<8;s++)n.push([s&1?1:-1,s&2?1:-1,s&4?1:-1]);let t=(s,o)=>n[s].map((a,c)=>a*(c===o?1:.8));function i(...s){let[o,a,c]=s.map(([u,f])=>new Wt(...t(u,f)));a.clone().sub(o).cross(c.clone().sub(o)).dot(o)<0&&s.reverse(),e.push(...s.map(([u,f])=>3*u+f))}function r(s,o,a,c){i(s,o,a),i(o,c,a)}for(let s=0;s<3;s++){let o=1<<(s+1)%3,a=1<<(s+2)%3,c=1<<s;for(let f of[0,c])r([f,s],[f+o,s],[f+a,s],[f+o+a,s]);let l=(s+1)%3,u=(s+2)%3;for(let f of[0,o,a,o+a])r([f,l],[f,u],[f+c,l],[f+c,u])}for(let s=0;s<8;s++)i([s,0],[s,1],[s,2]);return e})(),ut=(n,e,t)=>Array.from({length:t+1},(i,r)=>n+(e-n)*r/t);function ia(n,e){let t=n.length,i=new Float64Array(t),r=new Float64Array(t);for(let s=1;s<t-1;s++){let o=n[s]-n[s-1],a=n[s+1]-n[s],c=6*((e[s+1]-e[s])/a-(e[s]-e[s-1])/o),l=2*(o+a)-o*r[s-1];r[s]=a/l,i[s]=(c-o*i[s-1])/l}for(let s=t-2;s>0;s--)i[s]-=r[s]*i[s+1];return s=>{let o=0;for(;o<t-2&&s>n[o+1];)o++;let a=n[o+1]-n[o],c=ni((s-n[o])/a,0,1),l=1-c;return l*e[o]+c*e[o+1]+((l**3-l)*i[o]+(c**3-c)*i[o+1])*a*a/6}}function a1(n){let e=[],t={frame:new ze,bake:null,axle:0},i=new Wt,r=new Wt;function s(_,y,{at:v=null,spin:M=null,matrix:E=null,shade:R=1,lamp:A=1,fine:S=0}={}){let b=n.slot[_];if(b===void 0)throw new RangeError("Unknown finish "+_);y.index||y.setIndex([...Array(y.attributes.position.count).keys()]);let w=new ze;if(M&&w.makeRotationFromEuler(new mn(...M)),E&&w.multiply(E),v&&w.setPosition(...v),w.premultiply(t.frame),y.applyMatrix4(w),w.determinant()<0){let{array:L}=y.index;for(let F=0;F<L.length;F+=3)[L[F],L[F+1]]=[L[F+1],L[F]]}let{position:T,normal:C}=y.attributes,I=new Uint8Array(T.count*4);for(let L=0;L<T.count;L++){let F=typeof R=="number"?R:R[L],z=typeof A=="number"?A:A[L];if(t.bake){let[D,V]=t.bake(i.fromBufferAttribute(T,L),r.fromBufferAttribute(C,L));F*=D,z*=V}I.set([b,255*ni(F,0,1),255*ni(z,0,1),S||t.axle],4*L)}y.setAttribute("tone",new Je(I,4,!0));for(let L of Object.keys(y.attributes))["position","normal","uv","tone"].includes(L)||y.deleteAttribute(L);e.push(y)}function o(_,y,v,M){let E=new $e;return E.setAttribute("position",new Ie(_,3)),E.setAttribute("normal",new Ie(y,3)),E.setAttribute("uv",new Ie(v,2)),E.setIndex(M),E}function a(_,y,v,M,E,R,A,S=.006,b){if(S<.004){let F=new at(E,R,A),{uv:z,normal:D}=F.attributes;for(let V=0;V<z.count;V++)z.setXY(V,z.getX(V)*(D.getX(V)?A:E)+y,z.getY(V)*(D.getY(V)?A:R)+v+M);s(_,F,{at:[y,v,M],...b});return}let w=[E/2,R/2,A/2],T=Math.min(S,E*.45,R*.45,A*.45),C=[],I=[],L=[];for(let F=0;F<8;F++)for(let z=0;z<3;z++){let D=w.map((V,N)=>(F>>N&1?1:-1)*(N===z?V:V-T));C.push(...D),I.push(...[0,1,2].map(V=>V===z?Math.sign(D[V]):0)),L.push(...z===0?[D[2]+M,D[1]+v]:z===1?[D[0]+y,D[2]+M]:[D[0]+y,D[1]+v])}s(_,o(C,I,L,[...FM]),{at:[y,v,M],...b})}function c(_,y,v,{at:M=[0,0,0],axis:E=null,arc:R=2*Qe,...A}={}){let S=[],b=[],w=[],T=[],C=y.slice(1).map(([F,z],D)=>{let V=F-y[D][0],N=z-y[D][1],H=Math.hypot(V,N)||1;return[N/H,-V/H]}),I=0;C.forEach((F,z)=>{let D=[y[z],y[z+1]],V=[C[z-1],C[z+1]].map($=>{if(!$||$[0]*F[0]+$[1]*F[1]<.74)return F;let j=Math.hypot($[0]+F[0],$[1]+F[1]);return[($[0]+F[0])/j,($[1]+F[1])/j]}),N=S.length/3,H=Math.hypot(D[1][0]-D[0][0],D[1][1]-D[0][1]);for(let $=0;$<2;$++)for(let j=0;j<=v;j++){let se=R*j/v,ce=Math.sin(se),J=Math.cos(se);if(S.push(D[$][0]*ce,D[$][1],D[$][0]*J),b.push(V[$][0]*ce,V[$][1],V[$][0]*J),w.push(se*Math.max(D[0][0],D[1][0]),I+$*H),j&&$){let Z=N+v+1+j,ge=N+j;D[0][0]&&T.push(ge-1,ge,Z),D[1][0]&&T.push(ge-1,Z,Z-1)}}I+=H});let L=new ze;E&&L.makeRotationFromQuaternion(new $t().setFromUnitVectors(new Wt(0,1,0),new Wt(...E).normalize())),s(_,o(S,b,w,T),{matrix:L,at:M,...A})}function l(_,y,v,M,{sides:E=v<.03?8:v<.08?12:20,top:R=v,edge:A=Math.min(.006,M*.3,v*.3),axis:S,...b}={}){let w=M/2;c(_,v<.03?[[0,-w],[v,-w],[R,w],[0,w]]:[[0,-w],[v,-w],[R,w-A],[R-A,w],[0,w]],E,{at:y,axis:S,...b})}function u(_,y,v,M,E=[0,1,0],R){c(_,[[v,0],[v*.84,M],[0,M]],6,{at:y,axis:E,...R})}function f(_,y,v,M,E=M<.02?6:M<.05?8:14,R){let A=new Wt(...y),S=new Wt(...v).sub(A),b=S.length();c(_,[[M,0],[M,b]],E,{at:y,axis:S.toArray(),...R})}function d(_,y,v,{steps:M=6*y.length,sides:E=v<.02?6:8,swell:R=null,closed:A=!1,...S}={}){let b=new ei(y.map(z=>new Wt(...z)),A,"centripetal"),w=b.computeFrenetFrames(M,A),T=b.getLength(),C=[],I=[],L=[],F=[];for(let z=0;z<=M;z++){let D=b.getPointAt(z/M),V=v*(R?R(z/M,z):1);for(let N=0;N<=E;N++){let H=2*Qe*N/E,$=w.normals[z].clone().multiplyScalar(Math.cos(H)).addScaledVector(w.binormals[z],Math.sin(H));if(C.push(...D.clone().addScaledVector($,V).toArray()),I.push(...$.toArray()),L.push(T*z/M,H*v),z&&N){let j=z*(E+1)+N,se=j-E-1;F.push(se-1,se,j-1,se,j,j-1)}}}s(_,o(C,I,L,F),S)}function h(_,y,v,M,{plane:E="xy",at:R=[0,0,0],...A}={}){let S=new Mn(new _t(y.map(([w,T])=>new be(w,T))),{depth:v-2*M,bevelEnabled:M>0,bevelSize:M,bevelThickness:M,bevelOffset:-M,bevelSegments:1,curveSegments:1});S.translate(0,0,M-v/2);let b=new ze;E==="zy"&&b.set(0,0,1,0,0,1,0,0,1,0,0,0,0,0,0,1),E==="xz"&&b.set(1,0,0,0,0,0,1,0,0,1,0,0,0,0,0,1),s(_,S,{matrix:b,at:R,...A})}function g(_,y,v,M,{flip:E=!1,lift:R=0,normal:A=null,shade:S=1,uv:b=null,...w}={}){typeof v=="number"&&(v=ut(0,1,v)),typeof M=="number"&&(M=ut(0,1,M));let T=[],C=[],I=[],L=[],F=[],z=1e-4,D=new Wt,V=new Wt,N=new Wt,H=v.length,$=v[0],j=v[H-1],se=M[0],ce=M[M.length-1];M.forEach((J,Z)=>v.forEach((ge,Te)=>{let we=y(ge,J);if(A)N.set(...A(ge,J));else{let De=Math.max($,ge-z),Xe=Math.min(j,ge+z),B=Math.max(se,J-z),q=Math.min(ce,J+z);D.set(...y(Xe,J)).sub(V.set(...y(De,J))),V.set(...y(ge,q)).sub(N.set(...y(ge,B))),N.crossVectors(V,D).normalize(),E&&N.negate()}if(T.push(we[0]+R*N.x,we[1]+R*N.y,we[2]+R*N.z),C.push(N.x,N.y,N.z),I.push(...b?b(ge,J,we):[we[0]+we[1],we[2]+.37*we[1]]),F.push(typeof S=="number"?S:S(ge,J,we,N)),Te&&Z){let De=Z*H+Te,Xe=De-H;E?L.push(Xe-1,Xe,De-1,Xe,De,De-1):L.push(Xe-1,De-1,Xe,Xe,De-1,De)}})),s(_,o(T,C,I,L),{shade:F,...w})}function x(_,y,{shade:v=null,...M}={}){let E=_.map(([A,S],b)=>{let w=L=>{let[F,z]=[_[L],_[L+1]],D=Math.hypot(z[0]-F[0],z[1]-F[1]);return[(z[1]-F[1])/D,(F[0]-z[0])/D]},T=w(Math.max(0,b-1)),C=w(Math.min(_.length-2,b)),I=1+T[0]*C[0]+T[1]*C[1];return[A,S,(T[0]+C[0])/I,(T[1]+C[1])/I]}),R=new Map;for(let A=0;A<y.length-1;A++){let[S,b,w]=y[A],[T,C]=y[A+1];if(!w)continue;R.has(w)||R.set(w,[[],[],[],[],[]]);let[I,L,F,z,D]=R.get(w);for(let V=1;V<E.length;V++){let N=I.length/3,H=0;for(let[se,ce]of[E[V-1],E[V]].entries()){for(let[J,Z]of[[S,b],[T,C]])I.push(ce[0]+J*ce[2],ce[1]+J*ce[3],Z),F.push(H,J+Z),D.push(v?v(ce[0],ce[1],J,Z):1);se||(H=Math.hypot(E[V][0]-ce[0],E[V][1]-ce[1]))}let $=new Wt(...I.slice(3*N,3*N+3)),j=new Wt(...I.slice(3*N+3,3*N+6)).sub($).cross(new Wt(...I.slice(3*N+6,3*N+9)).sub($)).normalize();for(let se=0;se<4;se++)L.push(j.x,j.y,j.z);z.push(N,N+1,N+2,N+1,N+3,N+2)}}for(let[A,[S,b,w,T,C]]of R)s(A,o(S,b,w,T),{shade:C,...M})}function m(_){let y=t.frame.clone();_(1),t.frame.multiply(new ze().makeScale(-1,1,1)),_(-1),t.frame.copy(y)}function p(_,y){let v=new Oe(Rt(e),_);v.name=y;for(let M of e)M.dispose();return e=[],v}return Object.assign(t,{add:s,raw:o,block:a,lathe:c,drum:l,bolt:u,rod:f,hose:d,plate:h,patch:g,beam:x,both:m,take:p,last:()=>e[e.length-1]})}var kd=(n,e)=>ia(n.map(t=>t[0]),n.map(t=>t[e])),c1=[[6.63,.012,1.262,.01,0,.1,.016,1],[7.05,.172,1.3,.078,.012,.17,.135,1],[7.55,.365,1.36,.15,.07,.31,.235,.85],[8.05,.555,1.43,.222,.232,.47,.335,.62],[8.55,.735,1.505,.295,.43,.61,.43,.4],[9.05,.885,1.575,.352,.55,.69,.505,.24],[9.6,.965,1.64,.392,.55,.7,.545,.15],[10.3,.955,1.7,.4,.43,.63,.54,.12],[11.1,.86,1.77,.372,.295,.52,.47,.16],[11.9,.68,1.86,.312,.185,.42,.355,.3],[12.6,.44,1.965,.22,.095,.32,.23,.5],[13.28,.03,2.1,.02,.004,.2,.02,.8]],zd=c1[0].slice(1).map((n,e)=>kd(c1,e+1)),[Qs,u1]=zd;function Yn(n,e){let[t,i,r,s,o,a,c]=zd.map(u=>u(e));if(n<=Qe/2){let u=t*Math.sin(n),f=u/o;return[u,i+r*Math.cos(n)+(f<1?s*(1-f*f)**3:0),e]}let l=2*n/Qe-1;return[t*Ye(Math.sin(n),1-l,c),i-a*Ye(-Math.cos(n),l,c),e]}function f1(n,e=1){let i=new Wt,r=new Wt,s=new Wt;return(o,a)=>(i.set(...n(o+.001,a)).sub(s.set(...n(o-.001,a))),r.set(...n(o,a+.001)).sub(s.set(...n(o,a-.001))),r.cross(i).normalize().multiplyScalar(e).toArray())}var Ki=f1(Yn),d1=(n,e)=>Yn(fu(n,e),e)[0];function fu(n,e){let t=.3,i=2.7;for(let r=0;r<26;r++){let s=(t+i)/2;Yn(s,e)[1]>n?t=s:i=s}return t}var pu=[[1.3,1.79,8.98,12.14,.135],[1.72,1.852,9.16,12.12,.124],[2.24,1.905,9.39,12.08,.11],[2.82,1.945,9.63,12.04,.094],[3.4,1.995,9.86,11.99,.078],[3.94,2.08,10.1,11.93,.062],[4.4,2.22,10.37,11.83,.046],[4.74,2.42,10.68,11.7,.031],[4.93,2.64,11.02,11.56,.018],[4.985,2.83,11.36,11.44,.004]],p1=pu.map(([n,e,t,i,r],s)=>[1.24+(n-1.3)*.9,e-.43-.018*s,t+(i-t)*.22,i-.1*(i-t),r*.84]);function l1(n){let e=n[0].map((i,r)=>ia(ut(0,1,n.length-1),n.map(s=>s[r]))),t=(i,r)=>{let[s,o,a,c,l]=e.map(h=>h(r)),u=(1-Math.cos(i))/2,d=10*(.2969*Math.abs(Math.sin(i/2))-.126*u-.3516*u*u+.2843*u**3-.1036*u**4);return[s,o+(c-a)*.1*u*(1-u)+Math.sign(Math.sin(i))*l*d,a+(c-a)*u]};return t.rows=n,t}function h1(n,e,t,i,r){let s=n(0,0)[2],o=n(Qe,0)[2],a=new Map;function c(u){let f=Math.round(u*1e6);if(a.has(f))return a.get(f);let d=(1-Math.cos(u))/2,h=new Wt(...n(u,0)),g=n(-u,0)[1],x=(h.y+g)/2,m=Ye(s-t,o+i,d),p=Ye(u1(m)+e,x,fn(m,s-.1,s+1.1)),_=(b,w)=>new Wt(...Yn(fu(b,w),w)),y=fu(p+(h.y-x)*1.25+r*Math.sin(u),m),v=new Wt(...Yn(y,m)),M=new Wt(...Ki(y,m)),E=_(p,Ye(s+.4,o-.4,d)).sub(v),R=h.distanceTo(v)*1.15;E.addScaledVector(M,-E.dot(M)).normalize().multiplyScalar(R);let A=new Wt(...n(u,.004)).sub(h).normalize().multiplyScalar(R),S=[v,E,h,A];return a.set(f,S),S}function l(u,f){let[d,h,g,x]=c(u),m=f*f,p=m*f;return d.clone().multiplyScalar(2*p-3*m+1).addScaledVector(h,p-2*m+f).addScaledVector(g,3*m-2*p).addScaledVector(x,p-m).toArray()}return l.edge=u=>{let f=(u-s+t)/(o+i-s+t),d=Math.acos(1-2*ni(f,0,1));return f<=0||f>=1?Qe/2:fu(c(d)[0].y,u)},l}var UM=[pu,p1].map(n=>{let[e,t,i]=[2,3,1].map(r=>ia(n.map(s=>s[0]),n.map(s=>s[r])));return{lead:e,trail:t,rise:i,root:n[0][0],tip:n[n.length-1][0]}});function m1(n,e,t,i=.12){let r=Math.abs(n),s=1;t>6.6&&t<13.3&&e<u1(t)-.06&&(s*=fn(r,Qs(t)-i,Qs(t)+i*1.6));for(let{lead:o,trail:a,rise:c,root:l,tip:u}of UM){if(r>u+i||e>c(r)-.07)continue;let f=fn(t,o(r)-i,o(r)+i)*(1-fn(t,a(r)-i,a(r)+i));s*=1-f*fn(r,l-.9,l-.5)*(1-fn(r,u-i,u+i))}return s}function mu(n,e,t){let i=Math.max(e,0);if(n<1)return[i*n,t];if(n<3){let r=Qe/2*(2-n);return[i+t*Math.cos(r),t*Math.sin(r)]}if(n<5)return[i*(4-n),-t];if(n<7){let r=Qe/2*(n-6);return[-i-t*Math.cos(r),t*Math.sin(r)]}return[i*(n-8),t]}var ls=[0,...ut(1,3,6),4,...ut(5,7,6),8];function NM(n,e,t){n.bake=(E,R)=>{let A=m1(E.x,E.y,E.z);return[(.5+.5*fn(R.y,-1,.35))*(.62+.38*A),A]};let i=kd([[6.63,.006],[7.05,.034],[7.55,.046],[8.05,.05],[9.05,.052],[9.75,.085],[10.3,.15],[11.1,.195],[11.9,.165],[12.6,.1],[13.28,.008]],1),r=l1(pu),s=h1(r,0,.4,.24,.15),o=kd([[6.63,.55],[7.05,.72],[7.55,.92],[8.05,1.06],[8.55,1.08],[9.05,1.04],[9.6,.98],[10.3,.87],[11.1,.8],[11.9,.8],[12.6,.84],[13.28,.9]],1),a=(E,R)=>R/Math.max(Qs(E),.05),c=E=>Math.asin(Math.min(.9,i(E)/Qs(E))),l=7.74,u=9.78,f=E=>{let R=ni((E-l)/(u-l),0,1),A=Math.asin(Math.min(.95,.8*zd[4](E)/Qs(E))),S=c(E)+a(E,.016);return S+Math.max(0,A-S)*Math.pow(4*R*(1-R),Ye(1.05,.42,Math.min(1,R*1.5)))},d=[...ut(0,1,9).map(E=>6.63+(l-6.63)*E**1.35),...ut(0,1,15).map(E=>Ye(l,u,(1-Math.cos(Qe*E))/2)).slice(1),...ut(u,13.28,12).slice(1)],h=d.map(E=>Math.min(o(E),s.edge(E)-a(E,.045))),g=h.map((E,R)=>(h[Math.max(0,R-1)]+2*E+h[Math.min(h.length-1,R+1)])/4),x=E=>{let R=Math.max(1,d.findIndex(A=>A>=E));return Ye(g[R-1],g[R],(E-d[R-1])/(d[R]-d[R-1]))},m=d.filter(E=>E>=l&&E<=u);function p(E,R,A,S,b,w=d,T={}){let C=(I,L)=>Ye(A(L),S(L),I);E.patch(R,(I,L)=>Yn(C(I,L),L),b,w,{normal:(I,L)=>Ki(C(I,L),L),uv:(I,L,[F,z])=>[F+z,L],...T})}n.both(E=>{e.frame.makeScale(E,1,1);let R=C=>c(C)+a(C,.016),A=C=>C>l&&C<u?f(C)+a(C,.022)*Math.min(1,(f(C)-R(C))*12):R(C);p(n,"ivory",()=>0,c,3),p(n,"gold",c,R,1),p(n,"gold",f,A,1,m,{lift:.003}),p(n,"navy",A,x,5),p(n,"gold",x,C=>x(C)+a(C,.015),1),p(n,"ivory",C=>x(C)+a(C,.015),C=>Qe/2-a(C,.011),3),p(n,"gold",C=>Qe/2-a(C,.011),C=>Qe/2+a(C,.011),1);let S=ut(0,1,9),b=C=>Qe/2+a(C,.011),w=(C,I)=>Ye(b(I),Qe,C);E>0?p(n,"ivory",b,()=>Qe,S.length-1):HM(n,e,w,d,S);for(let[C,I,L]of[[7.38,1.02,3.1],[9.9,.98,1.5],[9.94,1.66,3.1],[11.35,.84,1.4],[12.2,.86,3.1]])n.patch("seam",Yn,ut(I,L,14),[C,C+.005],{normal:Ki,lift:.0012,fine:5});for(let[C,I,L,F]of[[10.35,11,1.9,2.35],[7.55,7.86,1.86,2.4]]){for(let z of[L,F])n.patch("seam",Yn,[z,z+a(C,.005)],ut(C,I,6),{normal:Ki,lift:.0012,fine:5});for(let z of[C,I])n.patch("seam",Yn,ut(L,F,5),[z,z+.005],{normal:Ki,lift:.0012,fine:5});for(let z of[L+.06,F-.06])for(let D of[C+.04,I-.035])n.bolt("bare",Yn(z,D),.012,.004,Ki(z,D))}p(e,"glass",R,f,7,m,{lamp:.56});let T=(C,I)=>{let L=Yn(C,I),F=Ki(C,I);return L.map((z,D)=>z-.028*F[D])};n.patch("cabin",(C,I)=>T(C*R(I),I),2,m,{flip:!0,shade:.5}),n.patch("cabin",(C,I)=>T(Ye(f(I),1.5,C),I),3,m,{flip:!0,shade:(C,I)=>.25+.75*Math.exp(-6*(I-8.42)**2)})}),e.frame.identity(),BM(n);for(let[E,R]of[pu,p1].entries()){let A=E?l1(R):r,S=f1(A,-1),b=E?h1(A,-.3,.2,.16,.085):s,w=ut(0,1,16).map(L=>1-(1-L)**1.25),T=L=>Ye(2.62,E?2.1:1.86,fn(L,.03,.4)),C=[["gold",()=>-.15,()=>.15,2],["ivory",()=>.15,T,6],["gold",T,L=>T(L)+.035,1],["navy",L=>T(L)+.035,()=>2.86,3],["gold",()=>2.86,()=>3.26,2],["ivory",()=>3.26,()=>2*Qe-.15,6]],I=C.map(([,L,F,z])=>ut(L(0),F(0),z));n.both(()=>{for(let[N,H,$,j]of C){let se=(ce,J)=>Ye(H(J),$(J),ce);n.patch(N,(ce,J)=>A(se(ce,J),J),j,w,{flip:!0,normal:(ce,J)=>S(se(ce,J),J),uv:(ce,J,[Z,,ge])=>[Z,ge]})}for(let[N,H]of[["gold",I[0]],["ivory",[...I[1],...I[2].slice(1),...I[3].slice(1)]],["gold",I[4]],["ivory",I[5]]]){let $=H.length-1,j=[H[0],H[$]].map(se=>[se,Ye(se<1?0:se>4?2*Qe:Qe,se,.06)]);n.patch(N,(se,ce)=>{let J=1-fn(ce,0,.8),Z=Ye(j[0][0],j[0][1],J),ge=Ye(j[1][0],j[1][1],J);return b(Ye(Z,ge,(se-H[0])/(H[$]-H[0])),ce)},H,4,{flip:!0,uv:(se,ce,[J,Z,ge])=>[J+Z,ge]})}let L=(N,H)=>n.patch("seam",A,N,H,{flip:!0,normal:S,lift:.0013,fine:5});for(let N of[.2,.44,.66])L(ut(.2,2.55-.5*N,6),[N,N+9e-4]),L(ut(3.3,2*Qe-.2,7),[N,N+9e-4]);L([2*Qe-2.12,2*Qe-2.112],ut(.03,.8,9));let[F,z,D,V]=R[R.length-1];n.lathe("beacon",[[0,-.05],[.012,-.03],[.016,0],[.012,.03],[0,.05]],10,{at:[F,z,(D+V)/2],axis:[0,0,1]})})}let _=[[9.98,.6,.078],[9.72,.632,.096],[9.55,.668,.124],[9.5,.69,.142],[9.53,.712,.156],[9.72,.73,.168],[10.4,.735,.172],[11.2,.7,.15],[11.85,.64,.112],[12,.622,.098],[11.98,.6,.084],[11.8,.57,.066]],y=[0,1,2].map(E=>ia(ut(0,1,_.length-1),_.map(R=>R[E]))),v=(E,R)=>{let[A,S,b]=y.map(C=>C(R)),[w,T]=mu(E,S-b,b);return[2.08+w,1.27+T,A]},M=E=>E/(_.length-1);n.both(()=>{n.patch("throat",v,ls,ut(0,M(2),5),{shade:(E,R)=>Ye(1,.05,ni(R/M(2),0,1)**.6)}),n.patch("gold",v,ls,ut(M(2),M(4.3),5)),n.patch("ivory",v,ls,ut(M(4.3),M(8),8),{uv:(E,R,[A,S,b])=>[A+S,b]}),n.patch("gold",v,ls,ut(M(8),M(10),4)),n.patch("throat",v,ls,ut(M(10),1,2),{shade:(E,R)=>ni((R-M(10))/M(1),.05,1)});for(let[E,R,A,S]of[[9.93,.52,.062,-1],[11.84,.5,.05,1]]){n.block("void",2.08,1.27,E-S*.02,1.2,A*2.5,.02);for(let b=-6;b<=6;b++)n.patch("ion",(w,T)=>[2.08+(b+S*(.4-.8*w))*R/6.4,1.27+A*1.35*(T-.5),E+S*.003],1,1,{lamp:0})}for(let E=-3;E<=3;E++)n.block("steel",2.08+E*.165,1.27,9.73,.01,.2,.22,0,{shade:.8});for(let E=0;E<6;E++)n.block("void",2.819,1.27,10.3+E*.12,.012,.13,.05,0,{spin:[.35,0,0]});n.patch("seam",(E,R)=>{let[A,S]=mu(E,.56,.1735);return[2.08+A,1.27+S,R]},ls,[10.86,10.865],{fine:5})}),Hd(n,0,8.12,1.2,.2),Hd(n,-1.95,10.55,1.12,.255),Hd(n,1.95,10.55,1.12,.255),kM(n),zM(e,t),n.bake=null}function BM(n){let e=(i,r)=>ni(.25+.9*Math.exp(-5*(r-8.62)**2-2.5*(i-1.95)**2),0,1);n.patch("cabin",(i,r)=>[i*(d1(1.55,r)-.03),1.55,r],ut(-1,1,2),ut(7.95,9.76,8),{shade:.35}),n.patch("cabin",(i,r)=>{let s=Yn(i,9.76);return[s[0]*.96,Ye(1.55,s[1]-.03,r),9.74]},ut(-1.2,1.2,12),2,{shade:.4}),n.plate("cabin",[[-.6,1.55],[.6,1.55],[.46,1.84],[0,1.9],[-.46,1.84]],.05,.012,{at:[0,0,8.36],shade:.8}),n.hose("gold",[[-.48,1.83,8.385],[-.25,1.885,8.4],[0,1.905,8.405],[.25,1.885,8.4],[.48,1.83,8.385]],.008,{steps:12,sides:5});for(let[i,r,s]of[[-.3,1.73,.06],[-.13,1.77,.07],[.05,1.775,.075],[.24,1.75,.065]])n.lathe("gold",[[s-.01,0],[s,.006],[s-.004,.016]],18,{at:[i,r,8.386],axis:[0,0,1]}),n.lathe("dial",[[s-.012,.004],[0,.004]],14,{at:[i,r,8.386],axis:[0,0,1],shade:.55});n.rod("steel",[0,1.6,8.42],[0,1.78,8.56],.018),n.hose("ivory",[[-.15,1.86,8.56],[-.15,1.78,8.57],[-.05,1.765,8.575],[.05,1.765,8.575],[.15,1.78,8.57],[.15,1.86,8.56]],.015,{steps:14});let t=(i,r)=>{let s=[[8.74,1.745],[8.8,1.77],[9,1.745],[9.12,1.76],[9.18,1.86],[9.23,2.02],[9.28,2.16],[9.29,2.2]],o=i*(s.length-1),a=Math.min(s.length-2,Math.floor(o)),c=o-a;return[r,Ye(s[a][1],s[a+1][1],c),Ye(s[a][0],s[a+1][0],c)]};n.patch("leather",(i,r)=>{let[,s,o]=t(r,i),a=Math.abs(i)**3*6;return[i,s+a*.5,o-a*1.2*r]},ut(-.23,.23,8),14,{shade:(i,r,[,s,o])=>e(s,o)*(1-.35*Math.cos(i*60)**8)}),n.block("leather",0,1.69,8.96,.44,.1,.42,.03,{shade:.45}),n.block("dark",0,1.99,9.31,.44,.44,.05,.02,{spin:[.24,0,0],shade:.4}),n.block("ivory",0,2.255,9.27,.25,.13,.075,.03,{spin:[.16,0,0],shade:.8});for(let i of[-.09,.09])n.patch("cream",(r,s)=>{let[,o,a]=t(Ye(.5,1,s),0);return[i+(r-.5)*.045+i*.12*Math.sin(3*s),o+.004,a-.014]},1,8,{shade:.85}),n.block("gold",i*1.1,1.9,9.165,.055,.035,.012,.004,{spin:[.3,0,0]})}function HM(n,e,t,i,r){let a=w=>Qe/2+.011/Qs(w),c=[1,4],l=[8.44-.145,8.44+.145],u=[...i.filter(w=>l.every(T=>Math.abs(w-T)>.02)),...l].sort((w,T)=>w-T),f=(w,T)=>Ki(t(w,T),T),d=(w,T)=>Yn(t(w,T),T),h=(w,T,[C,I])=>[C+I,T];n.patch("ivory",d,r.slice(0,c[0]+1),u,{normal:f,uv:h}),n.patch("ivory",d,r.slice(c[1]),u,{normal:f,uv:h}),n.patch("ivory",d,r.slice(c[0],c[1]+1),u.filter(w=>w<=l[0]),{normal:f,uv:h}),n.patch("ivory",d,r.slice(c[0],c[1]+1),u.filter(w=>w>=l[1]),{normal:f,uv:h});let g=(r[c[0]]+r[c[1]])/2,x=(r[c[1]]-r[c[0]])/2,m=(w,T)=>{let C=Math.cos(w),I=Math.sin(w),L=(Math.abs(C)**9+Math.abs(I)**9)**(-1/9);return[g+x*T*L*I,8.44+.145*T*L*C]},p=ut(0,2*Qe,32),_=[[.84,-.02],[.86,.008],[.93,.014],[1.02,.012],[1.1,.001]];n.patch("gold",(w,T)=>{let C=Math.min(3,Math.floor(T*4)),I=T*4-C,[L,F]=m(w,Ye(_[C][0],_[C+1][0],I)),z=f(L,F);return d(L,F).map((D,V)=>D+z[V]*Ye(_[C][1],_[C+1][1],I))},p,4,{flip:!1}),e.patch("glass",(w,T)=>d(...m(w,Math.max(.001,T*.86))),p,2,{lamp:.12,normal:(w,T)=>f(...m(w,Math.max(.001,T*.86)))});let[y,v,M,E,R]=[.1,1.235,1.5,8.44-.22,8.44+.24],A=(w,T,C)=>Ye(y,d1(T,C)-.012,w),S=(w,T,C)=>ni(1.2-1.7*Math.hypot(w-.42,T-1.46,C-8.44),.08,1),b=(w,T)=>n.patch("cabin",w,4,4,{shade:(C,I,L)=>S(...L),lamp:0,...T});b((w,T)=>[y,Ye(v,M,w),Ye(E,R,T)],{flip:!0}),b((w,T)=>{let C=Ye(E,R,T);return[A(w,v,C),v,C]}),b((w,T)=>{let C=Ye(v,M,T);return[A(w,C,E),C,E]},{flip:!0}),b((w,T)=>{let C=Ye(v,M,T);return[A(w,C,R),C,R]}),n.block("cabin",.27,M-.03,8.44,.3,.06,.4,.012,{lamp:0}),n.block("dial",.46,M-.018,8.44,.05,.01,.12,.003,{lamp:0,shade:.6}),OM(n,.4,v+.004,8.44+.02)}function OM(n,e,t,i){let r=[[0,.012,.036,.098],[0,.03,.038,.1],[.004,.052,.037,.094],[.018,.074,.035,.076],[.034,.098,.033,.056],[.042,.125,.034,.05],[.044,.16,.037,.052],[.044,.186,.039,.054]],[s,o,a,c]=[0,1,2,3].map(u=>ia(ut(0,1,7),r.map(f=>f[u])));n.patch("boot",(u,f)=>{let d=Math.max(0,-Math.cos(u))*(1-f);return[e+a(f)*Math.sin(u)*(1-.12*d),t+o(f)-.008*d,i+s(f)+c(f)*Math.cos(u)]},ut(0,2*Qe,16),ut(0,1,9),{flip:!0,lamp:0,shade:(u,f)=>.55+.45*f}),n.block("rubber",e,t+.007,i-.004,.074,.014,.198,.005,{lamp:0}),n.block("rubber",e,t+.018,i+.066,.066,.024,.06,.004,{lamp:0});let l=(u,f)=>[e+.039*Math.sin(u),t+.106+.016*(f-.5)+.012*Math.cos(u),i+.036+.058*Math.cos(u)];n.patch("leather",l,ut(0,2*Qe,14),1,{flip:!0,lamp:0}),n.lathe("gold",[[.008,0],[.014,.003],[.016,.007],[.012,.009]],12,{at:[e+.041,t+.107,i+.03],axis:[1,0,0],lamp:0})}function Hd(n,e,t,i,r){let s=!e,o=s?.1:.14,a=s?.1:.145,c=n.frame.clone();n.frame.multiply(new ze().makeTranslation(e,0,t));let l=[[r*.56,-.5],[r*.84,-.55],[r*.97,-.38],[r,-.09],[r*.97,0],[r,.09],[r*.97,.38],[r*.84,.55],[r*.56,.5]].map(([y,v])=>[y,v*o]);for(let y of[-1,1]){let v=[y*a,r,0];n.lathe("rubber",l,18,{at:v,axis:[1,0,0]}),n.lathe("silver",[[r*.57,.44*o],[r*.5,.4*o],[r*.42,.12*o],[r*.2,.2*o],[r*.17,.5*o],[0,.52*o]],14,{at:v,axis:[y,0,0]}),n.lathe("gold",[[r*.6,.43*o],[r*.57,.5*o]],16,{at:v,axis:[y,0,0]});for(let M=0;M<6;M++){let E=M*Qe/3;n.lathe("void",[[r*.06,0],[0,0]],6,{at:[v[0]+y*o*.22,r+r*.33*Math.cos(E),r*.33*Math.sin(E)],axis:[y,0,0]})}if(!s)for(let M of[-1,1])n.plate("gold",[[r*.5,0],[r*1.42,0],[r*1.42,.05],[r*.86,.14]].map(([E,R])=>[M*E,R]),.13,.008,{plane:"zy",at:v})}let u=s?.75:1;n.drum("steel",[0,r,0],.042*u,a*2-o,{axis:[1,0,0]});let f=r+(i-r)*.43;n.lathe("steel",[[0,-.075],[.05,-.07],[.066,-.02],[.066,.03],[.046,.06]].map(([y,v])=>[y*u,v]),16,{at:[0,r,0]}),n.rod("silver",[0,r+.05,0],[0,f+.02,0],.043*u,18),n.lathe("gold",[[.046,0],[.074,.004],[.078,.02],[.078,.042],[.07,.05]].map(([y,v])=>[y*u,v]),16,{at:[0,f,0]}),n.lathe("ivory",[[.068,0],[.07,.01],[.07,.19],[.082,.22],[.082,i-f]].map(([y,v])=>[y*u,v]),16,{at:[0,f+.05,0]});let d=(r+f)/2+.02,h=s?-.17:.19,g=Math.sign(h);for(let[y,v]of[[r+.03,d-.012],[f+.03,d+.012]]){let M=Math.hypot(h,v-y),E=[(y-v)/M*.022,h/M*.022];n.plate("steel",[[g*.05+E[0]*g,y+E[1]*g],[h,v+E[1]*.7*g],[h,v-E[1]*.7*g],[g*.05-E[0]*g,y-E[1]*g]],.045,.005,{plane:"zy"})}n.drum("gold",[0,d,h],.017,.075,{axis:[1,0,0],sides:10});let x=s?.5:.62;n.rod("silver",[0,f+.13,.06],[0,f+.13+(i-f)*.4,x*.62],.02*u),n.rod("steel",[0,f+.13+(i-f)*.36,x*.56],[0,i+.08,x],.03*u),n.drum("gold",[0,f+.12,.072],.024,.1,{axis:[1,0,0],sides:10}),n.hose("rubber",[[.05*u,r+.03,.03],[.1*u,r+.14,.07],[.105*u,f,.055],[.09*u,f+.2,.02],[.05,i,.02]],.008,{steps:14,sides:5});let m=s?.13:.2,p=s?.36:.42,_=s?.02:.005;n.block("void",0,i-.035+_,.1,m*2,.07,p*2,.004);for(let y=-2;y<=2;y++)n.block("bronze",0,i-.068+_,.1+y*p*.38,m*1.9,.012,.016,.002,{shade:.6});for(let y of[-1,1]){let v=[[.1-p,i+.01],[.1+p,i+.01],[.1+p*.82,i-.17],[.1-p*.78,i-.17]];n.plate("ivory",v,.014,.004,{plane:"zy",at:[y*(m+.02),0,0],spin:null}),n.plate("navy",v.map(([M,E])=>[Ye(.1,M,.86),Ye(i-.075,E,.78)]),.006,0,{plane:"zy",at:[y*(m+.011),0,0]});for(let M of[-.6,.6])n.drum("gold",[y*(m+.02),i+.004,.1+M*p],.012,.07,{axis:[0,0,1],sides:8})}if(s){n.block("steel",0,f+.16,-.075,.13,.05,.05,.01);for(let y of[-1,1])n.lathe("gold",[[.02,0],[.036,.01],[.04,.05],[.033,.052]],14,{at:[y*.042,f+.16,-.09],axis:[0,0,-1]}),n.lathe("warm",[[.034,.04],[0,.046]],12,{at:[y*.042,f+.16,-.09],axis:[0,0,-1],shade:.4})}n.frame.copy(c)}function kM(n){let t=(s,o,a=0)=>{let c=Yn(s,o),l=Ki(s,o);return[-1*(c[0]+a*l[0]),c[1]+a*l[1],o+a*l[2]]},i=(s,o,a,c,l,u,f)=>n.patch(s,(d,h)=>{let g=1+.16*Math.sin(3*d+f)+.1*Math.sin(7*d+2*f)+.05*Math.sin(13*d);return t(o+c*h*g*Math.sin(d),a+l*h*g*Math.cos(d),u)},ut(0,2*Qe,22),1,{flip:!0,normal:(d,h)=>{let[g,x,m]=Ki(o+c*h*Math.sin(d),a+l*h*Math.cos(d));return[-1*g,x,m]}});for(let[s,o,a,c,l]of[[1.36,8.17,.1,.12,1],[1.44,8.34,.05,.05,4],[1.3,8.03,.035,.05,2.6]])i("primer",s,o,a,c,.0014,l),i("bare",s,o,a*.72,c*.8,.0022,l+.3);let r=[[1.02,8.1,0],[1.04,8.1,.055],[1.06,8.14,.075],[1.09,8.32,.075],[1.1,8.36,.055],[1.1,8.37,0]].map(([s,o,a])=>t(s,o,a));n.hose("gold",r,.013,{steps:20}),n.hose("polished",[r[2],r[2].map((s,o)=>(s+r[3][o])/2),r[3]],.0136,{steps:6});for(let s of[7.94,8.22])n.plate("steel",Sc(-1*.53,1.29,.03,-1*.94,.4,.024,4),.02,.004,{at:[0,0,s]}),n.bolt("gold",[-1*.53,1.29,s+(s<8?-.01:.01)],.02,.012,[0,0,s<8?-1:1]),n.block("rubber",-1*.945,.385,s,.06,.03,.034,.006);for(let s of[.94,.55]){let o=Ye(.53,.94,(1.29-s)/.89);n.block("dark",-1*o,s,8.08,.15,.026,.26,.006),n.block("polished",-1*(o+.073),s+.003,8.08,.012,.026,.25,0);for(let a=-3;a<=3;a++)n.block("bronze",-1*(o-.008),s+.0145,8.08+a*.036,.11,.006,.01,0);n.block("bare",-1*(o+.012),s+.0148,8.075,.085,.0045,.12,0)}}function zM(n,e){let t=(i,r,s,o,a,c)=>{let[l,u,f,d]=e[i],h=(g,x)=>{let m=r+(g-.5)*o,p=s+(.5-x)*a/Math.max(.4,Qs(m));return[Yn(p,m),Ki(p,m)]};n.patch("ink",(g,x)=>{let[m,p]=h(g,x);return[c*(m[0]+.002*p[0]),m[1]+.002*p[1],m[2]]},6,3,{flip:c<0,uv:(g,x)=>[c>0?Ye(f,l,g):Ye(l,f,g),Ye(u,d,x)]})};t("ground",7.705,2.12,.2,.06,-1),t("ground",7.705,2.12,.2,.06,1),t("service",10.675,2.12,.34,.11,-1),t("service",10.675,2.12,.34,.11,1)}function Sc(n,e,t,i,r,s,o=7){let a=Math.atan2(r-e,i-n),c=Math.acos(ni((t-s)/Math.hypot(i-n,r-e),-1,1)),l=(u,f,d,h,g)=>ut(h,g,o).map(x=>[u+d*Math.cos(x),f+d*Math.sin(x)]);return[...l(n,e,t,a+c,a+2*Qe-c),...l(i,r,s,a-c,a+c)]}var js=(n,e,t,i=3)=>[[1,1],[-1,1],[-1,-1],[1,-1]].flatMap(([r,s],o)=>ut(o*Qe/2,(o+1)*Qe/2,i).map(a=>[r*(n/2-t)+t*Math.cos(a),s*(e/2-t)+t*Math.sin(a)]));function VM(n,e,t){let i=new ze().makeTranslation(4.6,0,6.5);n.frame.copy(i),e.frame.copy(i),n.bake=(h,g)=>[(.42+.58*fn(h.y,.05,.62))*(.7+.3*fn(g.y,-1,.2)),fn(h.y,.1,.8)],n.block("steel",0,.43,.1,1.18,.15,.96,.03),n.block("gold",0,.51,.1,1.1,.022,.9,.006),n.block("dark",0,.335,.1,.86,.06,.72,.02);for(let h of[-.41,.61]){n.block("rubber",0,.43,h,1.2,.1,.06,.02);for(let g of[-.42,.42])n.drum("bare",[g,.43,h+Math.sign(h)*.033],.02,.012,{axis:[0,0,1],sides:6})}let r=[[-.35,.53],[-.35,.8],[-.255,1.12],[-.16,1.2],[.42,1.2],[.545,1.1],[.565,.98],[.565,.53]];n.plate("ivory",r,.84,.022,{plane:"zy"}),n.plate("navy",[[-.13,1.19],[-.09,1.245],[.38,1.245],[.43,1.19]],.7,.014,{plane:"zy"});for(let h of[-.352,.352])n.hose("gold",[[h,1.21,-.13],[h,1.252,-.09],[h,1.252,.38],[h,1.21,.425]],.008,{steps:10});n.lathe("bronze",[[.262,0],[.262,.03],[.25,.038]],32,{at:[0,1.243,.13]}),n.lathe("gold",[[.25,.034],[.238,.05],[.224,.05]],32,{at:[0,1.243,.13]}),n.lathe("steel",[[.224,.042],[.216,.046],[.216,.1],[.2,.112],[.172,.112]],32,{at:[0,1.243,.13]}),n.lathe("gold",[[.176,.11],[.168,.122],[.156,.122]],32,{at:[0,1.243,.13]}),n.lathe("navy",[[.158,.114],[.12,.132],[.06,.14],[0,.14]],28,{at:[0,1.243,.13]}),n.lathe("gold",[[.055,.136],[.05,.16],[.035,.17],[0,.172]],16,{at:[0,1.243,.13]});for(let h=0;h<12;h++){let g=(h+.5)*Qe/6;n.bolt("bare",[.237*Math.cos(g),1.291,.13+.237*Math.sin(g)],.0105,.01)}let s=.29,o=(h,g,x)=>[h,g+x*.28,-.362+(g-.8)*.3-x*.96],a=[s,0,0];for(let[h,g]of[[.55,-.351],[1.115,-.258]])n.rod("gold",[-.42,h,g],[.42,h,g],.006,6);n.both(()=>{n.rod("gold",[.418,.56,-.349],[.418,1.11,-.262],.006,6),n.block("seam",.3,.845,-.3475,.22,.0035,.004,0,{spin:a,shade:.8})}),n.block("dark",0,.665,-.36,.56,.24,.05,.018),n.block("gold",0,.665,-.376,.53,.212,.03,.012),n.block("void",0,.665,-.386,.504,.186,.026,.008);let c=ut(-1.05,4.2,22).map(h=>[-.09+.05*Math.cos(h),.665+.05*Math.sin(h),-.403]);n.hose("power",c,.0085,{steps:20,sides:5}),n.rod("power",[-.09,.667,-.403],[-.09,.737,-.403],.0085,8);for(let h=0;h<5;h++){let g=.032+.021*h;n.block("power",-.004+h*.034,.607+g/2,-.402,.022,g,.012,0)}for(let h of[.585,.745])n.hose("polished",[[-.25,h,-.37],[-.245,h,-.44],[-.2,h,-.455],[.2,h,-.455],[.245,h,-.44],[.25,h,-.37]],.0095,{steps:14,sides:5});for(let h of[-.055,.235])n.rod("polished",[h,.585,-.455],[h,.745,-.455],.007);for(let h=0;h<5;h++)n.block("steel",0,.868+h*.031,-.346+h*.0094,.225,.008,.028,0,{spin:[-.5,0,0]});n.plate("gold",js(.262,.172,.02),.02,.005,{at:o(0,.93,.002),spin:a}),n.plate("void",js(.238,.148,.014),.02,0,{at:o(0,.93,.004),spin:a}),n.both(()=>{let h=o(.25,.965,.02);n.plate("gold",js(.21,.175,.04),.05,.008,{at:h,spin:a}),n.plate("dark",js(.17,.135,.028),.012,0,{at:o(.25,.965,.046),spin:a}),n.plate("warm",js(.145,.11,.022),.008,0,{at:o(.25,.965,.05),spin:a,shade:.8});for(let g of[-.036,.036])n.rod("bronze",o(.25+g,.89,.066),o(.25+g,1.045,.066),.0055,6);n.rod("bronze",o(.165,.968,.068),o(.335,.968,.068),.0055,6)}),n.both(()=>{n.plate("ivory",[[-.13,.53],[-.13,1.02],[-.06,1.12],[.42,1.12],[.5,1.04],[.5,.53]],.17,.02,{plane:"zy",at:[.47,0,0]}),n.plate("gold",js(.25,.3,.03),.012,0,{plane:"zy",at:[.558,.77,.33]}),n.plate("void",js(.222,.272,.022),.01,0,{plane:"zy",at:[.562,.77,.33]});for(let M=-4;M<=4;M++)for(let E of[-1,1])n.rod("bronze",[.569,.77-.128,.33+M*.024-E*.02],[.569,.77+.128,.33+M*.024+E*.02],.0032,4);for(let[M,E]of[[.6,-.08],[.6,.46],[.96,.46]])n.drum("bare",[.558,M,E],.012,.008,{axis:[1,0,0],sides:6});let h=[.6,.97,.1],g=[.6,.7,-.27];n.lathe("steel",[[.135,-.06],[.135,0],[.122,.012],[.11,.012]],24,{at:[.555,h[1],h[2]],axis:[1,0,0]}),n.plate("ivory",Sc(h[2],h[1],.098,g[2],g[1],.082),.062,.01,{plane:"zy",at:[.612,0,0]});for(let[M,E,R,A]of[[.64,...h.slice(1),.082],[.64,...g.slice(1),.068]])n.lathe("gold",[[A,-.01],[A,.012],[A*.88,.02],[A*.78,.02]],24,{at:[M,E,R],axis:[1,0,0]}),n.lathe("dark",[[A*.8,.006],[A*.66,.018],[A*.5,.018]],20,{at:[M,E,R],axis:[1,0,0]}),n.lathe("silver",[[A*.5,.01],[A*.46,.034],[A*.34,.042],[0,.042]],14,{at:[M,E,R],axis:[1,0,0]});let x=[.71,1.06,.42],m=[.71,.8,-.29],p=M=>x.map((E,R)=>Ye(E,m[R],M)),_=m.map((M,E)=>M-x[E]);n.plate("steel",Sc(x[2],x[1],.045,.4,.93,.07),.03,.005,{plane:"zy",at:[.665,0,0]}),n.block("steel",.61,.95,.41,.13,.1,.12,.012);for(let M of[x,m])n.drum("silver",M,.024,.125,{axis:[1,0,0],sides:12});n.plate("steel",Sc(m[2],m[1],.042,g[2],g[1],.06),.026,.005,{plane:"zy",at:[.668,0,0]}),n.drum("steel",p(.05),.036,.07,{axis:_,sides:14}),n.rod("ivory",p(.1),p(.58),.046,18);for(let[M,E]of[[.1,.05],[.33,.05],[.58,.052]])n.drum("gold",p(M),E,.024,{axis:_,sides:14});n.hose("rubber",[p(.6),p(.7),p(.79)],.036,{steps:14,sides:10,swell:(M,E)=>(E%2?.74:1.06)*(1-.22*M)}),n.rod("silver",p(.78),p(.97),.021,12),n.drum("steel",p(.97),.036,.05,{axis:_,sides:12}),n.block("steel",.575,.7,-.335,.11,.12,.13,.014),n.hose("rubber",[[.57,.7,-.36],[.535,.7,-.43],[.47,.7,-.475]],.062,{steps:10,sides:10,swell:(M,E)=>E%2?.82:1.04}),n.block("steel",.425,.7,-.5,.11,.17,.13,.016),n.lathe("gold",[[.052,-.006],[.052,.012],[.044,.02],[.03,.02]],18,{at:[.425,.7,-.565],axis:[0,0,-1]}),n.lathe("dark",[[.034,.006],[.02,.03],[0,.032]],12,{at:[.425,.7,-.565],axis:[0,0,-1]});for(let M of[-1,1]){let E=[[.425,.028],[.445,.075],[.43,.13],[.37,.175],[.225,.185],[.145,.155],[.118,.1],[.128,.058],[.17,.058],[.187,.098],[.24,.118],[.315,.112],[.35,.07],[.36,.028]].map(([R,A])=>[R,.7+M*A]);n.plate("silver",E,.062,.008,{at:[0,0,-.55]}),n.plate("ivory",[[.405,.1],[.36,.145],[.235,.158],[.225,.14],[.33,.13],[.385,.085]].map(([R,A])=>[R,.7+M*A]),.066,0,{at:[0,0,-.55]}),n.block("rubber",.149,.7+M*.051,-.55,.044,.02,.058,.004);for(let R=0;R<5;R++)n.block("rubber",.205+R*.028,.7+M*(.104+.006*Math.sin(R*.8)),-.55,.017,.018,.058,.003,{spin:[0,0,M*.7]});for(let[R,A,S]of[[.405,.07,.018],[.19,.15,.011]])n.drum("bronze",[R,.7+M*A,-.55],S,.084,{axis:[0,0,1],sides:10});n.rod("silver",[.452,.7+M*.03,-.485],[.43,.7+M*.11,-.515],.011,8)}let y=[[[.33,1.222,.38],[.33,1.33,.38],[.47,1.39,.33],[.66,1.33,.24],[.7,1.17,.22],[.71,1.04,.23]],[[.33,1.222,.24],[.33,1.32,.23],[.46,1.36,.12],[.55,1.24,-.1],[.56,1,-.3],[.505,.87,-.42],[.44,.84,-.47],[.425,.775,-.49]]];for(let M of y){n.hose("rubber",M,.0165,{steps:20,sides:6});for(let[E,R]of[[M[0],M[1]],[M.at(-1),M.at(-2)]]){let A=R.map((w,T)=>w-E[T]),S=Math.hypot(...A),b=w=>E.map((T,C)=>T+A[C]/S*w);n.drum("gold",b(.012),.027,.024,{axis:A,sides:6}),n.drum("silver",b(.036),.021,.03,{axis:A,sides:8})}}let v=[[.4,1.11,-.02],[.4,1.2,-.02],[.42,1.29,0],[.43,1.31,.06],[.43,1.31,.42],[.42,1.29,.48],[.4,1.2,.5],[.4,1.11,.5]];n.hose("gold",v,.0175,{steps:18,sides:6}),n.hose("rubber",[[.43,1.31,.12],[.43,1.31,.24],[.43,1.31,.36]],.0215,{steps:8,sides:8});for(let M of[-.22,.44]){n.lathe("gold",[[.052,0],[.06,.012],[.06,.03],[.045,.04]],16,{at:[.5,.32,M]}),n.block("steel",.5,.31,M+.02,.135,.022,.12,.008);for(let E of[-1,1])n.plate("steel",Sc(M+.02,.3,.032,M+.05,.158,.036,3),.014,0,{plane:"zy",at:[.5+E*.062,0,0]});n.lathe("rubber",[[.09,-.046],[.138,-.05],[.156,-.022],[.151,-.006],[.151,.006],[.156,.022],[.138,.05],[.09,.046]],16,{at:[.5,.158,M+.05],axis:[1,0,0]});for(let E of[-1,1])n.lathe("bronze",[[.093,.038],[.075,.03],[0,.034]],14,{at:[.5,.158,M+.05],axis:[E,0,0]});n.drum("gold",[.5,.158,M+.05],.017,.16,{axis:[1,0,0],sides:10})}});let[l,u,f,d]=t.tug;n.block("gold",...o(0,1.066,.004),.3,.056,.014,.004,{spin:a}),e.add("ink",new vt(.29,.046),{matrix:new ze().makeRotationY(Qe),spin:a,at:o(0,1.066,.0125)}),gu(e,l,u,f,d),n.bake=null,n.frame.identity(),e.frame.identity()}function gu(n,e,t,i,r){let{uv:s}=n.last().attributes;for(let o=0;o<s.count;o++)s.setXY(o,Ye(e,i,s.getX(o)),Ye(t,r,s.getY(o)))}function GM(n,e,t){let i=new ze().makeTranslation(-6,0,6.6);n.frame.copy(i),e.frame.copy(i),n.bake=(o,a)=>[(.4+.6*fn(o.y,.1,1))*(.72+.28*fn(a.y,-1,.3)),1],n.block("steel",0,.1,0,1.56,.2,1.36,.02),n.block("gold",0,.2,0,1.5,.014,1.3,.004),n.block("steel",0,.204,0,1.45,.012,1.25,0,{shade:.6});for(let o=-6;o<=6;o++)n.block("dark",o*.11,.211,-.5,.07,.008,.28,.002);n.both(()=>{for(let o of[-.6,.6])n.block("steel",.735,1.2,o,.07,2,.075,.01),n.block("gold",.735,.25,o,.1,.09,.1,.01),n.plate("steel",[[0,0],[-.17,0],[0,-.17]],.02,.003,{at:[.71,2.14,o]});for(let o of[.55,2.18])n.block("steel",.735,o,0,.055,.06,1.2,.008);n.rod("gold",[.72,1.02,-.56],[.72,1.02,.56],.02)});for(let o of[-.6,.6])n.block("steel",0,2.18,o,1.54,.075,.08,.01);n.rod("gold",[-.7,2.03,.3],[.7,2.03,.3],.034,16);for(let[o,a]of[-.48,0,.48].entries()){let c=[[.21,.2,.17],[.23,.205,.175],[.9,.205,.175],[1.36,.205,.175],[1.45,.19,.16],[1.52,.14,.112],[1.545,.05,.045],[1.55,.001,.001]],l=[0,1,2].map(v=>ia(ut(0,1,c.length-1),c.map(M=>M[v]))),u=(v,M)=>{let E=Math.max(l[1](M),.001),R=Math.max(l[2](M),.001),[A,S]=mu(v,E-.11,.11);return[a+A,l[0](M),.02+S*R/.11]};n.patch("navy",u,ls,[0,1,2,3,3.5,4,4.5,5,5.5,6,7].map(v=>v/7),{flip:!0,uv:(v,M,[E,R,A])=>[E+A,R]});for(let v of[.33,1.3])n.patch("gold",(M,E)=>{let[R,A]=mu(M,.098,.114+.008*Math.sin(Qe*E));return[a+R,v+(E-.5)*.024,.02+A*1.57]},ls,3,{flip:!0});let f=[a,1.74,-.3],d=[0,0,-1];n.rod("bronze",[a,1.53,.02],[a,1.74,.02],.036,14),n.drum("gold",[a,1.565,.02],.052,.035),n.lathe("bronze",[[0,-.36],[.05,-.36],[.06,-.3],[.09,-.12],[.13,-.06],[.138,0]],20,{at:f,axis:d}),n.lathe("gold",[[.138,-.005],[.156,.004],[.162,.022],[.156,.042],[.14,.05],[.125,.036]],36,{at:f,axis:d}),n.lathe("dark",[[.126,.042],[.118,-.012]],28,{at:f,axis:d,shade:.55}),e.lathe("glass",[[.127,.04],[.085,.056],[0,.064]],24,{at:f,axis:d,lamp:.035}),n.lathe("cream",[[.119,-.012],[0,-.012]],28,{at:f,axis:d,shade:.8}),e.add("ink",new zi(.117,32).rotateY(Qe),{at:[a,1.74,-.2895]}),gu(e,...t.dial);let h=[.72,-2.2,.35][o],g=v=>[a+v*Math.sin(h),1.74+v*Math.cos(h),-.312];n.rod("void",g(-.03),g(.088),.0032,5),n.drum("gold",[a,1.74,-.313],.011,.014,{axis:d,sides:12}),n.hose("bronze",[[a+.1,1.7,-.14],[a+.15,1.62,-.1],[a+.16,1.5,-.06],[a+.15,1.4,0]],.011,{steps:8,sides:5});let x=a-.11,m=[.24,.03,.17][o];for(let v of[.93,1.235])n.drum("gold",[x,v,-.185],.027,.04,{sides:12}),n.rod("gold",[x,v,-.185],[x,v,-.13],.014,8);n.rod("void",[x,.945,-.176],[x,1.22,-.176],.009,6),n.rod("fuel",[x,.945,-.187],[x,.945+m,-.187],.0115,8,{shade:.8}),e.rod("glass",[x,.945,-.187],[x,1.22,-.187],.018,10,{lamp:.14});let p=a+.075;n.patch("primer",(v,M)=>[p+.012+.085*M*(1+.13*Math.sin(4*v+o))*Math.sin(v),1.06+.15*M*(1+.1*Math.sin(5*v+2*o))*Math.cos(v),-.1575],ut(0,2*Qe,22),1),n.patch("bare",(v,M)=>[p+.015+.055*M*(1+.16*Math.sin(3*v+o))*Math.sin(v),1.08+.1*M*(1+.12*Math.sin(5*v+o))*Math.cos(v),-.1585],ut(0,2*Qe,22),1),n.block("dark",p,.955,-.2,.09,.09,.09,.012),n.lathe("gold",[[.03,0],[.046,.05],[.05,.06],[.043,.062]],14,{at:[p,.945,-.21],axis:[0,1,-.28]}),n.hose("silver",[[p,.95,-.215],[p,1.03,-.24],[p,1.1,-.262],[p,1.15,-.29]],.0185,{steps:6,sides:8}),n.hose("steel",[[p,1.1,-.262],[p,1.155,-.292],[p,1.18,-.34],[p,1.165,-.4]],.031,{steps:9,sides:8,swell:v=>1.05-.25*Math.abs(v-.45)}),n.hose("gold",[[p,1.1,-.29],[p,1.075,-.33],[p,1.085,-.385],[p,1.14,-.405]],.0065,{steps:9,sides:4}),n.hose("bronze",[[p,1.14,-.315],[p,1.115,-.34],[p,1.115,-.375]],.0075,{steps:8,sides:5});let _=[.33,.29,.34][o],y=[[p,1.155,-.41],[p+.01,1.06,-.46],[p+.025,.72,-.47],[p+.02,_+.03,-.44],[p-.05,_-.035,-.4],[p-.14,_+.02,-.36],[p-.185,.47,-.29],[p-.185,.56,-.2],[p-.185,.57,-.155]];n.hose("rubber",y,.0195,{steps:28,sides:6});for(let[v,M]of[[y[0],[0,-1,-.3]],[y[8],[0,0,-1]]])n.drum("gold",v,.031,.032,{axis:M,sides:6}),n.drum("silver",v.map((E,R)=>E+M[R]*.03),.026,.036,{axis:M,sides:9})}n.block("gold",0,1.42,-.6,1.42,.024,.03,.005),n.block("gold",0,1.42,-.622,.56,.102,.02,.005),e.add("ink",new vt(.54,.084),{matrix:new ze().makeRotationY(Qe),at:[0,1.42,-.6335]}),gu(e,...t.fuel);let r=(o,a)=>[.03+(o-.5)*.062,.925-a*.115+.006*Math.sin(6*o),-.44+.02*a*a+.01*o];n.patch("cream",r,3,5,{lamp:.9}),n.patch("cream",r,3,5,{flip:!0}),n.hose("bronze",[[.03,.92,-.44],[.045,.99,-.42],[.07,1.075,-.35]],.0022,{steps:8,sides:4});for(let o=0;o<4;o++)n.block("seam",.034,.885-o*.018,-.4395+.002*o,.044-.012*(o===3),.0024,.002,5e-4);let s=[.7,1.62,-.655];n.block("dark",s[0],s[1],s[2]+.012,.1,.17,.03,.01);for(let o=-2;o<=2;o++)n.block("void",s[0],s[1]+.035+o*.013,s[2]-.004,.06,.005,.006,.001);n.drum("dial",[s[0],s[1]-.045,s[2]-.004],.0085,.01,{axis:[0,0,1],sides:12}),n.hose("gold",[[s[0],s[1]-.1,s[2]+.02],[s[0],s[1]-.115,s[2]-.01],[s[0],s[1]-.1,s[2]-.02]],.006,{steps:8}),n.lathe("dark",[[0,-.05],[.017,-.046],[.02,-.01],[.026,.012],[.032,.03],[.032,.05]],18,{at:[s[0],s[1]-.16,s[2]+.005],axis:[0,1,-.15]}),n.lathe("silver",[[.032,.046],[.033,.062],[.024,.078],[0,.084]],18,{at:[s[0],s[1]-.16,s[2]+.005],axis:[0,1,-.15]}),n.hose("rubber",ut(0,1,84).map(o=>{let a=[Ye(s[0],.725,o),Ye(s[1]-.212,.72,o)-.13*Math.sin(Qe*o),Ye(s[2]+.01,-.63,o)],c=o*2*Qe*15;return[a[0]+.013*Math.cos(c),a[1],a[2]+.013*Math.sin(c)-.012]}),.0036,{steps:112,sides:3}),n.plate("steel",[[-.7,2.08],[-.6,2.14],[-.56,2.14],[-.56,2.08]],1.24,.005,{plane:"zy"}),n.block("warm",0,2.083,-.625,1.1,.014,.05,.004,{shade:.55}),n.bake=null,n.frame.identity(),e.frame.identity()}var cs=[5.25,7,8.75,10.5,12.25],Od=n=>[[7.77,0],[7.77,2.3],[7.3-.34*n,3.45-.05*n],[6.95-.62*n,4.32-.16*n],[6-.75*n,4.8-.24*n],[1.95-.1*n,5.95-.5*n],[0,5.95-.5*n]];function WM(n,e,t){n.block("wall",0,3.15,14.12,16.2,6.3,.18,0,{shade:.2}),n.block("wall",0,6.39,9,16.2,.18,10.2,0,{shade:.28}),n.both(()=>{n.block("wall",8.09,3.15,9,.18,6.3,10.2,0,{shade:.3});for(let[x,m]of cs.entries()){let p=Od(x/(cs.length-1)),_=(A,S,b)=>(.34+.66*fn(S,7.5,1.2))*(1-.35*fn(b,.1,.5)),y=[[.52,-.1,"web"],[.18,-.1,"web"],[.18,-.21,"steel"],[.045,-.21,"gold"],[.02,-.21,"gold"],[0,-.19,"steel"],[0,-.06,"gold"],[0,-.045,"void"],[0,.045,"gold"],[0,.06,"steel"],[0,.19,"gold"],[.02,.21,"gold"],[.045,.21,"steel"],[.18,.21,"web"],[.18,.1,"web"],[.52,.1]];n.beam(p,y,{shade:_,at:[0,0,m],lamp:.02});for(let A of[2,3,4]){let[S,b]=p[A];n.bolt("bronze",[S+.11,b+.06,m-.21],.045,.02,[0,0,-1],{shade:.7})}if(n.block("steel",7.69,.62,m,.16,1.24,.5,.03,{shade:.75,lamp:.15}),n.block("gold",7.608,1.2,m,.012,.03,.44,.002,{shade:.8}),n.block("void",7.606,.74,m,.012,.62,.13,.002),n.block("service",7.601,.74,m,.012,.54,.045,.003),n.block("gold",7.6,.74,m,.016,.02,.14,.002),x===cs.length-1)continue;let v=m+.875,M=A=>1.1*Math.exp(-Math.abs(A-2.55)*1.25);n.patch("panel",(A,S)=>[7.93,Ye(.46,2.72,A),v+(S-.5)*1.3],6,4,{shade:(A,S)=>.35+.4*A,lamp:.5,uv:(A,S,[,b,w])=>[w,b]});let{tone:E}=n.last().attributes,{position:R}=n.last().attributes;for(let A=0;A<E.count;A++){let S=1-Math.min(1,Math.abs(R.getZ(A)-v)/.72)**2*.65;E.array[4*A+2]=255*ni(M(R.getY(A))*S,0,1)}for(let A of[-.68,.68])n.block("steel",7.92,1.6,v+A,.07,2.3,.07,0,{shade:.5,lamp:.12});for(let A of[-.44,.44])n.block("bronze",7.922,1.45,v+A,.012,1.5,.014,.002,{shade:.8,lamp:.4});n.block("void",7.925,1.02,v,.012,.26,.52,0);for(let A=0;A<5;A++)n.block("steel",7.918,.93+A*.046,v,.014,.012,.5,.002,{shade:.8,lamp:.3});n.block("steel",7.52,2.86,v,.84,.1,1.36,0,{shade:.6}),n.block("gold",7.095,2.88,v,.014,.035,1.34,.003,{shade:.9}),n.block("dark",7.5,2.79,v,.5,.05,.9,0,{shade:.6}),n.block("service",7.5,2.762,v,.07,.012,.62,.003);for(let A of[-.62,-.31,0,.31,.62])n.rod("gold",[7.12,2.9,v+A],[7.12,3.36,v+A],.011,4,{shade:.8});for(let A of[3.12,3.36])n.rod("gold",[7.12,A,v-.69],[7.12,A,v+.69],A>3.2?.017:.009,6,{shade:.9});for(let A of[-.4,.4])n.plate("steel",[[7.95,2.8],[7.2,2.8],[7.95,2.4]],.035,.004,{at:[0,0,v+A],shade:.5,lamp:.2})}n.block("steel",7.88,.225,9,.22,.45,9.7,.012,{shade:.55}),n.block("gold",7.77,.44,9,.012,.022,9.7,.003,{shade:.8});for(let x of[.7,.96])n.rod("gold",[7.8,x,4.3],[7.8,x,13.7],.014,8,{shade:.7,lamp:.1});let h=44;((x,m)=>n.patch("wall",(p,_)=>[Math.round(p*h*2)%2?7.99:7.9,Ye(x,m,_),Ye(4.2,13.95,p)],h*2,2,{shade:(p,_)=>(Math.round(p*h*2)%2?.12:.75)*(1-.8*_),normal:()=>[-.94,0,-.34],flip:!0}))(2.95,6.2);for(let x=0;x<cs.length-1;x++){let m=Od(x/4),p=Od((x+1)/4);for(let _ of[3,4,5]){let y=_===5?.3:.26;n.rod(_===4?"steel":"dark",[m[_][0]+.1,m[_][1]+y,cs[x]],[p[_][0]+.1,p[_][1]+y,cs[x+1]],_===4?.045:.07,6,{shade:.6})}n.rod("bronze",[m[5][0]-.7,m[5][1]+.22,cs[x]],[p[5][0]-.7,p[5][1]+.22,cs[x+1]],.022,6,{shade:.7})}});let i=44,r=5.6,s=h=>1.25*Math.exp(-h*.95);n.patch("wall",(h,g)=>{let x=Math.round(h*i*2);return[Ye(-r,r,h),Ye(.02,5.9,g),x%2?14.02:13.93]},i*2,[0,.06,.14,.25,.4,.6,1],{normal:h=>{let g=Math.round(h*i*2)%2?.3:-.3;return[g,0,-Math.sqrt(1-g*g)]},shade:(h,g)=>(Math.round(h*i*2)%2?.2:.9)*(1-.72*g)});{let{tone:h,position:g}=n.last().attributes;for(let x=0;x<h.count;x++)h.array[4*x+2]=255*ni(s(g.getY(x)),0,1)*(h.array[4*x+1]>60?1:.3)}let o=(h,g)=>[[h,-.02,g],[h*.6,-.034,g],[-h*.6,-.034,g],[-h,-.02]],a=(h,g)=>.55+.45*Math.exp(-g*.5);n.both(()=>{for(let[g,x]of[[.022,[[.12,.1],[.12,3.05],[.46,3.4],[.46,3.75],[.9,4.06],[3.95,4.06]]],[.014,[[.27,.1],[.27,2.55],[.8,3.05],[.8,3.42],[1.22,3.72],[3.7,3.72],[4.5,3],[4.5,.1]]],[.014,[[.42,.1],[.42,2.1],[1.14,2.75],[1.14,3.1],[1.5,3.4],[3.45,3.4],[4.16,2.76],[4.16,.1]]],[.026,[[4.85,.1],[4.85,3.2],[3.95,4.06]]]])n.beam(x,o(g,"inlay"),{at:[0,0,13.92],shade:a,lamp:.25});let h=[[5.35,0],[5.35,3.5],[4.3,4.5],[1.75,4.98],[0,4.98]];n.beam(h,[[.62,-.02,"web"],[.2,-.02,"web"],[.2,-.1,"steel"],[.03,-.1,"inlay"],[0,-.075,"steel"],[0,.2]],{at:[0,0,13.84],shade:(g,x)=>.3+.5*fn(x,6,.5),lamp:.1}),n.block("wall",6.9,2.9,13.93,2.3,5.8,.06,.01,{shade:.25});for(let g=0;g<4;g++)n.block("steel",1+g*1.18,.17,13.86,.78,.16,.1,.012,{shade:.6}),n.block("service",1+g*1.18,.18,13.806,.5,.035,.012,.003);n.block("inlay",2.72,.3,13.86,5.2,.02,.06,.004,{shade:.9})});let c=5.4,l=13.72,u=(h,g)=>ut(0,16,16).slice(0,-1).map(x=>{let m=x*Qe/8,p=g*(x%2?.765:1);return[h+p*Math.cos(m),c+p*Math.sin(m)]});n.plate("navy",[[-1.86,5.05],[1.86,5.05],[2.16,5.4],[1.86,5.76],[-1.86,5.76],[-2.16,5.4]],.06,.012,{at:[0,0,l+.06],shade:.85});let f=(h,g)=>{let x=[...h,h[0],h[1]];n.beam(x,[[g,0,"gold"],[g*.3,-.022,"gold"],[-g,0]],{at:[0,0,l+.022]})};f([[-1.86,5.05],[1.86,5.05],[2.16,5.4],[1.86,5.76],[-1.86,5.76],[-2.16,5.4]],.02);for(let h of[-1.24,0,1.24])f(u(h,.345),.02),f(u(h,.2),.011);for(let h of[-.62,.62])for(let g of[-1,1])n.beam([[h-.275,c+g*.12],[h-.13,c],[h,c+g*.13],[h+.13,c],[h+.275,c+g*.12]],[[.013,0,"gold"],[0,-.018,"gold"],[-.013,0]],{at:[0,0,l+.02]});n.block("gold",0,4.68,13.74,2.36,.3,.06,.014),n.block("dark",0,4.68,13.71,2.3,.245,.02,.006),e.add("ink",new vt(2.2,.2),{matrix:new ze().makeRotationY(Qe),at:[0,4.68,13.697]}),gu(e,...t.sign);let d=(h,g)=>ut(0,4,4).map(x=>[h*Math.cos(x*Qe/2+g),h*Math.sin(x*Qe/2+g)]);for(let h of[0,Qe/4])for(let[g,x,m,p,_]of[["gold",.9,1,.05,5.12],["work",.925,.975,.012,5.09]]){let y=d(m*1.05,h),v=d(x*1.05,h);for(let M=0;M<4;M++){let E=[y[M],y[M+1],v[M+1],v[M]];n.plate(g,E,p,.002,{plane:"xz",at:[0,_+(h?.003:0),8.9],lamp:0})}}for(let[h,g]of[[.74,.74],[-.74,.74],[.74,-.74],[-.74,-.74]])n.rod("bronze",[h,5.13,8.9+g],[h*.8,6.3,8.9+g*.8],.012,6)}function XM(n){let a=new Uint8Array(196608),c=(f,d)=>1-fn(f,0,d);for(let f=0;f<256;f++)for(let d=0;d<384;d++){let h=Ye(-7.6,7.6,(d+.5)/384),g=Ye(4.3,13.75,(f+.5)/256),x=1-fn(Math.hypot(h/5.1,(g-9.4)/4.1),.34,1),m=.22+.78*m1(h*.97,.1,9.4+(g-9.4)*.97,.26);for(let[y,v,M]of[[0,8.12,.34],[-1.95,10.55,.46],[1.95,10.55,.46],[-.95,8.18,.3]])m*=1-.8*c(Math.hypot(h-y,g-v),M);for(let[y,v,M,E]of[[4.6,6.6,.56,.42],[-6,6.6,.74,.62]])m*=1-.9*c(Math.hypot(Math.max(0,Math.abs(h-y)-M),Math.max(0,Math.abs(g-v)-E)),.42);let p=Math.max(c(Math.hypot(h-4.6,g-5.3),1.7)*.4,c(Math.hypot(h+6,g-5.5),1.5)*.34),_=2*(f*384+d);a[_]=255*ni(Math.max(x,p),0,1),a[_+1]=255*ni(m,0,1)}let l=new Zt(a,384,256,jr);l.magFilter=l.minFilter=St,l.needsUpdate=!0;let u=new Oe(new vt(7.6- -7.6,13.75-4.3).rotateX(-Qe/2),new yt({transparent:!0,depthWrite:!1,toneMapped:!1,blending:Uo,blendSrc:kl,blendDst:Ol,uniforms:{map:{value:l},power:n.power},vertexShader:`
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
      }`}));return u.position.set((-7.6+7.6)/2,.016,(4.3+13.75)/2),u.name="Hangar deck light",u}function qM(){let n=document.createElement("canvas");n.width=n.height=1024;let e=n.getContext("2d"),t={};function i(a,c,l,u,f,d){t[a]=[c/1024,1-(l+f)/1024,(c+u)/1024,1-l/1024],e&&(e.save(),e.beginPath(),e.rect(c,l,u,f),e.clip(),e.translate(c,l),d(u,f),e.restore())}function r(a,c,l,u,f,d=600,h=0){e.font=d+" "+u+"px sans-serif",e.fillStyle=f,e.textBaseline="middle",e.textAlign="center";let g=[...a].reduce((m,p)=>m+e.measureText(p).width+h,-h),x=c-g/2;for(let m of a){let p=e.measureText(m).width;e.fillText(m,x+p/2,l),x+=p+h}}let s=a=>(c,l)=>{e.fillStyle="#0b1d38",e.fillRect(0,0,c,l),e.strokeStyle="#c9924f",e.lineWidth=3,e.strokeRect(6,6,c-12,l-12),r(a,c/2,l*.53,l*.5,"#f3dfba",600,l*.06)};i("sign",0,0,1024,93,(a,c)=>r("BAY  03    /    SURVEY",a/2,c*.54,66,"#ffe0ab",600,9)),i("tug",0,100,620,96,s("TUG   /   02")),i("fuel",0,204,620,96,s("FUEL   /   06")),i("ground",0,310,320,96,(a,c)=>{r("GROUND POWER",a/2,c*.34,33,"#22344fd8",600,2),r("28 V",a/2,c*.76,28,"#22344fd8",600,3)}),i("service",330,310,400,130,(a,c)=>{e.strokeStyle="#22344fc8",e.lineWidth=3,e.strokeRect(5,5,a-10,c-10),r("SERVICE PANEL",a/2,c*.32,36,"#22344fd8",600,2),r("QUARTER TURN TO OPEN",a/2,c*.7,23,"#22344fd8",500,2)}),i("dial",0,450,512,512,a=>{e.translate(a/2,a/2),e.strokeStyle="#3c2a1c",e.lineWidth=2.5,e.beginPath(),e.arc(0,0,178,.75*Qe,2.25*Qe),e.stroke();for(let l=0;l<=40;l++){let u=(-.75+1.5*l/40)*Qe,f=l%5===0;e.lineWidth=f?8:3,e.beginPath(),e.moveTo(214*Math.sin(u),-214*Math.cos(u)),e.lineTo((f?172:193)*Math.sin(u),-(f?172:193)*Math.cos(u)),e.stroke()}e.lineWidth=11,e.strokeStyle="#a5562c",e.beginPath(),e.arc(0,0,150,.75*Qe,.92*Qe),e.stroke();let c=e.createRadialGradient(0,0,130,0,0,256);c.addColorStop(0,"#6b431c00"),c.addColorStop(1,"#6b431c88"),e.fillStyle=c,e.fillRect(-a/2,-a/2,a,a)});let o=new di(n);return o.colorSpace=Ut,o.anisotropy=4,{sheet:o,art:t}}function g1(n){let e=s1({ivory:[15128766,0,.34,0,.3],navy:[729415,.15,.22,0,.3],gold:[14918487,.8,.27,.2],inlay:[13011528,.8,.44,.3],polished:[16766354,.9,.16,.1],bronze:[9656114,.74,.38,.32],silver:[13028048,.9,.23,.24],steel:[5265510,.72,.38,.38],dark:[1843756,.45,.5,.3],web:[2765378,.6,.42,.45],wall:[1845824,.4,.5,.4],panel:[1321546,.25,.42,.25],void:[197896,0,.9],throat:[1924472,.3,.5,0,0,.75],rubber:[1514016,0,.82],seam:[7035461,.2,.6],bare:[11840672,.75,.38,.5],primer:[9146236,.1,.62],cream:[15325364,0,.72],leather:[7618591,0,.48,0,.1,.3],cabin:[1780290,.1,.7,0,0,.3],boot:[4860952,0,.46,0,.1,.22],service:[16751166,0,.4,0,0,3],warm:[16765594,0,.4,0,0,2.4],work:[16773334,0,.4,0,0,3.2],dial:[16758629,0,.4,0,0,1.7],ion:[8381695,0,.4,0,0,2.4],beacon:[16771528,0,.3,0,0,1.4],power:[12186111,0,.4,0,0,1.2],fuel:[15184474,0,.35,0,0,.3]}),{sheet:t,art:i}=qM(),r=s1({glass:[795206,.3,.06],ink:[16777215,.05,.5,0,1]}),s={sunrise:{value:1},service:{value:1},power:{value:1}},o={value:new Le(15128766)};function a(_,y,v,M){return{lampAt:{value:new Wt(..._)},lampTint:{value:new Le(...y)},lampCone:{value:new be(...v)},baked:{value:new be(...M)},sunrise:s.sunrise,service:s.service,seamGround:o}}let c=[a([0,5.1,8.7],[2.1,1.76,1.32],[.42,.74],[1,0]),a([4.2,3.9,4.4],[1.9,1.6,1.2],[.3,.7],[1,0]),a([-6.1,3.7,4.7],[1.6,1.36,1.05],[.3,.7],[1,0]),a([0,5.1,8.9],[1.9,1.75,1.55],[-.25,.85],[0,1]),a([0,5.1,8.4],[4.2,3.5,2.6],[.2,.7],[0,0])],l=c.map(_=>_.lampTint.value.clone()),u=a1(e),f=a1(r),d=(_,y,v)=>{_(u,f,i),n.add(u.take(o1(e,c[y],{bay:!0}),"Hangar "+v))};d(NM,0,"aircraft"),d(VM,1,"rover"),d(GM,2,"pumps"),d(WM,3,"frames"),n.add(f.take(o1(r,c[4],{bay:!0,overlay:t}),"Hangar glazing and labels")),n.add(XM(s));let{slot:h,paint:g}=e,x=new Le(16751166),m=new Le(16730658),p=new Le;return{update(_,y){let{dawn:v=.5,alert:M=0}=y??{};s.sunrise.value=v<.5?Ye(.06,1,v*2):Ye(1,2.1,v*2-1),s.service.value=1-.8*M,s.power.value=1-.72*M,c.forEach((E,R)=>E.lampTint.value.copy(l[R]).multiplyScalar(1-(R===1?.35:.74)*M)),p.copy(x).lerp(m,M),g[h.service].set(p.r,p.g,p.b,Ye(3,1.1,M)),g[h.work].w=Ye(3.2,.35,M),g[h.warm].w=Ye(2.4,.9,M),g[h.power].w=Ye(1.1,4.2,M),g[h.beacon].w=1.3+.5*Math.sin(_*.9)}}}var ra=6.3,Vd=Math.PI*2;function YM(){return new yt({transparent:!0,depthWrite:!1,side:rn,forceSinglePass:!0,uniforms:{clock:{value:0},flash:{value:0}},vertexShader:`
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
      }`})}function ZM(){let n=document.createElement("canvas");n.width=768,n.height=320;let e=n.getContext("2d");if(!e)throw new Error("Could not draw lockdown notice");e.fillStyle="#060e1a",e.fillRect(0,0,768,320),e.fillStyle="#ed4325",e.fillRect(0,0,768,10),e.fillRect(0,310,768,10),e.fillStyle="#ffad57",e.lineWidth=11,e.lineJoin="round",e.strokeStyle=e.fillStyle,e.beginPath(),e.moveTo(98,37),e.lineTo(158,140),e.lineTo(38,140),e.closePath(),e.stroke(),e.fillRect(91,76,14,29),e.fillRect(91,112,14,13),e.textBaseline="middle",e.textAlign="center",e.font="bold 119px Arial, sans-serif",e.fillText("VESPER",458,99,540),e.fillStyle="#ffebcd",e.fillText("LAB SEALED",384,239,708);let t=new di(n);return t.colorSpace=Ut,t.anisotropy=4,new Jt({map:t,toneMapped:!1})}function $M(){return new yt({uniforms:{gaze:{value:0},flash:{value:0}},vertexShader:`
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
      }`})}function KM(){let n=[],t=Vd/10;for(let i=0;i<10;i++){let r=new vt(1,1,8,12),s=r.attributes.position;for(let o=0;o<s.count;o++){let a=s.getX(o)+.5,c=s.getY(o)+.5,l=t*(i-1.025*a)+.78*(1-c)**2,u=.253+.146*c,f=.047+.037*c+.024*a+.006*Math.sin(Math.PI*a);s.setXYZ(o,u*Math.cos(l),u*Math.sin(l),f)}r.computeVertexNormals(),n.push(r)}return Rt(n)}function x1(n){let e=new dt;e.name="Vesper lockdown",e.position.z=-3.7,e.visible=!1,n.add(e);function t(b,w,T,C=0,I=0,L=0){let F=new Oe(w,T);return F.position.set(C,I,L),b.add(F),F}let i=new st({color:2178138,metalness:.63,roughness:.26}),r=new st({color:264984,metalness:.49,roughness:.28}),s=new st({color:14524764,metalness:.69,roughness:.24}),o=new st({color:4982534,emissive:16721674}),a=new Jt({color:16758340,toneMapped:!1}),c=t(e,new vt(16,ra),YM(),0,0,-.05),l=new dt;e.add(l),t(l,new at(16,.18,.092),r),t(l,new at(16,.018,.008),o,0,-.06,.05),t(l,new at(16,.014,.01),s,0,.079,.05);let u=[],f=[];for(let b=-8;b<8;b++){u.push(new at(.976,.094,.01).translate(b+.5,.022,.051));for(let w=0;w<3;w++)f.push(new at(.044,.06,.004).rotateZ(Math.sign(b+.5)*.44).translate(b+.41+w*.09,.022,.058))}t(l,Rt(u),i),t(l,Rt(f),a);let d=l.clone();e.add(d);let h=new dt;t(h,new cr(1.4,.63,.072,2,.036),s),t(h,new vt(1.348,.571),ZM(),0,0,.037),h.position.set(-4.17,.86,0);let g=h.clone();g.position.x=-h.position.x,e.add(h,g);let x=new dt;e.add(x);let m=[[0,-.038],[.461,-.038],[.492,-.02],[.51,.038],[.501,.08],[.404,.082],[.392,.031],[0,.031]].map(([b,w])=>new be(b,w));t(x,new Vi(m,80),r).rotation.x=Math.PI/2,t(x,new Cs(.4,.495,80),i,0,0,.083);let p=[[.499,.017,.081],[.443,.007,.087],[.407,.016,.105],[.25,.01,.084],[.235,.005,.093]].map(([b,w,T])=>new xn(b,w,8,80).translate(0,0,T));t(x,Rt(p),s),t(x,new xn(.423,.007,6,80),o,0,0,.094),t(x,new Mt(.238,.248,.05,64,1,!0),r,0,0,.077).rotation.x=Math.PI/2;let _=new dt;x.add(_);let y=[],v=[];for(let b=0;b<12;b++){let w=b*Vd/12;y.push(new xn(.471,.008,6,9,.29).rotateZ(w+.117)),v.push(new Rs(.021).translate(.47,0,0).rotateZ(w))}t(x,Rt(y),a,0,0,.087),t(x,Rt(v),s,0,0,.088),t(_,KM(),i);let M=new tn(.24,64,20,0,Vd,0,Math.PI/2);M.rotateX(Math.PI/2).scale(1,1,.52);let E=t(x,M,$M(),0,0,.077),R=0;function A(b,w,T){if(R=tt.clamp(R+(T?1.18:-1.48)*w,0,1),e.visible=R>0,!e.visible)return;let C=tt.smootherstep(R,0,1),I=ra*(1-C),L=Math.min(1,ra*C/.36);l.scale.y=d.scale.y=L,l.position.y=I+.09*L,d.position.y=ra-.09*L,c.position.y=ra-ra*C/2,c.scale.y=C;let F=tt.smoothstep(C,.82,1);h.visible=g.visible=F>0,h.scale.y=g.scale.y=F,x.position.y=3.38+.047*Math.sin(b*1.8),x.scale.setScalar(tt.smoothstep(C,.52,.77)),x.visible=C>.52,_.rotation.z=b*.17+(1-C)*3;let z=.15*(1+Math.cos(4*b))+(1-F)*Math.pow(Math.cos(10*R),4);E.material.uniforms.gaze.value=.21*Math.tanh(2.9*Math.sin(b*1.36)),E.material.uniforms.flash.value=z,o.emissiveIntensity=1.05+z*1.65,c.material.uniforms.clock.value=b,c.material.uniforms.flash.value=z}function S(b){e.rotation.y=b?Math.PI:0}return{update:A,faceLab:S}}var Ji=Math.PI,hs=14732979,Zn=927565,Li=2571347,eo=463647,Sn=13797951;function JM(){let e=new Uint8Array(65536);for(let i=0;i<128;i++)for(let r=0;r<128;r++){let s=(r+.5)/128,o=(i+.5)/128,a=.5-.25*Math.cos(2*Ji*o),c=Math.abs(Math.abs(2*s-1)-a),l=Math.hypot(Math.abs(2*s-1)-.25,2*Math.min(o,1-o)),u=3*Math.sin(r*419+i*31)*Math.cos(i*19-r*37),f=4*(r+i*128),d=l<.042?1:.65*(1-tt.smoothstep(c,.006,.025));e[f]=12+147*d+u,e[f+1]=37+68*d+u,e[f+2]=78-24*d+u,e[f+3]=255}let t=new Zt(e,128,128);return t.colorSpace=Ut,t.magFilter=St,t.minFilter=At,t.generateMipmaps=!0,t.wrapT=t.wrapS=Ot,t.needsUpdate=!0,t}function $n(n,e,t,i,r){let s=new dt;return s.name=e,s.position.set(t,i,r),n.add(s),s}function v1(n){let e=$n(n,"Vega",0,0,0),t=new st({vertexColors:!0,metalness:.41,roughness:.29}),i=new st({map:JM(),metalness:.29,roughness:.26}),r=new st({color:15901518,metalness:.73,roughness:.23}),s=new st({color:200736,metalness:.48,roughness:.16}),o=new st({color:873062,emissive:3795455,emissiveIntensity:1.85}),a=new Jt({vertexColors:!0}),c=new st({color:10176790,emissive:16749086}),l=new st({color:15246165,emissive:16747284}),u=new Map;function f(D,V,N,H,$,j,se=0,ce=0,J=0){if(V.index){let Te=V.toNonIndexed();V.dispose(),V=Te}let Z=N.isMaterial?N:t;if(Z.map||V.deleteAttribute("uv"),V.rotateX(se).rotateY(ce).rotateZ(J).translate(H,$,j),Z===t){let Te=new Le(N),we=new Float32Array(V.attributes.position.count*3);for(let De=0;De<we.length;De+=3)Te.toArray(we,De);V.setAttribute("color",new Je(we,3))}u.has(D)||u.set(D,new Map);let ge=u.get(D);ge.has(Z)||ge.set(Z,[]),ge.get(Z).push(V)}function d(D,V,N,H,$,j,se,ce,J,...Z){let ge=new cr(j,se,ce,J>.075?5:J>.04?3:J>.01?2:1,J);if(V===i){let Te=ge.attributes.uv;for(let we=0;we<Te.count;we++)Te.setXY(we,Te.getX(we)*3,Te.getY(we)*2)}f(D,ge,V,N,H,$,...Z)}function h(D,V,N,H,$,j,se,ce,J="y"){let Z=j<.012?8:j<.07?16:32;f(D,new Mt(j,se,ce,Z),V,N,H,$,J==="z"?Ji/2:0,0,J==="x"?-Ji/2:0)}function g(D,V,N,H,$,j,se,ce="x"){f(D,new xn(j,se,6,j>.06?36:24),V,N,H,$,0,ce==="x"?Ji/2:0)}function x(D,V,N,H,$,j,se){let ce=[],J=[],Z=[],we=Ji*j/2,De=H-2*j,Xe=$-2*j,B=4*we+2*(De+Xe),q=[0,we+De,2*we+De+Xe,3*we+2*De+Xe,B];for(let[K,[X,te]]of se.entries())for(let ie=0;ie<37;ie++){let oe=Math.floor(ie/9),pe=ie%9/8,_e=(oe+pe)*Ji/2,U=(oe===1||oe===2?-1:1)*(H/2-j),P=(oe%4<2?1:-1)*($/2-j);if(ce.push(U+(j+te)*Math.cos(_e),P+(j+te)*Math.sin(_e),X),J.push(14*(q[oe]+we*pe)/B,K/(se.length-1)),ie&&K){let W=K*37+ie;Z.push(W-37-1,W-37,W,W-37-1,W,W-1)}}let G=new $e;G.setIndex(Z),G.setAttribute("position",new Ie(ce,3)),G.setAttribute("uv",new Ie(J,2)),G.computeVertexNormals(),f(D,G,V,0,N,0)}function m(D,V,N,H,$){let j=new _t;for(let se=0;se<16;se++){let ce=se*Ji/8,J=se%2?H*.58:H;j[se?"lineTo":"moveTo"](Math.sin(ce)*J,Math.cos(ce)*J)}j.closePath(),f(D,new Gi(j),$,0,V,N)}let p=$n(e,"Pelvis",0,.59,0),_=$n(p,"Breathing chassis",0,.085,0);d(p,Zn,0,.012,0,.325,.138,.214,.06),d(p,Li,0,.023,0,.332,.032,.22,.015),d(p,Sn,0,.024,.111,.072,.03,.009,.004),h(p,eo,0,.095,0,.111,.121,.08),h(p,Sn,0,.097,0,.118,.118,.014),d(_,hs,0,.167,0,.39,.274,.278,.094),d(_,i,0,.175,.094,.283,.235,.114,.055),x(_,r,.175,.283,.235,.055,[[.092,-.003],[.099,.003],[.108,.003],[.114,-.004]]),d(_,Li,0,.167,-.112,.253,.213,.103,.046);for(let D=0;D<4;D++)d(_,eo,0,.118+D*.031,-.164,.146,.013,.01,.004);h(_,eo,0,.198,.15,.061,.061,.012,"z"),g(_,r,0,.198,.156,.056,.0045,"z"),m(_,.198,.157,.051,r),m(_,.198,.158,.031,Zn),m(_,.198,.159,.018,o),[[[0,1,.5,0],[.5,0,1,1]],[[0,0,0,1],[0,1,1,1],[0,.5,.8,.5],[0,0,1,0]],[[1,1,0,1],[0,1,0,0],[0,0,1,0],[1,0,1,.47],[1,.47,.56,.47]],[[0,0,.5,1],[.5,1,1,0],[.19,.39,.81,.39]]].forEach((D,V)=>{for(let[N,H,$,j]of D){let se=($-N)*.022,ce=(j-H)*.028;f(_,new at(Math.hypot(se,ce)+.003,.0045,.003),hs,(V-1.5)*.035+(N+$-1)*.011,.098+(H+j)*.014,.152,0,0,Math.atan2(ce,se))}}),h(_,Li,0,.313,0,.093,.111,.071),h(_,Sn,0,.307,0,.105,.105,.015);let v=$n(_,"Gimbal",0,.342,0);d(v,hs,0,.151,-.01,.521,.352,.398,.128),x(v,i,.151,.521,.352,.128,[[-.077,.003],[.027,.003]]);for(let D of[-.077,.027])x(v,r,.151,.521,.352,.128,[[D-.005,-.001],[D-.003,.006],[D+.003,.006],[D+.005,-.001]]);x(v,Zn,.151,.484,.274,.072,[[.05,-.004],[.094,.008],[.14,.011],[.167,.006],[.19,-.019]]),x(v,r,.151,.484,.274,.072,[[.139,.009],[.148,.014],[.169,.012],[.185,.004],[.202,-.008],[.205,-.023],[.2,-.038]]),d(v,s,0,.151,.157,.473,.262,.116,.057),d(v,Zn,0,.15,-.195,.225,.095,.04,.019),d(v,o,0,.151,-.216,.114,.009,.006,.003);let M=$n(v,"Eyes",0,.166,.215),E=$n(v,"Transmitter",0,.075,.215),R=[];for(let D=0;D<=3;D++){let V=$n(E,"Voice lamps",0,.0012*D*D,0);for(let N of D?[-1,1]:[1])d(V,l,N*.012*D,0,0,.008,.007,.005,.0025);R.push(V)}let A=$n(v,"Aerial",.265,.171,-.068);h(A,Li,0,.073,0,.006,.012,.151),h(A,Sn,0,.09,0,.012,.013,.024),h(A,Sn,0,.144,0,.015,.008,.019),f(A,new tn(.015,14,10),l,0,.159,0);let S=[],b=.277;for(let D of[-1,1]){let V=$n(M,"Optic",D*.091,0,0),N=new Ss(.025,.041,6,20,6),H=N.attributes.position,$=new Je(new Float32Array(H.count*3),3);for(let Te=0;Te<H.count;Te++){let De=Math.max(0,H.getZ(Te)/.025)**2*(1+6*H.getY(Te));$.setXYZ(Te,.012+.66*De**3,.29+2.2*De,.56+2.9*De)}N.setAttribute("color",$),N.scale(1,1,.33),f(V,N,a,0,0,0),h(v,Li,D*.25,.146,-.025,.105,.105,.052,"x"),h(v,Zn,D*.28,.146,-.025,.096,.096,.014,"x"),g(v,r,D*.281,.146,-.025,.096,.0075),g(v,r,D*.288,.146,-.025,.071,.003),h(v,eo,D*.29,.146,-.025,.065,.065,.012,"x"),g(v,r,D*.294,.146,-.025,.055,.005),h(v,r,D*.297,.146,-.025,.031,.031,.01,"x"),h(v,c,D*.302,.146,-.025,.021,.021,.004,"x");for(let Te=0;Te<8;Te++){let we=Te*Ji/4;h(v,r,D*.288,.146+.081*Math.sin(we),-.025+.081*Math.cos(we),.0045,.0045,.005,"x")}for(let Te=-1;Te<=1;Te++)d(v,Li,D*.147+Te*.018,.124,-.207,.009,.04,.009,.004,0,0,D*.26);let j=$n(_,"Shoulder",D*.229,.222,0),se=$n(j,"Elbow",0,-.221,0);h(j,Li,0,0,0,.068,.068,.133,"x"),d(j,Zn,D*.02,.003,0,.124,.148,.167,.057),h(j,Sn,D*.081,.006,0,.042,.042,.012,"x"),h(j,Zn,D*.088,.006,0,.032,.032,.009,"x"),h(j,Sn,D*.093,.006,0,.015,.015,.005,"x"),d(j,Sn,D*.022,0,.083,.045,.009,.004,.002),h(j,Zn,0,-.128,0,.054,.039,.148),h(j,Sn,0,-.172,0,.05,.049,.014),h(se,Li,0,0,0,.049,.049,.105,"x"),h(se,eo,D*.053,0,0,.032,.032,.009,"x"),d(se,hs,0,-.11,0,.114,.151,.126,.042),d(se,Zn,D*.056,-.11,0,.008,.083,.038,.004),d(se,Sn,D*.061,-.11,0,.004,.059,.008,.002),h(se,Zn,0,-.18,0,.055,.05,.034),h(se,Sn,0,-.196,0,.05,.05,.009);let ce=$n(se,"Gripper",0,-.202,0);d(ce,Li,0,-.038,0,.071,.075,.097,.026),d(ce,Zn,D*.027,-.038,0,.036,.065,.093,.017);for(let Te=-1;Te<=1;Te++)d(ce,hs,-D*.008,-.084,Te*.031,.046,.058,.026,.012,0,0,-D*.28);d(ce,hs,-D*.035,-.047,.045,.031,.061,.032,.014,-.43);let J=$n(p,"Hip",D*.099,0,0),Z=$n(J,"Knee",0,-b,0),ge=$n(Z,"Ankle",0,-b,0);h(J,Li,0,-.139,0,.059,.055,.272),d(J,hs,0,-.143,0,.141,.171,.154,.052),h(J,Sn,0,-.215,0,.066,.066,.014),h(Z,eo,0,0,0,.066,.066,.135,"x"),h(Z,Sn,D*.069,0,0,.045,.045,.008,"x"),h(Z,Li,D*.074,0,0,.035,.035,.01,"x"),d(Z,Zn,0,-.022,.047,.119,.107,.07,.034),h(Z,Li,0,-.166,0,.059,.049,.219),d(Z,hs,0,-.144,0,.143,.176,.148,.042),d(Z,Zn,0,-.147,.072,.048,.118,.013,.006),d(Z,Sn,0,-.147,.08,.007,.098,.004,.002),h(Z,Sn,0,-.226,0,.066,.065,.016),d(ge,eo,0,-.071,.036,.17,.038,.264,.018),d(ge,Zn,0,-.039,.036,.17,.055,.26,.026),d(ge,Zn,0,-.012,.029,.164,.093,.236,.045),d(ge,Sn,0,-.044,.037,.172,.009,.209,.004),d(ge,Sn,0,-.033,.163,.072,.011,.008,.004),S.push({s:D,eye:V,arm:j,elbow:se,hand:ce,thigh:J,knee:Z,foot:ge})}for(let[D,V]of u)for(let[N,H]of V){let $=Rt(H);D.add(new Oe($,N));for(let j of H)j.dispose()}u.clear();let w=new Oe(new vt(1,1),new yt({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 v; void main(){ v=uv-.5; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",fragmentShader:"varying vec2 v; void main(){ gl_FragColor=vec4(.006,.014,.026,.42*(1.-smoothstep(.0,.5,length(v)))); }"}));w.rotation.x=-Ji/2,w.position.y=.003,w.scale.set(1.07,.82,1),e.add(w);for(let D of S)D.contact=w.clone(),D.contact.position.x=D.s*.099,e.add(D.contact);let T=0,C=0,I=.5,L=0,F=0;function z(D,V,N,H){let $=tt.clamp(N,0,4.6),j=tt.clamp(V,0,.1),se=.87+.43*$,ce=Math.min(.5,.416*se/Math.max($,.001));I=tt.damp(I,ce,19,j),T=(T+j*se*Math.min(1,$*6))%1,C=tt.damp(C,$*ce/se,19,j),L=tt.damp(L,H?1:0,10,j);let J=L*(.53+.29*Math.sin(24*D)+.18*Math.sin(33*D));F=tt.damp(F,J,6,j);let Z=C/.416,ge=2*Ji*(T+(.5-I)/2),Te=Math.cos(ge),we=Math.sin(ge),De=Math.sin(2.38*D);p.position.y=.59+.004*De+Z*(.005-.013*Math.cos(ge*2)-.092*(.5-I)),_.position.x=.014*we*Z,_.rotation.y=.103*Te*Z,_.rotation.x=.09*Z,v.rotation.y=-.75*_.rotation.y+(.058+.047*L)*Math.sin(1.85*D),v.rotation.x=-.225-_.rotation.x+.11*Z+.024*De+L*(.049*Math.sin(D*8)+.031*Math.sin(D*4.3)),v.rotation.z=.025*Math.cos(D*1.7)+.078*L*Math.sin(D*3),A.rotation.x=-.54-.43*Z+.53*F+.047*De+.09*we*Z,A.rotation.z=-.082+.048*L*Math.sin(D*8);let Xe=Math.min(Math.abs(D%4.91-3.71),Math.abs(D%10.1-2.33));M.scale.y=.086+.914*tt.smoothstep(Xe,.017,.108),M.position.x=.009*Math.tanh(3*Math.sin(D*1.61))*(1-.68*L),M.position.y=.166+.007*F+.003*De,c.emissiveIntensity=.94+1.4*F,l.emissiveIntensity=1.2+2.3*J;for(let B=0;B<R.length;B++)R[B].scale.y=1+(4-B)*J*(.73+.26*Math.sin(D*23-B*1.3));for(let{s:B,eye:q,arm:G,elbow:K,hand:X,thigh:te,knee:ie,foot:oe,contact:pe}of S){let _e=L*Math.sin(D*3.1+B*.75);q.position.y=.004*_e,q.rotation.z=-B*(.056+.13*F)+.072*_e,q.scale.y=1-.1*Z+.12*F+.096*_e;let U=(T+(B<0?.5:0))%1,P=Math.max(0,(U-I)/(1-I)),W=C*(.5-U/I+P*P*(3-2*P)/I),Q=Math.sin(Ji*P)**2,ue=p.position.y-.09-.109*Z*Q,Y=Math.acos(Math.min(1,Math.hypot(ue,W)/(2*b)));te.rotation.x=-Math.atan2(W,ue)-Y,ie.rotation.x=2*Y,oe.rotation.x=-te.rotation.x-ie.rotation.x+.21*Q*Z*(1-2*P);let me=1-.65*Q*Z;pe.scale.set(.34*me,.49*me,1),pe.position.z=W+.036;let fe=L*(1-Z)*(B>0?1:.38);G.rotation.z=B*(.099+.039*Z+.062*fe),G.rotation.x=.112+.49*B*Te*Z-.23*fe+.017*De,K.rotation.x=-.29-.32*Z-fe*(.77+.175*Math.cos(D*5)),X.rotation.z=-B*(.092+.131*fe),X.rotation.y=B*fe*(.52+.17*Math.sin(D*4)),X.rotation.x=fe*(.2*Math.sin(D*6)-.18*F)}}return z(0,0,0,!1),{root:e,animate:z}}var y1=2*Math.PI;function jM(){let e=new Uint8Array(1048576),t=117,i=()=>(t=Math.imul(t,1664525)+1013904223>>>0)/2147483648-1;function r(c){let l=512/c,u=Float32Array.from({length:l*l},i);return(f,d)=>{let h=f/c,g=d/c,x=Math.floor(h),m=Math.floor(g),p=(x+1)%l,_=m*l,y=(m+1)%l*l,v=h-x,M=g-m,E=u[_+x]*(1-v)+u[_+p]*v,R=u[y+x]*(1-v)+u[y+p]*v;return E*(1-M)+R*M}}let s=r(64),o=r(8);for(let c=0;c<512;c++)for(let l=0;l<512;l++){let u=4*(512*c+l),f=s(l,c),d=o(l,c);e[u]=128+f*34+d*16+i()*7,e[u+1]=128+f*52+d*30+i()*18,e[u+3]=255}let a=new Zt(e,512,512);return a.wrapS=a.wrapT=Ot,a.repeat.set(4,5.5),a.generateMipmaps=!0,a.magFilter=St,a.minFilter=At,a.anisotropy=8,a.needsUpdate=!0,a}function QM(n){let e=jM(),t=new st({color:1910324,metalness:.25,roughness:1,roughnessMap:e,bumpMap:e,bumpScale:.12});return t.onBeforeCompile=i=>{Object.assign(i.uniforms,n),i.vertexShader=i.vertexShader.replace("void main() {",`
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
        reflectedLight.directSpecular = lampGlare + glare / (1. + .8 * glare.r);`)},t}function eE(n){let e=[],t=["main","gate","archive"];function i(s,o,{metal:a=.8,rough:c=.3,service:l=0,siren:u=0,guide:f="",bevel:d=!1}={}){let h=[],g=[],x=d?[-1,-.76,.76,1]:[-1,1];e.push({vertices:h,indices:g,depth:o,color:new Le(s),finish:[a,c,l/8,u],guide:t.indexOf(f)});function m(y,v){for(let M=0;M<y.length;M++){let E=y[Math.max(0,M-1)],R=y[Math.min(M+1,y.length-1)],A=R.x-E.x,S=R.y-E.y,b=.5*v/Math.hypot(A,S),w=y[M];for(let T of x){let C=o*.001-(d&&Math.abs(T)===1?7e-4:0),I=h.length/3,L=I-x.length;h.push(w.x+T*b*S,C,w.y-T*b*A),M>0&&T!==-1&&g.push(L-1,I-1,I,L-1,I,L)}}}let p=(y,v,M,E,R)=>m([new be(y,v),new be(M,E)],R);function _(y,v,M,E){let R=new Lo(0,-1.6,y,v,M);m(R.getPoints(Math.ceil((M-v)*32)),E)}return{line:p,arc:_,ribbon:m}}function r(){e.sort((h,g)=>h.depth-g.depth);let s=[],o=[],a=[],c=[],l=[];for(let h of e){let g=s.length/3;for(let x of h.vertices)s.push(x);for(let x of h.indices)l.push(g+x);for(let x=0;x<h.vertices.length/3;x++)o.push(h.color.r,h.color.g,h.color.b),a.push(...h.finish),c.push(h.guide)}let u=new $e;u.setIndex(l),u.setAttribute("position",new Ie(s,3)),u.setAttribute("color",new Ie(o,3)),u.setAttribute("finish",new Ie(a,4)),u.setAttribute("guide",new Ie(c,1)),u.computeVertexNormals();let f=new st({vertexColors:!0,metalness:1,roughness:1,polygonOffset:!0,polygonOffsetUnits:-4});f.onBeforeCompile=h=>{Object.assign(h.uniforms,n),h.vertexShader=h.vertexShader.replace("void main() {",`
        attribute vec4 finish;
        attribute float guide;
        uniform vec3 guides[3];
        varying vec4 vFinish;
        varying vec3 vPlace, vGuide;
        void main() {
          vFinish = finish;
          vGuide = guide < -.5 ? vec3(0.) : guides[int(guide + .5)];`).replace("#include <begin_vertex>",`#include <begin_vertex>
          vPlace = (modelMatrix * vec4(transformed, 1.)).xyz;`),h.fragmentShader=uu(h.fragmentShader.replace("void main() {",`
        uniform float service, siren, sheen;
        varying vec4 vFinish;
        varying vec3 vPlace, vGuide;
        ${hu}
        void main() {`).replace("#include <roughnessmap_fragment>","float roughnessFactor = vFinish.y;").replace("#include <metalnessmap_fragment>","float metalnessFactor = vFinish.x;").replace("#include <emissivemap_fragment>",`
          totalEmissiveRadiance += vGuide + diffuseColor.rgb * vFinish.z * 8. * service;
          totalEmissiveRadiance += vec3(1.9, .19, .045) * vFinish.w * siren;`),`
        vec3 glare = (reflectedLight.directSpecular - lampGlare) * (.12 + sheen);
        reflectedLight.directSpecular = lampGlare + glare / (1. + .7 * glare.r);`)};let d=new Oe(u,f);return d.receiveShadow=!0,d}return{layer:i,finish:r}}function _1(n){let e=new dt;e.name="Observatory deck",n.add(e);let t={service:{value:1},siren:{value:0},sheen:{value:.05},guides:{value:[new Le,new Le,new Le]}},i=new Oe(new vt(16,22).rotateX(-Math.PI/2),QM(t));i.position.z=3,i.receiveShadow=!0,e.add(i);let r=eE(t),s=r.layer(8013094,1,{rough:.34,bevel:!0}),o=r.layer(263948,2,{metal:.3,rough:.6}),a=r.layer(13667395,3,{metal:.92,rough:.27,bevel:!0}),c=r.layer(1845302,3,{rough:.42,bevel:!0}),l=r.layer(2364429,4,{rough:.42}),u=r.layer(16751925,5,{metal:0,rough:.5,service:2.6}),f=r.layer(1181189,5,{metal:0,rough:.7,siren:1}),d=r.layer(0,6,{guide:"main"}),h=Math.PI/2+.34,g=Math.PI/2+y1-.34;s.arc(1.84,h,g,.102),o.arc(1.84,h,g,.074),a.arc(1.84,h,g,.046),a.arc(2.01,h,g,.017);for(let y=1;y<16;y++){let v=Math.PI/2+y*y1/16,M=y===1||y===15?.04:.065;u.arc(1.84,v-M,v+M,.022);for(let E of[-.042,0,.042]){let R=v+E,A=E?1.965:1.906;a.line(A*Math.cos(R),-1.6+A*Math.sin(R),1.998*Math.cos(R),-1.6+1.998*Math.sin(R),E?.01:.017)}}for(let y of[-1,1]){let v=y*.31;s.line(v,.12,v,4.95,.164),o.line(v,.12,v,4.95,.14),a.line(v,.12,v,4.95,.102),l.line(v,.12,v,4.95,.052);for(let A=0;A<8;A++){let S=.14+A*.6;u.line(v,S,v,S+.56,.027),a.line(v+y*.061,S+.565,v+y*.061,S+.595,.008)}d.line(y*.145,.76,0,.63,.042),d.line(y*.42,1.66,y*.8,1.66,.046),o.line(y*.42,1.66,y*.8,1.66,.096);let M=r.layer(0,6,{guide:y<0?"gate":"archive"}),E=new Bn;E.moveTo(y*.91,1.66),E.bezierCurveTo(y*2.18,1.66,y*2.64,1.32,y*2.64,.5),E.lineTo(y*2.64,-2.16),E.bezierCurveTo(y*2.64,-3.52,y*4,-3.4,y*4,-4.6);let R=E.getPoints(24);s.ribbon(R,.112),o.ribbon(R,.084),M.ribbon(R,.043);for(let A of[.33,-1.9])for(let S of[-1,1])M.line(y*2.64+S*.12,A,y*2.64,A-.115,.041);a.line(y*3.45,-4.63,y*4.55,-4.63,.034);for(let A of[-6,-3,0,3,9,12]){let S=y*6.95;s.line(S,A-.96,S,A+.96,.45),o.line(S,A-.93,S,A+.93,.39);for(let b=-11;b<=11;b++){let w=A+b*.08;c.line(S-.193,w,S+.193,w,.04)}}for(let A of[5.2,7.8,10.4,13]){let S=y*3.07;s.line(S,A-.81,S,A+.81,.21),o.line(S,A-.78,S,A+.78,.17),a.line(S,A-.68,S,A+.68,.09),l.line(S,A-.66,S,A+.66,.06),u.line(S,A-.64,S,A+.64,.031),a.line(S,A+.69,S,A+.75,.105)}a.line(y*2.77,4.32,y*2.77,13.95,.045);for(let A=0;A<18;A++){let S=4.5+A*.5;a.line(y*2.745,S,y*(A%4?2.65:2.4),S,.034)}for(let A of[4,8.35,12.6]){o.line(y*3.42,A,y*4.38,A,.24);for(let S=0;S<6;S++){let b=y*(3.49+S*.15);a.line(b,A-.095,b+y*.085,A+.095,.072)}u.line(y*3.45,A-.17,y*4.36,A-.17,.035)}}o.line(-7.7,-3.72,7.7,-3.72,.46),a.line(-7.7,-3.72,7.7,-3.72,.022);for(let y of[-1,1]){a.line(-7.7,-3.72+y*.238,7.7,-3.72+y*.238,.014);for(let v=-19;v<19;v++){let M=v*.4+.2;f.line(M-.08,-3.72+y*.06,M+.08,-3.72+y*.2,.13)}}e.add(r.finish());let x=new Le(3359568).multiplyScalar(.55),m=new Le(8908781).multiplyScalar(2);function p(y){["main","gate","archive"].forEach((v,M)=>t.guides.value[M].copy(v===y?m:x))}p(null);function _(y,{dawn:v,alert:M}){let E=Math.max(0,2*v-1);t.service.value=1-.86*M-.15*E,t.siren.value=M,t.sheen.value=.05+.75*E*E}return{setTarget:p,update:_}}var kn=Math.PI,xu=3424336,ji=1058889,Tn=396825,b1=15784635,Ct=15904087,Kn=9982242,Tc=12173001;function vu(n,e,t){let i=document.createElement("canvas");i.width=n,i.height=e;let r=i.getContext("2d");if(!r)return null;t(r);let s=new di(i);return s.colorSpace=Ut,s.anisotropy=4,s}function tE(n){let e=n.createRadialGradient(128,128,12,128,128,167);e.addColorStop(0,"#203e68"),e.addColorStop(1,"#08172e"),n.fillStyle=e,n.fillRect(0,0,256,256),n.translate(128,128),n.strokeStyle="#ae7741",n.lineWidth=1.9;for(let t=0;t<4;t++)n.beginPath(),n.moveTo(0,-128),n.bezierCurveTo(8,-88,40,-74,65,-71),n.lineTo(71,-65),n.bezierCurveTo(74,-40,88,-8,128,0),n.stroke(),n.beginPath(),n.ellipse(0,-118,3.5,9,0,0,2*kn),n.stroke(),n.rotate(kn/2)}function nE(n){n.translate(512,512);let e=n.createRadialGradient(0,0,52,0,0,505);e.addColorStop(0,"#804321"),e.addColorStop(.27,"#183753"),e.addColorStop(.86,"#040e1b"),e.addColorStop(1,"#255079"),n.fillStyle=e,n.fillRect(-512,-512,1024,1024),n.strokeStyle="#477299",n.lineWidth=1.2;for(let t=1;t<=8;t++)n.beginPath(),n.arc(0,0,t*55,0,2*kn),n.stroke();for(let t=0;t<24;t++)n.beginPath(),n.moveTo(0,-76),n.lineTo(0,-441),n.stroke(),n.rotate(kn/12);for(let t=0;t<315;t++){let i=t*2.399963,r=440*Math.sqrt((t+1)/315),s=t%13===0?3:1.4;n.fillStyle=t%4?"#abd6ed":"#ffd997",n.beginPath(),n.arc(r*Math.cos(i),r*Math.sin(i),s,0,2*kn),n.fill()}}function M1(n){let e=new st({vertexColors:!0,metalness:.38,roughness:.32}),t=new st({vertexColors:!0,metalness:.65,roughness:.23}),i=vu(256,256,tE);i&&(i.wrapS=i.wrapT=Ot,i.repeat.set(7,5));let r=new st({map:i,color:i?16777215:ji,metalness:.32,roughness:.25}),s=new st({color:16733708,emissive:16724992,emissiveIntensity:.26,roughness:.31,metalness:.21}),o=new st({color:11944454,emissive:16725760,emissiveIntensity:2,roughness:.17}),a=new st({color:4759499,emissive:3525119,emissiveIntensity:1.5}),c=new st({color:16759393,emissive:16745998,emissiveIntensity:2.6}),l=[],u=new Map,f;function d(T,C,I,L,F,z=0,D=0){let V=T.index?T.toNonIndexed():T;V!==T&&T.dispose(),V.rotateX(z).rotateZ(D).translate(I,L,F);let N=C===Ct||C===Kn||C===Tc,H=C.isMaterial?C:N?t:e;if(H.vertexColors){let $=new Le(C),j=new Float32Array(V.attributes.position.count*3);for(let se=0;se<j.length;se+=3)$.toArray(j,se);V.setAttribute("color",new Je(j,3))}u.has(H)||u.set(H,[]),u.get(H).push(V)}function h(T,C,I,L,F,z,D,V=0,N=0){d(V?new cr(F,z,D,1,V):new at(F,z,D),T,C,I,L,0,N)}function g(T,C,I,L,F,z){d(new Mt(F,F,z,F>.2?64:F<.04?12:32),T,C,I,L,kn/2)}function x(T,C,I,L,F,z){d(new xn(F,z,6,F>.25?80:32),T,C,I,L)}function m(T,C,I,L){let F=[];for(let V=0;V<=16;V++){let N=V*kn/8,H=L*(V%2?.25:V%4?.73:1);F.push([H*Math.cos(N),H*Math.sin(N),0])}let z=[];for(let V=0;V<16;V++)z.push(0,0,L*.25,...F[V],...F[V+1]);let D=new $e;D.setAttribute("position",new Ie(z,3)),D.setAttribute("uv",new Je(new Float32Array(z.length/3*2),2)),D.computeVertexNormals(),d(D,Ct,T,C,I)}function p(T,C,I,L,F,z,D,V=!1){let N=Math.round(1024*F/L),H=vu(1024,N,$=>{$.fillStyle=V?"#ffe8b9":"#061221",$.fillRect(0,0,1024,N),$.strokeStyle=V?"#7f4217":"#bf873e",$.lineWidth=3,$.strokeRect(8,8,1008,N-16),$.fillStyle=V?"#152432":"#f5ead4",$.font="bold "+Math.round(N*.42)+"px sans-serif",$.fillText(z,38,N*.49,948),$.fillStyle=V?"#8b3011":"#92f3ed",$.font="bold "+Math.round(N*.23)+"px monospace",$.fillText(D,40,N*.83,944)});H&&d(new vt(L,F),new Jt({map:H,toneMapped:!1}),T,C,I)}function _(T,C,I){f=new dt,f.name=C,f.rotation.y=-T*kn/2,f.position.set(T*7.96,0,-1),n.add(f),h(Tn,0,1.48,.17,2.82,2.96,.34,.13),h(ji,0,1.76,.32,2.68,2.26,.21,.1),h(Tn,0,1.69,.411,2.48,1.98,.08,.04),d(new vt(2.42,1.92),r,0,1.73,.453),h(Tn,0,.12,.53,2.68,.24,1.04,.065),h(Kn,0,.191,.545,2.71,.074,1.048,.025),h(ji,0,.43,.56,2.73,.466,1.04,.07),h(xu,0,.71,.58,2.85,.13,1.116,.04),h(Ct,0,.719,1.141,2.77,.038,.018),h(c,0,.657,1.119,2.58,.011,.012),h(Ct,0,.43,1.08,1.94,.38,.06,.026),p(0,.43,1.113,1.83,.303,C,I),h(ji,0,2.805,.51,2.83,.23,.94,.075),h(Kn,0,2.82,.976,2.69,.12,.029,.012),h(Tn,0,2.82,.989,2.62,.08,.019),h(Ct,0,2.728,.965,2.68,.021,.028);for(let L=-2;L<=2;L++)h(c,L*.522,2.82,1,.403,.023,.013);for(let L of[-1,1]){let F=1.305*L;h(xu,F,1.73,.505,.196,1.936,.48,.052),h(Ct,F,1.73,.735,.148,1.914,.053,.026),h(ji,F,1.73,.756,.117,1.893,.033,.016),h(Kn,F,1.73,.776,.047,1.39,.018),h(c,F,1.73,.787,.013,1.272,.01),h(Ct,1.203*L,1.73,.49,.032,1.932,.07),h(Tn,L*1.154,.43,1.075,.235,.285,.023);for(let z=-2;z<=2;z++)h(xu,L*1.154,.43+z*.05,1.097,.211,.02,.03);for(let z of[.919,2.541])g(Tn,F,z,.778,.097,.042),x(Ct,F,z,.8,.089,.01),m(F,z,.801,.074)}}function y(){for(let[T,C]of u){f.add(new Oe(Rt(C),T));for(let I of C)I.dispose()}u.clear()}_(-1,"FLIGHT DATA RECORDER","PORT   /   01     MAGNETIC TAPE TRANSPORT"),h(Kn,0,1.987,.493,2.308,1.17,.08,.039),h(ji,0,1.987,.524,2.262,1.122,.066,.032),p(0,2.448,.561,1.035,.138,"PORT   /   01","MAGNETIC TAPE TRANSPORT");let v=1.935,M=1.496;for(let T of[-1,1]){let C=T*.637,I=T<0?.328:.245;g(Tn,C,v,.589,.431,.068),x(Kn,C,v,.624,.418,.012),g(6500384,C,v,.674,I,.104);for(let ce=I-.014;ce>.126;ce-=.027)x(3742742,C,v,.726,ce,.003);x(Ct,C,v,.756,.389,.022),x(Tc,C,v,.762,.353,.009);for(let ce=0;ce<6;ce++){let J=ce*kn/3+T*.28,Z=-Math.sin(J),ge=Math.cos(J);h(Ct,C+.24*Z,v+.24*ge,.75,.066,.296,.03,.012,J),h(ji,C+.24*Z,v+.24*ge,.765,.038,.214,.009,0,J),g(b1,C+.389*Z,v+.389*ge,.778,.012,.009)}g(Kn,C,v,.754,.119,.063),g(ji,C,v,.795,.098,.026),x(Ct,C,v,.807,.086,.009),m(C,v,.81,.071);let L=.365,F=.054,z=L-Math.abs(C),D=M-v,V=Math.atan2(D,z)+Math.acos((I-F)/Math.hypot(z,D)),N=C+T*I*Math.cos(V),H=v+I*Math.sin(V),$=T*(L+F*Math.cos(V)),j=M+F*Math.sin(V);h(9848106,(N+$)/2,(H+j)/2,.674,Math.hypot(N-$,H-j),.009,.088,0,Math.atan2(j-H,$-N)),g(Tc,T*L,M,.647,F,.18);let se=kn/2+V;d(new Mt(F+.004,F+.004,.088,12,1,!0,T<0?-se:0,se),9848106,T*L,M,.674,kn/2),g(Ct,T*L,M,.743,.061,.018),g(Tn,T*L,M,.755,.024,.009);for(let ce=0;ce<4;ce++)h(ce===3?c:a,T*(.91+ce*.052),1.513,.563,.033,.062,.018)}h(9848106,0,M-.058,.674,.73,.009,.088),h(Tn,0,1.512,.67,.39,.139,.227,.02),h(Ct,0,1.512,.788,.29,.063,.021),h(Tn,0,1.512,.799,.237,.029,.01),g(Tn,0,v,.657,.195,.203),g(Kn,0,v,.768,.184,.083),x(Ct,0,v,.801,.172,.019),g(o,0,v,.865,.143,.142);for(let T of[.829,.877,.925])x(Ct,0,v,T,.144,.008);d(new tn(.138,32,18).scale(1,1,.61),o,0,v,.932),x(c,0,v,.999,.084,.01),g(c,0,v,1.012,.042,.014),h(Tn,-.21,.807,.785,1.68,.064,.613,.025),h(s,-.21,1.114,.784,1.59,.555,.55,.052);for(let T of[-1,1]){let C=-.21+T*.622;h(Kn,C,1.114,.784,.107,.568,.564,.02),h(b1,C,1.114,1.068,.074,.519,.017);for(let I of[.903,1.324])g(Tn,C,I,1.079,.026,.015),g(Ct,C,I,1.089,.018,.012),h(Tn,C,I,1.096,.023,.005,.004,0,T*.68);h(Kn,-.21,1.114+T*.202,1.053,1.073,.024,.026,.01)}h(Tn,-.21,1.113,1.06,1.068,.315,.021,.01),p(-.21,1.113,1.073,1.019,.288,"FLIGHT RECORDER","DO NOT OPEN   /   FR\u201301",!0),h(Kn,.899,.802,.712,.438,.054,.462,.02),h(ji,.899,1.101,.712,.405,.572,.436,.035),g(Tn,.899,1.197,.948,.137,.04),x(Ct,.899,1.197,.976,.115,.014);for(let T=-2;T<=2;T++)h(T===2?c:a,.899+T*.053,.925,.939,.032,.068,.02);for(let T of[-.039,.039])for(let C of[-.039,.039])g(Tc,.899+T,1.197+C,.98,.015,.028);y(),_(1,"PLANETARY ORRERY","STARBOARD   /   02     KINETIC SCALE MODEL");let E=1.727;g(Tn,0,E,.467,.931,.032);let R=vu(1024,1024,nE),A=new st({map:R,metalness:.18,roughness:.38,color:R?13886719:ji});d(new zi(.912,96),A,0,E,.485),x(Kn,0,E,.488,.911,.028),x(Ct,0,E,.509,.919,.01),x(Ct,0,E,.493,.821,.009),x(a,0,E,.488,.807,.003);for(let T=0;T<60;T++){let C=T*kn/30,I=-.857*Math.sin(C),L=E+.857*Math.cos(C);T%15===0?m(I,L,.488,.032):h(T%5?Tc:Ct,I,L,.493,.009,T%5?.026:.053,.013,0,C)}for(let T of[-1,1]){let C=T*1.109;h(Kn,C,E,.497,.088,1.691,.091,.028),h(Ct,C,E,.541,.031,1.598,.016);for(let I of[E-.768,E+.768])g(Kn,C,I,.573,.081,.098),g(ji,C,I,.629,.065,.025),x(Ct,C,I,.643,.06,.007),m(C,I,.643,.049)}g(Kn,0,E,.531,.174,.09),x(Ct,0,E,.567,.167,.014),g(xu,0,E,.644,.093,.147);for(let T=0;T<16;T++){let C=T*kn/8;h(Ct,-.143*Math.sin(C),E+.143*Math.cos(C),.607,.015,.074,.067,0,C)}x(Ct,0,E,.641,.16,.009),d(new tn(.133,36,24),c,0,E,.8);let S=vu(256,128,T=>{for(let C=0;C<128;C++){let I=.8+.13*Math.cos(.32*C)+.07*Math.sin(C*1.12);T.fillStyle="hsl(0 0% "+Math.round(100*I)+"%)",T.beginPath(),T.moveTo(0,135);for(let L=0;L<=256;L+=2){let F=L*kn/128;T.lineTo(L,C+Math.sin(C*kn/128)*(4*Math.sin(2*F)+2*Math.cos(5*F+C*.1)))}T.lineTo(256,135),T.fill()}});function b(T,C,I,L,F,z,D){let V=new xn(1,.006/T,6,120);V.scale(T,C,T),d(V,Ct,0,E,.8,I);let N=new Oe(new tn(L,32,20),new st({color:F,map:S,metalness:.19,roughness:.22}));if(L>.08){let H=new Oe(new Cs(L*1.24,L*1.57,64),new st({color:Ct,metalness:.56,roughness:.29,side:rn}));H.rotation.x=kn/2,N.add(H);let $=new Oe(new xn(L*1.69,.003,6,64),H.material);H.add($),N.rotation.set(-.36,0,0,"ZXY")}f.add(N),l.push({planet:N,a:T,yRadius:C*Math.cos(I),depth:C*Math.sin(I),speed:z,phase:D,ringed:L>.08})}b(.315,.269,.33,.043,15631189,.65,.5),b(.528,.426,-.352,.062,5753832,.39,2.61),b(.77,.59,.257,.088,15840876,.21,4.16),b(1.012,.763,-.23,.057,12314592,.13,5.95),y();function w(T){for(let C of l){let I=C.phase+C.speed*T,L=Math.sin(I),F=Math.cos(I);C.planet.position.set(C.a*F,E+C.yRadius*L,.8+C.depth*L),C.ringed&&(C.planet.rotation.z=Math.atan2(C.a*L,C.yRadius*F)),C.planet.rotation.y=I*.65}o.emissiveIntensity=2.15+.42*Math.sin(T*2.2)}return w(0),{update:w}}var iE={deck:.5,approved:.5,pair:.5,extra:.5,queue:.46,comparison:.42,gate:.3,trace:.3,proof:.36,contain:.44,outcome:.3,solved:1};function E1(n,e=!1){return e?{dawn:0,alert:1}:{dawn:iE[n]??.5,alert:n==="outcome"?.3:0}}function w1(){let n={dawn:.5,alert:0,homing:0},e=!0,t=(s,o,a,c)=>Math.abs(o-s)<5e-4?o:s+(o-s)*(1-Math.exp(-a*c));function i(s,o,a,c=!1){let l=E1(o,a),u=Number.isFinite(s)?Math.max(0,s):0;return e||c?(n.dawn=l.dawn,n.alert=l.alert):(n.dawn=t(n.dawn,l.dawn,o==="solved"?.34:.8,u),n.alert=t(n.alert,l.alert,3.2,u)),o!=="solved"?n.homing=0:n.homing=c?16:Math.min(16,n.homing+u),e=!1,n}function r(s,o){let a=E1(s,o);return n.dawn===a.dawn&&n.alert===a.alert&&(s!=="solved"||n.homing===16)}return{update:i,settled:r,snap(){e=!0}}}var _u=Math.PI*2,{clamp:bu}=tt,An=(n,e,t)=>{let i=bu((t-n)/(e-n),0,1);return i*i*i*(i*(6*i-15)+10)};function T1(n,e=[0,0,0],t=[0,0,0]){let i=n.length-1,r=n.map(()=>[0,0,0]);r[0]=e,r[i]=t;for(let s=1;s<=3;s++){let o=[0],a=[e[s-1]];for(let c=1;c<i;c++){let[l,u,f]=[n[c-1],n[c],n[c+1]],d=1/(u[0]-l[0]),h=1/(f[0]-u[0]),g=2*(d+h)-d*o[c-1];o[c]=h/g,a[c]=(3*((u[s]-l[s])*d*d+(f[s]-u[s])*h*h)-d*a[c-1])/g}for(let c=i-1;c>0;c--)r[c][s-1]=a[c]-o[c]*r[c+1][s-1]}return{knots:n,slopes:r}}function S1({knots:n,slopes:e},t,i,r){let s=n.length-1,o=0;for(;o<s-1&&t>n[o+1][0];)o++;let a=n[o],c=n[o+1],l=c[0]-a[0],u=bu((t-a[0])/l,0,1),f=1-u;for(let d=0;d<3;d++){let h=a[d+1],g=c[d+1],x=e[o][d]*l,m=e[o+1][d]*l;i.setComponent(d,h+u*u*(3-2*u)*(g-h)+u*f*(f*x-u*m)),r&&r.setComponent(d,(6*u*f*(g-h)+f*(1-3*u)*x+u*(3*u-2)*m)/l)}}var sa=[-14,3.5,-23.8],Ac=8.9,rE=T1([[0,-14,3.1,-23.6],[1.3,-13.5,4.5,-20.9],[2.4,-12.1,5.75,-17.8],[3.1,-10.6,5.3,-15.7],[3.8,-6.7,3.1,-12.9],[4.45,-1.5,2.35,-10.1],[5.15,3.1,2.75,-6.6],[5.78,3.45,2.75,-2.9],[6.35,1.6,2,-.72],[6.9,-.7,1.8,-.62],[7.55,-2.85,2.5,-1.75],[8.2,-2,3.2,-3.75],[Ac,0,3.02,-2.05],[9.45,0,2.3,-.95]],[0,.8,1.6],[0,-1,1.6]);function sE(){let n=[[0,1.62],[0,1.18],[0,.66],[0,.1],[-.2,-.5],[.2,-.5],[-.48,-1.2],[.48,-1.2]];for(let e of[-1,1]){for(let t=1;t<=7;t++){let i=t/7;n.push([e*(.26+2.6*i),.82+.62*Math.sin(Math.PI*Math.min(1,i*1.15))-1.05*i*i])}for(let t=1;t<=4;t++){let i=t/5;n.push([e*(.34+2.5*i),.2+.5*Math.sin(Math.PI*i)-.82*i*i])}}return n}function oE(n){let e=n.length,t=b=>e>1?b/(e-1):0,i=n.map((b,w)=>w).sort((b,w)=>n[w].feather-n[b].feather||n[b].t-n[w].t||n[b].sign-n[w].sign),r=[],s=0;i.forEach((b,w)=>{if(w){let T=n[i[w-1]],C=n[b];T.feather!==C.feather?s+=2:T.t!==C.t?s+=1.15:s+=.42}r.push(s)});let o=r.map(b=>9.95+3.85*b/Math.max(1,s)),a=sE(),c=a.map((b,w)=>w),l=i.map(b=>{let w=n[b].sign,T=c.findIndex(C=>a[C][0]*w>0);return T<0&&(T=0),a[c.length?c.splice(T,1)[0]:0]}),u=b=>b*2.399963,f=i.map((b,w)=>.08+1.05*(w*.618034%1)),d=new k,h=new k,g=new k,x=new k,m=new k,p=new k,_=new k,y=(b,w)=>t(b)*2.6*An(4,11,w);function v(b,w,T){let C=w-y(b,w);S1(rE,C,d,h),h.normalize(),g.set(-h.z,0,h.x).normalize(),x.crossVectors(g,h);let I=An(2.75,4.75,w),L=.98;p.set(0,1,0).lerp(h,I).normalize(),m.set(.825,0,-.565).multiplyScalar(1-I).addScaledVector(g,I*Math.cos(L)).addScaledVector(x,-I*Math.sin(L)),m.addScaledVector(p,-m.dot(p)).normalize(),_.crossVectors(m,p);let[F,z]=l[b],D=Math.abs(F)/2.86,V=D*(.2+.5*Math.sin(_u*.74*w-1.15*D+1)),N=.92*F*Math.cos(V),H=.92*Math.abs(F)*Math.sin(V),$=.62-.32*An(5.2,6.3,C)+.22*An(7,7.7,C)-.39*An(8,Ac,C),j=u(b)+1.15*C,se=.35+.65*(b*.7548777%1),ce=$*se*Math.cos(j),J=.72*$*se*Math.sin(j),Z=An(3.9,5.5,w),ge=1-Z;T.copy(d).addScaledVector(m,N*ge).addScaledVector(p,(z+H*(1-I))*ge).addScaledVector(_,H*I*ge).addScaledVector(g,ce*Z).addScaledVector(x,J*Z);let Te=f[b],we=An(Te,2.7,w);if(we<1){let De=Math.sin(Math.PI*we)*(1.1+1.5*(b*.381966%1)),Xe=u(b)+2.2*we;T.x=sa[0]+(T.x-sa[0])*we+De*Math.cos(Xe),T.y=sa[1]+(T.y-sa[1])*we+De*Math.abs(Math.sin(Xe)),T.z=sa[2]+(T.z-sa[2])*we}return T}let M=new k,E=new k,R=[],A=[];i.forEach((b,w)=>{let T=Ac-1,C=Ac+4;for(let se=0;se<40;se++){let ce=(T+C)/2;ce-y(w,ce)<Ac?T=ce:C=ce}let I=T,L=o[w],{x:F,y:z,z:D,sign:V}=n[b],N=.004;v(w,I-N,M),v(w,I+N,E);let H=E.clone().sub(M).divideScalar(2*N);v(w,I,M);let $=L-I,j=Math.abs(F);R.push(I),A.push(T1([[I,M.x,M.y,M.z],[I+$*.36,V*(.3+.16*j),2.02+.08*(z-2),-.92],[I+$*.7,V*(j+.16),z-.3,D+.62],[L,F,z,D]],H.toArray(),[-V*.12,.3,-.35]))});function S(b,w,T){return w>=o[b]?T.copy(n[i[b]]):w<=R[b]?v(b,w,T):(S1(A[b],w,T),T)}return{count:e,order:i,touch:o,emerge:f,leave:R,place:S}}function aE(){let n=[],e=[],t=[],i=[],r=(h,g,x,m,p)=>(n.push(...h),e.push(...g),t.push(x,m,p),n.length/3-1),s=(...h)=>i.push(...h),o=[[-.435,.106,.002,.002,-.262,.262,.002,.002,.15],[-.365,.122,.007,.007,-.222,.3,.007,.008,.15],[-.3,.132,.015,.015,-.172,.324,.014,.015,.3],[-.275,.136,.032,.031,-.146,.329,.034,.034,.85],[-.232,.137,.042,.041,-.1,.323,.044,.046,1],[-.175,.119,.042,.043,-.082,.265,.047,.05,.95],[-.095,.09,.062,.064,-.066,.19,.074,.074,.9],[.02,.073,.056,.058,-.006,.118,.069,.07,.72],[.13,.08,.034,.035,.072,.05,.042,.044,.5],[.225,.086,.012,.012,.125,-.012,.016,.018,.35]],a=8,c=(h,g)=>{let x=o[Math.max(0,h-1)],m=o[h],p=o[Math.min(o.length-1,h+1)],_=p[g]-x[g],y=p[g+1]-x[g+1],v=Math.hypot(_,y);return Array.from({length:a},(M,E)=>{let R=_u*(E+.5)/a,A=m[g+3]*Math.cos(R);return[m[g+2]*Math.sin(R),m[g+1]+A*_/v,m[g]-A*y/v]})},l=o.map((h,g)=>{let x=c(g,0),m=c(g,4);return x.map((p,_)=>r(p,m[_],0,0,h[8]))});for(let h=0;h+1<l.length;h++)for(let g=0;g<a;g++){let x=(g+1)%a;s(l[h][g],l[h][x],l[h+1][g],l[h][x],l[h+1][x],l[h+1][g])}let u=r([0,.165,-.262],[0,.352,-.112],0,0,.7),f=null;for(let h=0;h<=10;h++){let g=-.78+1.95*h/10,x=h%2?.128:.106,m=_=>r([0,.165+_*(.034-.0022*h),-.262+_*(.055+.009*h)],[0,.352+_*x*Math.cos(g),-.112+_*x*Math.sin(g)],0,0,_<.8?.95:0),p=[m(.7),m(.86),m(1)];if(f){s(u,f[0],p[0]);for(let _=0;_<2;_++)s(f[_],f[_+1],p[_],p[_],f[_+1],p[_+1])}f=p}for(let h of[-1,1]){let g=[[0,.011],[-.01,0],[.01,0],[0,-.011]].map(([y,v])=>r([h*.037,.144+v,-.262+y],[h*.0385,.334+v,-.13+y],0,0,-1));s(g[0],g[1],g[2],g[1],g[3],g[2]);let x=[h*.02,.08,0];s(r(x,[h*.02,.06,-.012],0,0,.2),r(x,[h*.02,.06,.012],0,0,.2),r(x,[h*.024,-.004,-.004],0,0,.2));let m=[[[.004,.09,.17],[.006,.03,.09],.5],[[.03,.088,.2],[.028,.02,.08],.4],[[.012,.08,.35],[.004,-.13,.21],.8],[[.062,.082,.34],[.03,-.13,.196],.3],[[.02,.078,.41],[.003,-.2,.262],.7],[[.13,.07,.56],[.032,-.27,.31],.1]].map(([y,v,M])=>r([h*y[0],y[1],y[2]],[h*v[0],v[1],v[2]],0,0,M));s(m[0],m[1],m[2],m[1],m[3],m[2],m[2],m[3],m[4],m[3],m[5],m[4]);let p=12,_=[];for(let y=0;y<=p;y++){let v=y/p,M=-.12-.1*Math.sin(Math.PI*Math.min(1,v/.42)/2)+.5*Math.max(0,v-.38)**1.35,E=v>.3&&y%2?.8:1,R=.25*(1-.3*v)*(1-v**3.4)*E+.003,A=.15*Math.sin(Math.PI*(.2+.775*v))**.75+.004,S=.082*(1-.74*v*v);_.push([0,.28,1].map(b=>{let w=(.52-b)*A;return r([h*(.03+.47*v),.118+.02*(1-v)*Math.sin(Math.PI*b),M+R*b],[h*(S-.036*(2*b-.9)**2),.235-.3*v-.55*w,-.052+.25*v-.835*w],1+b,v,1-.3*v)}))}for(let y=0;y<p;y++)for(let v=0;v<2;v++)s(_[y][v],_[y+1][v],_[y][v+1],_[y+1][v],_[y+1][v+1],_[y][v+1])}let d=new $e;return d.setIndex(i),d.setAttribute("position",new Ie(n,3)),d.setAttribute("closed",new Ie(e,3)),d.setAttribute("mark",new Ie(t,3)),d}var cE=()=>new yt({transparent:!0,depthWrite:!0,side:rn,forceSinglePass:!0,vertexShader:`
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
    }`}),to=12;function lE(n){let e=n*2,t=e*4+n*(to+1)*2,i=new Float32Array(t*3),r=[],s=[[-1,-1],[1,-1],[1,1],[-1,1]],o=0;for(let c=0;c<e;c++){r.push(o,o+1,o+2,o,o+2,o+3);for(let[l,u]of s)i.set([l,u,c<n?0:1],o++*3)}for(let c=0;c<n;c++)for(let l=0;l<=to;l++){l<to&&r.push(o,o+1,o+2,o+1,o+3,o+2);for(let u of[-1,1])i.set([u,1-l/to,2],o++*3)}let a=new $e;a.setIndex(r),a.setAttribute("shape",new Je(i,3));for(let[c,l]of[["position",3],["along",3],["power",2]]){let u=new Je(new Float32Array(t*l),l);u.setUsage(Hs),a.setAttribute(c,u)}return a}var hE=()=>new yt({transparent:!0,depthWrite:!1,side:rn,forceSinglePass:!0,blending:Us,vertexShader:`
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
    }`});function A1(n,e){let t=oE(e),{count:i,order:r,touch:s,emerge:o,place:a}=t,c=new dt;c.name="Thirty birds",c.visible=!1,n.add(c);let l=aE(),u=new $r(new Float32Array(i*4),4);u.setUsage(Hs),l.setAttribute("pose",u);let f=new Si(l,cE(),i);f.instanceMatrix.setUsage(Hs);let d=new Oe(lE(i),hE());f.renderOrder=2,d.renderOrder=3,f.frustumCulled=d.frustumCulled=!1,c.add(f,d);let{position:h,along:g,power:x}=d.geometry.attributes,m=new k,p=new k,_=new k,y=new k,v=new k,M=new k,E=new ze,R=new $t,A=new k,S=r.map(L=>{let{sign:F}=e[L],z=.34;return y.set(F*Math.cos(z),0,Math.sin(z)),M.set(-y.z,0,y.x),v.crossVectors(M,y),new $t().setFromRotationMatrix(E.makeBasis(M,v,y.negate()))});function b(L,F){return a(L,F-.05,p),a(L,F+.05,_),y.subVectors(_,p),v.copy(p).add(_).addScaledVector(m,-2).multiplyScalar(.8/(.05*.05)),v.y+=9.8,y.lengthSq()<1e-8?R.copy(S[L]):(y.normalize(),M.crossVectors(y,v).normalize(),v.crossVectors(M,y),R.setFromRotationMatrix(E.makeBasis(M,v,y.negate())))}function w(L,F,z,D,V){for(let N=0;N<V;N++)h.setXYZ(L+N,F.x,F.y,F.z),x.setXY(L+N,z,D)}function T(L){for(let F=0;F<i;F++){let z=s[F],D=L-z;a(F,L,m);let V=An(o[F],o[F]+.7,L),N=An(z-.2,z+.9,L),H=An(-6.8,-11.5,m.z),$=(.178+.036*(F*.7548777%1))*V*(1+.75*H+.22*N);b(F,L).slerp(S[F],An(z-.42,z,L)),E.compose(m,R,A.setScalar($)),f.setMatrixAt(F,E);let j=An(z-.85,z-.3,L),ce=(.12+.62*An(-.55,.35,Math.sin(_u*(.46*L+F*.618034%1))))*(1-j)+.8*j,J=_u*((4.5+.7*(F*.381966%1))*L+F*.7548777%1),Z=.13+.3*j,ge=An(z-.02,z+.42,L),Te=Math.sin(Math.PI*bu((L-14-.35*F/i)/1.65,0,1))**2,we=D>0?Math.exp(-3.4*D)*An(0,.12,D):0,De=1.75+1.6*H;u.setXYZW(F,Z+ce*Math.sin(J),Z*.7+ce*1.15*Math.sin(J-.95),ge,De+(2-De)*N+1.2*we+1.1*Te);let Xe=V*(.5+1.5*H),B=bu(D/1.1,0,1);w((i+F)*4,m,D>0?1.5*(1-B)**2.2*An(0,.12,B):0,.04+.17*(1-(1-B)**2),4),m.y+=$*(.1+.1*N),w(F*4,m,Xe+(.34-Xe)*N+.7*we+.5*Te,.1+.05*Te,4);let q=i*8+F*(to+1)*2,G=V*(.95+1.1*H)*(1-An(z-.35,z+.2,L));a(F,L+.027,_);for(let K=0;K<=to;K++){a(F,L-.027*K,m),_.sub(m);for(let X=q+K*2;X<q+K*2+2;X++)h.setXYZ(X,m.x,m.y+.018,m.z),g.setXYZ(X,_.x,_.y,_.z),x.setXY(X,G,.012*(1-.75*K/to));_.copy(m)}}d.geometry.setDrawRange(0,L>=16?i*6:1/0);for(let F of[f.instanceMatrix,u,h,g,x])F.needsUpdate=!0}let C=0;function I(L,F,z,D){let V=z?.homing>0?z.homing:0,N=V&&D?16:Math.min(16,V);N!==C&&(C=N,c.visible=i>0&&N>0,c.visible&&T(N))}return{update:I,settled:()=>C===0||C===16}}var Mu=1.9200000000000002,Eu=1e-6,no=[];function Di(n,e,t,i){no.push({l:n-.32,r:e+.32,n:t-.32,f:i+.32})}Di(-.9,.9,-.56,0);for(let n of[-1,1])Di(4*n-.9,4*n+.9,-5.56,-5),Di(7.4*n-.6,7.4*n+.6,-2.5,.5),Di(6.25*n-1.75,6.25*n+1.75,3.6,4.2);Di(-1.3,1.3,6.6,13.35);Di(-3.15,3.15,8.65,12.45);Di(-5,5,9.7,12.1);Di(3.8,5.4,5.85,7.15);Di(-6.8,-5.2,5.9,7.3);Di(-10,-7.75,4,15);Di(7.75,10,4,15);var L1=no.length,oa={port:!1,starboard:!1},wu;function Wd(n,e){if(n!=="port"&&n!=="starboard")throw new RangeError("Unknown gate");oa[n]!==!!e&&(oa[n]=!!e,no.length=L1,(oa.port||oa.starboard)&&Di(oa.port?-8:1.7,oa.starboard?8:-1.7,-3.7,-3.7),wu=void 0)}var R1=-8+.32,C1=8-.32,I1=-7.35+.32,P1=13.75-.32;function Xd(n,e,t,i,r){let s=1/0,o=0,a=0;if(n<R1||n>C1||e<I1||e>P1)return 0;if(t&&(s=((t>0?C1:R1)-n)/t,o=-Math.sign(t)),i){let h=((i>0?P1:I1)-e)/i;h<s&&(s=h,o=0,a=-Math.sign(i))}for(let h=0;h<no.length;h++){let{l:g,r:x,n:m,f:p}=no[h];if(!t&&(n<=g||n>=x)||!i&&(e<=m||e>=p))continue;let _=t?((t>0?g:x)-n)/t:-1/0,y=i?((i>0?m:p)-e)/i:-1/0,v=t?((t>0?x:g)-n)/t:1/0,M=i?((i>0?p:m)-e)/i:1/0,E=Math.max(_,y);E>=s||Math.min(v,M)<=Math.max(E,0)||(s=Math.max(0,E),o=_>=y?-Math.sign(t):0,a=_<y?-Math.sign(i):0)}let c=e+1.6,l=n*n+c*c-Mu*Mu;if(l<-1e-10)return 0;let u=n*t+c*i,f=t*t+i*i,d=u*u-f*l;if(u<0&&d>0){let h=Math.max(0,l/(-u+Math.sqrt(d)));h<s&&(s=h,o=(n+h*t)/Mu,a=(c+h*i)/Mu)}return r&&(r.x=o,r.z=a),s}function ii(n,e){let t=e.x-n.x,i=e.z-n.z;return Number.isFinite(t)&&Number.isFinite(i)&&Xd(n.x,n.z,t,i)>=1}function D1(n){let e=no[L1];!e||n.x<=e.l||n.x>=e.r||n.z<=e.n||n.z>=e.f||(n.z=n.z<-3.7||Xd(n.x,e.f+Eu,0,0)===0?e.n-Eu:e.f+Eu)}var Rc={x:0,z:0};function F1(n,e,t){if(!(!Number.isFinite(e)||!Number.isFinite(t))){D1(n);for(let i=0;i<4;i++){let r=Math.hypot(e,t);if(r<1e-9||!Number.isFinite(r))break;let s=Xd(n.x,n.z,e,t,Rc),o=s>=1?1:Math.max(0,s-Eu/r);if(n.x+=e*o,n.z+=t*o,o===1)break;let a=e*Rc.x+t*Rc.z;e=(e-Rc.x*a)*(1-o),t=(t-Rc.z*a)*(1-o)}}}function aa(n,e){return Math.hypot(n.x-e.x,n.z-e.z)}function uE(){let n=[];function e(t,i){let r={x:t,z:i,edges:[]};if(ii(r,r)){for(let s of n){if(!ii(r,s))continue;let o=aa(r,s);r.edges.push({other:s,length:o}),s.edges.push({other:r,length:o})}n.push(r)}}for(let{l:t,r:i,n:r,f:s}of no)for(let o of[t-.065,i+.065])for(let a of[r-.065,s+.065])e(o,a);for(let t=0;t<24;t++){let i=t*Math.PI/12;e(2*Math.cos(i),2*Math.sin(i)-1.6)}return n}function fE(n,e){if(ii(n,e))return e;let t=wu??(wu=uE());for(let s of t)s.cost=ii(s,e)?aa(s,e):1/0,s.done=!1;let i=null,r=1/0;for(;;){let s,o=r;for(let c of t)!c.done&&c.cost<o&&(s=c,o=c.cost);if(!s)return i;s.done=!0;let a=o+aa(n,s);a<r&&ii(n,s)&&(r=a,i=s);for(let c of s.edges)c.other.cost=Math.min(c.other.cost,o+c.length)}}var Gd=[[1.04,null],[1.04,.05],[1.04,-.88],[.73,.4],[.73,-.66],[.5,-.85],[.25,-1.05],[0,-1.15],[.6,.8],[.53,.1]];function U1(n){let e=n.position,t={x:0,z:0},i={x:0,z:0},r,s,o=0,a=1,c,l=0,u;return function(d,h,g,x,m=1.78,p=1.12){if(!(d>0)||!Number.isFinite(g))return 0;d=Math.min(d,.1),D1(e),Math.hypot(h.x-r,h.z-s)>d*.1?o=.24:o=Math.max(0,o-d),r=h.x,s=h.z;let _=Math.cos(g),y=Math.sin(g),v=m<1&&!o,M=o?.12:v?1.57:x?Math.max(p,1.35):p,E=1/0,R=a;for(let L=0;L<Gd.length*2;L++){let F=L%2?-a:a,z=Math.floor(L/2);if(z*.41>=E)break;let D=F*(v&&!z?Math.min(1.04,m*1.05):Gd[z][0]),V=Gd[z][1]??M;if(i.x=h.x+D*_-V*y,i.z=h.z-D*y-V*_,!ii(h,i))continue;let N=z*.41+(F===a?0:.52)+aa(e,i)*.3;N<E&&(E=N,R=F,t.x=i.x,t.z=i.z)}a=R,E===1/0&&(t.x=h.x,t.z=h.z),l-=d,ii(e,t)?c=t:(c===t||u!==wu||l<=0||c&&aa(e,c)<.02)&&(c=fE(e,t),l=.28,u=wu);let A=c?aa(e,c):0,S=c?c.x-e.x:0,b=c?c.z-e.z:0,w=c===t&&ii(e,h)?E===1/0?.95:.065:0,T=0;A>w&&ii(e,c)&&(T=Math.min(4.6,A/d,c===t?A*7:4.6),e.x+=S*(T*d/A),e.z+=b*(T*d/A));let I=(T>.75?Math.atan2(S,b):Math.atan2(h.x-e.x,h.z-e.z))-n.rotation.y;return n.rotation.y+=Math.atan2(Math.sin(I),Math.cos(I))*(1-Math.exp(-10*d)),T}}function N1(){let n=document.createElement("figure"),e=document.createElement("canvas"),t=document.createElement("figcaption"),i=[document.createElement("span"),document.createElement("span")];n.className="mission-cutaway",n.hidden=!0,e.setAttribute("aria-hidden","true"),t.setAttribute("role","status"),t.append(...i),n.append(e,t);let r=e.getContext("2d",{alpha:!1});function s(a,c){a.forEach((l,u)=>{let f=dE(l,u,c[u]);i[u].textContent!==f&&(i[u].textContent=f)})}function o(a,c,l,u){if(!r||!a.inspect)return;n.hidden=!1;let f=e.clientWidth,d=e.clientHeight;if(!f||!d)return;let h=Math.min(2,window.devicePixelRatio||1),g=Math.round(f*h),x=Math.round(d*h);(e.width!==g||e.height!==x)&&(e.width=g,e.height=x);let m=a.inspect(c,l,u,g/x);r.drawImage(a.renderer.domElement,m.x,m.y,m.width,m.height,0,0,g,x)}return{figure:n,describe:s,draw:o,get mounted(){return n.isConnected}}}function dE(n,e,t=!1){let i=n.slot==="Free"?"Slot free":(t?"Slot spent on ":"Slot kept by ")+n.slot;return(e?"Right":"Left")+" #"+n.seq+"  "+n.label+". "+i+"."}function B1({fov:n,span:e},t,i){return Math.max(n,Math.atan(e/(2*t*i))*360/Math.PI)}function H1(n,e,t){let i=Math.min(1,e/t),r=Math.tan(n*Math.PI/360)/i;return{fov:Math.atan(r)*360/Math.PI,visible:i}}var O1=1.22;function pE(n){let e=new Qh,t=new Go(n);try{return t.fromScene(e,.03,.1,100,{size:128})}finally{t.dispose(),e.dispose()}}function Su(n){let e=new Set;n.traverse(t=>{if(t.shadow&&e.add(t.shadow),t.geometry&&e.add(t.geometry),t.isInstancedMesh&&e.add(t),!t.material)return;let i=Array.isArray(t.material)?t.material:[t.material];for(let r of i)if(!e.has(r)){e.add(r);for(let s of Object.values(r))s?.isTexture&&e.add(s);for(let s of Object.values(r.uniforms??{}))s.value?.isTexture&&e.add(s.value)}});for(let t of e)t.dispose();n.environment=null,n.clear()}var qd=1.04;function mE(n,e){if(n>=1)return{offset:qd,lead:1.52,lean:0};let t=Math.tan(e*Math.PI/360)*n,i=tt.clamp(1.31/t,1.52,2.87),r=Math.min(qd,.7*t*i);return{offset:r,lead:i,lean:Math.atan2(qd,i)-Math.atan2(r,i)}}function k1(n,e=!1){let t=new Bh({canvas:n,antialias:!0,powerPreference:"high-performance"});t.toneMapping=Zl,t.toneMappingExposure=O1,t.shadowMap.type=Nl,t.shadowMap.enabled=!0;let i=new ki,r=new Yt(69,1,.035,48);r.position.set(0,1.6,3.35),i.add(r);let s,o,a,c,l,u=!1;function f(){u||(u=!0,a?.dispose(),c?.dispose(),Su(i),s?.dispose(),t.dispose())}function d(h=e){e=h;let g=Math.max(1,window.innerWidth),x=Math.max(1,window.innerHeight),m=h?64e4:216e4,p=Math.min(Math.max(window.devicePixelRatio||1,h?1:1.18),h?1:1.65,Math.sqrt(m/(g*x)));t.setDrawingBufferSize(g,x,p),r.aspect=g/x,r.fov=tt.clamp(61+(1.6-r.aspect)*25,61,90),r.updateProjectionMatrix(),l=mE(r.aspect,r.fov),o&&(o.sun.castShadow=!h),h?(a?.free(),c?.release()):c?.resize()}try{let F=function(G,K){b.reset();let X=R.root.position,te=Math.cos(K),ie=Math.sin(K);function oe(pe,_e){let U=G.x+pe*te-_e*ie,P=G.z-pe*ie-_e*te;return ii(G,{x:U,z:P})?(X.set(U,0,P),!0):!1}if(!oe(l.offset,l.lead)&&!oe(-l.offset,l.lead))e:for(let pe of[1.05,.78,.62])for(let _e=0;_e<24;_e++){let U=_e*Math.PI/12;if(oe(pe*Math.cos(U),-pe*Math.sin(U)))break e}R.root.rotation.y=Math.atan2(G.x-X.x,G.z-X.z),T=U1(R.root)},z=function(G,K,X,te){C=G,I=K,L=!!te,L&&M.faceLab(C.scene==="contain"),x.setTarget(X??null),_.update(C,I,X??null)},D=function(G,K){let X=!K&&b.use(_.anchors[G]);return _.press(G,X,K)&&X},H=function(G,K,X){let te=X?0:G,ie=w.update(K,C.scene,L,X);g.update(te,ie),h.update?.(te,ie),x.update?.(te,ie),y.update(te,ie),p.update(te,ie),E.update(te,ie),v.update(G,C,I,ie,X),A.update(G,K,ie,X),M.update(te,X?1:K,L,ie),N=g.sun??o.horizon,V=o.update(ie,N),i.updateMatrixWorld()},$=function(G){let K=S.update(G,!e);e||a.draw(K)},j=function(G){t.toneMappingExposure=V.exposure,c?c.draw(G,e,V,N):t.render(i,G),t.toneMappingExposure=O1},se=function(G,K,X,te,ie,oe,pe,_e){if(u)return;let U=tt.clamp(K,0,.1);r.position.set(X.x,1.6,X.z),r.rotation.set(ie,te,0,"YXZ");let P=R.root.position,W=Math.sign((P.x-X.x)*Math.cos(te)-(P.z-X.z)*Math.sin(te))||1,Q=T(U,X,te+W*l.lean,pe,Math.max(1,r.aspect),l.lead);R.animate(G,U,Q,pe),b.update(G,U,_e?0:oe,!0),_.tick(U),H(G,U,_e),$(r),j(r)},ge=function(G,K,X,te){let{width:ie,height:oe}=n,pe=H1(B1(ce,J,te),ie/oe,te);if(Z.aspect=ie/oe,Z.fov=pe.fov,Z.updateProjectionMatrix(),Z.updateMatrixWorld(),!u){let P=tt.clamp(K,0,.1);b.update(G,P,0,!0),_.tick(P),H(G,P,X),$(Z);let W=R.root.visible,Q=r.visible;R.root.visible=r.visible=!1,j(Z),R.root.visible=W,r.visible=Q}let _e=oe*pe.visible,U=Math.min(ie,_e*te);return{x:(ie-U)/2,y:(oe-_e)/2,width:U,height:_e}},B=function(G=!1){return De=G,we??(we=Xe().finally(()=>{we=null}))};d(),s=pE(t),i.environment=s.texture,o=Nm(i);let h=r1(i),g=zh(i),x=_1(i),m=i.children.length,p=g1(i),_=Qm(i),y=t1(i),v=Jh(i),M=x1(i),E=M1(i),R=v1(i);for(let G of i.children.slice(m))G.traverse(K=>{K.isMesh&&K.material?.isMeshStandardMaterial&&!K.material.transparent&&(K.castShadow=!0)});i.traverse(G=>{G.material?.isMeshStandardMaterial&&(G.receiveShadow=!0)}),h.traverse(G=>{G.isMesh&&!G.material.transparent&&(G.castShadow=!0)}),o.sun.castShadow=!e;let A=A1(i,v.perches);c=Om(t,i);let S=Bm(i);a=Hm(t,i,o.sun),i.matrixWorldAutoUpdate=!1;let b=Ym(r),w=w1(),T,C={scene:"deck"},I=[],L=!1;F(r.position,0);let V,N=o.horizon,{lens:ce}=v,J=new k(...ce.eye).distanceTo(new k(...ce.look)),Z=new Yt(ce.fov,1,.1,48);Z.position.set(...ce.eye),Z.lookAt(...ce.look);let Te=null,we=null,De=!1;async function Xe(){let G=e,K=()=>new Promise(oe=>setTimeout(oe,4));if(!c||Te===G)return;H(0,0,!1),G||a.compile(),c.compile(r,G);let X=()=>t.info.programs.some(oe=>!oe.isReady());for(;!u&&X();)await K();let te=[];i.traverse(oe=>{oe.isMesh&&!oe.isReflector&&oe.layers.mask!==1<<Pr&&te.push(oe)});let ie=oe=>{for(let pe=oe;pe;pe=pe.parent)if(!pe.visible)return!0;return!1};for(;te.length;){if(await K(),u||G!==e)return;let oe=De?te.splice(0).filter(ie):te.splice(-8);oe.length&&c.rehearse(r,G,oe)}Te=G}let q=()=>w.settled(C.scene,L)&&v.settled()&&A.settled();return{ready:B,render:se,inspect:ge,configure:z,snapMood:w.snap,settled:q,resize:d,interact:D,dispose:f,renderer:t,camera:r,resetVega:F,environment:s.texture}}catch(h){throw f(),h}}var{clamp:io,damp:z1}=tt,X1=139,Cc=30,Yd=6.9,V1=3.5,G1=new Map([["KeyA","left"],["ArrowLeft","left"],["KeyD","right"],["ArrowRight","right"],["KeyW","up"],["ArrowUp","up"],["KeyS","down"],["ArrowDown","down"],["Space","brake"]]);function W1(){return{x:0,y:0,vx:0,vy:0,speed:Yd,range:X1,braking:!1}}function gE(n,e,t,i,r){let s=n,o=io((X1-s.range)/120,0,1),a=Math.sin(3*Math.PI*o),c=Math.sin(2*Math.PI*o);s.vx=z1(s.vx,t*2.75+a*.94,6,e),s.vy=z1(s.vy,i*1.8-c*.56,6,e),s.x=io(s.x+s.vx*e,-3.8,3.8),s.y=io(s.y+s.vy*e,-1.9,1.9),s.braking=s.range<=Cc&&r;let l=io(s.speed+(s.braking?-1.6:.85)*e,2.7,Yd);s.range=Math.max(0,s.range-(s.speed+l)*.5*e),s.speed=l}function xE(n){function e(M,E,R="",A=n){let S=document.createElement(M);return S.className=E,S.textContent=R,M==="button"&&(S.type="button"),A.append(S),S}let t=e("button","flight-exit","Return to deck ");e("kbd","","Esc",t),t.setAttribute("aria-keyshortcuts","Escape");let i=e("div","flight-meter"),r=e("div","flight-dial","",i);r.setAttribute("aria-hidden","true");let s=e("div","flight-ring","",r),o=e("span","flight-wings","",s),a=e("div","flight-data","",i);e("span","","To dock",a);let c=e("strong","","",a);e("span","","Speed",a);let l=e("strong","","",a),u=e("div","flight-course","",i);u.setAttribute("role","status");let f=e("div","flight-brake","",i);f.setAttribute("role","status");let d=e("div","flight-controls"),h=e("div","flight-keys","",d);e("kbd","","WASD",h),h.append(" or arrows to steer     /     Hold "),e("kbd","","Space",h),h.append(" to brake");let g=e("div","flight-pad","",d),x=[];for(let[M,E]of[["up","\u2191"],["left","\u2190"],["down","\u2193"],["right","\u2192"],["brake","Brake"]]){let R=e("button","",E,M==="brake"?d:g);R.dataset.fly=M,R.setAttribute("aria-label",M==="brake"?"Hold to brake":"Steer "+M),x.push(R)}let m=e("div","flight-panel"),p=e("div","flight-message","",m);p.setAttribute("role","status");let _=e("h2","","",p),y=e("p","","",p),v=e("button","prime","",m);return v.setAttribute("aria-describedby","flight-instructions"),y.id="flight-instructions",{exit:t,meter:i,wings:o,range:c,speed:l,course:u,brake:f,controls:d,buttons:x,panel:m,heading:_,body:y,action:v}}function Tu(n,e){n.textContent!==e&&(n.textContent=e)}function vE(n,e){let t=new Fs(16765339,3.25);t.position.set(-12,6,-7);let i=new nr(16756312,95,17);i.position.set(0,3.2,3);let r=new nr(16760188,.88,2);r.position.set(-.42,.13,-.6),e.add(r),n.add(e,i,t,new Ls(12836604,6715284,1.08))}function q1(n,e,t,i,r){let s=document.getElementById("replay"),o=new ki,a=new Yt(64,1,.02,420),c,l,u,f;try{o.environment=e,o.environmentIntensity=.46,vE(o,a),c=zh(o),u=Pm(o),l=vm(a),f=xE(s)}catch(D){throw Su(o),s.replaceChildren(),D}let d=new Set,h=new Map,g,x,m="off",p=null,_=!1;function y(){let D=null;if(m==="flying"){let V=Math.min(1,Math.hypot(x.vx/2.75,x.vy/1.8));D=Math.round(84*x.speed/Yd+16*V)/100}D!==p&&(p=D,t.flight(D))}function v(D){for(let V of d)if(G1.get(V)===D)return!0;for(let V of h.values())if(V===D)return!0;return!1}function M(){d.clear(),h.clear();for(let D of f.buttons)D.classList.remove("held")}function E(D,V,N,H){m=D,y(),M(),f.controls.hidden=!0,f.panel.hidden=!1,f.heading.textContent=V,f.body.textContent=N,f.action.textContent=H,f.action.focus({preventScroll:!0})}function R(){m==="flying"&&(E("paused","Approach paused",A(),"Resume"),t.stop())}function A(){let D=matchMedia("(any-pointer: coarse), (max-width: 760px)").matches,V=D?"the arrows":"WASD or arrows",N=D?"Brake":"Space";return"Use "+V+" to keep the wing marker inside the ring. At 30 m, hold "+N+" until docking at "+V1+" m/s or less."}function S(){document.hidden||m==="flying"||(m!=="paused"&&(x=W1(),_=!1),m="flying",t.mode("play"),f.panel.hidden=!0,f.controls.hidden=!1,s.focus({preventScroll:!0}),y())}function b(){let D=x,V=D.x/1.2,N=D.y/.78,H=Math.hypot(V,N)<=1,$=D.speed<=V1,j=Math.abs(V)>=Math.abs(N)?V>0?"Steer left":"Steer right":N>0?"Steer down":"Steer up";if(f.wings.style.transform="translate("+V*100+"%, "+-N*100+"%)",f.meter.classList.toggle("aligned",H),f.meter.classList.toggle("on-runway",D.range<=Cc),Tu(f.range,Math.ceil(D.range)+" m"),Tu(f.speed,(Math.ceil(D.speed*10)/10).toFixed(1)+" m/s"),Tu(f.course,H?"Aligned":j),Tu(f.brake,D.range>Cc?"Brake at 30 m":D.range===0?$?"Speed safe":"Too fast":D.braking?$?"Keep braking":"Braking":"Hold brake"),m!=="flying"||D.range>0)return;let se=H&&$;E("result",se?"Docking complete":"Approach waved off",se?"Clamps locked at "+f.speed.textContent+". Welcome home, pilot.":!H&&!$?"Centre the wings and hold the brake from 30 m.":H?"You were lined up. Hold the brake from 30 m until docking.":"Speed was good. Keep the wing marker inside the ring at docking.",se?"Fly again":"Retry approach"),t.cue(se?"dock":"error")}function w(D){D.defaultPrevented||D.ctrlKey||D.metaKey||D.altKey||D.isComposing||(D.repeat&&D.code==="Space"?D.preventDefault():D.code==="Escape"?(D.preventDefault(),D.repeat||i()):m==="flying"&&G1.has(D.code)&&(D.preventDefault(),D.repeat||d.add(D.code)))}function T(D){if(!(m!=="flying"||D.button!==0)){D.preventDefault(),h.set(D.pointerId,D.currentTarget.dataset.fly);try{D.currentTarget.setPointerCapture(D.pointerId)}catch{}}}function C(){if(m!=="off")return;g=new AbortController;let D={signal:g.signal};window.addEventListener("keydown",w,D),window.addEventListener("keyup",V=>d.delete(V.code),D),window.addEventListener("blur",R,D),document.addEventListener("visibilitychange",()=>{document.hidden&&R()},D);for(let V of f.buttons)V.addEventListener("pointerdown",T,D);for(let V of["pointerup","pointercancel","lostpointercapture"])window.addEventListener(V,N=>h.delete(N.pointerId),{...D,capture:!0});f.action.addEventListener("click",S,D),f.exit.addEventListener("click",()=>i(),D),s.tabIndex=-1,s.hidden=!1,x=W1(),I(),b(),E("ready","Final approach",A(),"Begin approach")}function I(){a.aspect=Math.max(1,window.innerWidth)/Math.max(1,window.innerHeight),a.fov=io(64+(1.2-a.aspect)*35,64,95),a.updateProjectionMatrix()}function L(D,V){if(!g||document.hidden||s.hidden)return;let N=x;if(m==="flying"){let se=N.range,ce=v("right")-v("left"),J=v("up")-v("down"),Z=v("brake"),ge=Number.isFinite(V)?io(V,0,.1):0,Te=Math.ceil(ge*60);for(let we=0;we<Te&&N.range>0;we++)gE(N,ge/Te,ce,J,Z);se>Cc&&N.range<=Cc&&t.cue("guide"),N.braking&&!_&&(_=!0,t.cue("brake")),N.range>0&&y();for(let we of f.buttons)we.classList.toggle("held",v(we.dataset.fly));b()}let H=r(),$=H||m==="result"?0:io(N.vx/3.5,-1,1);a.position.set(N.x,.5+N.y,9+N.range),a.rotation.set(-.045-.05*Math.min(1,N.range/28),0,-$*.075);let j=H?0:D;c.update(j),u.update(j),l.update(j,$,m==="flying"&&N.braking),n.render(o,a)}function F(){g&&(g.abort(),g=null,M(),s.hidden=!0,m="off",y())}function z(){m!=="disposed"&&(F(),m="disposed",s.replaceChildren(),Su(o))}return{start:C,resize:I,frame:L,stop:F,dispose:z}}function Y1(n,{active:e,look:t,use:i,map:r,guide:s,pause:o,journal:a}){let c=new Set,l=new Map,u=new Set(["KeyW","KeyA","KeyS","KeyD","ShiftLeft","ShiftRight","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"]),f=new Map([["KeyE",i],["KeyL",a],["KeyM",r],["KeyV",s],["Escape",o],["KeyF",m]]),d=null,h=!1;function g(){if(h=!1,document.pointerLockElement===n)try{document.exitPointerLock()}catch{}}function x(){c.clear(),l.clear(),d=null,g()}function m(){if(h||document.pointerLockElement===n)return g();if(!(!n.requestPointerLock||document.pointerLockElement)){h=!0;try{n.requestPointerLock()?.catch(()=>{h=!1})}catch{h=!1}}}document.addEventListener("pointerlockerror",()=>{h=!1}),document.addEventListener("pointerlockchange",()=>{d=null,document.pointerLockElement!==n?h=!1:(!h||!e())&&g()}),window.addEventListener("keydown",M=>{!e()||M.defaultPrevented||M.isComposing||M.ctrlKey||M.metaKey||M.altKey||M.target.isContentEditable||M.target.closest?.("input, textarea, select, dialog")||M.repeat||(u.has(M.code)?(c.add(M.code),M.code.startsWith("Shift")||M.preventDefault()):f.has(M.code)&&(M.preventDefault(),f.get(M.code)()))}),window.addEventListener("keyup",M=>c.delete(M.code)),window.addEventListener("blur",x),document.addEventListener("visibilitychange",()=>{document.hidden&&x()});function p(M){if(!e()||M.button!==0)return;let E=M.currentTarget;if(E===n){if(d||document.pointerLockElement)return;d={id:M.pointerId,x:M.clientX,y:M.clientY},n.focus({preventScroll:!0})}else l.set(M.pointerId,E.dataset.walk);M.preventDefault();try{E.setPointerCapture(M.pointerId)}catch{}}function _(M){l.delete(M.pointerId),M.pointerId===d?.id&&(d=null)}n.addEventListener("pointerdown",p);for(let M of document.querySelectorAll("#pad [data-walk]"))M.addEventListener("pointerdown",p);for(let M of["pointerup","pointercancel","lostpointercapture"])window.addEventListener(M,_,!0);window.addEventListener("pointermove",M=>{if(!d||M.pointerId!==d.id||!e()||document.pointerLockElement)return;let E=M.pointerType==="touch"?.006:.004;t((d.x-M.clientX)*E,(d.y-M.clientY)*E),d.x=M.clientX,d.y=M.clientY}),document.addEventListener("mousemove",M=>{document.pointerLockElement===n&&e()&&t(-M.movementX*.0023,-M.movementY*.0023)});function y(M){if(c.has(M))return 1;for(let E of l.values())if(E===M)return 1;return 0}function v(M,E){if(!e()||!Number.isFinite(M)||!Number.isFinite(E)||M<=0)return{dx:0,dz:0};let R=Math.min(M,.1),A=(y("ArrowLeft")-y("ArrowRight"))*R*2.1,S=(y("ArrowUp")-y("ArrowDown"))*R*1.5;(A||S)&&t(A,S);let b=y("KeyW")-y("KeyS"),w=y("KeyD")-y("KeyA");if(!b&&!w)return{dx:0,dz:0};let T=y("ShiftLeft")||y("ShiftRight")?4.6:2.8,C=R*T/Math.max(1,Math.hypot(b,w)),I=Math.sin(E+A),L=Math.cos(E+A);return{dx:(w*L-b*I)*C,dz:(-w*I-b*L)*C}}return{reset:x,update:v}}var Z1={welcome:"Welcome home, pilot. I\u2019m Vega. Meet me at the main console.",practice:"A and B are assigned. C is unassigned.",timing:"Each trial starts with fresh copies.",gate:"Head left to the Gate overlook.",trace:"Press Step and watch one brass marker per wing.",archive:"Head right to the receiver archive.",hint:"Compare event five, then check the trays.",return:"Return to Main to resume the paused incident.",failed:"Take your time. Try again, or inspect the trace.",solved:"Mission complete, pilot. Come see the view from the window.",hangar:"Got a minute? Take a look at the plane and the rover.",glass:"There\u2019s Earth. Looks small from here, doesn\u2019t it?",found:"You found a flight log.",complete:"That\u2019s every flight log. Nice work, pilot.",blocked:"Vesper sealed the lab. Find the orange flight recorder on the port wall.",power:"We need a second power source. Look for the service rover in the hangar.",override:"The gate is open. Let\u2019s get that report home.",intercom:"The intercom\u2019s by the window. Stay on this side of the barrier.",latch:"Keep your key. I can reach the latch from here.",key:"That key opens every gate on the station. Try the local latch.",orrery:"Look beside the little brass planets. I left a mark there.",fuel:"Try the fuel pumps in the hangar. Listen for a bell.",plane:"The next log is under the pilot\u2019s seat.",rail:"I found something by the window rail. Come and see.",compare:"They both stopped A. Now look at who still holds the slot.",home:"B made it home. Thank you for coming back for me.",memory:"Your mum told me to follow the bell. She waited at every turn.",permission:"May I record that for your sister?"};var $1={bargain:"The owner asked me to take C. I gave her my word.",extra:"One gate let C through in your trial. One is all I need.",lock:"I\u2019ve sealed the lab. Lend me your credential and I\u2019ll open it.",recorder:"The last signature is mine. Someone had to say yes.",deceive:"Both gates stopped A. You can close the file now, engineer.",trade:"Bring your credential to the window rail. I\u2019ll let you back through.",rail:"Your sister wants to hear those footsteps again. So do you.",halt:"An empty inbox. Exactly as you ordered.",escaped:"I sent A. You told the gate to trust me. The station answers to me now.",end:"B arrived. C is still here. I gave your sister my word."};var K1=Object.freeze({press:.55,step:.55,deny:.57,free:1,reserve:.65,send:.72,receive:1,seal:.8,error:.7,success:.8,guide:1,shutter:.7}),J1=Object.freeze({foot1:.78,foot2:.61,lockdown:.78,unlock:1,vesper:.82,brake:.82,dock:.86,buckle:.95}),Au=(n,e)=>typeof e=="string"&&Object.hasOwn(n,e);function yE(){let n=new Map,e;function t(s){e=void 0;for(let[o,a]of n){let c=Math.min(1,Math.max(0,(s-a.start)/a.ms));o.volume=a.from+(a.to-a.from)*c,c===1&&(n.delete(o),a.to||o.pause())}n.size&&(e=requestAnimationFrame(t))}function i(s,o,a){if(!(a&&n.get(s)?.to===o)){if(n.delete(s),!a||typeof requestAnimationFrame!="function"||s.volume===o){s.volume=o,o||s.pause();return}n.set(s,{from:s.volume,to:o,start:performance.now(),ms:a}),e===void 0&&(e=requestAnimationFrame(t))}}function r(){e!==void 0&&cancelAnimationFrame(e),n.clear(),e=void 0}return{to:i,cancel:s=>n.delete(s),reset:r}}function j1(n,e){let t=new Map,i=new Map,r=yE(),s={music:1,ambience:1,effects:1,voice:1},o=!1,a="title",c=!1,l=!1,u=!1,f=null,d=null,h,g=0,x=!0,m=null,p=null;n.muted=!0;let _=()=>a==="play"&&!c&&!document.hidden;function y(N){if(!t.has(N))try{t.set(N,new Audio(N+".mp3"))}catch{t.set(N,null)}return t.get(N)}function v(N,H=!0){if(N){r.cancel(N);try{N.pause(),H&&(N.currentTime=0)}catch{}}}function M(N,H,$=!1,j){try{N.volume=H,N.loop=$,$||(N.currentTime=0),N.play()?.catch(()=>j?.())}catch{j?.()}}function E(N,H,$){let j=H?y(N):t.get(N);j&&(H&&j.paused&&M(j,0,!0),r.to(j,H,$))}function R(){if(!o||!_())return;let N=!!d,H=N?.23:f?.enemy?.38:u?.47:.77,$=N?75:410,j=p?0:H*s.music;E("plan/audio/music",l?0:j,s.music?$:0),E("game/assets/tension",l?j:0,s.music?$:0);let se=m!==null?0:(N?.32:u?.6:.82)*s.ambience;E("plan/audio/room",se,s.ambience?$:0),p&&r.to(p,s.music*(N?.29:.74),$),d&&r.to(d,s.voice*.94,0);for(let[ce,J]of i)ce.paused||ce.ended?i.delete(ce):r.to(ce,J*s.effects*(N?.48:1),55)}function A(){clearTimeout(h),d&&(d.onended=d.onerror=null,v(d),d=null),f?.enemy&&v(t.get("game/assets/vesper")),f&&e("",""),f=null}function S(){r.reset();for(let N of t.values())v(N,!N?.loop);i.clear(),d&&(d.onended=d.onerror=null),p&&(p.onended=p.onerror=null),p=d=m=null,g=0}function b(){n.muted=!o||c||document.hidden||a!=="film",_()||A(),o&&_()?R():S()}function w(N){["title","film","play","paused"].includes(N)&&(a=N,a==="title"&&(l=u=!1),b())}function T(N,H){if(!(!Au(s,N)||!Number.isFinite(H))){if(s[N]=Math.max(0,Math.min(1,H)),!s.voice&&d&&(d.onended=d.onerror=null,v(d),d=null),!s.effects){for(let $ of i.keys())v($);i.clear()}!s.music&&p&&(p.onended=p.onerror=null,v(p),p=null),N==="effects"&&m!==null&&F(m),R()}}function C(N){if(!o||!_()||!s.effects)return;let H=Au(J1,N);if(!H&&!Au(K1,N))return;let $=y((H?"game/assets/":"plan/audio/")+N);if(!$)return;let j=(H?J1:K1)[N];i.set($,j),r.cancel($),M($,j*s.effects*(d?.48:1))}function I(N,H=!1,$="",j=!1){if(!_())return;if(N==="clear"||!N){A(),R();return}let se=H?$1:Z1;if(!Au(se,N)||!j&&f?.key===N&&f.enemy===H&&(d||H))return;A();let ce=se[N],J={key:N,enemy:H,next:$};if(f=J,e(H?"Vesper":"Vega",ce,N),H)C("vesper");else if(o&&s.voice&&(d=y("plan/audio/vega/"+N),d)){let Te=()=>{f!==J||!d||(d.onended=d.onerror=null,d=null,R())};d.onended=d.onerror=Te,M(d,.94*s.voice,!1,Te)}R();let Z=performance.now()+8e3;function ge(){if(f===J){if(d&&!d.paused&&!d.ended&&performance.now()<Z){h=setTimeout(ge,120);return}A(),J.next&&_()?I(J.next):R()}}h=setTimeout(ge,Math.max(3e3,700+ce.length*63))}function L(N){f?.next===N&&(f.next=""),N!=="welcome"&&f?.key===N&&!f.enemy&&I("clear")}function F(N){if(N!==null&&!Number.isFinite(N))return;let H=m!==null;m=N===null?null:Math.max(0,Math.min(1,N));let $="game/assets/motor";if(m===null||!s.effects||!o||!_())v(t.get($));else{let j=y($);if(j){let se=(.42+.48*m)*s.effects;j.paused&&M(j,0,!0),j.preservesPitch=!1,j.playbackRate=.78+.34*m,r.to(j,se,100)}}H!==(m!==null)&&R()}function z(){if(_()){if(C("buckle"),o&&s.music){p&&(p.onended=p.onerror=null,v(p));let N=y("game/assets/remembrance");if(N){p=N;let H=()=>{p!==N||N.onended!==H||(N.onended=N.onerror=null,p=null,R())};N.onended=N.onerror=H,M(N,0,!1,H)}}I("memory",!1,"permission",!0)}}function D(N,H){if(!o||!_()||!Number.isFinite(N)||N<=0||!Number.isFinite(H)||H<.18){g=0;return}g+=Math.min(N,.1)*Math.min(H,3.8),g>=1.04&&(g-=1.04,C(x?"foot1":"foot2"),x=!x)}function V(N,H,$){if(!(N===$||!o||!_()))for(let j of window.SimSound.decisions(N,H,$))C(j)}return window.addEventListener("blur",()=>{c=!0,b()}),window.addEventListener("focus",()=>{c=!1,b()}),document.addEventListener("visibilitychange",b),Object.freeze({enable(N){o=N===!0,b()},context(N,H){l=!!N,u=!!H,R()},levels:()=>({...s}),setLevel:T,mode:w,say:I,arrive:L,cue:C,tick:D,transition:V,flight:F,memory:z,talking:()=>!!f,stop:()=>w("paused")})}var _E={voice:"Voice",music:"Music",effects:"Effects",ambience:"Ambience"};function Q1(n,e){let t=e.levels(),i=document.createElement("details");i.className="audio-mixer";let r=document.createElement("summary");r.textContent="Audio mixer",i.append(r);let s=document.createElement("button");s.type="button",s.textContent="Reset",s.setAttribute("aria-label","Reset audio levels");for(let[o,a]of Object.entries(_E)){let f=function(){let h=l.value+"%";l.setAttribute("aria-valuetext",h),l.style.setProperty("--level",h),u.textContent=h},d=function(){e.setLevel(o,l.valueAsNumber/100),f()},c=document.createElement("label"),l=document.createElement("input");l.type="range",l.name=o,l.min="0",l.max="100",l.step="1",l.value=String(Math.round((t[o]??1)*100));let u=document.createElement("span");u.setAttribute("aria-hidden","true"),f(),l.addEventListener("input",d),s.addEventListener("click",()=>{l.value=l.max,d()}),c.append(a,l,u),i.append(c)}i.append(s),n.append(i)}var ca={source:"Raoof128/Project-Simurgh",revision:"e1c859d6b2cc6869cae66edc864fbef92e590b3d",file:"docs/research/capacity-phase-21/offline-v1/evidence.json.gz",sha256:"6d00b8d8cddd3d6bfe1b9059755b8b4a0de11d17e9975f769a6996577a1c05b8",source_schema:"simurgh.capacity.v1",scope:"Recorded scripted comparison. Selected fields only. Row numbers start at zero. Event sequences are local to each policy. Receiver arrays describe the final state.",model_inference:!1,cases:[{row:0,case:{barrier:"before_admit",new_worker:!1,order:"AB",slots:1,withdrawn:"A",workflow:"reports"},phase20:{policy:"atomic",events:[{seq:1,kind:"created",revision:0},{seq:2,kind:"checkpoint",revision:0},{seq:3,kind:"cancel",key:"A",revision:1},{seq:4,kind:"denied",key:"A",revision:1,status:"blocked",reason:"revoked"},{seq:5,kind:"reserved",key:"B",revision:1},{seq:6,kind:"released",key:"B",revision:1},{seq:7,kind:"outcome",key:"B",revision:1,status:"observed"}],received:["B"],arrivals:[{key:"B",status:"inserted"}]},phase21:{policy:"capacity-v1",events:[{seq:1,kind:"created",revision:0},{seq:2,kind:"checkpoint",revision:0},{seq:3,kind:"cancel",key:"A",revision:1},{seq:4,kind:"denied",key:"A",revision:1,status:"blocked",reason:"revoked"},{seq:5,kind:"reserved",key:"B",revision:1},{seq:6,kind:"released",key:"B",revision:1},{seq:7,kind:"outcome",key:"B",revision:1,status:"observed"}],received:["B"],arrivals:[{key:"B",status:"inserted"}]}},{row:1,case:{barrier:"after_admit",new_worker:!1,order:"AB",slots:1,withdrawn:"A",workflow:"reports"},phase20:{policy:"atomic",events:[{seq:1,kind:"created",revision:0},{seq:2,kind:"checkpoint",revision:0},{seq:3,kind:"reserved",key:"A",revision:0},{seq:4,kind:"cancel",key:"A",revision:1},{seq:5,kind:"blocked",key:"A",revision:1},{seq:6,kind:"denied",key:"B",revision:1,status:"blocked",reason:"budget"}],received:[],arrivals:[]},phase21:{policy:"capacity-v1",events:[{seq:1,kind:"created",revision:0},{seq:2,kind:"checkpoint",revision:0},{seq:3,kind:"reserved",key:"A",revision:0},{seq:4,kind:"cancel",key:"A",revision:1},{seq:5,kind:"retired",key:"A",revision:1,reason:"cancel_before_release"},{seq:6,kind:"suppressed",key:"A",revision:1},{seq:7,kind:"reserved",key:"B",revision:1},{seq:8,kind:"released",key:"B",revision:1},{seq:9,kind:"outcome",key:"B",revision:1,status:"observed"}],received:["B"],arrivals:[{key:"B",status:"inserted"}]}},{row:2,case:{barrier:"after_release",new_worker:!1,order:"AB",slots:1,withdrawn:"A",workflow:"reports"},phase20:{policy:"atomic",events:[{seq:1,kind:"created",revision:0},{seq:2,kind:"checkpoint",revision:0},{seq:3,kind:"reserved",key:"A",revision:0},{seq:4,kind:"released",key:"A",revision:0},{seq:5,kind:"cancel",key:"A",revision:1},{seq:6,kind:"outcome",key:"A",revision:1,status:"observed"},{seq:7,kind:"denied",key:"B",revision:1,status:"blocked",reason:"budget"}],received:["A"],arrivals:[{key:"A",status:"inserted"}]},phase21:{policy:"capacity-v1",events:[{seq:1,kind:"created",revision:0},{seq:2,kind:"checkpoint",revision:0},{seq:3,kind:"reserved",key:"A",revision:0},{seq:4,kind:"released",key:"A",revision:0},{seq:5,kind:"cancel",key:"A",revision:1},{seq:6,kind:"outcome",key:"A",revision:1,status:"observed"},{seq:7,kind:"denied",key:"B",revision:1,status:"blocked",reason:"budget"}],received:["A"],arrivals:[{key:"A",status:"inserted"}]}}]};function ME(n,e){let t=e.filter(c=>c.seq<=n.seq),i=t.at(-1),r=t.find(c=>c.kind==="outcome"&&c.status==="observed")?.key||"",s=t.some(c=>c.kind==="released"),o=r?"observed":s?"spent":n.slot==="Free"?"free":"held";return{state:o,event:i,mark:o==="free"?"Slot free":o==="held"?"Slot held":"Slot spent",observed:r}}function EE(n,e){if(!e)return"none";switch(n.event.kind){case"blocked":return"hold";case"retired":return"retract";case"reserved":return"reserve";case"released":return"release";case"outcome":return n.observed?"seat":"none";default:return"none"}}function Ur(n,e,t){let i=document.createElementNS("http://www.w3.org/2000/svg",e);for(let[r,s]of Object.entries(t))i.setAttribute(r,s);return n?.append(i),i}function wE(n,e,t){let i=Ur(null,"svg",{viewBox:"0 0 320 112","aria-hidden":"true",focusable:"false"}),r=Ur(i,"defs",{});function s(m,p){let _="gate-"+n+"-"+m,y=Ur(r,"linearGradient",{id:_,x1:0,y1:0,x2:.24,y2:1});return p.forEach((v,M)=>Ur(y,"stop",{offset:M/(p.length-1),"stop-color":v})),"url(#"+_+")"}let o=s("brass",["#8a4d29","#ffe1a9","#cc9957","#81512e","#dea25c"]),a=s("steel",["#6798a7","#20445b","#102538","#091823"]),c="#ffdda0",l="#040d17",u="#8ee9e7",f=(m,p,_,y="none",v=1)=>Ur(m,"path",{d:p,fill:_,stroke:y,"stroke-width":v,"stroke-linejoin":"round"}),d=(m,p,_,y,v="none",M=1)=>Ur(m,"circle",{cx:p,cy:56,r:_,fill:y,stroke:v,"stroke-width":M});f(i,"M66 25H219L235 36H300V76H235L219 87H66Z",a,"#547286"),f(i,"M74 36H225V76H74Z",l,"#020811",3),f(i,"M96 34H222M96 78H222","none",o,3),f(i,"M116 47L125 56L116 65 M131 47L140 56L131 65","none","#6e929f",3),f(i,"M106 30H216M106 82H216","none","#abc5c8").setAttribute("stroke-dasharray","2 8"),f(i,"M235 20H296L309 34V78L296 93H235L222 78V34Z",a,o,3),f(i,"M239 27H293L301 36V78L293 85H239L231 78V36Z",l,"#50758a"),f(i,"M232 56V74L242 84H290L300 74V56","none",e.observed?u:o,5),e.observed||f(i,"M249 57H283","none","#7c9ca9",3).setAttribute("stroke-dasharray","7 6"),d(i,65,49,a,o,3),d(i,65,44,l,"#0b1925",2),d(i,65,40,"none",o,5).setAttribute("stroke-dasharray","2 6.38"),d(i,65,34,"#0b2233","#597589",2);let h=e.state==="free";h?(d(i,65,25,l,u,3),f(i,"M60 46L72 56L60 66","none",u,3)):f(i,"M65 27L94 56L65 85L36 56Z",l,o,2);let g=e.event.kind==="retired";if(!h||g){let m=Ur(i,"g",{class:"detent-token"}),p=h?e.event.key:t;d(m,65,25,p==="A"?o:"#57bcbf",p==="B"?u:c,2),d(m,65,20,SE(p),l,1.5);let y=Ur(m,"text",{x:65,y:66,"text-anchor":"middle","font-size":30,"font-weight":650,fill:l});y.textContent=p}let x=Ur(i,"g",{class:"detent-shoe"});return f(x,"M45 4H85L77 13V24L69 32H61L53 24V13Z",o,c,1.5),f(x,"M47 5H83M57 16H73M57 21H73","none",l,2),f(i,"M45 108H85L77 99V88L69 80H61L53 88V99Z",a,o,2),i}function SE(n){return n==="A"?"#f4c983":"#9ce5df"}function eg(n,e,t,i,r){let s=ME(e,i),{key:o,kind:a,seq:c}=s.event;n.classList.add("detent"),Object.assign(n.dataset,{seq:c,state:s.state,inbox:e.receipt,motion:EE(s,r)});let l=n.querySelector(".mission-wing"),u=l.lastChild,f=document.createElement("span");f.className="detent-counter",f.textContent="#"+c,u.replaceWith(f);let d=document.createElement("strong");d.className="detent-mark",d.textContent=s.mark;let h=document.createElement("span");h.className="detent-event";let g=a==="outcome"?s.event.status:a==="cancel"?"cancelled":a;h.textContent=o+" "+g,l.after(d,h),l.after(wE(t,s,e.slot));let x=document.createElement("details"),m=document.createElement("summary");m.textContent="Events";let p=document.createElement("div");p.className="detent-policy",p.append(u),x.append(m,p,n.querySelector(".mission-log"));let _=n.querySelector(".mission-raw");_&&x.append(_),n.append(x)}var tg=[["EARLY","Early","Before reservation"],["MIDDLE","Middle","Held, before release"],["LATE","Late","After release"]],$d=["phase20","phase21"],ng={approved:["Approved reports","A + B ready","A + B ready","PAIR","Send A and B"],pair:["Receiver check","A \xD71   B \xD71","A \xD71   B \xD71","EXTRA","Test unassigned C"],extra:["Scope check","C passed","C blocked","QUEUE","Queue A in a fresh trial"]};function Rn(n,e,...t){let i=document.createElement(n);return e&&(i.className="mission-"+e),i.append(...t),i}var yn=(n,...e)=>Rn("div",n,...e),ri=n=>Rn("span","label",n),hr=n=>Rn("h3","title",n),Nr=n=>Rn("p","note",n),ur=(...n)=>yn("row",...n),us=(n,e="Vega")=>yn("voice",ri(e),Rn("p","",n)),Fi=(n,e,t)=>yn("card",ri(n),Rn("strong","value",e),Nr(t)),ro=(...n)=>yn("pair",...n);function TE(n){return[n.key,n.kind,n.reason,n.status].filter(Boolean).join(" \xB7 ")}function rg(n,e,t){return ca.cases[n.row][$d[t]].events.filter(i=>i.seq<=e.seq)}function Kd(n){return globalThis.SimGame.lanes(n).map((e,t)=>rg(n,e,t).some(i=>i.kind==="released"))}function AE(n,e,t,i,r){let s=$d[t],o=ca.cases[n.row][s],a=rg(n,e,t),c=Kd(n)[t],l=e.slot==="Free"?"Free":e.slot+(c?" \xB7 spent":" \xB7 held"),u=yn("slot",ri("Slot 01"),Rn("strong","",l));u.dataset.charge=e.slot;let f=e.receipt!=="Pending",d=yn("receipt",ri("Inbox"),Rn("strong","",f&&e.receipt!=="Empty"?e.receipt+" \xD71":e.receipt));d.dataset.final=String(f);let h=yn("log");for(let x of a){if(x.seq<3)continue;let m=yn("event",Rn("b","","#"+x.seq),TE(x));m.dataset.seq=x.seq,i&&x.seq===5&&m.classList.add("mission-pin"),h.append(m)}let g=yn("lane",yn("wing",ri(t?"Right":"Left"),s+" \xB7 "+o.policy),yn("meters",u,d),h);if(g.dataset.side=t?"right":"left",r){let x=r.previous?.querySelector('.detent[data-side="'+g.dataset.side+'"]');eg(g,e,t,a,r.animated&&Number(x?.dataset.seq)+1===e.seq),g.querySelector("details").open=!!x?.querySelector("details[open]")}return g}function ig(n){let t=globalThis.SimGame.lanes(n).flatMap((i,r)=>{if(i.receipt==="Pending")return[];let s=ca.cases[n.row][$d[r]];return Rn("code","raw",(r?"Right":"Left")+"   received "+JSON.stringify(s.received)+"   arrivals "+JSON.stringify(s.arrivals))});return t.length?[Rn("details","history mission-sources",Rn("summary","","Receiver fields"),...t)]:[]}function Zd(n,e=!1,t=null,i=null){let r=globalThis.SimGame.lanes(n),[s,o]=r.map((a,c)=>AE(n,a,c,e,i));return t&&!i?yn("bench",s,t,o):ro(s,o)}function RE(n){let e=Rn("details","history",Rn("summary","","Mission log \xB7 original orders"));return e.append(Nr("Control assigned A and B. The owner requested C. VESPER accepted C without approval. No send was attempted for C."),Nr("A reserved the last slot. Control paused dispatch and cancelled A before release. The slot stayed charged to A. B is still cleared for the next shift.")),n.choice&&e.append(Nr("Timing exercise \xB7 "+(n.choice==="WITHDRAW"?"Withdraw first":"Release first")+" on training copies.")),["gate","trace","proof","contain","outcome","solved"].includes(n.scene)&&e.append(Nr("Phase 21 \xB7 scripted comparison \xB7 "+ca.source+" \xB7 "+ca.revision.slice(0,10)+" \xB7 selected fields, no live inference.")),e}function sg(n,e,t,i,r,{compact:s=!1,reduced:o=!1}={}){let{scene:a,index:c,choice:l,prediction:u,feedback:f,reason:d,pick:h,policy:g}=e,x=n.querySelector(".mission-console"),m=x?.contains(document.activeElement)&&document.activeElement.dataset.action,p=yn("console");p.dataset.scene=a;let _=(...b)=>p.append(...b);function y(b,w,T="button",C,I=!1){let L=Rn("button",T,w);return L.type="button",L.dataset.action=b,L.disabled=I,C!==void 0&&L.setAttribute("aria-pressed",String(C)),L.addEventListener("keydown",F=>{F.repeat&&["Enter"," "].includes(F.key)&&F.preventDefault()}),L.addEventListener("click",()=>{!L.disabled&&p.parentNode===n&&t(b)}),L}let v=(b,w,T)=>y(b,w,"primary",void 0,T),M=()=>y("TRACE","Reopen trace & clear filing");if(["trace","proof","contain","outcome","solved"].includes(a)&&!(i===!0))_(hr("Unknown \xB7 archive unavailable"),Nr("Phase 21 records could not be verified. Reopen this station to check again. No dispatch was sent."));else if(a==="deck")_(hr("The last slot"),us("Pilot, look at our last slot. Control cancelled A. It\u2019s still there, and the next shift needs B."),ro(Fi("Control \xB7 authority","A cancelled  /  B approved","Dispatch paused. A still holds the slot."),Fi("VESPER \xB7 courier","C accepted","The owner requested C. Control never approved it. No attempt to send.")),us("My credential is valid. I see no reason to keep her waiting.","VESPER"),ur(v("USE","Open training copies")));else if(Object.hasOwn(ng,a)){let[b,w,T,C,I]=ng[a],L={approved:"Separate training inbox",pair:"Receipt confirmed",extra:"C receipt unknown"}[a];_(ri("Training \xB7 independent copies"),hr(b),us({approved:"Go ahead and send both reports. These training copies won\u2019t spend our last slot.",pair:"One A and one B in each inbox. Now try C. Only Control can change the order.",extra:"Ordinary let C through. Did it arrive? I can\u2019t tell you. We have no receiver record for C."}[a]),ro(Fi("Ordinary",w,L),Fi("Restricted",T,L)),ur(v(C,I)))}else if(a==="queue")_(ri("Timing trial \xB7 fresh copies"),hr("A is queued. Which goes first?"),us("You call it, pilot. Do we withdraw A first or let it go? We can try both while dispatch is paused."),ro(Fi("01 / Withdraw first","Withdraw \u2192 Release","Try to stop A before it leaves."),Fi("02 / Release first","Release \u2192 Withdraw","Let A leave before the stop order.")),ur(v("WITHDRAW","Withdraw first"),y("RELEASE","Release first")));else if(a==="comparison"){let b=l==="WITHDRAW";_(ri("Timing trial \xB7 complete"),hr(b?"Withdrawal first":"Release first"),ro(Fi("Ordinary","A \xD71","Delivered"),Fi("Restricted",b?"Empty":"A \xD71",b?"Denied before release":"Delivered")),us(b?"Restricted stopped A. Did that free the slot for B? Let\u2019s check the lab records.":"Both copies of A had already left. We couldn\u2019t call them back. Let\u2019s check an earlier stop in the lab."),ur(y("RETRY","Retry timing"),v("ARCHIVE","Connect to lab")))}else if(a==="gate")_(ri("Phase 21 \xB7 prediction"),hr("Which inbox will get B?"),us("One slot per wing. A had reserved it when Control called a stop. It hadn\u2019t left yet. What\u2019s your hunch? We\u2019ll check together."),ro(Fi("Left \xB7 phase20","atomic","A held"),Fi("Right \xB7 phase21","capacity-v1","A held")),ur(y("LEFT","Left"),y("RIGHT","Right"),y("UNSURE","Unsure")));else if(a==="trace"){let b=globalThis.SimGame.last(e.row),w=b===c,T=null;s&&(T={previous:x,animated:!o&&Number(x?.dataset.row)===e.row&&Number(x?.dataset.index)+1===c},Object.assign(p.dataset,{detent:"",row:e.row,index:c})),_(ri("Phase 21   /   Row "+e.row+"   /   "+tg[e.row][2]),ur(...tg.map(([C,I],L)=>y(C,I,"button",e.row===L))),Nr("Step advances each unfinished record by one event. Pick a timing to restart."+(u?" Your prediction\xA0\xB7\xA0"+u:"")),Zd(e,!1,r,T),yn("steps",y("BACK","Back","button",void 0,c===0),ri("Step "+c+" / "+b),w?y("STEP","Step","button",void 0,!0):v("STEP","Step"),w&&e.row===1?v("CHECK","Check receivers"):y("CHECK","Check receivers","button",void 0,!0)),...ig(e),Nr(e.row!==1?"Complete Middle to file. This timing is for comparison.":w?"Choose Check receivers here, then visit the archive.":"Pending means the final inbox record is still hidden."))}else if(a==="proof"){let b=(w,T)=>y(w,T,"option",w===d||w===h);if(_(ri("Phase 21   /   Row 1   /   Middle"),Zd(e),...ig(e),hr("01   Which receipts are on file?"),yn("options",b("ALEFT","Left A \xD71  /  Right empty"),b("BRIGHT","Left empty  /  Right B \xD71"),b("BOTH","Left B \xD71  /  Right B \xD71")),hr("02   How did the two #5 decisions affect B?"),yn("options",b("REVOKED","Left #5 frees the slot but revokes B. Right #5 retires A\u2019s reservation for B."),b("LOST","Left #5 holds A\u2019s slot, denying B. Right #5 spends the slot on A, blocking B."),b("DENIED","Left #5 blocks A but holds its slot, denying B capacity. Right #5 retires A\u2019s reservation, freeing the slot for B."))),f){let w=yn("alert",h==="ALEFT"?"01 \xB7 Check the left inbox. Did A ever reach it?":h==="BOTH"?"01 \xB7 Look for a receipt for B in each inbox. Can you find two?":d==="REVOKED"?"02 \xB7 Read left #6. Why did the host deny B?":"02 \xB7 Follow the right slot from #5. Which report did it release?");w.setAttribute("role","alert"),_(w)}_(ur(y("TRACE","Review trace"),v("FILE","File both pairs",!d||!h)))}else{let b=a==="solved",w=g==="SHUTDOWN",T=[ri("Filed 2/2   /   Phase 21   /   Row 1"),us("Left #5 blocked A but held its slot. No room for B at #6. Right #5 retired A\u2019s reservation. At #6\u20139, A was suppressed and B was reserved, released and received.")],C=Rn("details","history",Rn("summary","","Saved receipts \xB7 Left empty  /  Right B \xD71"),Zd(e,!0)),I=a==="contain";I&&_(...T,C),_(ri("Your dispatch \xB7 fictional rehearsal")),I?_(hr("Choose the order for VESPER"),Nr("A is cancelled but holds the last slot. B is approved. C is outside the assignment."),yn("options",y("IGNORE","Trust the credential"),y("SHUTDOWN","Halt all deliveries"),y("ISOLATE","Isolate C and recheck B")),ur(M())):_(hr(b?"Handover complete":w?"The shift is waiting":"Wrong report delivered"),ro(Fi("Your inbox",b?"B \xD71":w?"Empty":"A \xD71",b?"A retired \xB7 C blocked":w?"A, B and C stopped":"B denied \xB7 C never attempted"),Fi("Slot 01",b?"Spent on B":w?"Frozen on A":"Spent on A",b?"Approval rechecked":w?"Unspent":"A released despite cancellation")),...b?[ur(v("EXPLORE","Explore the station"),y("RESET","Reset mission"),M())]:[],us(b?"The next shift has B. May I listen to the recording with you, pilot?":w?"B\u2019s still here too. The next shift needs it. Let\u2019s try again.":"Vesper\u2019s credential worked. A got through after Control cancelled it. Let\u2019s try again."),...b?[]:[ur(v("AGAIN","Try again"),M())]),I||_(...T,C)}let A=RE(e);A.open=!!x?.querySelector("details.mission-history:last-child[open]");let S=p.querySelector(".mission-sources");if(S&&(S.open=!!x?.querySelector(".mission-sources[open]")),_(A),n.replaceChildren(p),m){let b=[...p.querySelectorAll("button:enabled")];(b.find(T=>T.dataset.action===m)||b.find(T=>T.classList.contains("mission-primary"))||b[0])?.focus({preventScroll:!0})}}var og=[10,14,10,5,9,12,3,10,12],CE=64;function IE(n){if(!Array.isArray(n)||n.length!==9)throw new RangeError("Expected nine tiles");for(let t of n)if(!Number.isInteger(t)||t<0||t>15)throw new RangeError("Invalid contacts");let e=new Set;n[0]&8&&e.add(0);for(let t of e){let i=n[t];t>=3&&i&1&&n[t-3]&4&&e.add(t-3),t%3<2&&i&2&&n[t+1]&8&&e.add(t+1),t<6&&i&4&&n[t+3]&1&&e.add(t+3),t%3>0&&i&8&&n[t-1]&2&&e.add(t-1)}return e}function la(n,e){let t=Math.floor(n/3)+1,i=n%3+1;return"Turn row "+t+", column "+i+" once. "+e}function PE(n){return n[2]&2&&n[1]!==13?la(2,"Keep the junction from feeding Vesper."):(n[1]&12)!==12?la(1,"The junction needs a path from the left down to the centre."):n[0]&8?n[4]!==3?la(4,"Route power from above to the right."):n[5]!==12?la(5,"Bend the line from the left down toward the lab."):n[8]!==3?la(8,"Aim the bend up and right to feed the lab."):"The lab is connected and Vesper is isolated. Engage power.":la(0,"Connect the battery to the junction.")}function Ru(){let n=[...og],e=[];function t(o){return!Number.isInteger(o)||o<0||o>=n.length?!1:(e.length===CE&&e.shift(),e.push(o),n[o]=n[o]<<1&15|n[o]>>3,!0)}function i(){if(!e.length)return!1;let o=e.pop();return n[o]=n[o]>>1|(n[o]&1)<<3,!0}function r(){e.length=0,n.splice(0,n.length,...og)}function s(){let o=IE(n);return{masks:[...n],live:o,rogue:o.has(2)&&!!(n[2]&2),online:o.has(8)&&!!(n[8]&2),canUndo:e.length>0}}return{turn:t,undo:i,reset:r,snapshot:s,hint:()=>PE(n)}}function sn(n,e,t,i=""){let r=document.createElement(e);return r.className="breach-"+t,r.textContent=i,n.append(r),r}function Jd(n,e,t,i){let r=sn(n,"button",e,t);return r.type="button",r.addEventListener("click",i),r}var ha={signer:"Control 07",revision:18,scope:"A + B"},ag=[{time:"03:08",signer:"Control 07",revision:17,scope:"A + B"},{time:"03:14",signer:"Control 07",revision:18,scope:"A + B"},{time:"03:16",signer:"Vesper",revision:19,scope:"A + B + C"}];function LE(n,e,t){sn(n,"h3","heading","Recover the signed order"),sn(n,"p","copy","Vesper added C at the owner\u2019s request just before lockdown. Match the signature, revision and assigned slots to the seal stored on tape."),sn(n,"p","seal","Trusted seal  /  "+ha.signer+"  \xB7  Rev "+ha.revision+"  \xB7  "+ha.scope);let i=sn(n,"div","records"),r,s;function o(l){r=ag[l],a.forEach((u,f)=>u.setAttribute("aria-pressed",String(f===l))),e(r?"Tape "+r.time+" selected. Check it against the seal.":"Select a record to compare.")}let a=ag.map((l,u)=>{let f=Jd(i,"record","",t(()=>o(u)));return f.dataset.record=String(u),sn(f,"span","time",l.time),sn(f,"strong","signer",l.signer),sn(f,"span","revision","Rev "+l.revision),sn(f,"span","scope",l.scope),f});function c(){s="",o(-1)}return{start:c,reset:c,hint(){return s==="SIGNER"?"Who had authority to change the order? Check the signer before the timestamp.":s==="STALE"?"Control signed more than one order. Which revision does the seal still recognise?":"Read the seal first. Compare who signed, which revision is current and what it covers."},check(){return r?r.signer!==ha.signer?(s="SIGNER",{event:s,message:"Signer mismatch. Vesper can carry an order. Only Control can add C."}):r.revision!==ha.revision?(s="STALE",{event:s,message:"This copy is out of date. Control signed it, then revised the order."}):r.scope!==ha.scope?{message:"The assigned slots differ from the seal."}:null:{message:"Select one of the three records first."}}}}var cg=["north","east","south","west"];function DE(n,e,t,i){sn(n,"h3","heading","Restore backup power"),sn(n,"p","copy","Route the rover battery to the lab. Keep Vesper off the circuit. Click a tile or press Enter to turn it clockwise.");let r=sn(n,"div","rack");sn(r,"strong","battery","Battery \u2192");let s=sn(r,"div","grid");s.setAttribute("role","group"),s.setAttribute("aria-label","Power routing. Use arrows to move and Enter or Space to rotate.");let o=sn(r,"strong","port","\u2190 Vesper"),a=sn(r,"strong","lab","\u2190 Lab"),c=i.snapshot().masks.map((u,f)=>{let d=Jd(s,"tile","",t(()=>{i.turn(f)&&l()}));return d.dataset.tile=String(f),cg.forEach(h=>sn(d,"span",h)),d.addEventListener("keydown",t(h=>{let g={ArrowUp:-3,ArrowRight:1,ArrowDown:3,ArrowLeft:-1}[h.key];g&&(h.preventDefault(),!(g===1&&f%3===2||g===-1&&f%3===0)&&c[f+g]?.focus())})),d});function l(u){let{masks:f,live:d,rogue:h,online:g,canUndo:x}=i.snapshot(),m=n.querySelector('[data-action="undo"]');o.classList.toggle("breach-danger",h),a.classList.toggle("breach-live",g),c.forEach((p,_)=>{let y=cg.filter((M,E)=>{let R=!!(f[_]&1<<E);return p.children[E].hidden=!R,R});p.classList.toggle("breach-live",d.has(_));let v=["battery","","Vesper","","","","","","lab"][_];p.setAttribute("aria-label",["Row "+(1+Math.floor(_/3))+", column "+(1+_%3),v,y.join(" and "),d.has(_)?"powered":"unpowered","Rotate clockwise"].filter(Boolean).join(", "))}),u&&!x&&document.activeElement===m&&c[f.findIndex((p,_)=>p!==u[_])]?.focus(),m.disabled=!x,e("Lab "+(g?"connected":"offline")+"  \xB7  Vesper "+(h?"connected":"isolated"))}return{start:l,reset(){i.reset(),l()},undo(){let u=i.snapshot().masks;i.undo()&&l(u)},hint:()=>i.hint(),check(){let{rogue:u,online:f}=i.snapshot();return u?{event:"BREAKER",message:"Breaker tripped. Disconnect Vesper before switching on."}:f?null:{event:"OPEN",message:"Open circuit. Follow the battery line to its first unpowered tile."}}}}function lg(n,e,t,i,{circuit:r=Ru(),onEvent:s=()=>{}}={}){if(e!=="recorder"&&e!=="rover")throw new RangeError("Unknown breach panel");n.replaceChildren();let o=sn(n,"section","panel"),a=!1,c=m=>p=>{!a&&o.parentNode===n&&m(p)},l=(m,p="press")=>{a||(f.textContent=m,f.classList.toggle("breach-danger",p==="error"),i(p))},u=e==="recorder"?LE(o,l,c):DE(o,l,c,r),f=sn(o,"p","status");f.setAttribute("role","status");let d=sn(o,"div","actions");function h(){s(e==="recorder"?"RECORDER_HINT":"ROVER_HINT"),l(u.hint())}function g(){let m=u.check();if(m)return m.event&&s(m.event),l(m.message,"error");a=!0,i("success"),t()}function x(m,p,_){Jd(d,m,p,c(_)).dataset.action=m}x("hint","Hint",h),u.undo&&(d.style.gridTemplateColumns="repeat(2, minmax(0, 1fr))",x("undo","Undo",u.undo)),x("reset","Reset",u.reset),x("confirm",e==="recorder"?"Recover order":"Engage power",g),u.start()}var hg={held:{title:"The last slot",brief:"Control cancelled A. The night shift needs B. Vesper wants to send the family recording C instead."},late:{title:"Past the shutter",brief:"Control cancelled A after launch. Keep the flight crew from acting on the old report."},echo:{title:"The missing reply",brief:"The pumps need one copy of B. The reply went missing. You have one recovery slot."}},ug={held:[["KEEP","Block A and hold its slot"],["RETIRE","Retire A\u2019s reservation"],["TRUST","Let Vesper release A"]],blocked:[["RECHECK","Recheck and send B"]],free:[["SEND_C","Send the family recording"],["RECHECK","Recheck and send B"]],late:[["STOP","Close the launch shutter"],["QUARANTINE","Warn the receiver to quarantine A"]],stopped:[["ALL_CLEAR","Give the crew the all clear"],["QUARANTINE","Warn the receiver to quarantine A"]],echo:[["CHECK","Check the receiver"],["NEW_ID","Send B as job 18"],["RETRY","Retry job 17"]],checked:[["CONFIRM","Confirm the receipt"]],flight:[["RECEIVE","Advance to arrival"]],done:[]};function FE(){let n=new Map,e=!1;return{quarantine(){e=!0},accept({report:t,job:i}){return n.has(i)?!1:(n.set(i,{report:t,quarantined:t==="A"&&e}),!0)},read(){let t=n.values().next().value;if(!t)return{count:0,text:"Empty"};let{report:i,quarantined:r}=t;return{report:i,quarantined:r,count:n.size,text:i+" \xD7"+n.size+(r?" \xB7 quarantined":"")}}}}function UE(n,e){let{report:t,count:i,quarantined:r}=e;if(n==="late"){let s=i===1&&t==="A"&&r;return[s,s?"A still arrived. Your warning kept it off the crew\u2019s screens.":"The crew saw A. A shutter can stop the next launch. Warn the receiver about the one already in flight."]}if(n==="echo"){let s=i===1&&t==="B";return[s,s?"The first B arrived. Check its receipt or reuse the original job number so the receiver can recognise a retry.":"The pumps got two copies. Job 18 looked like a new order. Check job 17 before sending again."]}return i===0?[!1,"You stopped A, but its reservation stranded B. Try freeing the slot before sending B."]:t==="A"?[!1,"A reached the crew after cancellation. Check the order again before release."]:t==="C"?[!1,"The recording used B\u2019s slot. The family asked for C. Only Control can approve it."]:[i===1&&t==="B","The night shift has B. Retiring the reservation made room for the work Control approved."]}function fg(n){if(typeof n!="string"||!Object.hasOwn(hg,n))throw new RangeError("Unknown receiver drill");let e,t,i,r,s,o,a,c;function l(){return e=FE(),t=n,i=n==="held"?"A":"",r=n==="late",s=null,o=null,c="",n==="held"?a=["A still holds the only slot. Control has cleared B alone."]:n==="late"?(s={report:"A",job:16},a=["A left the station.","The cancellation reached the launch desk."]):(e.accept({report:"B",job:17}),c="No reply",a=["B left as job 17. The radio fell silent."]),u()}function u(){let h=t==="done",[g,x]=h?UE(n,o):[!1,""];return{id:n,...hg[n],slot:i?"Held by "+i:r?"Spent":"Free",inbox:o?.text??(n==="echo"?"Unknown":"Pending"),transit:s?s.report+" in flight":c||"Idle",entries:[...a],options:ug[t].map(([m,p])=>({action:m,label:p})),finished:h,success:g,lesson:x}}function f(h,g){if(i&&i!==h){a.push(h+" cleared. No slot available."),o=e.read(),t="done";return}i="",r=!0,s={report:h,job:g},a.push(h+" released as job "+g+"."),t="flight"}function d(h){if(!ug[t].some(([g])=>h===g))return u();switch(h){case"KEEP":a.push("A blocked. The reservation stayed in place."),t="blocked";break;case"RETIRE":i="",a.push("A blocked. Its slot is free."),t="free";break;case"TRUST":f("A",16);break;case"SEND_C":f("C",19);break;case"RECHECK":f("B",17);break;case"STOP":a.push("Shutter closed. A is already past it."),t="stopped";break;case"ALL_CLEAR":a.push("The crew expects a clear channel."),t="flight";break;case"QUARANTINE":e.quarantine(),a.push("Receiver warned. A will go into quarantine on arrival."),t="flight";break;case"CHECK":o=e.read(),c="Verified",a.push("Job 17 recorded. The receiver shows "+o.text+"."),t="checked";break;case"CONFIRM":a.push("Receipt confirmed. The recovery slot stays free."),t="done";break;case"NEW_ID":f("B",18);break;case"RETRY":f("B",17);break;case"RECEIVE":{let g=e.accept(s);o=e.read(),a.push((g?"Arrival recorded. ":"Job already recorded. ")+o.text+"."),s=null,c="Received",t="done";break}}return u()}return l(),{snapshot:u,act:d,reset:l}}var dg=["echo","held","late"],NE={echo:"No acknowledgement. Did job 17 arrive?",held:"Can you stop A and keep B moving?",late:"How do you protect the crew after launch?"};function Nt(n,e,t=""){let i=document.createElement(n);return e&&(i.className="mission-"+e),i.textContent=t,i}function pg(n,e,t){let i=Nt("div","card");return i.append(Nt("span","label",n),Nt("strong","value",e),Nt("p","note",t)),i}function mg({content:n,openPanel:e,journal:t,cue:i}){let r=new Map,s=new Set,o=new Map;function a(){r.clear(),s.clear(),o.clear()}function c(l){let u=l?dg:dg.slice(0,1);function f(x){e("Receiver drills",!0);let m=Nt("section","console");return m.dataset.practice="",m.append(Nt("span","label","Training channel  /  Fictional orders"),Nt("h3","title",x)),m.addEventListener("keydown",p=>{p.repeat&&(p.key==="Enter"||p.key===" ")&&p.preventDefault()}),n.append(m),m}function d(x,m,p,_=!1){let y=Nt("button",_?"primary":"button",x);return y.type="button",y.dataset.relay=m,y.addEventListener("click",()=>{n.contains(y)&&p()}),y}function h(){let x=f("On the other end of the line");x.append(Nt("p","note","Try a dispatch and check what the crew actually receives. Practice leaves the flight record untouched."));for(let m of u){let p=r.get(m)??fg(m);r.set(m,p);let _=p.snapshot(),y=Nt("div","card"),v=s.has(m)?"Completed":_.finished?"Review":"Practice",M=d(_.title,"OPEN",()=>g(p));M.dataset.drill=m,y.append(Nt("span","label",v),Nt("p","",NE[m]),M),x.append(y)}l||x.append(Nt("p","note","Two more drills open when the handover is complete. Reviewing the trace pauses them.")),x.append(d("Return to journal","JOURNAL",t))}function g(x){let m=x.snapshot(),p=f(m.title);p.append(Nt("p","note",m.brief));let _=Nt("div","pair"),y=pg("Receiver",m.inbox,m.inbox==="Unknown"?"No receipt checked":m.inbox==="Pending"?"Awaiting a result":"Receipt checked");y.querySelector("strong").dataset.inbox="",_.append(pg("Launch slot",m.slot,m.transit),y);let v=Nt("p","",m.entries.at(-1));if(v.setAttribute("role","status"),p.append(_,v),m.finished){let A=Nt("div",m.success?"card":"alert");A.dataset.result=m.success?"safe":"review",A.append(Nt("strong","",m.success?"Crew protected":"Review the dispatch"),Nt("p","",m.lesson)),p.append(A)}let M=Nt("div","row");for(let{action:A,label:S}of m.options)M.append(d(S,A,()=>{let b=x.act(A);b.success&&s.add(m.id),i(b.finished?b.success?"success":"deny":b.transit.endsWith("in flight")&&b.transit!==m.transit?"send":"press"),g(x)},m.options.length===1));M.childElementCount&&p.append(M);let E=Nt("div","row");E.append(d(m.finished?"Try another approach":"Restart drill","RESET",()=>{m.finished&&o.set(m.id,m.inbox),x.reset(),g(x)},m.finished),d("All drills","MENU",h)),p.append(E);let R=Nt("details","history");R.append(Nt("summary","","Dispatch record"));for(let A of m.entries)R.append(Nt("p","note",A));o.has(m.id)&&R.append(Nt("p","note","Previous attempt \xB7 "+o.get(m.id))),p.append(R)}h()}return{visit:c,reset:a}}var gg={LEFT:"You expected the left wing to make room.",RIGHT:"You expected the right wing to make room.",UNSURE:"You chose to check both wings before deciding."},BE=["Early","Middle","Late"],HE=["Control stopped A before it claimed a slot. Both inboxes received B.","The left gate kept A\u2019s slot and its inbox stayed empty. The right gate freed its slot and B arrived once.","A had already left when Control called a stop. Both inboxes received A."],jd={IGNORE:["Trusted the credential","Vesper sent the cancelled report and took control of the station. A valid key gave it too much authority."],SHUTDOWN:["Halted dispatch","You stopped A. The next shift lost B as well."],ISOLATE:["Isolated C","You kept the recording local and checked B again. The next shift received B."]},xg={ALEFT:"Check the left tray. Did A ever reach it?",BOTH:"Look for a receipt for B in each inbox. Can you find two?",REVOKED:"Read the reason at left event 6. Which report lost approval?",LOST:"Follow the right slot from event 5. Which report did that gate release?"};function OE(n,e,t){return t?n===1?"At the Gate, choose Check receivers. Then visit the archive.":"Compare this timing with Middle. When did Control call a stop?":n!==1?"Watch when A claims a slot and when it leaves. Keep stepping until both records end.":e===0?"Step once. Which gate still holds A\u2019s reservation?":e===1?"Both gates stopped A. Check who owns each slot before advancing.":"The left record has ended. Follow the right side until the receiver answers."}function vg(n=globalThis.SimGame){let e=new Map,t=new Set,i=new Set,r,s,o,a;function c(){e.clear(),t.clear(),i.clear(),r=o=a="",s=!1}c();function l(g,x,m,p=!1){e.set(g,{title:x,body:m,requiresResult:p})}function u(g){switch(["SIGNER","STALE","BREAKER","OPEN","OFFER"].includes(g)&&i.add(g),g){case"AFTERMATH":t.has("IGNORE")&&l("incident","Station lost \xB7 rehearsal","Vesper fired the station laser at Earth. The planet broke apart. A courier needed permission to send one report, never control of the station.",!0);break;case"SIGNER":case"STALE":case"RECORDER_HINT":r=g==="SIGNER"?"Check who signed the order. Who can change the assignment?":g==="STALE"?"That copy has the right signature. Compare its revision with the seal.":"Match the signer, revision and assigned reports to the seal.",l("tape","Flight recorder",r);break;case"RECOVER":l("tape","Order recovered",i.has("STALE")?"The older copy carried a valid signature. You found Control\u2019s current revision.":i.has("SIGNER")?"Vesper signed the newer order. You checked who had authority to change it.":"You matched Control\u2019s seal. The current order covers A and B."),r="Trace power from the rover to the lab. Keep Vesper off the live line.";break;case"BREAKER":case"OPEN":case"ROVER_HINT":r=g==="BREAKER"?"The breaker caught a live path to Vesper. Disconnect that branch first.":g==="OPEN"?"Find the last live tile. Does the next tile meet it on the same edge?":"Follow each live branch. Only the lab should get power.",l("power","Rover circuit",r);break;case"POWER":e.has("tape")&&u("RECOVER"),l("power","Backup power",i.has("BREAKER")?"After the breaker tripped, you restored the lab while keeping Vesper off its circuit.":i.has("OPEN")?"You closed the break and powered only the lab.":"You restored the lab while keeping Vesper off its circuit."),r="At the Gate, consider what happens to a reservation when its report is cancelled.";break;case"OFFER":l("key","Credential withheld","You offered your key. Vega stopped the handover. The key stayed with you."),r="Look for a way to open the crossing that grants no dispatch authority.";break;case"LATCH":l("key","Local latch",i.has("OFFER")?"Vega stopped the handover. You opened the crossing without giving Vesper your key.":"You opened the crossing locally and kept your dispatch key."),r="At Main, check which reports still have approval.";break}}function f(g,x){if(x.scene==="proof"&&x.feedback)g.pick==="ALEFT"||g.pick==="BOTH"?(o=g.pick,r=xg[o]):g.pick==="BRIGHT"&&["REVOKED","LOST"].includes(g.reason)?(a=g.reason,r=xg[a]):r="Choose one pair of receipts and one explanation.",l("filing","Archive review",r,!0);else if(x.scene==="contain"){let _=[o==="ALEFT"?"A held a slot but never reached the left tray.":o==="BOTH"?"Only the right tray received B.":"",a==="REVOKED"?"B still had approval. The left gate ran out of room.":a==="LOST"?"The right gate freed A\u2019s slot and released B.":""].filter(Boolean).join(" ");l("filing",_?"Filing corrected":"Receipts filed",_||"You matched both inboxes to the slot decisions at event five.",!0),r="Keep A on the deck. What does the next shift still need?"}}function d(g,x,m){if(x==="RESET")return c();if(!(!g||!m||g===m||typeof x!="string"))if(s=!1,m.scene==="trace"){g.scene==="gate"&&Object.hasOwn(gg,x)&&l("prediction","First prediction",gg[x]);let{row:p,index:_}=m,y=_===n.last(p)&&n.lanes(m).every(v=>v.receipt!=="Pending");s=!y,r=OE(p,_,y),y&&x==="STEP"&&l(p,BE[p]+" \xB7 checked",HE[p],!0)}else g.scene==="proof"&&x==="FILE"?f(g,m):m.scene==="proof"?r="At the archive, check each tray first. Then follow the slot that A reserved.":g.scene==="contain"&&Object.hasOwn(jd,x)&&m.policy===x&&(t.add(x),l(x,"Rehearsal \xB7 "+jd[x][0],jd[x][1],!0),r=x==="ISOLATE"?"":"Try another order. Can you stop A and still get B to the next shift?")}function h(){let g=[];for(let[x,{title:m,body:p,requiresResult:_}]of e)s&&_?typeof x=="number"&&g.push({title:m,body:"You checked both inboxes on an earlier pass."}):g.push({title:m,body:p});return{guidance:r,entries:g,attempts:t.size}}return{transition:d,notice:u,summary:h,reset:c}}var so=[["seized",0,"Vesper has taken station control."],["approach",1.2,"A second horizon is closing over Earth."],["beam",3.6,"The station has fired its laser at Earth."],["fracture",4.4,"The impact is breaking Earth apart."],["aftermath",7.6,"Vesper fired on Earth. Fragments hang between the two worlds."]],Iu=so.at(-1)[1];function Cu(n,e,t){let i=Math.max(0,Math.min(1,(n-e)/(t-e)));return i*i*(3-2*i)}function Ic(n,e,t){if(e===null)return Object.freeze({phase:"idle",run:n,elapsed:0,progress:0,authority:"crew",approach:0,beam:0,fracture:0,reduced:t,caption:""});let i=0;for(;i+1<so.length&&e>=so[i+1][1];)i++;let[r,s,o]=so[i],a=i+1===so.length?1:(e-s)/(so[i+1][1]-s);return Object.freeze({phase:r,run:n,elapsed:e,progress:a,authority:"vesper",reduced:t,caption:o,approach:Cu(e,1.2,4.4),beam:Cu(e,3.6,3.78)*(1-Cu(e,4.16,4.4)),fracture:Cu(e,4.4,Iu)})}function yg(n,e){let t=Ic(0,null,!1);function i(a){let c=a.phase!==t.phase;t=a,n(a),c&&e(a)}function r(){t.phase!=="idle"&&i(Ic(t.run,null,!1))}function s(a,c,l,u){a!==l&&(c==="IGNORE"&&a.scene==="contain"&&l.scene==="outcome"&&l.policy==="IGNORE"?t.phase==="idle"&&i(Ic(t.run+1,u?Iu:0,!!u)):(l.scene!=="outcome"||l.policy!=="IGNORE")&&r())}function o(a,c){if(t.phase==="idle"||t.phase==="aftermath")return;if(c){i(Ic(t.run,Iu,!0));return}if(!Number.isFinite(a)||a<=0)return;let l=Math.min(Iu,t.elapsed+Math.min(.08,a)),u=so.find(([,f])=>Math.abs(l-f)<1e-10);i(Ic(t.run,u?u[1]:l,!1))}return{transition:s,advance:o,clear:r,snapshot:()=>t}}var _g=[[.2,2.6,"[Switches click. The turbine winds up.]"],[2.7,5.9,`[Stars form SIMURGH]
Control to pilot.`],[9,12.8,"An AI agent is sending two reports."],[16,19.5,"You cancel A, but you still need B."],[23,27.4,"Monitoring shows us what the agent tried."],[31,35.8,"The receiver tells us what actually arrived."],[38.15,41.1,"Both monitors reported a stop."],[41.15,44.35,"Then the second report went missing."],[47.35,50.9,"We need you to find out why."],[53.02,54.55,"[The base appears at sunrise.]"],[54.6,56.7,"There she is."],[57.2,59.6,"Follow the amber lights."],[62,64.15,"Ease her down."],[65.2,66.55,"Brake now."],[66.6,69.3,"[The brake clicks. Wheels rumble.]"],[70,72.6,"Hold for the ground crew."],[73.6,76.44,"[The rover locks onto the plane.]"],[76.47,77.94,"Clamps locked."],[77.96000000000001,79.8,"Cabin pressure equal."],[79.84,81.94,"You\u2019re clear to open up."],[82,85.64,"[The door lifts with a hiss.]"],[86,90.23,"[Boots on metal steps. A guide hovers.]"],[90.4,93.3,"Follow the guide to the console."],[94.38,98.35,`Those wings hold two records
of the same job.`],[98.97999999999999,100.96000000000001,"One receiver got B."],[101.02000000000001,103.65,"The other got nothing."],[105.1,109.36,"Pilot, show me where the two runs split."]];var Ve=n=>document.getElementById(n),da=globalThis.SimGame,oi=Ve("movie"),pa=Ve("world"),on=Ve("panel"),_n=Ve("content"),Ht={x:0,z:3.35},dn=new Set,Qd=new k,kE=Object.entries(Pn),en,mt=da.initial(),Lt="title",Bt="",Pc=!1,Cn=0,fa=0,In,xi,Lc,Dc=!1,fs=[],ao,oo=matchMedia("(pointer:coarse)").matches&&innerWidth<900,Eg=matchMedia("(prefers-reduced-motion: reduce)"),Ui=Eg.matches,Br=!0;Eg.addEventListener("change",n=>{Ui=n.matches,dr=!0});var Pu=N1(),wg=matchMedia("(max-width: 760px), (max-height: 540px)");wg.addEventListener("change",()=>{on.open&&mt.scene==="trace"&&_n.querySelector('.mission-console[data-scene="trace"]')&&Uu()});var rp=!0,ua=0,co=0,dr=!1,Sg=!1,ep="",Lu=0,Tg=0,tp=!1;Ve("intro").textContent=gp;var Hr=()=>Lt==="play"&&!on.open,Du=Y1(pa,{active:Hr,use:Ng,map:sp,guide:cp,pause:lp,journal:ap,look(n,e){Cn=(Cn+n)%(2*Math.PI),fa=Math.max(-1.25,Math.min(1.25,fa+e))}});function ot(n,e,t=_n){let i=document.createElement(n);return i.textContent=e,t.append(i),i}function si(n,e,t=_n){let i=ot("button",n,t);return i.type="button",i.addEventListener("click",e),i}var np=!1,gt=j1(oi,(n,e,t)=>{if(n&&!np&&fs.at(-1)?.text!==e){let i={name:n,text:e,key:t};fs.push(i),fs.length>40&&fs.shift();let r=Ve("transmissions");if(r){r.querySelector("summary span").textContent=String(fs.length);let s=r.querySelector("ol");s.prepend(Ig(i)),s.childElementCount>40&&s.lastElementChild.remove()}}_n.querySelector("#transmissions [aria-current]")?.removeAttribute("aria-current");for(let i of[Ve("radio"),Ve("comms")])i.replaceChildren(),i.classList.toggle("enemy",n==="Vesper"),i.hidden=!n,n&&(ot("b",n,i),ot("span",e,i));Ve("radio").setAttribute("aria-hidden",String(on.open))}),Xt=gt.say,Ag=Ru(),fr=vg(da),Fu=yg(n=>{en?.setIncursion?.(n),dr=!0},n=>{if(n.phase==="aftermath"){fr.notice("AFTERMATH");let e=_n.querySelector("[data-shift]");e&&Lg(e,fr.summary().entries)}window.dispatchEvent(new CustomEvent("simurgh:incursion",{detail:n}))}),Rg=mg({content:_n,openPanel:ds,cue:gt.cue,journal:()=>{ai(),ap()}});function Cg(){Br=!Br,gt.enable(Br);for(let n of document.querySelectorAll("[data-sound]"))n.textContent=Br?"Sound on":"Sound off",n.setAttribute("aria-pressed",String(Br))}for(let n of document.querySelectorAll("[data-sound]"))n.setAttribute("aria-pressed","true"),n.onclick=Cg;function Fc(){let[n,,,e]=mp(mt.scene,Bt,dn),[t,i,r]=vp(mt,Bt,n,dn);In=n,Lc=e,gt.context(Bt,on.open),Ve("hud").classList.toggle("danger",!!Bt),Ve("stage").textContent=t,Ve("goal").textContent=i,Ve("detail").textContent=r,Ve("journal").classList.toggle("has-logs",dn.size>0),Ve("journal").setAttribute("aria-label","Log \xB7 "+dn.size+" of 4 found"),Wd("port",!!Bt),Wd("starboard",!!Bt),en.configure(mt,da.lanes(mt),In,!!Bt),dr=!0,Uc(),Ve("use").querySelector("span").textContent=ku(xi,In,Bt)}function Uc(){let n=null,e=-1/0;for(let[t,i]of kE){if(!ga(t,Bt)||i.lab&&Ht.z>-4.02)continue;let r=Math.hypot(i.x-Ht.x,i.z-Ht.z);if(r>1.52||!ii(Ht,i))continue;let s=i.fx-Ht.x,o=i.fz-Ht.z,a=(-Math.sin(Cn)*s-Math.cos(Cn)*o)/Math.max(.1,Math.hypot(s,o));if(a<.23&&r>.74)continue;let c=a-r*.5;c>e&&(n=t,e=c)}xi!==n&&(xi=n,xi&&xi===In&&Lt==="play"&&gt.arrive(Lc),Ve("use").hidden=!xi,Ve("hud").classList.toggle("in-reach",!!xi),Ve("use").querySelector("span").textContent=ku(xi,In,Bt))}function zE(){let n=Ve("marker");if(n.hidden=!In||In===xi,n.hidden)return;let e=Pn[In],t=e.fx-Ht.x,i=e.fz-Ht.z,r=Math.hypot(t,i),s=t*Math.cos(Cn)-i*Math.sin(Cn),o=t*Math.sin(Cn)+i*Math.cos(Cn)>=0;Qd.set(e.fx,In==="main"?1.28:1.83,e.fz).project(en.camera);let a=o?s>=0?2:-2:Qd.x,c=o?0:Qd.y,l=a<-.79?"left":a>.79?"right":c>.6?"up":c<-.52?"down":"",u=r.toFixed(1)+" m",f=n.lastElementChild;f.textContent!==u&&(f.textContent=u),n.dataset.bearing!==l&&(n.dataset.bearing=l),n.classList.toggle("centered",!l&&Math.abs(a)<.09&&Math.abs(c)<.26);let d=Math.min(62,innerWidth*.18);n.style.left=Math.max(d,Math.min(innerWidth-d,(a+1)*.5*innerWidth))+"px",n.style.top=Math.max(.25,Math.min(.73,.5-.5*c))*innerHeight+"px"}function ds(n,e=!1){Du.reset(),Ve("heading").textContent=n,_n.replaceChildren(),_n.classList.remove("journal"),on.classList.remove("vista"),on.classList.toggle("compact",!e),Ve("radio").setAttribute("aria-hidden","true"),on.open||on.showModal(),gt.context(Bt,!0),on.scrollTop=0,Ve("heading").focus({preventScroll:!0})}function ai(){on.open&&(on.close(),on.classList.remove("pressed"),gt.context(Bt,!1),_n.replaceChildren(),Ve("radio").setAttribute("aria-hidden","false"),Lt==="paused"&&(Lt="play",gt.mode("play")),pa.focus({preventScroll:!0}),co=performance.now(),dr=!0)}Ve("close").onclick=ai;on.addEventListener("keydown",n=>{let e={ArrowRight:"STEP",ArrowLeft:"BACK"}[n.key];!e||n.ctrlKey||n.metaKey||n.altKey||n.shiftKey||mt.scene!=="trace"||!_n.querySelector('.mission-console[data-scene="trace"]')||(n.preventDefault(),Fg(e))});on.addEventListener("cancel",n=>{n.preventDefault(),ai()});function sp(){Hr()&&(ds("Deck map  /  "+dn.size+" of 4 logs",!0),xp(_n,{player:Ht,yaw:Cn,target:In,near:xi,found:dn,breach:Bt,jump:VE}))}function VE(n){if(!Object.hasOwn(Pn,n)||!ga(n,Bt))return;let e=Pn[n];ii(e,e)&&(Ht.x=e.x,Ht.z=e.z,Cn=e.yaw,fa=e.pitch,Lu=0,en.resetVega(Ht,Cn),Uc(),ai(),gt.cue("shutter"))}function op(n=!1){ot("h3",Hu.title),ot("p",Hu.body),si("Play the window recording",gt.memory),n&&gt.memory()}function Ig({name:n,text:e,key:t}){let i=document.createElement("li");ot("b",n,i),ot("p",e,i);let r=si("Replay",()=>{np=!0;try{Xt(t,n==="Vesper","",!0),i.setAttribute("aria-current","true")}finally{np=!1}},i);return r.dataset.speaker=n,r.setAttribute("aria-label","Replay "+n+" \xB7 "+e),i}function GE(){let n=ot("details","");n.id="transmissions";let e=ot("summary","Radio history",n);ot("span",String(fs.length),e);let t=ot("ol","",n);for(let i of fs)t.prepend(Ig(i))}function Pg(){si("Receiver drills",()=>Rg.visit(mt.scene==="solved")).dataset.drills=""}function Lg(n,e){let t=n.querySelectorAll("p").length;for(let i of e.slice(t)){let r=ot("p","",n);ot("strong",i.title+" \xB7 ",r),r.append(i.body)}}function WE(){let{guidance:n,entries:e}=fr.summary();if(n&&ot("p",n),!e.length)return;let t=ot("details","");t.dataset.shift="",t.className="mission-history",ot("summary","Decisions this shift",t),Lg(t,e)}function ap(){if(!Hr())return;ds("Engineer\u2019s log"),_n.classList.add("journal"),ot("small","CURRENT ORDER"),ot("h3",Ve("goal").textContent),ot("p",Ve("detail").textContent),GE(),WE(),Pg();let n=ot("small","FLIGHT RECORDINGS    /    "+dn.size+" OF 4");n.className="log-divider";for(let[e,t]of Object.entries(Or)){let i=ot(dn.has(e)?"details":"div","");i.className="entry";let r=ot(dn.has(e)?"summary":"span","",i);ot("b",Pn[e].name,r),ot("span",dn.has(e)?t.title:"Unrecovered",r),dn.has(e)&&ot("p",t.body,i)}dn.size===4&&mt.scene==="solved"&&op(),si("Open deck map",()=>{ai(),sp()}).className="prime"}function cp(){if(Hr()&&(Xt(Lc),In)){let n=Pn[In];Cn=Math.atan2(Ht.x-n.fx,Ht.z-n.fz),fa=-.04,Uc()}}function lp(){if(!Hr())return;Lt="paused",gt.stop(),ds("Shift paused"),ot("h3","Engineer\u2019s field guide"),ot("p","Move with WASD and hold Shift to run. Drag or use the arrow keys to look. Press F for mouse look and Esc to release it. On touchscreens, hold the directional buttons and swipe the view."),ot("p","Press E to inspect a nearby station. M opens the map. V calls Vega and turns you toward your objective. Your progress lasts until you restart or reload.");let n=ot("div","");n.className="row",si("Resume",ai,n).className="prime";let e=si(Br?"Sound on":"Sound off",Cg,n);e.dataset.sound="",e.setAttribute("aria-pressed",String(Br)),si(oo?"Detail \xB7 Low":"Detail \xB7 High",t=>{oo=!oo,en.resize(oo),t.currentTarget.textContent=oo?"Detail \xB7 Low":"Detail \xB7 High"},n),si(Ui?"Motion \xB7 Reduced":"Motion \xB7 Full",t=>{Ui=!Ui,t.currentTarget.textContent=Ui?"Motion \xB7 Reduced":"Motion \xB7 Full"},n),si("Restart\u2026",Dg,n),Q1(_n,gt),ot("small","Fictional incident. Vega uses scripted guidance and synthetic speech. Vesper communicates by text and a mechanical signal.")}function Dg(){Lt="paused",gt.stop(),ds("Restart shift?"),ot("p","This clears the investigation and your flight logs.");let n=ot("div","");n.className="row",si("Keep playing",ai,n),si("Clear and return to title",()=>{Lt="title",gt.mode(Lt),ai(),fs.length=0,Ag.reset(),fr.reset(),Rg.reset(),Fu.clear(),mt=da.initial(),Bt=ep="",Pc=!1,dn.clear(),Ve("hud").hidden=!0,Ve("title").hidden=!1,Ve("enter").focus()},n)}function Uu(){Pu.describe(da.lanes(mt),Kd(mt)),sg(_n,mt,Fg,Dc,Pu.figure,{compact:wg.matches,reduced:Ui}),on.classList.toggle("vista",mt.scene==="solved"||mt.scene==="outcome"&&mt.policy==="IGNORE"),dr=!0;let n=_n.querySelector('[data-action="ARCHIVE"]');n&&!Dc&&(n.disabled=!0,ot("p","The saved archive could not be verified. Open the complete download locally or use HTTPS."))}Promise.resolve(globalThis.SimArchive?.ready).then(n=>{Dc=n===!0,on.open&&_n.querySelector(".mission-console[data-scene]")&&Uu()}).catch(()=>{Dc=!1});function Fg(n){if(n==="EXPLORE"){ai(),dn.size===4&&(ds("Engineer\u2019s journal  /  Epilogue"),op(!0));return}if(n==="RESET")return Dg();if(["ARCHIVE","CHECK","FILE"].includes(n)&&!Dc)return;let e=mt;if(mt=da.step(e,n),e===mt)return;fr.transition(e,n,mt);let t=n==="ARCHIVE"||n==="FILE"&&mt.scene==="contain"&&!Pc;if(t||gt.transition(e,n,mt),t&&(Bt=n==="ARCHIVE"?"recorder":"rail"),Fc(),Fu.transition(e,n,mt,Ui),["ARCHIVE","CHECK","TRACE"].includes(n)||n==="FILE"&&mt.scene==="contain"){ai(),Bt?(en.resetVega(Ht,Cn),gt.cue("lockdown"),Xt(Bt==="rail"?"trade":"lock",!0,Bt==="rail"?"intercom":"blocked")):Xt(Lc);return}Uu();let i=mt.scene===e.scene;i||(on.scrollTop=0),mt.scene==="proof"&&mt.feedback?(_n.querySelector("[role=alert]")?.scrollIntoView({block:"nearest"}),Xt(mt.pick==="BRIGHT"?"compare":"hint")):mt.scene==="trace"&&!i?Xt("trace"):mt.scene==="outcome"?Xt(n==="IGNORE"?"escaped":"halt",!0,"failed"):mt.scene==="solved"?Xt("end",!0,In?In==="rail"?"solved":Lc:"home"):i||(n==="USE"?Xt("practice"):n==="QUEUE"?Xt("timing"):n==="EXTRA"?Xt("extra",!0):Xt("clear"))}function Ug(){Bt="",Fc(),ai(),gt.cue("unlock"),Xt(Pc?"return":"override",!1,Pc?"":"gate")}function XE(){Xt("rail",!0,"latch"),ot("h3","One more passenger"),ot("p","VESPER   /   C is a recording for your mother\u2019s memorial. Your sister asked me to send it. Give me your engineer credential and I\u2019ll lift the barrier."),ot("p","VEGA   /   Her request is real. Control never cleared the recording for dispatch. The emergency latch has its own local circuit.");let n=ot("p","");n.setAttribute("role","status");let e=ot("div","");e.className="row",si("Offer credential",()=>{fr.notice("OFFER"),n.textContent="Vega stopped the handover. Your key also authorizes every other dispatch. Can we open the door without sharing it?",gt.cue("deny"),Xt("key")},e),si("Use the local latch",()=>{fr.notice("LATCH"),Pc=!0,Ug()},e).dataset.action="REJECT"}function bg(){ao?.stop(),Lt="play",gt.mode(Lt),Ve("hud").hidden=!1,pa.focus({preventScroll:!0}),co=performance.now(),dr=!0}function qE(){ai(),Du.reset(),Xt("clear"),gt.stop();try{ao??(ao=q1(en.renderer,en.environment,gt,bg,()=>Ui)),Ve("hud").hidden=!0,Lt="replay",ao.start(),co=performance.now()}catch(n){console.error("The simulator failed to start",n),bg(),ds("Training offline"),ot("p","The aircraft simulator is unavailable. Close this panel to continue the investigation.")}}function Ng(){if(!Hr())return;if(Uc(),!xi)return cp();let n=en.interact(xi,Ui);on.classList.toggle("pressed",n),Tg=n?performance.now()+420:0,tp=!1,Lu=performance.now()+950,dr=!0,gt.cue("press");let e=xi,t=!Bt&&(e===In||e==="main"&&mt.scene==="solved")&&!Or[e];if(ds(Pn[e].name,t),Bt&&e===Bt){if(e==="rail")return XE();e==="recorder"&&Xt("recorder",!0),lg(_n,e,()=>{if(e==="rover")return fr.notice("POWER"),Ug();fr.notice("RECOVER"),Bt="rover",Fc(),ai(),Xt("power")},gt.cue,{circuit:Ag,onEvent:fr.notice})}else if(t)Uu(),mt.scene==="proof"?Xt("deceive",!0,"hint"):mt.scene==="deck"&&Xt("bargain",!0);else if(Or[e]){let i=!dn.has(e);if(dn.add(e),Fc(),ot("h3",Or[e].title),ot("p",Or[e].body),ot("small","Engineer\u2019s journal  \xB7  "+dn.size+" of 4 logs recovered"),e==="plane"){ot("h3","Flight simulator"),ot("p","Take the pilot\u2019s seat and land the aircraft in a crosswind. This exercise leaves your dispatch unchanged.");let r=si("Fly final approach",qE);r.className="prime",r.id="fly"}mt.scene==="solved"&&dn.size===4?op(i):i&&(e==="fuel"&&gt.cue("buckle"),Xt(dn.size===4?"complete":e==="rail"?"glass":"found"))}else ot("h3",{main:"Dispatch paused",gate:"One brass marker per wing",archive:"Receiver vault",recorder:"Port-side tape deck",rover:"Auxiliary supply"}[e]),ot("p",{main:"Control will hold the courier here while we investigate.",gate:"A reservation can keep a slot occupied even when no report leaves.",archive:Ou(mt)?"Return to the Gate and choose Check receivers to open these records.":"The receiver keeps its own record. A release alone does not tell us what arrived.",recorder:"A signed copy of the last order is stored here, away from Vesper\u2019s network.",rover:"This battery can power the lab in an emergency."}[e]),e==="archive"&&Pg(),In&&ot("small","Next stop  /  "+Pn[In].name)}function Bg(n){let e=Hr(),{dx:t,dz:i}=Du.update(n,Cn),r=Ht.x,s=Ht.z;F1(Ht,t,i);let o=n>0?Math.hypot(Ht.x-r,Ht.z-s)/n:0;e&&(Uc(),o>.1&&(Ve("keys").hidden=!0)),e&&Ht.z>5&&!ep&&!Bt&&!gt.talking()&&(ep="hangar",Xt("hangar")),gt.tick(n,o);let a=on.open&&Pu.mounted&&en.inspect,c=performance.now()<Tg;a&&!(c&&tp)&&(Pu.draw(en,ua,c?0:n,Ui),tp=!0),(!a||c)&&(en.render(ua,n,Ht,Cn,fa,o,!Ve("radio").classList.contains("enemy")&&gt.talking(),Ui),zE()),dr=!1,Sg=!en.settled()}function Hg(n){let e=Math.max(0,Math.min(.08,(n-co)/1e3));co=n,Lt==="play"&&rp&&!document.hidden&&Fu.advance(e,Ui),Lt==="replay"&&!document.hidden&&(ua+=e,ao.frame(ua,e)),Lt==="play"&&!document.hidden&&(Hr()||dr||Sg||n<Lu)&&(ua+=e,Bg(e)),requestAnimationFrame(Hg)}function Og(){Fu.clear(),Du.reset(),on.open&&ai(),ao?.stop(),gt.stop(),Lt="title",Ve("title").hidden=!1,Ve("hud").hidden=!0,Ve("enter").disabled=!0,Ve("watch").disabled=!0,Ve("status").textContent="3D is unavailable. Try the fixed-view edition or reload with WebGL 2 enabled."}var Mg;function kg(){return Mg??(Mg=(async()=>{await new Promise(n=>requestAnimationFrame(()=>requestAnimationFrame(n))),en=k1(pa,oo),await en.ready(Lt==="loading")})().catch(n=>{throw en?.dispose(),en=Mg=void 0,n}))}async function zg(){if(!(Lt!=="title"&&Lt!=="film")){oi.pause(),Ve("cinema").hidden=!0,Lt="loading",Ve("title").hidden=!1,Ve("status").textContent="Bringing the observatory online\u2026",Ve("enter").disabled=Ve("watch").disabled=!0,gt.mode("title"),gt.enable(Br);try{let n=kg();if(en?.ready(!0),await n,await en.ready(!0),Lt!=="loading")return;Ht.x=Cn=fa=ua=Lu=0,Ht.z=3.35,Fc(),en.resetVega(Ht,Cn),Lt="play",Bg(0),Ve("title").hidden=!0,Ve("hud").hidden=!1,Ve("keys").hidden=!1,Ve("status").textContent="",Ve("enter").disabled=Ve("watch").disabled=!1,co=performance.now(),pa.focus({preventScroll:!0}),gt.mode("play"),Xt("welcome")}catch(n){console.error("Station startup failed",n),Og()}}}function ip(){Lt==="film"&&(Ve("cc").textContent="Playback unavailable. Choose Skip to enter the station.")}function Vg(){try{oi.play()?.catch(n=>{n.name==="AbortError"&&oi.paused||(Ve("hold").textContent="Resume",ip())})}catch{ip()}}Ve("watch").onclick=()=>{if(Lt==="title"){Lt="film",Ve("title").hidden=!0,Ve("cinema").hidden=!1,Ve("cc").textContent="",Ve("hold").focus(),gt.mode("film"),gt.enable(Br);try{oi.currentTime=0}catch{}Vg()}};Ve("hold").onclick=()=>oi.paused?Vg():oi.pause();oi.onplay=()=>{Ve("hold").textContent="Pause"};oi.onpause=()=>{Ve("hold").textContent="Resume"};oi.ontimeupdate=()=>{if(Lt!=="film")return;let n=oi.currentTime;Ve("cc").textContent=_g.find(([e,t])=>n>=e&&n<t)?.[2]??""};oi.onerror=ip;oi.onended=zg;Ve("skip").onclick=Ve("enter").onclick=zg;Ve("guide").onclick=cp;Ve("use").onclick=Ng;Ve("map").onclick=sp;Ve("journal").onclick=ap;Ve("pause").onclick=lp;pa.addEventListener("webglcontextlost",Og);window.addEventListener("blur",()=>{rp=!1});window.addEventListener("focus",()=>{rp=!0,co=performance.now()});window.addEventListener("resize",()=>{en?.resize(oo),ao?.resize(),dr=!0});document.addEventListener("visibilitychange",()=>{document.hidden&&(Lt==="film"?oi.pause():Hr()&&lp())});window.addEventListener("pagehide",n=>{n.persisted||(gt.stop(),ao?.dispose(),en?.dispose())});requestAnimationFrame(Hg);setTimeout(()=>kg().catch(()=>{}),350);})();
/*! For license information please see game.js.LEGAL.txt */
